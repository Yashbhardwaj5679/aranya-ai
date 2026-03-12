import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"

function Plant() {
  return (
    <mesh>
      <coneGeometry args={[1, 2, 32]} />
      <meshStandardMaterial color="green" />
    </mesh>
  )
}

export default function Plant3DViewer() {
  return (
    <div className="h-[300px] w-full">

      <Canvas>

        <ambientLight intensity={0.5} />
        <directionalLight position={[2,2,2]} />

        <Plant />

        <OrbitControls />

      </Canvas>

    </div>
  )
}