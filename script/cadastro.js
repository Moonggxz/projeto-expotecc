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
            telefone: document.querySelector('#tel').value

        }

        
    }
}