# fantasy-ui

Fantasy Yagoo 웹 클라이언트 (PWA).

## 스택

Next.js (App Router) · TypeScript · Tailwind CSS v4 · zustand · TanStack Query · Serwist

## 시작하기

Node.js 26과 pnpm 12가 필요합니다. nvm을 쓴다면 `nvm use`로 버전을 맞출 수 있습니다.

```bash
pnpm install
pnpm dev
```

| 명령 | 설명 |
|---|---|
| `pnpm dev` | 개발 서버 (서비스 워커는 등록하지 않음) |
| `pnpm build && pnpm start` | 프로덕션 빌드와 실행 (PWA 확인용) |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | 타입 검사 |

## 구조

- `src/app/globals.css`: Figma에서 옮긴 디자인 토큰. 팀 색상은 `<html data-team>`으로 바뀝니다.
- `src/app/sw.ts`: 서비스 워커와 캐시 정책
- `src/stores`: zustand 스토어
- `src/lib`: 공용 모듈 (QueryClient, 구단 목록)
