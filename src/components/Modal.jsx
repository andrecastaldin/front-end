import React from 'react';
import './Modal.css';

function Modal({ carrinho, total, onConfirmar, onFechar }) {
  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-conteudo" onClick={(e) => e.stopPropagation()}>
        <h2>📋 Resumo do Pedido</h2>
        
        <ul className="lista-resumo">
          {carrinho.map(item => (
            <li key={item.id} className="item-resumo">
              {item.sabor} — R$ {item.preco}
            </li>
          ))}
        </ul>
        
        <p className="total-resumo">
          Total: R$ {total.toFixed(2)}
        </p>
        
        <div className="modal-botoes">
          <button 
            className="botao-confirmar"
            onClick={onConfirmar}
          >
            Confirmar Pedido
          </button>
          <button 
            className="botao-fechar"
            onClick={onFechar}
          >
            Fechar Modal
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;