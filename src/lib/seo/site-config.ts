/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "알든치과",
  /** 로고 글자. 관리자와 없는 화면에서 쓴다. 사이트의 이름은 병원 정보를 따른다. */
  wordmark: "ALDEN",
  title: "알든치과 ALDEN | 점심과 저녁에 예약하는 치과",
  description: "평일 점심시간과 퇴근 후에 가능한 진료와 예상 종료 시간을 확인하고 예약을 신청할 수 있습니다.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
