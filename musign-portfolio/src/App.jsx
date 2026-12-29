import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Works from './components/Works';
import Stats from './components/Stats';
import BxLab from './components/BxLab';
import Services from './components/Services';
import Products from './components/Products';
import Release from './components/Release';
import Clients from './components/Clients';
import ContactFooter from './components/ContactFooter';
import SoundPanel from './components/SoundPanel';
import QuickEnquiryModal from './components/QuickEnquiryModal';
import InfoModal from './components/InfoModal';
import { audioEngine } from './lib/audioEngine';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const hudBarRef = useRef(null);
  const hudRingRef = useRef(null);
  const hudLabelRef = useRef(null);

  const [soundOn, setSoundOn] = useState(false);
  const [soundPanelOpen, setSoundPanelOpen] = useState(false);
  const [sfxMode, setSfxMode] = useState('soft');
  const [enquiryState, setEnquiryState] = useState({ open: false, service: '' });
  const [infoModal, setInfoModal] = useState(null);

  // Smooth Lenis scrolling + GSAP ScrollTrigger sync + ZERO-re-render DOM HUD updates
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let lastLabel = '';
    let lastLight = false;

    const onTick = (time) => {
      lenis.raf(time * 1000);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (hudRingRef.current) {
        hudRingRef.current.style.strokeDashoffset = (1 - prog).toFixed(4);
      }

      const mid = window.innerHeight * 0.5;
      const sections = document.querySelectorAll('[data-label]');
      let curLabel = 'ayush®';
      let curTone = 'dark';
      for (let i = 0; i < sections.length; i += 1) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= mid && rect.bottom > mid) {
          curLabel = sections[i].dataset.label || 'ayush®';
          curTone = sections[i].dataset.tone || 'dark';
          break;
        }
      }

      if (curLabel !== lastLabel && hudLabelRef.current) {
        lastLabel = curLabel;
        hudLabelRef.current.textContent = curLabel;
      }

      const isLight = curTone === 'light';
      if (isLight !== lastLight && hudBarRef.current) {
        lastLight = isLight;
        hudBarRef.current.classList.toggle('is-light-hud', isLight);
      }
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const playSfx = useCallback(() => {
    if (soundOn) audioEngine.playSfx(sfxMode);
  }, [soundOn, sfxMode]);

  const handleToggleSound = () => {
    if (soundOn && !soundPanelOpen) {
      setSoundPanelOpen(true);
      return;
    }
    setSoundOn((prev) => {
      const next = !prev;
      if (next) {
        audioEngine.playSfx(sfxMode);
        setSoundPanelOpen(true);
      }
      return next;
    });
  };

  const navigateTo = useCallback((href) => {
    if (!href || !href.startsWith('#')) return;
    if (href === '#top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.1 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.1 });
      else target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToProgress = useCallback((el, p) => {
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, el.offsetHeight - window.innerHeight);
    const dest = top + travel * p;
    if (lenisRef.current) lenisRef.current.scrollTo(dest, { duration: 0.9 });
    else window.scrollTo({ top: dest, behavior: 'smooth' });
  }, []);

  const openEnquiry = (service = '') => setEnquiryState({ open: true, service });

  // Lock page scroll while any modal is open; Esc closes the topmost layer.
  useEffect(() => {
    const anyOpen = enquiryState.open || Boolean(infoModal);
    if (lenisRef.current) {
      if (anyOpen) lenisRef.current.stop();
      else lenisRef.current.start();
    }
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (enquiryState.open) setEnquiryState({ open: false, service: '' });
      else if (infoModal) setInfoModal(null);
      else if (soundPanelOpen) setSoundPanelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [enquiryState.open, infoModal, soundPanelOpen]);
  const openInfo = (type, payload) => setInfoModal({ type, payload });

  return (
    <div className="ayush-app">
      <Preloader onDone={() => ScrollTrigger.refresh()} />

      <Navbar
        onOpenEnquiry={() => openEnquiry()}
        onNavigate={navigateTo}
        onSfx={playSfx}
      />

      <main>
        <Hero
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onNavigate={navigateTo}
          onSfx={playSfx}
          hudBarRef={hudBarRef}
          hudRingRef={hudRingRef}
          hudLabelRef={hudLabelRef}
        />
        <Works
          onSfx={playSfx}
          onOpenEnquiry={(srv) => openEnquiry(srv)}
        />
        <Stats />
        <BxLab />
        <Services
          onSfx={playSfx}
          onOpenEnquiry={(srv) => openEnquiry(srv)}
          scrollToProgress={scrollToProgress}
        />
        <Products
          onSfx={playSfx}
          onOpenEnquiry={(srv) => openEnquiry(srv)}
          scrollToProgress={scrollToProgress}
        />
        <Release onSfx={playSfx} onOpenInfo={openInfo} />
        <Clients />
        <ContactFooter
          onOpenEnquiry={() => openEnquiry()}
          onOpenInfo={openInfo}
          onNavigate={navigateTo}
          onScrollTop={() => navigateTo('#top')}
          onSfx={playSfx}
        />
      </main>

      <SoundPanel
        open={soundPanelOpen}
        soundOn={soundOn}
        sfxMode={sfxMode}
        onSelectSfx={setSfxMode}
        onToggleSound={handleToggleSound}
        onClose={() => setSoundPanelOpen(false)}
      />


      <QuickEnquiryModal
        open={enquiryState.open}
        initialService={enquiryState.service}
        onClose={() => setEnquiryState({ open: false, service: '' })}
        onSfx={playSfx}
      />

      <InfoModal
        modal={infoModal}
        onClose={() => setInfoModal(null)}
        onOpenEnquiry={(srv) => openEnquiry(srv)}
        onSfx={playSfx}
      />
    </div>
  );
}
