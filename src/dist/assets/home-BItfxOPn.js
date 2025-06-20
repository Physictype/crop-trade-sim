import{g as f,c as y,h as E,a as x}from"./firebase-JZ5KUJlZ.js";import{E as k,_ as L}from"./index-YON51_5r.js";const C=E.bind(L);async function B(u,w){const m=C`<div class="pointer-none select-none">
		<div>
			<form>
				<label>Game ID</label>
				<input type="text" id="gameId" />
				<br />
				<label>Nickname: </label>
				<input type="text" id="nickname" />
				<br />
				<button id="joinButton">Join Game</button>
			</form>
		</div>
		<button class="overlay-button" data-pointer="newGameOverlay">
			Create Game
		</button>
		<div
			class="fixed inset-0 z-50 flex hidden h-full w-full items-center justify-center bg-black/20"
			id="newGameOverlay"
		>
			<div
				class="h-[90%] w-[90%] gap-2 overflow-y-auto rounded-2xl bg-white p-6 opacity-100 shadow-lg"
			>
				<h3 class="text-center">New Game</h3>
				<form class="scrollable flex flex-col" id="newGameForm">
					<h3 class="text-xl">Timing</h3>
					<label>Number of Rounds: </label>
					<input type="number" id="numRounds" value="10" />
					<label>Planting duration (seconds): </label>
					<input type="number" id="plantingTime" value="60" />
					<label>Offering duration (seconds): </label>
					<input type="number" id="offeringTime" value="40" />
					<label>Trading duration (seconds): </label>
					<input type="number" id="tradingTime" value="60" />
					<br />
					<h3 class="text-xl">Other Settings</h3>
					<label>Initial money: </label>
					<input type="number" id="initialMoney" value="100000" />
					<label>Plot width: </label>
					<input type="number" id="plotWidth" value="6" />
					<label>Plot height: </label>
					<input type="number" id="plotHeight" value="6" />
					<br />
					<h3 class="text-xl">Crops</h3>
					<label>Selected crops:</label>
					<div
						class="inline h-min items-center gap-2 space-x-1 bg-amber-100 p-1 wrap-anywhere [&>*]:inline-block [&>*]:rounded-md [&>*]:border-2 [&>*]:border-black [&>*]:p-1 [&>*]:text-center"
						id="cropList"
					></div>
					<label>All crops:</label>
					<div
						class="inline items-center gap-2 space-x-1 bg-amber-100 p-1 wrap-anywhere [&>*]:inline-block [&>*]:rounded-md [&>*]:border-2 [&>*]:border-black [&>*]:p-1 [&>*]:text-center"
						id="allCrops"
					></div>
					<br />
					<label>Edit crop parameters:</label>
					<select id="cropType">
						<option value=""></option></select
					><br />
					<div class="flex flex-col" id="cropProperties">
						<label>Base price</label>
						<input type="number" id="basePrice" value="100" /><br />
						<label>Utility of first crop</label>
						<input type="number" id="max" value="100" /><br />
						<label>Minimum growing seasons</label>
						<input type="number" id="minSeasons" value="3" /><br />
						<label>Harvestable seasons</label>
						<div>
							<input
								type="checkbox"
								id="springHarvestable"
								checked
							/>
							<input
								type="checkbox"
								id="summerHarvestable"
								checked
							/>
							<input
								type="checkbox"
								id="fallHarvestable"
								checked
							/>
							<input
								type="checkbox"
								id="winterHarvestable"
								checked
							/>
						</div>
					</div>
					<input type="submit" id="submitNewGame" value="Submit" />
				</form>
				<form class="gap-5"></form>
			</div>
		</div>
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),k(m,u),document.getElementById("joinButton").addEventListener("click",e=>{e.preventDefault(),fetch("https://crop-trade-sim-7a47a59e19f1.herokuapp.com/joinGame",{method:"POST",credentials:"include",body:JSON.stringify({gameId:document.getElementById("gameId").value,nickname:document.getElementById("nickname").value}),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(t=>{(t.ok||t.message!=="Game already started")&&(window.location.pathname="/crop-trade-sim/game/"+document.getElementById("gameId").value)})}),document.querySelectorAll(".overlay-button").forEach(e=>{let t=document.getElementById(e.dataset.pointer);t.children[0].addEventListener("click",i=>{i.stopPropagation()}),t.addEventListener("click",i=>{t.classList.toggle("hidden")}),e.addEventListener("click",i=>{t.classList.toggle("hidden")})});let l={numRounds:4,plantingTime:100,offeringTime:60,tradingTime:150,initialMoney:1e5,plotWidth:6,plotHeight:6,availableCrops:{}};document.querySelectorAll("#newGameForm > input").forEach(e=>{e.addEventListener("change",t=>{l[e.id]=parseInt(e.value)})}),document.getElementById("basePrice").addEventListener("change",e=>{l.availableCrops[a.value].basePrice=parseInt(e.target.value)}),document.getElementById("max").addEventListener("change",e=>{l.availableCrops[a.value].max=parseInt(e.target.value)}),document.getElementById("minSeasons").addEventListener("change",e=>{l.availableCrops[a.value].minSeasons=parseInt(e.target.value)}),document.getElementById("springHarvestable").addEventListener("change",e=>{e.target.checked?l.availableCrops[a.value].seasonsMap|=1:l.availableCrops[a.value].seasonsMap&=-2}),document.getElementById("summerHarvestable").addEventListener("change",e=>{e.target.checked?l.availableCrops[a.value].seasonsMap|=2:l.availableCrops[a.value].seasonsMap&=-3}),document.getElementById("fallHarvestable").addEventListener("change",e=>{e.target.checked?l.availableCrops[a.value].seasonsMap|=4:l.availableCrops[a.value].seasonsMap&=-5}),document.getElementById("winterHarvestable").addEventListener("change",e=>{e.target.checked?l.availableCrops[a.value].seasonsMap|=8:l.availableCrops[a.value].seasonsMap&=-9});let a=document.getElementById("cropType");a.value="";let n=document.getElementById("cropProperties");n.classList.add("!hidden"),a.addEventListener("change",e=>{if(a.value===""){n.classList.add("!hidden");return}n.classList.remove("!hidden"),n.children[1].value=l.availableCrops[a.value].basePrice,n.children[4].value=l.availableCrops[a.value].max,n.children[7].value=l.availableCrops[a.value].minSeasons,n.children[10].children[0].checked=l.availableCrops[a.value].seasonsMap&1,n.children[10].children[1].checked=l.availableCrops[a.value].seasonsMap&2,n.children[10].children[2].checked=l.availableCrops[a.value].seasonsMap&4,n.children[10].children[3].checked=l.availableCrops[a.value].seasonsMap&8});let b=document.getElementById("allCrops"),v=document.getElementById("cropList"),h={},o={};await f(y(x,"cropData")).then(e=>{e.docs.forEach(t=>{o[t.id]=!1;let i=t.data();h[t.id]=i;let s=document.createElement("div");s.innerText=t.id,s.dataset.crop=t.id,b.appendChild(s);let r=s.cloneNode(!0);r.classList.add("!hidden"),v.appendChild(r);let d=document.createElement("option");d.value=t.id,d.innerText=t.id,d.classList.add("!hidden"),a.appendChild(d),s.addEventListener("click",g=>{s.classList.toggle("!hidden"),r.classList.toggle("!hidden"),d.classList.toggle("!hidden"),o[t.id]=!0,l.availableCrops[t.id]={basePrice:i.defaultPrice,max:i.defaultMax,minSeasons:i.defaultMinSeasons,seasonsMap:i.defaultSeasonsMap,efficiencyMin:i.defaultEfficiencyMin,efficiencyMax:i.defaultEfficiencyMax}}),r.addEventListener("click",g=>{s.classList.toggle("!hidden"),r.classList.toggle("!hidden"),d.classList.toggle("!hidden"),n.classList.add("!hidden"),o[t.id]=!1;let c=!1;Array.from(a.children).forEach(p=>{c||p.classList.contains("!hidden")||(a.value=p.value,c=!0)}),c||(a.value=""),delete l.availableCrops[t.id]})})}),a.value="",document.getElementById("submitNewGame").addEventListener("click",e=>{e.preventDefault(),fetch("https://crop-trade-sim-7a47a59e19f1.herokuapp.com/createGame",{method:"POST",credentials:"include",body:JSON.stringify(l),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(async t=>{t.ok?window.location.pathname="/crop-trade-sim/host/"+await t.text():console.error("Failed to create game")})})}export{B as renderElement};
