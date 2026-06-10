'use client';

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19V6l12-3v13"/>
        <circle cx="6" cy="19" r="3"/>
        <circle cx="18" cy="16" r="3"/>
      </svg>
    ),
    tag: 'Mood Engine',
    title: 'Reads what you feel',
    description:
      'Select from rich mood profiles — calm, focused, energetic, emotional — and get a playlist that mirrors exactly where you are emotionally.',
    accent: '#7C3AED',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    tag: 'Context Layer',
    title: 'Knows your activity',
    description:
      'Studying, gym, coding, road trip — TrackWise adapts energy, tempo, and engagement to what you&apos;re actually doing, not just your history.',
    accent: '#00E5FF',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    tag: 'Smart Playlists',
    title: 'Generated in real time',
    description:
      'No static playlists. Every mix is assembled live from your context — a Morning Motivation set that actually sounds like one.',
    accent: '#F97316',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    tag: 'Collaborative Filtering',
    title: 'Learns from listeners like you',
    description:
      'Finds patterns across millions of listeners with your taste profile and surfaces tracks you&apos;d never have found on your own.',
    accent: '#34D399',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    tag: 'Discovery Engine',
    title: 'Fresh music, never repetitive',
    description:
      'TrackWise balances the familiar with the new — introducing emerging artists whose sound fits your world before they go mainstream.',
    accent: '#A78BFA',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    tag: 'Audio Intelligence',
    title: 'Deep song analysis',
    description:
      'Every track is profiled by tempo, energy, acousticness, valence, and instrumentalness — so recommendations match the music itself, not just metadata.',
    accent: '#FB923C',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Platform Capabilities</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Built for how you{' '}
            <span className="gradient-text">actually listen</span>
          </h2>
          <p className="text-[#8892A4] mt-4 max-w-lg mx-auto">
            Six engines working together — so the right song finds you, every time.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.tag} className="feature-card p-7 group">
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${f.accent}18`, color: f.accent, border: `1px solid ${f.accent}30` }}
              >
                {f.icon}
              </div>

              {/* Tag */}
              <p className="text-xs font-semibold tracking-widest uppercase mb-2"
                style={{ color: f.accent }}>
                {f.tag}
              </p>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-3 leading-snug">{f.title}</h3>

              {/* Description */}
              <p className="text-[#8892A4] text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: f.description }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
