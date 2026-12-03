function abrirMenu() {
                if (conteudo.style.display == 'flex') {
                    conteudo.style.display = 'none'
                } else {
                    conteudo.style.display = 'flex'
                }
            }

function mudouTamanho() {
            if (window.innerWidth >= 768) {
                conteudo.style.display = 'block'
            } else { conteudo.style.display = 'none' }
        }