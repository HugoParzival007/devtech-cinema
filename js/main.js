// Função para carregar o navbar em todas as páginas
document.addEventListener("DOMContentLoaded", function() {
  fetch('shared/navbar.html')
    .then(response => response.text())
    .then(data => {
      // Insere o navbar no elemento com id="navbar-container"
      document.getElementById('navbar-container').innerHTML = data;
    });
});