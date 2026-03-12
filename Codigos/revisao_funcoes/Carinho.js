export class Carinho{
    constructor(cliente){
        this.cliente = cliente;
        this.itens=[];
    }
    addProduto(produto){
        this.itens.push(produto)

    }

    calcularTotal(){
        let total=0;
        for(let i in this.itens){
            total += this.itens[i].preco;
        }
        return total;
    }

    exibirResumo(){
        console.log ("Cliente: "+ this.cliente.nome)
        console.log("Telefone: "+ this.cliente.telefone)

        /*for(let i in this.itens){
            console.log(this.itens[i].nome+ " - RS" + this.itens[i].preco)
        }*/
       this.itens.map(function(item){
        console.log(item.nome+"- R$ " + itens.preco)
       })
        console.log("Total RS"+ this.calcularTotal().toFixed(2))
       
    }
    flitrarProduto(valorMin = 0, valorMax = 0){
    let filtrados = this.itens.filter(function(item){
       item.preco>=valorMin && item.preco<=valorMax;
    }) 
    filtrados.map(function(item){
        console.log(item.nome+ "-- R$" +item.preco)
    })
   }
   
   }

 


        
    
        

    


