/*Crie uma compra relacionado  apessoa e iutilize a função map para listar a pessoa e produtos e filter para
filtra os produtos por um preço denominado*/ 
import { Pessoa} from "../pessoa";
import { Produto} from "../produto";


  let pessoa1 = new Pessoa("Thais Correa", 19, "4987674326")
  let pessoa2 = new Pessoa("lais  Correa", 50, "49523426")


  let produto1= new Produto("Chocolate", 7, 8)
  let produto2 = new Produto("Maça", 15, 10)
  let produto3 = new Produto("Tablet", 1500,2)

  let carinho1 = new Carinho(pessoa1);
  let carinho2 = new Carinho(pessoa2);

 carinho1.addProduto(produto2);
 carinho1.addProduto(produto1);

  
  carinho2.addProduto(produto1);
  carinho2.addProduto(produto3);

  carinho1.exibirResumo()
  carinho2.exibirResumo()

  carinho1.filtrarProduto(50,50)


  const [nomeCliente, produtoNome] = (carinho1.cliente.nome, produto2.nome)
  console.log(nomeCliente)
  console.log(produtoNome)