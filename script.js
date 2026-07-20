// ===============================
//    Parisa Birthday Surprise
// ===============================

// تعداد عکس‌ها
const totalImages = 10;

// عکس فعلی
let currentImage = 1;

// متن هر عکس
const captions = [

"تو زیباترین اتفاق زندگی منی ❤️",

"هر لحظه کنار تو، یعنی خوشبختی...",

"لبخندت دنیای مرا روشن می‌کند.",

"با تو زندگی رنگ عشق گرفت.",

"چشم‌هایت آرامش قلب من هستند.",

"هر روز بیشتر عاشقت می‌شوم.",

"بودنت بزرگ‌ترین هدیه خداست.",

"دست‌هایت امن‌ترین جای دنیاست.",

"تا همیشه عاشقت می‌مانم.",

"تولدت مبارک عشق همیشگی من 💜"

];

// متن نامه
const letter = `

پریسای عزیزم...

تولدت فقط یک روز در تقویم نیست...

روزی است که زیباترین اتفاق زندگی من به دنیا آمد.

از روزی که وارد زندگی من شدی، دنیا برایم رنگ دیگری گرفت.

امیدوارم تمام لبخندهای دنیا سهم تو باشد.

دوستت دارم...

بیشتر از تمام کلمات دنیا...

تا همیشه...

❤️

`;

// گرفتن المان‌ها

const startBtn = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");

const gallery = document.getElementById("gallery");

const letterSection = document.getElementById("letterSection");

const cakeSection = document.getElementById("cakeSection");

const music = document.getElementById("music");

const slide = document.getElementById("slideImage");

const caption = document.getElementById("caption");

const letterText = document.getElementById("letterText");

// شروع پروژه

startBtn.onclick = ()=>{

music.play();

welcome.style.opacity="0";

setTimeout(()=>{

welcome.style.display="none";

gallery.style.opacity="1";

gallery.style.pointerEvents="auto";

startSlideShow();

},1000);

};

// شروع اسلایدشو

// ===============================
//       اسلایدشو حرفه‌ای
// ===============================

function startSlideShow(){

slide.src = "images/1.jpg";
caption.innerHTML = captions[0];

let timer = setInterval(()=>{

currentImage++;

if(currentImage>totalImages){

clearInterval(timer);

showLetter();

return;

}

slide.style.opacity="0";

setTimeout(()=>{

slide.src="images/"+currentImage+".jpg";

caption.innerHTML=captions[currentImage-1];

slide.style.opacity="1";

},700);

},6000);

}

// ===============================
//      نمایش نامه عاشقانه
// ===============================

function showLetter(){

gallery.style.opacity="0";

gallery.style.pointerEvents="none";

setTimeout(()=>{

letterSection.style.opacity="1";

letterSection.style.pointerEvents="auto";

typeLetter();

},1200);

}

// ===============================
//      تایپ متن نامه
// ===============================

function typeLetter(){

let i=0;

const speed=45;

letterText.innerHTML="";

const writer=setInterval(()=>{

letterText.innerHTML+=letter.charAt(i);

i++;

if(i>=letter.length){

clearInterval(writer);

setTimeout(()=>{

showCake();

},5000);

}

},speed);

}

// ===============================
//      قلب‌های شناور
// ===============================

setInterval(()=>{

const heart=document.createElement("div");

heart.className="floatingHeart";

heart.innerHTML="💜";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-40px";

heart.style.fontSize=(18+Math.random()*28)+"px";

heart.style.animationDuration=(4+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

},350);

// ===============================
//       ستاره‌های پس‌زمینه
// ===============================

for(let i=0;i<60;i++){

const star=document.createElement("div");

star.className="star";

let size=Math.random()*4+2;

star.style.width=size+"px";
star.style.height=size+"px";

star.style.left=Math.random()*100+"vw";
star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*3+"s";

document.body.appendChild(star);

}
// ===============================
//        نمایش کیک
// ===============================

const flame = document.getElementById("flame");
const blowBtn = document.getElementById("blowBtn");
const finalMessage = document.getElementById("finalMessage");
const restart = document.getElementById("restart");

// نمایش کیک

function showCake(){

letterSection.style.opacity="0";
letterSection.style.pointerEvents="none";

setTimeout(()=>{

cakeSection.style.opacity="1";
cakeSection.style.pointerEvents="auto";

},1000);

}

// خاموش کردن شمع

blowBtn.onclick=function(){

flame.style.display="none";

createConfetti();

finalMessage.style.opacity="1";

finalMessage.innerHTML=`

💜

تولدت مبارک عزیزترینم

امیدوارم تمام آرزوهایت یکی یکی
به حقیقت تبدیل شوند.

از خدا فقط یک چیز خواستم...

که همیشه
لبخند روی لب‌هایت باشد.

دوستت دارم...

تا بی‌نهایت...

❤️

`;

restart.style.display="inline-block";

}

// ===============================
//      بارش جشن
// ===============================

function createConfetti(){

for(let i=0;i<250;i++){

const c=document.createElement("div");

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.width="8px";

c.style.height="18px";

c.style.borderRadius="10px";

const colors=[
"#ff66cc",
"#ff99ff",
"#ffffff",
"#ffd700",
"#c77dff",
"#ff4da6"
];

c.style.background=
colors[Math.floor(Math.random()*colors.length)];

c.style.opacity=".9";

c.style.zIndex="9999";

c.style.transition="5s linear";

document.body.appendChild(c);

setTimeout(()=>{

c.style.transform=
"translateY(110vh) rotate(720deg)";

},50);

setTimeout(()=>{

c.remove();

},5200);

}

}

// ===============================
//      دوباره دیدن
// ===============================

restart.onclick=function(){

location.reload();

}