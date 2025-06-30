import{g as f,c as y,h as E,a as x}from"./firebase-B2M6WZni.js";import{E as L,_ as C}from"./index-0w49YALZ.js";const k=E.bind(C);async function I(u,w){const b=k`<div class="pointer-none select-none">
		<button id="joinButton">Join Game</button>
		<br />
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
					<input type="number" id="numRounds" value="4" />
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
						<label>Base price:</label>
						<input type="number" id="basePrice" value="100" /><br />
						<label>Utility of first crop:</label>
						<input type="number" id="max" value="100" /><br />
						<label>Minimum growing seasons:</label>
						<input type="number" id="minSeasons" value="3" /><br />
						<label>Harvestable seasons:</label>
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
					<br />
					<h3 class="text-xl">Upgrades</h3>
					<!-- <label>Use special upgrades: </label>
					<input type="checkbox" id="useSpecialUpgrades" /> -->
					<input type="submit" id="submitNewGame" value="Submit" />
				</form>
			</div>
		</div>
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),L(b,u),document.getElementById("joinButton").addEventListener("click",e=>{window.location.pathname="/join"}),document.querySelectorAll(".overlay-button").forEach(e=>{let l=document.getElementById(e.dataset.pointer);l.children[0].addEventListener("click",i=>{i.stopPropagation()}),l.addEventListener("click",i=>{l.classList.toggle("hidden")}),e.addEventListener("click",i=>{l.classList.toggle("hidden")})});let t={numRounds:4,plantingTime:60,offeringTime:40,tradingTime:60,initialMoney:1e5,plotWidth:6,plotHeight:6,availableCrops:{},specialUpgradesEnabled:!1};document.querySelectorAll("#newGameForm > input").forEach(e=>{e.addEventListener("change",l=>{t[e.id]=parseInt(e.value)})}),document.getElementById("basePrice").addEventListener("change",e=>{t.availableCrops[a.value].basePrice=parseInt(e.target.value)}),document.getElementById("max").addEventListener("change",e=>{t.availableCrops[a.value].maxScored=parseInt(e.target.value)}),document.getElementById("minSeasons").addEventListener("change",e=>{t.availableCrops[a.value].minSeasons=parseInt(e.target.value)}),document.getElementById("springHarvestable").addEventListener("change",e=>{e.target.checked?t.availableCrops[a.value].seasonsMap|=1:t.availableCrops[a.value].seasonsMap&=-2}),document.getElementById("summerHarvestable").addEventListener("change",e=>{e.target.checked?t.availableCrops[a.value].seasonsMap|=2:t.availableCrops[a.value].seasonsMap&=-3}),document.getElementById("fallHarvestable").addEventListener("change",e=>{e.target.checked?t.availableCrops[a.value].seasonsMap|=4:t.availableCrops[a.value].seasonsMap&=-5}),document.getElementById("winterHarvestable").addEventListener("change",e=>{e.target.checked?t.availableCrops[a.value].seasonsMap|=8:t.availableCrops[a.value].seasonsMap&=-9});let a=document.getElementById("cropType");a.value="";let n=document.getElementById("cropProperties");n.classList.add("!hidden"),a.addEventListener("change",e=>{if(a.value===""){n.classList.add("!hidden");return}n.classList.remove("!hidden"),n.children[1].value=t.availableCrops[a.value].basePrice,n.children[4].value=t.availableCrops[a.value].maxScored,n.children[7].value=t.availableCrops[a.value].minSeasons,n.children[10].children[0].checked=t.availableCrops[a.value].seasonsMap&1,n.children[10].children[1].checked=t.availableCrops[a.value].seasonsMap&2,n.children[10].children[2].checked=t.availableCrops[a.value].seasonsMap&4,n.children[10].children[3].checked=t.availableCrops[a.value].seasonsMap&8});let m=document.getElementById("allCrops"),v=document.getElementById("cropList"),h={},o={};await f(y(x,"cropData")).then(e=>{e.docs.forEach(l=>{o[l.id]=!1;let i=l.data();h[l.id]=i;let s=document.createElement("div");s.innerText=l.id,s.dataset.crop=l.id,m.appendChild(s);let r=s.cloneNode(!0);r.classList.add("!hidden"),v.appendChild(r);let d=document.createElement("option");d.value=l.id,d.innerText=l.id,d.classList.add("!hidden"),a.appendChild(d),s.addEventListener("click",g=>{s.classList.toggle("!hidden"),r.classList.toggle("!hidden"),d.classList.toggle("!hidden"),o[l.id]=!0,t.availableCrops[l.id]={basePrice:i.defaultPrice,maxScored:i.defaultMaxScored,minSeasons:i.defaultMinSeasons,seasonsMap:i.defaultSeasonsMap,efficiencyMin:i.defaultEfficiencyMin,efficiencyMax:i.defaultEfficiencyMax}}),r.addEventListener("click",g=>{s.classList.toggle("!hidden"),r.classList.toggle("!hidden"),d.classList.toggle("!hidden"),n.classList.add("!hidden"),o[l.id]=!1;let c=!1;Array.from(a.children).forEach(p=>{c||p.classList.contains("!hidden")||(a.value=p.value,c=!0)}),c||(a.value=""),delete t.availableCrops[l.id]})})}),a.value="",document.getElementById("useSpecialUpgrades").addEventListener("change",e=>{t.specialUpgradesEnabled=e.target.checked}),document.getElementById("submitNewGame").addEventListener("click",e=>{e.preventDefault(),fetch("https://api.crop-trade-sim.physictype.dev/createGame",{method:"POST",credentials:"include",body:JSON.stringify(t),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(async l=>{l.ok?window.location.pathname="/host/"+await l.text():console.error("Failed to create game")})})}export{I as renderElement};
