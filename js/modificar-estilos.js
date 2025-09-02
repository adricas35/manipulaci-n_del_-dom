
const cajaUnicaEstilos = document.getElementById('estilo-unico');

//Cambiar contenidos a elementos unicos
cajaUnicaEstilos.style.backgroundColor = 'green';
cajaUnicaEstilos.style.fontSize = '30px';
cajaUnicaEstilos.style.textAlign ='center';
cajaUnicaEstilos.style.color= '#ffffff'; 

//cambiar estilos a elementos multiples teniendo en cuenta su padre
const cajaEstilo = document.querySelectorAll('#atributos .caja');

cajaEstilo.forEach((caja, index) => {
    caja.style.border = '2px dashed blue'
}
)


//manipulacion de clases

caja-classList.add('active');

