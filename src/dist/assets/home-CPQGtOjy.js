import{g as p,c as b,h as P,a as m}from"./firebase-B2M6WZni.js";import{E as L,_ as k}from"./index-D7vlOhep.js";const w=P.bind(k);async function B(g,M){const f=w`<div class="pointer-none select-none">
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
					<input type="number" id="numRounds" value="10" />
					<label>Planting duration (seconds): </label>
					<input type="number" id="plantingTime" value="40" />
					<label>Offering duration (seconds): </label>
					<input type="number" id="offeringTime" value="20" />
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
						<label>Maximum crops scored:</label>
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
					<!-- <h3 class="text-xl">Upgrades</h3>
					<label>Use special upgrades: </label>
					<input type="checkbox" id="useSpecialUpgrades" /> -->
					<input type="submit" id="submitNewGame" value="Submit" />
				</form>
			</div>
		</div>
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),L(f,g),document.getElementById("joinButton").addEventListener("click",e=>{window.location.pathname="/join"}),document.querySelectorAll(".overlay-button").forEach(e=>{let l=document.getElementById(e.dataset.pointer);l.children[0].addEventListener("click",i=>{i.stopPropagation()}),l.addEventListener("click",i=>{l.classList.toggle("hidden")}),e.addEventListener("click",i=>{l.classList.toggle("hidden")})});let t={numRounds:10,plantingTime:40,offeringTime:20,tradingTime:60,initialMoney:1e5,plotWidth:6,plotHeight:6,availableProducts:{},specialUpgradesEnabled:!1};document.querySelectorAll("#newGameForm > input").forEach(e=>{e.addEventListener("change",l=>{t[e.id]=parseInt(e.value)})}),document.getElementById("basePrice").addEventListener("change",e=>{t.availableProducts[a.value].basePrice=parseInt(e.target.value)}),document.getElementById("max").addEventListener("change",e=>{t.availableProducts[a.value].maxScored=parseInt(e.target.value)}),document.getElementById("minSeasons").addEventListener("change",e=>{t.availableProducts[a.value].minSeasons=parseInt(e.target.value)}),document.getElementById("springHarvestable").addEventListener("change",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=1:t.availableProducts[a.value].seasonsMap&=-2}),document.getElementById("summerHarvestable").addEventListener("change",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=2:t.availableProducts[a.value].seasonsMap&=-3}),document.getElementById("fallHarvestable").addEventListener("change",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=4:t.availableProducts[a.value].seasonsMap&=-5}),document.getElementById("winterHarvestable").addEventListener("change",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=8:t.availableProducts[a.value].seasonsMap&=-9});let a=document.getElementById("cropType");a.value="";let s=document.getElementById("cropProperties");s.classList.add("!hidden"),a.addEventListener("change",e=>{if(a.value===""){s.classList.add("!hidden");return}s.classList.remove("!hidden"),s.children[1].value=t.availableProducts[a.value].basePrice,s.children[4].value=t.availableProducts[a.value].maxScored,s.children[7].value=t.availableProducts[a.value].minSeasons,s.children[10].children[0].checked=t.availableProducts[a.value].seasonsMap&1,s.children[10].children[1].checked=t.availableProducts[a.value].seasonsMap&2,s.children[10].children[2].checked=t.availableProducts[a.value].seasonsMap&4,s.children[10].children[3].checked=t.availableProducts[a.value].seasonsMap&8});let y=document.getElementById("allCrops"),E=document.getElementById("cropList"),x={},o={};await p(b(m,"productData")).then(e=>{e.docs.forEach(l=>{let i=l.data();if(!i.isCrop)return;o[l.id]=!1,x[l.id]=i;let n=document.createElement("div");n.innerText=l.id,n.dataset.crop=l.id,y.appendChild(n);let r=n.cloneNode(!0);r.classList.add("!hidden"),E.appendChild(r);let d=document.createElement("option");d.value=l.id,d.innerText=l.id,d.classList.add("!hidden"),a.appendChild(d),n.addEventListener("click",c=>{n.classList.toggle("!hidden"),r.classList.toggle("!hidden"),d.classList.toggle("!hidden"),o[l.id]=!0,t.availableProducts[l.id]={isCrop:!0,basePrice:i.defaultPrice,maxScored:i.defaultMaxScored,minSeasons:i.defaultMinSeasons,seasonsMap:i.defaultSeasonsMap,efficiencyMin:i.defaultEfficiencyMin,efficiencyMax:i.defaultEfficiencyMax}}),r.addEventListener("click",c=>{n.classList.toggle("!hidden"),r.classList.toggle("!hidden"),d.classList.toggle("!hidden"),s.classList.add("!hidden"),o[l.id]=!1;let u=!1;Array.from(a.children).forEach(h=>{u||h.classList.contains("!hidden")||(a.value=h.value,u=!0)}),u||(a.value=""),delete t.availableProducts[l.id]})})}),a.value="";let v={};(await p(b(m,"productData"))).docs.forEach(e=>{v[e.id]=e.data()}),document.getElementById("submitNewGame").addEventListener("click",async e=>{e.preventDefault();let l=(await p(b(m,"recipes"))).docs.map(n=>n.data()),i=!1;for(;!i;){i=!0;let n=Object.keys(t.availableProducts);l.forEach(r=>{if(!i)return;let d=!0;r.ingredients.forEach(c=>{d&&(n.includes(c.name)||(d=!1))}),d&&r.results.forEach(c=>{n.includes(c.name)||(t.availableProducts[c.name]=v[c.name],i=!1)})})}fetch("https://api.crop-trade-sim.physictype.dev/createGame",{method:"POST",credentials:"include",body:JSON.stringify(t),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(async n=>{n.ok?window.location.pathname="/host/"+await n.text():console.error("Failed to create game")})})}export{B as renderElement};
