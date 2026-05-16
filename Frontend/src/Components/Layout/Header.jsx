import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <header className="header">
      <Navbar />
      <div className="user-actions">
        <button onClick={handleLogout} className="submitButton" style={{width: 'auto', padding: '0.5rem 1rem'}}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
