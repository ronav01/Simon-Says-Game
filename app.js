// 1st step :-  Game Start 
// 2nd step :- Level 1 game 
// 3rd step :- flash the button 
// Press the button wihch has flashed .

let gameSeq=[];
let userSeq=[];
let btns = ["yellow", "red", "blue", "green"];

let started = false;
let level = 0;

let h5 = document.querySelector("h5");

// 1st stpep 
document.addEventListener("keypress", function(){
    
    if(started == false){
        console.log("game Start");
        started = true;
        levelUp();
    }

});

// 3rd Step 
function gameFlash(btn){
    btn.classList.add("flash");
   setTimeout (function(){
    btn.classList.remove("flash");
   },300);
}

function userFlash(btn){
    btn.classList.add("userflash");
   setTimeout (function(){
    btn.classList.remove("userflash");
   },300);
}
//2nd step
function levelUp(){
    userSeq=[];
    level++;
    h5.innerText = `Level ${level}`

    //random btn flash
    let randIdx = Math.floor(Math.random()*3);
    let randcolor = btns[randIdx];
    let randBtn = document.querySelector(`.${randcolor}`)
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randBtn);
    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

 function checkAns(idx){
    console.log("current leve", level);
    // let idx = level-1;
   
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp, 1000);
        }
      
    }else{
        h5.innerHTML = `Game Over !, Your score was <b>${level}</b> <br>Press any key to start.`
        document.querySelector("body").style.backgroundColor = "red";
       setTimeout(() => {
        document.querySelector("body").style.backgroundColor = "white";
       }, 150);
        reset();
    }
    
 }

// btn press for all 
function btnPress(){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtn = document.querySelectorAll(".btn");
for(btn of allBtn){
    btn.addEventListener("click",btnPress)
}

function reset(){
  started = false;
  userSeq = [];
  gameSeq = [];
  level = 0;  
}