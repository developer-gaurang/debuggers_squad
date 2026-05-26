import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

const ParticleSphere = ({ isDarkMode }) => {
  const ref = useRef();
  
  // Create points in a sphere shape
  const particlesCount = 2000;
  const positions = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 10 + Math.random() * 5;
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    return positions;
  }, [particlesCount]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          count={positions.length / 3} 
          array={positions} 
          itemSize={3} 
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.05} 
        color={isDarkMode ? '#06b6d4' : '#8b5cf6'} 
        transparent 
        opacity={0.6} 
        sizeAttenuation 
      />
    </points>
  );
};

const BackgroundScene = ({ isDarkMode }) => {
  return (
    <>
      {/* <color attach="background" args={[isDarkMode ? '#030712' : '#f8fafc']} /> */}
      <ambientLight intensity={0.5} />
      
      {/* Background Stars */}
      <Stars 
        radius={100} 
        depth={50} 
        count={5000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={1} 
      />
      
      {/* Slow moving particles */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
        <ParticleSphere isDarkMode={isDarkMode} />
      </Float>

      {/* Interactive sparkles */}
      <Sparkles 
        count={200} 
        scale={20} 
        size={4} 
        speed={0.4} 
        opacity={0.5} 
        color={isDarkMode ? '#8b5cf6' : '#06b6d4'} 
      />
    </>
  );
};

const CanvasBackground = ({ isDarkMode }) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" style={{ background: 'transparent' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }} gl={{ alpha: true }}>
        <BackgroundScene isDarkMode={isDarkMode} />
      </Canvas>
    </div>
  );
};

export default CanvasBackground;
