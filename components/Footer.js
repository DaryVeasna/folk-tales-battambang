'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from './Providers';

// pages where the footer should not appear
const HIDDEN_ON = ['/practice', '/login', '/signup', '/contribute', '/review', '/my-entries', '/entries', '/entry'];

export default function Footer() {
  const pathname = usePathname();
  const { t } = useApp();
  if (HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="footer-body">
        <div className="footer-inner">
          <div className="footer-brand">
            <h2 className="footer-title">{t('title')}</h2>
            <p className="footer-text">{t('footerAbout')}</p>
            <span className="footer-status">
              <span className="footer-dot" />
              {t('footerStatus')}
            </span>
          </div>

          <nav className="footer-col" aria-label="Explore">
            <h3 className="footer-heading">{t('footerExplore')}</h3>
            <Link href="/">{t('footerHome')}</Link>
            <Link href="/#entries">{t('footerBrowse')}</Link>
            <Link href="/practice">{t('footerPractice')}</Link>
          </nav>

          <nav className="footer-col" aria-label="Account">
            <h3 className="footer-heading">{t('footerJoin')}</h3>
            <Link href="/login">{t('footerLogin')}</Link>
            <Link href="/signup">{t('footerSignup')}</Link>
            <Link href="/my-entries">{t('footerMyEntries')}</Link>
          </nav>

          <aside className="footer-note">{t('footerNote')}</aside>
        </div>

        <div className="footer-bottom">
          {/* not translated on purpose */}
          <p>© {new Date().getFullYear()} {t('title')}. ICT 340. Vibe Coding.</p>
          <div className="footer-badges">
          </div>
        </div>
      </div>
    </footer>
  );
}