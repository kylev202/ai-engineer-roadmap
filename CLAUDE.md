# Working rules

- Work directly on the `main` branch; commit and push to `main`.
- Always commit on behalf of Kyle, never as Claude. Before committing, set `git config user.name "Kyle Vu"` and `git config user.email "164597112+kylev202@users.noreply.github.com"` (author and committer). Never add `Co-Authored-By: Claude`, `Claude-Session:` or any other Claude attribution line to commit messages or pull request descriptions.
- After changing any file the app caches, bump `CACHE` in `sw.js`.
- Run `node test/run.js` before pushing changes to the app or the lessons.
