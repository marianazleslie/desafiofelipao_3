/*Crie uma classe generica que represente um herói de uma aventura e que possua as seguintes propriedades:

- nome
- idade
- tipo (ex: guerreiro, mago, monge, ninja )

além disso, deve ter um método chamado atacar que deve atender os seguientes requisitos:

- exibir a mensagem: "o {tipo} atacou usando {ataque}")
- aonde o {tipo} deve ser concatenando o tipo que está na propriedade da classe
- e no {ataque} deve seguir uma descrição diferente conforme o tipo, seguindo a tabela abaixo:

se mago -> no ataque exibir (usou magia)
se guerreiro -> no ataque exibir (usou espada)
se monge -> no ataque exibir (usou artes marciais)
se ninja -> no ataque exibir (usou shuriken)

## Saída

Ao final deve se exibir uma mensagem:

 "o {tipo} atacou usando {ataque}"
  ex: mago atacou usando magia
  guerreiro atacou usando espada */

class heroe
{
 constructor(nome,idade, tipo)
   {
        this.nome= nome
        this.idade=idade
        this.tipo=tipo
  }
}

let heroe1= new heroe("luna","5","monge")

ataque(heroe1.tipo);

function ataque(poder)
{
switch (poder) 
{
    case "mago":
    console.log ("o " + poder + " atacou usando magia");
    break

    case "guerreiro":
    console.log ("o " + poder + " atacou usando espada");
    break

    case "monge":
    console.log ("o " + poder + " atacou usando artes marciais");
    break

    case "ninja":
    console.log ("o " + poder + " atacou usando shuriken");
    break

    default:
    console.log("Verificar o tipo ");
}
}