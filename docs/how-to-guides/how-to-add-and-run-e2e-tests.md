# End-to-end tests

End-to-end tests in this repo use [Playwright](https://playwright.dev/) and live in `e2e/`.
They open the running app in real (headless) browswer and click through it like a user would.

They run locally on demand and in CI on every pull request, which allows to catch regressions.

## One-time setup

Download the browswers Playwright needs:

```shell
bunx playwright install
```

Every test runs in all three browsers (see `projects` in
`playwright.config.ts`), so one test shows up as three results.

## Run the tests

1. Start the app:
   ```shell
   docker compose up -d
   ```

2. Run the tests:
   ```shell
   bun run test:e2e
   ```


Useful variations:

```shell
bun run test:e2e e2e/layout.e2e.ts     # a single file
bun run test:e2e --project=chromium    # a single browser, e.g. for a quick run
bun run test:e2e --headed              # watch the browser
bun run test:e2e --ui                  # interactive UI mode
bun run test:e2e --trace on            # record a trace of every test
bunx playwright show-report            # open the HTML report of the last run
```

Every run writes an HTML report to `playwright-report/` and the output of
failed tests to `test-results/`. Traces are only recorded
when a test is retried (`trace: "on-first-retry"`). Locally nothing is retried,
so pass `--trace on` if you want one.

## Write a test

Add a `something.e2e.ts` file to `e2e/`. Use relative paths, for example:

```ts
import { expect, test } from "@playwright/test";

test("footer is visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("contentinfo")).toBeVisible();
});
```

Alternatively, playwright also has a
[VSCode extension](https://playwright.dev/docs/getting-started-vscode)
that allows to capture the actions from a running app and save them as a test file.