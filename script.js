// ===== THE LAST ESCAPE - Game Logic =====

const rooms = [
    {
        icon: "🕯️",
        label: "THE FIRST CHAMBER",
        title: "The Forgotten Room",
        description: "A cold stone room surrounds you. An old message has been carved into the wall. Think carefully: the answer is hidden in the wording.",
        question: "Something gets bigger the more you take away from it. What is it?",
        answer: ["hole", "a hole"],
        hint: "It can be found in the ground, and removing more material makes it larger."
    },
    {
        icon: "🕰️",
        label: "THE SECOND CHAMBER",
        title: "The Silent Keeper",
        description: "A quiet mechanism waits in the darkness. The next clue speaks about something that has hands, but no arms.",
        question: "I have hands but cannot clap. What am I?",
        answer: ["clock", "a clock"],
        hint: "It helps you know when it is time to do something."
    },
    {
        icon: "🎹",
        label: "THE FINAL CHAMBER",
        title: "The Last Secret",
        description: "You have reached the final chamber. One last riddle stands between you and the exit.",
        question: "What has keys but cannot open locks?",
        answer: ["piano", "a piano"],
        hint: "It is an instrument, and its keys make music."
    }
];

let currentRoom = 0;
let elapsedSeconds = 0;
let timerInterval = null;
let isTransitioning = false;
let soundEnabled = true;

const byId = (id) => document.getElementById(id);

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        elapsedSeconds++;
        byId("timer").textContent = formatTime(elapsedSeconds);
    }, 1000);
}

function fadeAudio(audio, targetVolume, duration = 1200) {
    if (!audio) return;
    const startVolume = audio.volume;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        audio.volume = startVolume + (targetVolume - startVolume) * progress;
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

async function startSoundscape() {
    const music = byId("backgroundMusic");
    const clock = byId("clockSound");
    if (!soundEnabled) return;

    music.volume = 0;
    clock.volume = 0;

    try {
        await music.play();
        fadeAudio(music, 0.22, 2200);
    } catch (error) {
        console.warn("Background ambience could not start:", error);
    }

    try {
        await clock.play();
        fadeAudio(clock, 0.42, 900);
    } catch (error) {
        console.warn("Clock recording could not start:", error);
    }
}

function stopSoundscape() {
    const music = byId("backgroundMusic");
    const clock = byId("clockSound");
    [music, clock].forEach(audio => {
        if (!audio) return;
        audio.pause();
        audio.currentTime = 0;
    });
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    const button = byId("soundToggle");

    if (button) {
        button.textContent = soundEnabled ? "♫ SOUND ON" : "♫ SOUND OFF";
        button.setAttribute("aria-pressed", String(soundEnabled));
    }

    if (soundEnabled) {
        startSoundscape();
    } else {
        stopSoundscape();
    }
}

function startGame() {
    currentRoom = 0;
    elapsedSeconds = 0;
    isTransitioning = false;

    byId("welcomeScreen").style.display = "none";
    byId("winningScreen").style.display = "none";
    byId("gameScreen").style.display = "block";

    byId("timer").textContent = "00:00";
    byId("progressBar").style.width = "0%";
    byId("feedback").textContent = "";
    byId("hintText").textContent = "";

    startTimer();
    loadRoom();
    startSoundscape();
}

function loadRoom() {
    const room = rooms[currentRoom];

    byId("roomNumber").textContent = `ROOM ${currentRoom + 1} OF ${rooms.length}`;
    byId("roomIcon").textContent = room.icon;
    byId("roomLabel").textContent = room.label;
    byId("roomTitle").textContent = room.title;
    byId("roomDescription").textContent = room.description;
    byId("question").textContent = room.question;
    byId("answerInput").value = "";
    byId("feedback").textContent = "";
    byId("hintText").textContent = "";

    // Progress reflects solved rooms, not the room currently being attempted.
    byId("progressBar").style.width = `${(currentRoom / rooms.length) * 100}%`;

    const roomContainer = byId("roomContainer");
    roomContainer.style.animation = "none";
    void roomContainer.offsetWidth;
    roomContainer.style.animation = "roomAppear 0.7s ease";

    byId("answerInput").focus();
}

function checkAnswer() {
    if (isTransitioning) return;

    const userAnswer = byId("answerInput").value.trim().toLowerCase();
    const correctAnswers = rooms[currentRoom].answer;

    if (!userAnswer) {
        byId("feedback").textContent = "Please enter an answer first.";
        byId("feedback").style.color = "#e8b17a";
        return;
    }

    if (correctAnswers.includes(userAnswer)) {
        isTransitioning = true;
        byId("feedback").textContent = "Correct. The next passage is opening...";
        byId("feedback").style.color = "#a8d5a2";

        // Update progress only after the answer is confirmed correct.
        const solvedCount = currentRoom + 1;
        byId("progressBar").style.width = `${(solvedCount / rooms.length) * 100}%`;

        setTimeout(() => {
            currentRoom++;
            if (currentRoom < rooms.length) {
                isTransitioning = false;
                loadRoom();
            } else {
                winGame();
            }
        }, 1300);
    } else {
        byId("feedback").textContent = "Not quite. Look at the clue again and try once more.";
        byId("feedback").style.color = "#e49a91";
    }
}

function showHint() {
    byId("hintText").textContent = rooms[currentRoom].hint;
}

function winGame() {
    clearInterval(timerInterval);
    timerInterval = null;

    byId("progressBar").style.width = "100%";
    byId("gameScreen").style.display = "none";
    byId("winningScreen").style.display = "flex";
    byId("finalTime").textContent = formatTime(elapsedSeconds);

    const music = byId("backgroundMusic");
    const clock = byId("clockSound");
    fadeAudio(music, 0, 900);
    fadeAudio(clock, 0, 500);
    setTimeout(stopSoundscape, 1000);
}

function restartGame() {
    clearInterval(timerInterval);
    timerInterval = null;
    stopSoundscape();

    byId("winningScreen").style.display = "none";
    byId("gameScreen").style.display = "none";
    byId("welcomeScreen").style.display = "flex";

    currentRoom = 0;
    elapsedSeconds = 0;
    isTransitioning = false;
    byId("progressBar").style.width = "0%";
    byId("timer").textContent = "00:00";
}

// Allow Enter to submit an answer.
document.addEventListener("DOMContentLoaded", () => {
    const input = byId("answerInput");
    if (input) {
        input.addEventListener("keydown", event => {
            if (event.key === "Enter") checkAnswer();
        });
    }
});
