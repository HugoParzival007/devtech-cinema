document.addEventListener('DOMContentLoaded', function() {
    const sessaoSelect = document.getElementById('sessao');
    
    // Carrega dados necessários
    const sessoes = loadData('sessoes');
    const filmes = loadData('filmes');
    
    // Popula o select de sessões
    sessoes.forEach(sessao => {
        const filme = filmes.find(f => f.id == sessao.filmeId);
        if (filme) {
            const dataHora = new Date(sessao.dataHora).toLocaleString('pt-BR');
            const option = document.createElement('option');
            option.value = sessao.id;
            option.textContent = `${filme.titulo} - ${dataHora}`;
            sessaoSelect.appendChild(option);
        }
    });

    // Verifica se uma sessão foi passada via URL e a pré-seleciona
    const urlParams = new URLSearchParams(window.location.search);
    const sessaoIdFromUrl = urlParams.get('sessaoId');
    if (sessaoIdFromUrl) {
        sessaoSelect.value = sessaoIdFromUrl; // [cite: 63]
    }

    // Listener para o formulário de venda
    document.getElementById('form-ingresso').addEventListener('submit', function(event) {
        event.preventDefault();

        const ingresso = {
            id: Date.now(),
            sessaoId: document.getElementById('sessao').value,
            cliente: document.getElementById('cliente').value,
            cpf: document.getElementById('cpf').value,
            assento: document.getElementById('assento').value,
            pagamento: document.getElementById('pagamento').value
        };

        const ingressos = loadData('ingressos');
        ingressos.push(ingresso);
        saveData('ingressos', ingressos); // [cite: 57]

        const alertContainer = document.getElementById('alert-container');
        alertContainer.innerHTML = '<div class="alert alert-success" role="alert">Venda confirmada com sucesso!</div>';
        document.getElementById('form-ingresso').reset();
        
        // Redireciona para a página de sessões após a compra
        setTimeout(() => {
            window.location.href = 'sessoes.html';
        }, 2000);
    });
});