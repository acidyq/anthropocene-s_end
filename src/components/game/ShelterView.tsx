import { useGameStore } from '../../store';
import './ShelterView.css';

export default function ShelterView() {
  const { rooms, survivors } = useGameStore();

  return (
    <div className="shelter-view">
      <div className="shelter-grid">
        {rooms.map((room) => (
          <div
            key={room.id}
            className={`room-tile ${room.type} ${room.operational ? 'operational' : 'offline'}`}
            style={{
              gridColumn: `${room.position.x + 1} / span ${room.size.width}`,
              gridRow: `${room.position.y + 1} / span ${room.size.height}`,
            }}
          >
            <div className="room-header">
              <span className="room-type">{room.type.replace(/_/g, ' ')}</span>
              <span className="room-level">Lv.{room.level}</span>
            </div>
            <div className="room-workers">
              Workers: {room.assignedSurvivors.length}
            </div>
            {!room.operational && <div className="offline-badge">OFFLINE</div>}
          </div>
        ))}

        <div className="grid-overlay">
          {Array.from({ length: 10 }).map((_, row) => (
            <div key={row} className="grid-row">
              {Array.from({ length: 12 }).map((_, col) => (
                <div key={col} className="grid-cell" />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="shelter-sidebar">
        <h3>Survivors ({survivors.length})</h3>
        <div className="survivor-list">
          {survivors.map((survivor) => (
            <div key={survivor.id} className="survivor-card">
              <div className="survivor-name">{survivor.name}</div>
              <div className="survivor-stats">
                <span>❤️ {Math.round(survivor.stats.health)}</span>
                <span>😊 {Math.round(survivor.stats.morale)}</span>
              </div>
              {survivor.assignedRoom && (
                <div className="survivor-assignment">
                  Assigned to room
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
