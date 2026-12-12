# Check a single-note Markdown export

Use the [fictional UTF-8 note](papyrus-snapshot-fixture.md) to check both **Export Markdown…** and **Share…**. It contains both spellings of an accented word, Hebrew and Japanese text, an emoji, Markdown task markers and a fenced block. Download the raw fixture so you can compare files with their original line endings.

## Check the exported copy

1. Use the raw fixture as the body of a new note. Give it the title `Lab / Week: 2` and open the export panel. Check that the suggested name is one valid filename with a single `.md` extension. Save as `first.md` in a temporary test folder. The export should match the fixture byte for byte, including its final newline.
2. Append a blank line and `Snapshot B.` on its own line in the editor. End that line with a newline. Export as `second.md` without closing the note.
3. Share the second version to a local test destination that accepts file attachments. Copy the received `.md` file into the test folder as `shared.md`. Check that the attachment can still be read when the share service consumes it and that the app cleans up its temporary copy after the service finishes.

Run these comparisons with the fixture and test outputs in the same folder. The commands produce no output when the bytes match and exit with a nonzero status on a difference.

~~~sh
(
  set -e
  cmp papyrus-snapshot-fixture.md first.md
  { cat papyrus-snapshot-fixture.md; printf '\nSnapshot B.\n'; } | cmp - second.md
  cmp second.md shared.md
)
~~~

Repeat in a fresh test folder with the same edit made through MCP. Check that an untitled, empty note suggests a usable filename and exports zero bytes. After changing the active note, both actions should take content only from the new selection. With no active note, both should be disabled. Cancel before accepting overwrite and confirm the existing file is intact. Inject a write failure and check that the user sees an error. Closing the sticky after either action should leave both exported copies readable. Run these cases in the app under test. [Save panel behavior](https://developer.apple.com/documentation/appkit/nsopensavepaneldelegate/panel%28_%3Auserenteredfilename%3Aconfirmed%3A%29) · [Share service callbacks](https://developer.apple.com/documentation/appkit/nssharingservicedelegate).

You can open the fixture in [Plainer’s guest editor](https://plainer.app/try?utm_source=github&utm_medium=guide&utm_campaign=papyrus-markdown-snapshot) and edit a separate copy without an account. Use the byte comparisons above to check the files written by the exporter.
