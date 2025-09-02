
//Declaramos las variables
const cajaUnica = document.getElementById('caja-unica');
const titulo = document.querySelector(' #titulo2');

//Cambiar contenidos a elementos unicos
cajaUnica.innerText ="Cambio en el texto #1"
cajaUnica.innerHTML = "Cambio en el texto #2 "
cajaUnica.textContent = "Cambio en el texto #3 ";
titulo.innerText = "Manipulación de estilos css y clases con JavaScript"



//Declaramos las variables 
const cajas = document.querySelectorAll('.caja-contenidos');

//Cambiar contenidos a elementos multiples teniendo en cuenta 
cajas.forEach((caja, index) => {
    caja.textContent = 'caja multiple número '+ index;
    caja.style.color = 'blue';
    caja.style.textAlign = 'right';
    caja.style.fontSize = '20px';
}
);





