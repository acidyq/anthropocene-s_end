import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store';
import { initializeNewGame } from '../systems/gameInitializer';
import './MainMenu.css';

export default function MainMenu() {
  const navigate = useNavigate();
  const [shelterName, setShelterName] = useState('Shelter Alpha');
  const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'hard' | 'survival'>(
    'normal'
  );
  const newGame = useGameStore((state) => state.newGame);

  const handleNewGame = () => {
    newGame(shelterName, difficulty);
    initializeNewGame(useGameStore.getState());
    navigate('/game');
  };

  const handleLoadGame = () => {
    navigate('/game');
  };

  return (
    <div className="main-menu">
      <div className="menu-content">
        <h1 className="title">Anthropocene\'s End</h1>
        <p className="subtitle">Nuclear Winter · Survival Management</p>

        <div className="menu-panel">
          <h2>New Game</h2>
          <div className="form-group">
            <label htmlFor="shelter-name">Shelter Name:</label>
            <input
              id="shelter-name"
              type="text"
              value={shelterName}
              onChange={(e) => setShelterName(e.target.value)}
              maxLength={30}
            />
          </div>

          <div className="form-group">
            <label htmlFor="difficulty">Difficulty:</label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value as typeof difficulty)
              }
            >
              <option value="easy">Easy - Learning the Ropes</option>
              <option value="normal">Normal - The Long Winter</option>
              <option value="hard">Hard - Against All Odds</option>
              <option value="survival">Survival - No Hope</option>
            </select>
          </div>

          <button className="btn-primary" onClick={handleNewGame}>
            Start New Game
          </button>
        </div>

        <div className="menu-buttons">
          <button onClick={handleLoadGame}>Continue Last Game</button>
          <button disabled>Settings</button>
        </div>

        <div className="version-info">
          <p>MVP v0.1.0</p>
          <p className="warning-text">
            Success is not prosperity. Success is survival.
          </p>
        </div>
      </div>
    </div>
  );
}
