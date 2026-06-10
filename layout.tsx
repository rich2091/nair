'use client';
import { useState, useEffect, useRef } from 'react';

const moods = [
  { label: '😌 Calm', color: '#60A5FA' },
  { label: '🔥 Motivated', color: '#F97316' },
  { label: '🎯 Focused', color: '#00E5FF' },
  { label: '😄 Happy', color: '#FBBF24' },
  { label: '💜 Emotional', color: '#A78BFA' },
  { label: '⚡ Energetic', color: '#34D399' },
  { label: '🌙 Relaxed', color: '#818CF8' },
];

function WaveVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      timeRef.current += 0.012;
      const t = timeRef.current;

      // Draw multiple layered waves
      const waves = [
        { amp: 28, freq: 0.018, speed: 1.0, color: 'rgba(124,58,237,0.6)', lineWidth: 2 },
        { amp: 18, freq: 0.025, speed: 1.3, color: 'rgba(0,229,255,0.4)', lineWidth: 1.5 },
        { amp: 12, freq: 0.03, speed: 0.8, color: 'rgba(167,139,250,0.3)', lineWidth: 1 },
      ];

      waves.forEach(({ amp, freq, speed, color, lineWidth }) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;

        for (let x = 0; x <= w; x++) {
          const y = h / 2 + amp * Math.sin(x * freq + t * speed) * Math.cos(x * freq * 0.4 + t * 0.3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // Bars visualization at the center-bottom
      const barCount = 48;
      const barWidth = w / barCount;
      for (let i = 0; i < barCount; i++) {
        const barH = 8 + 30 * Math.abs(
          Math.sin(i * 0.3 + t * 2) * Math.cos(i * 0.1 + t * 0.7)
        );
        const x = i * barWidth + barWidth / 2 - 1.5;
        const grad = ctx.createLinearGradient(x, h * 0.85 - barH, x, h * 0.85);
        grad.addColorStop(0, `rgba(124,58,237,${0.3 + 0.4 * Math.abs(Math.sin(i + t))})`);
        grad.addColorStop(1, `rgba(0,229,255,0.1)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, h * 0.85 - barH, 3, barH, 2);
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ opacity: 0.9 }}
    />
  );
}

export default function Hero() {
  const [activeMood, setActiveMood] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-grid-bg">
      {/* Radial glow blobs */}
      <div
        className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-12 w-full">
        <div className="flex flex-col items-center text-center gap-6">
          {/* Label */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
            <span className="section-label">AI-Powered Music Discovery</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none max-w-4xl">
            Music that reads{' '}
            <span className="gradient-text">your moment</span>
          </h1>

          {/* Sub */}
          <p className="text-[#8892A4] text-lg md:text-xl max-w-xl leading-relaxed">
            TrackWise understands not just what you like — but what you want to hear <em className="text-white/80 not-italic">right now.</em>
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <button className="btn-primary flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3 2l10 6-10 6V2z"/>
              </svg>
              Start Listening Free
            </button>
            <button className="btn-secondary flex items-center gap-2">
              Watch Demo
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 7h12M7 1l6 6-6 6"/>
              </svg>
            </button>
          </div>

          {/* Wave visualizer */}
          <div className="w-full max-w-3xl h-36 mt-4 relative rounded-2xl overflow-hidden"
            style={{ background: 'rgba(13,24,41,0.5)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <WaveVisualizer />
            {/* Playing indicator overlay */}
            <div className="absolute bottom-3 left-4 flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center hover:scale-110 transition-transform"
              >
                {isPlaying ? (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                    <rect x="1" y="1" width="3" height="8" rx="1"/>
                    <rect x="6" y="1" width="3" height="8" rx="1"/>
                  </svg>
                ) : (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                    <path d="M2 1l7 4-7 4V1z"/>
                  </svg>
                )}
              </button>
              <div>
                <p className="text-xs font-medium text-white leading-none">Deep Focus Coding Mix</p>
                <p className="text-[10px] text-[#8892A4] mt-0.5">TrackWise AI · 23 tracks</p>
              </div>
            </div>
            <div className="absolute bottom-3 right-4 text-xs text-[#8892A4]">2:47 / 4:15</div>
          </div>

          {/* Mood selector */}
          <div className="w-full max-w-2xl">
            <p className="text-xs text-[#8892A4] mb-3">What&apos;s your mood right now?</p>
            <div className="flex flex-wrap justify-center gap-2">
              {moods.map((mood, i) => (
                <button
                  key={mood.label}
                  className={`mood-pill ${activeMood === i ? 'active' : ''}`}
                  onClick={() => setActiveMood(i)}
                  style={activeMood === i ? { borderColor: mood.color, color: mood.color, background: `${mood.color}15` } : {}}
                >
                  {mood.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-6 pt-6 border-t border-white/5 w-full max-w-lg">
            {[
              { num: '50M+', label: 'Tracks Analyzed' },
              { num: '2.4M', label: 'Active Listeners' },
              { num: '94%', label: 'Satisfaction Rate' },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold gradient-text">{num}</div>
                <div className="text-xs text-[#8892A4] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
