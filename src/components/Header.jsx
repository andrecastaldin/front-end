import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="cabecalho-principal">
      <h2>🍕 Pizzaria Fatec</h2>
      <nav className="menu">
        <ul>
          <li><Link to="/">Cardápio</Link></li>
          <li><Link to="/">Carrinho</Link></li>
          <li><Link to="/contato">Contato</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;