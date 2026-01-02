import { Categoria } from './classes.js';

const matrizGastos = [
    new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros")
];

const tarefas = document.getElementById("listaTarefas");

fetch("https://crudcrud.com/api/b726b960ec7545c484816ba9bcb71cc3/clientes")
.then(resposta => resposta.json())
.then((listaDeTarefas) => {
    listaDeTarefas.forEach(tarefa => {
        const item = document.createElement("li");
        item.innerHTML = `${tarefa.descricao} <button>X</button>`;
        tarefas.appendChild(item);
    });
});

const formulario = document.getElementById("categoria");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    alert("Teste");
});

document.getElementById("add").addEventListener("click", () => {
    const descricao = document.getElementById("tarefa").value;

    fetch("https://crudcrud.com/api/b726b960ec7545c484816ba9bcb71cc3/clientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({descricao: descricao})}
    )
    .then(resposta => resposta.json())
    .then(tarefa => {
        const item = document.createElement("li");
        item.innerHTML = `${tarefa.descricao} <button onclick="excluir(${tarefa._id})">X</button>`;
        tarefas.appendChild(item);
    });
});

function excluir(id) {
    fetch("https://crudcrud.com/api/b726b960ec7545c484816ba9bcb71cc3/clientes/" + id, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }}
    ).then(response => response.json())
    .then((listaDeTarefas) => {
        console.log(listaDeTarefas);
        listaDeTarefas.forEach(tarefa => {
        const item = document.createElement("li");
        item.innerHTML = `${tarefa.descricao} <button>X</button>`;
        tarefas.appendChild(item);
    });
  })
}