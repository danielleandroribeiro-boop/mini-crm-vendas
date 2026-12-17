const formulario = document.getElementById('form-cliente');
const colContatado = document.getElementById('col-contatado');
const colQualificacao = document.getElementById('col-qualificacao');
const colNegociacao = document.getElementById('col-negociacao');
const colVendaConcluida = document.getElementById('col-venda-concluida');
const campoBusca = document.getElementById('campo-busca');

// 1. Tenta buscar os clientes salvos no navegador. Se não tiver nada, começa com uma lista vazia []
let clientes = JSON.parse(localStorage.getItem('meus_clientes')) || [];
let indiceArrastado = null;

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
    
    let somaTotal = 0;
    let qtdContatado = 0, valorContatado = 0;
    let qtdQualificacao = 0, valorQualificacao = 0;
    let qtdNegociacao = 0, valorNegociacao = 0;
    let qtdVendaConcluida = 0, valorVendaConcluida = 0;

    colContatado.innerHTML = '';
    colQualificacao.innerHTML = '';
    colNegociacao.innerHTML = '';
    colVendaConcluida.innerHTML = '';

    const termoBusca = campoBusca.value.toLowerCase();
    const clientesFiltrados = clientes.filter(function(cliente) {
        return cliente.nome.toLowerCase().includes(termoBusca);
    });

    // Passa por cada cliente salvo dentro do Array 'clientes'
    clientesFiltrados.forEach(function(cliente, index) {
        const novoItem = document.createElement('li');
        novoItem.draggable = true;
        novoItem.ondragstart = function() {
            indiceArrastado = clientes.indexOf(cliente);
        };
        const comissaoIndividual = cliente.valor * 0.032; // 3.20%
        novoItem.textContent = `[${cliente.status}] ${cliente.nome} (${cliente.bem})- Tel: ${cliente.telefone} - Carta/Valor: R$ ${cliente.valor.toFixed(2)} - Comissão: R$ ${comissaoIndividual.toFixed(2)}`;
        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = 'Excluir';
        botaoExcluir.onclick = function() {
            clientes.splice(index, 1);
            localStorage.setItem('meus_clientes', JSON.stringify(clientes));
            renderizarTela();
        };
        novoItem.appendChild(botaoExcluir);

        if (cliente.status === 'Contatado') {
            colContatado.appendChild(novoItem);
            qtdContatado++;
            valorContatado += cliente.valor;
        } else if (cliente.status === 'Qualificação') {
            colQualificacao.appendChild(novoItem);
            qtdQualificacao++;
            valorQualificacao += cliente.valor;
        } else if (cliente.status === 'Em Negociação') {
            colNegociacao.appendChild(novoItem);
            qtdNegociacao++;
            valorNegociacao += cliente.valor;
        } else if (cliente.status === 'Venda Concluída') {
            colVendaConcluida.appendChild(novoItem);
            qtdVendaConcluida++;
            valorVendaConcluida += cliente.valor;
        }

        if (cliente.status === 'Venda Concluída') {
            somaTotal = somaTotal + cliente.valor;
        }
    });

    atualizarResumo(somaTotal);

    document.getElementById('qtd-contatado').textContent = qtdContatado;
    document.getElementById('val-contatado').textContent = valorContatado.toFixed(2);
    document.getElementById('qtd-qualificacao').textContent = qtdQualificacao;
    document.getElementById('val-qualificacao').textContent = valorQualificacao.toFixed(2);
    document.getElementById('qtd-negociacao').textContent = qtdNegociacao;
    document.getElementById('val-negociacao').textContent = valorNegociacao.toFixed(2);
    document.getElementById('qtd-venda-concluida').textContent = qtdVendaConcluida;
    document.getElementById('val-venda-concluida').textContent = valorVendaConcluida.toFixed(2);
}

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const bem = document.getElementById('bem').value;
    const valor = Number(document.getElementById('valor').value);
    const status = document.getElementById('status').value;

    // 3. Cria um Objeto representando o novo cliente e empurra (push) para dentro da lista
    const novoCliente = {
        nome: nome,
        telefone: telefone,
        bem: bem,
        valor: valor,
        status: status
    };
    clientes.push(novoCliente);

    // 4. Salva a lista atualizada na memória permanente do navegador
    localStorage.setItem('meus_clientes', JSON.stringify(clientes));

    // 5. Atualiza a tela e limpa o formulário
    renderizarTela();
    formulario.reset();
});

campoBusca.addEventListener('input', renderizarTela); // Atualiza a tela sempre que o usuário digitar algo no campo de busca

function configurarColuna(coluna, novoStatus) {
    coluna.addEventListener('dragover', function(evento) {
        evento.preventDefault();
    });

    coluna.addEventListener('drop', function(evento) {
        evento.preventDefault();
        if (indiceArrastado !== null) {
            clientes[indiceArrastado].status = novoStatus;
            localStorage.setItem('meus_clientes', JSON.stringify(clientes));
            indiceArrastado = null;
            renderizarTela();
            
        }
    });
}

configurarColuna(colContatado, 'Contatado');
configurarColuna(colQualificacao, 'Qualificação');
configurarColuna(colNegociacao, 'Em Negociação');
configurarColuna(colVendaConcluida, 'Venda Concluída');

// 6. Assim que a página abre, desenha na tela o que já estava salvo antes
renderizarTela();