import React, { useState } from 'react';
import Modal from './Modal';
import './Carrinho.css';

function Carrinho({ carrinho, onRemover, onLimpar, total }) {
  const [modalAberto, setModalAberto] = useState(false);

  const abrirModal = () => {
    if (carrinho.length === 0) {
      alert('Adicione pizzas ao carrinho antes de finalizar!');
      return;
    }
    setModalAberto(true);
  };

  const fecharModal = () => {
    setModalAberto(false);
  };

  const confirmarPedido = () => {
    alert(`Pedido confirmado! Total: R$ ${total.toFixed(2)}\nObrigado por sua compra!`);
    onLimpar();
    fecharModal();
  };

  return (
    <>
      <div id="carrinho-container" className="carrinho-container">
        <h2>Carrinho</h2>
        
        {carrinho.length === 0 ? (
          <p className="carrinho-vazio">Nenhuma pizza no carrinho</p>
        ) : (
          <ul id="lista-carrinho" className="lista-carrinho">
            {carrinho.map(item => (
              <li key={item.id} className="item-carrinho">
                <span>{item.sabor} — R$ {item.preco}</span>
                <button 
                  className="botao-remover"
                  onClick={() => onRemover(item.id)}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        )}
        
        <p id="total" className="total">
          Total: R$ {total.toFixed(2)}
        </p>
        
        <button 
          id="btn-finalizar" 
          className="botao-finalizar"
          disabled={carrinho.length === 0}
          onClick={abrirModal}
        >
          Finalizar Pedido
        </button>
      </div>

      {modalAberto && (
        <Modal 
          carrinho={carrinho}
          total={total}
          onConfirmar={confirmarPedido}
          onFechar={fecharModal}
        />
      )}
    </>
  );
}

export default Carrinho;