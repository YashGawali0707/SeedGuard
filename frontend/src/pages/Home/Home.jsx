import React from 'react';
import Hero from '../../components/Home/Hero';
import Features from '../../components/Home/Features';
import HowItWorks from '../../components/Home/HowItWorks';
import WhySeedGuard from '../../components/Home/WhySeedGuard';
import UserPortals from '../../components/Home/UserPortals';
import CTA from '../../components/Home/CTA';
import Footer from '../../components/Home/Footer';

const Home = () => {
  return (
    <div className="home-v2">
      <Hero />
      <Features />
      <HowItWorks />
      <UserPortals />
      <WhySeedGuard />
      <CTA />
      <Footer />

      <style dangerouslySetInnerHTML={{
        __html: `
        .home-v2 {
          background: #ffffff;
          overflow-x: hidden;
        }
      `}} />
    </div>
  );
};

export default Home;
