import { NAV } from './Header.jsx';
import logoFooter from '../assets/logo-footer.svg';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <img className="footer-logo" src={logoFooter} alt="AWS CB DAY KOREA 2027" />
        <nav aria-label="하단 메뉴" className="footer-nav">
          {NAV.map(([href, label]) => (
            <a key={href} className="navlink" href={href}>
              {label}
            </a>
          ))}
        </nav>
        <p className="footer-note">
          본 행사는 AWS 공식 커뮤니티 멤버인 AWS Community Builder와 AWS Hero들이 주최합니다. 행동 강령 관련 문의:{' '}
          <a className="navlink" href="mailto:awskrug.event@gmail.com">awskrug.event@gmail.com</a>
        </p>
      </div>
    </footer>
  );
}
