document.addEventListener('DOMContentLoaded', function() {
  const filmeSelect = document.getElementById('filme');
  const salaSelect = document.getElementById('sala');

  // Carrega e popula o select de filmes
  const filmes = loadData('filmes');
  filmes.forEach(filme => {
    const option = document.createElement('option'); // [cite: 13]
    option.value = filme.id;
    option.textContent = filme.titulo;
    filmeSelect.appendChild(option);
  });

  // Carrega e popula o select de salas
  const salas = loadData('salas');
  salas.forEach(sala => {
    const option = document.createElement('option'); // [cite: 13]
    option.value = sala.id;
    option.textContent = `${sala.nome} (${sala.tipo})`;
    salaSelect.appendChild(option);
  });

  // Listener para o formulário
  document.getElementById('form-sessao').addEventListener('submit', function(event) {
    event.preventDefault();

    const sessao = {
      id: Date.now(),
      filmeId: document.getElementById('filme').value,
      salaId: document.getElementById('sala').value,
      dataHora: document.getElementById('dataHora').value,
      preco: parseFloat(document.getElementById('preco').value),
      idioma: document.getElementById('idioma').value,
      formato: document.getElementById('formato').value
    };

    const sessoes = loadData('sessoes');
    sessoes.push(sessao);
    saveData('sessoes', sessoes); // [cite: 48]

    const alertContainer = document.getElementById('alert-container');
    alertContainer.innerHTML = '<div class="alert alert-success" role="alert">Sessão salva com sucesso!</div>';
    document.getElementById('form-sessao').reset();

    setTimeout(() => {
      alertContainer.innerHTML = '';
    }, 3000);
  });
});