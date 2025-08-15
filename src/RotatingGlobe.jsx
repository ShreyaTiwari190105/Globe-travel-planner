import React, { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

// helper: convert lat/lon to 3D cartesian on unit sphere
function latLonToVector3(lat, lon, radius = 1.01) {
  const radLat = THREE.MathUtils.degToRad(lat);
  const radLon = THREE.MathUtils.degToRad(lon);
  const x = Math.cos(radLat) * Math.cos(radLon);
  const y = Math.sin(radLat);
  const z = Math.cos(radLat) * Math.sin(radLon);
  return new THREE.Vector3(x * radius, y * radius, z * radius);
}

function Marker({ lat, lon }) {
  if (lat == null || lon == null) return null;
  const pos = latLonToVector3(lat, lon, 1.02); // a bit above surface
  return (
    <mesh position={[pos.x, pos.y, pos.z]}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshStandardMaterial color="crimson" />
    </mesh>
  );
}

export default function RotatingGlobe({ selectedCity }) {
  const ref = useRef();
  const texture = useLoader(THREE.TextureLoader, '/earth.jpg');

  // rotate continuously
  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += 0.0015; // smooth slow spin
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      {/* small marker for selected city */}
      {selectedCity && <Marker lat={selectedCity.lat} lon={selectedCity.lon} />}
    </group>
  );
}
