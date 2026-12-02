# 시니어On 공식 웹사이트

서비스 소개 · 개인정보처리방침 · 계정 삭제를 제공하는 React/Vite 웹사이트입니다.
확정된 데스크톱·모바일 Figma를 기준으로 구현하고 Pretendard를 사용합니다.

## 실행
```sh
cd SeniorON_AccountDeletion
npm ci
npm run dev
```

## 배포
운영 호스팅은 Cloudflare Pages입니다. [배포 안내](DEPLOYMENT.md)를 참고하세요.
GitHub Pages 전용 워크플로는 제거했습니다. 기존 Cloudflare 설정과 운영 도메인 확인 후 배포합니다.

## 정책 원문
privacy.md 수정 후 기존 build.py로 index.html을 재생성합니다.
React 정책 화면과 정적 privacy.html은 같은 생성 문서를 사용합니다.
루트 index.html은 정책 원본이고, 실제 새 웹사이트 게시물은 React 빌드 결과입니다.
