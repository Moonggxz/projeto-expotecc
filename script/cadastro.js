function abrir() {
    const dialog = document.querySelector('dialog')
    dialog.showModal()
}

function fechar() {
    const dialog = document.querySelector('dialog')
    dialog.close()
    limparInput()
}

function limparInput() {
    document.getElementById('iemail').value = ""
    document.getElementById('inome').value = ""
    document.getElementById('isenha').value = ""
    document.getElementById('inome').dataset.index = 'new'
}

const getLocalStorage = () => JSON.parse(localStorage.getItem('keyServidor')) ?? []

const setLocalStorage = (dbServidor) => localStorage.setItem('keyServidor', JSON.stringify(dbServidor))

function isValidFields() {
    return document.querySelector('form').reportValidity()
}

function createUpdate() {
    if (isValidFields()) {
        const dados = {
            email: document.querySelector('#iemail').value,
            nome: document.querySelector('#inome').value,
            senha: document.querySelector('#isenha').value,
        }

        const index = document.querySelector('#inome').dataset.index
        if (index == 'new') {
            const dbServidor = getLocalStorage()
            dbServidor.push(dados)
            setLocalStorage(dbServidor)
            READ()
            fechar()
        } else {
            const dbServidor = getLocalStorage()
            dbServidor[index] = dados
            setLocalStorage(dbServidor)
            READ()
            fechar()
        }
    }
}

const createRow = (pservidor, index) => {
    const newRow = document.createElement('tr')
    newRow.innerHTML = `
        <td>${pservidor.email}</td>
        <td>${pservidor.nome}</td>
        <td>${pservidor.senha}</td>
        <td>
            <button type="button" id="editar-${index}">Editar</button>
            <button type="button" id="excluir-${index}">Excluir</button>
        </td>
    `
    document.querySelector('tbody').appendChild(newRow)
}

const clearTable = () => {
    const rows = document.querySelectorAll('#tbServidor>tbody tr')
    rows.forEach(row => row.parentNode.removeChild(row))
}

function READ() {
    const dados = getLocalStorage()
    clearTable()
    dados.forEach(createRow)
}

function preencherinputs(pservidor) {
    document.getElementById('iemail').value = pservidor.email
    document.getElementById('inome').value = pservidor.nome
    document.getElementById('isenha').value = pservidor.senha
    document.getElementById('inome').dataset.index = pservidor.index
}

function buttonEditar(index) {
    const dados = getLocalStorage()[index]
    dados.index = index
    preencherinputs(dados)
    abrir()
}

function editDelete(event) {
    if (event.target.type == 'button') {
        const [action, index] = event.target.id.split('-')
        if (action == 'editar') {
            buttonEditar(index)
        } else if (action == 'excluir') {
            const dados = getLocalStorage()[index]
            const resposta = confirm(`Deseja realmente excluir o Servidor: ${dados.nome}`)
            if (resposta) {
                const dbServidor = getLocalStorage()
                dbServidor.splice(index, 1)
                setLocalStorage(dbServidor)
                READ()
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    READ()

    var bt = document.querySelector('#Salvar')
    bt.addEventListener('click', createUpdate)

    var bted = document.querySelector('tbody')
    bted.addEventListener('click', editDelete)

    var btCancel = document.querySelector('#Cancelar')
    btCancel.addEventListener('click', fechar)
})