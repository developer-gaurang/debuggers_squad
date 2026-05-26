import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Icosahedron, Html } from '@react-three/drei';

const AnimatedShape = () => {
  const sphereRef = useRef();
  const outerRef = useRef();

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
    if (outerRef.current) {
      outerRef.current.rotation.x = -state.clock.getElapsedTime() * 0.1;
      outerRef.current.rotation.y = -state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <group>
      {/* Inner Glowing Core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Sphere ref={sphereRef} args={[1, 64, 64]} scale={1.5}>
          <MeshDistortMaterial
            color="#00d2ff"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            transmission={0.9}
            thickness={1}
          />
        </Sphere>
      </Float>

      {/* Outer Wireframe Structure */}
      <Float speed={1} rotationIntensity={2} floatIntensity={0.5}>
        <Icosahedron ref={outerRef} args={[2.5, 1]} scale={1}>
          <meshBasicMaterial color="#8b5cf6" wireframe opacity={0.3} transparent />
        </Icosahedron>
      </Float>
      
      {/* Surrounding Particles */}
      <group>
        {[...Array(6)].map((_, i) => (
          <mesh
            key={i}
            position={[
              Math.cos((i / 6) * Math.PI * 2) * 3,
              Math.sin((i / 6) * Math.PI * 2) * 3,
              (Math.random() - 0.5) * 2
            ]}
          >
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const Hero3DModel = () => {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[600px] relative">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#00d2ff" />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#8b5cf6" />
        <AnimatedShape />
      </Canvas>
    </div>
  );
};

export default Hero3DModel;
