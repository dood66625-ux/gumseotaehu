import { expect, test } from "@playwright/test";
test("paid report samples explain the product and keep checkout visible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.route("**/api/readings/synthetic-elements", (r) =>
    r.fulfill({
      json: {
        id: "synthetic-elements",
        input: { name: "가온", age: "19+" },
        chart: {
          element: "목",
          trait: "새로운 것을 배우고 관계를 가꾸는",
          day: "甲",
          counts: { 목: 3, 화: 0, 토: 2, 금: 1, 수: 2 },
          pillars: ["甲子", "乙丑", "甲寅", "丁卯"],
          tenGods: ["비견", "겁재", "비견", "상관"],
          target: 2027,
        },
        preview: { cards: [] },
      },
    }),
  );
  await page.goto("/reading/preview?id=synthetic-elements");
  for (let i = 0; i < 5; i++) {
    await page.getByRole("button", { name: "다음 →", exact: true }).click();
    if (i === 2) {
      const prose = page.getByRole("region", {
        name: "일에서 드러나는 그대",
        exact: true,
      });
      await expect(prose).toContainText("힘이 나는 순간");
      await expect(prose).toContainText("강점의 다른 얼굴");
      await expect(prose).toContainText("이렇게 해보거라");
      await page.screenshot({
        path: "var/free-reading-work-" + test.info().project.name + ".png",
      });
    }
  }
  await expect(page.locator(".free-paid-bridge")).toContainText("도전가형");
  await expect(page.locator(".free-paid-bridge")).toContainText(
    "맞는 직업 TOP3",
  );
  const card = page.getByRole("button", { name: /운명서 미리 읽기/ });
  await expect(card).toBeVisible();
  const buy = page.getByRole("link", {
    name: "5,900원 할인 결제하기",
    exact: true,
  });
  await expect(buy).toHaveAttribute("href", "/checkout?id=synthetic-elements");
  for (const size of [
    { width: 360, height: 740 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(size);
    const rect = await buy.boundingBox();
    expect(rect!.y + rect!.height).toBeLessThanOrEqual(size.height);
    expect(rect!.x + rect!.width).toBeLessThanOrEqual(size.width);
  }
  await card.click();
  const dialog = page.getByRole("dialog", { name: "어떤 이야기가 담기는가" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("그대의 풀이 결과는 아니니라");
  // Check actual rendered foreground/background contrast in selected and unselected states.
  const contrast = async () =>
    dialog.locator("button").evaluateAll((buttons) => {
      const luminance = (rgb: string) => {
        const c = (rgb.match(/[\d.]+/g) || [])
          .slice(0, 3)
          .map(Number)
          .map((v) => {
            v /= 255;
            return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
          });
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      return buttons.map((b) => {
        const s = getComputedStyle(b);
        const a = luminance(s.color),
          c = luminance(s.backgroundColor);
        return (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
      });
    });
  for (const ratio of await contrast())
    expect(ratio).toBeGreaterThanOrEqual(4.5);

  await dialog
    .getByRole("button", { name: "연애와 인연", exact: true })
    .click();
  await expect(dialog.getByRole("heading", { level: 3 })).toHaveText(
    "그대를 편안하게 하는 사람을 알아보거라.",
  );
  await dialog
    .getByRole("button", { name: "태후의 편지", exact: true })
    .click();
  await expect(dialog.getByRole("heading", { level: 3 })).toContainText(
    "그대의 길을 버리지 말거라",
  );
  await page.mouse.move(0, 0);
  for (const ratio of await contrast())
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  await page.setViewportSize({ width: 390, height: 844 });
  await dialog.screenshot({
    path: "var/paid-sample-dialog-" + test.info().project.name + ".png",
  });
  await dialog.getByRole("button", { name: "살펴보았습니다" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(card).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({
    path: "var/paid-sample-" + test.info().project.name + ".png",
  });
});
