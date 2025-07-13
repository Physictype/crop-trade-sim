import{b as f,d as y,a as m,c as E,g,o as v,h as I}from"./firebase-B2M6WZni.js";import{E as x,_ as b}from"./index-BYhWf4_p.js";const T=I.bind(b);async function w(p,r){const h=T`<div class="pointer-none select-none">
		<div class="flex gap-3">
			<div>Game ID <span id="gameId" class="select-all"></span></div>

			<div><button id="startButton">Start Game!</button></div>
		</div>
		<div class="w-100 items-center justify-center border-2 text-center">
			<h3>Leaderboard</h3>
			<table id="leaderboard" class="table w-full text-center"></table>
		</div>
	</div>`;window.addEventListener("contextmenu",function(t){t.preventDefault()}),x(h,p),document.getElementById("gameId").innerText=r.gameId,document.getElementById("startButton").addEventListener("click",t=>{fetch("https://api.crop-trade-sim.physictype.dev/startGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:r.gameId}),headers:{"Content-type":"application/json; charset=UTF-8"}})});let n={};(await f(y(m,"games",r.gameId))).data();let o=E(m,"games",r.gameId,"players"),i=document.getElementById("leaderboard");(await g(o)).forEach(t=>{let a=document.createElement("tr"),d=document.createElement("td");d.innerText=t.data().nickname;let e=document.createElement("td");e.innerText=t.data().utility,a.appendChild(d),a.appendChild(e),n[t.id]=a,i.appendChild(a)}),v(o,t=>{console.log("erm"),t.docs.forEach(e=>{let l=e.data();if(!(e.id in n)){let c=document.createElement("tr"),s=document.createElement("td");s.innerText=l.nickname;let u=document.createElement("td");c.appendChild(s),c.appendChild(u),n[e.id]=c}n[e.id].children[1].innerText=l.utility.toFixed(3)});let a=t.docs.map(e=>e.id);Object.keys(n).forEach(e=>{a.includes(e)||(console.log("??"),delete n[e])});let d=Object.values(n);d.sort((e,l)=>(console.log(parseInt(e.children[1].innerText),"<",parseInt(l.children[1].innerText)),parseInt(l.children[1].innerText)-parseInt(e.children[1].innerText))),Array.from(i.children).forEach(e=>{i.removeChild(e)}),d.forEach(e=>{i.appendChild(e)})})}export{w as renderElement};
