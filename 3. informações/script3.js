
const btnSimular = document.getElementById('btn-simular-acao');
const chatStream = document.getElementById('chat-stream');

if (btnSimular && chatStream) {
    btnSimular.addEventListener('click', () => {
       
        btnSimular.disabled = true;
        btnSimular.innerText = "Analisando dados...";

       
        const loadingMsg = document.createElement('p');
        loadingMsg.className = 'bot-msg';
        loadingMsg.innerHTML = '<strong>[Nexus-CEO]:</strong> <i>Processando matriz de otimização de suprimentos...</i>';
        chatStream.appendChild(loadingMsg);
        chatStream.scrollTop = chatStream.scrollHeight;

       
        setTimeout(() => {
            loadingMsg.remove(); 

            const successMsg = document.createElement('p');
            successMsg.style.color = '#10b981'; 
            successMsg.innerHTML = '<strong>[Nexus-CEO]:</strong> Reorganização concluída! Calendário da equipe sincronizado via OKRs, rotas de entrega recalculadas e gargalo de 14% mitigado com sucesso.';
            
            chatStream.appendChild(successMsg);
            chatStream.scrollTop = chatStream.scrollHeight;

            btnSimular.innerText = "Simulação Concluída";
            btnSimular.style.backgroundColor = '#10b981';
        }, 1500);
    });
}

const dadosDashboard = {
    ano: {
        faturamento: [12000, 15000, 18000, 14000, 22000, 26000, 23000, 28000, 35000, 32000, 40000, 45000],
        labelsLinha: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        categorias: [55000, 42000, 25500, 20000],
        cards: {
            vendas: "R$ 142.500,00",
            clientes: "+348",
            conversao: "4.8%"
        }
    },
    trimestre: {
        faturamento: [32000, 40000, 45000],
        labelsLinha: ['Outubro', 'Novembro', 'Dezembro'],
        categorias: [18000, 15000, 9000, 5000],
        cards: {
            vendas: "R$ 47.000,00",
            clientes: "+112",
            conversao: "5.2%"
        }
    }
};

const txtTotalVendas = document.getElementById('txt-total-vendas');
const txtNovosClientes = document.getElementById('txt-novos-clientes');
const txtTaxaConversao = document.getElementById('txt-taxa-conversao');


let graficoLinhaInstance = null;
let graficoPizzaInstance = null;


const coresDashboard = {
    primary: '#6366f1',     
    accent: '#10b981',       
    blue: '#38bdf8',         
    purple: '#c084fc',       
    gridColor: 'rgba(255, 255, 255, 0.05)',
    textColor: '#94a3b8'     
};


function renderizarDashboard(periodo) {
    const dados = dadosDashboard[periodo];

    
    if (txtTotalVendas && txtNovosClientes && txtTaxaConversao) {
        txtTotalVendas.innerText = dados.cards.vendas;
        txtNovosClientes.innerText = dados.cards.clientes;
        txtTaxaConversao.innerText = dados.cards.conversao;
    }

    
    const ctxLinha = document.getElementById('graficoLinha').getContext('2d');
    
    if (graficoLinhaInstance) {
       
        graficoLinhaInstance.data.labels = dados.labelsLinha;
        graficoLinhaInstance.data.datasets[0].data = dados.faturamento;
        graficoLinhaInstance.update();
    } else {
        
        graficoLinhaInstance = new Chart(ctxLinha, {
            type: 'line',
            data: {
                labels: dados.labelsLinha,
                datasets: [{
                    label: 'Faturamento (R$)',
                    data: dados.faturamento,
                    borderColor: coresDashboard.primary,
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4, 
                    pointBackgroundColor: coresDashboard.primary
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false } 
                },
                scales: {
                    x: {
                        grid: { color: coresDashboard.gridColor },
                        ticks: { color: coresDashboard.textColor }
                    },
                    y: {
                        grid: { color: coresDashboard.gridColor },
                        ticks: { color: coresDashboard.textColor }
                    }
                }
            }
        });
    }

    
    const ctxPizza = document.getElementById('graficoPizza').getContext('2d');

    if (graficoPizzaInstance) {
        
        graficoPizzaInstance.data.datasets[0].data = dados.categorias;
        graficoPizzaInstance.update();
    } else {
        
        graficoPizzaInstance = new Chart(ctxPizza, {
            type: 'doughnut',
            data: {
                labels: ['Nexus-CEO SaaS', 'Módulos Avançados', 'Consultoria Básica', 'Suporte Corporativo'],
                datasets: [{
                    data: dados.categorias,
                    backgroundColor: [
                        coresDashboard.primary,
                        coresDashboard.accent,
                        coresDashboard.blue,
                        coresDashboard.purple
                    ],
                    borderWidth: 0 
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#f8fafc',
                            font: { size: 11 },
                            padding: 15
                        }
                    }
                },
                cutout: '70%' 
            }
        });
    }
}


function filtrarDados(periodo) {
    
    const botoes = document.querySelectorAll('.btn-filter');
    botoes.forEach(btn => btn.classList.remove('active'));
    
    
    const botaoClicado = event.currentTarget;
    if (botaoClicado) {
        botaoClicado.classList.add('active');
    }

    
    renderizarDashboard(periodo);
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarDashboard('ano');
});