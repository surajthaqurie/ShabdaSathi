# New mock tests

New tests reach users without a new version of the extension. ShabdaSathi looks for them about once a day, checks every file, and keeps them for use without internet.

## Once: set up the website

Any website with https works. With GitHub Pages, which is free for public repositories:

1. Run `npm run questions -- site`. It builds `dist/site/` with the privacy policy and the approved tests.
2. Create a public GitHub repository, for example `ShabdaSathi`, and upload everything inside `dist/site/`, also `.nojekyll`.
3. In the repository, open Settings, then Pages, and choose "Deploy from a branch" with the main branch.
4. Put the address of the questions folder in `lib/config.js`, with a slash at the end: `https://NAME.github.io/ShabdaSathi/questions/`
5. Raise the version in `manifest.json` and `package.json`, run `npm run package`, and upload the ZIP to the Chrome Web Store.

The privacy policy for the store is then at `https://NAME.github.io/ShabdaSathi/privacy.html`.

## For every new test

1. **Draft.** `npm run questions -- draft --topics "city life, space"` lets Claude write one. Or copy an older JSON file to `questions/drafts/test-5.json` and write the questions yourself.
2. **Check.** `npm run questions -- check test-5` finds wrong lengths, answer keys, spelling and copies, and makes `questions/review/test-5.html`.
3. **Read.** A person with very good English reads that page completely. Correct the draft, then check again.
4. **Try it.** `npm run questions -- preview` shows all drafts in a test copy of ShabdaSathi on your computer.
5. **Approve.** `npm run questions -- approve test-5 --by "Name"`. The name stays in `questions/approvals.json` and is not published.
6. **Publish.** `npm run questions -- site`, then upload `dist/site/` again.

To correct a published test, move its file from `approved` to `drafts` and do steps 2 to 6. To take a test back, move its file out of `approved` and do step 6. Users keep the reports of tests they have finished.

## Claude account for drafts

Drafts use the Claude API, which costs money for every draft. Only you need the account, never the users.

```
npm install
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```
