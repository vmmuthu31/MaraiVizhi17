# Reviewing the repository

This repository imports the completed MaraiVizhi 17 prototype in logical groups. The commit timestamps record when the files were organised for submission. They do not represent a development timeline or a division of authorship. The README lists the team and tooling.

The archive includes local Git history. Extract the entire folder, including the hidden .git directory. Run these commands inside MaraiVizhi17 to inspect the changes and test the code.

    git log --reverse --oneline
    git log --stat
    node smoke.cjs
    node check.cjs
    node cases.cjs

No Git server or network access is required. For a quick walkthrough, open MaraiVizhi17.html and choose Guided demo.
