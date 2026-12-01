import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Cpu,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Lang, RESUME_DATA } from '../data/resumeData';
import { WORKS, WorkItem } from '../data/works';
import { SectionId } from '../data/focusPoints';

interface ResumeOverlayProps {
  lang: Lang;
  onSelectWork: (work: WorkItem) => void;
  onJumpTo: (id: SectionId) => void;
}

export const ResumeOverlay: React.FC<ResumeOverlayProps> = ({
  lang,
  onSelectWork,
  onJumpTo,
}) => {
  const { profile, experiences, education, skills } = RESUME_DATA;

  return (
    <main className="overlay-container">
      {/* 1. HERO SECTION */}
      <section id="hero" className="resume-section hero-section">
        <div className="hero-content">
          <div className="eyebrow-pill">
            <Sparkles size={13} />
            <span>
              {lang === 'zh'
                ? '滚动页面驱动 3D 运镜 · 移动鼠标触发光学传感器追踪'
                : 'Scroll to Scrub 3D Camera · Move Cursor for Optical Tracking'}
            </span>
          </div>

          <h1 className="hero-title">
            <span className="hero-name-primary">{profile.name[lang]}</span>
            <span className="hero-name-secondary">
              {lang === 'zh' ? 'ZHEWEN ZHANG' : '张哲闻'}
            </span>
          </h1>

          <p className="hero-tagline">{profile.tagline[lang]}</p>

          <div className="badge-row">
            {profile.badges.map((b, i) => (
              <span key={i} className="hero-badge">
                {b[lang]}
              </span>
            ))}
          </div>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onJumpTo('portfolio')}
            >
              <span>{lang === 'zh' ? '探索核心项目' : 'Explore Projects'}</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onJumpTo('experience')}
            >
              <span>{lang === 'zh' ? '查看实习经历' : 'View Experience'}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          className="scroll-cue"
          onClick={() => onJumpTo('about')}
        >
          <span>{lang === 'zh' ? '向下滚动开始运镜' : 'SCROLL TO EXPLORE'}</span>
          <ArrowDown size={15} />
        </button>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="resume-section align-left">
        <div className="glass-card wide-card">
          <div className="section-header">
            <span className="section-index">01 // ABOUT</span>
            <h2>{lang === 'zh' ? '个人简介' : 'About Me'}</h2>
          </div>

          <div className="about-grid">
            <div className="about-photo-wrap">
              <img
                src={profile.photo}
                alt={profile.name[lang]}
                className="about-photo"
              />
              <div className="about-meta-chip">
                <MapPin size={13} />
                <span>{profile.location[lang]}</span>
              </div>
            </div>

            <div className="about-copy">
              <p className="lead-paragraph">{profile.intro[lang]}</p>
              <p className="availability-line">{profile.availability[lang]}</p>

              <div className="stats-grid">
                {profile.quickStats.map((stat, idx) => (
                  <div key={idx} className="stat-box">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label[lang]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE SECTION */}
      <section id="experience" className="resume-section align-right">
        <div className="section-column">
          <div className="section-header">
            <span className="section-index">02 // EXPERIENCE</span>
            <h2>
              <Briefcase size={22} />
              <span>{lang === 'zh' ? '实习与工程经历' : 'Internship Experience'}</span>
            </h2>
          </div>

          <div className="timeline-stack">
            {experiences.map((exp) => (
              <article key={exp.id} className="glass-card exp-card">
                <div className="exp-top">
                  <div>
                    <h3 className="exp-company">{exp.company[lang]}</h3>
                    <div className="exp-role">{exp.role[lang]}</div>
                  </div>
                  <div className="exp-period">
                    <span>{exp.period}</span>
                    <span className="exp-loc">{exp.location[lang]}</span>
                  </div>
                </div>

                <div className="exp-metrics-row">
                  {exp.metrics.map((m, i) => (
                    <div key={i} className="mini-metric">
                      <strong>{m.value}</strong>
                      <span>{m.label[lang]}</span>
                    </div>
                  ))}
                </div>

                <ul className="exp-bullets">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b[lang]}</li>
                  ))}
                </ul>

                <div className="tag-row">
                  {exp.tags.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EDUCATION & SKILLS SECTION */}
      <section id="education" className="resume-section align-left">
        <div className="section-column">
          <div className="section-header">
            <span className="section-index">03 // EDUCATION & SKILLS</span>
            <h2>
              <GraduationCap size={22} />
              <span>{lang === 'zh' ? '教育背景与核心能力' : 'Education & Capabilities'}</span>
            </h2>
          </div>

          <div className="edu-grid">
            {education.map((edu, idx) => (
              <div key={idx} className="glass-card edu-card">
                <div className="edu-period">{edu.period}</div>
                <h3>{edu.school[lang]}</h3>
                <div className="edu-degree">{edu.degree[lang]}</div>
                <p>{edu.highlights[lang]}</p>
              </div>
            ))}
          </div>

          <div className="skills-stack">
            {skills.map((grp, idx) => (
              <div key={idx} className="glass-card skill-card">
                <div className="skill-head">
                  <Cpu size={16} />
                  <h3>{grp.category[lang]}</h3>
                </div>
                <p className="skill-desc">{grp.description[lang]}</p>
                <div className="tag-row">
                  {grp.items.map((item) => (
                    <span key={item} className="tech-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO SECTION */}
      <section id="portfolio" className="resume-section align-center">
        <div className="portfolio-wrapper">
          <div className="section-header centered">
            <span className="section-index">04 // PORTFOLIO & RESEARCH</span>
            <h2>
              {lang === 'zh'
                ? '代表性项目与科研成果'
                : 'Selected Projects & Research'}
            </h2>
            <p className="section-subcopy">
              {lang === 'zh'
                ? '点击任意项目卡片查看系统架构图、量化指标与技术复盘详情'
                : 'Click any project card to inspect architecture diagrams, metrics, and technical deep-dives'}
            </p>
          </div>

          <div className="works-grid">
            {WORKS.map((work) => (
              <article
                key={work.id}
                className="glass-card work-card"
                style={{ '--accent': work.accentColor } as React.CSSProperties}
                onClick={() => onSelectWork(work)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectWork(work);
                  }
                }}
              >
                {work.coverImage && (
                  <div className="work-thumb">
                    <img
                      src={work.coverImage}
                      alt={work.title[lang]}
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="work-card-body">
                  <div className="work-meta">
                    <span className="work-code">{work.code}</span>
                    <span>{work.period}</span>
                  </div>
                  <h3>{work.title[lang]}</h3>
                  <p className="work-subtitle">{work.subtitle[lang]}</p>

                  <div className="exp-metrics-row">
                    {work.metrics.map((m, i) => (
                      <div key={i} className="mini-metric">
                        <strong>{m.value}</strong>
                        <span>{m.label[lang]}</span>
                      </div>
                    ))}
                  </div>

                  <div className="work-footer">
                    <div className="tag-row">
                      {work.tags.slice(0, 3).map((t) => (
                        <span key={t} className="tech-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="work-open-link">
                      {lang === 'zh' ? '查看详情' : 'Inspect'}
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="contact" className="resume-section align-center contact-section">
        <div className="glass-card contact-card">
          <span className="section-index">05 // CONTACT UPLINK</span>
          <h2>
            {lang === 'zh'
              ? '期待与您探讨具身智能与产品落地机会'
              : "Let's Build Physical AI Together"}
          </h2>
          <p className="contact-desc">
            {lang === 'zh'
              ? '目前坐标上海，可尽快到岗（每周 4–5 天，实习 6 个月），欢迎具身智能算法、物理 AI 工程、AI 产品与技术项目管理方向联系交流。'
              : 'Based in Shanghai and available immediately (4–5 days/week, 6 months). Open to Embodied AI, Physical AI Engineering, AI PM, and Technical Program Management roles.'}
          </p>

          <div className="contact-links">
            <a className="contact-pill" href={`mailto:${profile.email}`}>
              <Mail size={16} />
              <span>{profile.email}</span>
            </a>
            <a className="contact-pill" href={`tel:${profile.phone}`}>
              <Phone size={16} />
              <span>{profile.phone}</span>
            </a>
          </div>

          <footer className="site-footer">
            <span>
              © {new Date().getFullYear()} Zhewen Zhang (张哲闻) · Built with React Three Fiber
            </span>
          </footer>
        </div>
      </section>
    </main>
  );
};
