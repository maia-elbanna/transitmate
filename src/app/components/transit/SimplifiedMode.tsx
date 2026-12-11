import { useState } from "react";
import { ArrowLeft, Mic, Phone, HelpCircle, AlertTriangle, ChevronRight, Volume2, MapPin, Clock, CheckCircle, Navigation, Map, LocateFixed, ZoomIn, ZoomOut, Layers, Star, Trash2 } from "lucide-react";
import { DemoModal } from "./DemoModal";
import { ImageWithFallback } from "../figma/ImageWithFallback";

type SScreen = 'home' | 'destination' | 'routes' | 'directions' | 'emergency' | 'help' | 'map' | 'ticket' | 'locate-nav' | 'saved';

const C = {
  bg: '#000000', text: '#FFFFFF', primary: '#0047AB',
  emergency: '#CC0000', card: '#1A1A1A', border: '#2E2E2E', muted: '#AAAAAA',
};

const PHOTOS = {
  busStop:     'https://images.unsplash.com/photo-1779539029527-5ac05e8d9204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  busBoarding: 'https://images.unsplash.com/photo-1771463571321-9f86bf3e11bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  busRide:     'https://images.unsplash.com/photo-1509196209916-407eced97c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  alight:      'https://images.unsplash.com/photo-1570461898761-12b24c596867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  walking:     'https://images.unsplash.com/photo-1652793822328-47340b1b4407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  arrived:     'https://images.unsplash.com/photo-1508353326029-2758a3deef25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
};

const SCALES = [1, 1.2, 1.4, 1.6] as const;

interface Props { onBack: () => void; }

