# UMCine · 10주차 웹 배포

## 로컬 확인

1. `pnpm install --frozen-lockfile`로 의존성을 설치합니다.
2. `.env.example`을 `.env.local`로 복사하고, 실제 영화 조회가 필요하면 TMDB 읽기 토큰을 `TMDB_ACCESS_TOKEN`에 넣습니다.
3. 백엔드 서버를 실행한 뒤 `pnpm dev`로 웹을 실행합니다. 배포와 같은 빌드는 `pnpm lint`, `pnpm build`, `pnpm start`로 확인합니다.

`NEXT_PUBLIC_API_BASE_URL`에는 브라우저가 접속할 수 있는 API 주소를 넣습니다. 로컬 화면에서는 기본값 `http://localhost:8080`을 사용할 수 있습니다. 공개 화면을 빌드할 때는 공개 HTTPS API 주소를 사용합니다.

## Vercel 프로젝트 설정

| 설정 | 값 |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | `frontend/week10/umcine` |
| Build Command | `pnpm build` |
| `NEXT_PUBLIC_API_BASE_URL` | 브라우저가 호출할 운영 HTTPS API 주소 |
| `TMDB_ACCESS_TOKEN` | TMDB 읽기 토큰. Next.js 서버에서만 사용 |

Vercel 환경 변수는 배포 대상(Production 또는 Preview)에 맞게 설정합니다. `NEXT_PUBLIC_API_BASE_URL`은 빌드 결과에 포함되므로 값을 변경하면 새로 배포합니다. `TMDB_ACCESS_TOKEN`은 서버의 영화 Route Handler가 읽으며 Git에 공유하는 예시 파일은 값을 비워 둡니다.

백엔드의 `FRONTEND_ORIGIN`에는 Vercel이 할당한 실제 웹 주소를 등록합니다. 브라우저에서 영화 목록·검색·상세·북마크, 회원가입·로그인·내 정보 수정과 새로고침을 확인합니다.
