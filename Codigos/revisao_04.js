import { Conta } from "./conta.js";
import { Pessoa } from "./pessoa.js";


let pessoa1= new Pessoa("Thais", 18, "68687");



try{
    pessoa1.verificar();
    
} catch(error){
    console.log(error)
}


let conta1 = new Conta("Thais")
let conta2 = new Conta("Bedevaldo")

 conta1.depositar(2000)
 conta2.depositar(3000)

 console.log(conta1.titular + "  - R$  " + conta1.saldo)
 console.log(conta2.titular + "  - R$  " + conta2.saldo)
 
try{
    
 conta1.sacar(900)
 conta2.sacar(1500)
}
catch(error){
    console.error("Erro: "+ error)
}


 console.log("Transição 01")
 console.log(conta1.titular + "  - R$  " + conta1.saldo)
 console.log(conta2.titular + "  - R$  " + conta2.saldo)


 try{
    conta2.transferir(conta1,500)
 } catch(error){
    console.log("Error: " + error )
 }

 console.log("Transição 02")
 console.log(conta1.titular + "  - R$  " + conta1.saldo)
 console.log(conta2.titular + "  - R$  " + conta2.saldo)

