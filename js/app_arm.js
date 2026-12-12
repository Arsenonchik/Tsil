// =====================================
// ԾԻԼ APP.JS
// =====================================



// =====================================
// TREE DATABASE
// =====================================


const trees = {


    masreni: {

        name: "Մասրենի",

        time: 25,

        images: [

            "assets/trees/masreni/seed.jpg",

            "assets/trees/masreni/flower.jpg",

            "assets/trees/masreni/fruit.jpg"

        ],

        info:
        "Մասրենին Հայաստանի լեռնային շրջաններում աճող ծառ է։"


    },



    tsirani: {

        name: "Ծիրանենի",

        time: 60,

        images: [

            "assets/trees/tsirani/seed.jpg",

            "assets/trees/tsirani/flower.jpg",

            "assets/trees/tsirani/fruit.jpg"

        ],

        info:
        "Ծիրանենին հայկական հայտնի պտղատու ծառ է։"


    },



    nrneni: {

        name: "Նռնենի",

        time: 90,

        images: [

            "assets/trees/nrneni/seed.jpg",

            "assets/trees/nrneni/flower.jpg",

            "assets/trees/nrneni/fruit.jpg"

        ],

        info:
        "Նռնենին հայկական մշակույթի խորհրդանիշ ծառերից է։"


    }


};







// =====================================
// VARIABLES
// =====================================

let gameOver = false;

let selectedTree = trees.masreni;

let currentStage = -1;
let totalTime =
selectedTree.time * 60;


let timeLeft =
totalTime;



let timer = null;


let running = false;


let waterTimer = null;


let waterAnswered = false;

// =====================================
// GARDEN STORAGE
// =====================================


let garden = JSON.parse(
    localStorage.getItem("tsilGarden")
)
||
{
    masreni: 0,
    tsirani: 0,
    nrneni: 0,
    dry: 0
};



let selectedTreeKey = "masreni";

// =====================================
// HTML ELEMENTS
// =====================================


const minutes =
document.getElementById("minutes");


const seconds =
document.getElementById("seconds");



const startButton =
document.getElementById("start");



const progressCircle =
document.querySelector(".circle-progress");



const currentTree =
document.getElementById("currentTree");


const treeTitle =
document.getElementById("treeTitle");


const treeStage =
document.getElementById("treeStage");



const treeCards =
document.querySelectorAll(".tree");







// =====================================
// TIMER
// =====================================


function updateTimer(){


    let min =
    Math.floor(timeLeft / 60);


    let sec =
    timeLeft % 60;



    minutes.textContent =
    String(min).padStart(2,"0");


    seconds.textContent =
    String(sec).padStart(2,"0");



    updateProgress();


    updateTreeGrowth();



}





function startTimer(){


    if(timeLeft <= 0){

        resetTree();

    }


    if(running)
        return;


    running=true;

    startButton.textContent =
    "ԴԱԴԱՐ";



    startWaterSystem();



    timer=setInterval(()=>{


        timeLeft--;


        updateTimer();



        if(timeLeft<=0){


            finishTree();


        }



    },1000);



}







function stopTimer(){


    clearInterval(timer);


    running=false;


    startButton.textContent =
    "ՍԿՍԵԼ";


}







startButton.onclick = () => {

    if (gameOver) {

        resetTree();
        return;

    }

    if (running) {

        stopTimer();

    } else {

        startTimer();

    }

};







// =====================================
// TREE SELECT
// =====================================


treeCards.forEach(card => {

    card.onclick = () => {

        tempTreeKey = card.dataset.tree;
        selectedTreeKey = tempTreeKey;
        tempTree = trees[tempTreeKey];

        popup.style.display = "flex";

        popupTitle.textContent = tempTree.name;
        popupText.textContent = tempTree.info;
        popupImage.src = tempTree.images[2]; // կամ images[0], եթե ուզում ես ցույց տալ ծիլը

    };

});




function resetTree() {
    gameOver = false;

    clearTimeout(waterTimer);

    clearInterval(timer);

    running = false;

    startButton.textContent = "ՍԿՍԵԼ";

    stopTimer();

    totalTime = selectedTree.time * 60;
    timeLeft = totalTime;

    currentStage = 0;

    currentTree.src = selectedTree.images[0];
    treeTitle.textContent = selectedTree.name;
    treeStage.textContent = "🌱 Ծիլ";

    updateProgress();
    updateTimer();

}








// =====================================
// TREE GROWTH
// =====================================


function updateTreeGrowth() {

    const progress = (totalTime - timeLeft) / totalTime;

    let stage;

    if (progress < 1 / 3) {

        stage = 0;

    } else if (progress < 2 / 3) {

        stage = 1;

    } else {

        stage = 2;

    }

    // Եթե փուլը չի փոխվել, ոչինչ չենք անում
    if (stage === currentStage) return;

    currentStage = stage;

    currentTree.src = selectedTree.images[stage];

    switch (stage) {

        case 0:
            treeStage.textContent = "🌱 Ծիլ";
            break;

        case 1:
            treeStage.textContent = "🌸 Ծաղկած";
            break;

        case 2:
            treeStage.textContent = "🍎 Բերք տված";
            break;

    }

}






// =====================================
// PROGRESS CIRCLE
// =====================================


function updateProgress(){


    let length = 691;



    let value =
    timeLeft / totalTime;



    progressCircle.style.strokeDashoffset =
    length * value;


}







// =====================================
// FINISH TREE
// =====================================


