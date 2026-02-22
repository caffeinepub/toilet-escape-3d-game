import { Canvas } from '@react-three/fiber';
import { GameScene } from './components/GameScene';
import { GameUI } from './components/GameUI';
import { useGameStore } from './lib/gameStore';
import { useEffect } from 'react';

export default function App() {
  const { resetGame } = useGameStore();

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Canvas
        camera={{ position: [5, 12, 5], fov: 50 }}
        shadows
        className="absolute inset-0"
      >
        <GameScene />
      </Canvas>
      <GameUI />
      <footer className="absolute bottom-4 left-0 right-0 text-center text-xs text-white/60">
        © 2025. Built with love using{' '}
        <a
          href="https://caffeine.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-300 hover:text-purple-200 transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
