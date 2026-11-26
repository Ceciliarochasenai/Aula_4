//Declaração de Variáveis

let codigoSecreto = "3004";
let tentativasRestantes = 5;
let codigoOculto = []; //Ela recebe os valores digitados na caixa de texto

for (let i = 0; i < codigoSecreto.length; i++){
    codigoOculto.push("*"); //Ele acrescenta o * no código oculto
};

//Mostrar o visor inicial( * * * * )
let codigo = document.querySelector("#codigo");
codigo.innerHTML = codigoOculto.join(" "); //O método .join junta todos os itens do array em uma string só, colocando o que está entre parênteses

//Manipular os elementos do DOM
let telasTentativas = document.querySelector("#tentativas");
let telaDescartados = document.querySelector("#descartados");
let telaDigito = document.querySelector("#campoDigito");
let btnTestar = document.querySelector("#btnTestar");
let statusMensagem = document.querySelector("#status");

//Evento do clique para o Botão
btnTestar.addEventListener("click", testar);

function testar(){
    let digito = telaDigito.value; //Captura o texto que o usuário digitar
    telaDigito.value = ""; //Limpa a caixa de entrada logo após pegar o valor
    telaDigito.focus(); //Mantém o cursor piscando dentro da caixa de texto

    if (digito == ""){
        return;//Se o usuário clicar em testar com o campo vazio o return interro,pe a função
    }

    let encontrou = false;

    //Fazer uma varredura no código de acesso para encontar a senha
    for (let i = 0; i < codigoSecreto.length; i++){
        if(codigoSecreto[i] == digito){
            codigoOculto[i] = digito;
            encontrou = true;
        }
    }

    if(encontrou){
        codigo.innerHTML = codigoOculto.join(" ") //Pega a lista atualizada
    }else{
        tentativasRestantes--;
        telasTentativas.innerHTML = tentativasRestantes;
        telaDescartados.innerHTML += `${digito}`;
    }

    //Verificar a condição de vitória ou derrota
    if(tentativasRestantes == 0){
        statusMensagem.innerHTML = `<p style="color: red;"><strong>SISTEMA BLOQUEADO!</strong>O Alarme Disparou Geral.</p>`;
        btnTestar.disabled = true;
        telaDigito.disabled = true;
    }else if (!codigoOculto.includes("*")){
        statusMensagem.innerHTML = `<p style="color: green;"><strong>ACESSO LIBERADO!</strong>Cofre Aberto com Sucesso</p>`;
        btnTestar.disabled = true;
        telaDigito.disabled = true;
    }
}