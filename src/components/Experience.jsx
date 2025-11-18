import { OrbitControls, Environment } from "@react-three/drei";
import { Kitchen } from "./canvasComponent/Kitchen";

export const Experience = () => {
  return (
    <>
      <hemisphereLight intensity={0.5} color="white" groundColor="black" />
      <Environment
        files="./evening_road_01_2k.hdr"
        ground={{ height: 5, radius: 40, scale: 20 }}
      />

      <OrbitControls autoRotateSpeed={1} zoomSpeed={0.75} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI} />

      <Kitchen position={[0, 0, 7]}/>
    </>
  );
};
