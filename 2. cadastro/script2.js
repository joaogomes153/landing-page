document.addEventListener('DOMContentLoaded', () => {
    
    
    const selectPagamento = document.getElementById('metodo-pagamento');
    const detalhesBoleto = document.getElementById('detalhes-boleto');
    const detalhesPix = document.getElementById('detalhes-pix');
    const detalhesCartao = document.getElementById('detalhes-cartao');
    const codigoBoleto = document.getElementById('codigo-boleto');
    const formCadastro = document.getElementById('form-cadastro');

    
    const numeroCartao = document.getElementById('numero-cartao');
    const validadeCartao = document.getElementById('validade-cartao');
    const cvvCartao = document.getElementById('cvv-cartao');

    
    selectPagamento.addEventListener('change', (e) => {
        const opcaoSelecionada = e.target.value;

        
        detalhesBoleto.classList.add('hidden');
        detalhesPix.classList.add('hidden');
        detalhesCartao.classList.add('hidden');

       
        numeroCartao.removeAttribute('required');
        validadeCartao.removeAttribute('required');
        cvvCartao.removeAttribute('required');

        
        if (opcaoSelecionada === 'boleto') {
            detalhesBoleto.classList.remove('hidden');
            
            const boletoGerado = gerarLinhaDigitavelBoleto();
            codigoBoleto.textContent = boletoGerado;

        } else if (opcaoSelecionada === 'pix') {
            detalhesPix.classList.remove('hidden');
        } else if (opcaoSelecionada === 'cartao') {
            detalhesCartao.classList.remove('hidden');
            
            numeroCartao.setAttribute('required', 'true');
            validadeCartao.setAttribute('required', 'true');
            cvvCartao.setAttribute('required', 'true');
        }
    });

    
    function gerarLinhaDigitavelBoleto() {
        let bloco1 = Math.floor(10000 + Math.random() * 90000);
        let bloco2 = Math.floor(10000 + Math.random() * 90000);
        let bloco3 = Math.floor(10000 + Math.random() * 90000);
        let bloco4 = Math.floor(100000 + Math.random() * 900000);
        return `${bloco1}.12345 ${bloco2}.67890 ${bloco3}.11121 3 ${bloco4}00001990`;
    }


    formCadastro.addEventListener('submit', (e) => {
        e.preventDefault();

      
        alert("Parabéns pela compra! Cheque seu e-mail para saber sua senha única e faça o Login na Página Inicial!");

        
        formCadastro.reset();

        
        detalhesBoleto.classList.add('hidden');
        detalhesPix.classList.add('hidden');
        detalhesCartao.classList.add('hidden');
    });

});