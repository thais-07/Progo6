//crie uma nova classe chamada pessoa, com os atributos
//nome, idade , telefone
//metodo para verificar se é maior ou de menor 


export class Pessoa{
constructor(nome,idade,telefone){
    this.nome = nome
    this.idade =idade;
    this.telefone = telefone;
}

    verificar (){
        if(this.idade>=18){
            throw this.nome + " - Vc é de maior"
        }
        else{
            throw this.nome + " - vc é de menor"
        }
    }
}
