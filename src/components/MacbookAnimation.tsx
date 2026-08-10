import React, { useLayoutEffect, useRef, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas } from '@react-three/fiber';
import { Scene } from './Scene';

gsap.registerPlugin(ScrollTrigger);

const MacbookAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: stageRef.current,
          pinSpacing: false,
        },
      });

      tl.fromTo(stageRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      tl.to(stageRef.current, { opacity: 0, duration: 0.2 }, '+=0.8');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="animation-container">
      <div ref={stageRef} className="animation-stage" style={{ opacity: 0 }}>
        <p className="stage-caption">Silver · Designed to disappear</p>
        <Canvas
          gl={{ antialias: true, alpha: true }}
          camera={{ position: [0, 2, 58], fov: 42, near: 0.1, far: 200 }}
          dpr={[1, 1.75]}
          style={{ background: 'transparent' }}
          resize={{ scroll: false, debounce: { scroll: 0, resize: 50 } }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
};

export default MacbookAnimation;
