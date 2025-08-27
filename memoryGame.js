var imgsArr = [
    // "images/אפרוח.jpg",
    // "images/ארייה.jpg",
    // "images/סוס.jpg",
    // "images/קואלה.png",
    // "images/תרנגול.jpg",
    // "images/דולפין.jpg",
    // "images/זברה.jpg",
    // "images/נמר.jpg",
    // "images/פיל.jpg",
    // "images/פינגויין.jpg",
    // "images/פנדה.jpg",
    // "images/תוכי מדבר.jpg",
]
var allImgs = [
    "images/אפרוח.jpg",
    "images/ארייה.jpg",
    "images/סוס.jpg",
    "images/קואלה.png",
    "images/תרנגול.jpg",
    "images/דולפין.jpg",
    "images/זברה.jpg",
    "images/נמר.jpg",
    "images/פיל.jpg",
    "images/פינגויין.jpg",
    "images/פנדה.jpg",
    "images/תוכי מדבר.jpg",
]
var randsArr = [];
var prevCard, currentCard, cnt;
var level = 0;
let clickVoice=new Audio('./sounds/po_low (1).mp3')

//הגרלת תמונות למערך
function randCards() {

    if (level == 1) {
        for (let index = 0; index < allImgs.length / 3; index++) {
            imgsArr[index] = allImgs[index];
        }
    }

    else if (level == 2) {
        for (let index = 0; index < (allImgs.length / 3) * 2; index++) {
            imgsArr[index] = allImgs[index];
        }
    }

    else {
        imgsArr = allImgs;
    }


    for (let index = 0; index < imgsArr.length * 2; index++) {
        randsArr[index] = -1;
    }
    console.log(2);

    for (let i = 0; i < imgsArr.length; i++) {
        putIndexInRandsArr(i);
        putIndexInRandsArr(i);
    }
    console.log('rands-arr', randsArr);

}

function putIndexInRandsArr(i) {
    let randomIndex = Math.floor(Math.random() * (imgsArr.length * 2));//הגרלת מיקום למערך החדש
    while (randsArr[randomIndex] != -1) {
        randomIndex = Math.floor(Math.random() * (imgsArr.length * 2));//כל עוד המקום תפוס
    }
    randsArr[randomIndex] = i;//תכניס את הערך לתוכו
}

//ציור הכרטיסים
function drawCards() {

    //מוחק מהמסך את לוח בחירת רמה
    var chooseLevelDiv = document.getElementById("div-level");
    chooseLevelDiv.style.display = "none";

    //יוצר דיו חדש לכרטיסים
    var cardsDiv = document.createElement('div');
    cardsDiv.id = "cardsDiv";
    var div1 = document.getElementById("div1");
    div1.appendChild(cardsDiv);

    let index = 0;
    //יצירת הכרטיסים לפי מה שיש במערך המוגרל
    randsArr.forEach((rand) => {
        var card = document.createElement('div');
        card.style.margin = '10px';
        card.id = index;

        var divImg = document.createElement('div');
        divImg.style.backgroundColor = "#9adaf2";
        divImg.style.width = '190px';
        divImg.style.height = '200px';
        divImg.style.position = 'absolute';

        var img = document.createElement('img');
        img.src = imgsArr[rand]
        img.width = 190;
        img.height = 200;
        img.style.zIndex = -1;
        // אפשרות של לחיצה על כרטיס
        card.addEventListener('click', () => {
            divImg.style.display = 'none';
            clickVoice.play();
            checkChooseCards(card.id);
        })

        card.appendChild(divImg);
        card.appendChild(img);
        cardsDiv.appendChild(card);

        index++;
    })


}

function checkChooseCards(i) {

    cnt++;
    prevCard = currentCard;//כרטיס קודם
    currentCard = i;//כרטיס נוכחי

    if (cnt == 2) {
        //תפיסת הכרטיסים שנבחרו
        var c1 = document.getElementById(prevCard);
        var c2 = document.getElementById(currentCard);

        //בדיקה אם המקור שונה - אם הם לא עם אותה תמונה
        if (c1.childNodes[1].src !== c2.childNodes[1].src) {
            // אחרי כמה זמן הם נסגרות
            setTimeout(function () {
                //רק בתנאי שהתמונה לא הפוכה כבר
                if (randsArr[c1.id] != -1)
                    c1.childNodes[0].style.display = 'block';
                if (randsArr[c2.id] != -1)
                    c2.childNodes[0].style.display = 'block';
            }, 1000);

        }
        //תכניס ערך -1 במערך אם הם עם אותה תמונה
        else {
            if (c1.childNodes[1].src == c2.childNodes[1].src) {
                randsArr[c1.id] = -1;
                randsArr[c2.id] = -1;
            }

        }

        cnt = 0;// איפוס כמות הכרטיסים הנבחרים כרגע ל 0
    }
    //בדיקה האם כל הכרטיסים כבר הפוכים ע"י הפונקציה
    if (isWin() == true) {
        //אם הכל הפוך - נגמר המשחק
        winFunc()
    }
    console.log('rands-arr', randsArr);
    console.log('card-', i);
    console.log('prev-', prevCard);
    console.log('current-', currentCard);
    console.log('-------------');

}
//בודקת האם כל הכרטיסים הפוכים
function isWin() {
    for (let index = 0; index < randsArr.length; index++) {
        if (randsArr[index] != -1)
            return false;
    }
    return true;
}

