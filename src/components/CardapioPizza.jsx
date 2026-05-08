import React from 'react';
import './CardapioPizza.css';

function CardapioPizza({ onAdicionarPizza }) {
  const pizzas = [
    {
      id: 1,
      sabor: 'Calabresa',
      descricao: 'Calabresa + Cebola',
      preco: 45,
      imagem: 'https://placehold.co/200x200?text=Calabresa'
    },
    {
      id: 2,
      sabor: 'Margherita',
      descricao: 'Mussarela + Tomate + Manjericão',
      preco: 50,
      imagem: 'https://placehold.co/200x200?text=Margherita'
    },
    {
      id: 3,
      sabor: 'Frango com Catupiry',
      descricao: 'Frango + Catupiry Original',
      preco: 55,
      imagem: 'https://placehold.co/200x200?text=Frango'
    }
  ];

  return (
    <div className="cardapio-container">
      <h1>Escolha sua Pizza</h1>
      <div className="grade-de-pizzas">
        {pizzas.map(pizza => (
          <article key={pizza.id} className="cartao-pizza">
            <img src={pizza.imagem} alt={pizza.sabor} />
            <h2>{pizza.sabor}</h2>
            <p>{pizza.descricao}</p>
            <p className="preco">R$ {pizza.preco},00</p>
            <button 
              className="botao-pedir"
              onClick={() => onAdicionarPizza(pizza.sabor, pizza.preco)}
            >
              Pedir Agora
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

export default CardapioPizza;