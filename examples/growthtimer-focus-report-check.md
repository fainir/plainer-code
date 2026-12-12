# Test a weekly focus report export

Use this fictional dataset to check the range totals and Markdown export requested in [GrowthTimer issue #85](https://github.com/ginomoricheti/GrowthTimer/issues/85). The existing [summary query](https://github.com/ginomoricheti/GrowthTimer/blob/ec244ddf4a708533fa21a9f72e9f1b35a73ff1a7/backend/src-tauri/src/analytics/summary_report.rs) groups minutes by project, task and category. Its [date filter](https://github.com/ginomoricheti/GrowthTimer/blob/ec244ddf4a708533fa21a9f72e9f1b35a73ff1a7/backend/src-tauri/src/db/period.rs) includes the whole first and last local day.

| Local timestamp | Project | Task | Category | Minutes |
| --- | --- | --- | --- | ---: |
| 2026-11-23 00:00:00 | Reading \| lab | Read | Research | 10 |
| 2026-11-29 23:59:59 | Writing | Draft | Delivery | 20 |
| 2026-11-30 00:00:00 | Reading \| lab | Read | Research | 25 |
| 2026-12-03 12:10:00 | Writing | Draft | Delivery | 15 |
| 2026-12-06 23:59:59 | Reading \| lab | Review | Research | 20 |
| 2026-12-07 00:00:00 | Writing | Draft | Delivery | 90 |

Give the 25-minute session the two-line note:
~~~text
Keep *quoted* terms literal.
Check [source] before rewriting.
~~~

Give the 15-minute session no note. Give the 20-minute review the note:
~~~text
Compare café | tea with [draft].
~~~

## Expected results

- **30 November through 6 December:** 60 minutes over three days. The previous seven days total 30 minutes. The change is +30 minutes. Reading | lab and Research each total 45 minutes. Writing and Delivery each total 15 minutes. Task totals are Read 25, Review 20 and Draft 15 minutes.
- **7 November through 6 December:** 90 minutes across five sessions. The 7 December session belongs to neither report.
- **8 through 14 December:** zero minutes and zero session rows. The preceding seven days total 125 minutes.
- The [example Markdown export](growthtimer-weekly-focus.md) includes all three chosen-week sessions, including the one without a note. Check that the pipe stays within one table cell and the brackets, asterisks, line break and accented text remain readable. The [GitHub Flavored Markdown specification](https://github.github.com/gfm/#tables-extension-) defines the table escaping.

## Try the exported file in an editor

1. Save the [example Markdown file](growthtimer-weekly-focus.md) using GitHub’s download button.
2. If you want to annotate it in a browser, open the [Plainer guest workspace](https://plainer.app/try?utm_source=github&utm_medium=guide&utm_campaign=growthtimer-focus-report). Plainer maintains this example. In **Drive**, choose **Upload** on desktop. On a narrow screen, choose **New**, then **Upload files**.
3. Open the file and change the final “Review the source notes next week” line. Reload, reopen the file and choose **More note actions**, then **Download**. Check that the totals and the three dated sections are still present.
