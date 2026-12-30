/*-------- Base do projeto em JavaScript --------*/
/* Dados dos livros - cada um com ID único. */

const livros = [
    {id: 1, titulo: "A Revolução dos Bichos", autor: "George Orwell", ano: 1945, paginas:100, categoria: "Ficção"},

    {id: 2, titulo: "1984", autor: "George Orwell", ano: 1949, paginas:328, categoria: "Ficção"},

    {id: 3, titulo: "A Metamorfose", autor: "Franz Kafka", ano: 1915, paginas:100, categoria: "Ficção"},

    {id: 4, titulo: "Crime e Castigo", autor: "Fiódor Dostoiévski", ano: 1866, paginas:500, categoria: "Ficção"},

    {id: 5, titulo: "Gente Pobre", autor: "Fiódor Dostoiévski", ano: 1846, paginas:192, categoria: "Ficção"},

    {id: 6, titulo: "Crepúsculo", autor: "Stephenie Meyer", ano: 2005, paginas:498, categoria: "Romance"},

    {id: 7, titulo: "IT", autor: "Stephen King", ano: 1986, paginas:1138, categoria: "Terror"},

    {id: 8, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954, paginas:1216, categoria: "Fantasia"},

    {id: 9, titulo: "O Hobbit", autor: "J.R.R. Tolkien", ano: 1937, paginas:310, categoria: "Fantasia"},

    {id: 10, titulo: "Frankenstein", autor: "Mary Shelley", ano: 1818, paginas:280, categoria: "Terror"},
];

/* Salvar livros no localStorage */
localStorage.setItem('livros', JSON.stringify(livros)); 

/* Categorizar livros como: Lido, Lendo e Quero ler */
const livrosCategorizados = {
    lidos: [1, 3, 5, 10],
    lendo: [4],
    queroler: [2, 6, 7, 8, 9]
};

/** Salvar livros categorizados no localStorage */
localStorage.setItem('livrosCategorizados', JSON.stringify(livrosCategorizados));

/* Função para excluir livros */
function excluirLivrosCategorizados(id) {
    return livros.filter((livro) => livro.id !== id);
}

/* Chamando a função para adicionar um novo livro */
function adicionarNovoLivro() {
    const novoLivro = {
        id: livros.length + 1,
        titulo: document.getElementById('titulo').value,
        autor: document.getElementById('autor').value,
        ano: parseInt(document.getElementById('ano').value),
        paginas: parseInt(document.getElementById('paginas').value),
        categoria: document.getElementById('categoria').value
    };
    adicionarLivro(novoLivro);
}

/*--------------------------------------------*/
/* ----- Exibir livros na página HTML -----*/
const livrosLista = document.getElementById('livros-lista');

livros.forEach((livro) => {
    const item = document.createElement("li"); 
    /* Cria um novo item de lista (li) */

    item.textContent = `${livro.titulo} - ${livro.autor} (${livro.ano}) - ${livro.paginas} páginas | Categoria: ${livro.categoria}`;
    /* Coloca o texto dentro da lista (li) */

    livrosLista.appendChild(item);
    /* Adiciona o item à lista de livros/ coloca o 'li' dentro da 'ul'. */
});