console.log("asdd");
let cvs = document.getElementById("c0")
let cvs2 = document.getElementById("c2")
let ctx2 = cvs2.getContext("2d");
let ctx = cvs.getContext("2d");
let solution = words[Math.floor(Math.random() * words.length)]
console.log(solution);
ctx.fillRect(0, 0, 500, 500);
ctx2.font = "100px serif"

ctx2.fillText(solution, Math.random() * 300, 50 + Math.random() * 400, 200)
ctx.globalCompositeOperation ="xor"

cvs.addEventListener("click", e => {
    console.log(e.offsetX)

    let temp = ctx.createRadialGradient(
        (e.offsetX / cvs.clientWidth * 500) ,
        (e.offsetY / cvs.clientHeight * 500) ,
        0,
        (e.offsetX / cvs.clientWidth * 500) ,
        (e.offsetY / cvs.clientHeight * 500) ,
        50

    )
    temp.addColorStop(0,"black")
    temp.addColorStop(1, "#00000000")
    ctx.fillStyle = temp;
    
    ctx.fillRect(
        (e.offsetX / cvs.clientWidth * 500) - 50,
        (e.offsetY / cvs.clientHeight * 500) - 50,
        100, 100);
})

function e() {
    ctx.clearRect(0, 0, 500, 500);
    solution = words[Math.floor(Math.random() * words.length)]
    ctx2.clearRect(0, 0, 500, 500);
    ctx2.fillText(solution, Math.random() * 200, 50 + Math.random() * 400, 200)

}