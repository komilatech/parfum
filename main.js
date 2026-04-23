let btnPlus = document.querySelector(".btnP");
let btnMinus = document.querySelector(".btnM");
let count = document.querySelector(".count");

btnPlus.addEventListener("click", function () {

    count.innerText++ > 9  ? alert('maxsimal 10 gacha')  : null;
    
    
});

btnMinus.addEventListener("click", function () {
  count.innerText--;
});
