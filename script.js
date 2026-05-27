console.log("asdd");
let cvs = document.getElementById("c0")
let cvs2 = document.getElementById("c2")
let ctx2 = cvs2.getContext("2d");
let ctx = cvs.getContext("2d");
let guessBox = document.getElementById("guessBox");
let solution;
let guesses;
let placedBoxes;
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
    placedBoxes = [];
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
    let width = box.actualBoundingBoxRight + box.actualBoundingBoxLeft;
    let height = box.actualBoundingBoxDescent + box.actualBoundingBoxAscent;
    let triesLeft = 10;

    let placedBox = false;
    while (!placedBox && triesLeft-- > 0) {
        placedBox = placeBox(width, height, word);
    }
    if (!placedBox) {
        console.log("placment failed")
        return false

    }
    ctx2.fillText(word, placedBox.x1 + box.actualBoundingBoxLeft, placedBox.y2 - box.actualBoundingBoxDescent)

}
function placeBox(width, height, word) {

    let tx = Math.random() * (500 - width);
    let ty = Math.random() * (500 - height)
    let box = { content: word, x1: tx, y1: ty, x2: tx + width, y2: ty + height };
    for (b2 in placedBoxes) {
        if (collideBoxes(box, placedBoxes[b2]))
            return false;
    }
    placedBoxes.push(box);

    ctx2.strokeRect(
        tx,
        ty,
        width, height);
    return box;

}

function collideBoxes(b1, b2) {
    if (
        b1.x2 < b2.x1 || b2.x2 < b1.x1 ||
        b1.y2 < b2.y1 || b2.y2 < b1.y1
    ) {
        return false;
    }

    return true;
}
function placeBoxes(n) {
    for (let i = 0; i < n; i++) {
        hideWord(i)

    }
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