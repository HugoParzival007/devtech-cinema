document.getElementById('form-sala').addEventListener('submit', function(event) {
  event.preventDefault();

  const sala = {
    id: Date.now(),
    nome: document.getElementById('nomeSala').value,
    capacidade: parseInt(document.getElementById('capacidade').value),
    tipo: document.getElementById('tipo').value
  };

  const salas = loadData('salas');
  salas.push(sala);
  saveData('salas', salas); // [cite: 39]

  const alertContainer = document.getElementById('alert-container');
  alertContainer.innerHTML = '<div class="alert alert-success" role="alert">Sala salva com sucesso!</div>';
  document.getElementById('form-sala').reset();

  setTimeout(() => {
    alertContainer.innerHTML = '';
  }, 3000);
});