/* =========================================
   PASSWORD
========================================= */

const PASSWORD = "forever";

const passwordScreen = document.getElementById("passwordScreen");
const website = document.getElementById("website");

const passwordInput = document.getElementById("password");
const unlockBtn = document.getElementById("unlockBtn");
const error = document.getElementById("error");

unlockBtn.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        unlockWebsite();

    }

});

function unlockWebsite(){

    if(passwordInput.value===PASSWORD){

        passwordScreen.style.display="none";

        website.style.display="block";

    }

    else{

        error.innerHTML="❌ Wrong Password";

        passwordInput.value="";

    }

}

/* =========================================
   START BUTTON
========================================= */

const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");

startBtn.addEventListener("click",()=>{

    music.play().catch(()=>{});

    document.getElementById("memories").scrollIntoView({

        behavior:"smooth"

    });

});

/* =========================================
   MEMORY CARDS
========================================= */

const cards = document.querySelectorAll(".memory-card");

const dots = document.querySelectorAll(".dot");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");

let current = 0;

function showCard(index){

    cards.forEach(card=>{

        card.classList.remove("active");

    });

    dots.forEach(dot=>{

        dot.classList.remove("active");

    });

    cards[index].classList.add("active");

    dots[index].classList.add("active");

}

/* =========================================
   NEXT
========================================= */

nextBtn.addEventListener("click",()=>{

    if(current<cards.length-1){

        current++;

        showCard(current);

    }

    else{

        document.getElementById("proposal")
        .scrollIntoView({

            behavior:"smooth"

        });

    }

});

/* =========================================
   PREVIOUS
========================================= */

prevBtn.addEventListener("click",()=>{

    if(current>0){

        current--;

        showCard(current);

    }

});

showCard(current);

/* =========================================
   FLOATING HEARTS
========================================= */

const hearts = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heartFloat";

    heart.innerHTML = "🤍";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (12 + Math.random()*16) + "px";

    heart.style.animationDuration = (5 + Math.random()*3) + "s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,700);

/* =========================================
   MUSIC BUTTON
========================================= */

const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click",()=>{

    if(music.paused){

        music.play();

        musicBtn.innerHTML="🎵";

    }

    else{

        music.pause();

        musicBtn.innerHTML="🔇";

    }

});

/* =========================================
   RUNNING NO BUTTON
========================================= */

const noBtn = document.getElementById("noBtn");

const proposalCard = document.querySelector(".proposal-card");

proposalCard.style.position="relative";

function moveNoButton(){

    const maxX = proposalCard.clientWidth-130;

    const maxY = proposalCard.clientHeight-80;

    const x = Math.random()*maxX;

    const y = Math.random()*maxY;

    noBtn.style.left = x+"px";

    noBtn.style.top = y+"px";

}

noBtn.addEventListener("mouseover",moveNoButton);

noBtn.addEventListener("click",moveNoButton);

/* =========================================
   YES BUTTON
========================================= */

const yesBtn = document.getElementById("yesBtn");

const celebration = document.getElementById("celebration");

yesBtn.addEventListener("click",()=>{

    celebration.style.display="flex";

    startFireworks();

    typeMessage();

});

/* =========================================
   TYPING MESSAGE
========================================= */

const typingText = document.getElementById("typingText");

const message =
"Every love story is beautiful... but ours is my favourite. ❤️";

let i = 0;

function typeMessage(){

    typingText.innerHTML="";

    i=0;

    const typing = setInterval(()=>{

        typingText.innerHTML += message.charAt(i);

        i++;

        if(i>=message.length){

            clearInterval(typing);

        }

    },50);

}

/* =========================================
   SIMPLE FIREWORKS
========================================= */

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

function startFireworks(){

    const particles=[];

    for(let i=0;i<180;i++){

        particles.push({

            x:canvas.width/2,

            y:canvas.height/2,

            dx:(Math.random()-0.5)*10,

            dy:(Math.random()-0.5)*10,

            life:100,

            color:`hsl(${Math.random()*360},100%,60%)`

        });

    }

    animate();

    function animate(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        particles.forEach(p=>{

            p.x += p.dx;

            p.y += p.dy;

            p.life--;

            ctx.beginPath();

            ctx.arc(p.x,p.y,3,0,Math.PI*2);

            ctx.fillStyle=p.color;

            ctx.fill();

        });

        if(particles[0].life>0){

            requestAnimationFrame(animate);

        }

    }

}

console.log("❤️ Proposal Website Loaded Successfully ❤️");
/* =========================================
   EXTRA POLISH: SMOOTH CARD FOCUS EFFECT
========================================= */

cards.forEach((card, index)=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="scale(1.02)";

        card.style.transition=".3s";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="scale(1)";

    });

});

/* =========================================
   KEYBOARD NAVIGATION (OPTIONAL)
   Arrow keys se cards change
========================================= */

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        if(current<cards.length-1){

            current++;

            showCard(current);

        }

    }

    if(e.key==="ArrowLeft"){

        if(current>0){

            current--;

            showCard(current);

        }

    }

});

/* =========================================
   AUTO SCROLL TO PROPOSAL AFTER LAST CARD
========================================= */

function checkLastCard(){

    if(current === cards.length-1){

        setTimeout(()=>{

            document.getElementById("proposal")
            .scrollIntoView({behavior:"smooth"});

        },1200);

    }

}

/* hook into existing navigation */
nextBtn.addEventListener("click", checkLastCard);

/* =========================================
   SMALL UX IMPROVEMENT: RESET NO BUTTON POSITION
========================================= */

function resetNoBtn(){

    noBtn.style.top="50%";

    noBtn.style.left="50%";

}

document.getElementById("proposal")
.addEventListener("mouseenter",resetNoBtn);

/* =========================================
   END MESSAGE
========================================= */

console.log("✨ Final polish applied. Proposal website ready ❤️");