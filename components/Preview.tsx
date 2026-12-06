"use client";
import { freeReading } from "../lib/free-reading";
import PaidReportSample from "./PaidReportSample";
import FiveElementsChart from "./FiveElementsChart";
import DiscountCheckoutLabel from "./DiscountCheckoutLabel";
import ReportType from "./ReportType";
import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import {
  PRODUCT_REGULAR_PRICE_TEXT,
  REPORT_WEB_PAGE_COUNT,
  REPORT_WEB_PAGE_NOTE,
} from "../lib/product";
import Link from "next/link";
import { previewExplanations } from "../lib/preview-explanations";
import ScreenFlow from "./ScreenFlow";
import { useLoad, Loading, ErrorBox } from "./client";
import { chapterTitles } from "../lib/report-titles";
export default function Preview({ id }: { id: string }) {
  const list = useRef<HTMLDialogElement>(null);
  preload("/empress-expressions-1.webp", {
    as: "image",
    fetchPriority: "high",
  });
  useEffect(() => {
    preload("/empress-expressions-2.webp", {
      as: "image",
      fetchPriority: "low",
    });
  }, []);
  const { data: r, error } = useLoad<any>("readings/" + id);
  if (error) return <ErrorBox error={error} />;
  if (!r) return <Loading />;
  const explanation = previewExplanations(r.chart);
  const reading = freeReading(r.chart);
  return (
    <>
      <ScreenFlow
        pages={[
          {
            title: `${r.input.name} 님의 기운`,
            content: <ReportType chart={r.chart} compact />,
          },
          {
            title: "그대의 사주 기둥",
            content: (
              <section className="preview-explained">
                <div className="pillars">
                  {r.chart.pillars.map((p: string | null, i: number) => (
                    <div className="pillar" key={i}>
                      <small>{["년주", "월주", "일주", "시주"][i]}</small>
                      <b>{p || "미상"}</b>
                      <small>{r.chart.tenGods[i] || "산출 제외"}</small>
                    </div>
                  ))}
                </div>
                <p className="preview-explanation">{explanation.pillars}</p>
              </section>
            ),
          },
          {
            title: "그대의 오행",
            content: (
              <section className="preview-explained">
                <FiveElementsChart counts={r.chart.counts} />
                <p className="preview-explanation">{explanation.elements}</p>
              </section>
            ),
          },
          ...reading.cards.map((card) => ({
            title: card.title,
            content: (
              <section
                className="free-reading-scroll"
                tabIndex={0}
                aria-label={card.title + " 풀이"}
              >
                {card.blocks.map((block) => (
                  <div className="free-reading-block" key={block.label}>
                    <h2>{block.label}</h2>
                    <p>{block.text}</p>
                  </div>
                ))}
                <p className="free-reading-next">{card.teaser}</p>
              </section>
            ),
          })),
          {
            title: "그대에게 남은 질문",
            content: (
              <section className="preview-purchase">
                <p className="quote preview-invitation">{reading.question}</p>
                <div
                  className="preview-offer-scroll"
                  tabIndex={0}
                  aria-label="무료 풀이에서 이어지는 운명서 내용"
                >
                  <div className="free-paid-bridge">
                    <p>
                      무료에서는{" "}
                      <strong>{reading.type.name}의 성향과 일상의 모습</strong>
                      을 살폈느니라. 운명서에서는 그 결을 이어 다음 질문을 더
                      깊이 살피느니라.
                    </p>
                    <ul>
                      <li>
                        <strong>어떤 일을 고를까?</strong> 맞는 직업 TOP3와
                        강점·주의점
                      </li>
                      <li>
                        <strong>어떤 사람과 편할까?</strong> 맞는 사람 TOP3와
                        관계 조언
                      </li>
                      <li>
                        <strong>언제 무엇을 돌아볼까?</strong> 대운·연간·월별
                        흐름과 세 번의 자문
                      </li>
                    </ul>
                  </div>
                  <PaidReportSample />
                </div>
                {r.purchaseEligible !== false &&
                r.input.age !== "14-18" &&
                r.input.age !== "under14" ? (
                  <div className="preview-discount">
                    <Link
                      className="button"
                      href={"/checkout?id=" + id}
                      aria-description={`정상가 ${PRODUCT_REGULAR_PRICE_TEXT}원에서 할인된 금액입니다.`}
                    >
                      <DiscountCheckoutLabel />
                    </Link>
                  </div>
                ) : (
                  <p className="notice">
                    만 14~18세 유료 구매는 보호자 확인 절차 준비 전까지 제한하고
                    있느니라. 무료 풀이를 살펴보거라.
                  </p>
                )}
                <button
                  type="button"
                  className="chapter-list-trigger"
                  onClick={() => list.current?.showModal()}
                >
                  운명서 구성 살펴보기 ↗
                </button>
                <p className="hint">
                  웹·PDF · 1년 재열람 ·{" "}
                  <Link href="/legal/refund">환불 규정</Link>
                </p>
              </section>
            ),
          },
        ]}
      />
      <dialog
        ref={list}
        className="chapter-dialog"
        aria-labelledby="chapter-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < rect.left ||
              event.clientX > rect.right ||
              event.clientY < rect.top ||
              event.clientY > rect.bottom
            )
              list.current?.close();
          }
        }}
      >
        <button
          type="button"
          className="dialog-close"
          aria-label="금기 목록 닫기"
          onClick={() => list.current?.close()}
        >
          ×
        </button>
        <p className="eyebrow">禁書 · 한 사람을 위한 한 권</p>
        <h2 id="chapter-dialog-title">
          {REPORT_WEB_PAGE_COUNT}페이지의 운명서 구성
        </h2>
        <p>
          핵심 풀이 9개 주제에 대표 타입, 직업·관계 TOP3, 장단점, 태후의 편지와
          자문, 전체보기를 더했느니라.
        </p>
        <ol>
          {chapterTitles.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ol>
        <p>그대를 이해하고, 앞으로의 선택을 돌아보는 한 권이니라.</p>
        <p className="hint">{REPORT_WEB_PAGE_NOTE}</p>
      </dialog>
    </>
  );
}
