import React from 'react';
import Hero from './components/Hero';
import MacbookAnimation from './components/MacbookAnimation';
import Conclusion from './components/Conclusion';
import StudioAtmosphere from './components/StudioAtmosphere';
import './App.css';
import './index.css';

const App: React.FC = () => {
  return (
    <main id="top">
      <StudioAtmosphere />
      <Hero />
      <MacbookAnimation />
      <Conclusion />
    </main>
  );
};

export default App;
