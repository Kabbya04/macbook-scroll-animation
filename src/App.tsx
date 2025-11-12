// src/App.tsx
import React from 'react';
import Hero from './components/Hero';
import MacbookAnimation from './components/MacbookAnimation';
import Conclusion from './components/Conclusion';
import './App.css'; // If you have any specific App styles
import './index.css'; // We'll import our main styles here

const App: React.FC = () => {
  return (
    <main>
      <Hero />
      <MacbookAnimation />
      <Conclusion />
    </main>
  );
};

export default App;