import{h as a}from"./firebase-B2M6WZni.js";import{E as d,_ as m}from"./index-CNequTi4.js";const o=a.bind(m);async function r(n,c){const i=o`<div
			class="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/20"
			id="newGameOverlay"
		>
			<div
				class="flex flex-col h-min w-min gap-2 overflow-y-auto rounded-2xl bg-white p-6 opacity-100 items-center shadow-lg"
			>
            <input type="number" id="gameId" placeholder="Game ID" class="hide-nums text-center"></input>
            <input type="text" id="nickname" placeholder="Nickname" class="text-center"></input>
            <button id="joinButton">Join Game</button></div>
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),d(i,n),document.getElementById("joinButton").addEventListener("click",e=>{fetch("https://api.crop-trade-sim.physictype.dev/joinGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:document.getElementById("gameId").value,nickname:document.getElementById("nickname").value}),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(t=>{(t.ok||t.message!=="Game already started")&&(window.location.pathname="/game/"+document.getElementById("gameId").value)})})}export{r as renderElement};
