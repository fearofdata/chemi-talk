/**
 * 케미 첫 진입용 예시 사람 — 등록한 사람이 없을 때 바로 눌러 체험할 수 있게 쓴다.
 * 가상의 인물이고, 정보 수정에서 언제든 지울 수 있다. (연예인·실존 인물 아님)
 * birth는 양력 기준.
 */
export const SAMPLE_PEOPLE = [
  {
    key: 'coworker',
    name: '김대리',
    role: '직장 동료',
    birth: '1990-07-02',
    gender: 'M',
    line: '업무 톤이 어디서 맞고 어디서 어긋나는지 볼 수 있어요',
  },
  {
    key: 'friend',
    name: '하은',
    role: '친한 친구',
    birth: '1996-05-12',
    gender: 'F',
    line: '오래 편한 사이가 어느 지점에서 서운해지는지 볼 수 있어요',
  },
];

export function sampleByKey(key) {
  return SAMPLE_PEOPLE.find((s) => s.key === key) || null;
}
