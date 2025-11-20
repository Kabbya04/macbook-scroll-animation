// src/components/Scene.tsx

import React, { useLayoutEffect, useRef } from 'react';
import { useGLTF, Environment, Text } from '@react-three/drei';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import { Group } from 'three';
import { Model } from './Model'; // Import your generated model

const configTexts = [
  "M4 Chip - Next Gen Speed",
  "16GB Unified Memory",
  "512GB SSD Storage",
  "15.3-inch Liquid Retina Display"
];

// We are forwarding the ref from MacbookAnimation to this component's group
export const Scene = React.forwardRef<Group>((_props, _ref) => {
  const modelRef = useRef<Group>(null);
  const textRefs = useRef<(any)[]>([]);
  const groupRefs = useRef<(Group | null)[]>([]);

  // useThree gives us access to the scene, camera, etc.
  const { camera } = useThree();

  // Set initial camera position when the component mounts
  useLayoutEffect(() => {
    camera.position.set(0, 0, 80);
    camera.lookAt(0, -25, 0);
  }, [camera]);

  // The GSAP Animation Logic
  useLayoutEffect(() => {
    // We now know for sure that modelRef.current is available here
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.animation-container', // Use the parent container's class
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        // No need for pin here, the parent will handle it
      },
    });

    // Start with a slight rotation for a better initial view
    if (modelRef.current) {
      modelRef.current.rotation.y = Math.PI / 4;
    }

    // Animate the rotation
    const rotationDuration = 3;
    tl.to(modelRef.current!.rotation, {
      y: Math.PI * 2 + Math.PI / 4, // Complete a full 360 turn from the start
      duration: rotationDuration,
      ease: 'none',
    });

    // Animate Texts
    const step = rotationDuration / configTexts.length;

    configTexts.forEach((_, index) => {
      const startTime = index * step;
      const duration = step;
      const midTime = startTime + duration / 2;

      const group = groupRefs.current[index];
      const text = textRefs.current[index];
      if (!group || !text) return;

      // 1. Rotation Animation (The Curve)
      // Move from Right (-90deg) to Center (0deg) - Slow down as it arrives
      tl.fromTo(group.rotation,
        { y: -Math.PI / 2 },
        { y: 0, duration: duration / 2, ease: "power2.out" },
        startTime
      );

      // Move from Center (0deg) to Left (+90deg) - Speed up as it leaves
      tl.to(group.rotation,
        { y: Math.PI / 2, duration: duration / 2, ease: "power2.in" },
        midTime
      );

      // 2. Opacity Animation
      // Fade in quickly
      tl.fromTo(text,
        { fillOpacity: 0 },
        { fillOpacity: 1, duration: duration * 0.2 },
        startTime
      );

      // Fade out at the end
      tl.to(text,
        { fillOpacity: 0, duration: duration * 0.2 },
        startTime + duration * 0.8
      );
    });

  }, []);

  return (
    <>
      {/* Add some lighting to see the model */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <Environment preset="city" />

      {/* Our 3D model, now with a guaranteed ref */}
      <Model ref={modelRef} scale={0.8} />

      {/* 3D Text Annotations */}
      {configTexts.map((text, index) => (
        <group key={index} ref={el => groupRefs.current[index] = el}>
          <Text
            ref={el => textRefs.current[index] = el}
            position={[0, 12, 28]} // Position relative to the pivot (Radius)
            fontSize={1.5} // Smaller font size
            maxWidth={20} // Ensure text wraps if it gets too long
            lineHeight={1.2}
            letterSpacing={0.02}
            textAlign="center"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            anchorX="center"
            anchorY="middle"
            fillOpacity={0} // Start invisible
            // @ts-ignore - curveRadius is a valid prop for troika-three-text but might not be in the drei types
            curveRadius={-30} // Curve the text around the center
          >
            {text}
            <meshStandardMaterial color="#ffffff" toneMapped={false} />
          </Text>
        </group>
      ))}
    </>
  );
});

// Preload the model
useGLTF.preload('/macbook-transformed.glb');