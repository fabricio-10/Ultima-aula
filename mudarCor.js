// mudar cor do fundo

let mudou = false

function mudarCor(){
    if(mudou === false){
        document.body.style.backgroundColor = "darkred"
        mudou = true
    }

    else{
        document.body.style.backgroundColor = "darkgreen"
        mudou = false
    }
}