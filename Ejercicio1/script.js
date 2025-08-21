let tarea = [];
let i= 0;
let restantes = 1;

function guardar(){
    tarea[i] = document.getElementById('input').value;
    let texto = "";
        
    for(let j = 0; j <= i; j++){ 
        texto += tarea[j] + ", ";
    }
    
    document.getElementById('tarea').textContent = texto; 
    restantes;
    document.getElementById(`restantes`).textContent = restantes; 
    i++;
    restantes++;
}

function eliminar(){
    let valor = document.getElementById(`seleccion`).value;
    valor = valor - 1;
    
    for(let a = 0;a <=i;a++){
        if(valor === a){
            tarea[a] = "";
            document.getElementById(`tarea`).textContent = tarea;
        }
    }
    
    restantes = restantes-2;
    document.getElementById(`restantes`).textContent = restantes;
}

function actualizar(){
    let num = document.getElementById(`selec`).value;
    num = num -1;
    
    for(let e= 0;e <=i;e++){
        if(num === e){
            tarea[e] = document.getElementById(`texto`).value;
            document.getElementById(`tarea`).textContent= tarea;
        }
    }
}