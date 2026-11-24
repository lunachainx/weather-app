// ─────────────────────────────────────────────
// 옷차림 추천 로직  ✍️ 직접 작성할 파일
//
// 이 앱의 차별점. API 없이 날씨 숫자만 보고 무엇을 입을지 정한다.
// 규칙은 CLAUDE.md의 "옷차림 추천 로직" 표를 따른다.
//
// 화면 연결(App.tsx → OutfitCard)은 이미 되어 있어서,
// 아래 함수가 값을 돌려주기만 하면 바로 화면에 표시된다.
// ─────────────────────────────────────────────

// 입력: 추천에 쓰는 날씨 값
export interface OutfitInput {
  currentTemperature: number; // 지금 기온 (℃)
  minTemperature: number | null; // 오늘 최저기온 (℃) — 예보를 못 받으면 null
  maxTemperature: number | null; // 오늘 최고기온 (℃) — 예보를 못 받으면 null
  maxPrecipitationProbability: number | null; // 오늘 최대 강수확률 (%) — 예보를 못 받으면 null
}

// 출력: 추천 결과
export interface OutfitRecommendation {
  clothes: string[]; // 추천 옷 목록  예) ['코트', '히트텍', '니트', '두꺼운 바지']
  tips: string[]; // 추가 안내 문구 예) ['우산 챙기세요', '일교차가 커요. 겉옷 챙기세요']
}

// 날씨를 보고 옷차림을 추천한다
// 아직 안 쓰는 인자라 tsc의 "사용하지 않는 인자" 검사에 걸리지 않도록 앞에 _를 붙여 둠 → 구현할 때 _를 지우고 사용
export function recommendOutfit(_weatherInput: OutfitInput): OutfitRecommendation {
  // TODO(직접 작성): 1단계 - 기온 구간별 기본 옷차림 (CLAUDE.md 표)
  // TODO(직접 작성): 2단계 - 강수확률이 높으면 우산 안내
  // TODO(직접 작성): 3단계 - 일교차(최고 - 최저)가 크면 겉옷 안내

  return {
    clothes: [],
    tips: [],
  };
}
