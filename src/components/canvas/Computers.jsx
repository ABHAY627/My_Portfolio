import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Computers = ({ isMobile }) => {
  const computer = useGLTF("./public/desktop_pc/scene.gltf");

  return (
    <mesh>
      <hemisphereLight intensity={1.2} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}  
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <ambientLight intensity={0.7} /> {/* Increased overall brightness */}
      <pointLight intensity={1.2} position={[0, 2, 5]} color="#ffffff" /> {/* Main display light */}
      <pointLight intensity={1.5} position={[0, -1, 2]} color="#ffffff" /> {/* Keyboard specific */}
      <pointLight intensity={1.2} position={[-3, 0, 3]} color="#ffffff" /> {/* Left speaker */}
      <pointLight intensity={1.2} position={[3, 0, 3]} color="#ffffff" /> {/* Right speaker */}
      <pointLight intensity={1.3} position={[-2, 1, 2]} color="#ffffff" /> {/* CPU case left */}
      <pointLight intensity={1.3} position={[2, 1, 2]} color="#ffffff" /> {/* CPU case right */}
      <pointLight intensity={0.5} position={[2, 1, 3]} color="#ff00ff" /> {/* RGB accent right */}
      <pointLight intensity={0.5} position={[-2, 1, 3]} color="#00ffff" /> {/* RGB accent left */}
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.7 : 0.75}
        position={isMobile ? [0, -3, -2.2] : [0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Add a listener for changes to the screen size
    const mediaQuery = window.matchMedia("(max-width: 500px)");

    // Set the initial value of the `isMobile` state variable
    setIsMobile(mediaQuery.matches);

    // Define a callback function to handle changes to the media query
    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    // Add the callback function as a listener for changes to the media query
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    // Remove the listener when the component is unmounted
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      frameloop='demand'
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;