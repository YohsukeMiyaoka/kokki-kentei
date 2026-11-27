import type { CSSProperties } from 'react';
import { Flag, baseFlagUrl } from '../components/Flag';
import { news, trivia, type NewsFlags, type NewsLink } from '../data/news';

interface Props {
  onBack: () => void;
}

const formatDate = (d: string) => {
  const [y, m] = d.split('-');
  return `${y}年${Number(m)}月`;
};

function Links({ links }: { links: NewsLink[] }) {
  return (
    <ul className="news-links">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url} target="_blank" rel="noopener noreferrer">🔗 {l.label}</a>
        </li>
      ))}
    </ul>
  );
}

function FlagChange({ flags }: { flags: NewsFlags }) {
  if (flags.beforeAspect === undefined) {
    return (
      <figure className="news-flags">
        <div><Flag id={flags.id} className="news-flag" /><figcaption>今の国旗</figcaption></div>
      </figure>
    );
  }
  return (
    <figure className="news-flags">
      <div>
        <img
          className="flag news-flag"
          src={baseFlagUrl(flags.id)}
          alt="前の国旗"
          style={{ '--ar': flags.beforeAspect, aspectRatio: flags.beforeAspect } as CSSProperties}
          draggable={false}
        />
        <figcaption>前</figcaption>
      </div>
      <span className="news-arrow">→</span>
      <div><Flag id={flags.id} className="news-flag" /><figcaption>今</figcaption></div>
    </figure>
  );
}

export function NewsScreen({ onBack }: Props) {
  return (
    <div className="screen news">
      <header className="review-header">
        <button className="btn ghost small" onClick={onBack}>もどる</button>
        <h1 className="title-sm">国旗ニュース</h1>
        <span />
      </header>
      <p className="news-note">ここ10年くらいの国旗のニュースです。🔗 のリンクを開くには、インターネットにつながっている必要があります。</p>

      <ul className="review-list">
        {news.map((n) => (
          <li key={n.date + n.title} className="review-item news-item">
            <p className="news-date">{formatDate(n.date)}</p>
            <h2>{n.title}</h2>
            {n.flags && <FlagChange flags={n.flags} />}
            {n.body.map((p) => <p key={p} className="explanation">{p}</p>)}
            <Links links={n.links} />
          </li>
        ))}
      </ul>

      <h2 className="news-section">💡 国旗の豆知識</h2>
      <ul className="review-list">
        {trivia.map((t) => (
          <li key={t.title} className="review-item news-item">
            <div className="news-trivia-head">
              {t.flag && <Flag id={t.flag} className="mini-flag" />}
              <h2>{t.title}</h2>
            </div>
            {t.body.map((p) => <p key={p} className="explanation">{p}</p>)}
            <Links links={t.links} />
          </li>
        ))}
      </ul>
    </div>
  );
}
