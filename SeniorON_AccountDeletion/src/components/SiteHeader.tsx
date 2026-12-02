import { assetUrl, siteUrl } from '../site'

export const contactEmail = 'senioron.official@gmail.com'

export function BrandLogo() {
  return <span className="brand-logo">
    <img className="brand-logo-white" src={assetUrl('auth-logo.png')} alt="시니어On" width="158" height="39" />
    <img className="brand-logo-color" src={assetUrl('auth-logo.png')} alt="" aria-hidden="true" width="158" height="39" />
  </span>
}

export function SiteHeader({ page = 'account' }: { page?: 'home' | 'privacy' | 'account' }) {
  return <header className="site-header">
    <div className="header-inner">
      <a className="brand-lockup" href={siteUrl()} aria-label="시니어On 서비스 소개">
        <BrandLogo />
      </a>
      <nav className="site-tabs" aria-label="주요 페이지">
        <a href={siteUrl()} aria-current={page === 'home' ? 'page' : undefined}>서비스 소개</a>
        <a href={siteUrl('privacy')} aria-current={page === 'privacy' ? 'page' : undefined}>개인정보처리방침</a>
        <a href={siteUrl('account')} aria-current={page === 'account' ? 'page' : undefined}>계정 삭제</a>
      </nav>
    </div>
  </header>
}
