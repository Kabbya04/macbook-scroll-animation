// src/components/Scene.tsx

import React, { useLayoutEffect, useRef } from 'react';
import { useGLTF, Environment, Text, ContactShadows, Center } from '@react-three/drei';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import { Group } from 'three';
import { Model } from './Model';

const configTexts = [
  'M4 Chip — Next Gen Speed',
  '16GB Unified Memory',
  '512GB SSD Storage',
  '15.3″ Liquid Retina Display',
];

const LABEL_FONT =
  'https://fonts.gstatic.com/s/outfit/v15/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC1C4E.ttf';

export const Scene = React.forwardRef<Group>((_props, _ref) => {
  const modelRef = useRef<Group>(null);
  const textRefs = useRef<(any)[]>([]);
  const groupRefs = useRef<(Group | null)[]>([]);

  const { camera, gl } = useThree();

  useLayoutEffect(() => {
    // Frame the laptop + labels in the vertical center of the viewport
    camera.position.set(0, 2, 58);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    gl.setClearColor(0x000000, 0);
  }, [camera, gl]);

  useLayoutEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.animation-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    if (modelRef.current) {
      modelRef.current.rotation.y = Math.PI / 4;
    }

    const rotationDuration = 3;
    tl.to(modelRef.current!.rotation, {
      y: Math.PI * 2 + Math.PI / 4,
      duration: rotationDuration,
      ease: 'none',
    });

    const step = rotationDuration / configTexts.length;
    const enterShare = 0.18;
    const exitShare = 0.18;

    configTexts.forEach((_, index) => {
      const startTime = index * step;
      const duration = step;
      const enterDuration = duration * enterShare;
      const exitDuration = duration * exitShare;
      const holdDuration = duration - enterDuration - exitDuration;
      const exitStart = startTime + enterDuration + holdDuration;

      const group = groupRefs.current[index];
      const text = textRefs.current[index];
      if (!group || !text) return;

      tl.fromTo(
        group.rotation,
        { y: -Math.PI / 2 },
        { y: 0, duration: enterDuration, ease: 'power2.out' },
        startTime
      );

      tl.to(
        group.rotation,
        { y: Math.PI / 2, duration: exitDuration, ease: 'power2.in' },
        exitStart
      );

      tl.fromTo(
        text,
        { fillOpacity: 0 },
        { fillOpacity: 1, duration: enterDuration * 0.7, ease: 'power1.out' },
        startTime
      );

      tl.to(
        text,
        { fillOpacity: 0, duration: exitDuration * 0.7, ease: 'power1.in' },
        exitStart + exitDuration * 0.3
      );
    });
  }, []);

  return (
    <>
      <ambientLight intensity={0.85} color="#e8ecf2" />
      <directionalLight
        position={[6, 10, 4]}
        intensity={1.35}
        color="#ffffff"
        castShadow={false}
      />
      <directionalLight position={[-5, 3, -2]} intensity={0.55} color="#b8c0cc" />
      <spotLight
        position={[0, 28, 20]}
        angle={0.45}
        penumbra={0.7}
        intensity={1.1}
        color="#f4f6f9"
      />
      <Environment preset="studio" environmentIntensity={0.65} />

      {/* Center the GLB bounds so the laptop sits fully in frame */}
      <group ref={modelRef} position={[0, -4, 0]}>
        <Center>
          <Model scale={0.62} />
        </Center>
      </group>

      <ContactShadows
        position={[0, -11, 0]}
        opacity={0.35}
        scale={55}
        blur={2.8}
        far={30}
        color="#6a7382"
      />

      {configTexts.map((text, index) => (
        <group key={index} ref={(el) => (groupRefs.current[index] = el)}>
          <Text
            ref={(el) => (textRefs.current[index] = el)}
            position={[0, 9, 22]}
            fontSize={1.25}
            maxWidth={20}
            lineHeight={1.15}
            letterSpacing={0.06}
            textAlign="center"
            font={LABEL_FONT}
            anchorX="center"
            anchorY="middle"
            fillOpacity={0}
            // @ts-ignore - curveRadius is valid for troika-three-text
            curveRadius={-24}
          >
            {text}
            <meshStandardMaterial
              color="#2a303a"
              metalness={0.15}
              roughness={0.45}
              toneMapped={false}
              emissive="#3d4450"
              emissiveIntensity={0.08}
            />
          </Text>
        </group>
      ))}
    </>
  );
});

useGLTF.preload('/macbook-transformed.glb');
