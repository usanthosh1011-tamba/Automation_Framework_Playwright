import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser, Page, BrowserContext } from "playwright";

setDefaultTimeout(60 * 1000); // 60 seconds timeout

let browser: Browser;
let context: BrowserContext;
let page: Page;

/* ---------------------- GIVEN: Launch the Browser ---------------------- */
Given("I am launching the browser", async function () {
  browser = await chromium.launch({ headless: false });

  context = await browser.newContext();
  page = await context.newPage();

  // Small wait for stability
  await page.waitForTimeout(500);
});
//test
/* ---------------------- WHEN: Navigate to URL --------------------------- */
When("I enter url as {string}", async function (url: string) {
  await page.goto(url, { timeout: 30000 });
  await page.waitForLoadState("domcontentloaded");
});

/* ---------------------- WHEN: Enter Username ---------------------------- */
When("I enter username field as {string}", async function (username: string) {
  await page.getByRole("textbox", { name: "Username" }).fill(username);
});

/* ---------------------- WHEN: Enter Password ---------------------------- */
When("I enter password field ad {string}", async function (pwd: string) {
  await page.getByRole("textbox", { name: "Password" }).fill(pwd);
});

/* ---------------------- WHEN: Click Login ------------------------------- */
When("I click on login button", async function () {
  await page.getByRole("button", { name: "Login" }).click();
});

/* ---------------------- THEN: Verify Landing Page ----------------------- */
Then("I should see landing page", async function () {
  await page.waitForSelector('a:has-text("Admin")', { timeout: 10000 });

  await browser.close();
});
