//gere um vetor de preços e imprima esses preços com a função map.
//Esses preco tiveram uma atualizacao de 10% sobre o valor imprima o valor com o preco
//antigo e o novo vetor com o preço atualizado.

/*let preco = [15.5,23.9,59.75,110.17];
let precoNovo =  preco.map((item)=>(item *0.1) + item)

for(let i in precoNovo){
    console.log(precoNovo[i])
}*/
let notas =[
    {nome: "Thais Correa", nota : 10},
    {nome: "kiko", nota: 9},
    {nome: "Chiquinha", nota: 6 },
    {nome: "Madruga", nota: 7},
    {nome: "Chaves", nota: 3},
];
let ap = notas.filter(function (item) {
    return item.nota >=6;
})
ap.map(function(item){
    console.log("Nome: " + item.nome + " - Nota: "+ item.nota);
})
