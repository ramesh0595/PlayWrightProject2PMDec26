import { Before, After, Status } from "@cucumber/cucumber";
import utils from "../Utility/BaseClass.js";

//Normal Hooks
Before(async function () {
  console.log("----Before Hook Executed----");
  this.browser = await utils.launchBrowser("chromium", false);
  this.context = await utils.launchContext(this.browser);
  this.page = await utils.launchPage(this.context);
  await utils.launchUrl(this.page, "https://www.facebook.com/");
});

After(async function (Scenario) {
  console.log("----After Hook Executed----");
  //  await this.page.screenshot({path:"tests/ScreenShots/image.png"})
  //await this.page.screenshot({ path: `tests/ScreenShots/${Date.now()}.png` });

  //get screenshot all passed and failed scenarios
  //  const scenarioName=Scenario.pickle.name.trim().replace(/[^a-zA-Z0-9]/g,"_")
  //  const filePath=`tests/ScreenShots/${scenarioName}.png`

  //  const screenshot=await this.page.screenshot({path:filePath,fullPage:true})
  //  await this.attach(screenshot,'image/png')

  //get screenshot All Failed scenarios only
  if (Scenario.result.status === Status.FAILED) {
    const scenarioName = Scenario.pickle.name
      .trim()
      .replace(/[^a-zA-Z0-9]/g, "_");
    const filePath = `tests/ScreenShots/${scenarioName}.png`;

    const screenshot = await this.page.screenshot({
      path: filePath,
      fullPage: true,
    });
    await this.attach(screenshot, "image/png");
  }
  await utils.pageClose(this.page);
});

//Ordered Hooks
// Before({ order: 1 }, async function () {
//   console.log("----Before Hook Executed----1");
// });
// Before({ order: 2 }, async function () {
//   console.log("----Before Hook Executed----2 ");
// });

// After({ order: 1 }, async function () {
//   console.log("----After Hook Executed----1");
// });

// After({ order: 2 }, async function () {
//   console.log("----After Hook Executed----2");
// });

//Tagged Hooks
// Before({tags: "@smoke"}, async function () {
//   console.log("----Before Hook Executed----1");
// });
// Before({tags: "@retest"}, async function () {
//   console.log("----Before Hook Executed----2 ");
// });

// After({tags: "@smoke"}, async function () {
//   console.log("----After Hook Executed----1");
// });

// After({tags: "@retest"}, async function () {
//   console.log("----After Hook Executed----2");
// });

//Combination of Ordered and Tagged Hooks
// Before({tags: "@smoke",order: 1}, async function () {
//   console.log("----Before Hook Executed----1");
// });
// Before({order: 2}, async function () {
//   console.log("----Before Hook Executed----2 ");
// });

// After({tags: "@smoke",order: 1}, async function () {
//   console.log("----After Hook Executed----1");
// });

// After({order: 2}, async function () {
//   console.log("----After Hook Executed----2");
// });
