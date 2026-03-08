/* LOVE DAYS COUNTER */

const start = new Date("2025-03-08");
const now = new Date();

const diff = Math.floor((now-start)/(1000*60*60*24));

if(document.getElementById("days")){
document.getElementById("days").innerHTML = diff;
}

/* TYPING LOVE LETTER */

const text="Sweetuuu, these 365 days with you have been the most beautiful chapter of my life. Even though we are far apart, my heart beats only for you. I promise to love you today, tomorrow, and forever.";

let i=0;

function type(){

if(document.getElementById("typing")){

if(i<text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(type,40);

}

}

}

type();

/* MUSIC */

function playMusic(){

document.getElementById("song").play();

}

/* FIREWORK */

function fireworks(){

for(let i=0;i<25;i++){

let star=document.createElement("div");

star.innerHTML="✨";

star.style.position="absolute";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.fontSize="30px";

document.body.appendChild(star);

setTimeout(()=>{star.remove()},1000);

}

document.getElementById("final").style.display="block";

}

function createHeart(){
  const heart=document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML="❤";
  heart.style.left=Math.random()*100+"vw";
  heart.style.fontSize=(Math.random()*20+10)+"px";
  document.body.appendChild(heart);
  setTimeout(()=>{heart.remove()},7000);
}

setInterval(createHeart,800);