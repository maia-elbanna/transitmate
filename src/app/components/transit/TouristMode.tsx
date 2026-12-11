import React, { useState } from "react";
import { ArrowLeft, Search, MapPin, Star, ChevronRight, Globe, AlertTriangle, Home, Map, Ticket, Camera, BookOpen, Phone, Navigation, LocateFixed, Volume2, ZoomIn, ZoomOut, Layers, Heart } from "lucide-react";
import { DemoModal } from "./DemoModal";
import { ImageWithFallback } from "../figma/ImageWithFallback";

type TScreen = 'home' | 'station' | 'ticket' | 'route' | 'landmarks' | 'locate-nav' | 'destination' | 'directions' | 'emergency' | 'help' | 'saved';

const C = {
  bg: '#F5F5F5', text: '#212121', primary: '#2E7D32', secondary: '#FFC107',
  error: '#D32F2F', card: '#FFFFFF', border: '#E0E0E0', muted: '#757575', light: '#E8F5E9',
};

const PHOTOS = {
  station1:      'https://images.unsplash.com/uploads/1413387158190559d80f7/6108b580?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  station2:      'https://images.unsplash.com/photo-1715171354264-590936f89905?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  station3:      'https://images.unsplash.com/photo-1515165562839-978bbcf18277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  station4:      'https://images.unsplash.com/photo-1529179307417-ca83d48bd790?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  petronas:      'https://images.unsplash.com/photo-1508062878650-88b52897f298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  klNight:       'https://images.unsplash.com/photo-1597148543182-830ef7bbb904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  klStreet:      'https://images.unsplash.com/photo-1587533485076-a5c59f923aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  klBuildings:   'https://images.unsplash.com/photo-1552912470-ee2e96439539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  ticketScreen:  'https://images.unsplash.com/photo-1613652056837-fda5bddd1503?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  ticketMachine: 'https://images.unsplash.com/photo-1698273333251-a344ba641223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  subwaySign:    'https://images.unsplash.com/photo-1508619209906-bfca41e2286e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  stationEntry:  'https://images.unsplash.com/photo-1707903408042-f7dd01118388?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  // step-by-step direction photos
  walkingStreet: 'https://images.unsplash.com/photo-1652793822328-47340b1b4407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  trainBoard:    'https://images.unsplash.com/photo-1519313825-713a373f2bce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  transferSign:  'https://images.unsplash.com/photo-1570461898761-12b24c596867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  trainRide:     'https://images.unsplash.com/photo-1522850403397-b0c8f2f75451?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  stationExit:   'https://images.unsplash.com/photo-1706476746683-1222454323f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  arrived:       'https://images.unsplash.com/photo-1508353326029-2758a3deef25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
};

const stations = [
  { id: 1, name: 'KL Sentral', lines: ['KTM', 'LRT KJ', 'ERL', 'Monorail'], distance: '0.3 km', photo: PHOTOS.station1 },
  { id: 2, name: 'Masjid Jamek', lines: ['LRT Kelana Jaya', 'LRT Ampang'], distance: '0.9 km', photo: PHOTOS.station2 },
  { id: 3, name: 'KLCC MRT', lines: ['MRT Kajang'], distance: '1.5 km', photo: PHOTOS.station3 },
  { id: 4, name: 'Pasar Seni', lines: ['LRT Kelana Jaya', 'MRT Putrajaya'], distance: '1.8 km', photo: PHOTOS.station4 },
];

const landmarks = [
  { id: 1, name: 'Petronas Twin Towers', category: 'Landmark', distance: '800 m', rating: 4.9, photo: PHOTOS.petronas },
  { id: 2, name: 'KL Tower (Menara KL)', category: 'Observation', distance: '1.2 km', rating: 4.7, photo: PHOTOS.klNight },
  { id: 3, name: 'Merdeka Square', category: 'Heritage', distance: '600 m', rating: 4.5, photo: PHOTOS.klStreet },
  { id: 4, name: 'Central Market (Pasar Seni)', category: 'Shopping', distance: '400 m', rating: 4.3, photo: PHOTOS.klBuildings },
];

const LANGUAGES = [
  { code: 'EN', label: 'English' },
  { code: 'MY', label: 'Bahasa Melayu' },
  { code: 'HI', label: 'हिन्दी' },
  { code: 'AR', label: 'العربية' },
];

interface Props { onBack: () => void; }

function Header({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
      <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.25)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer', display: 'flex' }}>
        <ArrowLeft size={24} color="#FFFFFF" />
      </button>
      <span style={{ fontSize: '22px', fontWeight: 700, color: '#FFFFFF', flex: 1 }}>{title}</span>
    </div>
  );
}

