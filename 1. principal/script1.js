
document.addEventListener('DOMContentLoaded', () => {

    const btnEntrar = document.querySelector('.header .btn-secondary');
    if (btnEntrar) {
        btnEntrar.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'C:/Users/ProCursos/Desktop/joão/site/4. login/login.html'; // Redireciona para a página de login
        });
    }

    const btnComeçar = document.querySelector('.hero-buttons .btn-primary');
    if (btnComeçar) {
        btnComeçar.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'C:/Users/ProCursos/Desktop/joão/site/2. cadastro/cadastro.html'; // Redireciona para a página de compra
        });
    }

    const btnSaibaMais = document.querySelector('.hero-buttons .btn-outline');
    if (btnSaibaMais) {
        btnSaibaMais.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'C:/Users/ProCursos/Desktop/joão/site/3. informações/informações.html'; // Redireciona para a página de detalhes
        });
    }

});
