document.addEventListener('DOMContentLoaded', () => {

    const formLogin = document.getElementById('form-login');

    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault(); 

            
            const emailDigitado = document.getElementById('email').value;

            
            alert(`Acesso autorizado! Seja bem-vindo à sua área exclusiva.`);

            
            window.location.href = 'C:/Users/ProCursos/Desktop/joão/site/1. principal/index.html'; 
        });
    }

});