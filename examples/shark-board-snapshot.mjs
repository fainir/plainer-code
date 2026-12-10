import { readFileSync, writeFileSync } from 'node:fs';

const priorities = new Set(['low', 'medium', 'high']);

function object(value, field) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${field} must be a JSON object.`);
  }
  return value;
}

function list(value, field) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) throw new Error(`${field} must be an array.`);
  return value;
}

function text(value, field) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${field} must be a nonempty string.`);
  }
  return value.trim();
}

function markdown(value) {
  return value.replace(/[\u0000-\u001f]+/g, ' ').replace(/[\\`*_{}\[\]()<>#+.!|&~-]/g, '\\$&');
}

function cardLine(card, field) {
  const title = markdown(text(card.title, `${field}.title`));
  if (card.priority === undefined) return `- ${title}`;
  const priority = text(card.priority, `${field}.priority`).toLowerCase();
  if (!priorities.has(priority)) throw new Error(`${field}.priority must be low, medium or high.`);
  return `- ${title} (${priority} priority)`;
}

function cardsIn(sections, name) {
  if (!sections.has(name)) sections.set(name, []);
  return sections.get(name);
}

function render(input) {
  const payload = object(input, 'Import file');
  const project = payload.project === undefined ? 'Shark Board import' : text(payload.project, 'project');
  const sections = new Map();
  const unassigned = [];
  for (const [index, raw] of list(payload.lists, 'lists').entries()) {
    const field = `lists[${index}]`;
    const group = object(raw, field);
    const name = text(group.title, `${field}.title`);
    const cards = list(group.cards, `${field}.cards`).map((entry, i) => {
      const cardField = `${field}.cards[${i}]`;
      return cardLine(object(entry, cardField), cardField);
    });
    cardsIn(sections, name).push(...cards);
  }
  for (const [index, raw] of list(payload.cards, 'cards').entries()) {
    const field = `cards[${index}]`;
    const card = object(raw, field);
    const line = cardLine(card, field);
    if (card.list === undefined) {
      unassigned.push(line);
    } else {
      const name = text(card.list, `${field}.list`);
      cardsIn(sections, name).push(line);
    }
  }
  if (!sections.size && !unassigned.length) throw new Error('The import must include a list or card.');

  const output = [`# ${markdown(project)}`, '', `Snapshot generated ${new Date().toISOString()}.`];
  for (const [name, cards] of sections) {
    output.push('', `## ${markdown(name)}`, '', ...(cards.length ? cards : ['0 cards in the import file.']));
  }
  if (unassigned.length) output.push('', '## Cards without a list', '', ...unassigned);
  return `${output.join('\n')}\n`;
}

function readImport(file) {
  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(file)));
  } catch {
    throw new Error('Could not read a valid UTF-8 JSON import file.');
  }
}

function writeSnapshot(file, contents) {
  try {
    writeFileSync(file, contents, { encoding: 'utf8', flag: 'wx' });
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('The output already exists. Choose a new filename.');
    throw new Error('Could not write the snapshot file.');
  }
}

try {
  if (process.argv.length !== 4) {
    throw new Error('Usage: node examples/shark-board-snapshot.mjs import.json snapshot.md');
  }
  const [, , source, destination] = process.argv;
  writeSnapshot(destination, render(readImport(source)));
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
}
