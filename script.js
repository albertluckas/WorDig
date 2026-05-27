console.log("asdd");
let cvs = document.getElementById("c0")
let cvs2=document.getElementById("c2")
let ctx2 =cvs2.getContext("2d");
let ctx = cvs.getContext("2d");
let solution =words[Math.floor(Math.random()*words.length)]
console.log(solution);
ctx.fillRect(0,0,500,500);
ctx2.font="100px serif"

ctx2.fillText(solution,Math.random()*200,Math.random()*400,200)
cvs.addEventListener("click", e => {
    console.log(e.offsetX)

    ctx.clearRect(e.offsetX/cvs.clientWidth*500, e.offsetY/cvs.clientHeight*500 
        , 100, 100);
})

