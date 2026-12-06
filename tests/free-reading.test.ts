import { expect, it } from "vitest";
import { freeReading } from "../lib/free-reading";
const chart = {
  day: "甲",
  element: "목",
  counts: { 목: 3, 화: 0, 토: 2, 금: 1, 수: 2 },
  pillars: ["甲子", "乙丑", "甲寅", null],
  tenGods: ["비견", "편인", "비견", null],
};
it("keeps free interpretation and the paid bridge tied to the existing type, without changing the chart", () => {
  const before = JSON.stringify(chart);
  const a = freeReading(chart);
  expect(a.type.name).toBe("분석가형");
  expect(a.cards[0].blocks[0].text).toContain("자료를 비교");
  expect(a.question).toContain("속도를 존중");
  const b = freeReading({ ...chart, tenGods: ["비견", "상관", "비견", null] });
  expect(b.type.name).toBe("창작가형");
  expect(b.cards[0].blocks[0].text).not.toBe(a.cards[0].blocks[0].text);
  expect(freeReading(chart)).toEqual(a);
  expect(JSON.stringify(chart)).toBe(before);
});
it("covers every month context without fabricating an unknown birth hour", () => {
  for (const god of [
    "비견",
    "겁재",
    "식신",
    "상관",
    "편재",
    "정재",
    "편관",
    "정관",
    "편인",
    "정인",
  ]) {
    const r = freeReading({ ...chart, tenGods: [null, god, null, null] });
    expect(r.type.god).toBe(god);
    expect(r.cards).toHaveLength(2);
    expect(r.cards[0].blocks).toHaveLength(3);
    expect(r.cards[1].blocks[0].text.length).toBeGreaterThan(60);
  }
});
