@import "tailwindcss";

:root {
  --bg-primary: #080B14;
  --bg-secondary: #0D1829;
  --bg-card: #111827;
  --accent-violet: #7C3AED;
  --accent-cyan: #00E5FF;
  --accent-violet-glow: rgba(124, 58, 237, 0.3);
  --accent-cyan-glow: rgba(0, 229, 255, 0.2);
  --text-primary: #F0F4FF;
  --text-muted: #8892A4;
  --border: rgba(255,255,255,0.07);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Custom scrollbar */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg-primary); }
::-webkit-scrollbar-thumb { background: var(--accent-violet); border-radius: 2px; }

@keyframes waveBar {
  0%, 100% { transform: scaleY(0.3); }
  50% { transform: scaleY(1); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}

@keyframes pulse-ring {
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(2.2); opacity: 0; }
}

@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.gradient-text {
  background: linear-gradient(135deg, #7C3AED 0%, #00E5FF 50%, #A78BFA 100%);
  background-size: 200% 200%;
  animation: gradient-shift 4s ease infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glass-card {
  background: rgba(17, 24, 39, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
}

.glow-violet {
  box-shadow: 0 0 40px var(--accent-violet-glow), 0 0 80px rgba(124,58,237,0.1);
}

.glow-cyan {
  box-shadow: 0 0 30px var(--accent-cyan-glow);
}

.wave-bar {
  display: inline-block;
  width: 3px;
  border-radius: 2px;
  background: linear-gradient(to top, #7C3AED, #00E5FF);
  animation: waveBar var(--duration, 1s) ease-in-out infinite;
  animation-delay: var(--delay, 0s);
  transform-origin: bottom;
}

.hero-grid-bg {
  background-image: 
    linear-gradient(rgba(124,58,237,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(124,58,237,0.05) 1px, transparent 1px);
  background-size: 60px 60px;
}

.section-label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent-cyan);
}

.btn-primary {
  background: linear-gradient(135deg, #7C3AED, #5B21B6);
  border: 1px solid rgba(124,58,237,0.5);
  color: white;
  padding: 14px 32px;
  border-radius: 100px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(124,58,237,0.5);
}

.btn-secondary {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.15);
  color: var(--text-primary);
  padding: 14px 32px;
  border-radius: 100px;
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  border-color: rgba(0,229,255,0.4);
  color: var(--accent-cyan);
  background: rgba(0,229,255,0.05);
}

.mood-pill {
  padding: 8px 18px;
  border-radius: 100px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.05);
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.mood-pill:hover, .mood-pill.active {
  border-color: var(--accent-violet);
  background: rgba(124,58,237,0.2);
  color: #A78BFA;
  box-shadow: 0 0 20px rgba(124,58,237,0.2);
}

.track-card {
  background: rgba(13, 24, 41, 0.8);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 16px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.track-card:hover {
  border-color: rgba(124,58,237,0.3);
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(124,58,237,0.1);
}

.feature-card {
  background: rgba(13, 24, 41, 0.5);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 20px;
  transition: all 0.3s ease;
}

.feature-card:hover {
  border-color: rgba(124,58,237,0.3);
  background: rgba(13, 24, 41, 0.8);
  transform: translateY(-2px);
}

.nav-blur {
  background: rgba(8, 11, 20, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.equalizer-container {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 24px;
}
