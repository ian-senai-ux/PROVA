class Produto {
    nome;
    preço;
    quantidade;

    constructor(nome, preço, quantidade) {
        this.nome = nome;
        this.preço = preço;
        this.quantidade = quantidade;
    }
    
    }

let = new [
    new Produto("mouse",50,10),
    new Produto("teclado",30,5),
    new Produto("nootbook",40,10),
    new Produto("monitor",100,5),
    new Produto("gabinete",100,10),
    new Produto("memoria",50,10),
    new Produto("computador",50,10),
    new Produto("ram",30,10)

]

function calcularValorEstoque(produto) {
    return produto.preco * produto.quantidade;
}

for (let i = 0; i < produtos.length; i++) {
    let produtoAtual = produtos[i];
    
    if (produtoAtual.quantidade < 5) {
        console.log("Repor estoque");
    } else {
        console.log("Estoque OK");
    }
}


let produtosAcimaDe500 = 0; 


while (i < produtos.length) {
    
    let valorDoEstoque = calcularValorEstoque(produtos[i]);
    if (valorDoEstoque > 500) {
        produtosAcimaDe500++; i++;
    }

}

console.log("\n=============================================");
console.log("             RELATÓRIO FINAL   PROVA ");
console.log("=============================================");
console.log(`Quantidade de produtos com valor acima de R$ 500: ${produtosAcimaDe500}`);
console.log(`Valor total do estoque: R$ ${valorTotalEstoque.toFixed(2)}`);
console.log(`Produto com estoque mais valioso:${produtoMaisValioso.nome} (Total: R$ ${calcularValorEstoque(produtoMaisValioso).toFixed(2)})`);
console.log(`Quantidade de produtos que precisam de reposição: ${quantidadeReposicao}`);
console.log("=============================================");
