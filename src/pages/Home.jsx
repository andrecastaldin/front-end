import React from 'react';
import CardapioPizza from '../components/CardapioPizza';
import Carrinho from '../components/Carrinho';
import { useCarrinho } from '../hooks/useCarrinho';

function Home() {
  const { 
    carrinho, 
    adicionarPizza, 
    removerPizza, 
    calcularTotal, 
    limparCarrinho 
  } = useCarrinho();

  return (
    <div className="home">
      <CardapioPizza onAdicionarPizza={adicionarPizza} />
      <Carrinho 
        carrinho={carrinho}
        onRemover={removerPizza}
        onLimpar={limparCarrinho}
        total={calcularTotal()}
      />
    </div>
  );
}

export default Home;