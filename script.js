// ===== Game Data Start =====

const rooms = [

{
    icon: "🕯️",
    label: "THE FIRST CHAMBER",
    title: "The Growing Mystery",
    description: "You enter a mysterious chamber. On the floor, you notice a strange message carved into the stone. Solve the riddle to unlock the next door.",
    question: "Something gets bigger the more you take away from it. What is it?",
    answer: "hole",
    hint: "You can find it in the ground. The more dirt you remove, the bigger it gets."
},

    {
    icon: "📜",
    label: "THE SECOND CHAMBER",
    title: "The Frozen Moment",
    description: "A strange silence fills this mysterious chamber. On the wall, you find an ancient riddle. Only those who think beyond the obvious can unlock the next door.",
    question: "I have hands but cannot clap. What am I?",
    answer: "clock",
    hint: "You can use me to know the time."
},

   {
    icon: "🪞",
    label: "THE FINAL CHAMBER",
    title: "The Hidden Secret",
    description: "You have reached the final chamber. An ancient message lies on a dusty table. It speaks of something with many keys, but none can unlock a door. Discover its secret to escape.",
    question: "What has keys but cannot open locks?",
    answer: "piano",
    hint: "You can play music using it."
}

];

// ===== Game Data End =====


// ===== Game Variables Start =====

let currentRoom = 0;

let seconds = 0;

let timerInterval = null;

let isTransitioning = false;

// ===== Game Variables End =====


// ===== Start Game Function =====

function startGame() {

    currentRoom = 0;

    seconds = 0;

    isTransitioning = false;

    clearInterval(timerInterval);

    document.getElementById("welcomeScreen").style.display = "none";

    document.getElementById("winningScreen").style.display = "none";

    document.getElementById("gameScreen").style.display = "block";

    document.getElementById("timer").textContent = "00:00";

    loadRoom();

    // Start Timer
    timerInterval = setInterval(function () {

        seconds++;

        updateTimer();

    }, 1000);

}


// ===== Load Room Function =====

function loadRoom() {

    let room = rooms[currentRoom];

    document.getElementById("roomIcon").textContent = room.icon;

    document.getElementById("roomLabel").textContent = room.label;

    document.getElementById("roomTitle").textContent = room.title;

    document.getElementById("roomDescription").textContent = room.description;

    document.getElementById("question").innerHTML = room.question;

    document.getElementById("roomNumber").textContent =
        "ROOM " + (currentRoom + 1) + " OF 3";

    // Update Progress Bar
    let progress = ((currentRoom + 1) / rooms.length) * 100;

    document.getElementById("progressBar").style.width = progress + "%";

    // Clear Previous Answer
    document.getElementById("answerInput").value = "";

    document.getElementById("feedback").textContent = "";

    document.getElementById("hintText").textContent = "";

    isTransitioning = false;

}


// ===== Check Answer Function =====

function checkAnswer() {

    if (isTransitioning) return;

    let userAnswer = document.getElementById("answerInput").value;

    let correctAnswer = rooms[currentRoom].answer;

    let feedback = document.getElementById("feedback");

    // Remove Extra Spaces and Ignore Capital Letters
    userAnswer = userAnswer.trim().toLowerCase();

    correctAnswer = correctAnswer.trim().toLowerCase();

    if (userAnswer === "") {

        feedback.textContent = "Please enter your answer!";

        return;

    }

    if (userAnswer === correctAnswer) {

        feedback.textContent = "✓ Correct Answer! Well Done!";

        feedback.style.color = "#7ee8a5";

        isTransitioning = true;

        // Move to Next Room
        setTimeout(function () {

            currentRoom++;

            if (currentRoom < rooms.length) {

                loadRoom();

            } else {

                winGame();

            }

        }, 1200);

    } else {

        feedback.textContent = "✗ Incorrect Answer! Try Again.";

        feedback.style.color = "#ff8585";

    }

}


// ===== Hint Function =====

function showHint() {document.getElementById("hintText").textContent =
        "💡 Hint: " + rooms[currentRoom].hint;

}


// ===== Timer Functions Start =====

function updateTimer() {

    let minutes = Math.floor(seconds / 60);

    let remainingSeconds = seconds % 60;

    let formattedMinutes = String(minutes).padStart(2, "0");

    let formattedSeconds = String(remainingSeconds).padStart(2, "0");

    document.getElementById("timer").textContent =
        formattedMinutes + ":" + formattedSeconds;

}


// ===== Timer Functions End =====


// ===== Winning Screen Function =====

function winGame() {

    clearInterval(timerInterval);

    updateTimer();

    document.getElementById("gameScreen").style.display = "none";

    document.getElementById("winningScreen").style.display = "flex";

    document.getElementById("finalTime").textContent =
        document.getElementById("timer").textContent;

}


// ===== Restart Game Function =====

function restartGame() {

    clearInterval(timerInterval);

    currentRoom = 0;

    seconds = 0;

    isTransitioning = false;

    document.getElementById("winningScreen").style.display = "none";

    document.getElementById("gameScreen").style.display = "none";

    document.getElementById("welcomeScreen").style.display = "flex";

}


// ===== Enter Key Event =====

document.getElementById("answerInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        checkAnswer();

    }

});

// ===== Game Logic End =====