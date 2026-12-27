const shrBtn = document.querySelector(".share-button");
const shrPanel = document.querySelector("#share-panel");
shrBtn.addEventListener("click", () => { 
    shrPanel.hidden = !shrPanel.hidden;
    shrBtn.setAttribute("aria-expanded", !shrPanel.hidden);
 });