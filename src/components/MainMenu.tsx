import { useNavigate } from 'react-router-dom';

export default function MainMenu() {
  const navigate = useNavigate();
  
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '2rem'
    }}>
      <h1 style={{fontSize: '3rem', color: '#4a9eff'}}>Anthropocene's End</h1>
      <p>Nuclear Winter · Survival Management</p>
      <button
        onClick={() => navigate('/game')}
        style={{padding: '1rem 2rem', fontSize: '1.2rem'}}
      >
        Start New Game
      </button>
      <p style={{marginTop: '3rem', fontSize: '0.9rem', fontStyle: 'italic', color: '#ffaa44'}}>
        Success is not prosperity. Success is survival.
      </p>
    </div>
  );
}
