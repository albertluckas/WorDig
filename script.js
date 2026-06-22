
let cvs = document.getElementById("c0")
let cvs2 = document.getElementById("c2")
let ctx = cvs.getContext("2d");
let ctx2 = cvs2.getContext("2d");
ctx2.font = "600 100px monospace"
let guessPreview = document.getElementById("guessPreview");
let guessesDisplay = document.getElementById("guessesDisplay");
let solution;
let guesses;
let clicks;
let guess;
let solved;
let placedBoxes;
let history;

let todaysNumber = getTodaysNumber()
let todaysRandomizer;
let todaysName;


//utils
function getTodaysNumber() {
    let now = Date.now()
    let initialTime = 1782141463958
    return Math.floor((now - initialTime) / 86400000)
}
function makeSrand(string) {
    let seed = cyrb128(string);
    let out = sfc32(seed[0], seed[1], seed[2], seed[3]);

    for (let i = 0; i < 10; i++) {
        out()
    }
    return out
}




//reveals some area 
cvs.addEventListener("click", e => {
    let xCord = e.offsetX / cvs.clientWidth * 500;
    let yCord = e.offsetY / cvs.clientHeight * 500;
    history.push(gradeClick(xCord, yCord, 0, -50));
    if (clicks == 0) {
        ctx.fillStyle = "brown"
        ctx.fillRect(0, 0, 500, 500);
        ctx.globalCompositeOperation = "destination-out"
        //remove prompt text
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
function setup(puzzle) {
    todaysRandomizer = makeSrand(puzzle.toString())
    todaysName = "Wordig #" + puzzle + ": " + puzzles[puzzle].name
    history = [];
    solution = puzzles[puzzle].words
    for (let i = 0; i < solution.length; i++) {
        solution[i] = solution[i].toUpperCase();

    }
    console.log(solution)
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
    ctx2.fillStyle = "black"
    solution.forEach(element => {
        hideWord(element)
    });
    clicks = 0;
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

    let tx = todaysRandomizer() * (500 - width);
    let ty = todaysRandomizer() * (500 - height)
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

//testing
//**places n boxes with 1...n inside them to stress test collisions and placment
//function placeBoxes(n) {
//    for (let i = 0; i < n; i++) {
//        hideWord(i)
//
//    }
//}
//setsup the game and clears to check that words were placed well
// function setupAndClear() {
//    setup(todaysNumber)
//    ctx.clearRect(0, 0, 500, 500)
//}
// */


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

        history.push("💬: ❌")

        guessesDisplay.appendChild(document.createTextNode(guess + " "))
    }
    else if (solved == 4) {
        dialog(makeResultsString())
    }
    guess = "";
    changeGuess();


}

const lengthEmojis = ["❓", "❓", "❓", "3️⃣/4️⃣", "2️⃣", "1️⃣", "❓", "❓", "❓"]
const numEmojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"]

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
    results = `${todaysName} in ${clicks + guesses.length} actions, ${percentDug}% dug
${history.join(`
`)}
${window.location.href}`


    return `<p>${todaysName}  in ${clicks + guesses.length} actions, ${percentDug}% dug</p>
    <p>${history.join("<br>")}</p>
    <p><a href="${window.location.href}">${window.location.href}</a></p>
    <div id="buttonRow"><button  type="button" id="copyButton" onclick="copy()">Copy results</button><button  type="button"  onclick="window.location.reload()"> Play again</button></div?`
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


async function copy() {
    const clipboardItem = new ClipboardItem({ ["text/plain"]: results });
    const button = document.getElementById("copyButton");
    button.innerHTML = "..."
    await navigator.clipboard.write([clipboardItem]);
    button.innerHTML = "Copied!"
}

//SRAND Stuff
//https://stackoverflow.com/questions/521295/seeding-the-random-number-generator-in-javascript
function sfc32(a, b, c, d) {
    return function () {
        a |= 0; b |= 0; c |= 0; d |= 0;
        let t = (a + b | 0) + d | 0;
        d = d + 1 | 0;
        a = b ^ b >>> 9;
        b = c + (c << 3) | 0;
        c = (c << 21 | c >>> 11);
        c = c + t | 0;
        return (t >>> 0) / 4294967296;
    }
}

function cyrb128(str) {
    let h1 = 1779033703, h2 = 3144134277,
        h3 = 1013904242, h4 = 2773480762;
    for (let i = 0, k; i < str.length; i++) {
        k = str.charCodeAt(i);
        h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
        h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
        h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
        h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
    }
    h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
    h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
    h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
    h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
    h1 ^= (h2 ^ h3 ^ h4), h2 ^= h1, h3 ^= h1, h4 ^= h1;
    return [h1 >>> 0, h2 >>> 0, h3 >>> 0, h4 >>> 0];
}
// Side note: Only designed & tested for seed generation,
// may be suboptimal as a general 128-bit hash.



//look man, the puzzles are plaintext. 
// Cheat if you want, but you could already do that by using a second device

const puzzles = [
    { "name": "Dishes", "words": ["mug", "cup", "plate", "bowl"] },
    { "name": "Precipitation", "words": ["hail", "rain", "snow", "sleet"] },
    { "name": "Gardening", "words": ["seed", "hoe", " soil", "water"] },
    { "name": "Farm animals", "words": ["sow", "oxen", "bull", "sheep"] },
    { "name": "Crops", "words": ["rye", "corn", "oats", "wheat"] },
    { "name": "Money", "words": ["coin", "bill", "spend", "save"] },
    { "name": "Flag day", "words": ["red", "white", "blue", "usa"] },
    { "name": "Parts of a tree", "words": ["root", "bark", "leaf", "bud"] },
    { "name": "Tools", "words": ["axe", "saw", "drill", "level"] },
    { "name": "Colors", "words": ["red", "blue", "green", "gray"] },
    { "name": "Bags", "words": ["tote", "purse", "back", "pack"] },
    { "name": "Fishing", "words": ["jig", "line", "bait", "hook"] },
    { "name": "Sick day", "words": ["ill", "rest", "soup", "fever"] },
    { "name": "Types of bread", "words": ["oat", "rye", "wheat", "white"] },
    { "name": "Coins", "words": ["dime", "cent", "nickel", "penny"] },
    { "name": "Parts of a foot", "words": ["nail", "heel", "toe", "ball"] },
    { "name": "Body parts", "words": ["arm", "toe", "head", "ankle"] },
    { "name": "Pets", "words": ["dog", "cat", "bird", "fish"] },
    { "name": "Race day", "words": ["track", "car", "fast", "win"] },
    { "name": "Mother's day", "words": ["brunch", "mom", "card", "gift"] },
    { "name": "Head coverings", "words": ["cap", "hat", "scarf", "visor"] },
    { "name": "Puzzles", "words": ["jig", "saw", "cross", "word"] },
    { "name": "Musical instruments", "words": ["drum", "piano", " uke", "sax"] },
    { "name": "BBQ", "words": ["grill", "hot", "dog", "burger"] },
    { "name": "Directions", "words": ["up", "down", "left", "right"] },
    { "name": "Drinks", "words": ["water", "pop", "milk", "juice"] },
    { "name": "Numbers", "words": ["one", "two", "three", "four"] },
    { "name": "Numbers", "words": ["five", "six", "nine", "ten"] },
    { "name": "Farm animals", "words": ["pig", "hen", "cow ", "lamb"] },
    { "name": "Insects", "words": ["fly", "gnat", "bee", "ant"] },
    { "name": "Balls", "words": ["ping", "pong", "base ", "foot"] },
    { "name": "Deserts", "words": ["cake", "pie", "ice", "cream"] },
    { "name": "Writing supplies", "words": ["pen", "paper", "ream", "pencil"] },
    { "name": "Circus", "words": ["big", "top", "side", "show"] },
    { "name": "Trees", "words": ["oak", "ash", "pine", "maple"] }
]





setup(todaysNumber)