console.log("asdd");
let cvs = document.getElementById("c0")
let ctx = cvs.getContext("2d");
console.log(ctx);
cvs.addEventListener("click", e => {
    console.log(e.offsetX)

    ctx.fillRect(e.offsetX/cvs.clientWidth*500, e.offsetY/cvs.clientHeight*500 , 10, 10);
})

