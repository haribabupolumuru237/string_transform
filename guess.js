let secretnumber = Math.floor(Math.random()*101)
let guessleft = 8
let guesslist = []

const guessinput = document.getElementById("guessinput")
const submitbtn = document.getElementById("submitbtn")
const newgamebtn = document.getElementById("newgamebtn")
const remaining = document.getElementById("remaining")
const result = document.getElementById("result")

submitbtn.addEventListener("click",checkguess)
newgamebtn.addEventListener("click",newgame)

function checkguess(){
    let guess = Number(guessinput.value)

    if(guessinput.value === "" || guess < 0 || guess > 100){
        alert("please enter a number between 0 and 100")
        return
    }
    guesslist.push(guess)
    guessleft--
    remaining.textContent = `you have ${guessleft} guessess remaining.`

    if(guess === secretnumber){
        result.innerHTML = `<strong> correct ${secretnumber} is the number </strong> <br>
        <span> you guesses: ${guesslist.join(", ")} </span>`

        submitbtn.disabled = true
        return
    }

    if(guessleft === 0){
        result.innerHTML = `<strong>game over the number was ${secretnumber} </strong> <br>
         <span>your guesses: ${guesslist.join(", ")}</span>`
         submitbtn.disabled = true
         return
    }

    let message = ""
    if (guess < secretnumber){
        message = `<strong>${guess} is too low</strong>`
    }else{
        message = `<strong>${guess} is too high</strong>`
    }
    result.innerHTML = `${message} <br> <span>your guesses: ${guesslist.join(", ")}</span>`
    guessinput.value = ""
}

function newgame (){
    secretnumber = Math.floor(Math.random()*101)
    guessleft = 8
    guesslist = []


    guessinput.value = ""
    submitbtn.disabled = false
    result.innerHTML = ""
    remaining.textContent = "You have 8 guesses remaining."
}











