import{b as f,d as g,a as m,c as y,g as E,o as I,h as v}from"./firebase-B2M6WZni.js";import{E as x,_ as b}from"./index-cyU_8-ql.js";const T=v.bind(b);async function k(p,l){const h=T`<div class="pointer-none select-none">
		<div class="flex gap-3">
			<div>Game ID <span id="gameId" class="select-all"></span></div>

			<div><button id="startButton">Start Game!</button></div>
		</div>
		<div class="w-100 items-center justify-center border-2 text-center">
			<h3>Leaderboard</h3>
			<table id="leaderboard" class="table w-full text-center"></table>
		</div>
	</div>`;window.addEventListener("contextmenu",function(t){t.preventDefault()}),x(h,p),document.getElementById("gameId").innerText=l.gameId,document.getElementById("startButton").addEventListener("click",t=>{fetch("https://api.crop-trade-sim.physictype.dev/startGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:l.gameId}),headers:{"Content-type":"application/json; charset=UTF-8"}})});let n={};(await f(g(m,"games",l.gameId))).exists()||window.sendInfoDialog("error","Game not found.",!0);let c=y(m,"games",l.gameId,"players"),i=document.getElementById("leaderboard");(await E(c)).forEach(t=>{let a=document.createElement("tr"),d=document.createElement("td");d.innerText=t.data().nickname;let e=document.createElement("td");e.innerText=t.data().utility,a.appendChild(d),a.appendChild(e),n[t.id]=a,i.appendChild(a)}),I(c,t=>{console.log("erm"),t.docs.forEach(e=>{let r=e.data();if(!(e.id in n)){let o=document.createElement("tr"),s=document.createElement("td");s.innerText=r.nickname;let u=document.createElement("td");o.appendChild(s),o.appendChild(u),n[e.id]=o}n[e.id].children[1].innerText=r.utility.toFixed(3)});let a=t.docs.map(e=>e.id);Object.keys(n).forEach(e=>{a.includes(e)||(console.log("??"),delete n[e])});let d=Object.values(n);d.sort((e,r)=>(console.log(parseInt(e.children[1].innerText),"<",parseInt(r.children[1].innerText)),parseInt(r.children[1].innerText)-parseInt(e.children[1].innerText))),Array.from(i.children).forEach(e=>{i.removeChild(e)}),d.forEach(e=>{i.appendChild(e)})})}export{k as renderElement};
