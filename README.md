# Web frontend (Next.js)

스캔·스왑·SEO용 Next 앱입니다. **전체 로드맵·SEO·다이어트 목록은 상위 [`../ROADMAP.md`](../ROADMAP.md) 를 참고하세요.**

## 로컬 실행

```bash
npm install
npm run dev
```

Express 레거시(`:3000`) + swapbot(`:4000`) 필요 시:

- `render-deploy`: `node server_final.js`
- `Newer Folder/backend`: `npm start`
- `.env`: `LEGACY_VERISCAN_ORIGIN=http://127.0.0.1:3000`

## 환경 변수

| 변수 | 용도 |
|------|------|
| `NEXT_PUBLIC_SITE_URL` | canonical·OG |
| `NEXT_PUBLIC_SITE_NAME` | 헤더·푸터·JSON-LD 브랜드명 |
| `LEGACY_VERISCAN_ORIGIN` | `/tron`, `/api/*` 프록시 |

## v1 페이지

| 경로 | 설명 |
|------|------|
| `/` | 스캔 (체인 선택 + 주소 검색) |
| `/swap` | USDT/USDC 스왑 (TRON iframe + EVM WC) |
| `/cross` | Coming soon · noindex |
| `/about`, `/services`, `/contact` | 소개·서비스·문의 |

## UI

Blockscan식 라이트 테마 (`#f6f7f8` / `#2563eb`). 지갑 연결 iframe은 `veriscan-connect-skin.css`로 톤 통일.
