import { useNavigate } from "react-router-dom";
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-brand">
          <h2>⚔️ La Gran Subasta de Westeros</h2>
        </div>

        <ul className="navbar-links">
          <li><button onClick={() => navigate("/")}>Inicio</button></li>
          <li><button onClick={() => navigate("/catalog")}>Subastas</button></li>
          <li><button onClick={() => navigate("/perfil")}>Perfil</button></li>
        </ul>

        <div className="navbar-actions">
          <button className="btn-secondary">Iniciar Sesión</button>
          <button className="btn-primary">Registrarse</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar