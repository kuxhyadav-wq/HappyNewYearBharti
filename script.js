let current = 1;
let bgMusic = new Audio("music.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.5;
let fireworkSound = new Audio("firework.mp3");
fireworkSound.volume = 0.5;

function nextCard(){
  if(current === 1 && bgMusic.paused){
    bgMusic.play().catch(()=>console.log("Autoplay blocked"));
  }
  document.getElementById("card"+current).classList.add("hidden");
  current++;
  const card = document.getElementById("card"+current);
  if(card){
    card.classList.remove("hidden");
    const t = card.querySelector(".typing");
    if(t) typeEffect(t);
  }
}

function typeEffect(el){
  const msg = el.innerHTML;
  el.innerHTML = "";
  let i = 0;
  (function typing(){
    if(i < msg.length){
      el.innerHTML += msg.charAt(i++);
      setTimeout(typing, 40);
    }
  })();
}

function openGift(){
  const gift = document.querySelector(".gift");
  gift.style.display="none";
  const t = document.getElementById("giftText");
  t.classList.remove("hidden");
  t.classList.add("glow");
  typeEffect(t);
  createSparkles(t);
}

function yesClicked(){
  document.getElementById("yesBtn").classList.remove("yes-glow");
  const yesMsg = document.getElementById("yesMsg");
  yesMsg.classList.remove("hidden");
  yesMsg.classList.add("glow");
  typeEffect(yesMsg);
  createSparkles(yesMsg);
  fireworkSound.play();
  triggerFireworksBlast();
  setTimeout(()=>nextCard(),1500);
}

function noClicked(){
  const noBtn = document.getElementById("noBtn");
  noBtn.innerText = "YES 😍";
  noBtn.onclick = () => {
    yesClicked();
    triggerFireworksBlast();
  };
  alert("Hmm... NO toh ab YES ban gaya 😜");
}

function triggerFireworksBlast(){
  for(let i=0;i<5;i++){
    setTimeout(createFirework, i*300);
    setTimeout(()=>fireworkSound.play(), i*300);
  }
}

const countdownEl = document.getElementById("countdown");
const target = new Date("Jan 1, 2026 00:00:00").getTime();
function updateCountdown(){
  const d = target - Date.now();
  if(d < 0){
    countdownEl.innerHTML = "🎉 Happy New Year 2026! 🎉";
    clearInterval(interval);
    return;
  }
  const D = Math.floor(d/86400000),
        H = Math.floor((d%86400000)/3600000),
        M = Math.floor((d%3600000)/60000),
        S = Math.floor((d%60000)/1000);
  countdownEl.innerHTML=`🎆 2026 in ${D}d ${H}h ${M}m ${S}s 🎆`;
}
const interval = setInterval(updateCountdown,1000);
updateCountdown();

function createFirework() {
  const container = document.querySelector(".firework-container");
  const colors = ["#ff4d6d","#ffd93d","#6fffb0","#42a5f5","#d84315","#ff6f61","#e91e63"];
  const centerX = Math.random() * window.innerWidth;
  const centerY = Math.random() * window.innerHeight * 0.7;
  const particles = 30;
  const radius = 120 + Math.random()*50;

  for(let i=0; i<particles; i++){
    const particle = document.createElement("div");
    particle.classList.add("firework");
    particle.style.background = colors[Math.floor(Math.random()*colors.length)];
    const angle = (i / particles) * 2 * Math.PI;
    const x = Math.cos(angle) * radius + "px";
    const y = Math.sin(angle) * radius + "px";
    particle.style.setProperty("--x", x);
    particle.style.setProperty("--y", y);
    particle.style.left = centerX + "px";
    particle.style.top = centerY + "px";
    container.appendChild(particle);
    setTimeout(()=>container.removeChild(particle),1000);
  }
}

function createSparkles(el){
  const container = document.querySelector(".firework-container");
  for(let i=0;i<15;i++){
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width/2 + (Math.random()-0.5)*rect.width;
    const y = rect.top + rect.height/2 + (Math.random()-0.5)*rect.height;
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    const sx = (Math.random()-0.5)*100 + "px";
    const sy = (Math.random()-0.5)*100 + "px";
    sparkle.style.setProperty("--sx", sx);
    sparkle.style.setProperty("--sy", sy);
    container.appendChild(sparkle);
    setTimeout(()=>container.removeChild(sparkle),600);
  }
}

window.addEventListener("DOMContentLoaded", ()=>{
  const yesBtn = document.getElementById("yesBtn");
  yesBtn.classList.add("yes-glow");
});