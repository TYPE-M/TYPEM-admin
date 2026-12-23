/** 서버에 관리자 API가 생기기 전까지 내용 대신 보여준다. */
export function Preparing() {
  return (
    <p className="rounded-lg border border-default bg-surface p-8 text-body-m text-body shadow-card">
      아직 준비하고 있어요.
    </p>
  );
}
