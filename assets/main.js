console.log("script caricato");

const number = document.querySelector("h1");

setInterval(() => {
    number.textContent = Math.floor(Math.random() * 100);

}, 500);