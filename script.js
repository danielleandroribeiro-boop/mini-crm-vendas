const formulario = document.getElementById('form-cliente');
const listaClientes = document.getElementById('lista-clientes');

// 1. Tenta buscar os clientes salvos no navegador. Se não tiver nada, começa com uma lista vazia []
let clientes = JSON.parse(localStorage.getItem('meus_clientes')) || [];

function atualizarResumo(valorTotal) {
    const comissaoTotal = valorTotal * 0.0320; // 3.20%
    const parcelaMes1 = valorTotal * 0.008;   // 0.80%
    const parcelaMes2 = valorTotal * 0.0065;  // 0.65%
    const parcelaMes3 = valorTotal * 0.0065;  // 0.65%
    const parcelaMes8 = valorTotal * 0.0060;  // 0.60%
    const parcelaMes12 = valorTotal * 0.0050; // 0.50%

    document.getElementById('total-vendas').textContent = valorTotal.toFixed(2);
    document.getElementById('total-comissao').textContent = comissaoTotal.toFixed(2);
    document.getElementById('mes-1').textContent = parcelaMes1.toFixed(2);
    document.getElementById('mes-2').textContent = parcelaMes2.toFixed(2);
    document.getElementById('mes-3').textContent = parcelaMes3.toFixed(2);
    document.getElementById('mes-8').textContent = parcelaMes8.toFixed(2);
    document.getElementById('mes-12').textContent = parcelaMes12.toFixed(2);
}

// 2. Função que desenha toda a lista na tela e soma os valores a partir da memória salva
function renderizarTela() {
    listaClientes.innerHTML = ''; // Limpa a lista visual para não duplicar
    let somaTotal = 0;

    // Passa por cada cliente salvo dentro do Array 'clientes'
    clientes.forEach(function(cliente, index) {
        const novoItem = document.createElement('li');
        const comissaoIndividual = cliente.valor * 0.032; // 3.20%
        novoItem.textContent = `${cliente.nome} - Tel: ${cliente.telefone} - Carta/Valor: R$ ${cliente.valor.toFixed(2)} - Comissão: R$ ${comissaoIndividual.toFixed(2)}`;
        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = 'Excluir';
        botaoExcluir.onclick = function() {
            clientes.splice(index, 1);
            localStorage.setItem('meus_clientes', JSON.stringify(clientes));
            renderizarTela();
        };
        novoItem.appendChild(botaoExcluir);
        listaClientes.appendChild(novoItem);

        somaTotal = somaTotal + cliente.valor;
    });

    atualizarResumo(somaTotal);
}

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const valor = Number(document.getElementById('valor').value);

    // 3. Cria um Objeto representando o novo cliente e empurra (push) para dentro da lista
    const novoCliente = {
        nome: nome,
        telefone: telefone,
        valor: valor
    };
    clientes.push(novoCliente);

    // 4. Salva a lista atualizada na memória permanente do navegador
    localStorage.setItem('meus_clientes', JSON.stringify(clientes));

    // 5. Atualiza a tela e limpa o formulário
    renderizarTela();
    formulario.reset();
});

// 6. Assim que a página abre, desenha na tela o que já estava salvo antes
renderizarTela();