# 시니어On 공식 웹사이트 배포

운영 호스팅은 Cloudflare Pages입니다. GitHub Pages 전용 워크플로는 제거했습니다.
GitHub Actions에 카카오 키를 새로 등록할 필요는 없습니다. 기존 Cloudflare 환경변수와 카카오 앱 키는 유지하세요.

## 로컬 실행
```sh
cd SeniorON_AccountDeletion
npm ci
npm run dev
```

## 빌드 확인
```sh
npm run lint
npm run build
npm run test:build
```

## 운영 배포 전 확인
- 기존 Cloudflare 프로젝트의 운영 도메인, Production branch, Root directory, Build command, Build output directory를 확인합니다.
- React 앱 빌드 결과는 SeniorON_AccountDeletion/dist입니다. 실제 Cloudflare 설정은 확인 후 변경해야 합니다.
- 카카오 redirect URI는 운영 도메인 기준으로 프론트·카카오 콘솔·백엔드가 일치해야 합니다.
- Firebase 승인 도메인과 백엔드 CORS도 기존 Cloudflare 운영 도메인 기준으로 확인합니다.
- GitHub Pages 주소에서 받은 CORS 403은 Cloudflare 도메인의 동작 결과가 아닙니다.
- 운영 개인정보처리방침 주소: https://senioron-privacy.pages.dev/?page=privacy
- 2026-12-02 사용자 요청에 따라 원격 GitHub Pages 설정을 변경 전의 Deploy from a branch / main / /(root)로 복원하고 API 재조회로 확인했습니다. Cloudflare 설정은 변경하지 않았습니다.

## 내용
소개는 src/pages/HomePage.tsx, 디자인은 src/official.css에서 관리합니다.
개인정보처리방침은 기존 privacy.md를 수정한 후 build.py로 루트 index.html을 재생성합니다.
React 정책 화면과 빌드된 privacy.html은 이 문서를 사용합니다.
기존 account-deletion.html 주소는 빌드 결과에서도 유지합니다.
이용약관과 Google Play 링크는 확정 후 연결합니다.

개인정보처리방침의 [확인 후 입력] 항목은 백엔드 운영 정보 확정 후 보완해야 합니다. 배포 여부와 별개로 현재 문안은 최종 확정본이 아닙니다.
