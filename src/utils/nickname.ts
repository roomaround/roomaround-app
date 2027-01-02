const MIN_NICKNAME_LENGTH = 4;
const MAX_NICKNAME_LENGTH = 16;

// 완성형 한글은 2, 영문·숫자·_·-는 1로 셉니다.
function getNicknameLength(nickname: string) {
  return [...nickname].reduce((sum, char) => sum + (/[가-힣]/.test(char) ? 2 : 1), 0);
}

// 규칙에 맞으면 null, 어긋나면 화면에 보여줄 안내 문구를 돌려줍니다.
// 가입, 마이, 설정에서 같은 함수를 씁니다.
export function getNicknameError(nickname: string) {
  if (/\s/.test(nickname)) return '공백은 쓸 수 없어요';
  if (/[ㄱ-ㅎㅏ-ㅣ]/.test(nickname)) return '한글은 완성된 글자로 입력해 주세요';
  if (!/^[가-힣A-Za-z0-9_-]*$/.test(nickname)) return '한글, 영문, 숫자, _, -만 쓸 수 있어요';

  const length = getNicknameLength(nickname);
  if (length < MIN_NICKNAME_LENGTH) return '너무 짧아요. 한글 2자 또는 영문 4자 이상 입력해 주세요';
  if (length > MAX_NICKNAME_LENGTH) return '너무 길어요. 한글 8자 또는 영문 16자 이하로 입력해 주세요';
  if (!/[가-힣A-Za-z]/.test(nickname)) return '한글이나 영문을 하나 이상 넣어 주세요';
  return null;
}
