const board=document.querySelector(".board");
const startBtn=document.querySelector(".btn-start");
const modal=document.querySelector(".modal");
const startGameModal=document.querySelector(".start-game");
const gameOverModal=document.querySelector(".game-over");
const restartBtn=document.querySelector(".btn-restart");

const highscoreElement=document.querySelector("#high-score");
const scoreElement=document.querySelector("#score");
const timeElement=document.querySelector("#time");

let highscore=localStorage.getItem("highscore")?parseInt(localStorage.getItem("highscore")):0;
let score=0;
let time=`00:00`; 
highscoreElement.innerText=highscore;

const blockHeight=40;
const blockWidth=40;

const cols=Math.floor(board.clientWidth/blockWidth);
const rows=Math.floor(board.clientHeight/blockHeight);
let intervalId=null;
let timerIntervalId=null;


let food={x:Math.floor(Math.random()*cols),y:Math.floor(Math.random()*rows)};

const blocks={};
let snake=[{x:1,y:3}];
let direction="down";

for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++ ){
        const block =document.createElement("div");
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`]=block;
    }
}
window.onload = () => {
  modal.style.display = "flex";
  startGameModal.style.display = "flex";
  gameOverModal.style.display = "none";
};
let speed = window.innerWidth < 540 ? 500 : 300;


function render(){

    let head=null;
    blocks[`${food.y}-${food.x}`].classList.add("food");

    if(direction==="left"){
        head={x:snake[0].x-1,y:snake[0].y};
    }
    else if(direction==="right"){
        head={x:snake[0].x+1,y:snake[0].y};
    }
    else if(direction==="up"){
        head={x:snake[0].x,y:snake[0].y-1};
    }
    else if(direction==="down"){
        head={x:snake[0].x,y:snake[0].y+1};
    }

    if(head.x<0 || head.x>=cols || head.y<0 || head.y>=rows){
       
        clearInterval(intervalId);
        clearInterval(timerIntervalId);
        modal.style.display="flex";
        startGameModal.style.display="none";
        gameOverModal.style.display="flex";
        return;
    }

     if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    clearInterval(intervalId);
    clearInterval(timerIntervalId);
    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";
    return;
  }


    if(head.x===food.x && head.y===food.y){
        blocks[`${food.y}-${food.x}`].classList.remove("food");
        food={x:Math.floor(Math.random()*cols),y:Math.floor(Math.random()*rows)};
        blocks[`${food.y}-${food.x}`].classList.add("food");
        snake.unshift(head);

        score+=10;
        scoreElement.innerText=score;
        if(score>highscore){
            highscore=score;
            localStorage.setItem("highscore",highscore.toString());
        }
    }

    snake.forEach(segment=>{
        blocks[`${segment.y}-${segment.x}`].classList.remove("fill");
    })
    snake.unshift(head);
    snake.pop();

    snake.forEach(segment=>{
        blocks[`${segment.y}-${segment.x}`].classList.add("fill");
    }
    )
}




startBtn.addEventListener("click",()=>{
     clearInterval(intervalId);
  clearInterval(timerIntervalId);

  // hide all modals
  modal.style.display = "none";

   snake = [{ x: 1, y: 3 }];
  direction = "down";
  score = 0;
  time = "00:00";
  scoreElement.innerText = score;
  timeElement.innerText = time;
let speed = window.innerWidth < 540 ? 500 : 300;
  render();

    intervalId=setInterval(()=>{
        render();
    },speed)
    timerIntervalId=setInterval(()=>{
        let [minutes,seconds]=time.split(":").map(Number);
        if(seconds==59){
            minutes++;
            seconds=0;
        } else {
            seconds++;
        }
        time=`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        timeElement.innerText=time;
    },1000)
})

restartBtn.addEventListener("click",restartGame);

function restartGame(){
      // safely remove old food
  if (blocks[`${food.y}-${food.x}`]) {
    blocks[`${food.y}-${food.x}`].classList.remove("food");
  }
     snake.forEach(segment => {
  const block = blocks[`${segment.y}-${segment.x}`];
  if (block) {
    block.classList.remove("fill");
  }
});
let speed = window.innerWidth < 540 ? 500 : 300;
    direction="down";
    score=0;
    time=`00:00`;
    scoreElement.innerText=score;
    timeElement.innerText=time;
    highscoreElement.innerText=highscore;
    modal.style.display="none";
    startGameModal.style.display="none";
    gameOverModal.style.display="none";
    snake=[{x:1,y:3}];
    food={x:Math.floor(Math.random()*cols),y:Math.floor(Math.random()*rows)};
    
    render();
    intervalId=setInterval(()=>{
    render();
},speed);

timerIntervalId=setInterval(()=>{
        let [minutes,seconds]=time.split(":").map(Number);
        if(seconds==59){
            minutes++;
            seconds=0;
        } else {
            seconds++;
        }
        time=`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        timeElement.textContent=time;
    },1000)

}

addEventListener("keydown",(event)=>{
    if(event.key=="ArrowUp")
        direction="up";
    else if(event.key=="ArrowDown")
        direction="down";
    else if(event.key=="ArrowLeft")
        direction="left";
    else if(event.key=="ArrowRight")
        direction="right";
});



// swipe controls for mobile
let startX, startY;

board.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});

board.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  let endY = e.changedTouches[0].clientY;
  let dx = endX - startX;
  let dy = endY - startY;

  if (Math.abs(dx) > Math.abs(dy)) {
    // horizontal swipe
    if (dx > 0 && direction !== "left") direction = "right";
    else if (dx < 0 && direction !== "right") direction = "left";
  } else {
    // vertical swipe
    if (dy > 0 && direction !== "up") direction = "down";
    else if (dy < 0 && direction !== "down") direction = "up";
  }
});
