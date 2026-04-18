const icons=[
"bi-heart","bi-heart",
"bi-star","bi-star",
"bi-moon","bi-moon",
"bi-cloud","bi-cloud",
"bi-music-note","bi-music-note",
"bi-lightning","bi-lightning",
"bi-telephone","bi-telephone",
"bi-camera","bi-camera"
]

let board=document.getElementById("gameBoard")

let moves=0
let timer=0
let interval

let firstCard=null
let secondCard=null

let lock=false
let matches=0

function shuffle(array){
return array.sort(()=>Math.random()-0.5)
}

function startGame(){

board.innerHTML=""

let shuffled=shuffle([...icons])

shuffled.forEach(icon=>{

let card=document.createElement("div")
card.classList.add("card-box")

card.innerHTML=`
<div class="card-inner">
<div class="card-front"></div>
<div class="card-back">
<i class="bi ${icon}"></i>
</div>
</div>
`

card.addEventListener("click",()=>flipCard(card))

board.appendChild(card)

})

}

function flipCard(card){

if(lock || card.classList.contains("flip")) return

if(moves===0 && timer===0){
startTimer()
}

card.classList.add("flip")

if(!firstCard){
firstCard=card
return
}

secondCard=card
moves++

document.getElementById("moves").innerText=moves

checkMatch()

}

function checkMatch(){

let icon1=firstCard.querySelector("i").className
let icon2=secondCard.querySelector("i").className

if(icon1===icon2){

firstCard.classList.add("matched")
secondCard.classList.add("matched")

matches++

resetTurn()

if(matches===8){
winGame()
}

}else{

lock=true

setTimeout(()=>{

firstCard.classList.remove("flip")
secondCard.classList.remove("flip")

resetTurn()

},900)

}

}

function resetTurn(){

firstCard=null
secondCard=null
lock=false

}

function startTimer(){

interval=setInterval(()=>{

timer++

let min=String(Math.floor(timer/60)).padStart(2,"0")
let sec=String(timer%60).padStart(2,"0")

document.getElementById("time").innerText=`${min}:${sec}`

},1000)

}

function winGame(){

clearInterval(interval)

document.getElementById("finalMoves").innerText=moves
document.getElementById("finalTime").innerText=document.getElementById("time").innerText

let modal=new bootstrap.Modal(document.getElementById("winModal"))
modal.show()

}

function resetGame(){

let modalElement=document.getElementById("winModal")
let modal=bootstrap.Modal.getInstance(modalElement)

if(modal){
modal.hide()
}

moves=0
timer=0
matches=0

document.getElementById("moves").innerText=0
document.getElementById("time").innerText="00:00"

clearInterval(interval)

startGame()

}

startGame()