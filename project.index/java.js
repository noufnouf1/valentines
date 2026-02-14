const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const row = document.getElementById("row");
const gift1 = document.getElementById("gift1");
const gift2 = document.getElementById("gift2");
const gift3 = document.getElementById("gift3");
const pagegift1 = document.getElementById("pagegift1");
const pagegift2 = document.getElementById("pagegift2");
const pagegift3 = document.getElementById("pagegift3");
const Return = document.getElementById("return");

let yesSIZE = 1;
let noSIZE = 1;
let gapSIZE = 50;

page1.addEventListener("click", () => {
    page1.style.display = "none";
    page2.style.display = "flex";
});

page2.addEventListener("click", function() {
    page2.style.display = "none";
    page3.style.display = "flex";
});

page3.addEventListener("click", function() {
    page3.style.display = "none";
    page4.style.display = "flex";
});  

no.addEventListener("click", function() {
    yesSIZE += 0.15;
    yes.style.transform = `scale(${yesSIZE})`;
    noSIZE -= 0.15;
    no.style.transform = `scale(${noSIZE})`;
    gapSIZE += 10;
    row.style.gap = gapSIZE + "px";

    if ( noSIZE < 0.3) {
        noSIZE = 0.3;
    }

    if ( yesSIZE > 2) {
        yes.style.backgroundColor = "green";
        yes.style.borderColor = "green";
        yes.style.color = "white";
        yes.innerText = "please baby ";
    }
});
yes.addEventListener("click" , function () {
    page4.style.display = "none";
    page5.style.display = "flex";
});

gift1.addEventListener("click", function() {
    page5.style.display = "none";
    pagegift1.style.display = "flex";
});

Return.addEventListener("click", function () {
    pagegift1.style.display = "none";
    page5.style.display = "flex";
});
gift2.addEventListener("click" , function (){
    page5.style.display = "none";
    pagegift2.style.display = "flex";
});
pagegift2.addEventListener("click", function () {
    pagegift2.style.display = "none";
    page5.style.display = "flex";
});
gift3.addEventListener("click" , function () {
    page5.style.display = "none";
    pagegift3.style.display = "flex";
});
pagegift3.addEventListener("click",function (){
    pagegift3.style.display = "none";
    page5.style.display = "flex";
});