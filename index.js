const root = document.getElementById("root");

let countSecond = 0
let isRunning = false;
let idInterval = null;

const renderStopWatch = () => {
  const section = document.createElement("section");
  section.classList.add("stopwatch");
  const h1 = document.createElement("h1");
  h1.textContent = "00:00:00";
  const div = document.createElement("div");
  const btnStart = document.createElement("button");
  btnStart.textContent = "start";
  btnStart.addEventListener("click", startStopWatch);
  const btnStop = document.createElement("button");
  btnStop.textContent = "clear";
  btnStop.addEventListener("click", clearStopWatch);
  div.append(btnStart, btnStop);
  section.append(h1, div);
  return section;
};

root.append(renderStopWatch());



function startStopWatch(event) {
  const btnStart = event.target;
  const h1 = event.target.parentElement.previousElementSibling;
  if (isRunning === false) {
    isRunning = true;
    btnStart.textContent = "stop";
    idInterval = setInterval(()=>{countSecond++
        const newDate = new Date(0, 0, 0, 0, 0, 0).setSeconds(countSecond)
        h1.textContent = new Date(newDate).toLocaleTimeString('en-GB')
    }, 1000)
  } else {
    clearInterval(idInterval)
    isRunning = false;
    btnStart.textContent = "start";
  }
}
function clearStopWatch(event) {
  const h1 = event.target.parentElement.previousElementSibling;
  h1.textContent = "00:00:00";
  const btnStart = event.target.previousElementSibling;
  btnStart.textContent = "start";
  isRunning = false;
  clearInterval(idInterval)
  countSecond = 0
}