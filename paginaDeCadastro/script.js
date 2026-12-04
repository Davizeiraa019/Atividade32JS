const cadastrarUsuario = () => {
    const usuario = {
        nome: document.getElementById('nome').value,
        dataNascimento: document.getElementById('dataNascimento').value,
        email: document.getElementById('e-mail').value,
        crieSenha: document.getElementById('crieSenha').value,
        confirmeSenha: document.getElementById('confirmeSenha').value,
        rg: document.getElementById('rg').value,
        cpf: document.getElementById('cpf').value,
        endereco: document.getElementById('endereco').value,
        cep: document.getElementById('cep').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        pais: document.getElementById('pais').value,
    }
    // Recupera os cadastros existentes
    const listaRecuperada = JSON.parse(localStorage.getItem("usuários") || '[]');
    // Adiciona o novo cadastro
    const novaLista = [...listaRecuperada, usuario]
    // Salva a lista atualizada
    localStorage.setItem("usuários", JSON.stringify(novaLista));
    window.location.href = '../index.html'
};

 