function BottomNav({ active, onChange }: { active: TScreen; onChange: (s: TScreen) => void }) {
  const tabs: { screen: TScreen; icon: React.ReactNode; label: string }[] = [
    { screen: 'home',      icon: <Home size={20} />,   label: 'Home' },
    { screen: 'station',   icon: <Map size={20} />,    label: 'Stations' },
    { screen: 'ticket',    icon: <Ticket size={20} />, label: 'Tickets' },
    { screen: 'landmarks', icon: <Camera size={20} />, label: 'Attractions' },
    { screen: 'saved',     icon: <Heart size={20} />,  label: 'Saved' },
  ];
  return (
    <div style={{ background: C.card, borderTop: `1px solid ${C.border}`, display: 'flex', flexShrink: 0 }}>
      {tabs.map((tab) => (
        <button key={tab.screen} onClick={() => onChange(tab.screen)}
          style={{ flex: 1, background: 'none', border: 'none', padding: '10px 4px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', color: active === tab.screen ? C.primary : C.muted }}>
          {tab.icon}
          <span style={{ fontSize: '11px', fontWeight: active === tab.screen ? 700 : 400 }}>{tab.label}</span>
          {active === tab.screen && <div style={{ width: '20px', height: '3px', background: C.primary, borderRadius: '2px' }} />}
        </button>
      ))}
    </div>
  );
}

function FloatingEmergency({ onPress }: { onPress: () => void }) {
  return (
    <button onClick={onPress} style={{ position: 'absolute', bottom: '74px', right: '14px', background: '#CC0000', border: '3px solid #FFFFFF', borderRadius: '50%', width: '48px', height: '48px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(204,0,0,0.5)', zIndex: 50 }}>
      <Phone size={20} color="#FFFFFF" />
    </button>
  );
}

