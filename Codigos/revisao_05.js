import { Conta } from "./conta.js";
import { Pessoa } from "./pessoa.js";

let pessoa1= new Pessoa("Thais", 18, "68687");
let pessoa2= new Pessoa("edevaldo", 69, "451341234");


try{
    pessoa1.verificar();
    
} catch(error){
    console.log(error)
}
try{
    pessoa2.verificar();
    
} catch(error){
    console.log(error)
}



let conta1 = new Conta(pessoa1)
let conta2 = new Conta(pessoa2)

 conta1.depositar(1500);
 conta2.depositar(3000);

console.log("Inicio")
 console.log(conta1.pessoa.nome + "  - R$  " + conta1.saldo)
 console.log(conta2.pessoa.nome + "  - R$  " + conta2.saldo)
 
try{
 conta1.sacar(100)
 conta2.sacar(1500)
} catch(error){
    console.error(error)
}

try{
 conta2.sacar(1900)
} catch(error){
    console.error(error)
}

 try{
    conta1.transferir(conta2,1200)
 } catch(error){
    console.log("Error: " + error )
 }

console.log("------ Extrato Final-----");
conta1.exibirHistorico();
console.log("--------------------");
conta2.exibirHistorico();