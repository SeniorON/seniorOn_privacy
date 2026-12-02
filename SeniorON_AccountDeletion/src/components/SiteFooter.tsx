import { BrandLogo, contactEmail } from './SiteHeader'
import { siteUrl } from '../site'

export function SiteFooter() {
  return <footer className="official-footer">
    <div className="official-container">
      <a href={siteUrl()} aria-label="시니어On 서비스 소개"><BrandLogo /></a>
      <p>돌봄의 공백을 줄이는 따뜻한 연결</p>
      <nav aria-label="서비스 및 정책">
        <a href={siteUrl('privacy')}>개인정보처리방침</a>
        <span title="이용약관은 내용 확정 후 공개됩니다">이용약관 · 준비 중</span>
        <a href={siteUrl('account')}>계정 삭제</a>
      </nav>
      <address>시니어On | 대표 신연주<br />문의 <a href={`mailto:${contactEmail}`}>{contactEmail}</a></address>
      <small>© 2026 시니어On. All rights reserved.</small>
    </div>
  </footer>
}
