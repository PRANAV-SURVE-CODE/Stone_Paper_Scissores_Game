
let userscore = 0;
let compscore = 0;
let msg = document.querySelector("#msg");

const choices = document.querySelectorAll(".choice");
const userScore  = document.querySelector("#you");
const compScore = document.querySelector("#opponent");

const playgame = (userchoice) => {
  console.log("user choice =" ,userchoice);
  const compchoice = gencompchoice();
  console.log("computer choice =" ,compchoice);

  if(userchoice === compchoice){
    drawgame();
  }else{
    if(userchoice === "rock"){
      userwin = compchoice === "paper" ? false : true;
    }else if(userchoice === "paper"){
      userwin = compchoice === "scissores" ? false : true;
    }else{
      userwin = compchoice === "rock" ? false : true;
    }
    showwinner(userwin , userchoice , compchoice);
  }
}

const showwinner = (userwin , userchoice , compchoice) => {
  if(userwin===true){
    console.log("you win!");
    msg.innerText = `you win  ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor = "green";
    userscore++;  
    userScore.innerText = userscore;
    
  }else{
    console.log("you lose");
    msg.innerText = `you lose ${compchoice} beats ${userchoice}`;
    msg.style.backgroundColor = "red";
    compscore++;
    compScore.innerText = compscore;
  }
}

const gencompchoice = () => {
  const options = ["rock" , "paper" , "scissores"];
  const idx = Math.floor(Math.random()*3);
  return options[idx];
}

const drawgame = () =>{
  console.log("game was draw");
  msg.innerText = "game draw";
  msg.style.backgroundColor = "gray";
}

choices.forEach((choice) => {
  console.log(choice);
  choice.addEventListener("click" , () =>{
    const userchoice = choice.getAttribute("id");
    console.log("choice was clicked",userchoice);
    playgame(userchoice);
  })
})