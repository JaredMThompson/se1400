const content = document.getElementById("content");
const modal = document.getElementById("selection-modal")
console.log(content);
let cardsHTML = "";
for (const item of presetImages){
    cardsHTML += `<div class="card" id="${item.id}"><img src="${item.src}"><h2>${item.title}</h2></div>`
}
content.innerHTML = cardsHTML;
content.style.height = 'auto';
console.log(content);
modal.showModal();
modal.addEventListener("click", function(){
    modal.close();
});