import { useEffect } from 'react';
import { useGameStore } from '../store';
import TopHUD from './game/TopHUD';
import ShelterView from './game/ShelterView';
import BottomBar from './game/BottomBar';
import './Game.css';

export default function Game() {
  const { gameState, advanceTime, updateResource } = useGameStore();

  // Game loop
  useEffect(() => {
    if (gameState.isPaused) return;

    const interval = setInterval(() => {
      const timeStep = 0.1 * gameState.gameSpeed;
      advanceTime(timeStep);

      // Basic resource consumption per hour
      const consumptionRate = timeStep;
      updateResource('food', -0.5 * consumptionRate);
      updateResource('water', -0.6 * consumptionRate);
      updateResource('power', -0.3 * consumptionRate);
      updateResource('heat', -0.4 * consumptionRate);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState.isPaused, gameState.gameSpeed, advanceTime, updateResource]);

  return (
    <div className="game">
      <TopHUD />
      <div className="game-main">
        <ShelterView />
      </div>
      <BottomBar />
    </div>
  );
}
