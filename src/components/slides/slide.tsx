import { useEffect, useRef, useState, type ReactNode } from 'react';
import { investments, timeline, type SlideData } from '@/lib/deck';

export function ScaledSlide({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(Math.min(entry.contentRect.width / 1920, entry.contentRect.height / 1080));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div className="slide-stage" ref={container}><div className="scaled-slide" style={{ transform: `scale(${scale ?? 1})`, visibility: scale === null ? "hidden" : "visible" }}>{children}</div></div>;
}

export function Slide({ data, index, image }: { data: SlideData; index: number; image?: string | undefined }) {
  return <article className={`slide-content slide-${data.kind}`} aria-label={`Slide ${index + 1}: ${data.title}`}>
    {image && <img key={image} className="slide-photo" src={image} alt="" draggable={false} width={2048} height={1152} fetchPriority="high" />}
    <div className="slide-overlay" />
    <div className="slide-topline"><span>Market4U <span className="partnership-cross">×</span> Lacta</span><span>PÁSCOA 2027</span></div>
    <div className="slide-body-area">
      {data.eyebrow && <div className="slide-kicker">{data.eyebrow}</div>}
      {data.kind === 'cover' ? <>
        <div className="gold-rule" />
        <h1 className="slide-title cover-title">Páscoa<br />Lacta <span>2027</span></h1>
        <p className="slide-body-lg cover-subtitle">{data.subtitle}</p>
        <div className="cover-partnership">Market4U <span>×</span> Lacta</div>
      </> : <>
        <h1 className="slide-title">{data.title}</h1>
        {data.subtitle && <p className="slide-body-lg slide-subtitle">{data.subtitle}</p>}
      </>}
      {data.kind === 'timeline' && <div className="timeline"><div className="timeline-track"><span /><span /></div><div className="timeline-sections">{timeline.map((item, i) => <section className={`timeline-section timeline-section-${i}`} key={item.label}><div className="timeline-node" /><h2>{item.label}</h2><div className="timeline-date">{item.dates}</div><p className="slide-body">{item.description}</p></section>)}</div></div>}
      {data.kind === 'journey' && <div className="journey">{['Entrada no app', 'Descoberta e escolha', 'Compra perto da celebração'].map((label, i) => <div className="journey-step" key={label}><span className="journey-number">0{i + 1}</span><div className="journey-line" /><p className="slide-body">{label}</p></div>)}</div>}
      {data.kind === 'media' && <div className="media-data"><table><thead><tr><th>Ferramenta</th><th>Entrega</th><th>Participação do inventário</th></tr></thead><tbody>{data.rows?.map(row => <tr key={row.tool}><td>{row.tool}</td><td>{row.delivery}</td><td>{row.inventory}</td></tr>)}</tbody></table><div className="media-mobile">{data.rows?.map(row => <div className="media-mobile-row" key={row.tool}><h2>{row.tool}</h2><div><span>Entrega<strong>{row.delivery}</strong></span><span>Inventário<strong>{row.inventory}</strong></span></div></div>)}</div></div>}
      {(data.kind === 'stats' || data.kind === 'results') && <div className={`stats-grid ${data.kind === 'results' ? 'results-grid' : ''}`}>{data.stats?.map(stat => <div className={`stat-item ${stat.value === 'Sampling' ? 'stat-word' : ''}`} key={stat.label}><strong>{stat.value}</strong><span className="slide-body">{stat.label}</span></div>)}</div>}
      {data.kind === 'investment' && <div className="investment-list">{investments.map(item => <div className="investment-row" key={item.label}><div className="investment-label">{item.label}{item.required && <span className="required-badge">obrigatório</span>}</div><strong>{item.value}</strong></div>)}</div>}
      {data.kind === 'closing' && <div className="cover-partnership">Market4U <span>×</span> Lacta</div>}
    </div>
    <footer className="slide-footer"><span>Market4U × Lacta — Páscoa 2027</span><span>{String(index + 1).padStart(2, '0')}</span></footer>
  </article>;
}