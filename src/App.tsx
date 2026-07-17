/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeSection } from './components/MarqueeSection';
import { Services } from './components/Services';
import { Destinations } from './components/Destinations';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { VietnamOverlay } from './components/VietnamOverlay';
import { BaliOverlay } from './components/BaliOverlay';
import { MaldivesOverlay } from './components/MaldivesOverlay';
import { LuxuryToursOverlay } from './components/LuxuryToursOverlay';
import { GroupTripsOverlay } from './components/GroupTripsOverlay';
import { AdventureToursOverlay } from './components/AdventureToursOverlay';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showVietnamOverlay, setShowVietnamOverlay] = useState(false);
  const [showBaliOverlay, setShowBaliOverlay] = useState(false);
  const [showMaldivesOverlay, setShowMaldivesOverlay] = useState(false);
  const [showLuxuryToursOverlay, setShowLuxuryToursOverlay] = useState(false);
  const [showGroupTripsOverlay, setShowGroupTripsOverlay] = useState(false);
  const [showAdventureToursOverlay, setShowAdventureToursOverlay] = useState(false);

  useEffect(() => {
    if (showLuxuryToursOverlay || showGroupTripsOverlay || showAdventureToursOverlay || showVietnamOverlay || showBaliOverlay || showMaldivesOverlay) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showLuxuryToursOverlay, showGroupTripsOverlay, showAdventureToursOverlay, showVietnamOverlay, showBaliOverlay, showMaldivesOverlay]);

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white font-sans w-full overflow-x-hidden">
      <CustomCursor />
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <AdventureToursOverlay isOpen={showAdventureToursOverlay} onClose={() => setShowAdventureToursOverlay(false)} onOpenMaldives={() => setShowMaldivesOverlay(true)} onOpenVietnam={() => setShowVietnamOverlay(true)} onOpenBali={() => setShowBaliOverlay(true)} />
      <GroupTripsOverlay isOpen={showGroupTripsOverlay} onClose={() => setShowGroupTripsOverlay(false)} onOpenMaldives={() => setShowMaldivesOverlay(true)} onOpenVietnam={() => setShowVietnamOverlay(true)} />
      <LuxuryToursOverlay isOpen={showLuxuryToursOverlay} onClose={() => setShowLuxuryToursOverlay(false)} onOpenMaldives={() => setShowMaldivesOverlay(true)} onOpenVietnam={() => setShowVietnamOverlay(true)} />
      <VietnamOverlay isOpen={showVietnamOverlay} onClose={() => setShowVietnamOverlay(false)} />
      <BaliOverlay isOpen={showBaliOverlay} onClose={() => setShowBaliOverlay(false)} />
      <MaldivesOverlay isOpen={showMaldivesOverlay} onClose={() => setShowMaldivesOverlay(false)} />
      
      {!loading && (
        <main className="w-full">
          <Navbar />
          <Hero />
          <MarqueeSection />
          <Services onOpenLuxuryTours={() => setShowLuxuryToursOverlay(true)} onOpenGroupTrips={() => setShowGroupTripsOverlay(true)} onOpenAdventureTours={() => setShowAdventureToursOverlay(true)} />
          <Destinations 
            onOpenVietnam={() => setShowVietnamOverlay(true)} 
            onOpenBali={() => setShowBaliOverlay(true)} 
            onOpenMaldives={() => setShowMaldivesOverlay(true)}
          />
          <CTA />
          <Footer />
        </main>
      )}
    </div>
  );
}
