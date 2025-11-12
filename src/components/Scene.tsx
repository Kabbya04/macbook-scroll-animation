// src/components/Scene.tsx

import React, { useLayoutEffect, useRef } from 'react';
import { useGLTF, Environment } from '@react-three/drei';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import { Group } from 'three';
import { Model } from './Model'; // Import your generated model

// We are forwarding the ref from MacbookAnimation to this component's group
export const Scene = React.forwardRef<Group>((props, ref) => {
  const modelRef = useRef<Group>(null);
  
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
    tl.to(modelRef.current!.rotation, {
      y: Math.PI * 2 + Math.PI / 4, // Complete a full 360 turn from the start
      duration: 3,
      ease: 'none',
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
    </>
  );
});

// Preload the model
useGLTF.preload('/macbook-transformed.glb');