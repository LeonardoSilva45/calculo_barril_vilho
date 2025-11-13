




function calcularCustoVilho(VolumeCilindro){
    return VolumeCilindro * 0.02
}


function calcularVolBarril(altura,diametroMaior,diametroMenor,PI){
    return ((PI * altura /12 )) * (diametroMaior**2 + diametroMenor**2)
}

function calcularVolCilindro(hcil,raio,PI){
    return PI * raio**2 * hcil
}
function calcularcustoBarril(altura,diametroMaior,diametroMenor,PI){
    return calcularVolBarril(altura,diametroMaior,diametroMenor,PI) * 20000
}
let resposta = document.getElementById('resposta')

function principal(){
    let tipo = `Barril`
    PI = 3.14
    //Barrl
    let altura = Number(document.getElementById('altura').value)
    let diametroMaior = Number(document.getElementById('diametroMaior').value)
    let diametroMenor = Number(document.getElementById('diametroMenor').value)
    // hcil
    let hcil = Number(document.getElementById('hcil').value)
    let raio = Number(document.getElementById('raio').value)
    let resultado = 0 
    let valorfinal = calcularcustoBarril(altura,diametroMaior,diametroMenor,PI)

    if (tipo === `Garrafa`){
        
        resultado = calcularCustoVilho(VolumeCilindro)
        console.log (`o custo da Garrafa é de ${resultado}`)
        resposta.innerHTML = ``
        resposta.innerHTML += `o custo da Garrafa é de ${resultado}`

    }else if(tipo === `Barril`){
     resultado = calcularVolBarril(altura,diametroMaior,diametroMenor,PI)
        console.log (`o volume do Barril é de ${resultado} e o custo é de ${valorfinal}`)
    resposta.innerHTML = ``
        resposta.innerHTML += `o volume do Barril é de ${resultado} e o custo é de ${valorfinal}`
    }    

    
} 
