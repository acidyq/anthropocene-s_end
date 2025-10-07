import { useGameStore } from '../../store';
import './TopHUD.css';

export default function TopHUD() {
  const { resources, resourceCapacity, currencies, morale, gameState, worldConditions } =
    useGameStore();

  return (
    <div className="top-hud">
      <div className="hud-section shelter-info">
        <h2>{gameState.shelterName}</h2>
        <div className="day-counter">Day {gameState.daysPassed}</div>
      </div>

      <div className="hud-section resources">
        <div className="resource-group">
          <div className="resource-item">
            <span className="resource-icon">🍄</span>
            <span className="resource-value">
              {Math.round(resources.food)}/{resourceCapacity.food}
            </span>
            <span className="resource-label">Food</span>
          </div>
          <div className="resource-item">
            <span className="resource-icon">💧</span>
            <span className="resource-value">
              {Math.round(resources.water)}/{resourceCapacity.water}
            </span>
            <span className="resource-label">Water</span>
          </div>
          <div className="resource-item">
            <span className="resource-icon">⚡</span>
            <span className="resource-value">
              {Math.round(resources.power)}/{resourceCapacity.power}
            </span>
            <span className="resource-label">Power</span>
          </div>
          <div className="resource-item">
            <span className="resource-icon">🔥</span>
            <span className="resource-value">
              {Math.round(resources.heat)}/{resourceCapacity.heat}
            </span>
            <span className="resource-label">Heat</span>
          </div>
          <div className="resource-item">
            <span className="resource-icon">😐</span>
            <span className="resource-value">{Math.round(morale)}%</span>
            <span className="resource-label">Morale</span>
          </div>
        </div>
      </div>

      <div className="hud-section currencies">
        <div className="currency-item">
          <span className="currency-icon">⭐</span>
          <span className="currency-value">{currencies.favor}</span>
          <span className="currency-label">Favor</span>
        </div>
        <div className="currency-item">
          <span className="currency-icon">🔩</span>
          <span className="currency-value">{currencies.salvage}</span>
          <span className="currency-label">Salvage</span>
        </div>
        <div className="currency-item">
          <span className="currency-icon">💎</span>
          <span className="currency-value">{currencies.preciousMetals}</span>
          <span className="currency-label">Precious</span>
        </div>
        <div className="currency-item">
          <span className="currency-icon">📦</span>
          <span className="currency-value">{currencies.tradeGoods}</span>
          <span className="currency-label">Trade</span>
        </div>
      </div>

      <div className="hud-section world-info">
        <div className="world-stat">
          <span className="world-label">Temp:</span>
          <span className="world-value">{worldConditions.temperature}°C</span>
        </div>
        <div className="world-stat">
          <span className="world-label">Rad:</span>
          <span className="world-value">{worldConditions.radiationLevel}</span>
        </div>
      </div>
    </div>
  );
}
