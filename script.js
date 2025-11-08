console.log("Welcome to Tic Tac Toe")
let music=new Audio("music.mp3")
let audioTurn=new Audio("ting.mp3")
let gameover=new Audio("gameover.mp3")
let turn="X"
let isgameover=false;

const changeTurn=()=>{
    return turn === "X" ? "O" : "X";

};
const checkWin=()=>{

    let boxtest = document.getElementsByClassName('boxtext');
    let wins=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6],
    ]
     wins.forEach(e => {
        if ((boxtest[e[0]].innerText === boxtest[e[1]].innerText) &&
            (boxtest[e[2]].innerText === boxtest[e[1]].innerText) &&
            (boxtest[e[0]].innerText !== "")) {

            document.querySelector('.info').innerText = boxtest[e[0]].innerText + " Won";
            isgameover = true;
            document.querySelector('.imgbox img').style.width = "200px";
    }
    });
    let filledBoxes = Array.from(boxtest).every(box => box.innerText !== "");
    if (filledBoxes && !isgameover) {
        document.querySelector('.info').innerText = "It's a Tie!";
        isgameover = true;
        document.querySelector('.imgbox img').style.width = "200px";
    }

}


// Game Logic
let boxes=document.getElementsByClassName("box");
Array.from(boxes).forEach(element=>{
    let boxtest=element.querySelector('.boxtext')
    element.addEventListener('click', () => {

        if(boxtest.innerText===''){
            boxtest.innerText=turn;
            turn=changeTurn();
            audioTurn.play();
            checkWin();
            if(!isgameover){
                 document.querySelector(".info").innerText = "Turn for " + turn;

            }
           



        }
    })
})
// Reset Button Logic
document.getElementById("reset").addEventListener("click", () => {
    let boxtexts = document.querySelectorAll(".boxtext");
    boxtexts.forEach(box => {
        box.innerText = ""; // Empty every box
    });
    
    turn = "X"; // Reset turn back to X
    isgameover = false; // Game is active again
    document.querySelector(".info").innerText = "Turn for " + turn;

    document.querySelector('.imgbox img').style.width = "0"; // Hide win image again
});
