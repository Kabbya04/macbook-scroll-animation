import React, { useEffect, useRef } from 'react';

const Conclusion: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = root.querySelectorAll('.conclusion__reveal');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          nodes.forEach((node) => node.classList.add('is-visible'));
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="conclusion">
      <div className="conclusion__content">
        <h2 className="conclusion__brand conclusion__reveal">MacBook Air</h2>
        <p className="conclusion__copy conclusion__reveal" style={{ transitionDelay: '0.15s' }}>
          Liquid Retina clarity. M4 performance. A silhouette light enough to disappear —
          until you need it to do everything.
        </p>
        <a
          className="conclusion__cta conclusion__reveal"
          style={{ transitionDelay: '0.28s' }}
          href="#top"
        >
          Discover MacBook Air
        </a>
      </div>
    </section>
  );
};

export default Conclusion;
