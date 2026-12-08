import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const SCREENSHOT_DIR = path.resolve(process.cwd(), "screenshots");

function attachErrorMonitors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];
  const badResponses: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });

  page.on("requestfailed", (req) => {
    const errorText = req.failure()?.errorText ?? "unknown";
    if (errorText === "net::ERR_ABORTED") return;
    failedRequests.push(`${req.url()} (${errorText})`);
  });

  page.on("response", (res) => {
    if (res.status() >= 400) {
      badResponses.push(`${res.status()} ${res.url()}`);
    }
  });

  return {
    assertClean() {
      expect(consoleErrors, "Console errors detected").toEqual([]);
      expect(pageErrors, "Uncaught page errors detected").toEqual([]);
      expect(failedRequests, "Failed network requests detected").toEqual([]);
      expect(badResponses, "HTTP >= 400 responses detected").toEqual([]);
    },
  };
}

async function prepareFullPageAndVerifyImages(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  const scrollHeight = await page.evaluate(
    () => document.documentElement.scrollHeight
  );

  for (let y = 0; y <= scrollHeight; y += 400) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(110);
  }

  await page.waitForTimeout(550);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);

  // Verify zero horizontal overflow
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(
    overflow.scrollWidth,
    `Horizontal overflow: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
  ).toBeLessThanOrEqual(overflow.innerWidth);

  // Verify every visible image loaded cleanly (accounts for Next.js Activity hidden routes)
  const imageIssues = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll("img"));
    const issues: string[] = [];

    for (const img of imgs) {
      if (img.getClientRects().length === 0) continue;
      if (!img.complete) {
        await img.decode().catch(() => undefined);
      }
      if (!img.complete || img.naturalWidth === 0) {
        issues.push(img.getAttribute("src") || "unknown-img");
      }
    }

    return issues;
  });

  expect(imageIssues, "Broken or unloaded images detected").toEqual([]);
}

test.describe("Elena Vance Monograph QA & Contra Screenshots", () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test("Desktop (1440x900): interactive 3D art book, routes, curator index, lightbox, comparison slider, contact & screenshots", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const page = await context.newPage();
    const monitor = attachErrorMonitors(page);

    // 1. Homepage (/) — Interactive 3D Open Art Book + Contact Sheet
    await page.goto("/", { waitUntil: "networkidle" });
    await prepareFullPageAndVerifyImages(page);
    await expect(page.locator('[data-testid^="project-card-"]')).toHaveCount(6);

    const book = page.getByTestId("interactive-art-book");
    await expect(
      book.locator(':text("PLATE 01 / 06"):visible')
    ).toBeVisible();
    await expect(
      book.locator('h2:has-text("The Salt & Signal Coast"):visible')
    ).toBeVisible();

    // Capture crisp open Art Book spread at Plate 01
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "desktop-home.png"),
      fullPage: true,
    });

    // Turn page forward to Plate 02 ("October on Line 28") and wait for 3D flip settle
    await page.getByTestId("book-next-page").click();
    const pencilBtn = book.locator(
      'button:has-text("01 Pencil Rough"):not([disabled]):visible'
    );
    await expect(pencilBtn).toBeVisible({ timeout: 5000 });
    await expect(
      book.locator(':text("PLATE 02 / 06"):visible')
    ).toBeVisible();
    await expect(
      book.locator('h2:has-text("October on Line 28"):visible')
    ).toBeVisible();

    // Switch studio layer to 01 Pencil Rough and back to 03 Final Plate
    await pencilBtn.click();
    await expect(
      book.locator(':text("Fig. 02 · 01 Pencil Rough"):visible')
    ).toBeVisible();
    await book
      .locator('button:has-text("03 Final Plate"):not([disabled]):visible')
      .click();

    // Turn back to Plate 01
    await page.getByTestId("book-prev-page").click();
    await expect(
      book.locator('h2:has-text("The Salt & Signal Coast"):visible')
    ).toBeVisible({ timeout: 5000 });

    // 2. Portfolio Gallery (/work) + Filters + Curator Index + Keyboard Lightbox
    await page.goto("/work", { waitUntil: "networkidle" });
    await prepareFullPageAndVerifyImages(page);

    const filterGroup = page.getByRole("group", {
      name: "Filter projects by category",
    });

    await filterGroup.getByRole("button", { name: "Editorial" }).click();
    await expect(page.getByText("02 works")).toBeVisible();

    await filterGroup.getByRole("button", { name: "Character Design" }).click();
    await expect(page.getByText("02 works")).toBeVisible();

    await filterGroup.getByRole("button", { name: "Book & Packaging" }).click();
    await expect(page.getByText("01 work")).toBeVisible();

    await filterGroup.getByRole("button", { name: "Personal Studies" }).click();
    await expect(page.getByText("01 work")).toBeVisible();

    await filterGroup.getByRole("button", { name: "All" }).click();
    await expect(page.getByText("06 works")).toBeVisible();

    // Toggle Curator Index view and back to Plate Grid
    await page.getByRole("button", { name: "Curator Index" }).click();
    await expect(page.getByText("PREVIEW · PLATE 01")).toBeVisible();
    await page.getByRole("button", { name: "Plate Grid" }).click();

    // Open Lightbox and test ArrowRight, ArrowLeft, Escape
    await page
      .getByRole("button", {
        name: "Inspect The Salt & Signal Coast in lightbox",
      })
      .click();

    const lightbox = page.getByTestId("lightbox-modal");
    await expect(lightbox).toBeVisible();
    await expect(lightbox.getByText("01 / 06")).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(lightbox.getByText("02 / 06")).toBeVisible();
    await expect(
      lightbox.getByRole("heading", { name: "October on Line 28" })
    ).toBeVisible();

    await page.keyboard.press("ArrowLeft");
    await expect(lightbox.getByText("01 / 06")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();

    // 3. Individual Project Case Study (/work/the-salt-and-signal-coast)
    await page.goto("/work/the-salt-and-signal-coast", {
      waitUntil: "networkidle",
    });
    await prepareFullPageAndVerifyImages(page);
    await expect(page.getByText("Condé Nast Traveler")).toBeVisible();
    await expect(
      page.getByRole("slider", {
        name: "Compare process sketch and final artwork",
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Thumbnail & Rough Sketch" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Color Script & Mood" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Final Commercial Piece" })
    ).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "desktop-project.png"),
      fullPage: true,
    });

    // Adjacent project navigation
    await page.getByRole("link", { name: /Next Project/i }).click();
    await expect(page).toHaveURL(/\/work\/october-on-line-28/);
    await prepareFullPageAndVerifyImages(page);

    // 4. About Page (/about)
    await page.goto("/about", { waitUntil: "networkidle" });
    await prepareFullPageAndVerifyImages(page);
    await expect(
      page.getByRole("heading", { name: "Selected Clients & Publications" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Commission Process" })
    ).toBeVisible();

    // 5. Contact / Commissions (/contact)
    await page.goto("/contact", { waitUntil: "networkidle" });
    await prepareFullPageAndVerifyImages(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "desktop-contact.png"),
      fullPage: true,
    });

    // Copy email clipboard interaction
    await page.getByTestId("copy-email-button").click();
    await expect(page.getByTestId("copy-email-button")).toContainText("Copied");

    // Empty submit validation
    await page.getByRole("button", { name: /Send Commission Inquiry/i }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();

    // Valid form submission
    await page.getByLabel("Name").fill("Marcus Reed, Art Director");
    await page.getByLabel("Email").fill("marcus@monocle.example");
    await page.getByLabel("Target Timeline").fill("February 2027 print lock");
    await page
      .getByLabel("Project Brief")
      .fill(
        "Commissioning a full-page opener and two interior spot illustrations for our spring architectural issue."
      );
    await page.getByRole("button", { name: /Send Commission Inquiry/i }).click();

    await expect(page.getByTestId("commission-confirmation")).toBeVisible();
    await expect(page.getByTestId("commission-confirmation")).toContainText(
      "Marcus Reed, Art Director"
    );

    monitor.assertClean();
    await context.close();
  });

  test("Mobile (390x844): sketchbook page turn, TOC drawer open/close, all routes overflow check & mobile screenshot", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    const monitor = attachErrorMonitors(page);

    // 1. Mobile Homepage (/)
    await page.goto("/", { waitUntil: "networkidle" });
    await prepareFullPageAndVerifyImages(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "mobile-home.png"),
      fullPage: true,
    });

    // Flip page on mobile sketchbook
    await page.getByTestId("book-next-page").click();
    await expect(
      page
        .getByTestId("interactive-art-book")
        .locator(':text("PLATE 02 / 06"):visible')
    ).toBeVisible({ timeout: 5000 });
    await prepareFullPageAndVerifyImages(page);

    // 2. Mobile menu drawer open/close & navigation
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const drawer = page.locator("#mobile-menu-drawer");
    await expect(drawer).toBeVisible();

    await page.getByRole("button", { name: "Close navigation menu" }).click();
    await expect(drawer).toBeHidden();

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: /Work/ }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(drawer).toBeHidden();
    await prepareFullPageAndVerifyImages(page);

    // 3. Remaining routes on mobile
    for (const route of [
      "/work/the-salt-and-signal-coast",
      "/about",
      "/contact",
    ]) {
      await page.goto(route, { waitUntil: "networkidle" });
      await prepareFullPageAndVerifyImages(page);
    }

    monitor.assertClean();
    await context.close();
  });
});
