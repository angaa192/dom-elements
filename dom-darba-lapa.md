# DOM un dinamiskais saturs

## Teorija
**DOM (Document Object Model)** ir lapas struktūras modelis, ko JavaScript var nolasīt un mainīt.  
DOM ir vajadzīgs dinamiskām lapām, lai bez pārlādes varētu mainīt saturu, stilus un elementus.

## Kāpēc DOM ir vajadzīgs dinamiskām vietnēm?
DOM ļauj reaģēt uz lietotāja darbībām (klikšķi, ievade), atjaunināt lapu, pievienot/izdzēst elementus un veidot interaktīvas funkcijas.

## 3 DOM elementu izvēles metodes
1. `document.getElementById()`
2. `document.querySelector()`
3. `document.querySelectorAll()` (vai `document.getElementsByClassName()`)

## Kods: izvēlēties elementu, mainīt tekstu un stilu
```js
const title = document.getElementById("demoTitle");
title.textContent = "Teksts tika nomainīts ar JavaScript!";
title.style.fontSize = "24px";
title.style.borderBottom = "2px solid black";
