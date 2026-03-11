/* Exercícios06 : Produto e Carinho

Crie a classe carrinho produto  com os atributos : nome, preço e estoque 


Depois , crie a classe carinho que tenha 
   - um atributo cliente(objeto do tipo pessoa)
   - um atributo itens ( array de objetos do tipo Produto)
   
   
implemente os Métodos 
    -addProduto(Produto)= add produto ao array iten)
    -calculaTotal() = add o try catch
    -exibirResumo()
    -
No programa principal 
    -Crie pelo menos 2 objetos pesso como clientes 
    -Crie pelo menos 3 objetos produto
    -Monte um carinho para cada cliente com produtos diferentes 
    - Exiba o resumo de cada carinho
    */


import { Pessoa } from "./pessoa.js";
import { Carinho } from "./Carinho.js";
import { Produto } from "./produto.js";


let cliente1 = new Pessoa("Thais Correa", 38,"4989787");
let cliente2 = new Pessoa("Chaves",20, "4997651");


let produto1 = new Produto("Chocolate", 10,11)
let produto2 = new Produto("Salgandinho",15 , 5)
let produto3 = new Produto("Coca-cola", 5,10)

let carinhoPessoa1 = new Carinho(cliente1)
let carinhoPessoa2 = new Carinho (cliente2)

carinhoPessoa1.addProduto(produto3)
carinhoPessoa1.addProduto(produto1)

carinhoPessoa2.addProduto(produto2)
carinhoPessoa2.addProduto(produto1)

carinhoPessoa1.exibirResumo();
carinhoPessoa2.exibirResumo()