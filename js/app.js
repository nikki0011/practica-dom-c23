function cambiarTitulo(){
    console.log('desde la funcion cambiar titulo')
    const titulo = document.getElementById('titulo-modificable')
    console.log(titulo)
    titulo.textContent = 'Titulo nuevo'
    titulo.classList.add('text-primary')
}