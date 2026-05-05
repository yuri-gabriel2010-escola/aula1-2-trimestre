//Arrays em node.js
//Aula1
//Criando o array frutas
let frutas = ['maçã', 'laranja', 'banana'];

console.log(frutas);

//mostrando o tamanho do array "frutas"

console.log("o tamanho do array 'frutas' é de: " + frutas.length);

//mostrando o um elemento expecifico no array "frutas"

console.log(frutas[3]);

//inserindo um novo elemento com push

console.log(frutas.push('uva'));
console.log(frutas);
console.log("o tamanho do array 'frutas' é de: " + frutas.length);

//interando sobre um array frutas com FOR

for (i = 0; i < frutas.length; i++) {
  console.log('na posição ' + i + ' temos a fruta: ' + frutas[i]);
}
