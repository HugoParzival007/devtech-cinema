/**
 * Salva dados no localStorage.
 * @param {string} key A chave para salvar os dados.
 * @param {any} data Os dados a serem salvos (serão convertidos para JSON).
 */
function saveData(key, data) {
  // Converte o array de objetos para uma string JSON e salva
  localStorage.setItem(key, JSON.stringify(data));
}

/**
 * Carrega dados do localStorage.
 * @param {string} key A chave dos dados a serem carregados.
 * @returns {any[]} Retorna um array de dados ou um array vazio se nada for encontrado.
 */
function loadData(key) {
  const data = localStorage.getItem(key);
  // Se houver dados, converte de JSON para objeto, senão retorna um array vazio
  return data ? JSON.parse(data) : [];
}