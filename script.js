let questions=[
{q:"HTML stands for?",options:["HyperText Markup Language","HighText","Machine Language","None"],answer:"HyperText Markup Language"},
{q:"Who created Python?",options:["Guido van Rossum","Dennis Ritchie","James Gosling","Bjarne"],answer:"Guido van Rossum"},
{q:"Which language styles web pages?",options:["CSS","Java","C++","Python"],answer:"CSS"},
{q:"Which keyword creates class in Java?",options:["class","object","define","function"],answer:"class"},
{q:"Which symbol comments JS?",options:["//","#","<!--","**"],answer:"//"}
];

let current=0;
let score=0;
let selected="";

function register(){

let user={
username:username.value,
email:email.value,
password:password.value
};

localStorage.setItem("user",JSON.stringify(user));

alert("Registered successfully");

location.href="login.html";

}

function login(){

let emailVal=email.value;
let passVal=password.value;

let user=JSON.parse(localStorage.getItem("user"));

if(user && emailVal===user.email && passVal===user.password){

localStorage.setItem("username",user.username);

location.href="category.html";

}else{

alert("Invalid login");

}

}

function selectCategory(cat){

localStorage.setItem("category",cat);

location.href="quiz.html";

}

window.onload=function(){

if(document.getElementById("question")){
loadQuestion();
startTimer();
}

if(document.getElementById("score")){
score.innerHTML="Score: "+localStorage.getItem("score");
}

if(document.getElementById("certName")){

certName.textContent=localStorage.getItem("username");
certScore.textContent=localStorage.getItem("score");
date.textContent=new Date().toLocaleDateString();

}

loadLeaderboard();

}

function loadQuestion(){

let q=questions[current];

question.textContent=q.q;

options.innerHTML="";

q.options.forEach(opt=>{

let div=document.createElement("div");

div.className="option";

div.textContent=opt;

div.onclick=()=>selected=opt;

options.appendChild(div);

});

progressBar.style.width=((current/questions.length)*100)+"%";

}

function nextQuestion(){

if(selected===questions[current].answer) score++;

current++;

selected="";

if(current<questions.length){

loadQuestion();

}else{

localStorage.setItem("score",score);

location.href="result.html";

}

}

let time=1800; // 30 minutes

function startTimer(){

setInterval(()=>{

time--;

let m=Math.floor(time/60);
let s=time%60;

timer.textContent=m+":"+s;

if(time<=0){

localStorage.setItem("score",score);

location.href="result.html";

}

},1000);

}

function goCertificate(){
location.href="certificate.html";
}

function downloadCertificate(){

let win=window.open("");

win.document.write(certificate.outerHTML);

win.print();

}

function logout(){

localStorage.clear();

location.href="login.html";

}

function loadLeaderboard(){

let list=document.getElementById("leaderboard");

if(!list) return;

let board=JSON.parse(localStorage.getItem("leaderboard")||"[]");

board.forEach(p=>{

let li=document.createElement("li");

li.textContent=p.name+" - "+p.score;

list.appendChild(li);

});

}