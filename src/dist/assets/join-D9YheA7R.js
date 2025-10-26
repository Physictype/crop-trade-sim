import{h as o}from"./htm.module-D5ksKIML.js";import{G as d,_ as l}from"./index-CiBeHHIM.js";import"./firebase-DeO2JE-o.js";const r=o.bind(l);async function f(n,m){const a=r`<div
			class="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/20"
			id="newGameOverlay"
		>
			<div
				class="flex flex-col h-min w-72 gap-2 overflow-y-auto rounded-2xl bg-white p-6 opacity-100 items-center shadow-lg"
			>
            <input type="number" id="gameId" placeholder="Game ID" class="hide-nums text-center"></input>
            <input type="text" id="nickname" placeholder="Nickname" class="text-center"></input>
            <button id="joinButton">Join Game</button></div>
	</div>`;window.addEventListener("contextmenu",function(t){t.preventDefault()}),d(a,n),document.getElementById("joinButton").addEventListener("click",t=>{window.clearInfoDialog(),fetch("https://api.crop-trade-sim.physictype.dev/joinGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:document.getElementById("gameId").value,nickname:document.getElementById("nickname").value}),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(async i=>{let e=await i.text();if(e=="Game already started."){window.sendInfoDialog("error","That game has already started.",!1);return}if(e=="Invalid game ID."){window.sendInfoDialog("error","Invalid game ID.",!1);return}if(e=="Game does not exist."){window.sendInfoDialog("error","That game does not exist.",!1);return}window.location.replace("/game/"+document.getElementById("gameId").value)})})}export{f as renderElement};
