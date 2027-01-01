/** 최대 글자 수의 이 비율을 넘으면 알려준다. 처음부터 보이면 칸마다 숫자가 붙어 어수선하다. */
const NOTICE_RATIO = 0.8;

export type CharacterLimit = {
  /** 1,000자 중 820자 */
  label: string;
  /** 더 쓸 수 없는지 */
  full: boolean;
};

/** 글자 수가 최대에 가까우면 알려줄 내용을 주고, 아직 여유가 있으면 null을 준다. */
export function checkCharacterLimit(
  length: number,
  max: number | undefined,
): CharacterLimit | null {
  if (!max || length < max * NOTICE_RATIO) return null;
  const format = (count: number) => count.toLocaleString("ko-KR");
  return {
    label: `${format(max)}자 중 ${format(length)}자`,
    full: length >= max,
  };
}
