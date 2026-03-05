export class Carinho{
    constructor(pessoa){
        this.pessoa = pessoa;
        this.itens=[];
    }



    calcularTotal(preco){
        this.preco +=preco;
    }
}