function finishTree(){


    clearInterval(timer);

    clearTimeout(waterTimer);


    running = false;


    currentStage = 2;


    currentTree.src =
    selectedTree.images[2];


    treeStage.textContent =
    "🌳 Լիովին աճած";

        // ավելացնել միայն աճելուց հետո

    garden[selectedTreeKey]++;

    saveGarden();

    updateGarden();

    startButton.textContent =
    "ՆՈՐԻՑ";

    gameOver = true;



    // բացել հաջողության popup-ը

    document
    .getElementById("successPopup")
    .style.display = "flex";



    document
    .getElementById("successTreeImage")
    .src =
    selectedTree.images[2];



    document
    .getElementById("successText")
    .textContent =
    `Քո ${selectedTree.name}-ը ամբողջությամբ աճեց։ Շնորհավորում ենք 🌱`;



}


document
.getElementById("closeSuccess")
.onclick = () => {


    document
    .getElementById("successPopup")
    .style.display = "none";


};



// =====================================
// TREE INFO POPUP
// =====================================


const popup =
document.getElementById("treePopup");


const popupTitle =
document.getElementById("popupTitle");


const popupText =
document.getElementById("popupText");


const popupImage =
document.getElementById("popupTreeImage");



let tempTree = null;
let tempTreeKey = null;


function openTreeInfo(){


    popup.style.display="flex";


    popupTitle.textContent =
    selectedTree.name;


    popupText.textContent =
    selectedTree.info;


    popupImage.src =
    selectedTree.images[2];


    tempTree = selectedTree;


}

document.getElementById("selectTreeButton").onclick = () => {

    if (!tempTree) return;

    selectedTree = tempTree;

    treeCards.forEach(c => c.classList.remove("active"));

    document
        .querySelector(`[data-tree="${tempTreeKey}"]`)
        .classList.add("active");

    resetTree();

    popup.style.display = "none";

};

document.getElementById("closePopup").onclick = () => {

    popup.style.display = "none";

    tempTree = null;
    tempTreeKey = null;

};

document.getElementById("restartButton").onclick = () => {

    document.getElementById("failedPopup").style.display = "none";

    resetTree();

};






// =====================================
// WATER SYSTEM
// =====================================


function startWaterSystem(){
    if (!running || gameOver) return;

    let randomMinutes =
    Math.floor(
        Math.random()*10+3
    );



    waterTimer =
    setTimeout(()=>{


        showWaterPopup();


    },
    randomMinutes*60000);



}






function showWaterPopup(){
    if (!running || gameOver) return;

    let popup =
    document.getElementById("waterPopup");



    popup.style.display="flex";


    waterAnswered=false;



    let failTimer =
    setTimeout(()=>{


        if(!waterAnswered){


            popup.style.display="none";


            destroyTree();


        }


    },60000);





    document
    .getElementById("waterButton")
    .onclick=()=>{


        waterAnswered=true;


        clearTimeout(failTimer);


        popup.style.display="none";


        startWaterSystem();


    };



}








// =====================================
// TREE FAIL
// =====================================

function destroyTree(){
    
    gameOver = true;

    running = false;

    clearInterval(timer);
    clearTimeout(waterTimer);

    // Փակել ջրելու պատուհանը
    document.getElementById("waterPopup").style.display = "none";

    // Ցույց տալ չորանալու պատուհանը
    document.getElementById("failedPopup").style.display = "flex";

    // Փոխել ծառի նկարը
    currentTree.src = "assets/trees/dry.jpg";
    treeStage.textContent = "🥀 Չորացած";

    // Փոխել գլխավոր կոճակը
    startButton.textContent = "ՆՈՐԻՑ";

    garden.dry++;

    saveGarden();

    updateGarden();

}







// =====================================
// LEAVE FOCUS CHECK
// =====================================


let leaveTime;



document.addEventListener(
"visibilitychange",
()=>{


    if(!running)
        return;



    if(document.hidden){


        leaveTime =
        Date.now();


    }

    else{


        let away =
        Date.now()-leaveTime;



        if(away > 10000){


            destroyTree();


        }


    }



});










// =====================================
// PAGE NAVIGATION
// =====================================

const pages = document.querySelectorAll(".page");

const navButtons = document.querySelectorAll(".navigation button");


navButtons.forEach(button => {


    button.onclick = () => {


        let targetPage = button.dataset.page;



        pages.forEach(page => {

            page.style.display = "none";

        });



        let selectedPage =
        document.getElementById(targetPage);



        if(selectedPage){

            selectedPage.style.display = "block";

        }



        navButtons.forEach(btn => {

            btn.classList.remove("active");

        });



        button.classList.add("active");


        // եթե բացում ենք այգին՝ թարմացնում ենք տվյալները

        if(targetPage === "gardenPage"){

            updateGarden();

        }


    };


});
// =====================================
// SAVE GARDEN DATA
// =====================================
function saveGarden(){


    localStorage.setItem(
        "tsilGarden",
        JSON.stringify(garden)
    );


}
// =====================================
// UPDATE GARDEN DISPLAY
// =====================================

function updateGarden(){


document.getElementById("masreniCount")
.textContent =
garden.masreni;



document.getElementById("tsiraniCount")
.textContent =
garden.tsirani;



document.getElementById("nrneniCount")
.textContent =
garden.nrneni;



document.getElementById("dryCount")
.textContent =
garden.dry;


}

// =====================================
// START
// =====================================


updateTimer();
updateGarden();