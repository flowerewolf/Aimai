const pages = [
  "img/tavole/1.png",
  "img/tavole/2.png",
  "img/tavole/3.png",
  "img/tavole/4.png",
  "img/tavole/5.png",
  "img/tavole/6.png",
  "img/tavole/7.png",
  "img/tavole/8.png",
  "img/tavole/9.png",
  "img/tavole/10.png",

];


const mangaPage = document.getElementById("mangaPage");
const readerArea = document.getElementById("readerArea");
const pageCounter = document.getElementById("pageCounter");

let currentPage = 0;

function showPage() {
  mangaPage.src = pages[currentPage];
  pageCounter.textContent = `${currentPage + 1} / ${pages.length}`;
  localStorage.setItem("aimai-current-page", currentPage);
}

function nextPage() {
  if (currentPage < pages.length - 1) {
    currentPage++;
    showPage();
  }
}

function previousPage() {
  if (currentPage > 0) {
    currentPage--;
    showPage();
  }
}

readerArea.addEventListener("click", function(event) {
  if (event.clientX > window.innerWidth / 2) {
    nextPage();
  } else {
    previousPage();
  }
});

showPage();