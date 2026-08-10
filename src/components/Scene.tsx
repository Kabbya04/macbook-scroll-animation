// src/components/Scene.tsx

import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useGLTF, Environment, Text, ContactShadows, Center } from '@react-three/drei';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import { Group, MathUtils } from 'three';
import { Model } from './Model';

const configTexts = [
  'M4 Chip — Next Gen Speed',
  '16GB Unified Memory',
  '512GB SSD Storage',
  '15.3″ Liquid Retina Display',
];

const LABEL_FONT =
  'https://fonts.gstatic.com/s/outfit/v15/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC1C4E.ttf';

/** Map canvas width → stage framing so phones keep the laptop + labels fully visible. */
function getStageLayout(width: number) {
  const t = MathUtils.clamp((width - 380) / (1024 - 380), 0, 1);

  return {
    modelScale: MathUtils.lerp(0.38, 0.62, t),
    modelY: MathUtils.lerp(-2.2, -4, t),
    fontSize: MathUtils.lerp(0.78, 1.25, t),
    textY: MathUtils.lerp(5.6, 9, t),
    textZ: MathUtils.lerp(14.5, 22, t),
    curveRadius: MathUtils.lerp(-16, -24, t),
    maxWidth: MathUtils.lerp(11, 20, t),
    letterSpacing: MathUtils.lerp(0.03, 0.06, t),
    cameraY: MathUtils.lerp(1.2, 2, t),
    cameraZ: MathUtils.lerp(50, 58, t),
    shadowY: MathUtils.lerp(-7, -11, t),
    shadowScale: MathUtils.lerp(34, 55, t),
  };
}

export const Scene = React.forwardRef<Group>((_props, _ref) => {
  const modelRef = useRef<Group>(null);
  const textRefs = useRef<(any)[]>([]);
  const groupRefs = useRef<(Group | null)[]>([]);

  const { camera, gl, size } = useThree();
  const layout = useMemo(() => getStageLayout(size.width), [size.width]);

  useLayoutEffect(() => {
    camera.position.set(0, layout.cameraY, layout.cameraZ);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    gl.setClearColor(0x000000, 0);
  }, [camera, gl, layout.cameraY, layout.cameraZ]);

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

    configTexts.forEach((_, index) => {
      const text = textRefs.current[index];
      if (text) text.fillOpacity = 0;
    });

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

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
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

      <group ref={modelRef} position={[0, layout.modelY, 0]}>
        <Center>
          <Model scale={layout.modelScale} />
        </Center>
      </group>

      <ContactShadows
        position={[0, layout.shadowY, 0]}
        opacity={0.35}
        scale={layout.shadowScale}
        blur={2.8}
        far={30}
        color="#6a7382"
      />

      {configTexts.map((text, index) => (
        <group key={index} ref={(el) => (groupRefs.current[index] = el)}>
          <Text
            ref={(el) => (textRefs.current[index] = el)}
            position={[0, layout.textY, layout.textZ]}
            fontSize={layout.fontSize}
            maxWidth={layout.maxWidth}
            lineHeight={1.15}
            letterSpacing={layout.letterSpacing}
            textAlign="center"
            font={LABEL_FONT}
            anchorX="center"
            anchorY="middle"
            // @ts-ignore - curveRadius is valid for troika-three-text
            curveRadius={layout.curveRadius}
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
