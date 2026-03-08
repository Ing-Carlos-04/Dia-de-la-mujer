const mensajes = [

"Las mujeres tienen el poder de cambiar el mundo.",
"La valentía de una mujer puede inspirar generaciones.",
"Cada mujer tiene una historia que merece ser escuchada.",
"Las mujeres son símbolo de fortaleza y resiliencia.",
"El talento de una mujer no tiene límites.",
"Las mujeres hacen del mundo un lugar mejor.",
"Una mujer fuerte inspira a otras mujeres.",
"La igualdad comienza reconociendo el valor de las mujeres.",
"Las mujeres transforman sueños en realidad.",
"Detrás de cada logro hay mujeres extraordinarias.",
"El coraje de una mujer puede mover montañas.",
"Las mujeres construyen futuro cada día.",
"El mundo avanza gracias a mujeres valientes.",
"La voz de una mujer merece ser escuchada.",
"Las mujeres iluminan el camino hacia un mundo mejor.",
"Ser mujer es ser fuerza, inteligencia y corazón.",
"Cada mujer tiene el poder de hacer historia.",
"Las mujeres son líderes, creadoras y soñadoras.",
"El respeto y la igualdad hacen un mundo mejor.",
"Las mujeres merecen reconocimiento todos los días.",
"Una mujer segura de sí misma cambia el mundo.",
"Las mujeres son inspiración para toda la humanidad.",
"El talento femenino transforma comunidades.",
"Las mujeres son ejemplo de perseverancia.",
"Las mujeres hacen historia todos los días.",
"Cada mujer tiene una fuerza única.",
"El mundo necesita más voces femeninas.",
"La creatividad de las mujeres cambia el futuro.",
"Las mujeres son fuente de sabiduría y fortaleza.",
"Las mujeres merecen igualdad y oportunidades."

];

function mostrarMensaje(){

let random = mensajes[Math.floor(Math.random()*mensajes.length)];

let card = document.getElementById("mensaje");

card.style.display="block";

card.innerHTML=random;

}

/* flores cayendo */

for(let i=0;i<25;i++){

let flower=document.createElement("div");

flower.classList.add("flower");

flower.innerHTML="🌸";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=(3+Math.random()*5)+"s";

document.body.appendChild(flower);

}