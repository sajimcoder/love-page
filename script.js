const noBtn=document.getElementById("noBtn");

const area=document.querySelector(".btn-area");

noBtn.addEventListener("mouseenter",()=>{

const maxX=area.clientWidth-noBtn.offsetWidth;

const maxY=area.clientHeight-noBtn.offsetHeight;

const randomX=Math.random()*maxX;

const randomY=Math.random()*maxY;

noBtn.style.left=randomX+"px";
noBtn.style.top=randomY+"px";

noBtn.style.right="auto";

});

document.getElementById("yesBtn").onclick=function(){

document.getElementById("result").innerHTML="🥰 I Love You Too ❤️";

for(let i=0;i<100;i++){

let heart=document.createElement("span");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-20px";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.transition="4s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.top="110vh";

},10);

setTimeout(()=>{

heart.remove();

},4000);

}

}