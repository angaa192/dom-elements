document.getElementById("domBtn").addEventListener("click", () => {
  const parent = document.getElementById("zona");
  const count = parent.children.length;
    // 1) Izvēlēties elementu
  const title = document.getElementById("demoTitle");

  // 2) Mainīt tekstu
  title.textContent = "Teksts tika nomainīts ar JavaScript!";

  // 3) Mainīt stilu
  title.style.borderBottom = "2px solid #313131ff";

  // 4) Izveidot jaunu elementu
  const box = document.createElement("div");
  if(count < 3 ) {
    box.style.background = "#fd0e2e";
  }else if (count < 6) {
    box.style.background = "#fd810eff";
  }else {
    box.style.background = "#b3ff00ff";
  }
  box.className = "box";

  // 5) Pievienot lapā
  const zona = document.getElementById("zona");
  zona.appendChild(box);

  // 6) Dzēst elementu pēc laika
  setTimeout(() => {
    box.remove();
  }, 3000);
});
 