const sportsData = {

football:{
players:"11 per team",
team:"Yes",
strategy:"Passing, attacking, defending",
rules:"No hands except goalkeeper",
facts:"FIFA World Cup biggest tournament",
countries:"Played worldwide",
records:"Brazil has most World Cups",
players:[
{name:"Lionel Messi", img:"images/players/messi.jpg", info:"Argentina forward, Ballon d'Or winner"},
{name:"Cristiano Ronaldo", img:"images/players/ronaldo.jpg", info:"Portugal striker, goal scoring legend"}
]
},

tennis:{
players:"1 or 2",
team:"No",
strategy:"Serve, rally, placement",
rules:"Ball must stay in court",
facts:"Wimbledon oldest tournament",
countries:"Global",
records:"Federer 20+ Grand Slams",
players:[
{name:"Roger Federer", img:"images/players/federer.jpg", info:"Swiss legend"},
{name:"Rafael Nadal", img:"images/players/nadal.jpg", info:"King of Clay"}
]
},

chess:{
players:"2",
team:"No",
strategy:"Checkmate king",
rules:"Each piece moves differently",
facts:"Origin India",
countries:"Worldwide",
records:"Magnus Carlsen highest rating",
players:[
{name:"Magnus Carlsen", img:"images/players/carlsen.jpg", info:"World Champion"},
{name:"Garry Kasparov", img:"images/players/kasparov.jpg", info:"Legendary champion"}
]
}

};

function loadSport(){
const params=new URLSearchParams(window.location.search);
const sport=params.get("sport");
const data=sportsData[sport];

document.getElementById("sportTitle").innerText=sport.toUpperCase();

document.getElementById("sportInfo").innerHTML=`
<p><b>Players:</b> ${data.players}</p>
<p><b>Team Game:</b> ${data.team}</p>
<p><b>Strategy:</b> ${data.strategy}</p>
<p><b>Rules:</b> ${data.rules}</p>
<p><b>Facts:</b> ${data.facts}</p>
<p><b>Countries:</b> ${data.countries}</p>
<p><b>Records:</b> ${data.records}</p>
`;

let playersHTML="";
data.players.forEach(p=>{
playersHTML+=`
<div class="player">
<img src="${p.img}" onclick="alert('${p.info}')">
<p>${p.name}</p>
</div>`;
});
document.getElementById("players").innerHTML=playersHTML;
}

function searchSport(){
let s=document.getElementById("searchBox").value.toLowerCase();
windowconst sports={

Football:{
players:"11",
team:"Yes",
strategy:"Passing + Attack",
rules:"No hands",
facts:"FIFA World Cup biggest",
countries:"Worldwide",
records:"Brazil most titles",
playersList:[
{name:"Messi",img:"images/players/messi.jpg",info:"Argentina legend"},
{name:"Ronaldo",img:"images/players/ronaldo.jpg",info:"Portugal striker"}
]
},

Tennis:{
players:"1 or 2",
team:"No",
strategy:"Serve + Rally",
rules:"Ball inside lines",
facts:"Wimbledon oldest",
countries:"Global",
records:"Federer legend",
playersList:[
{name:"Federer",img:"images/players/federer.jpg",info:"Swiss star"},
{name:"Nadal",img:"images/players/nadal.jpg",info:"Clay king"}
]
},

Chess:{
players:"2",
team:"No",
strategy:"Checkmate",
rules:"Piece movement",
facts:"Origin India",
countries:"Global",
records:"Carlsen highest rating",
playersList:[
{name:"Carlsen",img:"images/players/carlsen.jpg",info:"World champion"}
]
},

Judo:{players:"1v1",team:"No",strategy:"Throws",rules:"Grip fight",facts:"Japan origin",countries:"Olympic sport",records:"Olympic medals",playersList:[]},
Volleyball:{players:"6",team:"Yes",strategy:"Spikes",rules:"3 touches",facts:"Olympic sport",countries:"Global",records:"Brazil strong",playersList:[]},
Golf:{players:"1",team:"No",strategy:"Accuracy",rules:"Lowest score wins",facts:"Old sport",countries:"Global",records:"Tiger Woods legend",playersList:[]},
Swimming:{players:"Individual",team:"No",strategy:"Speed",rules:"Lane swim",facts:"Olympics",countries:"Global",records:"Phelps most medals",playersList:[]},
Badminton:{players:"1 or 2",team:"No",strategy:"Drop shots",rules:"Shuttle rules",facts:"Asia popular",countries:"Global",records:"Lin Dan legend",playersList:[]},
Athletics:{players:"Individual",team:"No",strategy:"Speed/Strength",rules:"Track rules",facts:"Olympics main",countries:"Global",records:"Bolt fastest",playersList:[]},
Billiards:{players:"2",team:"No",strategy:"Angles",rules:"Cue shots",facts:"Indoor sport",countries:"Global",records:"World champs",playersList:[]},
MotorcycleRacing:{players:"Single rider",team:"No",strategy:"Speed control",rules:"Track laps",facts:"MotoGP famous",countries:"Global",records:"Valentino Rossi legend",playersList:[]}

};


// Menu generate
const menu=document.getElementById("menu");
Object.keys(sports).forEach(s=>{
let btn=document.createElement("button");
btn.innerText=s;
btn.onclick=()=>showSport(s);
menu.appendChild(btn);
});

// Show sport
function showSport(name){
let s=sports[name];

let html=`
<div class="card">
<h2>${name}</h2>
<p><b>Players:</b> ${s.players}</p>
<p><b>Team:</b> ${s.team}</p>
<p><b>Strategy:</b> ${s.strategy}</p>
<p><b>Rules:</b> ${s.rules}</p>
<p><b>Facts:</b> ${s.facts}</p>
<p><b>Countries:</b> ${s.countries}</p>
<p><b>Records:</b> ${s.records}</p>

<div class="players">
${s.playersList.map(p=>`
<img src="${p.img}" onclick="playerDetail('${p.name}','${p.info}','${p.img}')">
`).join("")}
</div>
</div>
`;

document.getElementById("content").innerHTML=html;
}

// Player popup
function playerDetail(name,info,img){
document.getElementById("modal").style.display="block";
document.getElementById("modalData").innerHTML=
`<h2>${name}</h2>
<img src="${img}" width="150"><p>${info}</p>`;
}

function closeModal(){
document.getElementById("modal").style.display="none";
}

// Search
function searchSport(){
let val=document.getElementById("search").value.toLowerCase();
Object.keys(sports).forEach(s=>{
if(s.toLowerCase().includes(val)){
showSport(s);
}
});
}
location.href=`sport.html?sport=${s}`;
}
