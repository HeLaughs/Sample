import React from 'react';
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import StatsSection from "./components/StatsSection.jsx";
import PillarsAndStory from "./components/PillarsAndStory.jsx";
import Timeline from "./components/Timeline.jsx";
import Projects from "./components/Projects.jsx";
// import { ThemeCard, CardsList } from "./components/ThemeCard.jsx";
import ThemeCard from './components/ThemeCard.jsx';
import CardsList from './components/CardsList.jsx';
import Partner from "./components/Partner.jsx";
import HeroVideo from "./components/HeroVideo.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
// import Button from "./components/Button.jsx";
import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      {/* <p className='uppercase text-2xl'>Test</p> */}
      <Navbar />
      <Hero />
      <StatsSection />
      <PillarsAndStory />
      <Timeline />
      <Projects />
      <ThemeCard />
      <CardsList />
      <Partner />
      <HeroVideo />
      <FAQ />
      <Footer />
      {/* <Button /> */}

    </div>
  );
}

export default App;