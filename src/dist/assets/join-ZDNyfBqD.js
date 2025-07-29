import{h as i}from"./firebase-B2M6WZni.js";import{E as o,_ as d}from"./index-BbF0xjOE.js";const l=i.bind(d);async function r(n,m){const a=l`<div
			class="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/20"
			id="newGameOverlay"
		>
			<div
				class="flex flex-col h-min w-72 gap-2 overflow-y-auto rounded-2xl bg-white p-6 opacity-100 items-center shadow-lg"
			>
            <input type="number" id="gameId" placeholder="Game ID" class="hide-nums text-center"></input>
            <input type="text" id="nickname" placeholder="Nickname" class="text-center"></input>
            <button id="joinButton">Join Game</button></div>
	</div>`;window.addEventListener("contextmenu",function(t){t.preventDefault()}),o(a,n),document.getElementById("joinButton").addEventListener("click",t=>{window.clearInfoDialog(),fetch("https://api.crop-trade-sim.physictype.dev/joinGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:document.getElementById("gameId").value,nickname:document.getElementById("nickname").value}),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(e=>{e.ok||e.message!=="Game already started"?(console.log(e.message),window.location.pathname="/game/"+document.getElementById("gameId").value):window.sendInfoDialog("error","You are not in that game. Try a different game ID.",!1)})})}export{r as renderElement};
