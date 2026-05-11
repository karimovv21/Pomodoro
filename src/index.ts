import "./main.css";

const pomodoro: HTMLButtonElement = document.querySelector("#btn1")!;
const shortBreak: HTMLButtonElement = document.querySelector("#btn2")!;
const longBreak: HTMLButtonElement = document.querySelector("#btn3")!;
const pauseBtn: HTMLButtonElement = document.querySelector("#pause")!;
const startBtn: HTMLButtonElement = document.querySelector("#start")!;
const timerBox: HTMLButtonElement = document.querySelector("#timer")!;
const btn_voise: HTMLAudioElement = document.querySelector("#btn_voise")!;
const kitchen: HTMLAudioElement = document.querySelector("#kitchen")!;
const card: HTMLDivElement = document.querySelector("#card")!;
const taskText: HTMLHeadingElement = document.querySelector("#task_text")!;
const addBtn: HTMLButtonElement = document.querySelector("#addBtn")!;
const taskInput: HTMLInputElement = document.querySelector("#taskInput")!;
const form: HTMLFormElement = document.querySelector("form")!;
const container: HTMLDivElement = document.querySelector("#container")!;
const cancelBtn: HTMLDivElement = document.querySelector("#Cancel")!;

pomodoro.style.backgroundColor = "#9D5556";
pomodoro.style.color = "white";

let PomodoroTime = 25 * 60;
let ShortBreakTime = 5 * 60;
let LongBreakTime = 15 * 60;
let interval: any = null;

function formatTime(time: any) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function pauseFn() {
  clearInterval(interval);
  interval = null;
  pauseBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    btn_voise.play();
    pauseBtn.style.display = "none";
    startBtn.style.display = "block";
  });
}

function pomodoroFn() {
  pomodoro.addEventListener("click", () => {
    ShortBreakTime = 5 * 60;
    LongBreakTime = 15 * 60;

    taskText.innerText = "Time to focus!";

    timerBox.textContent = formatTime(PomodoroTime);
    startBtn.addEventListener("click", () => {
      btn_voise.play();
      startBtn.style.display = "none";
      pauseBtn.style.display = "block";
      clearInterval(interval);

      interval = setInterval(() => {
        if (PomodoroTime > 0) {
          PomodoroTime--;
          timerBox.textContent = formatTime(PomodoroTime);
          kitchen.play();
        }
      }, 1000);
    });
    pauseFn();

    document.body.style.backgroundColor = "#9D5556";
    card.style.backgroundColor = "#B05E5E";
    longBreak.style.backgroundColor = "#B05E5E";
    shortBreak.style.backgroundColor = "#B05E5E";
    pomodoro.style.backgroundColor = "#AF4949";
    addBtn.style.backgroundColor = "#9E3F3F";
    addBtn.style.borderColor = "#BF7F7F";
    addBtn.style.color = "#BF7F7F";
  });
  startBtn.addEventListener("click", () => {
    btn_voise.play();
    startBtn.style.display = "none";
    pauseBtn.style.display = "block";
    clearInterval(interval);
    console.log("clicked start");

    interval = setInterval(() => {
      if (PomodoroTime > 0) {
        PomodoroTime--;
        timerBox.textContent = formatTime(PomodoroTime);
      }
    }, 1000);
  });
  pauseFn();
}

function shortBreakFn() {
  shortBreak.addEventListener("click", () => {
    ShortBreakTime = 5 * 60;
    LongBreakTime = 15 * 60;

    taskText.innerText = "Time for a break!";

    timerBox.textContent = formatTime(ShortBreakTime);
    startBtn.addEventListener("click", () => {
      btn_voise.play();
      startBtn.style.display = "none";
      pauseBtn.style.display = "block";
      clearInterval(interval);

      interval = setInterval(() => {
        if (ShortBreakTime > 0) {
          ShortBreakTime--;
          // kitchen.play();
          timerBox.textContent = formatTime(ShortBreakTime);
        }
      }, 1000);
    });
    pauseFn();

    document.body.style.backgroundColor = "#2D7073";
    card.style.backgroundColor = "#49848C";
    pomodoro.style.backgroundColor = "#49848C";
    shortBreak.style.backgroundColor = "#39707A";
    longBreak.style.backgroundColor = "#49848C";
    addBtn.style.backgroundColor = "#2D7073";
    addBtn.style.borderColor = "#759B9D";
    addBtn.style.color = "#D2E3E3";
  });
}

function longBreakFn() {
  longBreak.addEventListener("click", () => {
    PomodoroTime = 25 * 60;
    LongBreakTime = 15 * 60;

    taskText.innerText = "Time for a break!";

    timerBox.textContent = formatTime(LongBreakTime);
    startBtn.addEventListener("click", () => {
      btn_voise.play();
      startBtn.style.display = "none";
      pauseBtn.style.display = "block";
      clearInterval(interval);

      interval = setInterval(() => {
        if (LongBreakTime > 0) {
          LongBreakTime--;
          // kitchen.play();
          timerBox.textContent = formatTime(LongBreakTime);
        }
      }, 1000);
    });
    pauseFn();

    document.body.style.backgroundColor = "#2E6A93";
    card.style.backgroundColor = "#4A82AA";
    pomodoro.style.backgroundColor = "#4A82AA";
    longBreak.style.backgroundColor = "#3C647E";
    shortBreak.style.backgroundColor = "#4A82AA";
    addBtn.style.backgroundColor = "#215985";
    addBtn.style.borderColor = "#7A9DB7";
    addBtn.style.color = "#D2E3E3";
  });
}

function formSubmit(){
  let counter = 1;
  form.addEventListener("click", (e:Event)=>{
    e.preventDefault();
    let value = taskInput.value.trim();
    if(value){
       const div: HTMLDivElement = document.createElement("div")!;
       const div2: HTMLDivElement = document.createElement("div")!;
       const text: HTMLHeadingElement = document.createElement("h1")!;
       const trueImg: HTMLImageElement = document.createElement("img")!;
       const hamburger: HTMLImageElement = document.createElement("img")!;
       trueImg.src = "/true.png";
       hamburger.src = "/hamburger.svg";
       trueImg.className = "trueImg";
       hamburger.className = "hamburger";
       div.className = "box";
       div.className = "box";
       text.innerText = taskInput.value;
       div.append(trueImg, text);
       container.append(div, div2);
       div.append(hamburger)

       taskText.innerText = taskInput.value
       form.reset();
    }
  });
};

function addBtnFn() {
  addBtn.addEventListener("click", ()=>{
    form.style.display = "block";
  });
  cancelBtn.addEventListener("click", ()=>{
    form.style.display = "none";
  });
}

function init() {
  pomodoroFn();
  shortBreakFn();
  longBreakFn();
  formSubmit();
  addBtnFn();
}

init();

// const div: HTMLDivElement = document.createElement("div")!;
// div.className = "todo";
// container.append(div);
// addBtn.style.display = "none";

