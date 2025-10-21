document.getElementById('form-filme').addEventListener('submit', function(event) {
  event.preventDefault(); // Impede o envio padrão do formulário

  const filme = {
    id: Date.now(), // ID único baseado no timestamp
    titulo: document.getElementById('titulo').value,
    descricao: document.getElementById('descricao').value,
    genero: document.getElementById('genero').value,
    classificacao: document.getElementById('classificacao').value,
    duracao: document.getElementById('duracao').value,
    dataEstreia: document.getElementById('dataEstreia').value
  };

  // Carrega os filmes existentes do localStorage
  const filmes = loadData('filmes');
  
  // Adiciona o novo filme ao array
  filmes.push(filme);
  
  // Salva o array atualizado de volta no localStorage
  saveData('filmes', filmes); // [cite: 32]

  // Feedback para o usuário
  const alertContainer = document.getElementById('alert-container');
  alertContainer.innerHTML = '<div class="alert alert-success" role="alert">Filme salvo com sucesso!</div>';
  
  // Limpa o formulário
  document.getElementById('form-filme').reset();

  // Remove o alerta após 3 segundos
  setTimeout(() => {
    alertContainer.innerHTML = '';
  }, 3000);
});