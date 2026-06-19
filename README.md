# Esercizi
Mostra un nuovo numero casuale ogni X secondi.

## Codifica
``` js
const number = document.querySelector("h1");

setInterval(() => {
    number.textContent = Math.floor(Math.random() * 100);

}, 500);

```