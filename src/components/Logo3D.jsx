import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron, MeshDistortMaterial } from '@react-three/drei';

const SpinningLogo = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.8;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <group ref={meshRef}>
        {/* Core */}
        <Icosahedron args={[1, 0]} scale={1.2}>
          <meshStandardMaterial 
            color="#06b6d4" 
            wireframe={false} 
            metalness={0.8}
            roughness={0.2}
            emissive="#06b6d4"
            emissiveIntensity={0.5}
          />
        </Icosahedron>
        
        {/* Outer Wireframe */}
        <Icosahedron args={[1.5, 1]} scale={1.1}>
          <MeshDistortMaterial 
            color="#8b5cf6" 
            wireframe={true}
            distort={0.3}
            speed={2}
          />
        </Icosahedron>
      </group>
    </Float>
  );
};

const Logo3D = ({ className = "w-12 h-12" }) => {
  return (
    <div className={`${className} relative flex items-center justify-center`}>
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} gl={{ alpha: true }}>
        <ambientLight intensity={2} />
        <directionalLight position={[2, 2, 2]} intensity={2} />
        <SpinningLogo />
      </Canvas>
    </div>
  );
};

export default Logo3D;
