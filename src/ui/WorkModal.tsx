import React, { useEffect } from 'react';
import { X, Calendar, Layers } from 'lucide-react';
import { Lang } from '../data/resumeData';
import { WorkItem } from '../data/works';

interface WorkModalProps {
  work: WorkItem | null;
  lang: Lang;
  onClose: () => void;
}

export const WorkModal: React.FC<WorkModalProps> = ({ work, lang, onClose }) => {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        style={{ '--accent': work.accentColor } as React.CSSProperties}
      >
        <div className="modal-header">
          <div>
            <div className="modal-kicker">
              <span className="modal-code">{work.code}</span>
              <span>·</span>
              <Calendar size={13} />
              <span>{work.period}</span>
              <span>·</span>
              <span>{work.role[lang]}</span>
            </div>
            <h3 id="work-modal-title" className="modal-title">
              {work.title[lang]}
            </h3>
            <p className="modal-subtitle">{work.subtitle[lang]}</p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={lang === 'zh' ? '关闭详情' : 'Close details'}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-metrics">
            {work.metrics.map((m, i) => (
              <div key={i} className="metric-card">
                <div className="metric-value">{m.value}</div>
                <div className="metric-label">{m.label[lang]}</div>
              </div>
            ))}
          </div>

          <p className="modal-summary">{work.summary[lang]}</p>

          <div className="tag-row">
            {work.tags.map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>

          {work.gallery && work.gallery.length > 0 && (
            <div className="modal-gallery">
              {work.gallery.map((img, i) => (
                <figure key={i} className="modal-figure">
                  <img src={img.src} alt={img.caption[lang]} loading="lazy" />
                  <figcaption>{img.caption[lang]}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="modal-sections">
            {work.sections.map((sec, idx) => (
              <div key={idx} className="modal-section-block">
                <h4>
                  <Layers size={15} />
                  <span>{sec.heading[lang]}</span>
                </h4>
                <ul>
                  {sec.points.map((pt, pIdx) => (
                    <li key={pIdx}>{pt[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
