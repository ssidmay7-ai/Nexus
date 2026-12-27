import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const [width, height] of [
    [1280, 800],
    [1440, 900],
  ]) {
    const p = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(3000);
    await p.route("**/*", (route) =>
      route.request().url().startsWith("file:")
        ? route.continue()
        : route.abort(),
    );
    await p.goto(new URL("../../NEXUS.html", import.meta.url).href);
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    const see = (text) => p.getByText(text, { exact: false }).first().waitFor();
    const capture = async (name) => {
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name,
      );
      if (width === 1440)
        await p.screenshot({
          path: "../docs/screenshots/" + name + ".png",
          fullPage: true,
        });
    };
    await click("Enter demo as officer →");
    await p.locator(".case").first().click();
    await p.getByRole("checkbox").first().uncheck();
    await see("Missing Calls");
    await p.getByRole("checkbox").first().check();
    await click("Load selected samples");
    await see("2 matching calls");
    for (const name of ["Explore timeline →", "Add to report"]) {
      const bounds = await p.getByRole("button", { name }).boundingBox();
      assert(bounds.y + bounds.height <= height, name + " below viewport");
    }
    await capture("overview");
    const panel = p.getByRole("complementary", { name: "Simulated assistant" });
    assert(!(await panel.isVisible()));
    await click("Assistant");
    await panel.waitFor();
    assert(
      await p
        .getByRole("heading", { name: "Online financial fraud" })
        .isVisible(),
    );
    await p.locator(".questions button").first().click();
    await see("10:15 P");
    await capture("assistant");
    await panel.getByText("Calls.xlsx · 19").click();
    await see("Row 19");
    await capture("source");
    await p.keyboard.press("Escape");
    assert(!(await p.getByRole("dialog").isVisible()));
    assert(await panel.isVisible());
    assert(
      await panel
        .getByText("Calls.xlsx · 19")
        .evaluate((el) => document.activeElement === el),
    );
    await click("View timeline");
    await click("Collapse assistant");
    await capture("timeline");
    await click("±5 min");
    await p.getByLabel("Filter events").selectOption("Call");
    await click("Assistant");
    await see("10:15 P");
    const question = panel.getByRole("textbox");
    await question.fill("unfinished");
    await p.keyboard.press("Escape");
    assert(!(await panel.isVisible()));
    assert.equal(await p.getByLabel("Filter events").inputValue(), "Call");
    assert.equal(await p.locator(".event").count(), 3);
    await click("Assistant");
    assert.equal(await question.inputValue(), "unfinished");
    await question.fill("");
    await click("Assistant");
    await see("1 matching call");
    await click("Add to report");
    await click("±10 min");
    await click("Financial");
    await see("Bank transactions");
    await click("Network");
    await click("A → C");
    await see("A → C · Supporting rows");
    await p.mouse.move(0, 0);
    await capture("network");
    await click("Assistant");
    await p.locator(".questions button").nth(2).click();
    await see("வெளியேறியது.");
    await p.locator(".questions button").last().click();
    await see("do not establish");
    await click("Report");
    assert(await panel.isVisible());
    assert.equal(await p.locator(".case-view .detail").count(), 1);
    await panel.getByText("Add to report").first().click();
    assert.equal(await p.locator(".case-view .detail").count(), 2);
    await see("within ±5 minutes");
    await p.locator("textarea").fill("Test remarks");
    await p.emulateMedia({ media: "print" });
    assert(!(await panel.isVisible()));
    assert(await p.locator("pre").isVisible());
    assert.equal(await p.locator("pre").innerText(), "Test remarks");
    await p.emulateMedia({ media: "screen" });
    await p.getByLabel("Switch case").selectOption("1");
    await see("No evidence");
    assert(!(await panel.isVisible()));
    await click("Open CASE-001");
    await click("Report");
    await see("Choose a timeline");
    await click("Overview");
    await click("Collapse sidebar");
    await click("Assistant");
    assert(await panel.isVisible());
    assert.equal(await panel.locator("article").count(), 0);
    await capture("assistant-open");
    await click("Ask simulated assistant →");
    await see("Timing alone cannot link P to the account");
    assert.equal(await panel.locator("article").count(), 1);
    await click("Collapse assistant");
    await click("Ask simulated assistant →");
    assert(await panel.isVisible());
    assert.equal(await panel.locator("article").count(), 2);
    await click("Reset");
    await see("Enter demo");
    assert.deepEqual(errors, []);
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser.close();
}
