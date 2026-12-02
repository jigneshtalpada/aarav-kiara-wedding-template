'use client';

import { useCallback, useState } from 'react';
import SmoothScrollProvider, { useSmoothScroll } from './SmoothScrollProvider';
import { MusicProvider } from './MusicContext';
import CustomCursor from './CustomCursor';
import Preloader from './Preloader';
import FloralOverlay from './FloralOverlay';
import Navbar from './Navbar';
import MusicPlayer from './MusicPlayer';
import EnvelopeIntro from './EnvelopeIntro';
import HeroSection from './HeroSection';
import InvitationSection from './InvitationSection';
import HorizontalStorySection from './HorizontalStorySection';
import StorySection from './StorySection';
import MemoriesSection from './MemoriesSection';
import CountdownSection from './CountdownSection';
import EventsSection from './EventsSection';
import GallerySection from './GallerySection';
import ScratchCardSection from './ScratchCardSection';
import VenueSection from './VenueSection';
import RsvpSection from './RsvpSection';
import GiftSection from './GiftSection';
import GuestInteractionsSection from './GuestInteractionsSection';
import FinalMessageSection from './FinalMessageSection';
import FooterSection from './FooterSection';

function WeddingPageContent() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const { setScrollLocked, refreshScroll, scrollTo } = useSmoothScroll();

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    setScrollLocked(false);
    setTimeout(() => {
      refreshScroll();
    }, 90);
  }, [setScrollLocked, refreshScroll]);

  const handleReplayIntro = useCallback(() => {
    scrollTo(0, { immediate: true });
    setIntroDone(false);
    setScrollLocked(true);
  }, [scrollTo, setScrollLocked]);

  return (
    <>
      <CustomCursor />

      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      {preloaderDone && !introDone && (
        <EnvelopeIntro onComplete={handleIntroComplete} />
      )}

      {introDone && <FloralOverlay />}

      <Navbar visible={introDone} onReplayIntro={handleReplayIntro} />
      <MusicPlayer visible={introDone} />

      <main>
        <HeroSection introDone={introDone} />
        <InvitationSection />
        <HorizontalStorySection />
        <StorySection />
        <MemoriesSection />
        <CountdownSection />
        <EventsSection />
        <GallerySection />
        <ScratchCardSection />
        <VenueSection />
        <RsvpSection />
        <GiftSection />
        <GuestInteractionsSection />
        <FinalMessageSection />
      </main>

      <FooterSection onReplayIntro={handleReplayIntro} />
    </>
  );
}

export default function WeddingExperience() {
  return (
    <MusicProvider>
      <SmoothScrollProvider initialLocked>
        <WeddingPageContent />
      </SmoothScrollProvider>
    </MusicProvider>
  );
}
