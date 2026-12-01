import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'

const PLANT_IMAGE =
  'https://images.pexels.com/photos/355579/pexels-photo-355579.jpeg?auto=compress&cs=tinysrgb&w=1600'

const BotanicalComposition = () => {
  const groupRef = useRef()
  const texture = useTexture(PLANT_IMAGE)

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[5, 10, 7]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        color="#ffffff"
      />
      <pointLight position={[-5, 5, -5]} intensity={0.6} color="#b6c69a" />
      <pointLight position={[5, -5, 5]} intensity={0.4} color="#ffffff" />

      {/* Central botanical plane */}
      <mesh
        castShadow
        receiveShadow
        rotation-y={-0.2}
        userData={{ floatY: 0, speed: 0 }}
      >
        <planeGeometry args={[5.2, 6.4]} />
        <meshStandardMaterial
          map={texture}
          color="#ffffff"
          roughness={0.65}
          metalness={0.05}
          side="double"
        />
      </mesh>

      {/* Floating leaf elements around the center */}
      {[
        { x: -2.6, y: 1.6, z: -1.2, r: 0.4, s: 1.4, sp: 0.9 },
        { x: 2.6, y: -1.4, z: -1.6, r: -0.5, s: 1.1, sp: 1.1 },
        { x: -1.4, y: -2.4, z: -1.0, r: 0.2, s: 0.9, sp: 0.8 },
        { x: 3.2, y: 2.2, z: -2.0, r: -0.3, s: 1.3, sp: 1.0 },
        { x: -3.4, y: -0.8, z: -2.4, r: 0.5, s: 1.0, sp: 0.7 },
      ].map((leaf, i) => (
        <mesh
          key={i}
          position={[leaf.x, leaf.y, leaf.z]}
          rotation={[0, 0, leaf.r]}
          castShadow
          receiveShadow
          userData={{ floatY: leaf.y, speed: leaf.sp }}
        >
          <planeGeometry args={[leaf.s, leaf.s * 1.15]} />
          <meshStandardMaterial
            map={texture}
            color="#ffffff"
            transparent
            opacity={0.85}
            roughness={0.7}
            side="double"
          />
        </mesh>
      ))}
    </group>
  )
}

export const ThreeDPlant = ({ fallback }) => {
  const [error, setError] = useState(false)

  if (error || fallback) {
    return fallback || (
      <div className="relative h-[70vh] w-full bg-forest-500/10 flex items-center justify-center overflow-hidden rounded-none border border-forest-200/30">
        <div className="relative z-10 text-center">
          <div className="w-32 h-48 bg-forest-500/20 border border-forest-300/40 rounded-[40%_60%_70%_50%/front] rotate-6 mx-auto mb-4 animate-pulse" />
          <p className="text-forest-500 font-serif text-xl italic">Botanical composition</p>
        </div>
      </div>
    )
  }

  return (
    <Suspense fallback={fallback || <div className="h-[70vh]" />}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 9], fov: 45 }}
        onError={() => setError(true)}
        className="h-[70vh] w-full block"
      >
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.4}
          dampingFactor={0.1}
        />
        <BotanicalComposition />
      </Canvas>
    </Suspense>
  )
}
