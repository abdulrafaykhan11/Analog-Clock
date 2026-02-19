let h = document.querySelector("#hour");
let m = document.querySelector("#minute");
let s = document.querySelector("#second");

function time() {
  let date = new Date();
  let hh = date.getHours();
  let mm = date.getMinutes();
  let ss = date.getSeconds();

  let hRotation = 30 * hh + mm / 2;
  let mRotation = 6 * mm + ss / 10;
  let sRotation = 6 * ss;

  h.style.transform = `translate(-50%, -100%) rotate(${hRotation}deg)`;
  m.style.transform = `translate(-50%, -100%) rotate(${mRotation}deg)`;
  s.style.transform = `translate(-50%, -100%) rotate(${sRotation}deg)`;
}
setInterval(time, 1000);