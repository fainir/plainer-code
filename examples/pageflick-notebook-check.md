# Check a per-book Markdown export

PageFlick's Notebook already exports selected passages, notes and source references. Its current reading-data endpoint excludes annotations. Use this fictional fixture to test the proposed notes export separately. [Notebook support](https://getpageflick.com/support/#highlights-and-notebook) · [Current local API](https://github.com/andrewjamesford/pageflick-tools/blob/f048e42431d10a351a687d1b5ef412c7ed720fff/docs/LOCAL_API.md) · [Companion export request](https://github.com/andrewjamesford/pageflick-tools/issues/1).

## Check the two export paths

1. Create a disposable book with the two notes in the [Markdown fixture](pageflick-book-notes.md). Attach the quoted passage only to the first note. Add a third note under a different book as a scope check.
2. Once a compatible app and companion build are available, export the first book through the CLI and MCP using the same book ID from the book list. Compare the decoded Markdown from both paths. Check the author, chapter order, both source links, the attached quotation, the Unicode characters and the two lines of the first note. The other book's note should stay out of both results.
3. Check an empty book and an unknown ID separately. Disable annotation access and repeat the request with the same pairing. Check an older app without the endpoint. The existing reading-data export should still exclude annotation text.
4. On the CLI, check that a fresh output is private and that a second call to the same path refuses to overwrite it. On MCP, inspect the returned text in the test client without writing a local file.

## Try the file in Plainer

Download the [fictional Markdown file](pageflick-book-notes.md) and choose **Upload files** in the guest workspace. On a phone, open **New** first. Use **Download** in the note menu to compare the bytes with the upload. Edit the last line, reload and download again to check that the source links and quotation survived. [Open the Plainer guest workspace](https://plainer.app/try?utm_source=github&utm_medium=guide&utm_campaign=pageflick-notebook).
