import{b,d as v,a as p,c as I,g as x,o as T,h as C}from"./firebase-B2M6WZni.js";import{E as k,_ as w}from"./index-BihSBLEO.js";const D=C.bind(w);async function O(h,i){const u=D`<div class="pointer-none select-none">
		<div class="flex gap-3">
			<div>Game ID <span id="gameId" class="select-all"></span></div>

			<div><button id="startButton">Start Game!</button></div>
		</div>
		<div class="w-100 items-center justify-center border-2 text-center">
			<h3>Leaderboard</h3>
			<table id="leaderboard" class="table w-full text-center"></table>
		</div>
	</div>`;window.addEventListener("contextmenu",function(t){t.preventDefault()}),k(u,h),document.getElementById("gameId").innerText=i.gameId,document.getElementById("startButton").addEventListener("click",t=>{fetch("https://crop-trade-sim-7a47a59e19f1.herokuapp.com/startGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:i.gameId}),headers:{"Content-type":"application/json; charset=UTF-8"}})});function f(t,n){return(n+n-t+1)*t/2}function y(t){return 0}let a={},E=(await b(v(p,"games",i.gameId))).data(),s=I(p,"games",i.gameId,"players"),o=document.getElementById("leaderboard");(await x(s)).forEach(t=>{let n=document.createElement("tr"),d=document.createElement("td");d.innerText=t.data().nickname;let e=document.createElement("td");e.innerText=0,n.appendChild(d),n.appendChild(e),a[t.id]=n,o.appendChild(n)}),T(s,t=>{console.log("erm"),t.docs.forEach(e=>{let r=e.data(),c=0;if(Object.keys(r.crops).forEach(l=>{c+=f(r.crops[l],E.availableCrops[l].max)}),c+=y(r.money),console.log(e.id,c),!(e.id in a)){let l=document.createElement("tr"),m=document.createElement("td");m.innerText=e.data().nickname;let g=document.createElement("td");l.appendChild(m),l.appendChild(g),a[e.id]=l}a[e.id].children[1].innerText=c});let n=t.docs.map(e=>e.id);Object.keys(a).forEach(e=>{n.includes(e)||(console.log("??"),delete a[e])});let d=Object.values(a);d.sort((e,r)=>(console.log(parseInt(e.children[1].innerText),"<",parseInt(r.children[1].innerText)),parseInt(r.children[1].innerText)-parseInt(e.children[1].innerText))),Array.from(o.children).forEach(e=>{o.removeChild(e)}),d.forEach(e=>{o.appendChild(e)})})}export{O as renderElement};
