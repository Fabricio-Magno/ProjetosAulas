const form = document.getElementById('formulario');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const valorA = Number(document.getElementById('campoA').value);
    const valorB = Number(document.getElementById('campoB').value);

    const containerMensagem = document.querySelector('.mensagem');

    if (valorB > valorA) {
        const mensagemSucesso = `Parabéns! O valor B (${valorB}) é maior que o valor A (${valorA}).`;
        containerMensagem.innerHTML = mensagemSucesso;
        containerMensagem.style.display = 'block';
        containerMensagem.style.color = 'green';
    } else {
        const mensagemErro = 'O primeiro valor não pode ser maior ou igual ao segundo. Por favor, tente novamente.';
        containerMensagem.innerHTML = mensagemErro;
        containerMensagem.style.display = 'block';
        containerMensagem.style.color = 'red';
    }
});
