export function formatPlayers(min: number, max: number) {
  return min === max ? `${min}명` : `${min}~${max}명`;
}

// 소요 시간을 모르면 null입니다.
export function toMinutes(seconds: number | null) {
  return seconds === null ? null : Math.round(seconds / 60);
}
