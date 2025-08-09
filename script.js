function go(where) {
  alert(`Aqui você seria levado(a) para a página de ${where}.`);
}

// navegação real
document.getElementById('btn-cadastrar').addEventListener('click', () => {
  // abre cadastro começando como "artista" por padrão
  location.href = 'cadastro.html?role=artista';
});
document.getElementById('btn-login').addEventListener('click', () => {
  location.href = 'login.html?role=artista';
});

// CTAs da hero direcionam com a role correta
document.getElementById('cta-artista').addEventListener('click', () => {
  location.href = 'cadastro.html?role=artista';
});
document.getElementById('cta-contratante').addEventListener('click', () => {
  location.href = 'cadastro.html?role=contratante';
});
