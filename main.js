//ALGORITHM:

/* 12 hours = 360deg
   1 hour = 360/12 = 30
    h hours = 30h

    therefor h hours = 30h + m/2
*/

/* 60min = 30deg
   1min = 30/60 = 1/2
   m mins = (1/2)m

   60mins = 360deg
   1min = 360/60 = 6deg
   m min = 6min

*/

/* 
60sec = 360deg
1sec = 360/60 = 6deg
s secs = 6deg
*/

/* 
Therefore

h hours = 30h + m/2
m mins = 6m
s secs = 6s
*/

let hr = document.getElementById("hour");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

function displayTime() {
  let date = new Date();

  // getting hour, min, sec from date.

  let hh = date.getHours();
  let mm = date.getMinutes();
  let ss = date.getSeconds();

  let hRotation = 30 * hh + mm / 2;
  let mRotation = 6 * mm;
  let sRotation = 6 * ss;

  hr.style.transform = `rotate(${hRotation}deg)`;
  min.style.transform = `rotate(${mRotation}deg)`;
  sec.style.transform = `rotate(${sRotation}deg)`;
}
setInterval(displayTime);
