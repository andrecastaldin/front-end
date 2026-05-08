import { useState, useEffect } from 'react';

const CHAVE_CARRINHO = 'carrinho_pizzaria';

export function useCarrinho() {
  const [carrinho, setCarrinho] = useState([]);
  const [carregado, setCarregado] = useState(false);

  // Carrega o carrinho do localStorage ao montar o componente
  useEffect(() => {
    const carrinhoSalvo = localStorage.getItem(CHAVE_CARRINHO);
    
    if (carrinhoSalvo) {
      try {
        const dados = JSON.parse(carrinhoSalvo);
        setCarrinho(dados);
        console.log('✅ Carrinho carregado do localStorage:', dados);
      } catch (erro) {
        console.error('❌ Erro ao carregar carrinho:', erro);
        setCarrinho([]);
      }
    }
    
    setCarregado(true);
  }, []);

  // Salva o carrinho no localStorage sempre que muda
  useEffect(() => {
    if (carregado) {
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
      console.log('✅ Carrinho salvo no localStorage');
    }
  }, [carrinho, carregado]);

  // Adiciona uma pizza ao carrinho
  const adicionarPizza = (sabor, preco) => {
    const novaPizza = {
      id: Date.now() + Math.random(),
      sabor,
      preco: Number(preco)
    };
    
    setCarrinho([...carrinho, novaPizza]);
    console.log('🍕 Pizza adicionada:', novaPizza);
  };

  // Remove uma pizza do carrinho pelo ID
  const removerPizza = (id) => {
    setCarrinho(carrinho.filter(item => item.id !== id));
    console.log('🗑️ Pizza removida, ID:', id);
  };

  // Calcula o total do carrinho
  const calcularTotal = () => {
    return carrinho.reduce((soma, item) => soma + item.preco, 0);
  };

  // Limpa o carrinho completamente
  const limparCarrinho = () => {
    setCarrinho([]);
    console.log('🧹 Carrinho limpo');
  };

  return {
    carrinho,
    adicionarPizza,
    removerPizza,
    calcularTotal,
    limparCarrinho,
    carregado
  };
}