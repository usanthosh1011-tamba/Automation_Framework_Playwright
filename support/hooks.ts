// features/support/hooks.ts
import { After, Before, Status, setDefaultTimeout } from "@cucumber/cucumber";

setDefaultTimeout(60 * 1000);

Before(async function () {
  // Browser setup if you're using one
  // await browser.url('https://example.com');
});

After(async function (scenario) {
  // Take screenshot on failure
  if (scenario.result?.status === Status.FAILED) {
    // Example if using WebDriverIO:
    // const screenshot = await browser.takeScreenshot();
    // this.attach(screenshot, 'image/png');
    
    this.attach(
      `Test Failed: ${scenario.result?.message || 'Unknown error'}`,
      'text/plain'
    );
  }
});