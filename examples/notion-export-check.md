# Test a Notion Markdown and CSV import

Engram’s move-notes screen calls for a small fictional Notion export with a linked sub-page, a database and a picture. The [workshop export fixture](notion-workshop-export.zip) uses the names and directory layout in the open request. [Import requirements](https://github.com/pavitra14/engram/issues/60) · [Notion export format](https://www.notion.com/help/export-your-content#export-as-markdown-csv).

## Check the import

| Input | Expected result |
| --- | --- |
| Workshop Plan and its Arrival Checklist sub-page | Two page notes with titles taken from their headings. |
| Percent-encoded links between the parent and child | Each note opens the other in the new notebook. |
| Workshop tasks CSV | One database note with a three-column table and two data rows. The first task contains a comma inside its title. |
| Floor sketch PNG | One picture, referenced from Workshop Plan. |

In Engram’s planned flow, check the preview counts before importing. After choosing to import, check that these items are grouped under **Notion**. In the child note, open the link back to the parent. In Workshop Plan, verify that the picture renders. In the database note, check that **Set out chairs, then signs** remains one cell.

## Check an extracted Markdown page in Plainer

Unzip the fixture and choose **Upload files** in the guest workspace. On a phone, open **New** first. Select the top-level Markdown page whose name begins with **Workshop Plan**, then open it from Drive.

Open **More note actions** and choose **Download**. Compare the download with the original Markdown. Edit the final sentence, go back to Drive, reload the page, then reopen and download the note again. Check for the changed sentence and the original link and image-reference text. [Open the Plainer guest workspace](https://plainer.app/try?utm_source=github&utm_medium=guide&utm_campaign=engram-notion-export).
