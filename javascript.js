
const anoAtual = 2025;

let nome = prompt("Por favor, digite seu nome:");

let anoNascimento = prompt("Por favor, digite seu ano de nascimento :");

let idade = anoAtual - parseInt(anoNascimento);


alert(`Olá, seu nome é ${nome} e você tem ${idade} anos`);

console.log(`Ano Atual: ${anoAtual}`);
console.log(`Nome: ${nome}`);
console.log(`Ano de Nascimento: ${anoNascimento}`);
console.log(`Idade Calculada: ${idade}`);