function winFunc() {
    // מנקה את הלוח של הכרטיסים
    var cardsDiv = document.getElementById('cardsDiv');
    cardsDiv.style.display = "none";
// מכין הודעה של ניצחון במשחק ואפשרות לשחק שוב

    var winMessageDiv = document.createElement('div');
    winMessageDiv.style.backgroundColor = "blue";
    winMessageDiv.style.color = "white";
    winMessageDiv.style.height = "200px";
    winMessageDiv.style.width = "100%";
    winMessageDiv.innerText = "ניצחת במשחק זכרון! לחץ כאן לשחק שוב";
    winMessageDiv.style.textAlign = "center";
    winMessageDiv.style.lineHeight = "200px";
    winMessageDiv.style.cursor = "pointer";

    // אם רוצים עוד פעם לשחק במשחק מנקה שוב את הלוח והולך לפונקציה של אתחול המשחק
    winMessageDiv.addEventListener('click', function () {
        document.body.removeChild(winMessageDiv);
        initGame();
    });

    document.body.appendChild(winMessageDiv);
}

// 2 - אתחול המשחק
function initGame() {
    // מאפס נתונים
    var div1 = document.getElementById('div1');
    div1.innerHTML = '';
    level = 0;
    prevCard = -1;
    currentCard = -1;
    cnt = 0;
    randsArr = [];
    // הולך לפונקציה של בחירת רמה
    chooseLevel();
}



// 3 - בחירת רמה
function chooseLevel() {

    var divLevel = document.createElement('div');
    divLevel.id = "div-level";
    divLevel.style.position = "relative";
    divLevel.style.top = "14vh";
    divLevel.style.display = "flex";
    divLevel.style.flexDirection = "column-reverse";
    divLevel.style.justifyContent = "space-evenly";
    divLevel.style.alignItems = "center";
    divLevel.style.height = '530px';
    divLevel.style.width = '385px';
    divLevel.style.backgroundColor = "#9adaf2";
    divLevel.style.color = "white";
    divLevel.style.border = "8px solid #79becb";

    var level1 = document.createElement('button');
    level1.style.height = "47px";
    level1.style.width = "128px";
    level1.style.backgroundColor = "#f8f8f8";
    level1.innerHTML = "רמה 1"
    level1.addEventListener('click', () => {
        level = 1;
        randCards();// 4 - הגרלת תמונות למערך
        drawCards();// 5 - ציור הכרטיסים על המסך
        console.log('level-1', level);
    })

    var level2 = document.createElement('button');
    level2.style.height = "47px";
    level2.style.width = "128px";
    level2.style.backgroundColor = "#f8f8f8";
    level2.innerHTML = "רמה 2"
    level2.addEventListener('click', () => {
        level = 2;
        randCards();// 4 - הגרלת תמונות למערך
        drawCards();// 5 - ציור הכרטיסים על המסך
        console.log('level-2');
    })

    var level3 = document.createElement('button');
    level3.style.height = "47px";
    level3.style.width = "128px";
    level3.style.backgroundColor = "#f8f8f8";
    level3.innerHTML = "רמה 3"
    level3.addEventListener('click', () => {
        level = 3;
        randCards();// 4 - הגרלת תמונות למערך
        drawCards();// 5 - ציור הכרטיסים על המסך
        console.log('level-3');
    })

    var myGame = document.createElement('h3');
    myGame.style.color = " #48757e";
    myGame.style.fontSize = "xx-large";
    myGame.innerHTML = "משחק זכרון"

    divLevel.appendChild(level3);
    divLevel.appendChild(level2);
    divLevel.appendChild(level1);
    divLevel.appendChild(myGame);

    var div1 = document.getElementById('div1');
    div1.appendChild(divLevel);

}

// 1 - איתחול המשחק כשהעמוד נטען
window.onload = function () {
    initGame()
}