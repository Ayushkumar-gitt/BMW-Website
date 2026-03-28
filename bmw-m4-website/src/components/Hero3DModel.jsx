import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';

function BMW_M4() {
  const { scene } = useGLTF('/models/scene.gltf');
  return (
    <primitive 
      object={scene} 
      scale={0.5}
      position={[5, -1, 0]}
      rotation={[0, -Math.PI / 4, 0]}
    />
  );
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[13, 3, 8]} fov={45} />
      
      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.8} />
      
      {/* Main directional light from top */}
      <directionalLight position={[10, 15, 10]} intensity={2} castShadow />
      
      {/* Front light */}
      <spotLight position={[5, 5, 10]} angle={0.5} penumbra={1} intensity={2.5} color="#ffffff" />
      
      {/* Back light */}
      <spotLight position={[5, 5, -10]} angle={0.5} penumbra={1} intensity={2} color="#ffffff" />
      
      {/* Left side accent light (BMW Blue) */}
      <spotLight position={[-5, 4, 0]} angle={0.6} penumbra={1} intensity={1.5} color="#1C69D4" />
      
      {/* Right side light */}
      <spotLight position={[15, 4, 0]} angle={0.6} penumbra={1} intensity={2} color="#ffffff" />
      
      {/* Bottom fill light to reduce shadows */}
      <pointLight position={[5, -2, 0]} intensity={1} color="#ffffff" />
      
      {/* Additional rim light for definition */}
      <directionalLight position={[-10, 5, -5]} intensity={1.5} color="#60a5fa" />
      
      <BMW_M4 />
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        target={[5, 0, 0]}
      />
    </>
  );
}

const BMW_BLUE = '#1C69D4';
const BMW_BLACK = '#0a0a0a';

export default function Hero3DModel() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', backgroundColor: BMW_BLACK }}>
      {/* 3D Canvas */}
      <Canvas
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* Hero Overlay Text */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '48px',
        transform: 'translateY(-50%)',
        zIndex: 10,
        maxWidth: '600px'
      }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-7xl font-bold mb-4 text-gradient">
            BMW M4
          </h1>
          <p style={{ fontSize: '24px', color: '#d1d5db', marginBottom: '24px' }}>
            The Ultimate Driving Machine
          </p>
          <p style={{ fontSize: '18px', color: '#9ca3af', marginBottom: '32px', lineHeight: '1.75' }}>
            Experience pure performance with the BMW M4. 
            A perfect fusion of power, precision, and luxury.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button style={{
              padding: '12px 32px',
              backgroundColor: BMW_BLUE,
              color: 'white',
              fontWeight: '600',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
            }}>
              Explore Now
            </button>
            <button style={{
              padding: '12px 32px',
              backgroundColor: 'transparent',
              color: 'white',
              fontWeight: '600',
              borderRadius: '8px',
              border: '2px solid white',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}>
              Learn More
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          textAlign: 'center'
        }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <p style={{ color: 'white', fontSize: '14px', marginBottom: '8px' }}>Scroll to explore</p>
        <div style={{
          width: '24px',
          height: '40px',
          border: '2px solid white',
          borderRadius: '20px',
          margin: '0 auto',
          position: 'relative'
        }}>
          <div style={{
            width: '4px',
            height: '8px',
            backgroundColor: 'white',
            borderRadius: '4px',
            margin: '0 auto',
            marginTop: '8px'
          }}></div>
        </div>
      </motion.div>
    </div>
  );
}