function TextSizeSlider({ scale, onChange }: { scale: number; onChange: (v: number) => void }) {
  return (
    <div style={{ display: 'flex', gap: '3px', background: 'rgba(255,255,255,0.15)', borderRadius: '10px', padding: '4px', flex: 1 }}>
      {SCALES.map((s, i) => {
        const active = Math.abs(scale - s) < 0.01;
        return (
          <button key={s} onClick={() => onChange(s)}
            style={{ flex: 1, background: active ? 'rgba(255,255,255,0.9)' : 'transparent', border: 'none', borderRadius: '6px', padding: '5px 2px', cursor: 'pointer', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', minHeight: '30px' }}>
            <span style={{ fontSize: `${11 + i * 4}px`, fontWeight: 800, color: active ? '#0047AB' : 'rgba(255,255,255,0.8)', lineHeight: 1 }}>A</span>
          </button>
        );
      })}
    </div>
  );
}

function EmergencyBar({ onPress }: { onPress: () => void }) {
  return (
    <button onClick={onPress} style={{ position: 'absolute', bottom: '16px', right: '16px', background: C.emergency, border: '3px solid #FFFFFF', borderRadius: '50%', width: '52px', height: '52px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(204,0,0,0.6)', zIndex: 50 }}>
      <Phone size={22} color="#FFFFFF" />
    </button>
  );
}

function MapButton({ onPress }: { onPress: () => void }) {
  return (
    <button onClick={onPress} style={{ position: 'absolute', bottom: '16px', left: '16px', background: C.primary, border: '3px solid #FFFFFF', borderRadius: '50%', width: '52px', height: '52px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(0,71,171,0.6)', zIndex: 50 }}>
      <Map size={22} color="#FFFFFF" />
    </button>
  );
}

export function SimplifiedMode({ onBack }: Props) {
  const [history, setHistory] = useState<SScreen[]>(['home']);
  const [destination, setDestination] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
  const [demo, setDemo] = useState<string | null>(null);
  const [textScale, setTextScale] = useState(1);

  const fSize = (base: number) => `${Math.round(base * textScale)}px`;
  const screen = history[history.length - 1];
  const navigate = (s: SScreen) => setHistory((h) => [...h, s]);
  const goBack = () => { if (history.length <= 1) onBack(); else setHistory((h) => h.slice(0, -1)); };

  const routes = [
    { id: 1, type: 'bus', number: '472', duration: '25 min', transfers: 0, departs: '5 min' },
    { id: 2, type: 'lrt', number: 'Kelana Jaya', duration: '18 min', transfers: 1, departs: '8 min' },
    { id: 3, type: 'bus', number: '960', duration: '35 min', transfers: 0, departs: '2 min' },
  ];

  const steps = [
    { icon: '🚶', instruction: 'Walk to Bus Stop', detail: '150 metres ahead — look for the blue shelter', photo: PHOTOS.busStop },
    { icon: '🚌', instruction: 'Board Bus 472', detail: 'Route to Bukit Bintang. Departs in 5 minutes', photo: PHOTOS.busBoarding },
    { icon: '🔄', instruction: 'Ride 8 Stops', detail: 'Stay seated. Watch for the stop signs', photo: PHOTOS.busRide },
    { icon: '🚪', instruction: 'Alight at Pavilion KL', detail: 'Press the bell. Use the front door', photo: PHOTOS.alight },
    { icon: '🚶', instruction: 'Walk 100 Metres', detail: 'Turn right at the fountain', photo: PHOTOS.walking },
    { icon: '✅', instruction: 'You Have Arrived!', detail: 'Your destination is here', photo: PHOTOS.arrived },
  ];

  const popularPlaces = ['Hospital Kuala Lumpur', 'KL Library', 'Pavilion KL', 'KL Sentral', 'KLIA', 'KL Main Post Office'];
  const recentTrips = [
    { name: 'Hospital Kuala Lumpur', time: 'Yesterday' },
    { name: 'Pavilion KL', time: '2 days ago' },
  ];

  // ── HOME ──
  if (screen === 'home') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}
        <div style={{ background: C.primary, padding: '12px 16px', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.18)', border: 'none', borderRadius: '8px', padding: '7px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <ArrowLeft size={16} color="#FFFFFF" />
              <span style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 600 }}>Modes</span>
            </button>
            <span style={{ fontSize: fSize(20), fontWeight: 700, color: '#FFFFFF' }}>🚌 TransitMate</span>
            <button onClick={() => setDemo('Reading screen aloud: Good morning! Where would you like to go today?')}
              style={{ background: 'rgba(255,255,255,0.18)', border: 'none', borderRadius: '8px', padding: '9px', cursor: 'pointer' }}>
              <Volume2 size={20} color="#FFFFFF" />
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.75)', flexShrink: 0 }}>Text Size:</span>
            <TextSizeSlider scale={textScale} onChange={setTextScale} />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <p style={{ fontSize: fSize(28), fontWeight: 700, color: C.text }}>Welcome! 👋</p>
            <p style={{ fontSize: fSize(20), color: C.muted, marginTop: '4px' }}>Where do you want to go?</p>
          </div>

          {/* Locate Me */}
          <button onClick={() => navigate('locate-nav')}
            style={{ background: C.card, color: '#FFFFFF', border: `1px solid ${C.border}`, borderRadius: '14px', padding: '16px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', width: '100%', textAlign: 'left' }}>
            <div style={{ background: C.primary, borderRadius: '10px', padding: '10px', flexShrink: 0 }}>
              <MapPin size={22} color="#FFFFFF" />
            </div>
            <div>
              <p style={{ fontSize: fSize(18), fontWeight: 700 }}>📍 Locate Me</p>
              <p style={{ fontSize: fSize(16), color: C.muted, marginTop: '2px' }}>Tap to open GPS navigator</p>
            </div>
          </button>

          {/* Plan Journey */}
          <button onClick={() => navigate('destination')}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '22px 20px', fontSize: fSize(24), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <span>🗺️  Plan Journey</span>
            <ChevronRight size={30} />
          </button>

          {/* Buy Ticket */}
          <button onClick={() => navigate('ticket')}
            style={{ background: '#0A1A0A', color: '#FFFFFF', border: '2px solid #4CAF50', borderRadius: '16px', padding: '20px', fontSize: fSize(22), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            🎟️ Buy Ticket
          </button>

          {/* Saved Places */}
          <button onClick={() => navigate('saved')}
            style={{ background: '#0A1A0A', color: '#FFFFFF', border: '2px solid #FFC107', borderRadius: '16px', padding: '20px', fontSize: fSize(22), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            ⭐ Saved Places
          </button>

          {/* Recent trips */}
          <div>
            <p style={{ fontSize: fSize(20), color: C.muted, marginBottom: '10px' }}>Recent trips:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentTrips.map((trip) => (
                <button key={trip.name} onClick={() => { setDestination(trip.name); navigate('routes'); }}
                  style={{ background: C.card, color: C.text, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '16px 18px', fontSize: fSize(20), cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <MapPin size={22} color={C.primary} />
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontWeight: 700 }}>{trip.name}</div>
                      <div style={{ fontSize: fSize(15), color: C.muted }}>{trip.time}</div>
                    </div>
                  </div>
                  <ChevronRight size={20} color={C.muted} />
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => navigate('help')}
            style={{ background: '#0A0A0A', color: '#FFFFFF', border: `2px solid ${C.primary}`, borderRadius: '16px', padding: '18px', fontSize: fSize(22), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
            <HelpCircle size={26} color={C.primary} />
            Help
          </button>
        </div>
        <MapButton onPress={() => navigate('map')} />
        <EmergencyBar onPress={() => navigate('emergency')} />

      </div>
    );
  }

  // ── DESTINATION ──
  if (screen === 'destination') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><ArrowLeft size={26} color="#FFFFFF" /></button>
          <span style={{ fontSize: fSize(24), fontWeight: 700, color: '#FFFFFF', flex: 1 }}>Where To?</span>
          <button onClick={() => setDemo('Reading: Type or say your destination.')} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><Volume2 size={22} color="#FFFFFF" /></button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Type destination..."
              style={{ flex: 1, background: C.card, color: '#FFFFFF', border: `2px solid ${C.primary}`, borderRadius: '12px', padding: '18px', fontSize: fSize(20), outline: 'none' }} />
            <button onClick={() => setDemo('Voice input activated. Please say your destination clearly.')}
              style={{ background: C.primary, border: 'none', borderRadius: '12px', padding: '18px', cursor: 'pointer' }}><Mic size={26} color="#FFFFFF" /></button>
          </div>
          <p style={{ fontSize: fSize(20), color: C.muted }}>Popular places:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {popularPlaces.map((place) => (
              <button key={place} onClick={() => setDestination(place)}
                style={{ background: destination === place ? C.primary : C.card, color: '#FFFFFF', border: `1px solid ${destination === place ? C.primary : C.border}`, borderRadius: '12px', padding: '16px 18px', fontSize: fSize(20), cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', width: '100%', textAlign: 'left' }}>
                <MapPin size={20} color={destination === place ? '#FFFFFF' : C.primary} />
                {place}
                {destination === place && <CheckCircle size={20} color="#FFFFFF" style={{ marginLeft: 'auto' }} />}
              </button>
            ))}
          </div>
          {destination && (
            <button onClick={() => navigate('routes')}
              style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '22px', fontSize: fSize(24), fontWeight: 700, cursor: 'pointer' }}>
              Find Route ➜
            </button>
          )}
        </div>
        <MapButton onPress={() => navigate('map')} />
        <EmergencyBar onPress={() => navigate('emergency')} />

      </div>
    );
  }

  // ── ROUTES ──
  if (screen === 'routes') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><ArrowLeft size={26} color="#FFFFFF" /></button>
          <span style={{ fontSize: fSize(24), fontWeight: 700, color: '#FFFFFF', flex: 1 }}>Choose Route</span>
          <button onClick={() => setDemo('3 routes found to ' + (destination || 'Pavilion KL') + '.')} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><Volume2 size={22} color="#FFFFFF" /></button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ background: C.card, borderRadius: '12px', padding: '14px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <MapPin size={20} color={C.primary} />
            <div>
              <p style={{ fontSize: fSize(16), color: C.muted }}>Going to</p>
              <p style={{ fontSize: fSize(20), color: C.text, fontWeight: 700 }}>{destination || 'Pavilion KL'}</p>
            </div>
          </div>

          {/* Transit photo banner */}
          <div style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
            <ImageWithFallback src={PHOTOS.busBoarding} alt="RapidKL" style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,71,171,0.88) 0%, transparent 55%)', display: 'flex', alignItems: 'center', padding: '0 16px' }}>
              <p style={{ fontSize: fSize(17), fontWeight: 700, color: '#FFFFFF' }}>🇲🇾 RapidKL Malaysia</p>
            </div>
          </div>

          {routes.map((route) => (
            <button key={route.id} onClick={() => { setCurrentStep(0); navigate('directions'); }}
              style={{ background: C.card, color: C.text, border: `2px solid ${C.border}`, borderRadius: '16px', padding: '20px', cursor: 'pointer', textAlign: 'left', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '28px' }}>{route.type === 'bus' ? '🚌' : '🚆'}</span>
                  <span style={{ background: C.primary, color: '#FFFFFF', padding: '5px 12px', borderRadius: '8px', fontSize: fSize(20), fontWeight: 700 }}>
                    {route.type === 'bus' ? 'Bus' : 'LRT'} {route.number}
                  </span>
                </div>
                <span style={{ fontSize: fSize(24), fontWeight: 700, color: C.primary }}>{route.duration}</span>
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: fSize(18), color: C.muted }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Clock size={16} /> {route.departs}</span>
                <span>{route.transfers === 0 ? '✅ Direct' : `⚠️ ${route.transfers} transfer`}</span>
              </div>
            </button>
          ))}
        </div>
        <MapButton onPress={() => navigate('map')} />
        <EmergencyBar onPress={() => navigate('emergency')} />

      </div>
    );
  }

  // ── DIRECTIONS ──
  if (screen === 'directions') {
    const step = steps[currentStep];
    const isLast = currentStep === steps.length - 1;
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><ArrowLeft size={26} color="#FFFFFF" /></button>
          <span style={{ fontSize: fSize(24), fontWeight: 700, color: '#FFFFFF', flex: 1 }}>Step-by-Step Directions</span>
          <button onClick={() => setDemo(`Reading step ${currentStep + 1}: ${step.instruction}. ${step.detail}`)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><Volume2 size={22} color="#FFFFFF" /></button>
        </div>
        <div style={{ background: C.card, padding: '10px 18px', flexShrink: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: fSize(17), color: C.muted }}>Step {currentStep + 1} / {steps.length}</span>
            <span style={{ fontSize: fSize(17), color: C.primary, fontWeight: 700 }}>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div style={{ background: '#333', borderRadius: '6px', height: '10px', overflow: 'hidden' }}>
            <div style={{ background: C.primary, height: '100%', width: `${((currentStep + 1) / steps.length) * 100}%`, transition: 'width 0.3s' }} />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Step photo */}
          {step.photo && (
            <div style={{ borderRadius: '14px', overflow: 'hidden', border: `2px solid ${C.primary}` }}>
              <ImageWithFallback src={step.photo} alt={step.instruction} style={{ width: '100%', height: '120px', objectFit: 'cover', display: 'block' }} />
              <div style={{ background: C.card, padding: '8px 14px' }}>
                <p style={{ fontSize: fSize(14), color: C.muted }}>📸 This is what to look for</p>
              </div>
            </div>
          )}

          <div style={{ background: C.card, border: `3px solid ${C.primary}`, borderRadius: '18px', padding: '24px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: '52px', marginBottom: '12px' }}>{step.icon}</div>
            <p style={{ fontSize: fSize(28), fontWeight: 700, color: C.text, marginBottom: '10px', lineHeight: 1.3 }}>{step.instruction}</p>
            <p style={{ fontSize: fSize(20), color: C.muted, lineHeight: 1.5 }}>{step.detail}</p>
          </div>

          {!isLast && (
            <div style={{ background: '#0A0A0A', border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px 16px' }}>
              <p style={{ fontSize: fSize(13), color: '#555', marginBottom: '5px', letterSpacing: '0.08em' }}>NEXT:</p>
              <p style={{ fontSize: fSize(19), color: '#888' }}>{steps[currentStep + 1].instruction}</p>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', paddingTop: '4px' }}>
            <button
              onClick={() => setCurrentStep((s) => s - 1)}
              disabled={currentStep === 0}
              style={{ flex: 1, background: currentStep === 0 ? '#111' : C.card, color: currentStep === 0 ? '#444' : C.text, border: `2px solid ${currentStep === 0 ? '#222' : C.border}`, borderRadius: '12px', padding: '18px', fontSize: fSize(20), fontWeight: 700, cursor: currentStep === 0 ? 'default' : 'pointer' }}>
              ← Prev
            </button>
            <button onClick={() => isLast ? goBack() : setCurrentStep((s) => s + 1)}
              style={{ flex: 2, background: isLast ? '#1B5E20' : C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '18px', fontSize: fSize(22), fontWeight: 700, cursor: 'pointer' }}>
              {isLast ? '✅ Done!' : 'Next →'}
            </button>
          </div>
          <button onClick={goBack}
            style={{ background: 'transparent', color: C.muted, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px', fontSize: fSize(17), fontWeight: 600, cursor: 'pointer', width: '100%' }}>
            ✕ Cancel Journey
          </button>
        </div>
        <MapButton onPress={() => navigate('map')} />
        <EmergencyBar onPress={() => navigate('emergency')} />

      </div>
    );
  }

  // ── EMERGENCY ──
  if (screen === 'emergency') {
    return (
      <div style={{ background: '#100000', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor="#CC0000" bgColor="#1A0000" textColor="#FFFFFF" />}
        <div style={{ background: '#CC0000', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><ArrowLeft size={26} color="#FFFFFF" /></button>
          <span style={{ fontSize: fSize(24), fontWeight: 700, color: '#FFFFFF' }}>⚠️ Emergency</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '22px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
          <div style={{ background: '#1A0000', border: '1px solid #CC0000', borderRadius: '14px', padding: '16px 18px', width: '100%', textAlign: 'center' }}>
            <p style={{ fontSize: fSize(15), color: '#FFAAAA', marginBottom: '6px' }}>📍 Your location is being shared</p>
            <p style={{ fontSize: fSize(18), color: '#FFFFFF', fontWeight: 700 }}>Jalan Ampang, 50450 Kuala Lumpur</p>
            <p style={{ fontSize: fSize(15), color: '#888', marginTop: '4px' }}>Nearby: Dang Wangi LRT Station</p>
          </div>

          <button onClick={() => setDemo('Calling Malaysia emergency services (999). Please stay calm and remain on the line. Help is on the way to Jalan Ampang, KL.')}
            style={{ background: '#CC0000', color: '#FFFFFF', border: 'none', borderRadius: '18px', padding: '30px 24px', fontSize: fSize(26), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', width: '100%', justifyContent: 'center', boxShadow: '0 0 0 8px rgba(204,0,0,0.25)' }}>
            <Phone size={34} />
            Call 999
          </button>

          <button onClick={() => setDemo('Notifying your emergency contact: Siti (daughter). Sending current location — Jalan Ampang, KL.')}
            style={{ background: '#1A0000', color: '#FFFFFF', border: '2px solid #CC0000', borderRadius: '14px', padding: '20px 22px', fontSize: fSize(21), fontWeight: 700, cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
            <Phone size={24} />
            Notify Family
          </button>

          <button onClick={() => setDemo('Notifying RapidKL station staff. Staff will arrive at your location within 2 minutes.')}
            style={{ background: '#1A0000', color: '#FFFFFF', border: '2px solid #CC0000', borderRadius: '14px', padding: '20px 22px', fontSize: fSize(21), fontWeight: 700, cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
            <AlertTriangle size={24} />
            Notify Station Staff
          </button>

          <button onClick={goBack} style={{ background: 'transparent', color: '#666', border: '1px solid #333', borderRadius: '12px', padding: '14px 28px', fontSize: fSize(17), cursor: 'pointer', marginTop: 'auto' }}>
            Cancel — I'm OK
          </button>
        </div>
      </div>
    );
  }

  // ── HELP ──
  if (screen === 'help') {
    const faqs = [
      { q: 'How do I plan a journey?', a: 'Tap "Plan Journey" on the home screen, then type or say your destination.' },
      { q: 'Where can I buy a RapidKL ticket?', a: 'Buy at the RapidKL kiosk machines at any station, or tap "Buy Ticket" on the home screen.' },
      { q: 'What if the bus is late?', a: 'Check live bus status in the MyRapid app or tap your route on the home screen.' },
      { q: 'How do I get a refund?', a: 'Visit the RapidKL customer service counter at any station or call 03-7885-2585.' },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}><ArrowLeft size={26} color="#FFFFFF" /></button>
          <span style={{ fontSize: fSize(24), fontWeight: 700, color: '#FFFFFF' }}>Help</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ background: '#0A2040', border: `1px solid ${C.primary}`, borderRadius: '12px', padding: '14px 16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: fSize(20) }}>🔡</span>
            <div>
              <p style={{ fontSize: fSize(16), fontWeight: 700, color: '#FFFFFF' }}>Text Size</p>
              <p style={{ fontSize: fSize(14), color: C.muted }}>Return to Home to adjust text size using the A/A/A/A slider</p>
            </div>
          </div>
          <button onClick={() => setDemo('Connecting to a RapidKL support agent. Estimated wait time: 3 minutes. Thank you for your patience.')}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '14px', padding: '20px', fontSize: fSize(21), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Phone size={24} />
            Call: 03-7885-2585
          </button>
          <p style={{ fontSize: fSize(22), fontWeight: 700, color: '#FFFFFF' }}>Frequently Asked Questions</p>
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '16px 18px' }}>
              <p style={{ fontSize: fSize(18), fontWeight: 700, color: C.text, marginBottom: '8px', lineHeight: 1.4 }}>❓ {faq.q}</p>
              <p style={{ fontSize: fSize(17), color: '#CCCCCC', lineHeight: 1.7 }}>{faq.a}</p>
            </div>
          ))}
          <button onClick={() => setDemo('Starting the TransitMate interactive tutorial. You will be guided step by step through all features.')}
            style={{ background: C.card, color: '#FFFFFF', border: `2px solid ${C.primary}`, borderRadius: '14px', padding: '18px', fontSize: fSize(20), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Navigation size={22} color={C.primary} />
            Start Tutorial
          </button>
        </div>
        <MapButton onPress={() => navigate('map')} />
        <EmergencyBar onPress={() => navigate('emergency')} />

      </div>
    );
  }

  // ── SAVED PLACES ──
  if (screen === 'saved') {
    const savedPlaces = [
      { name: 'Hospital Kuala Lumpur', icon: '🏥', note: 'Medical appointment' },
      { name: 'Pavilion KL', icon: '🛍️', note: 'Shopping' },
      { name: 'KL Sentral', icon: '🚉', note: 'Hub station' },
      { name: 'KL Library', icon: '📚', note: 'Study' },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}>
            <ArrowLeft size={26} color="#FFFFFF" />
          </button>
          <span style={{ fontSize: fSize(24), fontWeight: 700, color: '#FFFFFF', flex: 1 }}>⭐ Saved Places</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <p style={{ fontSize: fSize(18), color: C.muted }}>Tap a place to plan your journey there</p>
          {savedPlaces.map((place) => (
            <button key={place.name} onClick={() => { setDestination(place.name); navigate('routes'); }}
              style={{ background: C.card, color: C.text, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '20px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', width: '100%', textAlign: 'left' }}>
              <span style={{ fontSize: '32px' }}>{place.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: fSize(20), fontWeight: 700 }}>{place.name}</p>
                <p style={{ fontSize: fSize(16), color: C.muted, marginTop: '3px' }}>{place.note}</p>
              </div>
              <ChevronRight size={22} color={C.muted} />
            </button>
          ))}
          <button onClick={() => setDemo('Demo: Opening the "Add Place" form. Search for a location and give it a name to save it here.')}
            style={{ background: C.card, color: C.text, border: `2px dashed ${C.primary}`, borderRadius: '16px', padding: '20px', fontSize: fSize(20), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Star size={24} color={C.primary} />
            Add New Saved Place
          </button>
        </div>
        <MapButton onPress={() => navigate('map')} />
        <EmergencyBar onPress={() => navigate('emergency')} />
      </div>
    );
  }

  // ── MAP ──
  if (screen === 'map') {
    const nearbyStops = [
      { name: 'Bukit Bintang MRT', line: 'MRT Kajang', walk: '3 min', dir: 'N' },
      { name: 'Raja Chulan Monorail', line: 'KL Monorail', walk: '5 min', dir: 'W' },
      { name: 'Imbi Monorail', line: 'KL Monorail', walk: '7 min', dir: 'S' },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}

        {/* Map placeholder */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          {/* Fake map grid background */}
          <div style={{ position: 'absolute', inset: 0, background: '#1C2333' }}>
            {/* Road grid lines */}
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
              {/* Horizontal roads */}
              {[15, 28, 42, 55, 68, 80].map((y) => (
                <line key={`h${y}`} x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`} stroke="#2A3550" strokeWidth={y === 42 ? 5 : 2} />
              ))}
              {/* Vertical roads */}
              {[12, 28, 45, 62, 78, 92].map((x) => (
                <line key={`v${x}`} x1={`${x}%`} y1="0" x2={`${x}%`} y2="100%" stroke="#2A3550" strokeWidth={x === 45 ? 5 : 2} />
              ))}
              {/* Major road highlight */}
              <line x1="0" y1="42%" x2="100%" y2="42%" stroke="#384060" strokeWidth="10" />
              <line x1="45%" y1="0" x2="45%" y2="100%" stroke="#384060" strokeWidth="10" />
              {/* Road labels */}
              <text x="5" y="40%" fill="#4A5568" fontSize="9" fontFamily="sans-serif">Jalan Bukit Bintang</text>
              <text x="47%" y="15%" fill="#4A5568" fontSize="9" fontFamily="sans-serif" style={{ writingMode: 'vertical-rl' }}>Jln Imbi</text>
            </svg>

            {/* City blocks */}
            {[
              { x: '14%', y: '16%', w: '12%', h: '24%', c: '#232E42' },
              { x: '30%', y: '16%', w: '12%', h: '24%', c: '#232E42' },
              { x: '14%', y: '44%', w: '12%', h: '22%', c: '#232E42' },
              { x: '30%', y: '44%', w: '12%', h: '22%', c: '#1E2A3C' },
              { x: '50%', y: '16%', w: '25%', h: '24%', c: '#1E3A2C' },
              { x: '50%', y: '44%', w: '25%', h: '32%', c: '#232E42' },
              { x: '65%', y: '16%', w: '12%', h: '11%', c: '#232E42' },
              { x: '14%', y: '70%', w: '28%', h: '18%', c: '#232E42' },
            ].map((b, i) => (
              <div key={i} style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, background: b.c, borderRadius: '3px' }} />
            ))}

            {/* Park / green area */}
            <div style={{ position: 'absolute', left: '50%', top: '16%', width: '25%', height: '24%', background: '#1E3A2C', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '20px' }}>🌳</span>
            </div>

            {/* MRT station marker */}
            <div style={{ position: 'absolute', left: '42%', top: '35%', transform: 'translate(-50%, -50%)' }}>
              <div style={{ background: C.primary, borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #FFFFFF', boxShadow: '0 0 8px rgba(0,71,171,0.8)' }}>
                <span style={{ fontSize: '10px', color: '#FFFFFF', fontWeight: 700 }}>M</span>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.75)', borderRadius: '6px', padding: '2px 6px', marginTop: '2px', whiteSpace: 'nowrap' }}>
                <span style={{ fontSize: '9px', color: '#FFFFFF' }}>Bukit Bintang</span>
              </div>
            </div>

            {/* Monorail station marker */}
            <div style={{ position: 'absolute', left: '22%', top: '40%', transform: 'translate(-50%, -50%)' }}>
              <div style={{ background: '#7B2D8B', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #FFFFFF' }}>
                <span style={{ fontSize: '9px', color: '#FFFFFF', fontWeight: 700 }}>R</span>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.75)', borderRadius: '6px', padding: '2px 6px', marginTop: '2px', whiteSpace: 'nowrap' }}>
                <span style={{ fontSize: '9px', color: '#FFFFFF' }}>Raja Chulan</span>
              </div>
            </div>

            {/* User location dot */}
            <div style={{ position: 'absolute', left: '45%', top: '45%', transform: 'translate(-50%, -50%)' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', background: 'rgba(0,100,255,0.15)', borderRadius: '50%', width: '50px', height: '50px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
                <div style={{ background: '#2979FF', borderRadius: '50%', width: '18px', height: '18px', border: '3px solid #FFFFFF', boxShadow: '0 0 12px rgba(41,121,255,0.9)', position: 'relative', zIndex: 1 }} />
              </div>
            </div>

            {/* Route line overlay */}
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <polyline points="45%,45% 45%,35% 42%,35%" stroke={C.primary} strokeWidth="3" strokeDasharray="6,3" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Top bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(10,15,30,0.92)', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', backdropFilter: 'blur(6px)' }}>
            <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.12)', border: 'none', borderRadius: '10px', padding: '8px', cursor: 'pointer', flexShrink: 0 }}>
              <ArrowLeft size={22} color="#FFFFFF" />
            </button>
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={16} color={C.primary} />
              <span style={{ fontSize: fSize(15), color: '#CCCCCC' }}>Jalan Bukit Bintang, KL</span>
            </div>
          </div>

          {/* Zoom controls */}
          <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {[<ZoomIn size={18} />, <ZoomOut size={18} />, <Layers size={18} />].map((icon, i) => (
              <button key={i} onClick={() => setDemo('Demo: Map zoom and layer controls. In a live app this would update the map view.')}
                style={{ background: 'rgba(20,25,45,0.9)', border: '1px solid #334', borderRadius: '8px', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#AAAAAA' }}>
                {icon}
              </button>
            ))}
          </div>

          {/* Locate me button */}
          <button onClick={() => navigate('locate-nav')}
            style={{ position: 'absolute', right: '12px', bottom: '16px', background: C.primary, border: '2px solid #FFFFFF', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 12px rgba(0,71,171,0.5)' }}>
            <LocateFixed size={18} color="#FFFFFF" />
          </button>
        </div>

        {/* Bottom panel */}
        <div style={{ background: '#0D1220', borderTop: '1px solid #1E2A3C', padding: '14px 16px', flexShrink: 0 }}>
          <p style={{ fontSize: fSize(14), color: C.muted, marginBottom: '10px' }}>Nearby Transit Stops</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {nearbyStops.map((stop) => (
              <button key={stop.name} onClick={() => setDemo(`Demo: Selecting ${stop.name}. Showing directions from your current location.`)}
                style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '10px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', width: '100%', textAlign: 'left' }}>
                <div style={{ background: stop.line.includes('MRT') ? C.primary : '#7B2D8B', borderRadius: '8px', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '14px', color: '#FFFFFF', fontWeight: 700 }}>{stop.line.includes('MRT') ? 'M' : 'R'}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: fSize(15), fontWeight: 700, color: C.text }}>{stop.name}</p>
                  <p style={{ fontSize: fSize(13), color: C.muted }}>{stop.line}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: fSize(14), fontWeight: 700, color: C.primary }}>{stop.walk}</p>
                  <p style={{ fontSize: fSize(12), color: '#555' }}>walk {stop.dir}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── TICKET ──
  if (screen === 'ticket') {
    const ticketTypes = [
      { id: 1, emoji: '🎫', name: 'Single Journey', price: 'RM 1.90', desc: 'One trip, any distance', color: '#1565C0' },
      { id: 2, emoji: '🔄', name: 'Return Journey', price: 'RM 3.40', desc: 'Go and come back', color: '#2E7D32' },
      { id: 3, emoji: '📅', name: 'Daily Pass', price: 'RM 10.00', desc: 'Unlimited rides today', color: '#6A1B9A' },
      { id: 4, emoji: '🗓️', name: '3-Day Tourist Pass', price: 'RM 30.00', desc: 'Best value for visitors', color: '#E65100', badge: 'POPULAR' },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor={C.card} textColor={C.text} />}
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}>
            <ArrowLeft size={26} color="#FFFFFF" />
          </button>
          <span style={{ fontSize: fSize(24), fontWeight: 700, color: '#FFFFFF' }}>🎟️ Buy Ticket</span>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: '#0A2040', border: `1px solid ${C.primary}`, borderRadius: '14px', padding: '14px 16px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '22px' }}>📍</span>
            <div>
              <p style={{ fontSize: fSize(16), fontWeight: 700, color: '#FFFFFF' }}>From: Bukit Bintang MRT</p>
              <p style={{ fontSize: fSize(14), color: C.muted, marginTop: '2px' }}>Tap a ticket type below to select it</p>
            </div>
          </div>

          <p style={{ fontSize: fSize(20), fontWeight: 700, color: C.text }}>Choose Your Ticket:</p>

          {ticketTypes.map((t) => (
            <button key={t.id} onClick={() => setSelectedTicket(t.id)}
              style={{ background: selectedTicket === t.id ? t.color : C.card, border: `2px solid ${selectedTicket === t.id ? t.color : C.border}`, borderRadius: '16px', padding: '18px 20px', cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.15s', position: 'relative', overflow: 'hidden' }}>
              {t.badge && (
                <div style={{ position: 'absolute', top: '10px', right: '10px', background: '#FF6F00', color: '#FFFFFF', borderRadius: '20px', padding: '3px 10px', fontSize: fSize(11), fontWeight: 700 }}>{t.badge}</div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ fontSize: '34px' }}>{t.emoji}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: fSize(20), fontWeight: 700, color: '#FFFFFF' }}>{t.name}</p>
                  <p style={{ fontSize: fSize(15), color: selectedTicket === t.id ? 'rgba(255,255,255,0.8)' : C.muted, marginTop: '3px' }}>{t.desc}</p>
                </div>
                <p style={{ fontSize: fSize(22), fontWeight: 900, color: selectedTicket === t.id ? '#FFFFFF' : C.primary }}>{t.price}</p>
              </div>
            </button>
          ))}

          {selectedTicket && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '4px' }}>
              <p style={{ fontSize: fSize(18), fontWeight: 700, color: C.text }}>Pay With:</p>
              <div style={{ display: 'flex', gap: '10px' }}>
                {['💳 Card / TnG', '💵 Cash', '📱 QR Pay'].map((method) => (
                  <button key={method} onClick={() => setDemo(`Demo: Processing payment via ${method.replace(/^[^\s]+\s/, '')}. Your ticket has been issued! Show the QR code at the gate.`)}
                    style={{ flex: 1, background: C.card, color: C.text, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px 6px', fontSize: fSize(14), fontWeight: 700, cursor: 'pointer', textAlign: 'center' }}>
                    {method}
                  </button>
                ))}
              </div>
              <button onClick={() => setDemo('Demo: Processing payment. Your ticket has been issued! Show the QR code at the gate. Ticket valid for 90 minutes.')}
                style={{ background: '#4CAF50', color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '22px', fontSize: fSize(24), fontWeight: 700, cursor: 'pointer' }}>
                ✅ Confirm & Pay
              </button>
            </div>
          )}

          {!selectedTicket && (
            <p style={{ fontSize: fSize(15), color: C.muted, textAlign: 'center', padding: '8px' }}>👆 Tap a ticket type to continue</p>
          )}
        </div>
        <EmergencyBar onPress={() => navigate('emergency')} />
      </div>
    );
  }

  // ── LOCATE NAV ──
  if (screen === 'locate-nav') {
    return (
      <div style={{ background: '#0B0F1A', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} bgColor='#0D1525' textColor={C.text} />}

        {/* GPS map background */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
            {[10, 22, 35, 48, 60, 72, 85].map((y) => (
              <line key={`h${y}`} x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`} stroke="#1A2235" strokeWidth={y === 48 ? 8 : 2} />
            ))}
            {[8, 22, 38, 55, 70, 85].map((x) => (
              <line key={`v${x}`} x1={`${x}%`} y1="0" x2={`${x}%`} y2="100%" stroke="#1A2235" strokeWidth={x === 38 ? 8 : 2} />
            ))}
            <line x1="0" y1="48%" x2="100%" y2="48%" stroke="#222E45" strokeWidth="14" />
            <line x1="38%" y1="0" x2="38%" y2="100%" stroke="#222E45" strokeWidth="14" />
            <text x="4" y="46%" fill="#2A3A55" fontSize="10" fontFamily="sans-serif">Jalan Bukit Bintang</text>
            <text x="40%" y="12%" fill="#2A3A55" fontSize="10" fontFamily="sans-serif" style={{ writingMode: 'vertical-rl' }}>Jln Imbi</text>
          </svg>
          {[
            { x: '10%', y: '12%', w: '10%', h: '22%', c: '#161F30' },
            { x: '24%', y: '12%', w: '10%', h: '22%', c: '#161F30' },
            { x: '10%', y: '50%', w: '25%', h: '18%', c: '#161F30' },
            { x: '42%', y: '12%', w: '22%', h: '20%', c: '#0F2A1C' },
            { x: '42%', y: '50%', w: '22%', h: '28%', c: '#161F30' },
            { x: '68%', y: '12%', w: '20%', h: '80%', c: '#161F30' },
          ].map((b, i) => (
            <div key={i} style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, background: b.c, borderRadius: '3px' }} />
          ))}
        </div>

        {/* Heading / direction beam */}
        <div style={{ position: 'absolute', left: '50%', top: '38%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
          {/* Accuracy circle */}
          <div style={{ position: 'absolute', background: 'rgba(41,121,255,0.12)', borderRadius: '50%', width: '100px', height: '100px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          {/* Direction beam */}
          <svg width="80" height="80" viewBox="0 0 80 80" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-20deg)' }}>
            <defs>
              <radialGradient id="beam" cx="50%" cy="100%" r="100%">
                <stop offset="0%" stopColor="rgba(41,121,255,0.55)" />
                <stop offset="100%" stopColor="rgba(41,121,255,0)" />
              </radialGradient>
            </defs>
            <polygon points="40,80 10,10 70,10" fill="url(#beam)" />
          </svg>
          {/* Navigator arrow */}
          <svg width="52" height="52" viewBox="0 0 52 52" style={{ position: 'relative', zIndex: 2, filter: 'drop-shadow(0 0 12px rgba(41,121,255,0.9))' }}>
            <polygon points="26,4 44,44 26,34 8,44" fill="#2979FF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Top instruction bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(10,15,26,0.94)', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', backdropFilter: 'blur(8px)', zIndex: 10 }}>
          <button onClick={goBack} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '10px', padding: '9px', cursor: 'pointer', flexShrink: 0 }}>
            <ArrowLeft size={22} color="#FFFFFF" />
          </button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: C.primary, borderRadius: '10px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
              <Navigation size={18} color="#FFFFFF" />
              <div>
                <p style={{ fontSize: fSize(12), color: 'rgba(255,255,255,0.75)' }}>Head north on</p>
                <p style={{ fontSize: fSize(16), fontWeight: 700, color: '#FFFFFF' }}>Jalan Bukit Bintang</p>
              </div>
            </div>
          </div>
        </div>

        {/* Compass rose */}
        <div style={{ position: 'absolute', right: '14px', top: '80px', zIndex: 10 }}>
          <div style={{ background: 'rgba(15,20,35,0.9)', border: '1px solid #2A3550', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <svg width="36" height="36" viewBox="0 0 36 36">
              <polygon points="18,3 21,18 18,15 15,18" fill="#FF4444" />
              <polygon points="18,33 21,18 18,21 15,18" fill="#AAAAAA" />
              <polygon points="3,18 18,15 15,18 18,21" fill="#AAAAAA" />
              <polygon points="33,18 18,15 21,18 18,21" fill="#AAAAAA" />
            </svg>
            <span style={{ position: 'absolute', top: '2px', fontSize: '8px', color: '#FF4444', fontWeight: 700 }}>N</span>
          </div>
        </div>

        {/* Bottom GPS panel */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(10,15,26,0.96)', backdropFilter: 'blur(10px)', borderTop: '1px solid #1E2A3C', padding: '14px 16px 18px', zIndex: 10 }}>
          {/* Speed + ETA row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: fSize(36), fontWeight: 900, color: '#FFFFFF', lineHeight: 1 }}>4</p>
              <p style={{ fontSize: fSize(12), color: C.muted }}>km/h</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: fSize(13), color: C.muted }}>ETA</p>
              <p style={{ fontSize: fSize(22), fontWeight: 800, color: C.primary }}>3 min</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: fSize(13), color: C.muted }}>Distance</p>
              <p style={{ fontSize: fSize(22), fontWeight: 800, color: '#FFFFFF' }}>200 m</p>
            </div>
          </div>
          {/* Destination */}
          <div style={{ background: '#131B2E', borderRadius: '12px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <MapPin size={18} color={C.primary} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: fSize(12), color: C.muted }}>Heading to</p>
              <p style={{ fontSize: fSize(16), fontWeight: 700, color: '#FFFFFF' }}>Bukit Bintang MRT Station</p>
            </div>
          </div>
          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setDemo('Demo: Voice navigation enabled. "In 50 metres, turn left onto Jalan Imbi."')}
              style={{ flex: 1, background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '14px', fontSize: fSize(15), fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Volume2 size={18} /> Voice Guide
            </button>
            <button onClick={goBack}
              style={{ flex: 1, background: '#1A1A1A', color: '#FFFFFF', border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px', fontSize: fSize(15), fontWeight: 700, cursor: 'pointer' }}>
              ✕ Exit Nav
            </button>
          </div>
        </div>

        <EmergencyBar onPress={() => navigate('emergency')} />
      </div>
    );
  }

  return null;
}
