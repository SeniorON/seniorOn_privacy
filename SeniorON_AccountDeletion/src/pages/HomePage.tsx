import { BrandLogo, SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import { siteUrl } from '../site'

const features = [
  ['더 편안한 휴대폰 사용', '큰 글씨와 간단한 홈 화면으로', '시니어의 일상을 편리하게 도와요.'],
  ['함께 챙기는 하루', '복약 시간과 병원 일정을 정리하고,', '가족이 함께 일상을 살펴요.'],
  ['가족을 잇는 작은 안부', '사진으로 일상을 나누고,', '시니어의 알림으로 안부를 확인해요.'],
]
const steps = [
  ['앱을 설치해요', '출시 후 Google Play에서', '시니어On을 만나보세요.'],
  ['각자의 역할로 가입해요', '시니어와 보호자,', '나에게 맞는 모드를 선택해요.'],
  ['시니어 코드로 연결해요', '코드 하나로 가족을 연결하고', '서로의 일상을 함께해요.'],
]

export function HomePage() {
  return <div className="site-shell official-home">
    <a className="skip-link" href="#main-content">본문으로 바로가기</a>
    <SiteHeader page="home" />
    <main id="main-content">
      <section className="official-hero" aria-labelledby="intro-title">
        <div className="official-container hero-layout">
          <div className="hero-copy">
            <p className="official-eyebrow">시니어와 가족을 위한 일상 돌봄</p>
            <h1 id="intro-title">떨어져 있어도,<br /><strong>돌봄은 가까이.</strong></h1>
            <p className="hero-description">매일 곁에 있지 못해도, 마음은 닿을 수 있도록.<br />시니어On은 가족을 연결해 돌봄의 공백을 줄여갑니다.</p>
            <p className="launch-badge">Google Play 출시 준비 중</p>
            <p className="launch-caption">출시 예정 · 무료로 시작하는 가족 돌봄</p>
          </div>
          <aside className="hero-note" aria-label="시니어On이 전하는 마음">
            <BrandLogo />
            <p className="hero-note-title">오늘의 안부가<br />내일의 안심으로.</p>
            <p>작은 연결이 쌓여<br />가족의 일상이 더 가까워집니다.</p>
            <ul className="hero-tags" aria-label="함께하는 가치"><li>안부</li><li>일상</li><li>가족</li></ul>
          </aside>
        </div>
      </section>
      <section className="official-features official-container" aria-labelledby="features-title">
        <h2 id="features-title">가족의 하루에,<br />꼭 필요한 연결만.</h2>
        <p className="section-description">복잡한 기능보다, 가족에게 필요한 연결에 집중해요.</p>
        <div className="feature-grid">{features.map(([title, line1, line2], index) =>
          <article className="feature-card" key={title}>
            <span className="feature-number" aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3><p>{line1}<br />{line2}</p>
          </article>)}
        </div>
      </section>
      <section className="official-start" aria-labelledby="start-title">
        <div className="official-container">
          <p className="official-eyebrow">함께 시작해요</p>
          <h2 id="start-title">가족을 잇는 시작은 간단하게</h2>
          <ol className="start-grid">{steps.map(([title, line1, line2], index) =>
            <li key={title}><span className="step-number" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{line1}<br />{line2}</p></div>
            </li>)}
          </ol>
        </div>
      </section>
      <section className="official-account official-container" aria-labelledby="account-title">
        <div className="account-banner">
          <div><h2 id="account-title">계정 관리도 편안하게</h2>
            <p>개인정보처리방침은 로그인 없이 확인하고,<br />계정 삭제는 로그인 후 안내에 따라 진행할 수 있어요.</p>
          </div>
          <a className="official-button" href={siteUrl('account')}>계정 삭제 안내 보기</a>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
}
