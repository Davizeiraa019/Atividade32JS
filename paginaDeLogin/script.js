const login = () => {
    const login = document.getElementById('login').value;
    const senha = document.getElementById('senha').value;

    const listExemplo = [
        { usuario: 'ola', senha: 'oi' },
        { usuario: '21', senha: '12' },
    ];

    listExemplo.find((item) => {
        if (login == item.usuario && senhaValor == item.senha) {
            alert('deu bom!')
        }
    })

    if (login === localStorage.getItem('login')
        && senha === localStorage.getItem('senha')) {
        alert('login liberado!')
    }
}