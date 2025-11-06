function verificarSenha(){

let senha1 = document.getElementById("senha1").value
let senha2 = document.getElementById("senha2").value

let mensagem = document.getElementById("mensagem")

if (senha1 === "" || senha2 === ""){
    mensagem.innerText = "Preencha as duas senhas"
    mensagem.style.color = "darkred"
}
else if (senha1 === senha2){
    mensagem.innerText = "Cadastro realizado com sucesso"
    mensagem.style.color = "green"
}
else {
    mensagem.innerText = "As senhas não conferem. Verifique e tente novamente."
    mensagem.style.color = "black"
}

}
