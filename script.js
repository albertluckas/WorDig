console.log("asdd");
let cvs = document.getElementById("c0")
let cvs2 = document.getElementById("c2")
let ctx2 = cvs2.getContext("2d");
let ctx = cvs.getContext("2d");
let guessBox = document.getElementById("guessBox");
let solution;
let guesses;
ctx.fillRect(0, 0, 500, 500);
ctx2.font = "100px serif"
//reveals some area 
cvs.addEventListener("click", e => {
    score++;

    let temp = ctx.createRadialGradient(
        (e.offsetX / cvs.clientWidth * 500),
        (e.offsetY / cvs.clientHeight * 500),
        0,
        (e.offsetX / cvs.clientWidth * 500),
        (e.offsetY / cvs.clientHeight * 500),
        50

    )
    temp.addColorStop(0, "#00000050")
    temp.addColorStop(0.5, "#00000020")
    temp.addColorStop(1, "#00000000")
    ctx.fillStyle = temp;

    ctx.fillRect(
        0, 0, 500, 500)
})
let score
//setup the game
function setup() {
    guesses = [];
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "black"
    ctx.fillRect(
        0, 0, 500, 500);

    ctx.globalCompositeOperation = "xor"
    ctx2.clearRect(0, 0, 500, 500);
    solution = words[Math.floor(Math.random() * words.length)]
    hideWord(solution);
    score = 0;
}

function hideWord(word) {
    let box = ctx2.measureText(word);
    let tx = Math.random() * (500);
    let ty = (Math.random() * (400)) 
    ctx2.fillText(word, tx, ty)
    ctx2.strokeRect(
        tx - box.actualBoundingBoxLeft,
        ty-box.actualBoundingBoxAscent,
        box.actualBoundingBoxRight - box.actualBoundingBoxLeft,
        box.actualBoundingBoxDescent + box.actualBoundingBoxAscent
    )
}

//setsup the game and clears to check that words were placed well
function setupAndClear() {
    setup()
    ctx.clearRect(0, 0, 500, 500)
}
setup()

//guesses a word
function makeGuess() {
    score++;
    let guess = guessBox.value;
    guesses.push(guess);
    console.log(guess)
    if (guess == solution) {
        window.alert("You got it!" + guesses)
    }
}