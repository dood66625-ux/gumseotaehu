"use client";
import { useRef, useState } from "react";
const samples = [
  {
    label: "직업과 성장",
    title: "잘하는 일과, 오래 버틸 수 있는 일은 다르니라.",
    paragraphs: [
      "새로운 방법을 떠올리고 직접 시험할 때 힘이 나는 사람이라면, 정해진 방식만 반복하는 자리에서는 쉽게 지칠 수 있느니라. 직함보다 하루 동안 무엇을 하는지를 먼저 살펴보거라.",
      "기획·개발·문제 해결처럼 스스로 판단하고 결과를 확인할 수 있는 일을 후보로 두어보거라. 다만 생각이 많아 시작을 미루는 버릇은 경계해야 하느니라.",
      "당장 이직을 결정하기보다, 관심 있는 일을 작은 프로젝트로 경험해보거라. 끝낸 뒤에도 다시 해보고 싶은지, 주변에서 어떤 도움을 청하는지 기록하면 선택의 기준이 더 또렷해지리라.",
    ],
  },
  {
    label: "연애와 인연",
    title: "그대를 편안하게 하는 사람을 알아보거라.",
    paragraphs: [
      "혼자 생각을 정리할 시간이 필요한 사람에게는, 답을 재촉하지 않고 기다려주는 태도가 큰 힘이 되느니라. 설레는 순간만큼 의견이 다를 때 어떻게 대화하는지도 살펴보거라.",
      "말수가 적다는 이유로 마음까지 전해졌다고 여기지는 말거라. ‘지금은 생각할 시간이 필요하다’는 한마디가 상대의 불안을 덜어줄 수 있느니라.",
      "그대와 맞는 관계를 고를 때에는 약속을 지키는지, 거절을 존중하는지, 다툰 뒤 대화를 다시 시작할 수 있는지를 보거라. 인연의 이름보다 함께 있을 때의 모습을 기준으로 삼아보거라.",
    ],
  },
  {
    label: "태후의 편지",
    title: "남보다 늦었다는 이유로 그대의 길을 버리지 말거라.",
    paragraphs: [
      "확신이 생길 때까지 기다리다 보면, 준비하는 시간이 그대를 지켜주기도 하고 붙들어두기도 하느니라. 오늘의 망설임이 부족함 때문인지, 실패하고 싶지 않은 마음 때문인지 조용히 물어보거라.",
      "그대에게 필요한 것은 거창한 결심보다 끝낼 수 있는 작은 약속일 수 있느니라. 이번 주에 마칠 일 하나를 정하고, 그 일을 끝낸 자신을 가볍게 넘기지 말거라.",
      "이 글이 그대의 선택을 대신하지는 않느니라. 다만 스스로를 몰아세울 때 잠시 멈추고, 무엇을 지키며 살아가고 싶은지 돌아보는 자리가 되기를 바라노라.",
    ],
  },
];
export default function PaidReportSample() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const sample = samples[selected];
  return (
    <>
      <button
        type="button"
        className="paid-sample-card"
        onClick={() => dialog.current?.showModal()}
      >
        <span className="paid-sample-kicker">
          운명서 미리 읽기 · 가상 인물 예시
        </span>
        <strong>나에게 맞는 일, 어떤 관계를 고를지.</strong>
        <span>
          풀이의 깊이와 문장을 먼저 살펴보거라 <b aria-hidden="true">↗</b>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="chapter-dialog paid-sample-dialog"
        aria-labelledby="paid-sample-title"
      >
        <button
          type="button"
          className="dialog-close"
          aria-label="미리 읽기 닫기"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <p className="eyebrow">금서 미리 읽기</p>
        <h2 id="paid-sample-title">어떤 이야기가 담기는가</h2>
        <p className="hint">
          가상 인물을 위한 문체·구성 예시이며, 그대의 풀이 결과는 아니니라. 실제
          운명서는 입력한 출생정보에 따라 달라지느니라.
        </p>
        <div
          className="paid-sample-options"
          role="group"
          aria-label="예시 주제"
        >
          {samples.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <article className="paid-sample-excerpt" aria-live="polite">
          <h3>{sample.title}</h3>
          {sample.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>
        <button
          type="button"
          className="button"
          onClick={() => dialog.current?.close()}
        >
          살펴보았습니다
        </button>
      </dialog>
    </>
  );
}
