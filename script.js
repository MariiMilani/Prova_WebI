const entradaTarefa = document.getElementById("entradaTarefa");
const listaTarefas = document.getElementById("listaTarefas");

function adicionarTarefa(){
    const divContainerList = document.createElement("div");
    divContainerList.classList.add("list-group-item", "d-flex","justify-content-between")
    listaTarefas.appendChild(divContainerList);

    const tarefa = document.createElement("li");
    tarefa.textContent = entradaTarefa.value;
    tarefa.classList.add("d-flex", "align-items-center", "pendente")
    tarefa.addEventListener("click", function(target){
        event.target.classList.remove("pendente");
        event.target.classList.add("concluida");
    })
    divContainerList.appendChild(tarefa);

    const btRemover = document.createElement("button");
    btRemover.textContent = "Remover";
    btRemover.classList.add("btn", "btn-danger","bt-in")
    btRemover.addEventListener("click", function(target){
        const tarefaRemover = event.target.parentElement.remove();
    });
    divContainerList.appendChild(btRemover);

    entradaTarefa.value = ""
}


let li = document.getElementsByTagName("li");

function atualizarLista(){
    let filtroAtivo = document.getElementsByClassName("active");

    for(let i = 0; i < filtroAtivo.length; i++){
        filtroAtivo[i].classList.remove("active");
    }
    
    event.target.classList.add("active");


    if(filtroAtual == 'pendente'){
        let concluidas = document.getElementsByClassName("concluida");
        let pendentes = document.getElementsByClassName("pendente");

        for(let i = 0; i < concluidas.length; i++){
            concluidas[i].parentElement.classList.remove("d-flex");
            concluidas[i].parentElement.classList.add("d-none");
        }

        for(let i = 0; i < pendentes.length; i++){
            pendentes[i].parentElement.classList.remove("d-none");
            pendentes[i].parentElement.classList.add("d-flex");
        }
    }

    if(filtroAtual == 'concluida'){
        let pendentes = document.getElementsByClassName("pendente");
        let concluidas = document.getElementsByClassName("concluida");

        for(let i = 0; i < pendentes.length; i++){
            pendentes[i].parentElement.classList.remove("d-flex");
            pendentes[i].parentElement.classList.add("d-none");
        }

        for(let i = 0; i < concluidas.length; i++){
            concluidas[i].parentElement.classList.remove("d-none");
            concluidas[i].parentElement.classList.add("d-flex");
        }
    }

    if(filtroAtual == 'todas'){
        let pendentes = document.getElementsByClassName("pendente");
        let concluidas = document.getElementsByClassName("concluida");

        for(let i = 0; i < pendentes.length; i++){
            pendentes[i].parentElement.classList.remove("d-none");
            pendentes[i].parentElement.classList.add("d-flex");
        }

        for(let i = 0; i < concluidas.length; i++){
            concluidas[i].parentElement.classList.remove("d-none");
            concluidas[i].parentElement.classList.add("d-flex");
        }
    }
}
