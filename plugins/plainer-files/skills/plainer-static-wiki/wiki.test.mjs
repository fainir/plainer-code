import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const root = new URL("./fixture/", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const newer = "front-desk-2026-12-10.md";
const older = "front-desk-2026-11-05.md";

function field(text, label) {
  const prefix = label + ": ";
  const line = text.split("\n").find((entry) => entry.startsWith(prefix));
  assert.ok(line, "Missing source field: " + label);
  return line.slice(prefix.length);
}

test("the wiki cites its active rule and keeps the superseded rule in history", () => {
  const active = read("raw/" + newer);
  const prior = read("raw/" + older);
  const [current, history] = read("wiki/front-desk-hours.md").split("## Earlier rule");
  assert.equal(field(active, "Replaces"), older);
  assert.ok(field(active, "Effective") > field(prior, "Effective"));
  assert.ok(current.includes("**" + field(active, "Weekday opening") + "**"));
  assert.ok(current.includes("**" + field(active, "Effective") + "**"));
  assert.ok(current.includes("../raw/" + newer));
  assert.ok(!current.includes(field(prior, "Weekday opening")));
  assert.ok(history.includes("**" + field(prior, "Weekday opening") + "**"));
  assert.ok(history.includes("../raw/" + older));
});

test("the index, log and topic links lead to files in the packaged wiki", () => {
  const files = readdirSync(new URL("wiki/", root)).filter((name) => name.endsWith(".md"));
  for (const name of files) {
    const page = new URL("wiki/" + name, root);
    const links = [...readFileSync(page, "utf8").matchAll(/\[[^\]]+\]\(([^)]+\.md)\)/g)];
    assert.ok(links.length > 0, "No local Markdown links in " + name);
    for (const [, link] of links) {
      const destination = new URL(link, page);
      assert.ok(destination.href.startsWith(root.href), "Link leaves the fixture: " + link);
      assert.ok(readFileSync(destination, "utf8").trim());
    }
  }
});
