import './estilo.css'
import {v4 as uuidv4} from 'uuid' 

const formulario  = document.querySelector<HTMLFormElement>("#formulario")
const inputTarefa = document.querySelector<HTMLInputElement>("#tarefa")
const tabelaTarefas = document.querySelector<HTMLDivElement>("#tabela-tarefas")


interface Tarefa {
  id: String,
  tarefa: String
}
let listaDeTarefas: Tarefa[] = []

function imprimirTabela(){
  tabelaTarefas.innerHTML = `
    <ul>
      ${listaDeTarefas.map(i =>
        `<li>${i.tarefa}</li>`
      ).join('')}
    </ul>
  `
}
function salvar(){
  const dados = JSON.stringify(listaDeTarefas)
  localStorage.setItem("lista-de-tarefas", dados)
}
function recuperar(){
  listaDeTarefas = JSON.parse(localStorage.getItem("lista-de-tarefas"))
  console.log(listaDeTarefas)
}

recuperar()
imprimirTabela()

formulario.addEventListener('submit', (e) =>{
  e.preventDefault()
  
  const tarefa: Tarefa = {
    id: uuidv4(),
    tarefa: inputTarefa.value
  }
  listaDeTarefas.push(tarefa)
  
  salvar()
  recuperar()

  imprimirTabela()
})