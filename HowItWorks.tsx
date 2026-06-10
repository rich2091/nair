'use client';
import { useState } from 'react';

const moodPlaylists: Record<string, { name: string; bpm: string; energy: string; tracks: string[] }> = {
  'Deep Focus': {
    name: 'Pre-Exam Concentration Pack',
    bpm: '60–80 BPM',
    energy: 'Low',
    tracks: [
      'Weightless — Marconi Union',
      'Experience — Ludovico Einaudi',
      'Bloom — ODESZA',
      're:Stacks — Bon Iver',
      'Intro — The xx',
    ],
  },
  'Workout': {
    name: 'Gym Beast Mode',
    bpm: '140–160 BPM',
    energy: 'Maximum',
    tracks: [
      'Stronger — Kanye West',
      'Till I Collapse — Eminem',
      'Seven Nation Army — Glitch Mob Remix',
      'Sandstorm — Darude',
      'Pump It — Black Eyed Peas',
    ],
  },
  'Road Trip': {
    name: 'Weekend Travel Vibes',
    bpm: '100–120 BPM',
    energy: 'High',
    tracks: [
      'Life is a Highway — Tom Cochrane',
      'Born to Run — Bruce Springsteen',
      'Take Me Home, Country Roads — John Denver',
      'Africa — Toto',
      'Shut Up and Drive — Rihanna',
    ],
  },
  'Coding': {
    name: 'Deep Focus Coding Mix',
    bpm: '90–110 BPM',
    energy: 'Medium',
    tracks: [
      'Midnight City — M83',
      'Redbone — Childish Gambino',
      'Flim — Aphex Twin',
      'Crystalised — The xx',
      'Music For Airports — Brian Eno',
    ],
  },
  'Meditation': {
    name: 'Morning Stillness',
    bpm: '50–70 BPM',
    energy: 'Minimal',
    tracks: [
      'Spiegel im Spiegel — Arvo Pärt',
      'Gymnopédie No.1 — Erik Satie',
      'Clair de lune — Debussy',
      'Holocene — Bon Iver',
      'Nuvole Bianche — Ludovico Einaudi',
    ],
  },
  'Sleep': {
    name: 'Sleep Drift',
    bpm: '40–60 BPM',
    energy: 'Ambient',
    tracks: [
      'Sleepyhead — Passion Pit',
      'Sweet Disposition — Temper Trap',
      'Lost In the Light — Bahamas',
      'To Build a Home — The Cinematic Orchestra',
      'Stars — Haux',
    ],
  },
};

const tabs = Object.keys(moodPlaylists);
const energyColors: Record<string, string> = {
  Low: '#60A5FA',
  Medium: '#A78BFA',
  High: '#F97316',
  Maximum: '#EF4444',
  Minimal: '#34D399',
  Ambient: '#818CF8',
};

export default function Discover() {
  const [active, setActive] = useState('Deep Focus');
  const playlist = moodPlaylists[active];

  return (
    <section id="discover" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-label mb-4">Live Demo</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Hear the difference{' '}
            <span className="gradient-text">context makes</span>
          </h2>
          <p className="text-[#8892A4] mt-4 max-w-lg mx-auto">
            Pick an activity below and watch TrackWise build a playlist in real time.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`mood-pill ${active === tab ? 'active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Playlist card */}
        <div className="max-w-2xl mx-auto">
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-white/6"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(0,229,255,0.05))' }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-[#8892A4] uppercase tracking-widest mb-1">Generated Playlist</p>
                  <h3 className="text-xl font-bold text-white">{playlist.name}</h3>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-[#8892A4]">{playlist.bpm}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        color: energyColors[playlist.energy] || '#8892A4',
                        background: `${energyColors[playlist.energy] || '#8892A4'}20`,
                      }}
                    >
                      {playlist.energy} Energy
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: 'rgba(124,58,237,0.2)' }}>
                  🎵
                </div>
              </div>
            </div>

            {/* Tracks */}
            <div className="p-4 flex flex-col gap-1">
              {playlist.tracks.map((track, i) => (
                <div
                  key={track}
                  className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-white/4 transition-colors group cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#00E5FF] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-sm text-white/80 group-hover:text-white transition-colors flex-1 truncate">
                    {track}
                  </p>
                  <div className="equalizer-container opacity-0 group-hover:opacity-100 transition-opacity">
                    {[6, 12, 8, 14, 10].map((h, j) => (
                      <span
                        key={j}
                        className="wave-bar"
                        style={{
                          height: `${h}px`,
                          '--duration': `${0.7 + j * 0.1}s`,
                          '--delay': `${j * 0.1}s`,
                        } as React.CSSProperties}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 pb-5 pt-2 flex items-center justify-between">
              <p className="text-xs text-[#8892A4]">5 of 18 tracks shown</p>
              <button className="btn-primary py-2 px-5 text-sm">
                Generate Full Playlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
