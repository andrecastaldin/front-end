document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('root');
    
    const container = document.createElement('div');
    container.className = 'container';
    
    const title = document.createElement('h1');
    title.textContent = '✅ Tudo funcionando!';
    
    const button = document.createElement('button');
    button.textContent = 'Clique aqui';
    button.addEventListener('click', () => {
        alert('JavaScript está funcionando! 🎉');
    });
    
    container.appendChild(title);
    container.appendChild(button);
    root.appendChild(container);
});