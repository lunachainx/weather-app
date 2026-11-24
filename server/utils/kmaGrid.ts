// 위경도(latitude, longitude)를 기상청 격자좌표(nx, ny)로 변환
//
// 기상청 동네예보는 한반도를 5km 간격 격자로 나눠서 자료를 제공한다.
// 그래서 API에는 위경도 대신 격자 번호(nx, ny)를 넣어야 한다.
// 아래 계산은 기상청이 공개한 변환 공식(람베르트 정각원추도법, LCC)을 그대로 옮긴 것이다.

// 지도 투영에 쓰는 기상청 공식 상수
const EARTH_RADIUS_KM = 6371.00877; // 지구 반경 (km)
const GRID_SPACING_KM = 5.0; // 격자 간격 (km)
const STANDARD_LATITUDE_1 = 30.0; // 투영 위도 1 (도)
const STANDARD_LATITUDE_2 = 60.0; // 투영 위도 2 (도)
const ORIGIN_LONGITUDE = 126.0; // 기준점 경도 (도)
const ORIGIN_LATITUDE = 38.0; // 기준점 위도 (도)
const ORIGIN_X = 43; // 기준점 X 격자 번호
const ORIGIN_Y = 136; // 기준점 Y 격자 번호

// 도(degree)를 라디안으로 바꾸는 비율
const DEGREE_TO_RADIAN = Math.PI / 180.0;

// 위경도를 받아서 { nx, ny } 격자좌표를 돌려준다
// 기상청 격자좌표
export interface KmaGrid {
  nx: number;
  ny: number;
}

export function convertLatLonToGrid(latitude: number, longitude: number): KmaGrid {
  // 지구 반경을 격자 단위로 바꾼다
  const radiusInGrid = EARTH_RADIUS_KM / GRID_SPACING_KM;

  // 상수들을 라디안으로 바꾼다
  const standardLatitude1 = STANDARD_LATITUDE_1 * DEGREE_TO_RADIAN;
  const standardLatitude2 = STANDARD_LATITUDE_2 * DEGREE_TO_RADIAN;
  const originLongitude = ORIGIN_LONGITUDE * DEGREE_TO_RADIAN;
  const originLatitude = ORIGIN_LATITUDE * DEGREE_TO_RADIAN;

  // 투영 계산에 쓰는 중간값 sn (원추 상수)
  let coneConstant = Math.tan(Math.PI * 0.25 + standardLatitude2 * 0.5) / Math.tan(Math.PI * 0.25 + standardLatitude1 * 0.5);
  coneConstant = Math.log(Math.cos(standardLatitude1) / Math.cos(standardLatitude2)) / Math.log(coneConstant);

  // 투영 계산에 쓰는 중간값 sf (축척 계수)
  let scaleFactor = Math.tan(Math.PI * 0.25 + standardLatitude1 * 0.5);
  scaleFactor = (Math.pow(scaleFactor, coneConstant) * Math.cos(standardLatitude1)) / coneConstant;

  // 기준점까지의 거리 ro
  let originDistance = Math.tan(Math.PI * 0.25 + originLatitude * 0.5);
  originDistance = (radiusInGrid * scaleFactor) / Math.pow(originDistance, coneConstant);

  // 변환할 지점까지의 거리 ra
  let pointDistance = Math.tan(Math.PI * 0.25 + latitude * DEGREE_TO_RADIAN * 0.5);
  pointDistance = (radiusInGrid * scaleFactor) / Math.pow(pointDistance, coneConstant);

  // 기준 경도와의 각도 차이 theta (-π ~ π 범위로 맞춘다)
  let angle = longitude * DEGREE_TO_RADIAN - originLongitude;
  if (angle > Math.PI) {
    angle = angle - 2.0 * Math.PI;
  }
  if (angle < -Math.PI) {
    angle = angle + 2.0 * Math.PI;
  }
  angle = angle * coneConstant;

  // 최종 격자 번호 (반올림)
  const nx = Math.floor(pointDistance * Math.sin(angle) + ORIGIN_X + 0.5);
  const ny = Math.floor(originDistance - pointDistance * Math.cos(angle) + ORIGIN_Y + 0.5);

  return { nx, ny };
}

