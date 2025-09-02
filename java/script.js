
 //ola ("ola mundo")
alert("ola mundo");
console.log("Gustavo dias laurindo");
//declaracao de variaveis
let idade = 17; //numerico 
idade = + 1;  // aqui ele esta somando 
console.log(idade);
let nome = "joao" //varchar
console.log(nome);
let logado = true; //boolean
/* fdssssssdfdfd
dffddfdfdfdffd
dfdddddddddffffff*/

//operacoes de variaveis
idade = idade + 1; // aqui ele esta somando 
console.log("idade:" + idade);
let x = 100;
let y = 2;
let resultado = x / y;
console.log ("resultado:" + resultado);
resultado = x * y;
console.log("resultado:" + resultado);


/*condicionais 

>maior
>= maior ou igual

<menor
<= menor ou igual
== igual
=== igual com analise de dado 
!== diferente analisa o tipo
!= nao analisa
*/
if (idade == 41) {
    console.log("entrou");
}else{
    console.log
}
if (idade > 18){
   if (idade > 60){
      console.log ("esta pessoa e idosa");
   }else
   console.log ("esta pessoa e adulta")

   }

   let profissao = "Policial";
   switch(profissao){
       case "Policial":
    console.log ("Azul");
      break;
      case "Bombeiro":
        console.log("Vermelho")
        break
    default:
        console.log("nenhuma cor definida");
         break;
}

function imprima(){
    console.log("Imprimiu");
}
imprima();
imprima();

function nomeCompleto(nome,sobrenome){
    console.log("Nome Completo: " + nome+ " " + sobrenome);
}

nome = "Marcio"
sobrenome = "Da silva"
nomeCompleto(nome,sobrenome)