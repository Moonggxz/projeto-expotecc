function abrirMenu() {
                if (conteudo.style.display == 'flex') {
                    conteudo.style.display = 'none'
                } else {
                    conteudo.style.display = 'flex'
                }
            }

function mudouTamanho() {
            if (window.innerWidth >= 767) {
                conteudo.style.display = 'flex'
            } else { conteudo.style.display = 'none' }
        }

function entrar_h1() {
            titulo.style.cursor = 'pointer'
        }