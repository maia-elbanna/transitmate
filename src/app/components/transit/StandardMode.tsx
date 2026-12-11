import React, { useState } from "react";
import {
  ArrowLeft, Search, MapPin, Clock, Settings, Bell, ChevronRight,
  Filter, Bookmark, BookmarkCheck, Home, Navigation, Heart,
  User, Wifi, Moon, Globe, Accessibility, ChevronDown,
  AlertCircle, ArrowUpDown, Bus, Train, Download, Phone, Star, Volume2, LocateFixed,
} from "lucide-react";
import { DemoModal } from "./DemoModal";
import { ImageWithFallback } from "../figma/ImageWithFallback";

type StdScreen = 'home' | 'search' | 'route-details' | 'save-favourite' | 'settings' | 'ticket' | 'locate-nav' | 'directions' | 'emergency' | 'help';

const C = {
  bg: '#FFFFFF', text: '#000000', primary: '#1565C0', secondary: '#9E9E9E',
  error: '#F44336', card: '#FFFFFF', cardBg: '#F5F7FA', border: '#E8ECF0',
  muted: '#6B7280', light: '#E3F2FD', divider: '#F0F0F0',
};

const PHOTOS = {
  ticketMachine: 'https://images.unsplash.com/photo-1698273333251-a344ba641223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  subwaySign:    'https://images.unsplash.com/photo-1508619209906-bfca41e2286e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  stationEntry:  'https://images.unsplash.com/photo-1707903408042-f7dd01118388?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  petronas:      'https://images.unsplash.com/photo-1508062878650-88b52897f298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  klNight:       'https://images.unsplash.com/photo-1597148543182-830ef7bbb904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  klStreet:      'https://images.unsplash.com/photo-1574218705727-e4196d72bfb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  klBuildings:   'https://images.unsplash.com/photo-1552912470-ee2e96439539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  aquarium:      'https://images.unsplash.com/photo-1769234428281-c108a6053cd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  ticketScreen:  'https://images.unsplash.com/photo-1613652056837-fda5bddd1503?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  payment:       'https://images.unsplash.com/photo-1556742031-c6961e8560b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  platform:      'https://images.unsplash.com/photo-1529179307417-ca83d48bd790?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  // step-by-step direction photos
  walkingStreet: 'https://images.unsplash.com/photo-1652793822328-47340b1b4407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  trainBoard:    'https://images.unsplash.com/photo-1519313825-713a373f2bce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  transferSign:  'https://images.unsplash.com/photo-1570461898761-12b24c596867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  trainRide:     'https://images.unsplash.com/photo-1522850403397-b0c8f2f75451?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  stationExit:   'https://images.unsplash.com/photo-1706476746683-1222454323f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  arrived:       'https://images.unsplash.com/photo-1508353326029-2758a3deef25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
};

interface Props { onBack: () => void; }

