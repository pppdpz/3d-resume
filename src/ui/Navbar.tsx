import React from 'react';
import { Globe, Terminal } from 'lucide-react';
import { FOCUS_POINTS, SectionId } from '../data/focusPoints';
import { Lang } from '../data/resumeData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  activeSection: SectionId;
  scrollProgress: number;
  onJumpTo: (id: SectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  activeSection,
  scrollProgress,
  onJumpTo,
}) => {
  const activeFocus =
    FOCUS_POINTS.find((fp) => fp.id === activeSection) ?? FOCUS_POINTS[0];

  return (
    <header className="hud-navbar">
      <div className="hud-navbar-inner">
        <button
          className="hud-brand"
          onClick={() => onJumpTo('hero')}
          type="button"
        >
          <span className="hud-brand-dot" />
          <span className="hud-brand-name">
            {lang === 'zh' ? '张哲闻' : 'ZHEWEN'}
          </span>
          <span className="hud-brand-tag">3D.RESUME</span>
        </button>

        <nav className="hud-nav-links" aria-label="Section navigation">
          {FOCUS_POINTS.map((fp) => (
            <button
              key={fp.id}
              type="button"
              onClick={() => onJumpTo(fp.id)}
              className={`hud-nav-link ${
                activeSection === fp.id ? 'is-active' : ''
              }`}
            >
              {fp.label[lang]}
            </button>
          ))}
        </nav>

        <div className="hud-actions">
          <div className="hud-telemetry" title="Active 3D Camera Node">
            <Terminal size={13} />
            <span>{activeFocus.telemetry}</span>
          </div>

          <button
            type="button"
            className="lang-toggle"
            onClick={onToggleLang}
            aria-label="Toggle language"
          >
            <Globe size={14} />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>
        </div>
      </div>

      {/* Scroll-driven camera timeline scrubber bar */}
      <div className="hud-progress-track">
        <div
          className="hud-progress-fill"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>
    </header>
  );
};
