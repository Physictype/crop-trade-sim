import{b as v,d as b,a as p,c as I,g as x,o as T,h as C}from"./firebase-B2M6WZni.js";import{E as k,_ as w}from"./index-c5OOvDvd.js";const D=C.bind(w);async function O(h,i){const u=D`<div class="pointer-none select-none">
		<div class="flex gap-3">
			<div>Game ID <span id="gameId" class="select-all"></span></div>

			<div><button id="startButton">Start Game!</button></div>
		</div>
		<div class="w-100 items-center justify-center border-2 text-center">
			<h3>Leaderboard</h3>
			<table id="leaderboard" class="table w-full text-center"></table>
		</div>
	</div>`;window.addEventListener("contextmenu",function(t){t.preventDefault()}),k(u,h),document.getElementById("gameId").innerText=i.gameId,document.getElementById("startButton").addEventListener("click",t=>{fetch("https://api.crop-trade-sim.physictype.dev/startGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:i.gameId}),headers:{"Content-type":"application/json; charset=UTF-8"}})});function y(t,n){return(n+n-t+1)*t/2}function f(t){return 0}let a={},E=(await v(b(p,"games",i.gameId))).data(),s=I(p,"games",i.gameId,"players"),c=document.getElementById("leaderboard");(await x(s)).forEach(t=>{let n=document.createElement("tr"),d=document.createElement("td");d.innerText=t.data().nickname;let e=document.createElement("td");e.innerText=0,n.appendChild(d),n.appendChild(e),a[t.id]=n,c.appendChild(n)}),T(s,t=>{console.log("erm"),t.docs.forEach(e=>{let r=e.data(),o=0;if(Object.keys(r.crops).forEach(l=>{o+=y(r.crops[l],E.availableCrops[l].max)}),o+=f(r.money),console.log(e.id,o),!(e.id in a)){let l=document.createElement("tr"),m=document.createElement("td");m.innerText=e.data().nickname;let g=document.createElement("td");l.appendChild(m),l.appendChild(g),a[e.id]=l}a[e.id].children[1].innerText=o});let n=t.docs.map(e=>e.id);Object.keys(a).forEach(e=>{n.includes(e)||(console.log("??"),delete a[e])});let d=Object.values(a);d.sort((e,r)=>(console.log(parseInt(e.children[1].innerText),"<",parseInt(r.children[1].innerText)),parseInt(r.children[1].innerText)-parseInt(e.children[1].innerText))),Array.from(c.children).forEach(e=>{c.removeChild(e)}),d.forEach(e=>{c.appendChild(e)})})}export{O as renderElement};
