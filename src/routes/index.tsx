import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize, Minimize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScaledSlide, Slide } from '@/components/slides/slide';
import { clampSlide, slides } from '@/lib/deck';
import { slideImages } from '@/lib/slide-images';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>) => ({ slide: clampSlide((Number(search['slide']) || 1) - 1) + 1 }),
  head: () => ({ meta: [
    { title: 'Páscoa Lacta 2027 × Market4U — Proposta comercial' },
    { name: 'description', content: 'Uma celebração mais perto de quem importa. Proposta comercial Páscoa Lacta 2027 × Market4U em 11 slides.' },
    { property: 'og:title', content: 'Páscoa Lacta 2027 × Market4U' },
    { property: 'og:description', content: 'Uma celebração mais perto de quem importa. Conheça a proposta de Páscoa 2027.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function Index() {
  const { slide } = Route.useSearch();
  const current = slide - 1;
  const data = slides[current];
  const navigate = useNavigate({ from: '/' });
  const [fullscreen, setFullscreen] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const go = useCallback((index: number) => { void navigate({ search: { slide: clampSlide(index) + 1 }, replace: true }); }, [navigate]);
  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else setFullscreen(value => !value);
    } catch { setFullscreen(value => !value); }
  }, []);
  useEffect(() => {
    const changed = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', changed);
    return () => document.removeEventListener('fullscreenchange', changed);
  }, []);
  useEffect(() => {
    document.title = `${slide}/11 — ${data?.title ?? 'Páscoa Lacta 2027'}`;
    viewport.current?.scrollTo({ top: 0 });
    const keydown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))) return;
      if (['ArrowRight', 'ArrowDown', ' '].includes(event.key)) { event.preventDefault(); go(current + 1); }
      if (['ArrowLeft', 'ArrowUp'].includes(event.key)) { event.preventDefault(); go(current - 1); }
      if (event.key.toLowerCase() === 'f') { event.preventDefault(); void toggleFullscreen(); }
      if (event.key === 'Escape') { if (document.fullscreenElement) void document.exitFullscreen(); setFullscreen(false); }
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [current, data?.title, go, slide, toggleFullscreen]);
  if (!data) return null;
  return <main className={`presentation ${fullscreen ? 'is-fullscreen' : ''}`}>
    <div className="presentation-viewport" ref={viewport} onTouchStart={event => { const point = event.touches[0]; if (point) touch.current = { x: point.clientX, y: point.clientY }; }} onTouchEnd={event => { const point = event.changedTouches[0]; const start = touch.current; touch.current = null; if (!point || !start) return; const dx = point.clientX - start.x; const dy = point.clientY - start.y; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1)); }}>
      <ScaledSlide><Slide data={data} index={current} image={slideImages[current]} /></ScaledSlide>
    </div>
    <nav className="presentation-navigation" aria-label="Navegação da apresentação">
      <div className="navigation-brand">Market4U <span>×</span> Lacta</div>
      <div className="navigation-center"><Button variant="presentation" size="icon" aria-label="Slide anterior" title="Slide anterior" disabled={current === 0} onClick={() => go(current - 1)}><ArrowLeft /></Button><div className="slide-dots">{slides.map((item, i) => <Button variant="dot" size="icon" key={item.title} aria-label={`Ir para slide ${i + 1}: ${item.title}`} aria-current={i === current ? 'step' : undefined} title={`${String(i + 1).padStart(2, '0')} — ${item.title}`} onClick={() => go(i)}><span /></Button>)}</div><Button variant="presentation" size="icon" aria-label="Próximo slide" title="Próximo slide" disabled={current === 10} onClick={() => go(current + 1)}><ArrowRight /></Button></div>
      <div className="navigation-end"><span className="slide-counter" aria-live="polite">{String(slide).padStart(2, '0')} <span>/ 11</span></span><span className="navigation-divider" /><Button variant="presentation" size="icon" aria-label={fullscreen ? 'Sair da tela cheia' : 'Entrar em tela cheia'} title={fullscreen ? 'Sair da tela cheia' : 'Tela cheia'} onClick={() => void toggleFullscreen()}>{fullscreen ? <Minimize /> : <Maximize />}</Button></div>
    </nav>
  </main>;
}