export function TouristMode({ onBack }: Props) {
  const [screen, setScreen] = useState<TScreen>('home');
  const [selectedStation, setSelectedStation] = useState(stations[0]);
  const [demo, setDemo] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState('EN');
  const [destination, setDestination] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);

  // ── HOME ──
  if (screen === 'home') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />

        <div style={{ background: C.primary, padding: '14px 20px', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '8px', padding: '7px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <ArrowLeft size={16} color="#FFFFFF" />
              <span style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 600 }}>Modes</span>
            </button>
            <span style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF' }}>🌍 TransitMate</span>
            <button
              onClick={() => setDemo(`Demo: Language Selection:\n• English\n• Bahasa Melayu\n• हिन्दी (Hindi)\n• العربية (Arabic)\n\nSelected: ${LANGUAGES.find(l => l.code === activeLang)?.label}`)}
              style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '8px', padding: '7px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Globe size={16} color="#FFFFFF" />
              <span style={{ fontSize: '13px', color: '#FFFFFF', fontWeight: 600 }}>{activeLang}</span>
            </button>
          </div>
          <div onClick={() => setScreen('station')} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '12px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <Search size={18} color="rgba(255,255,255,0.8)" />
            <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}>Search stations, routes, attractions...</span>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ padding: '18px 20px 10px' }}>
            <p style={{ fontSize: '22px', fontWeight: 700, color: C.text }}>Welcome to Malaysia! 🇲🇾</p>
            <p style={{ fontSize: '15px', color: C.muted, marginTop: '4px' }}>Explore KL with public transit</p>
          </div>

          {/* Locate Me */}
          <div style={{ padding: '0 20px 14px' }}>
            <button onClick={() => setScreen('locate-nav')}
              style={{ background: C.light, border: `1px solid ${C.primary}`, borderRadius: '12px', padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', width: '100%', textAlign: 'left' }}>
              <div style={{ background: C.primary, borderRadius: '8px', padding: '8px', flexShrink: 0 }}><MapPin size={18} color="#FFFFFF" /></div>
              <div>
                <p style={{ fontSize: '15px', fontWeight: 700, color: C.primary }}>📍 Locate Me</p>
                <p style={{ fontSize: '13px', color: C.muted }}>Tap to open GPS navigator</p>
              </div>
            </button>
          </div>

          {/* Language picker */}
          <div style={{ padding: '0 20px 16px' }}>
            <p style={{ fontSize: '14px', fontWeight: 600, color: C.muted, marginBottom: '10px' }}>Language</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              {LANGUAGES.map((lang) => (
                <button key={lang.code} onClick={() => { setActiveLang(lang.code); setDemo(`Language changed to ${lang.label}.`); }}
                  style={{ flex: 1, background: activeLang === lang.code ? C.primary : C.card, color: activeLang === lang.code ? '#FFFFFF' : C.text, border: `1px solid ${activeLang === lang.code ? C.primary : C.border}`, borderRadius: '10px', padding: '8px 4px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                  {lang.code === 'AR' ? lang.label.substring(0, 4) : lang.label.length > 8 ? lang.label.substring(0, 7) + '…' : lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          {(() => {
            const actions = [
              { icon: '🗺️', label: 'Plan Journey', action: () => setScreen('destination') },
              { icon: '🎟️', label: 'Buy Ticket', action: () => setScreen('ticket') },
              { icon: '📸', label: 'Attractions', action: () => setScreen('landmarks') },
              { icon: '❤️', label: 'Saved Places', action: () => setScreen('saved') },
              { icon: '❓', label: 'Help', action: () => setScreen('help') },
            ];
            return (
              <div style={{ padding: '0 20px 18px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {actions.slice(0, 4).map((item) => (
                    <button key={item.label} onClick={item.action}
                      style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left' }}>
                      <span style={{ fontSize: '26px' }}>{item.icon}</span>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{item.label}</span>
                    </button>
                  ))}
                </div>
                <button onClick={actions[4].action}
                  style={{ marginTop: '10px', background: C.card, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left', width: '100%' }}>
                  <span style={{ fontSize: '26px' }}>{actions[4].icon}</span>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: C.text }}>{actions[4].label}</span>
                </button>
              </div>
            );
          })()}

          {/* Nearby stations with photos */}
          <div style={{ padding: '0 20px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <p style={{ fontSize: '17px', fontWeight: 700, color: C.text }}>Nearby Stations</p>
              <button onClick={() => setScreen('station')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.primary, fontSize: '13px', fontWeight: 600 }}>See all</button>
            </div>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
              {stations.slice(0, 3).map((s) => (
                <button key={s.id} onClick={() => { setSelectedStation(s); setScreen('station'); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0, width: '130px', textAlign: 'left', padding: 0 }}>
                  <ImageWithFallback src={s.photo} alt={s.name} style={{ width: '130px', height: '82px', objectFit: 'cover', borderRadius: '12px', display: 'block' }} />
                  <p style={{ fontSize: '13px', fontWeight: 600, color: C.text, marginTop: '6px' }}>{s.name}</p>
                  <p style={{ fontSize: '12px', color: C.muted }}>{s.distance}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Service alert */}
          <div style={{ margin: '0 20px 20px', background: '#FFF9C4', border: '1px solid #F9A825', borderRadius: '12px', padding: '12px 14px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <AlertTriangle size={18} color="#F57F17" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ fontSize: '13px', fontWeight: 700, color: '#E65100' }}>Service Notice</p>
              <p style={{ fontSize: '12px', color: '#795548', marginTop: '3px', lineHeight: 1.5 }}>LRT Kelana Jaya: 5-minute delay between KL Sentral–Masjid Jamek due to signal fault. Normal service resumes at 14:30.</p>
            </div>
          </div>
        </div>

        <BottomNav active="home" onChange={setScreen} />
      </div>
    );
  }

  // ── STATION SELECTION ──
  if (screen === 'station') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title="Select Station" onBack={() => setScreen('home')} />

        <div style={{ padding: '14px 20px', background: C.card, borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
          <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Search size={17} color={C.muted} />
            <input type="text" placeholder="Search stations..." style={{ background: 'none', border: 'none', outline: 'none', fontSize: '15px', color: C.text, flex: 1 }} />
          </div>
        </div>

        {/* Sign photo for wayfinding */}
        <div style={{ flexShrink: 0 }}>
          <ImageWithFallback src={PHOTOS.subwaySign} alt="Station signs" style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }} />
          <div style={{ background: '#1B5E20', padding: '6px 14px' }}>
            <p style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 600 }}>📍 Follow the colour-coded signs for your line</p>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {stations.map((s) => (
            <button key={s.id} onClick={() => { setSelectedStation(s); setScreen('route'); }}
              style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', textAlign: 'left', width: '100%', display: 'flex' }}>
              <ImageWithFallback src={s.photo} alt={s.name} style={{ width: '95px', height: '85px', objectFit: 'cover', flexShrink: 0 }} />
              <div style={{ padding: '12px 14px', flex: 1 }}>
                <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>{s.name}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', margin: '7px 0' }}>
                  {s.lines.map((line) => (
                    <span key={line} style={{ background: C.light, color: C.primary, padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>{line}</span>
                  ))}
                </div>
                <p style={{ fontSize: '12px', color: C.muted, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={12} /> {s.distance}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', paddingRight: '12px' }}>
                <ChevronRight size={18} color={C.muted} />
              </div>
            </button>
          ))}
        </div>
        <BottomNav active="station" onChange={setScreen} />
      </div>
    );
  }

  // ── TICKET GUIDE ──
  if (screen === 'ticket') {
    const ticketTypes = [
      { id: 1, name: 'Single Journey', price: 'RM 2.10', duration: 'Valid for 90 minutes', badge: null },
      { id: 2, name: 'MyRapid Day Pass', price: 'RM 10.00', duration: 'Unlimited for 24 hours', badge: 'Popular' },
      { id: 3, name: '3-Day Tourist Pass', price: 'RM 30.00', duration: '3 days unlimited', badge: 'Best Value' },
      { id: 4, name: 'MyRapid Weekly Pass', price: 'RM 50.00', duration: '7 days unlimited', badge: null },
    ];
    const steps = [
      { num: 1, icon: '🖥️', title: 'Find a ticket machine', desc: 'Look for the yellow machines on the platform or at the station entrance.', photo: PHOTOS.ticketMachine },
      { num: 2, icon: '🌐', title: 'Select your language', desc: 'Choose your language — Malay, English, Hindi, or Arabic available.', photo: null },
      { num: 3, icon: '🎟️', title: 'Choose ticket type', desc: 'Select a ticket type. The 3-Day Tourist Pass is recommended for sightseeing.', photo: PHOTOS.ticketScreen },
      { num: 4, icon: '💳', title: 'Pay & collect your ticket', desc: 'Pay by card or cash. Keep your ticket for the entire journey.', photo: null },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title="Ticket Guide" onBack={() => setScreen('home')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>

          {/* Ticket machine hero photo */}
          <div style={{ borderRadius: '14px', overflow: 'hidden' }}>
            <ImageWithFallback src={PHOTOS.ticketMachine} alt="Ticket machine" style={{ width: '100%', height: '130px', objectFit: 'cover', display: 'block' }} />
            <div style={{ background: C.primary, padding: '8px 14px' }}>
              <p style={{ fontSize: '13px', color: '#FFFFFF', fontWeight: 600 }}>🎟️ RapidKL ticket machines available at all stations</p>
            </div>
          </div>

          <div>
            <p style={{ fontSize: '17px', fontWeight: 700, color: C.text, marginBottom: '12px' }}>Ticket Types</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {ticketTypes.map((t) => (
                <button key={t.id} onClick={() => setSelectedTicket(t.id)}
                  style={{ background: selectedTicket === t.id ? C.primary : C.card, border: `2px solid ${selectedTicket === t.id ? C.primary : C.border}`, borderRadius: '12px', padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                      <p style={{ fontSize: '15px', fontWeight: 700, color: selectedTicket === t.id ? '#FFFFFF' : C.text }}>{t.name}</p>
                      {t.badge && <span style={{ background: t.badge === 'Best Value' ? '#FFFFFF' : C.secondary, color: t.badge === 'Best Value' ? C.primary : '#212121', padding: '2px 7px', borderRadius: '20px', fontSize: '11px', fontWeight: 700 }}>{t.badge}</span>}
                    </div>
                    <p style={{ fontSize: '12px', color: selectedTicket === t.id ? 'rgba(255,255,255,0.8)' : C.muted }}>{t.duration}</p>
                  </div>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: selectedTicket === t.id ? '#FFFFFF' : C.primary }}>{t.price}</span>
                </button>
              ))}
              {selectedTicket !== null && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '4px' }}>
                  <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>Pay With:</p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['💳 Card / TnG', '💵 Cash', '📱 QR Pay'].map((method) => (
                      <button key={method} onClick={() => setDemo(`Demo: Processing payment via ${method.replace(/^[^\s]+\s/, '')}. Your ticket has been issued! Show the QR code at the gate.`)}
                        style={{ flex: 1, background: C.bg, color: C.text, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '12px 4px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', textAlign: 'center' }}>
                        {method}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setDemo('Demo: Processing payment. Your ticket has been issued! Show the QR code at the gate. Ticket valid for 90 minutes.')}
                    style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '14px', padding: '18px', fontSize: '17px', fontWeight: 700, cursor: 'pointer' }}>
                    ✅ Confirm & Pay
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <p style={{ fontSize: '17px', fontWeight: 700, color: C.text, marginBottom: '12px' }}>How to Buy a Ticket</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {steps.map((step) => (
                <div key={step.num} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', overflow: 'hidden' }}>
                  {step.photo && <ImageWithFallback src={step.photo} alt={step.title} style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }} />}
                  <div style={{ padding: '14px 16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ background: C.light, borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '18px' }}>{step.icon}</div>
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: 700, color: C.text, marginBottom: '4px' }}>{step.num}. {step.title}</p>
                      <p style={{ fontSize: '13px', color: C.muted, lineHeight: 1.5 }}>{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buy Ticket CTA */}
          <button onClick={() => setDemo('Demo: Redirecting to myrapid.com.my — RapidKL / Prasarana Online Ticket Purchase. Please complete your payment on the website.')}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '14px', padding: '18px', fontSize: '17px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            🎟️ Buy Ticket Online
          </button>

          <button onClick={() => setDemo('Demo: Opening interactive ticket machine guide. Tap areas of the machine screen to see step-by-step instructions.')}
            style={{ background: C.bg, color: C.primary, border: `1px solid ${C.primary}`, borderRadius: '14px', padding: '14px', fontSize: '15px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <BookOpen size={20} />
            Interactive Machine Guide
          </button>
        </div>
        <BottomNav active="ticket" onChange={setScreen} />
      </div>
    );
  }

  // ── ROUTE WITH TRANSFERS ──
  if (screen === 'route') {
    const legs = [
      { from: 'KL Sentral', to: 'Masjid Jamek', line: 'LRT Kelana Jaya', color: '#C62828', duration: '8 min', stops: 3, type: '🚆', transfer: true },
      { from: 'Masjid Jamek', to: selectedStation.name, line: 'LRT Ampang', color: '#1565C0', duration: '12 min', stops: 5, type: '🚆', transfer: false },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title={`Route to ${selectedStation.name}`} onBack={() => setScreen('station')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '16px 18px', display: 'flex', gap: '16px' }}>
            {[{ label: 'Total Time', value: '20 min' }, { label: 'Transfer', value: '1' }, { label: 'Distance', value: '3.1 km' }].map((item) => (
              <div key={item.label} style={{ flex: 1, textAlign: 'center' }}>
                <p style={{ fontSize: '20px', fontWeight: 700, color: C.primary }}>{item.value}</p>
                <p style={{ fontSize: '11px', color: C.muted }}>{item.label}</p>
              </div>
            ))}
          </div>

          {/* Transfer sign photo */}
          <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
            <ImageWithFallback src={PHOTOS.subwaySign} alt="Transfer signs" style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }} />
            <div style={{ background: '#1A237E', padding: '6px 12px' }}>
              <p style={{ fontSize: '12px', color: '#FFFFFF' }}>🚉 Follow signs like the above when transferring between lines</p>
            </div>
          </div>

          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '18px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: C.text, marginBottom: '18px' }}>Route Map</p>
            {legs.map((leg, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: C.primary, flexShrink: 0, marginTop: '3px' }} />
                    <div style={{ width: '3px', flex: 1, background: leg.color, minHeight: '60px' }} />
                  </div>
                  <div style={{ flex: 1, paddingBottom: '10px' }}>
                    <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>{leg.from}</p>
                    <div style={{ background: leg.color, borderRadius: '8px', padding: '9px 12px', margin: '8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '18px' }}>{leg.type}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>{leg.line}</p>
                        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>{leg.stops} stops · {leg.duration}</p>
                      </div>
                    </div>
                  </div>
                </div>
                {leg.transfer && (
                  <div style={{ background: '#FFF9C4', border: '1px solid #F9A825', borderRadius: '10px', padding: '10px 12px', marginBottom: '12px', marginLeft: '25px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ fontSize: '15px' }}>🔄</span>
                    <div>
                      <p style={{ fontSize: '13px', color: '#795548', fontWeight: 700 }}>Transfer at Masjid Jamek</p>
                      <p style={{ fontSize: '12px', color: '#795548' }}>Follow blue signs to LRT Ampang Platform</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: C.primary, flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>{selectedStation.name} 📍</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                  {selectedStation.lines.map((l) => <span key={l} style={{ background: C.light, color: C.primary, padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>{l}</span>)}
                </div>
              </div>
            </div>
          </div>

          {/* Station entry photo */}
          <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
            <ImageWithFallback src={PHOTOS.stationEntry} alt="Station entrance" style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }} />
            <div style={{ background: '#2E7D32', padding: '6px 12px' }}>
              <p style={{ fontSize: '12px', color: '#FFFFFF' }}>🚇 The station entrance will look like the above</p>
            </div>
          </div>

          <button onClick={() => { setCurrentStep(0); setScreen('directions'); }}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '14px', padding: '16px', fontSize: '16px', fontWeight: 700, cursor: 'pointer' }}>
            Start Navigation ➜
          </button>
        </div>
        <BottomNav active="route" onChange={setScreen} />
      </div>
    );
  }

  // ── VISUAL LANDMARKS ──
  if (screen === 'landmarks') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title="KL Tourist Attractions" onBack={() => setScreen('home')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', flexShrink: 0 }}>
            {['All', 'Landmark', 'Museum', 'Shopping', 'Parks'].map((cat) => (
              <button key={cat} onClick={() => cat !== 'All' && setDemo(`Demo: Filtering attractions by category: ${cat}.`)}
                style={{ background: cat === 'All' ? C.primary : C.card, color: cat === 'All' ? '#FFFFFF' : C.text, border: `1px solid ${cat === 'All' ? C.primary : C.border}`, borderRadius: '20px', padding: '7px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', flexShrink: 0 }}>
                {cat}
              </button>
            ))}
          </div>
          {landmarks.map((lm) => (
            <div key={lm.id}
              onClick={() => { setDestination(lm.name); setSelectedStation(stations[lm.id % stations.length]); setScreen('route'); }}
              style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '14px', overflow: 'hidden', cursor: 'pointer', textAlign: 'left', width: '100%' }}>
              <div style={{ position: 'relative' }}>
                <ImageWithFallback src={lm.photo} alt={lm.name} style={{ width: '100%', height: '150px', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.65)', borderRadius: '20px', padding: '4px 9px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Star size={12} color={C.secondary} fill={C.secondary} />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#FFFFFF' }}>{lm.rating}</span>
                </div>
                <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)', padding: '24px 14px 10px' }}>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>{lm.name}</p>
                </div>
              </div>
              <div style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ background: C.light, color: C.primary, padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>{lm.category}</span>
                  <p style={{ fontSize: '13px', color: C.muted, display: 'flex', alignItems: 'center', gap: '3px' }}><MapPin size={13} /> {lm.distance}</p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={(e) => { e.stopPropagation(); setDestination(lm.name); setSelectedStation(stations[lm.id % stations.length]); setScreen('route'); }}
                    style={{ flex: 1, background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '9px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>
                    Directions
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); setDemo(`Demo: Saving ${lm.name} to your trip list.`); }}
                    style={{ flex: 1, background: C.bg, color: C.primary, border: `1px solid ${C.primary}`, borderRadius: '8px', padding: '9px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <BottomNav active="landmarks" onChange={setScreen} />
      </div>
    );
  }

  // ── EMERGENCY ──
  if (screen === 'emergency') {
    return (
      <div style={{ background: '#100000', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor="#CC0000" />}
        <div style={{ background: '#CC0000', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={() => setScreen('home')} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}>
            <ArrowLeft size={24} color="#FFFFFF" />
          </button>
          <span style={{ fontSize: '22px', fontWeight: 700, color: '#FFFFFF' }}>⚠️ Emergency</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '22px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
          <div style={{ background: '#1A0000', border: '1px solid #CC0000', borderRadius: '14px', padding: '16px 18px', width: '100%', textAlign: 'center' }}>
            <p style={{ fontSize: '15px', color: '#FFAAAA', marginBottom: '6px' }}>📍 Your location is being shared</p>
            <p style={{ fontSize: '18px', color: '#FFFFFF', fontWeight: 700 }}>Jalan Bukit Bintang, 55100 KL</p>
            <p style={{ fontSize: '14px', color: '#888', marginTop: '4px' }}>Nearby: Bukit Bintang MRT Station</p>
          </div>
          <button onClick={() => setDemo('Calling Malaysia emergency services (999). Please stay calm and remain on the line. Help is on the way.')}
            style={{ background: '#CC0000', color: '#FFFFFF', border: 'none', borderRadius: '18px', padding: '28px 24px', fontSize: '24px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', width: '100%', justifyContent: 'center', boxShadow: '0 0 0 8px rgba(204,0,0,0.25)' }}>
            <Phone size={32} color="#FFFFFF" />
            Call 999
          </button>
          <button onClick={() => setDemo('Notifying your emergency contact. Sending current location — Jalan Bukit Bintang, KL.')}
            style={{ background: '#1A0000', color: '#FFFFFF', border: '2px solid #CC0000', borderRadius: '14px', padding: '18px 22px', fontSize: '19px', fontWeight: 700, cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
            <Phone size={22} color="#FF6666" />
            Notify Family
          </button>
          <button onClick={() => setDemo('Notifying RapidKL station staff. Staff will arrive at your location within 2 minutes.')}
            style={{ background: '#1A0000', color: '#FFFFFF', border: '2px solid #CC0000', borderRadius: '14px', padding: '18px 22px', fontSize: '19px', fontWeight: 700, cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
            <AlertTriangle size={22} color="#FF6666" />
            Notify Station Staff
          </button>
          <button onClick={() => setScreen('home')}
            style={{ background: 'transparent', color: '#666', border: '1px solid #333', borderRadius: '12px', padding: '14px 28px', fontSize: '16px', cursor: 'pointer', marginTop: 'auto' }}>
            Cancel — I'm OK
          </button>
        </div>
      </div>
    );
  }

  // ── HELP ──
  if (screen === 'help') {
    const faqs = [
      { q: 'How do I use public transit in KL?', a: 'Tap "Plan Journey", enter your destination, and follow the step-by-step directions. Tickets can be bought at any station.' },
      { q: 'Where can I buy a ticket?', a: 'Buy at the RapidKL ticket machines at any station entrance. Card and cash are accepted.' },
      { q: 'What is the 3-Day Tourist Pass?', a: 'It gives you unlimited rides on LRT, MRT, Monorail, and BRT for RM 30. Best value for sightseeing.' },
      { q: 'How do I get to KLIA?', a: 'Take the KLIA Ekspres from KL Sentral. Journey takes 28 minutes. Ticket costs RM 55.' },
      { q: 'Is transit safe at night?', a: 'Yes. All major lines operate until midnight. Stations are well-lit and staffed.' },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <Header title="Help & Guide" onBack={() => setScreen('home')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button onClick={() => setDemo('Connecting to a RapidKL support agent. Estimated wait: 3 minutes.')}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '14px', padding: '18px', fontSize: '17px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Phone size={22} color="#FFFFFF" />
            Call Support: 03-7885-2585
          </button>
          <div style={{ background: C.light, border: `1px solid ${C.primary}`, borderRadius: '12px', padding: '14px 16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '20px' }}>🌍</span>
            <div>
              <p style={{ fontSize: '15px', fontWeight: 700, color: C.primary }}>Visitor Information</p>
              <p style={{ fontSize: '13px', color: C.muted, marginTop: '2px' }}>All transit lines accept contactless payment. Maps are available at every station.</p>
            </div>
          </div>
          <p style={{ fontSize: '17px', fontWeight: 700, color: C.text }}>Frequently Asked Questions</p>
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px 16px' }}>
              <p style={{ fontSize: '14px', fontWeight: 700, color: C.text, marginBottom: '6px', lineHeight: 1.4 }}>❓ {faq.q}</p>
              <p style={{ fontSize: '13px', color: C.muted, lineHeight: 1.6 }}>{faq.a}</p>
            </div>
          ))}
          <button onClick={() => setDemo('Starting the TransitMate visitor tutorial. You will be guided through buying a ticket and planning your first journey.')}
            style={{ background: C.card, color: C.text, border: `2px solid ${C.primary}`, borderRadius: '14px', padding: '16px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <BookOpen size={20} color={C.primary} />
            Start Visitor Tutorial
          </button>
        </div>
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <BottomNav active="home" onChange={setScreen} />
      </div>
    );
  }

  // ── SAVED PLACES ──
  if (screen === 'saved') {
    const savedPlaces = [
      { name: 'Petronas Twin Towers', icon: '🏙️', category: 'Landmark', note: 'Must-see attraction' },
      { name: 'KL Sentral', icon: '🚉', category: 'Station', note: 'Main transport hub' },
      { name: 'Batu Caves', icon: '🏔️', category: 'Landmark', note: 'Cultural heritage site' },
      { name: 'Central Market', icon: '🛍️', category: 'Shopping', note: 'Local arts & crafts' },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <Header title="❤️ Saved Places" onBack={() => setScreen('home')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p style={{ fontSize: '14px', color: C.muted, marginBottom: '4px' }}>Tap a place to get directions</p>
          {savedPlaces.map((place) => (
            <button key={place.name}
              onClick={() => { setDestination(place.name); setScreen('route'); }}
              style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '16px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', width: '100%', textAlign: 'left' }}>
              <span style={{ fontSize: '30px' }}>{place.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>{place.name}</p>
                <p style={{ fontSize: '12px', color: C.primary, fontWeight: 600, marginTop: '2px' }}>{place.category}</p>
                <p style={{ fontSize: '12px', color: C.muted, marginTop: '2px' }}>{place.note}</p>
              </div>
              <Heart size={18} color="#E53935" fill="#E53935" />
            </button>
          ))}
          <button onClick={() => setDemo('Demo: Opening "Add Saved Place" search. Search for any station, attraction, or address to save it here.')}
            style={{ background: C.bg, border: `2px dashed ${C.primary}`, borderRadius: '14px', padding: '16px', fontSize: '14px', fontWeight: 700, color: C.primary, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            + Add Saved Place
          </button>
        </div>
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <BottomNav active="saved" onChange={setScreen} />
      </div>
    );
  }

  // ── DESTINATION ──
  if (screen === 'destination') {
    const popular = ['Petronas Twin Towers', 'Batu Caves', 'KL Tower', 'Central Market', 'KLCC Mall', 'Aquaria KLCC', 'Merdeka Square', 'Bukit Bintang'];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title="Where to?" onBack={() => setScreen('home')} />
        <div style={{ padding: '14px 20px', background: C.card, borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
          <div style={{ background: C.bg, border: `2px solid ${C.primary}`, borderRadius: '12px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Search size={18} color={C.primary} />
            <input type="text" placeholder="Search destination..." value={destination} onChange={(e) => setDestination(e.target.value)}
              style={{ background: 'none', border: 'none', outline: 'none', fontSize: '16px', color: C.text, flex: 1 }} autoFocus />
          </div>
          <div style={{ background: C.light, border: `1px solid ${C.primary}20`, borderRadius: '10px', padding: '10px 12px', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={14} color={C.primary} />
            <span style={{ fontSize: '13px', color: C.primary }}>From: Bukit Bintang (Current Location)</span>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
          <p style={{ fontSize: '14px', fontWeight: 600, color: C.muted, marginBottom: '12px' }}>Popular Destinations</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {popular.filter(p => !destination || p.toLowerCase().includes(destination.toLowerCase())).map((place) => (
              <button key={place} onClick={() => { setDestination(place); setSelectedStation(stations[Math.floor(Math.random() * stations.length)]); setScreen('route'); }}
                style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left', width: '100%' }}>
                <div style={{ background: C.light, borderRadius: '8px', padding: '8px', flexShrink: 0 }}><MapPin size={16} color={C.primary} /></div>
                <span style={{ fontSize: '15px', fontWeight: 600, color: C.text }}>{place}</span>
                <ChevronRight size={16} color={C.muted} style={{ marginLeft: 'auto' }} />
              </button>
            ))}
          </div>
          {destination && !popular.some(p => p.toLowerCase().includes(destination.toLowerCase())) && (
            <button onClick={() => { setSelectedStation(stations[0]); setScreen('route'); }}
              style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left', width: '100%', marginTop: '8px' }}>
              <Search size={16} color="#FFFFFF" />
              <span style={{ fontSize: '15px', fontWeight: 600 }}>Search "{destination}"</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── DIRECTIONS ──
  if (screen === 'directions') {
    const dirSteps = [
      { icon: '🚶', instruction: 'Walk to KL Sentral', detail: '300 metres — follow green signs to the entrance', photo: PHOTOS.walkingStreet },
      { icon: '🚆', instruction: 'Board LRT Kelana Jaya', detail: 'Platform 2, towards Gombak. Departs in 3 minutes', photo: PHOTOS.trainBoard },
      { icon: '🔄', instruction: 'Transfer at Masjid Jamek', detail: 'Exit train and follow blue signs to LRT Ampang', photo: PHOTOS.transferSign },
      { icon: '🚆', instruction: `Board LRT Ampang`, detail: `5 stops to ${selectedStation.name}`, photo: PHOTOS.trainRide },
      { icon: '🚪', instruction: `Alight at ${selectedStation.name}`, detail: 'Exit through Gate B — look for the green exit signs', photo: PHOTOS.stationExit },
      { icon: '✅', instruction: 'You Have Arrived!', detail: `Welcome to ${destination || selectedStation.name}`, photo: PHOTOS.arrived },
    ];
    const step = dirSteps[currentStep];
    const isLast = currentStep === dirSteps.length - 1;
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={() => setScreen('route')} style={{ background: 'rgba(255,255,255,0.25)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}>
            <ArrowLeft size={22} color="#FFFFFF" />
          </button>
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', flex: 1 }}>Step-by-Step Directions</span>
          <button onClick={() => setDemo(`Reading step ${currentStep + 1}: ${step.instruction}. ${step.detail}`)}
            style={{ background: 'rgba(255,255,255,0.25)', border: 'none', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}>
            <Volume2 size={20} color="#FFFFFF" />
          </button>
        </div>
        <div style={{ background: C.card, padding: '10px 16px', flexShrink: 0, borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '14px', color: C.muted }}>Step {currentStep + 1} / {dirSteps.length}</span>
            <span style={{ fontSize: '14px', color: C.primary, fontWeight: 700 }}>{Math.round(((currentStep + 1) / dirSteps.length) * 100)}%</span>
          </div>
          <div style={{ background: C.border, borderRadius: '6px', height: '8px', overflow: 'hidden' }}>
            <div style={{ background: C.primary, height: '100%', width: `${((currentStep + 1) / dirSteps.length) * 100}%`, transition: 'width 0.3s' }} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: isLast ? '#E8F5E9' : C.light, border: `2px solid ${isLast ? '#4CAF50' : C.primary}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontSize: '40px', textAlign: 'center', marginBottom: '10px' }}>{step.icon}</div>
            <p style={{ fontSize: '20px', fontWeight: 800, color: C.text, textAlign: 'center' }}>{step.instruction}</p>
            <p style={{ fontSize: '15px', color: C.muted, textAlign: 'center', marginTop: '8px', lineHeight: 1.5 }}>{step.detail}</p>
          </div>
          {step.photo && (
            <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
              <ImageWithFallback src={step.photo} alt={step.instruction} style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }} />
            </div>
          )}
          {!isLast && (
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '12px 14px' }}>
              <p style={{ fontSize: '11px', color: C.muted, marginBottom: '3px', letterSpacing: '0.06em' }}>NEXT:</p>
              <p style={{ fontSize: '15px', color: C.text }}>{dirSteps[currentStep + 1].instruction}</p>
            </div>
          )}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setCurrentStep((s) => s - 1)} disabled={currentStep === 0}
              style={{ flex: 1, background: currentStep === 0 ? '#F5F5F5' : C.card, color: currentStep === 0 ? '#BDBDBD' : C.text, border: `1px solid ${currentStep === 0 ? C.border : C.primary}`, borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: 700, cursor: currentStep === 0 ? 'default' : 'pointer' }}>
              ← Prev
            </button>
            <button onClick={() => isLast ? setScreen('home') : setCurrentStep((s) => s + 1)}
              style={{ flex: 2, background: isLast ? '#2E7D32' : C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '17px', fontWeight: 700, cursor: 'pointer' }}>
              {isLast ? '✅ Done!' : 'Next →'}
            </button>
          </div>
          <button onClick={() => setScreen('home')}
            style={{ background: 'transparent', color: C.muted, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '12px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
            ✕ Cancel Journey
          </button>
        </div>
      </div>
    );
  }

  // ── LOCATE NAV ──
  if (screen === 'locate-nav') {
    return (
      <div style={{ background: '#0B0F1A', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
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
        {/* Direction beacon */}
        <div style={{ position: 'absolute', left: '50%', top: '38%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', background: 'rgba(46,125,50,0.12)', borderRadius: '50%', width: '100px', height: '100px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          <svg width="80" height="80" viewBox="0 0 80 80" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-20deg)' }}>
            <defs>
              <radialGradient id="tbeam" cx="50%" cy="100%" r="100%">
                <stop offset="0%" stopColor="rgba(46,125,50,0.55)" />
                <stop offset="100%" stopColor="rgba(46,125,50,0)" />
              </radialGradient>
            </defs>
            <polygon points="40,80 10,10 70,10" fill="url(#tbeam)" />
          </svg>
          <svg width="52" height="52" viewBox="0 0 52 52" style={{ position: 'relative', zIndex: 2, filter: 'drop-shadow(0 0 12px rgba(46,125,50,0.9))' }}>
            <polygon points="26,4 44,44 26,34 8,44" fill="#2E7D32" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
        {/* Top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(10,15,26,0.94)', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', backdropFilter: 'blur(8px)', zIndex: 10 }}>
          <button onClick={() => setScreen('home')} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '10px', padding: '9px', cursor: 'pointer', flexShrink: 0 }}>
            <ArrowLeft size={22} color="#FFFFFF" />
          </button>
          <div style={{ flex: 1, background: C.primary, borderRadius: '10px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Navigation size={18} color="#FFFFFF" />
            <div>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>Head north on</p>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>Jalan Bukit Bintang</p>
            </div>
          </div>
        </div>
        {/* Compass */}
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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '36px', fontWeight: 900, color: '#FFFFFF', lineHeight: 1 }}>4</p>
              <p style={{ fontSize: '12px', color: '#6B7280' }}>km/h</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '13px', color: '#6B7280' }}>ETA</p>
              <p style={{ fontSize: '22px', fontWeight: 800, color: C.primary }}>3 min</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '13px', color: '#6B7280' }}>Distance</p>
              <p style={{ fontSize: '22px', fontWeight: 800, color: '#FFFFFF' }}>200 m</p>
            </div>
          </div>
          <div style={{ background: '#131B2E', borderRadius: '12px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <MapPin size={18} color={C.primary} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '12px', color: '#6B7280' }}>Heading to</p>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>Bukit Bintang MRT Station</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setDemo('Demo: Voice navigation enabled. "In 50 metres, turn left onto Jalan Imbi."')}
              style={{ flex: 1, background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Volume2 size={18} /> Voice Guide
            </button>
            <button onClick={() => setScreen('home')}
              style={{ flex: 1, background: '#1A1A1A', color: '#FFFFFF', border: '1px solid #2E2E2E', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>
              ✕ Exit Nav
            </button>
          </div>
        </div>
        <FloatingEmergency onPress={() => setScreen('emergency')} />
      </div>
    );
  }

  return null;
}
