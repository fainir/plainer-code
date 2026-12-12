import { createReadStream } from 'node:fs';
import { stat, writeFile } from 'node:fs/promises';

const maxNoteBytes = 1_500_000;
const maxReplyBytes = 8 * maxNoteBytes;

async function readExport(input) {
  const info = await stat(input);
  if (!info.isFile()) throw new Error('Choose a saved JSON export file.');
  if (info.size > maxReplyBytes) throw new Error('The JSON export can be up to 12 MB. Export a smaller page or subtree.');

  const chunks = [];
  let size = 0;
  for await (const chunk of createReadStream(input, { end: maxReplyBytes })) {
    size += chunk.length;
    if (size > maxReplyBytes) throw new Error('The JSON export can be up to 12 MB. Export a smaller page or subtree.');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, size);
}

function parseJson(value, description) {
  try {
    return JSON.parse(value);
  } catch {
    throw new Error(`${description} must be valid JSON.`);
  }
}

function extractMarkdown(reply) {
  const result = reply?.result ?? reply;
  if (reply?.error || result?.isError === true) {
    throw new Error('Export the page successfully in Cocyrus before saving its Markdown.');
  }
  if (typeof result?.markdown === 'string') return result.markdown;

  const content = result?.content;
  if (!Array.isArray(content) || content.length !== 1 || content[0]?.type !== 'text'
      || typeof content[0].text !== 'string') {
    throw new Error('Expected a Markdown export object or one Cocyrus tool result.');
  }
  const payload = parseJson(content[0].text, 'The tool result text');
  if (typeof payload?.markdown !== 'string') {
    throw new Error('The tool result needs a Markdown string.');
  }
  return payload.markdown;
}

try {
  const [input, output, ...extra] = process.argv.slice(2);
  if (!input || !output || extra.length > 0) {
    throw new Error('Usage: node examples/cocyrus-markdown-export.mjs export.json note.md');
  }
  const raw = await readExport(input);
  let json;
  try {
    json = new TextDecoder('utf-8', { fatal: true }).decode(raw);
  } catch {
    throw new Error('The export file must be valid UTF-8.');
  }
  const reply = parseJson(json, 'The export file');
  const markdown = extractMarkdown(reply);
  const bytes = Buffer.from(markdown, 'utf8');
  if (bytes.toString('utf8') !== markdown) {
    throw new Error('The Markdown string contains invalid Unicode.');
  }
  if (bytes.length > maxNoteBytes) {
    throw new Error('A Plainer note can be up to 1.5 MB. Export a smaller page or subtree.');
  }
  await writeFile(output, bytes, { flag: 'wx' });
  console.log(`Saved ${bytes.length} bytes to ${output}.`);
} catch (error) {
  console.error(error.code === 'EEXIST' ? 'Choose an output filename that does not exist yet.' : error.message);
  process.exitCode = 1;
}
