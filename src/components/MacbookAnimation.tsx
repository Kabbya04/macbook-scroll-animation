// src/components/MacbookAnimation.tsx

import React, { useLayoutEffect, useRef, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas } from '@react-three/fiber';
import { Scene } from './Scene'; // Import our new Scene component

gsap.registerPlugin(ScrollTrigger);

const MacbookAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // This effect now only handles the pinning and fading of the container
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: true, // The container itself is pinned
        },
      });

      // Animate the container's opacity
      tl.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      tl.to(containerRef.current, { opacity: 0, duration: 0.2 }, "+=0.8"); // Fade out at the end

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="animation-container" style={{ opacity: 0 }}>
      <Canvas>
        {/* Suspense handles the loading fallback */}
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default MacbookAnimation;