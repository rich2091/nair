import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Discover from './components/Discover';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Discover />
        <Roadmap />
      </main>
      <Footer />
    </>
  );
}
