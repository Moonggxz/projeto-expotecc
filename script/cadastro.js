const buttonAbrir = document.querySelector('.abrir')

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
    document.getElementById('email').value = ''
    document.getElementById('nome').value = ''
    document.getElementById('senha').value = ''
    document.getElementById('tel').value = ''
}


const getLocalStorage = () => JSON.parse(localStorage.getItem('keyServidor')) ?? []

const setLocalStorage =  (dbServidor) => localStorage.setItem('keyServidor', JSON.stringify(dbServidor))


function isValidFields () {
    return document.querySelector('form').reportValidity
}

function createUpdate () {
    if (isValidFields) {
        const dados = {
            email: document.querySelector('#email').value,
            nome: document.querySelector('#nome').value,
            senha: document.querySelector('#senha').value,
            telefone: document.querySelector('#tel').value

        }

        const index = document.querySelector('email').dataset.index
        if (index == 'new') {
            const dbServidor = getLocalStorage()
            dbServidor.push(dados)
            setLocalStorage(dbServidor)
            READ()
            fechar()

        } else {

            const dbServidor = JSON.parse(localStorage.getItem('keyServidor'))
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
    <td>${pservidor.se}</td>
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
    document.getElementById('email').value = pservidor.email
    document.getElementById('nome').value = pservidor.nome
    document.getElementById('senha').value = pservidor.senha
    document.getElementById('tel').value = pservidor.telefone
    document.getElementById('email').dataset.index = pservidor.index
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
        } else {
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

READ()


document.addEventListener('DOMContentLoaded', function () {
    var bt = document.querySelector('#Salvar')
    bt.addEventListener('click', createUpdate)

})

document.addEventListener('DOMContentLoaded', function () {
    var bted = document.querySelector('#tbody')
    bted.addEventListener('click', editDelete)
    
})

document.addEventListener('DOMContentLoaded', function () {
    var btCancel = document.querySelector('#Salvar')
    btCancel.addEventListener('click', fechar)
    
})