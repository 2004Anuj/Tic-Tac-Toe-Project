let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGame = document.querySelector("#newGame");
let msg = document.querySelector(".msg");
let msgContainer = document.querySelector(".msg-container");

let turnX = true;

let winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const reset = () => {
    turnX = true;
    enablesBox();
    msgContainer.classList.add("hide");
    cnt = 0;
}

const disablesBox = () =>{
    for (let box of boxes){
        box.disabled = true;
    }
};

const enablesBox = () =>{
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

cnt = 0
boxes.forEach((box)=>{
    box.addEventListener("click", () => {
        console.log("Box Clixked");
        
        if(turnX){
            //Player X
            box.innerText = "X";
            turnX = false;
        } else{
            //Player O
            box.innerText = "O";
            turnX = true;
        }
        box.disabled = true;
        cnt += 1;
        console.log(cnt);
        checkWinner();
    });
});

const showWinner = (winner) =>{
    msg.innerText = `Congratulation! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disablesBox();
}

const checkWinner = () =>{
    for (let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1!="" && pos2!="" && pos3!=""){
            if ((pos1 === pos2) && (pos2 === pos3)){
                console.log("Winner", pos1);
                showWinner(pos1);
            };
        };

        if ((pos1!="" && pos2!="" && pos3!="") && cnt === 9){
            msg.innerText = "Draw! Start a new Game";
            msgContainer.classList.remove("hide");
            disablesBox();
        }
    };
};

resetBtn.addEventListener("click",reset);
newGame.addEventListener("click",reset);