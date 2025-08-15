import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import RotatingGlobe from './RotatingGlobe';
import { cities } from './cities';
import './index.css';

export default function App() {
  const [selected, setSelected] = useState(null);

  function pickRandom() {
    const i = Math.floor(Math.random() * cities.length);
    setSelected(cities[i]);
  }

  return (
    <div className="app">
      <div className="canvas-wrap">
        <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 3, 5]} intensity={1} />
          <RotatingGlobe selectedCity={selected} />
        </Canvas>
      </div>

      <aside className="sidebar">
        <h1>Random Travel Idea</h1>
        <button onClick={pickRandom}>Get Travel Idea</button>

        {selected ? (
          <div className="info">
            <h2>{selected.name}</h2>
            <p>{selected.info}</p>
            <p><strong>Lat:</strong> {selected.lat}, <strong>Lon:</strong> {selected.lon}</p>
          </div>
        ) : (
          <p>Click the button to get a random city.</p>
        )}

        <hr />

      </aside>
    </div>
  );
}
