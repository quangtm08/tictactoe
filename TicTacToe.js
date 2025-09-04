let currentTurn = "circle";
let gameContinue = true;

const cell = document.querySelectorAll(".cell");
cell.forEach(cell => {cell.addEventListener("click", takeTurn)});

function takeTurn(e){
  const mark = document.createElement("div");
  mark.classList.add(currentTurn);

    if(currentTurn == "circle"){
    mark.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>circle-outline</title><path d="M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" /></svg>';
  } else{
    mark.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M24 20.188l-8.315-8.209 8.2-8.282-3.697-3.697-8.212 8.318-8.31-8.203-3.666 3.666 8.321 8.24-8.206 8.313 3.666 3.666 8.237-8.318 8.285 8.203z"/></svg>';
  }

  currentTurn = currentTurn == "circle" ? "cross":"circle";


  e.target.appendChild(mark);
  console.log(`added ${currentTurn}`);
  e.target.removeEventListener("click", takeTurn);


  if(checkResult() == 'Circle wins'){
    console.log('Circle wins');
    cell.forEach(cell => cell.removeEventListener("click", takeTurn));
  } else if(checkResult() == 'Cross wins'){
    console.log('Cross wins');
    cell.forEach(cell => cell.removeEventListener("click", takeTurn));
  }
}


function checkResult(){
  let cellCheck = document.querySelectorAll(".cell");
  let winningCombos = [[0,1,2], [3,4,5], [6,7,8],
                        [0,3,6], [1,4,7], [2,5,8],
                        [0,4,8], [2,4,6]];
    
    
  const circleWins = winningCombos.some(array => 
      array.every(cell => 
      cellCheck[cell].firstChild?.classList.contains("circle")
    ));

  const crossWins = winningCombos.some(array => 
      array.every(cell =>
      cellCheck[cell].firstChild?.classList.contains("cross")
    ));
  

    if(circleWins == true){
      return `Circle wins`;
    } else if(crossWins == true){
      return `Cross wins`;
    } else {
      return null;
    }
}