import React, { useState } from 'react';
import './Contato.css';

function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  });

  const [erros, setErros] = useState({});
  const [sucesso, setSucesso] = useState(false);

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validarCampo = (nome, valor) => {
    const novoErros = { ...erros };

    switch (nome) {
      case 'nome':
        if (valor.trim() === '') {
          novoErros.nome = '❌ Nome é obrigatório';
        } else if (valor.trim().length < 3) {
          novoErros.nome = '❌ Nome deve ter pelo menos 3 caracteres';
        } else {
          delete novoErros.nome;
        }
        break;

      case 'email':
        if (valor.trim() === '') {
          novoErros.email = '❌ E-mail é obrigatório';
        } else if (!regexEmail.test(valor.trim())) {
          novoErros.email = '❌ E-mail inválido (ex: seu.email@exemplo.com)';
        } else {
          delete novoErros.email;
        }
        break;

      case 'mensagem':
        if (valor.trim() === '') {
          novoErros.mensagem = '❌ Mensagem é obrigatória';
        } else if (valor.trim().length < 10) {
          novoErros.mensagem = `❌ Mensagem deve ter pelo menos 10 caracteres (${valor.trim().length}/10)`;
        } else {
          delete novoErros.mensagem;
        }
        break;

      default:
        break;
    }

    setErros(novoErros);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validarCampo(name, value);
  };

  const validarFormulario = () => {
    const novoErros = {};

    if (formData.nome.trim() === '' || formData.nome.trim().length < 3) {
      novoErros.nome = '❌ Nome é obrigatório (mín. 3 caracteres)';
    }

    if (formData.email.trim() === '' || !regexEmail.test(formData.email.trim())) {
      novoErros.email = '❌ E-mail inválido';
    }

    if (formData.mensagem.trim() === '' || formData.mensagem.trim().length < 10) {
      novoErros.mensagem = '❌ Mensagem deve ter pelo menos 10 caracteres';
    }

    setErros(novoErros);
    return Object.keys(novoErros).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validarFormulario()) {
      console.log('✅ Formulário válido! Dados:', formData);
      setSucesso(true);
      setFormData({ nome: '', email: '', mensagem: '' });

      setTimeout(() => setSucesso(false), 5000);
    }
  };

  return (
    <div className="conteudo-contato">
      <h1>📧 Entre em Contato</h1>
      <p>Tem dúvidas ou sugestões? Envie uma mensagem para nós!</p>

      {sucesso && (
        <div className="mensagem-sucesso visivel">
          ✅ Mensagem enviada com sucesso! Obrigado por entrar em contato.
        </div>
      )}

      <form className="formulario-contato" onSubmit={handleSubmit} noValidate>
        <div className="grupo-formulario">
          <label htmlFor="nome">
            Nome <span className="obrigatorio">*</span>
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Digite seu nome completo"
            value={formData.nome}
            onChange={handleChange}
            className={erros.nome ? 'erro' : ''}
          />
          {erros.nome && <div className="mensagem-erro visivel">{erros.nome}</div>}
        </div>

        <div className="grupo-formulario">
          <label htmlFor="email">
            E-mail <span className="obrigatorio">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="seu.email@exemplo.com"
            value={formData.email}
            onChange={handleChange}
            className={erros.email ? 'erro' : ''}
          />
          {erros.email && <div className="mensagem-erro visivel">{erros.email}</div>}
        </div>

        <div className="grupo-formulario">
          <label htmlFor="mensagem">
            Mensagem <span className="obrigatorio">*</span>
          </label>
          <textarea
            id="mensagem"
            name="mensagem"
            placeholder="Digite sua mensagem (mínimo 10 caracteres)"
            value={formData.mensagem}
            onChange={handleChange}
            className={erros.mensagem ? 'erro' : ''}
          />
          {erros.mensagem && <div className="mensagem-erro visivel">{erros.mensagem}</div>}
        </div>

        <button 
          type="submit" 
          className="botao-enviar"
          disabled={Object.keys(erros).length > 0}
        >
          Enviar Mensagem
        </button>
      </form>
    </div>
  );
}

export default Contato;