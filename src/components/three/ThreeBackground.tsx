import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTheme } from '../../hooks/useTheme';

const MovingSpheres = () => {
  const { theme } = useTheme();
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.05;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  const lightColor = '#8b5cf6'; // primary-500
  const secondaryColor = '#0ea5e9'; // secondary-500
  const accentColor = '#ec4899'; // accent-500

  return (
    <group ref={groupRef}>
      {[...Array(8)].map((_, i) => {
        const radius = 4 + i * 0.5;
        const speed = 0.1 - i * 0.01;
        const sphereScale = 0.1 + Math.random() * 0.3;
        const baseColor = i % 3 === 0 ? lightColor : i % 3 === 1 ? secondaryColor : accentColor;
        
        return (
          <MovingSphere
            key={i}
            radius={radius}
            speed={speed}
            sphereScale={sphereScale}
            baseColor={baseColor}
            theme={theme}
          />
        );
      })}
    </group>
  );
};

interface MovingSphereProps {
  radius: number;
  speed: number;
  sphereScale: number;
  baseColor: string;
  theme: string;
}

const MovingSphere: React.FC<MovingSphereProps> = ({
  radius,
  speed,
  sphereScale,
  baseColor,
  theme,
}) => {
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (sphereRef.current) {
      const t = clock.getElapsedTime() * speed;
      sphereRef.current.position.x = radius * Math.sin(t);
      sphereRef.current.position.z = radius * Math.cos(t);
      sphereRef.current.position.y = Math.sin(t * 2) * 1.5;
    }
  });

  return (
    <mesh ref={sphereRef} scale={[sphereScale, sphereScale, sphereScale]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={baseColor}
        transparent
        opacity={theme === 'dark' ? 0.6 : 0.3}
        roughness={0.5}
        metalness={0.8}
      />
    </mesh>
  );
};

const ThreeBackground: React.FC = () => {
  const { theme } = useTheme();
  
  return (
    <div className="fixed inset-0 -z-10 w-full h-full">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={theme === 'dark' ? 0.1 : 0.3} />
        <pointLight position={[10, 10, 10]} intensity={theme === 'dark' ? 0.5 : 1} />
        <MovingSpheres />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;