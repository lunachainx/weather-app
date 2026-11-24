import './OutfitCard.css';
import type { OutfitRecommendation } from '../../utils/outfit';

interface OutfitCardProps {
  recommendation: OutfitRecommendation | null;
}

export function OutfitCard({ recommendation }: OutfitCardProps) {
  // 날씨를 아직 못 받았으면 그리지 않는다
  if (!recommendation) {
    return null;
  }

  // 추천 로직이 아직 비어 있을 때 안내 (client/src/utils/outfit.ts 작성 전)
  const hasClothes = recommendation.clothes.length > 0;
  const hasTips = recommendation.tips.length > 0;
  if (!hasClothes && !hasTips) {
    return (
      <div className="outfit-card">
        <h2>👕 오늘의 옷차림</h2>
        <p className="outfit-empty">추천 로직을 작성하면 여기에 표시돼요 (client/src/utils/outfit.ts)</p>
      </div>
    );
  }

  return (
    <div className="outfit-card">
      <h2>👕 오늘의 옷차림</h2>

      {/* 추천 옷: 태그 모양으로 */}
      {hasClothes && (
        <ul className="outfit-clothes">
          {recommendation.clothes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {/* 추가 안내 */}
      {hasTips && (
        <ul className="outfit-tips">
          {recommendation.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
