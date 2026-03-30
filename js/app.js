function cambiarTitulo(){
    console.log('desde la funcion cambiar titulo')
    const titulo = document.getElementById('titulo-modificable')
    const titulo2 = document.getElementsByTagName('h2')
    console.log(titulo)
    titulo.textContent = 'Titulo nuevo'
    titulo.classList.add('text-primary')
}