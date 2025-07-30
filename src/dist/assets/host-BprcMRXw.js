import{b as y,d as E,a as p,c as g,g as I,o as v,h as b}from"./firebase-D3dhZIln.js";import{G as x,_ as w}from"./index-LrcGhQ-0.js";const T=b.bind(w);async function k(h,d){const u=T`<div class="pointer-none select-none">
		<div class="flex gap-3">
			<div>Game ID <span id="gameId" class="select-all"></span></div>

			<div><button id="startButton">Start Game!</button></div>
		</div>
		<div class="w-100 items-center justify-center border-2 text-center">
			<h3>Leaderboard</h3>
			<table id="leaderboard" class="table w-full text-center"></table>
		</div>
	</div>`;window.addEventListener("contextmenu",function(t){t.preventDefault()}),x(u,h),document.getElementById("gameId").innerText=d.gameId,document.getElementById("startButton").addEventListener("click",t=>{fetch("https://api.crop-trade-sim.physictype.dev/startGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:d.gameId}),headers:{"Content-type":"application/json; charset=UTF-8"}})});let n={},c=await y(E(p,"games",d.gameId));if(!c.exists()){window.sendInfoDialog("error","Game not found.",!0),location.pathname="/";return}if(c.data().host!=d.playerId){window.sendInfoDialog("error","You are not the host of this game.",!0),location.pathname="/";return}let s=g(p,"games",d.gameId,"players"),i=document.getElementById("leaderboard");(await I(s)).forEach(t=>{let a=document.createElement("tr"),r=document.createElement("td");r.innerText=t.data().nickname;let e=document.createElement("td");e.innerText=t.data().utility,a.appendChild(r),a.appendChild(e),n[t.id]=a,i.appendChild(a)}),v(s,t=>{t.docs.forEach(e=>{let l=e.data();if(!(e.id in n)){let o=document.createElement("tr"),m=document.createElement("td");m.innerText=l.nickname;let f=document.createElement("td");o.appendChild(m),o.appendChild(f),n[e.id]=o}n[e.id].children[1].innerText=l.utility.toFixed(3)});let a=t.docs.map(e=>e.id);Object.keys(n).forEach(e=>{a.includes(e)||delete n[e]});let r=Object.values(n);r.sort((e,l)=>parseInt(l.children[1].innerText)-parseInt(e.children[1].innerText)),Array.from(i.children).forEach(e=>{i.removeChild(e)}),r.forEach(e=>{i.appendChild(e)})})}export{k as renderElement};
