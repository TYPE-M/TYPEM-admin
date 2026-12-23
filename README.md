# TYPE:M admin

TYPE:M의 관리자 웹입니다.

## 기술 스택

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)

## 시작하기

Node.js 24.15 이상이 필요합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local`의 `API_BASE_URL`에 TYPEM-server 주소를 넣습니다.

client와 함께 켤 수 있도록 3001 포트를 씁니다. <http://localhost:3001>에서 확인합니다.

| 명령어              | 하는 일        |
| ------------------- | -------------- |
| `npm run build`     | 배포용 빌드    |
| `npm run lint`      | ESLint 검사    |
| `npm run typecheck` | 타입 검사      |
| `npm run test`      | 테스트         |
| `npm run format`    | 코드 포맷 정리 |

## 로그인

- DataGSM에 돌아올 주소 `http://localhost:3001/login/callback`을 등록해야 합니다. 배포한 주소는 `https://배포한-주소/login/callback`입니다.
- TYPEM-server가 관리자 웹의 돌아올 주소를 지원해야 실제로 로그인할 수 있습니다. ([TYPEM-server#14](https://github.com/TYPE-M/TYPEM-server/issues/14))
- 서버 DB의 `users.role`이 `ADMIN`인 계정만 화면을 볼 수 있습니다.

## Git 규칙

- 브랜치: `main`(출시), `develop`(개발), `feature/내용`, `fix/내용`, `refactor/내용`, `chore/내용`, `release/버전`, `hotfix/내용`
- `develop`에서 분기하고 `develop`으로 PR을 보냅니다. `hotfix`만 `main`에서 분기합니다.
- 커밋: `type :: 작업내용 #이슈번호` (예: `fix :: 로그인 API 연결 오류 수정 #1`)
- PR 제목: `[type/#이슈번호] 작업 내용`, 이슈 제목: `[type] 작업 내용`
- 타입: `feat`, `fix`, `design`, `style`, `refactor`, `docs`, `revert`, `test`, `chore`
