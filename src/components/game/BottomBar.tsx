import { useGameStore } from '../../store';
import './BottomBar.css';

export default function BottomBar() {
  const { gameState, togglePause, setGameSpeed, eventLog } = useGameStore();

  return (
    <div className="bottom-bar">
      <div className="event-log">
        <div className="event-log-content">
          {eventLog.slice(-5).map((entry, index) => (
            <div key={index} className="log-entry">
              <span className="log-time">
                [{new Date(entry.timestamp).toLocaleTimeString()}]
              </span>
              <span className="log-message">{entry.message}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="controls">
        <button
          className={`control-btn ${gameState.isPaused ? 'paused' : ''}`}
          onClick={togglePause}
        >
          {gameState.isPaused ? '▶️ Play' : '⏸️ Pause'}
        </button>

        <div className="speed-controls">
          <button
            className={`speed-btn ${gameState.gameSpeed === 1 ? 'active' : ''}`}
            onClick={() => setGameSpeed(1)}
          >
            1x
          </button>
          <button
            className={`speed-btn ${gameState.gameSpeed === 2 ? 'active' : ''}`}
            onClick={() => setGameSpeed(2)}
          >
            2x
          </button>
          <button
            className={`speed-btn ${gameState.gameSpeed === 3 ? 'active' : ''}`}
            onClick={() => setGameSpeed(3)}
          >
            3x
          </button>
        </div>

        <div className="time-display">
          Day {gameState.daysPassed} · {Math.floor(gameState.gameTime % 24)}:
          {String(Math.floor((gameState.gameTime % 1) * 60)).padStart(2, '0')}
        </div>
      </div>
    </div>
  );
}
