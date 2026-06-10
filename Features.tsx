'use client';

export default function Footer() {
  return (
    <>
      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(0,229,255,0.08) 100%)',
              border: '1px solid rgba(124,58,237,0.3)',
            }}
          >
            {/* Blobs */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)', filter: 'blur(30px)' }} />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.15) 0%, transparent 70%)', filter: 'blur(30px)' }} />

            <div className="relative z-10">
              <p className="section-label mb-5">Start Free Today</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-5">
                Every track,{' '}
                <span className="gradient-text">tailored.</span>
              </h2>
              <p className="text-[#8892A4] mb-8 max-w-md mx-auto leading-relaxed">
                Join 2.4 million listeners who stopped searching and started discovering music that actually fits their moment.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button className="btn-primary">Start Listening Free</button>
                <button className="btn-secondary">Connect with Spotify</button>
              </div>
              <p className="text-xs text-[#8892A4] mt-4">No credit card required · Free forever plan available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '20px' }}>
                  {[8, 15, 11, 18, 10].map((h, i) => (
                    <span key={i} className="wave-bar" style={{
                      height: `${h}px`,
                      '--duration': `${0.8 + i * 0.15}s`,
                      '--delay': `${i * 0.1}s`,
                    } as React.CSSProperties} />
                  ))}
                </div>
                <span className="font-bold text-white ml-1">TrackWise</span>
              </div>
              <p className="text-sm text-[#8892A4] leading-relaxed">
                AI-powered music discovery that understands what you want to hear right now.
              </p>
            </div>

            {/* Links */}
            {[
              { title: 'Product', links: ['Features', 'How It Works', 'Discover', 'Pricing'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
              { title: 'Support', links: ['Documentation', 'API', 'Privacy', 'Terms'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-wider text-white mb-4">{col.title}</p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-[#8892A4] hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#8892A4]">© 2025 TrackWise. Built with 🎵 and AI.</p>
            <div className="flex items-center gap-4">
              {['Twitter', 'GitHub', 'Discord'].map((s) => (
                <a key={s} href="#" className="text-xs text-[#8892A4] hover:text-white transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
