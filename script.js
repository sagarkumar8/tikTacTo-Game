 const boxes = document.querySelectorAll(".box");
 const gameinfo=document.querySelector(".gameInfo");
 const newGameBtn = document.querySelector(".btn");

 let currenPlayer;
 let gameGrid;
 const winningPosition =[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

//  create a function to initialise the game

function initGame()
{
  currenPlayer="x";
  gameGrid=["","","","","","","","",""];

  boxes.forEach((box,index)=>{
    box.innerText="";
    box.style.pointerEvents="all";
    box.classList = `box box${index+1}`
  })

  newGameBtn.classList.remove("active");
  gameinfo.innerText=`current player =${currenPlayer}`;
  
}
initGame();


function swapTern()
{
    if(currenPlayer==="x")
    {
        currenPlayer="o";
    }
    else{
        currenPlayer="x";
    }

    gameinfo.innerText=`Curren Player ${currenPlayer}`
}


function checkGameOver()
{  
    let answer="";
    
    winningPosition.forEach((position)=>{
        if((gameGrid[position[0]] !=="" || gameGrid[position[1]] !=="" || gameGrid[position[2]] !== "") 
            && ( gameGrid[position[0]]===gameGrid[position[1]]&& gameGrid[position[1]]===gameGrid[position[2]]))
        {
            if(gameGrid[position[0]]==="x")
            {
                answer ="x"
            }
            else {
                answer ="o"
            }

            boxes.forEach((box)=>{
                box.style.pointerEvents="none";
            })
            boxes[position[0]].classList.add("win");
            boxes[position[1]].classList.add("win");
            boxes[position[2]].classList.add("win");
        }
       

    });

    if(answer !== "")
    {
        gameinfo.innerText=`winner player -${answer}`;
        newGameBtn.classList.add("active");
        return;
    }

    let fillcount=0;
    gameGrid.forEach((box)=>{
        if(box !== "")
        {
            fillcount++;
        }
    })

    if(fillcount===9)
    {
        gameinfo.innerText="Draw !";
        newGameBtn.classList.add("active");
        }

}












function  handleclick(index)
{
    if(gameGrid[index]==="")
    {
        boxes[index].innerText=currenPlayer;
        gameGrid[index]=currenPlayer;
         boxes[index].style.pointerEvents="none";
      
        swapTern();
        checkGameOver();
    }
}




boxes.forEach( (box,index)=>{
    box.addEventListener("click",()=>{

        if(currenPlayer==="x" )
        {box.style.color="red";
        }
        else{
            box.style.color="blue";
        }

        handleclick(index);
       
        
    })

    
})

newGameBtn.addEventListener("click",initGame);
