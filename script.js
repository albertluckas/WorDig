console.log("asdd");
let cvs = document.getElementById("c0")
let cvs2=document.getElementById("c2")
let ctx2 =cvs2.getContext("2d");
let ctx = cvs.getContext("2d");
console.log(ctx);
ctx.fillRect(0,0,500,500);
ctx2.font="100px serif"
ctx2.fillText("answer",100,100)
cvs.addEventListener("click", e => {
    console.log(e.offsetX)

    ctx.clearRect(e.offsetX/cvs.clientWidth*500, e.offsetY/cvs.clientHeight*500 
        , 100, 100);
})