function Header({ title, onBack, action }: { title: string; onBack: () => void; action?: React.ReactNode }) {
  return (
    <div style={{ background: C.bg, borderBottom: `1px solid ${C.border}`, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
      <button onClick={onBack} style={{ background: C.cardBg, border: 'none', borderRadius: '10px', padding: '8px', cursor: 'pointer', display: 'flex' }}>
        <ArrowLeft size={22} color={C.text} />
      </button>
      <span style={{ fontSize: '20px', fontWeight: 700, color: C.text, flex: 1 }}>{title}</span>
      {action}
    </div>
  );
}

function BottomNav({ active, onChange }: { active: StdScreen; onChange: (s: StdScreen) => void }) {
  const tabs: { screen: StdScreen; icon: React.ReactNode; label: string }[] = [
    { screen: 'home',           icon: <Home size={20} />,     label: 'Home' },
    { screen: 'search',         icon: <Search size={20} />,   label: 'Search' },
    { screen: 'save-favourite', icon: <Heart size={20} />,    label: 'Saved' },
    { screen: 'settings',       icon: <Settings size={20} />, label: 'Settings' },
  ];
  return (
    <div style={{ background: C.bg, borderTop: `1px solid ${C.border}`, display: 'flex', flexShrink: 0 }}>
      {tabs.map((tab) => (
        <button key={tab.screen} onClick={() => onChange(tab.screen)}
          style={{ flex: 1, background: 'none', border: 'none', padding: '10px 4px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', color: active === tab.screen ? C.primary : C.secondary }}>
          {tab.icon}
          <span style={{ fontSize: '11px', fontWeight: active === tab.screen ? 700 : 400 }}>{tab.label}</span>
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

export function StandardMode({ onBack }: Props) {
  const [screen, setScreen] = useState<StdScreen>('home');
  const [demo, setDemo] = useState<string | null>(null);
  const [favName, setFavName] = useState('');
  const [saved, setSaved] = useState(false);
  const [searchFrom, setSearchFrom] = useState('Current Location');
  const [searchTo, setSearchTo] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const recentTrips = [
    { from: 'Bangsar', to: 'KLCC', time: '08:15', date: 'Today', duration: '28 min', line: 'LRT KJ' },
    { from: 'KLCC', to: 'Bukit Bintang', time: '18:30', date: 'Yesterday', duration: '12 min', line: 'Monorail' },
    { from: 'Bangsar', to: 'Subang Jaya', time: '07:00', date: 'Mon 12 May', duration: '45 min', line: 'KTM' },
  ];

  const savedRoutes = [
    { name: 'Daily Commute', from: 'Bangsar', to: 'KLCC', duration: '28 min', frequency: 'Every day' },
    { name: 'Weekend', from: 'Bangsar', to: 'Brickfields', duration: '15 min', frequency: 'Weekends' },
    { name: 'Gym Route', from: 'Office', to: 'Bukit Bintang', duration: '20 min', frequency: '3x a week' },
  ];

  const searchResults = [
    { id: 1, departure: '14:32', arrival: '15:00', duration: '28 min', changes: 0, legs: [{ type: 'LRT KJ', color: '#C62828' }], crowding: 'Low' },
    { id: 2, departure: '14:45', arrival: '15:10', duration: '25 min', changes: 1, legs: [{ type: 'KTM', color: '#1565C0' }, { type: 'MRT Kajang', color: '#2E7D32' }], crowding: 'Moderate' },
    { id: 3, departure: '14:52', arrival: '15:22', duration: '30 min', changes: 0, legs: [{ type: 'Monorail', color: '#6A1B9A' }], crowding: 'Low' },
  ];

  const routeStops = [
    { time: '14:32', name: 'KL Sentral', line: 'LRT KJ', action: 'Board', isTransfer: false },
    { time: '14:36', name: 'Bangsar', line: 'LRT KJ', action: 'Passing', isTransfer: false },
    { time: '14:40', name: 'Abdullah Hukum', line: 'LRT KJ', action: 'Passing', isTransfer: false },
    { time: '14:44', name: 'Kerinchi', line: 'LRT KJ', action: 'Passing', isTransfer: false },
    { time: '14:48', name: 'Universiti — Transfer', line: 'MRT Kajang', action: 'Transfer', isTransfer: true },
    { time: '14:52', name: 'Taman Paramount', line: 'MRT Kajang', action: 'Passing', isTransfer: false },
    { time: '14:56', name: 'Asia Jaya', line: 'MRT Kajang', action: 'Passing', isTransfer: false },
    { time: '15:00', name: 'KLCC', line: null, action: 'Arrive', isTransfer: false },
  ];

  const attractions = [
    { name: 'Petronas Twin Towers', desc: 'Iconic twin towers at 452m. Suria KLCC shopping centre at the base.', distance: '800m from KLCC MRT', photo: PHOTOS.petronas, rating: 4.9 },
    { name: 'Batu Caves', desc: 'Hindu temple complex with 272 steps. One of the most popular attractions in Malaysia.', distance: '13km — Take KTM to Batu Caves', photo: PHOTOS.klStreet, rating: 4.7 },
    { name: 'KL Tower (Menara KL)', desc: '421m telecommunications tower with the best panoramic view of KL.', distance: '1.2km from Bukit Nanas Monorail', photo: PHOTOS.klNight, rating: 4.6 },
    { name: 'Aquaria KLCC', desc: 'Underwater tunnel with 5,000 sea creatures. Great for families.', distance: '300m from KLCC MRT', photo: PHOTOS.aquarium, rating: 4.5 },
    { name: 'Central Market (Pasar Seni)', desc: 'Local arts, crafts, and food. Historic Art Deco heritage building.', distance: '200m from Pasar Seni LRT', photo: PHOTOS.klBuildings, rating: 4.3 },
  ];

  const ticketTypes = [
    { name: 'Single Journey', price: 'RM 2.10', duration: 'Valid for 90 minutes', badge: null },
    { name: 'MyRapid Day Pass', price: 'RM 10.00', duration: 'Unlimited for 24 hours', badge: 'Popular' },
    { name: '3-Day Tourist Pass', price: 'RM 30.00', duration: '3 days unlimited', badge: 'Best Value' },
    { name: 'MyRapid Weekly Pass', price: 'RM 50.00', duration: '7 days unlimited', badge: null },
  ];

  const ticketSteps = [
    { num: 1, icon: '🖥️', title: 'Find a ticket machine', desc: 'Look for the yellow machines on the platform or at the station entrance.', photo: PHOTOS.ticketMachine },
    { num: 2, icon: '🌐', title: 'Select your language', desc: 'Malay, English, Hindi, or Arabic available.', photo: null },
    { num: 3, icon: '🎟️', title: 'Choose ticket type', desc: 'Select based on your travel duration.', photo: PHOTOS.ticketScreen },
    { num: 4, icon: '💳', title: 'Pay & collect your ticket', desc: 'Card or cash accepted. Keep your ticket for the entire journey.', photo: PHOTOS.payment },
  ];

  // ── HOME ──
  if (screen === 'home') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />

        <div style={{ background: C.primary, padding: '14px 20px', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.18)', border: 'none', borderRadius: '7px', padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ArrowLeft size={14} color="#FFFFFF" />
                  <span style={{ fontSize: '11px', color: '#FFFFFF', fontWeight: 600 }}>Modes</span>
                </button>
              </div>
              <p style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', marginTop: '6px' }}>TransitMate</p>
            </div>
            <button onClick={() => setDemo('Demo: Opening notification centre. You have 2 unread service alerts.')}
              style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <Bell size={20} color="#FFFFFF" />
              <div style={{ position: 'absolute', top: '7px', right: '7px', width: '9px', height: '9px', background: C.error, borderRadius: '50%', border: '2px solid #1565C0' }} />
            </button>
          </div>
          <div onClick={() => setScreen('search')} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '12px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <Search size={17} color="rgba(255,255,255,0.8)" />
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>Where to next?</span>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {/* Alert */}
          <div style={{ margin: '12px 16px 0', background: '#FFF3E0', border: '1px solid #FFB74D', borderRadius: '10px', padding: '10px 12px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <AlertCircle size={16} color="#E65100" style={{ flexShrink: 0, marginTop: '1px' }} />
            <div>
              <p style={{ fontSize: '12px', fontWeight: 700, color: '#BF360C' }}>Service Alert</p>
              <p style={{ fontSize: '11px', color: '#5D4037', marginTop: '2px', lineHeight: 1.4 }}>LRT Kelana Jaya: 5-min delay between KL Sentral–Masjid Jamek. Normal service at 15:30.</p>
            </div>
          </div>

          {/* Quick actions */}
          <div style={{ padding: '14px 16px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {[
                { icon: '🗺️', label: 'Plan Journey', action: () => setScreen('search') },
                { icon: '🎟️', label: 'Buy Ticket', action: () => setScreen('ticket') },
                { icon: '📍', label: 'Locate Me', action: () => setScreen('locate-nav') },
                { icon: '❓', label: 'Help', action: () => setScreen('help') },
              ].map((item) => (
                <button key={item.label} onClick={item.action}
                  style={{ background: C.light, border: `1px solid #BBDEFB`, borderRadius: '12px', padding: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left' }}>
                  <span style={{ fontSize: '22px' }}>{item.icon}</span>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: C.primary, lineHeight: 1.3 }}>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Saved routes */}
          <div style={{ padding: '14px 16px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>Saved Routes</p>
              <button onClick={() => setScreen('save-favourite')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.primary, fontSize: '12px', fontWeight: 600 }}>Manage</button>
            </div>
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
              {savedRoutes.map((r) => (
                <button key={r.name} onClick={() => setScreen('route-details')}
                  style={{ background: C.light, border: `1px solid #BBDEFB`, borderRadius: '12px', padding: '12px', cursor: 'pointer', textAlign: 'left', flexShrink: 0, width: '130px' }}>
                  <p style={{ fontSize: '12px', fontWeight: 700, color: C.primary, marginBottom: '4px' }}>{r.name}</p>
                  <p style={{ fontSize: '11px', color: C.muted, marginBottom: '2px' }}>{r.from} → {r.to}</p>
                  <p style={{ fontSize: '11px', color: C.secondary }}>{r.duration}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Recent trips */}
          <div style={{ padding: '14px 16px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>Recent Trips</p>
              <button onClick={() => setDemo('Demo: Opening full trip history. Showing all trips from the past 30 days.')}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.primary, fontSize: '12px', fontWeight: 600 }}>View All</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentTrips.map((trip, idx) => (
                <button key={idx} onClick={() => setScreen('route-details')}
                  style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '12px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', width: '100%', textAlign: 'left', gap: '10px' }}>
                  <div style={{ background: C.light, borderRadius: '10px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Navigation size={18} color={C.primary} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: C.text, marginBottom: '2px' }}>{trip.from} → {trip.to}</p>
                    <p style={{ fontSize: '11px', color: C.muted }}>{trip.date}, {trip.time} · {trip.duration} · {trip.line}</p>
                  </div>
                  <ChevronRight size={14} color={C.secondary} />
                </button>
              ))}
            </div>
          </div>

          {/* Attractions */}
          <div style={{ padding: '16px 16px 16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: C.text, marginBottom: '12px' }}>🇲🇾 Popular KL Attractions</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {attractions.map((attr, idx) => (
                <button key={idx} onClick={() => { setSearchTo(attr.name); setScreen('route-details'); }}
                  style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', overflow: 'hidden', display: 'flex', cursor: 'pointer', textAlign: 'left', width: '100%' }}>
                  <ImageWithFallback src={attr.photo} alt={attr.name} style={{ width: '80px', height: '80px', objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ padding: '10px 12px', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <p style={{ fontSize: '13px', fontWeight: 700, color: C.text, flex: 1, paddingRight: '6px', lineHeight: 1.3 }}>{attr.name}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '3px', flexShrink: 0 }}>
                        <Star size={11} color="#FFC107" fill="#FFC107" />
                        <span style={{ fontSize: '11px', fontWeight: 600, color: C.text }}>{attr.rating}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: '11px', color: C.muted, lineHeight: 1.4, marginBottom: '4px' }}>{attr.desc}</p>
                    <p style={{ fontSize: '11px', color: C.primary, fontWeight: 600 }}>🚇 {attr.distance} — tap for route</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <BottomNav active="home" onChange={setScreen} />
      </div>
    );
  }

  // ── SEARCH ──
  if (screen === 'search') {
    const popular = ['KLCC', 'KL Sentral', 'Bukit Bintang', 'Bangsar', 'Petaling Jaya', 'Subang Jaya', 'Batu Caves', 'Chow Kit'];
    const doSearch = (dest: string) => { setSearchTo(dest); setHasSearched(true); };

    if (!hasSearched) {
      return (
        <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
          <FloatingEmergency onPress={() => setScreen('emergency')} />
          <Header title="Plan Journey" onBack={() => setScreen('home')} />

          <div style={{ background: C.cardBg, padding: '14px 16px', borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
            <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: '12px', overflow: 'hidden', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '11px 12px', borderBottom: `1px solid ${C.divider}` }}>
                <div style={{ width: '9px', height: '9px', borderRadius: '50%', border: `2px solid ${C.primary}`, flexShrink: 0 }} />
                <input value={searchFrom} onChange={(e) => setSearchFrom(e.target.value)} placeholder="From"
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: C.text, marginLeft: '10px', background: 'transparent' }} />
                <button onClick={() => { const tmp = searchFrom; setSearchFrom(searchTo || ''); setSearchTo(tmp); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
                  <ArrowUpDown size={15} color={C.primary} />
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '11px 12px' }}>
                <MapPin size={13} color={C.primary} style={{ flexShrink: 0 }} />
                <input value={searchTo} onChange={(e) => setSearchTo(e.target.value)} placeholder="Where to?" autoFocus
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: C.text, marginLeft: '9px', background: 'transparent' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ flex: 1, background: C.bg, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '9px 12px', display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Clock size={14} color={C.muted} />
                <span style={{ fontSize: '13px', color: C.text }}>Depart now</span>
                <ChevronDown size={13} color={C.secondary} style={{ marginLeft: 'auto' }} />
              </div>
              <button onClick={() => searchTo && doSearch(searchTo)}
                style={{ background: searchTo ? C.primary : C.secondary, color: '#FFFFFF', border: 'none', borderRadius: '10px', padding: '9px 18px', fontSize: '13px', fontWeight: 700, cursor: searchTo ? 'pointer' : 'default' }}>
                Search
              </button>
            </div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px' }}>
            {recentTrips.length > 0 && (
              <div style={{ marginBottom: '18px' }}>
                <p style={{ fontSize: '13px', fontWeight: 600, color: C.muted, marginBottom: '10px' }}>Recent</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {recentTrips.map((trip, idx) => (
                    <button key={idx} onClick={() => doSearch(trip.to)}
                      style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '11px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left', width: '100%' }}>
                      <Clock size={15} color={C.muted} style={{ flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '13px', fontWeight: 600, color: C.text }}>{trip.from} → {trip.to}</p>
                        <p style={{ fontSize: '11px', color: C.muted, marginTop: '2px' }}>{trip.date} · {trip.duration}</p>
                      </div>
                      <ChevronRight size={14} color={C.secondary} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <p style={{ fontSize: '13px', fontWeight: 600, color: C.muted, marginBottom: '10px' }}>Popular Destinations</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {popular.filter(p => !searchTo || p.toLowerCase().includes(searchTo.toLowerCase())).map((place) => (
                <button key={place} onClick={() => doSearch(place)}
                  style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '11px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left', width: '100%' }}>
                  <MapPin size={15} color={C.primary} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '14px', fontWeight: 500, color: C.text, flex: 1 }}>{place}</span>
                  <ChevronRight size={14} color={C.secondary} />
                </button>
              ))}
            </div>
          </div>
          <BottomNav active="search" onChange={setScreen} />
        </div>
      );
    }

    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title="Routes" onBack={() => setHasSearched(false)}
          action={
            <button onClick={() => setDemo('Demo: Opening advanced filters. Filter by transport type, transfers, and departure time.')}
              style={{ background: C.cardBg, border: 'none', borderRadius: '10px', padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Filter size={15} color={C.primary} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: C.primary }}>Filter</span>
            </button>
          } />

        <div style={{ background: C.light, padding: '10px 16px', borderBottom: `1px solid #BBDEFB`, flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: `2px solid ${C.primary}`, flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: C.text, fontWeight: 500 }}>{searchFrom}</span>
            </div>
            <span style={{ color: C.secondary }}>›</span>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={12} color={C.primary} style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: C.text, fontWeight: 600 }}>{searchTo}</span>
            </div>
            <button onClick={() => setHasSearched(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.primary, fontSize: '12px', fontWeight: 600, flexShrink: 0 }}>Edit</button>
          </div>
        </div>

        <div style={{ padding: '10px 16px', borderBottom: `1px solid ${C.border}`, display: 'flex', gap: '7px', flexShrink: 0 }}>
          {[{ label: 'All', icon: null }, { label: 'LRT/MRT', icon: <Train size={12} /> }, { label: 'Bus', icon: <Bus size={12} /> }].map((t, idx) => (
            <button key={t.label} onClick={() => idx > 0 && setDemo(`Demo: Filtering routes for ${t.label} only.`)}
              style={{ background: idx === 0 ? C.primary : C.cardBg, color: idx === 0 ? '#FFFFFF' : C.muted, border: `1px solid ${idx === 0 ? C.primary : C.border}`, borderRadius: '20px', padding: '5px 12px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{ fontSize: '12px', color: C.muted, marginBottom: '2px' }}>{searchResults.length} routes found · Sorted by fastest</p>
          {searchResults.map((result) => (
            <button key={result.id} onClick={() => setScreen('route-details')}
              style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px', cursor: 'pointer', textAlign: 'left', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: C.text }}>{result.departure} → {result.arrival}</p>
                  <p style={{ fontSize: '12px', color: C.muted, marginTop: '2px' }}>{result.changes === 0 ? 'Direct' : `${result.changes} transfer${result.changes > 1 ? 's' : ''}`}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '17px', fontWeight: 700, color: C.primary }}>{result.duration}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end', marginTop: '2px' }}>
                    <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: result.crowding === 'Low' ? '#2E7D32' : '#F57F17' }} />
                    <span style={{ fontSize: '11px', color: C.muted }}>{result.crowding}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                {result.legs.map((leg, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ background: leg.color, color: '#FFFFFF', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>{leg.type}</span>
                    {idx < result.legs.length - 1 && <span style={{ color: C.secondary, fontSize: '13px' }}>›</span>}
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>
        <BottomNav active="search" onChange={setScreen} />
      </div>
    );
  }

  // ── ROUTE DETAILS ──
  if (screen === 'route-details') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title="Route Details" onBack={() => setScreen('search')}
          action={
            <button onClick={() => setScreen('save-favourite')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', color: C.primary }}>
              <Bookmark size={20} />
            </button>
          } />

        <div style={{ background: C.light, padding: '12px 16px', borderBottom: `1px solid #BBDEFB`, flexShrink: 0 }}>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '10px' }}>
            {[{ label: 'Departs', value: '14:32' }, { label: 'Arrives', value: '15:00' }, { label: 'Duration', value: '28 min' }, { label: 'Transfer', value: '1' }].map((item) => (
              <div key={item.label} style={{ flex: 1, textAlign: 'center' }}>
                <p style={{ fontSize: '17px', fontWeight: 700, color: C.primary }}>{item.value}</p>
                <p style={{ fontSize: '10px', color: C.muted }}>{item.label}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '5px' }}>
            <span style={{ background: '#C62828', color: '#FFFFFF', padding: '3px 9px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>LRT KJ</span>
            <span style={{ color: C.secondary, fontSize: '13px' }}>›</span>
            <span style={{ background: '#2E7D32', color: '#FFFFFF', padding: '3px 9px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>MRT Kajang</span>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px' }}>
          <div style={{ background: '#E8F5E9', border: '1px solid #81C784', borderRadius: '10px', padding: '9px 12px', marginBottom: '14px', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Wifi size={15} color="#2E7D32" />
            <p style={{ fontSize: '12px', color: '#1B5E20', fontWeight: 600 }}>Live: On time — LRT KJ departs KL Sentral in 4 min</p>
          </div>

          {routeStops.map((stop, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22px', flexShrink: 0 }}>
                <div style={{ width: '13px', height: '13px', borderRadius: '50%', flexShrink: 0, marginTop: '11px', background: stop.action === 'Board' ? C.primary : stop.action === 'Arrive' ? '#2E7D32' : stop.isTransfer ? '#F57F17' : C.border, zIndex: 1 }} />
                {idx < routeStops.length - 1 && <div style={{ flex: 1, width: '2px', background: '#BBDEFB', minHeight: '30px' }} />}
              </div>
              <div style={{ flex: 1, paddingBottom: '2px' }}>
                <div style={{ background: stop.isTransfer ? '#FFF8E1' : stop.action === 'Board' || stop.action === 'Arrive' ? C.light : 'transparent', borderRadius: '8px', padding: stop.action === 'Passing' ? '6px 8px' : '10px 12px', marginBottom: '2px', border: stop.isTransfer ? '1px solid #FFE082' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <p style={{ fontSize: stop.action === 'Passing' ? '12px' : '14px', fontWeight: stop.action === 'Passing' ? 400 : 700, color: C.text }}>{stop.name}</p>
                    <p style={{ fontSize: '12px', color: C.muted }}>{stop.time}</p>
                  </div>
                  {stop.isTransfer && (
                    <>
                      <p style={{ fontSize: '11px', color: '#E65100', marginTop: '3px', fontWeight: 600 }}>🔄 Transfer here — follow signs to MRT Platform</p>
                      <ImageWithFallback src={PHOTOS.subwaySign} alt="Transfer sign" style={{ width: '100%', height: '60px', objectFit: 'cover', borderRadius: '6px', marginTop: '8px', display: 'block' }} />
                    </>
                  )}
                  {stop.action === 'Board' && <p style={{ fontSize: '11px', color: C.primary, marginTop: '3px', fontWeight: 600 }}>📍 Board LRT Kelana Jaya here</p>}
                </div>
              </div>
            </div>
          ))}

          {/* Platform photo */}
          <div style={{ marginTop: '12px', borderRadius: '10px', overflow: 'hidden' }}>
            <ImageWithFallback src={PHOTOS.platform} alt="KLCC station" style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }} />
            <div style={{ background: C.primary, padding: '5px 10px' }}>
              <p style={{ fontSize: '11px', color: '#FFFFFF' }}>🚉 KLCC Station — exit on the lower level</p>
            </div>
          </div>
        </div>

        <div style={{ padding: '12px 16px', borderTop: `1px solid ${C.border}`, display: 'flex', gap: '10px', flexShrink: 0 }}>
          <button onClick={() => setScreen('save-favourite')}
            style={{ flex: 1, background: C.cardBg, color: C.primary, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px' }}>
            <Bookmark size={16} />
            Save
          </button>
          <button onClick={() => { setCurrentStep(0); setScreen('directions'); }}
            style={{ flex: 2, background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>
            Start Journey
          </button>
        </div>
      </div>
    );
  }

  // ── TICKET GUIDE ──
  if (screen === 'ticket') {
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <Header title="Ticket Guide" onBack={() => setScreen('home')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Hero photo */}
          <div style={{ borderRadius: '14px', overflow: 'hidden' }}>
            <ImageWithFallback src={PHOTOS.ticketMachine} alt="Ticket machine" style={{ width: '100%', height: '120px', objectFit: 'cover', display: 'block' }} />
            <div style={{ background: C.primary, padding: '7px 12px' }}>
              <p style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 600 }}>🎟️ RapidKL ticket machines — available at all stations</p>
            </div>
          </div>

          <div>
            <p style={{ fontSize: '16px', fontWeight: 700, color: C.text, marginBottom: '10px' }}>Ticket Types & Prices</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {ticketTypes.map((t, idx) => (
                <button key={idx} onClick={() => setSelectedTicket(idx)}
                  style={{ background: selectedTicket === idx ? C.primary : C.card, border: `2px solid ${selectedTicket === idx ? C.primary : C.border}`, borderRadius: '12px', padding: '12px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '2px' }}>
                      <p style={{ fontSize: '14px', fontWeight: 700, color: selectedTicket === idx ? '#FFFFFF' : C.text }}>{t.name}</p>
                      {t.badge && <span style={{ background: selectedTicket === idx ? '#FFFFFF' : (t.badge === 'Best Value' ? C.primary : '#FFC107'), color: selectedTicket === idx ? C.primary : (t.badge === 'Best Value' ? '#FFFFFF' : '#212121'), padding: '2px 7px', borderRadius: '20px', fontSize: '10px', fontWeight: 700 }}>{t.badge}</span>}
                    </div>
                    <p style={{ fontSize: '11px', color: selectedTicket === idx ? 'rgba(255,255,255,0.8)' : C.muted }}>{t.duration}</p>
                  </div>
                  <span style={{ fontSize: '17px', fontWeight: 700, color: selectedTicket === idx ? '#FFFFFF' : C.primary }}>{t.price}</span>
                </button>
              ))}
              {selectedTicket !== null && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '4px' }}>
                  <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>Pay With:</p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['💳 Card / TnG', '💵 Cash', '📱 QR Pay'].map((method) => (
                      <button key={method} onClick={() => setDemo(`Demo: Processing payment via ${method.replace(/^[^\s]+\s/, '')}. Your ticket has been issued! Show the QR code at the gate.`)}
                        style={{ flex: 1, background: C.cardBg, color: C.text, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '12px 4px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', textAlign: 'center' }}>
                        {method}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setDemo('Demo: Processing payment. Your ticket has been issued! Show the QR code at the gate. Ticket valid for 90 minutes.')}
                    style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '16px', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>
                    ✅ Confirm & Pay
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <p style={{ fontSize: '16px', fontWeight: 700, color: C.text, marginBottom: '10px' }}>How to Buy a Ticket</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {ticketSteps.map((step) => (
                <div key={step.num} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', overflow: 'hidden' }}>
                  {step.photo && <ImageWithFallback src={step.photo} alt={step.title} style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }} />}
                  <div style={{ padding: '12px 14px', display: 'flex', gap: '12px' }}>
                    <div style={{ background: C.light, borderRadius: '50%', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '16px' }}>{step.icon}</div>
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: 700, color: C.text, marginBottom: '3px' }}>{step.num}. {step.title}</p>
                      <p style={{ fontSize: '12px', color: C.muted, lineHeight: 1.5 }}>{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => setDemo('Demo: Redirecting to myrapid.com.my — RapidKL Online Ticket Purchase. Please complete your payment on the website.')}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '16px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            🎟️ Buy Ticket Online
          </button>
        </div>
        <BottomNav active="home" onChange={setScreen} />
      </div>
    );
  }

  // ── SAVE TO FAVOURITES ──
  if (screen === 'save-favourite') {
    if (saved) {
      return (
        <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column' }}>
          {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
          <Header title="Saved Routes" onBack={() => { setSaved(false); setScreen('home'); }} />
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
            {/* Offline notice */}
            <div style={{ background: '#E3F2FD', border: '1px solid #90CAF9', borderRadius: '12px', padding: '12px 14px', marginBottom: '14px', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Download size={18} color={C.primary} />
              <div>
                <p style={{ fontSize: '13px', fontWeight: 700, color: C.primary }}>✅ Saved routes available offline</p>
                <p style={{ fontSize: '12px', color: C.muted, marginTop: '2px' }}>Access your routes even without an internet connection</p>
              </div>
            </div>

            <div style={{ background: '#E8F5E9', border: '1px solid #81C784', borderRadius: '12px', padding: '14px', marginBottom: '14px', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <BookmarkCheck size={24} color="#2E7D32" />
              <div>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#1B5E20' }}>"{ favName || 'My Route'}" saved!</p>
                <p style={{ fontSize: '12px', color: '#388E3C' }}>Find it in your saved routes</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[...savedRoutes, { name: favName || 'My Route', from: 'KL Sentral', to: 'KLCC', duration: '28 min', frequency: 'Saved today' }].map((r, idx) => (
                <div key={idx} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ background: C.light, borderRadius: '10px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Heart size={18} color={C.primary} fill={C.primary} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 700, color: C.text }}>{r.name}</p>
                    <p style={{ fontSize: '12px', color: C.muted }}>{r.from} → {r.to} · {r.duration}</p>
                    <p style={{ fontSize: '11px', color: C.secondary }}>{r.frequency}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <BottomNav active="save-favourite" onChange={setScreen} />
        </div>
      );
    }
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <Header title="Save to Favourites" onBack={() => setScreen('route-details')} />

        {/* Offline notice */}
        <div style={{ background: '#E3F2FD', border: '0', borderBottom: `1px solid #BBDEFB`, padding: '10px 16px', display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
          <Download size={16} color={C.primary} />
          <p style={{ fontSize: '12px', color: C.primary, fontWeight: 600 }}>✅ Saved routes available offline</p>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: C.light, borderRadius: '12px', padding: '14px 16px' }}>
            <p style={{ fontSize: '12px', color: C.muted, marginBottom: '4px' }}>Route to save</p>
            <p style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>KL Sentral → KLCC</p>
            <p style={{ fontSize: '12px', color: C.primary, marginTop: '3px' }}>LRT KJ → MRT Kajang · 28 min · 1 transfer</p>
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 600, color: C.text, display: 'block', marginBottom: '7px' }}>Route name</label>
            <input value={favName} onChange={(e) => setFavName(e.target.value)} placeholder="e.g. Daily Commute, Weekend Trip"
              style={{ width: '100%', background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '12px', fontSize: '14px', color: C.text, outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 600, color: C.text, display: 'block', marginBottom: '8px' }}>Quick tags</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {['Work', 'Home', 'School', 'Gym', 'Shopping', 'Weekend'].map((tag) => (
                <button key={tag} onClick={() => setFavName(tag)}
                  style={{ background: favName === tag ? C.primary : C.cardBg, color: favName === tag ? '#FFFFFF' : C.muted, border: `1px solid ${favName === tag ? C.primary : C.border}`, borderRadius: '20px', padding: '7px 14px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ padding: '12px 16px', borderTop: `1px solid ${C.border}`, flexShrink: 0 }}>
          <button onClick={() => setSaved(true)}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <BookmarkCheck size={18} />
            Save Route
          </button>
        </div>
      </div>
    );
  }

  // ── SETTINGS ──
  if (screen === 'settings') {
    const sections = [
      {
        title: 'Account', items: [
          { icon: <User size={17} color={C.primary} />, label: 'Profile', value: 'TransitMate', action: () => setDemo('Demo: Opening profile editor. Change your name, email, and profile picture.') },
          { icon: <Bell size={17} color={C.primary} />, label: 'Notifications', value: 'On', action: () => setDemo('Demo: Opening notification settings. Control alerts for delays, departures, and journey reminders.') },
        ],
      },
      {
        title: 'Display', items: [
          { icon: <Moon size={17} color={C.primary} />, label: 'Dark Mode', value: 'Off', action: () => setDemo('Demo: Enabling dark mode. The app interface will switch to a dark colour scheme.') },
          { icon: <Globe size={17} color={C.primary} />, label: 'Language', value: 'English', action: () => setDemo('Demo: Opening language selector: English, Bahasa Melayu, हिन्दी (Hindi), العربية (Arabic).') },
        ],
      },
      {
        title: 'Accessibility', items: [
          { icon: <Accessibility size={17} color={C.primary} />, label: 'Simplified Mode', value: null, action: () => onBack() },
          { icon: <Navigation size={17} color={C.primary} />, label: 'Large Text', value: 'Off', action: () => setDemo('Demo: Enabling large text mode. All text will increase to a minimum of 18px for better readability.') },
        ],
      },
      {
        title: 'App', items: [
          { icon: <Wifi size={17} color={C.primary} />, label: 'Offline Maps', value: 'Download', action: () => setDemo('Demo: Downloading offline map data (45MB). Maps will work without an internet connection.') },
          { icon: <Settings size={17} color={C.primary} />, label: 'App Version', value: '2.4.1', action: () => setDemo('Demo: Version 2.4.1. Updated: 15 May 2026. You are on the latest version.') },
        ],
      },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <Header title="Settings" onBack={() => setScreen('home')} />
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ background: C.primary, padding: '18px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={26} color="#FFFFFF" />
            </div>
            <div>
              <p style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF' }}>TransitMate</p>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>ahmad.razif@email.com · Premium</p>
            </div>
          </div>
          {sections.map((section) => (
            <div key={section.title} style={{ marginTop: '14px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, color: C.muted, padding: '0 16px 6px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{section.title}</p>
              <div style={{ background: C.card, borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
                {section.items.map((item, idx) => (
                  <button key={idx} onClick={item.action}
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 16px', width: '100%', background: 'none', border: 'none', cursor: 'pointer', borderBottom: idx < section.items.length - 1 ? `1px solid ${C.divider}` : 'none', textAlign: 'left' }}>
                    <div style={{ background: C.light, borderRadius: '8px', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</div>
                    <span style={{ flex: 1, fontSize: '14px', fontWeight: 500, color: C.text }}>{item.label}</span>
                    {item.value && <span style={{ fontSize: '12px', color: C.secondary }}>{item.value}</span>}
                    <ChevronRight size={15} color={C.secondary} />
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div style={{ padding: '18px 16px 24px' }}>
            <button onClick={() => setDemo('Demo: Logging out of your account. You will be redirected to the login screen.')}
              style={{ background: '#FFF3F3', color: C.error, border: `1px solid #FFCDD2`, borderRadius: '12px', padding: '13px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', width: '100%' }}>
              Log Out
            </button>
          </div>
        </div>
        <BottomNav active="settings" onChange={setScreen} />
      </div>
    );
  }

  // ── EMERGENCY ──
  if (screen === 'emergency') {
    return (
      <div style={{ background: '#100000', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor="#CC0000" />}
        <div style={{ background: '#CC0000', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={() => setScreen('home')} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '9px', cursor: 'pointer' }}>
            <ArrowLeft size={22} color="#FFFFFF" />
          </button>
          <span style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF' }}>⚠️ Emergency</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: '#1A0000', border: '1px solid #CC0000', borderRadius: '14px', padding: '16px 18px', width: '100%', textAlign: 'center' }}>
            <p style={{ fontSize: '14px', color: '#FFAAAA', marginBottom: '6px' }}>📍 Your location is being shared</p>
            <p style={{ fontSize: '17px', color: '#FFFFFF', fontWeight: 700 }}>Jalan Ampang, 50450 Kuala Lumpur</p>
            <p style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>Nearby: Dang Wangi LRT Station</p>
          </div>
          <button onClick={() => setDemo('Calling Malaysia emergency services (999). Please stay calm and remain on the line. Help is on the way to Jalan Ampang, KL.')}
            style={{ background: '#CC0000', color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '26px 24px', fontSize: '22px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', width: '100%', justifyContent: 'center', boxShadow: '0 0 0 8px rgba(204,0,0,0.2)' }}>
            <Phone size={30} color="#FFFFFF" />
            Call 999
          </button>
          <button onClick={() => setDemo('Notifying your emergency contact: Siti (daughter). Sending current location — Jalan Ampang, KL.')}
            style={{ background: '#1A0000', color: '#FFFFFF', border: '2px solid #CC0000', borderRadius: '14px', padding: '18px 22px', fontSize: '17px', fontWeight: 700, cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
            <Phone size={20} color="#FF6666" />
            Notify Family
          </button>
          <button onClick={() => setDemo('Notifying RapidKL station staff. Staff will arrive at your location within 2 minutes.')}
            style={{ background: '#1A0000', color: '#FFFFFF', border: '2px solid #CC0000', borderRadius: '14px', padding: '18px 22px', fontSize: '17px', fontWeight: 700, cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
            <AlertCircle size={20} color="#FF6666" />
            Notify Station Staff
          </button>
          <button onClick={() => setScreen('home')}
            style={{ background: 'transparent', color: '#666', border: '1px solid #333', borderRadius: '12px', padding: '13px 24px', fontSize: '14px', cursor: 'pointer', marginTop: 'auto' }}>
            Cancel — I'm OK
          </button>
        </div>
      </div>
    );
  }

  // ── HELP ──
  if (screen === 'help') {
    const faqs = [
      { q: 'How do I plan a journey?', a: 'Tap "Plan Journey", enter your destination, and tap Search Route. Select a route and tap Start Journey for step-by-step directions.' },
      { q: 'Where can I buy a RapidKL ticket?', a: 'Buy at the RapidKL kiosk machines at any station, or tap "Buy Ticket" on the home screen.' },
      { q: 'What if the bus or train is late?', a: 'Check live alerts on the home screen banner, or visit the MyRapid app for real-time status.' },
      { q: 'How do I save a route?', a: 'After viewing route details, tap the bookmark icon or "Save" button. Find saved routes on the home screen.' },
      { q: 'How do I get a refund?', a: 'Visit the RapidKL customer service counter at any major station or call 03-7885-2585.' },
    ];
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <Header title="Help & Support" onBack={() => setScreen('home')} />
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button onClick={() => setDemo('Connecting to a RapidKL support agent. Estimated wait time: 3 minutes. Thank you for your patience.')}
            style={{ background: C.primary, color: '#FFFFFF', border: 'none', borderRadius: '14px', padding: '18px', fontSize: '16px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Phone size={20} color="#FFFFFF" />
            Call Support: 03-7885-2585
          </button>
          <div style={{ background: C.light, border: `1px solid #BBDEFB`, borderRadius: '12px', padding: '12px 14px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '18px' }}>💡</span>
            <p style={{ fontSize: '13px', color: C.primary, lineHeight: 1.5 }}>Tip: Tap any attraction on the home screen to get instant route directions to it.</p>
          </div>
          <p style={{ fontSize: '16px', fontWeight: 700, color: C.text }}>Frequently Asked Questions</p>
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px' }}>
              <p style={{ fontSize: '13px', fontWeight: 700, color: C.text, marginBottom: '6px', lineHeight: 1.4 }}>❓ {faq.q}</p>
              <p style={{ fontSize: '12px', color: C.muted, lineHeight: 1.6 }}>{faq.a}</p>
            </div>
          ))}
          <button onClick={() => setDemo('Starting the TransitMate interactive tutorial. You will be guided step by step through planning your first journey.')}
            style={{ background: C.cardBg, color: C.primary, border: `2px solid ${C.primary}`, borderRadius: '14px', padding: '16px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <Navigation size={18} color={C.primary} />
            Start Tutorial
          </button>
        </div>
        <BottomNav active="home" onChange={setScreen} />
      </div>
    );
  }

  // ── DIRECTIONS ──
  if (screen === 'directions') {
    const dirSteps = [
      { icon: '🚶', instruction: 'Walk to KL Sentral', detail: '200 metres — head north on Jalan Stesen Sentral', photo: PHOTOS.walkingStreet },
      { icon: '🚆', instruction: 'Board LRT Kelana Jaya', detail: 'Platform 2, towards Gombak. Departs at 14:32 — 4 min away', photo: PHOTOS.trainBoard },
      { icon: '🔄', instruction: 'Transfer at Universiti', detail: 'Exit at 14:48 — follow yellow signs to MRT Kajang platform', photo: PHOTOS.transferSign },
      { icon: '🚆', instruction: 'Board MRT Kajang', detail: '3 stops to KLCC — departs 14:50', photo: PHOTOS.trainRide },
      { icon: '🚪', instruction: 'Alight at KLCC', detail: 'Exit on the lower level — follow signs to Suria KLCC', photo: PHOTOS.stationExit },
      { icon: '✅', instruction: 'You Have Arrived!', detail: `${searchTo || 'Your destination'} is here`, photo: PHOTOS.arrived },
    ];
    const step = dirSteps[currentStep];
    const isLast = currentStep === dirSteps.length - 1;
    return (
      <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {demo && <DemoModal message={demo} onClose={() => setDemo(null)} primaryColor={C.primary} />}
        <FloatingEmergency onPress={() => setScreen('emergency')} />
        <div style={{ background: C.primary, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <button onClick={() => setScreen('route-details')} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '9px', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#FFFFFF" />
          </button>
          <span style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF', flex: 1 }}>Step-by-Step Directions</span>
          <button onClick={() => setDemo(`Reading: ${step.instruction}. ${step.detail}`)}
            style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '10px', padding: '9px', cursor: 'pointer' }}>
            <Volume2 size={18} color="#FFFFFF" />
          </button>
        </div>
        <div style={{ background: C.light, padding: '10px 16px', flexShrink: 0, borderBottom: `1px solid #BBDEFB` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span style={{ fontSize: '13px', color: C.muted }}>Step {currentStep + 1} / {dirSteps.length}</span>
            <span style={{ fontSize: '13px', color: C.primary, fontWeight: 700 }}>{Math.round(((currentStep + 1) / dirSteps.length) * 100)}%</span>
          </div>
          <div style={{ background: '#BBDEFB', borderRadius: '6px', height: '7px', overflow: 'hidden' }}>
            <div style={{ background: C.primary, height: '100%', width: `${((currentStep + 1) / dirSteps.length) * 100}%`, transition: 'width 0.3s' }} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ background: isLast ? '#E8F5E9' : C.light, border: `2px solid ${isLast ? '#4CAF50' : C.primary}`, borderRadius: '16px', padding: '18px' }}>
            <div style={{ fontSize: '38px', textAlign: 'center', marginBottom: '10px' }}>{step.icon}</div>
            <p style={{ fontSize: '19px', fontWeight: 800, color: C.text, textAlign: 'center' }}>{step.instruction}</p>
            <p style={{ fontSize: '14px', color: C.muted, textAlign: 'center', marginTop: '8px', lineHeight: 1.5 }}>{step.detail}</p>
          </div>
          {step.photo && (
            <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
              <ImageWithFallback src={step.photo} alt={step.instruction} style={{ width: '100%', height: '120px', objectFit: 'cover', display: 'block' }} />
            </div>
          )}
          {!isLast && (
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '11px 14px' }}>
              <p style={{ fontSize: '11px', color: C.muted, marginBottom: '3px' }}>NEXT</p>
              <p style={{ fontSize: '14px', color: C.text }}>{dirSteps[currentStep + 1].instruction}</p>
            </div>
          )}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setCurrentStep((s) => s - 1)} disabled={currentStep === 0}
              style={{ flex: 1, background: currentStep === 0 ? C.cardBg : C.card, color: currentStep === 0 ? C.secondary : C.text, border: `1px solid ${currentStep === 0 ? C.border : C.primary}`, borderRadius: '12px', padding: '13px', fontSize: '14px', fontWeight: 700, cursor: currentStep === 0 ? 'default' : 'pointer' }}>
              ← Prev
            </button>
            <button onClick={() => isLast ? setScreen('home') : setCurrentStep((s) => s + 1)}
              style={{ flex: 2, background: isLast ? '#2E7D32' : C.primary, color: '#FFFFFF', border: 'none', borderRadius: '12px', padding: '13px', fontSize: '16px', fontWeight: 700, cursor: 'pointer' }}>
              {isLast ? '✅ Done!' : 'Next →'}
            </button>
          </div>
          <button onClick={() => setScreen('home')}
            style={{ background: 'transparent', color: C.muted, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '11px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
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
          <div style={{ position: 'absolute', background: 'rgba(21,101,192,0.12)', borderRadius: '50%', width: '100px', height: '100px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          <svg width="80" height="80" viewBox="0 0 80 80" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-20deg)' }}>
            <defs>
              <radialGradient id="sbeam" cx="50%" cy="100%" r="100%">
                <stop offset="0%" stopColor="rgba(21,101,192,0.55)" />
                <stop offset="100%" stopColor="rgba(21,101,192,0)" />
              </radialGradient>
            </defs>
            <polygon points="40,80 10,10 70,10" fill="url(#sbeam)" />
          </svg>
          <svg width="52" height="52" viewBox="0 0 52 52" style={{ position: 'relative', zIndex: 2, filter: 'drop-shadow(0 0 12px rgba(21,101,192,0.9))' }}>
            <polygon points="26,4 44,44 26,34 8,44" fill="#1565C0" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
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
              <p style={{ fontSize: '12px', color: C.muted }}>km/h</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '13px', color: C.muted }}>ETA</p>
              <p style={{ fontSize: '22px', fontWeight: 800, color: C.primary }}>3 min</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '13px', color: C.muted }}>Distance</p>
              <p style={{ fontSize: '22px', fontWeight: 800, color: '#FFFFFF' }}>200 m</p>
            </div>
          </div>
          <div style={{ background: '#131B2E', borderRadius: '12px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <MapPin size={18} color={C.primary} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '12px', color: C.muted }}>Current location</p>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>Jalan Bukit Bintang, KL</p>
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
        <FloatingEmergency onPress={() => setDemo('Demo: Calling Malaysia emergency services (999). Location shared: Jalan Bukit Bintang, KL.')} />
      </div>
    );
  }

  return null;
}
