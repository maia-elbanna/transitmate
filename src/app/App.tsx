import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { SimplifiedMode } from "./components/transit/SimplifiedMode";
import { TouristMode } from "./components/transit/TouristMode";
import { StandardMode } from "./components/transit/StandardMode";

type AppMode = 'simplified' | 'tourist' | 'standard';
type MainScreen = 'splash' | 'mode-selection' | 'mode-splash' | 'app';

function PhoneFrame({ children, bg = '#FFFFFF' }: { children: React.ReactNode; bg?: string }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)', padding: '20px' }}>
      <div style={{ width: 'min(390px, 100%)', height: 'min(844px, calc(100vh - 40px))', borderRadius: 'min(40px, 4vw)', overflow: 'hidden', boxShadow: '0 0 0 2px #555, 0 0 0 5px #333, 0 40px 100px rgba(0,0,0,0.8)', position: 'relative', background: bg, display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
}

function SplashScreen() {
  return (
    <div style={{ height: '100%', background: 'linear-gradient(160deg, #0047AB 0%, #002D6B 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: 'backOut' }} style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '80px', lineHeight: 1, marginBottom: '20px' }}>🚌</div>
        <h1 style={{ fontSize: '40px', fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', margin: 0 }}>TransitMate</h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.7)', marginTop: '8px' }}>Your journey, your way</p>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }} style={{ display: 'flex', gap: '8px' }}>
        {[0, 1, 2].map((i) => (
          <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255,255,255,0.7)' }} />
        ))}
      </motion.div>
    </div>
  );
}

function ModeSplash({ mode }: { mode: AppMode }) {
  const configs: Record<AppMode, { bg: string; emoji: string; title: string; subtitle: string }> = {
    simplified: { bg: 'linear-gradient(160deg, #0047AB 0%, #002D6B 100%)', emoji: '♿', title: 'Simplified Mode', subtitle: 'Large text • Emergency access • Voice input' },
    tourist:    { bg: 'linear-gradient(160deg, #2E7D32 0%, #1B5E20 100%)', emoji: '🌍', title: 'Tourist Mode', subtitle: 'Station photos • Ticket guide • Attractions' },
    standard:   { bg: 'linear-gradient(160deg, #1565C0 0%, #0D47A1 100%)', emoji: '💼', title: 'Standard Mode', subtitle: 'Real-time • Smart search • Saved routes' },
  };
  const c = configs[mode];
  return (
    <div style={{ height: '100%', background: c.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease: 'backOut' }} style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '72px', lineHeight: 1, marginBottom: '18px' }}>{c.emoji}</div>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>{c.title}</h2>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.75)', marginTop: '10px', lineHeight: 1.5, maxWidth: '260px' }}>{c.subtitle}</p>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ display: 'flex', gap: '8px' }}>
        {[0, 1, 2].map((i) => (
          <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255,255,255,0.7)' }} />
        ))}
      </motion.div>
    </div>
  );
}

interface ModeCardProps {
  emoji: string; title: string; subtitle: string; description: string;
  color: string; textOnColor: string; onClick: () => void;
}

function ModeCard({ emoji, title, subtitle, description, color, textOnColor, onClick }: ModeCardProps) {
  return (
    <motion.button whileTap={{ scale: 0.97 }} onClick={onClick}
      style={{ background: color, border: 'none', borderRadius: '20px', padding: '20px 22px', cursor: 'pointer', textAlign: 'left', width: '100%', boxShadow: `0 8px 24px ${color}44` }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <div style={{ fontSize: '36px', lineHeight: 1, background: 'rgba(255,255,255,0.2)', borderRadius: '14px', padding: '10px', flexShrink: 0 }}>{emoji}</div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '20px', fontWeight: 800, color: textOnColor, margin: 0 }}>{title}</p>
          <p style={{ fontSize: '13px', fontWeight: 600, color: `${textOnColor}BB`, margin: '3px 0 8px' }}>{subtitle}</p>
          <p style={{ fontSize: '13px', color: `${textOnColor}99`, lineHeight: 1.5, margin: 0 }}>{description}</p>
        </div>
      </div>
    </motion.button>
  );
}

function ModeSelection({ onSelect }: { onSelect: (mode: AppMode) => void }) {
  return (
    <div style={{ height: '100%', background: '#F8F9FF', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(160deg, #0047AB 0%, #002D6B 100%)', padding: '28px 24px 24px', flexShrink: 0 }}>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>Welcome to</p>
        <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>TransitMate</h2>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.8)', marginTop: '8px', lineHeight: 1.5 }}>Choose the mode that suits you</p>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <ModeCard emoji="♿" title="Simplified" subtitle="For elderly & accessibility needs"
          description="Large text, easy navigation, voice input, and always-visible emergency button."
          color="#0047AB" textOnColor="#FFFFFF" onClick={() => onSelect('simplified')} />
        <ModeCard emoji="🌍" title="Tourist" subtitle="For visitors & travellers"
          description="Station photos, ticket guide, attractions map, and multi-language support."
          color="#2E7D32" textOnColor="#FFFFFF" onClick={() => onSelect('tourist')} />
        <ModeCard emoji="💼" title="Standard" subtitle="For daily commuters"
          description="Fast search, real-time updates, saved routes, and service alerts."
          color="#1565C0" textOnColor="#FFFFFF" onClick={() => onSelect('standard')} />
        <div style={{ background: '#FFFFFF', border: '1px solid #E8ECF0', borderRadius: '14px', padding: '14px 18px' }}>
          <p style={{ fontSize: '12px', color: '#9E9E9E', lineHeight: 1.6, margin: 0 }}>
            🇲🇾 <strong style={{ color: '#333' }}>TransitMate Malaysia</strong> — Participatory design prototype. All actions show demo output.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mainScreen, setMainScreen] = useState<MainScreen>('splash');
  const [mode, setMode] = useState<AppMode | null>(null);
  const [pendingMode, setPendingMode] = useState<AppMode | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setMainScreen('mode-selection'), 2800);
    return () => clearTimeout(timer);
  }, []);

  const handleModeSelect = (m: AppMode) => {
    setPendingMode(m);
    setMainScreen('mode-splash');
    setTimeout(() => {
      setMode(m);
      setMainScreen('app');
      setPendingMode(null);
    }, 1900);
  };

  const handleBackToModeSelection = () => {
    setMainScreen('mode-selection');
    setMode(null);
  };

  const phoneBg = mode === 'simplified' ? '#000000' : mode === 'tourist' ? '#F5F5F5' : '#FFFFFF';
  const splashBg = pendingMode === 'simplified' ? '#000000' : pendingMode === 'tourist' ? '#1B5E20' : '#0D47A1';

  if (mainScreen === 'splash') return <PhoneFrame bg="#002D6B"><SplashScreen /></PhoneFrame>;
  if (mainScreen === 'mode-splash' && pendingMode) return <PhoneFrame bg={splashBg}><ModeSplash mode={pendingMode} /></PhoneFrame>;
  if (mainScreen === 'mode-selection') return <PhoneFrame bg="#F8F9FF"><ModeSelection onSelect={handleModeSelect} /></PhoneFrame>;

  return (
    <PhoneFrame bg={phoneBg}>
      {mode === 'simplified' && <SimplifiedMode onBack={handleBackToModeSelection} />}
      {mode === 'tourist' && <TouristMode onBack={handleBackToModeSelection} />}
      {mode === 'standard' && <StandardMode onBack={handleBackToModeSelection} />}
    </PhoneFrame>
  );
}
