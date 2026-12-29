# Contributing to FinEd Saathi

Welcome! You can make a useful contribution without a LiveKit account, broker credentials, API
keys, or a microphone. Start with the [key-free practice lesson](README.md#try-a-lesson-without-accounts).

## Pick a contribution

- Check existing issues and pull requests before starting. Discuss new features, provider
  integrations, finance rules, and data-handling changes before writing a large patch.
- Good first contributions include accessible UI improvements, better English or Hindi
  explanations, reproducible offline tests, and documentation corrections.
- Fix one problem at a time. For a bug, explain the expected result and reproduce it with synthetic
  data. Include a regression test where practical.
- AI-assisted contributions are welcome when you disclose material assistance, verify the
  implementation and sources yourself, and are willing to address review comments. Do not send
  bulk or unverified pull requests.

## Key-free local workflow

Use the repository's pinned pnpm version and Node.js 22 or newer. From the repository root:

```bash
cd frontend
pnpm install --frozen-lockfile
pnpm dev --port 3001
```

Open [the lesson](http://127.0.0.1:3001/lesson) and try all three exercises. Switch languages during
an exercise, choose an incorrect answer, finish, and restart. Check keyboard operation and narrow
screen layouts. No backend worker, environment file, or financial account is needed.

For frontend changes run:

```bash
pnpm lint
pnpm format:check
node --test tests/*.test.mjs
pnpm exec tsc --noEmit
pnpm build
```

See the [canonical setup guide](README.md#testing) for backend tests and the credential-dependent
voice evaluation. Do not turn on paid services to validate an unrelated change.

## Before requesting review

- Include the issue or precise problem, the smallest relevant change, tested commands and
  results, and screenshots for visible UI changes.
- Preserve the education-only boundary: no personal recommendations, trading signals, real
  orders, or guessed current tax rates.
- Never add real learner data, transaction history, transcripts, API keys, or private account
  information to fixtures, commits, screenshots, or issue discussions.
- Mark fictional examples as fictional. If a change depends on a real financial rule, supply an
  authoritative source, applicability date and verification date, rather than guessing.
- Report skipped tests, limits, and failures honestly. Keep credential-backed tests separate
  from the deterministic suite.

For suspected security problems, avoid posting details or personal data to a public issue. Use
the repository's private reporting mechanism if available.

Thanks for improving accessible financial education.
