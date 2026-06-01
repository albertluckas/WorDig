
let cvs = document.getElementById("c0")
let cvs2 = document.getElementById("c2")
let ctx2 = cvs2.getContext("2d");
let ctx = cvs.getContext("2d");
let guessPreview = document.getElementById("guessPreview");
let guessesDisplay = document.getElementById("guessesDisplay");
let solution;
let guesses;
let clicks;
let guess;
let solved;
let placedBoxes;
let history;
ctx.fillRect(0, 0, 500, 500);
ctx2.font = "600 100px monospace"



setup()

//reveals some area 
cvs.addEventListener("click", e => {
    let xCord = e.offsetX / cvs.clientWidth * 500;
    let yCord = e.offsetY / cvs.clientHeight * 500;
    history.push(gradeClick(xCord, yCord, 0, -50));
    if (clicks == 0) {
        ctx.fillStyle = "brown"
        ctx.fillRect(0, 0, 500, 500);
        ctx.globalCompositeOperation = "destination-out"
        //should do this in setup, oh well
    }

    clicks++;

    let temp = ctx.createRadialGradient(xCord, yCord, 0, xCord, yCord, 75)
    temp.addColorStop(0, "#000000FF")
    temp.addColorStop(0.5, "#00000080")
    temp.addColorStop(1, "#00000000")
    ctx.fillStyle = temp;

    ctx.fillRect(
        0, 0, 500, 500)
    makeResultsString();
})
//setup the game
function setup() {
    history = [];
    solved = 0;
    guess = "Use the keyboard to make a guess";
    changeGuess();
    guesses = [];
    placedBoxes = [];
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "brown"
    ctx.fillRect(0, 0, 500, 500);
    ctx.fillStyle = "black";
    ctx.font = "600 100px monospace"
    ctx.fillText("Click here to", 25, 200, 450, 450)
    ctx.fillText("dig for words", 25, 300, 450, 400)


    ctx2.clearRect(0, 0, 500, 500)
    let temp = ctx2.createRadialGradient(0, 0, 0, 500, 0, 500);
    temp.addColorStop(0, "blue");
    temp.addColorStop(1, "#00000000")
    ctx2.fillStyle = "Tomato"
    ctx2.fillRect(0, 0, 500, 500);
    solution = [];
    ctx2.fillStyle = "black"
    hideWord(addSolution(5));
    hideWord(addSolution(4));
    hideWord(addSolution(3));
    hideWord(addSolution(3));
    clicks = 0;
}
function addSolution(len) {
    let temp = "";
    while (temp.length != len) {
        console.log("looking for word of length " + len)
        temp = words[Math.floor(Math.random() * words.length)].toUpperCase();
    }

    solution.push(temp);
    return temp;

}
//tries to hide a word. May fail, but will not often for sparse puzzles, which we should make
function hideWord(word) {
    let box = ctx2.measureText(word);
    let width = box.actualBoundingBoxRight + box.actualBoundingBoxLeft;
    let height = box.actualBoundingBoxDescent + box.actualBoundingBoxAscent;
    let triesLeft = 10;

    let placedBox = false;
    let fudge = 0;
    while (!placedBox) {//should recurse like n-queens and replace prev instead of fudging
        placedBox = placeBox(width, height, word, fudge);
        console.log("placement retry")
        fudge++;
    }
    if (!placedBox) {
        console.log("placment failed")
        return false

    }
    ctx2.fillText(word, placedBox.x1 + box.actualBoundingBoxLeft, placedBox.y2 - box.actualBoundingBoxDescent)
    return word;
}

function placeBox(width, height, word, fudge) {

    let tx = Math.random() * (500 - width);
    let ty = Math.random() * (500 - height)
    let box = { content: word, x1: tx, y1: ty, x2: tx + width, y2: ty + height };
    for (b2 in placedBoxes) {
        if (collideBoxes(box, placedBoxes[b2], fudge))
            return false;
    }
    placedBoxes.push(box);

    //ctx2.strokeRect(tx, ty, width, height);
    return box;

}

function collideBoxes(b1, b2, fudge) {
    if (
        b1.x2 < b2.x1 + fudge || b2.x2 < b1.x1 + fudge ||
        b1.y2 < b2.y1 + fudge || b2.y2 < b1.y1 + fudge
    ) {
        return false;
    }

    return true;
}

