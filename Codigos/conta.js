export class Conta{
    constructor (titular){
    this.titular = titular;
    this.saldo = 0;
}
    depositar (valor){
        this.saldo += valor;
    }


    sacar (valor){
        if ( valor > this.saldo){
            throw "Saldo insuficiente"
        }
        this.saldo -= valor;
    }

    transferir (outraConta, valor) {
        this.sacar(valor);
        outraConta.depositar(valor)
    }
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

