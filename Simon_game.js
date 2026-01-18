let gameSeq=[];
let userSeq=[];
let btns = ["pink","green","orange","blue"];
let started=false;
let level=0;
let highest=0;

let h2=document.querySelector('h2');

document.addEventListener("keypress",function (){
    if(started == false){
        started = true;
        console.log("Game started");
        levelUp();
    }
});

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function (){
        btn.classList.remove("flash");
    },250);
}


function levelUp() {
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*4);
    let randClr=btns[randIdx];
    let randbtn=document.querySelector(`.${randClr}`);
    btnflash(randbtn);
    gameSeq.push(randClr);
    console.log(gameSeq);
    console.log(gameSeq);
    // console.log(randIdx);
    // console.log(randbtn);
    // console.log(randClr);
}

function checkAns(idx){
    // console.log("curren level : ",level);
    if ( userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor="white";
        },150);
        if(level >= highest){
            highest=level;
        }
        h2.innerHTML=`Game Over! your score was <b> ${level}</b> <br>Highest Score is ${highest} <br> Press any key to restart.`
        reset();
    }

}

function btnpress(){
    console.log("button was pressed");
    console.log(this);
    btnflash(this);
    
    // this can be differentiate by applying a diff color in background for user press
    // by creating a new class in css -> .userflash{ bg-color : green;} after this create a new function in js 
    // function userflash(btn){ btn.classList.add("userflash");   setTimeout(function(){   btn.classList.remove("userflash");   },250);}
    let btn=this;
    userclr=btn.getAttribute("id");
    userSeq.push(userclr);
    checkAns(userSeq.length -1);
}


let allbtns=document.querySelectorAll(".btn");
for( let btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}