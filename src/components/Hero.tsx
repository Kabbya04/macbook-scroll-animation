import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = root.querySelectorAll('.hero__reveal');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const frame = requestAnimationFrame(() => {
      nodes.forEach((node) => node.classList.add('is-visible'));
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section ref={rootRef} className="hero">
      <div className="hero__content">
        <h1 className="hero__brand hero__reveal">MacBook Air</h1>
        <p className="hero__headline hero__reveal hero__reveal--delay">
          Impossibly thin. Incredibly capable.
        </p>
        <p className="hero__lede hero__reveal hero__reveal--delay-2">
          Precision-crafted in silver — scroll to explore every angle.
        </p>
        <p className="hero__cta hero__reveal hero__reveal--delay-3" aria-hidden="true">
          <span className="hero__cta-line" />
          Scroll
        </p>
      </div>
    </section>
  );
};

export default Hero;
