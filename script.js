const containerPai = document.getElementById('content'); //container criado no HTML

const cardProdutos = [
    {
        nome: 'Samsung Galaxy A56 5G', text: 'Smartphone com tela Super AMOLED, câmera de 50 MP e conexão 5G.',
        text2: 'R$ 3.499,00', btnCardProdutos: 'Comprar agora', img: './img/a56.png', altImg: 'Smartphone Samsung Galaxy A56 5G',
    },

    {
        nome: 'Fone JBL Tune 520BT', text: 'Fone Bluetooth com design leve, som de qualidade e bateria duradoura.',
        text2: 'R$ 199,00', btnCardProdutos: 'Comprar agora', img: './img/fone.png', altImg: 'Fone de ouvido JBL Tune 520BT',
    },

    {
        nome: 'Notebook Lenovo IdeaPad Slim 3', text: 'Notebook com SSD de 512 GB, memória RAM de 8 GB e tela Full HD.',
        text2: 'R$ 3.343,99', btnCardProdutos: 'Comprar agora', img: './img/LenovoIdeaPadSlim.png', altImg: 'Notebook Lenovo IdeaPad Slim 3',
    },

    {
        nome: 'Intel Core Ultra 9 285K', text: 'Processador de alto desempenho, indicado para computadores potentes.',
        text2: 'R$ 3.099,99', btnCardProdutos: 'Comprar agora', img: './img/intel.png', altImg: 'Processador Intel Core Ultra 9 285K',

    },

    {
        nome: 'Samsung Galaxy S24 FE 5G 8GB RAM', text: 'Smartphone com tela AMOLED, câmera de alta qualidade e desempenho avançado para o dia a dia.',
        text2: 'R$ 2.115,65', btnCardProdutos: 'Comprar agora', img: './img/s24.png', altImg: 'Samsung Galaxy S24 FE 5G',
    },

    {
        nome: 'Placa de Vídeo Palit Infinity 3 16GB GeForce RTX 5060 TI',
        text: 'Placa de vídeo com arquitetura NVIDIA RTX, suporte a Ray Tracing e recursos de inteligência artificial.',
        text2: 'R$ 5.458,55', btnCardProdutos: 'Comprar agora', img: './img/5060ti.png', altImg: 'Placa de Vídeo Palit Infinity 3 RTX 5060 Ti 16GB',
    },

    {
        nome: 'Processador AMD Ryzen 7 5800X3D', text: 'Processador de alto desempenho com tecnologia 3D V-Cache, excelente para jogos e multitarefas.',
        text2: 'R$ 2.229,99', btnCardProdutos: 'Comprar agora', img: './img/5800x3d.png', altImg: 'Processador AMD Ryzen 7 5800X3D',
    },

    {
        nome: 'Apple iPad Air M2', text: 'Tablet com tela Liquid Retina, chip M2 e excelente desempenho para estudos, entretenimento e produtividade.',
        text2: 'R$ 4.299,00', btnCardProdutos: 'Comprar agora', img: './img/ipad.png', altImg: 'Apple iPad Air M2',
    },

];

cardProdutos.forEach((item) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <article class="produto">
        <img src="${item.img}" alt="${item.altImg}">
        <h3>${item.nome}</h3>
        <p>${item.text}</p>
        <p class="preco">${item.text2}</p>
        <button type="button" class="btn btn-info">${item.btnCardProdutos}</button>
        </article>
        `)
})