//testing: places n boxes with 1...n inside them to stress test collisions and placment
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

//guesses a word
function makeGuess() {
    guesses.push(guess);

    let correct = false;
    for (let i = 0; i < solution.length; i++) {
        if (guess == solution[i]) {
            solution[i] = NaN
            document.getElementById("ans" + i).innerHTML = guess;
            correct = true;
            solved++;
            history.push("💬: ✔️" + numEmojis[i])
        }
    }
    if (!correct) {

        history.push("💬: ❌" + lengthEmojis[guess.length])

        guessesDisplay.appendChild(document.createTextNode(guess + " "))
    }
    else if (solved == 4) {
        dialog(makeResultsString())
    }
    guess = "";
    changeGuess();


}

let lengthEmojis = ["❓", "❓", "❓", "3️⃣/4️⃣", "2️⃣", "1️⃣", "❓", "❓", "❓"]

let numEmojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"]
function gradeClick(x, y, r1, r2) {//r1: radius for direct hit, r2 rad for near hit
    let box = { x1: x, x2: x, y1: y, y2: y }
    console.log(box)
    console.log(placedBoxes)
    out = "🪏"
    let haveHit = false
    for (let i = 0; i < placedBoxes.length; i++) {
        if (collideBoxes(placedBoxes[i], box, r2)) {//cursed don't @ me
            if (!haveHit) {
                out += ": ";
            }
            else {
                out += ", ";
            }
            if (collideBoxes(placedBoxes[i], box, r1)) {
                out += "🎯";
            }
            else {
                out += "👀";
            }
            out += numEmojis[i];
            haveHit = true;


        }
    }
    if (!haveHit) {
        out += ": ❌"
    }
    console.log(out)
    return out;


}
function makeResultsString() {

    let sumAlpha = 0
    const pixArr = ctx.getImageData(0, 0, 500, 500).data;
    let i = 3;
    while (i < pixArr.length) {
        //console.log(pixArr[i] / 255)
        sumAlpha += Math.floor(pixArr[i] / 255)
        i += 16//4 pixels later( each pixel is RGBA=4)
    }
    let percentDug = Math.floor(100 - 100 * sumAlpha / i * 16)//approx. average 
    console.log(percentDug);
    results = `WorDig #000 (randomized)  in ${clicks + guesses.length} actions, ${percentDug}% dug
${history.join(`
`)}
${window.location.href}`


    return `<p>WorDig #000 (randomized)  in ${clicks + guesses.length} actions, ${percentDug}% dug</p>
    <p>${history.join("<br>")}</p>
    <p><a href="${window.location.href}">${window.location.href}</a></p>
    <div id="buttonRow"><button  type="button" id="copyButton" onclick="copy()">Copy results</button><button  type="button"  onclick="window.location.reload()"> Play again</button></div?`
}

async function copy() {
    const clipboardItem = new ClipboardItem({ ["text/plain"]: results });
    const button=document.getElementById("copyButton");
    button.innerHTML="..."
    await navigator.clipboard.write([clipboardItem]);
    button.innerHTML="Copied!"
}
//keyboard input
document.addEventListener("keydown", e => {

    console.log(e.key)
    if (e.key == "Backspace") {
        bkspcGuess();
    }
    if (e.key == "Delete") {
        clearGuess()
    }
    if (e.key == "Enter") {
        e.preventDefault()
        makeGuess()
    }
    if (e.key == " ") {
        return;
    }
    if (e.key.length == 1 && !e.repeat)
        enterChar(e.key)
})
function enterChar(char) {
    if (guess == "Use the keyboard to make a guess")
        guess = ""
    guess += char;
    guess = guess.toUpperCase()
    changeGuess();
}
function clearGuess() {
    guess = "";
    changeGuess();
}
function bkspcGuess() {
    guess = guess.split("").splice(0, guess.length - 1).join("");//splice returns the removed elements Join defaults to ","
    changeGuess();
}

function changeGuess() {

    guessPreview.innerHTML = guess ? guess : "...";

}
function dialog(e) {
    console.log("dialog", e);
    let old = document.querySelector("dialog");
    if (old) {
        old.remove();
    }
    const dialog = document.createElement("dialog");
    dialog.innerHTML = e;
    dialog.classList += " dialog";
    dialog.closedBy = "none"
    document.body.appendChild(dialog);
    dialog.showModal();
};