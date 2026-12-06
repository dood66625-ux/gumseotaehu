/** Plain readings anchored to the existing chart, without new predictions. */
export function previewExplanations(chart: {
  day: string;
  element: string;
  trait: string;
  counts: Record<string, number>;
  pillars: (string | null)[];
}) {
  const max = Math.max(...Object.values(chart.counts));
  const highest = Object.entries(chart.counts)
    .filter(([, count]) => count === max)
    .map(([element]) => element)
    .join("·");
  return {
    pillars: `네 칸은 태어난 해·달·날·시각을 옛 달력의 글자로 적은 것이니라. 네 칸 모두가 서로 다른 네 성격이라는 뜻은 아니니라. 날의 기운인 ${chart.day}(${chart.element})는 그대를 읽는 중심으로 삼느니라. 이를 바탕으로, ${chart.trait} 모습을 살펴보는 것이니라.${chart.pillars[3] ? "" : " 태어난 시각은 몰라서 비워 두었느니라."}`,
    elements: `${highest}의 표시가 가장 많구나. 그대의 금서는 ${chart.element}의 결을 중심으로 ${chart.trait} 모습을 살피느니라. 이를테면 목은 자라고 시도하는 모습, 화는 표현하는 모습, 토는 꾸준히 지키는 모습, 금은 기준을 세우는 모습, 수는 깊이 생각하는 모습에 빗대느니라. 개수의 크기를 좋고 나쁨의 등급으로 읽지는 말거라. 적거나 없는 표시도 능력이나 운이 없다는 뜻은 아니니라.`,
  };
}
