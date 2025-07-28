import{g as p,c as b,h as P,a as m}from"./firebase-B2M6WZni.js";import{E as w,_ as L}from"./index-B6n7vd23.js";const k=P.bind(L);async function S(y,M){const g=k`<div class="pointer-none select-none">
		<div
			class="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/20"
		>
			<div
				class="flex h-min w-72 flex-col items-center gap-2 overflow-y-auto rounded-2xl bg-white p-6 text-center opacity-100 shadow-lg"
			>
				<h3 class="w-55">Welcome to crop trade sim!</h3>
				<button id="joinButton">Join Game</button>
				<button class="overlay-button" data-pointer="newGameOverlay">
					Create Game
				</button>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 flex hidden h-full w-full items-center justify-center bg-black/10"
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

					<h3 class="text-xl">Utility Function</h3>
					<label>Product utility weight: </label>
					<input type="number" id="productWeight" value="1" />
					<div>
						<label class="min-width"
							>Normalize product utility (normalizes to 100):
						</label>
						<br />
						<input
							type="checkbox"
							id="normalizeProductUtility"
							class="relative left-[3px]"
							checked
						/>
					</div>
					<label>Product utility decay function: </label>
					<select id="productUtilityDecay">
						<option value="linear">Linear decay</option>
						<option value="hyperbolic">Hyperbolic decay</option>
						<!-- <option value="exponential">Exponential decay</option> -->
						<option value="constant">No decay</option>
					</select>
					<label>Money utility weight: </label>
					<input type="number" id="moneyWeight" value="10" />
					<label>Money utility function: </label>
					<select id="moneyUtilityFunction" value="logarithmic">
						<option value="linear">Linear</option>
						<option value="logarithmic">Logarithmic</option>
					</select>
					<br />

					<h3 class="text-xl">Other Settings</h3>
					<label>Initial money: </label>
					<input type="number" id="initialMoney" value="100000" />
					<label>Plot width: </label>
					<input type="number" id="plotWidth" value="6" />
					<label>Plot height: </label>
					<input type="number" id="plotHeight" value="6" />
					<label>Initial blender cost: </label>
					<input
						type="number"
						id="initialBlenderCost"
						value="20000"
					/>
					<label>Blender cost increase rate: </label>
					<input type="number" id="blenderCostRate" value="15" />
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
						<div class="relative left-[3px]">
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
					<!-- <h3 class="text-xl">Upgrades</h3>
					<label>Use special upgrades: </label>
					<input type="checkbox" id="useSpecialUpgrades" /> -->
					<input type="submit" id="submitNewGame" value="Submit" />
				</form>
			</div>
		</div>
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),w(g,y),document.getElementById("joinButton").addEventListener("click",e=>{window.location.pathname="/join"}),document.querySelectorAll(".overlay-button").forEach(e=>{let l=document.getElementById(e.dataset.pointer);l.children[0].addEventListener("click",i=>{i.stopPropagation()}),l.addEventListener("click",i=>{l.classList.toggle("hidden")}),e.addEventListener("click",i=>{l.classList.toggle("hidden")})});let t={numRounds:10,plantingTime:40,offeringTime:20,tradingTime:60,initialMoney:1e5,plotWidth:6,plotHeight:6,availableProducts:{},specialUpgradesEnabled:!1,initialBlenderCost:2e4,blenderCostRate:15,productWeight:1,normalizeProductUtility:!0,productUtilityDecay:"linear",moneyWeight:10,moneyUtilityFunction:"logarithmic"};document.querySelectorAll("#newGameForm > input").forEach(e=>{e.addEventListener("input",l=>{e.type!="checkbox"&&(t[e.id]=parseFloat(e.value))})}),document.getElementById("productUtilityDecay").addEventListener("input",e=>{t.productUtilityDecay=e.target.value}),document.getElementById("moneyUtilityFunction").addEventListener("input",e=>{t.moneyUtilityFunction=e.target.value}),document.getElementById("normalizeProductUtility").addEventListener("input",e=>{t.normalizeProductUtility=e.target.checked}),document.getElementById("basePrice").addEventListener("input",e=>{t.availableProducts[a.value].basePrice=parseInt(e.target.value)}),document.getElementById("max").addEventListener("input",e=>{parseInt(e.target.value)>25e3&&(e.target.value=25e3),t.availableProducts[a.value].maxScored=parseInt(e.target.value)}),document.getElementById("minSeasons").addEventListener("input",e=>{t.availableProducts[a.value].minSeasons=parseInt(e.target.value)}),document.getElementById("springHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=1:t.availableProducts[a.value].seasonsMap&=-2}),document.getElementById("summerHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=2:t.availableProducts[a.value].seasonsMap&=-3}),document.getElementById("fallHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=4:t.availableProducts[a.value].seasonsMap&=-5}),document.getElementById("winterHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=8:t.availableProducts[a.value].seasonsMap&=-9});let a=document.getElementById("cropType");a.value="";let d=document.getElementById("cropProperties");d.classList.add("!hidden"),a.addEventListener("input",e=>{if(a.value===""){d.classList.add("!hidden");return}d.classList.remove("!hidden"),d.children[1].value=t.availableProducts[a.value].basePrice,d.children[4].value=t.availableProducts[a.value].maxScored,d.children[7].value=t.availableProducts[a.value].minSeasons,d.children[10].children[0].checked=t.availableProducts[a.value].seasonsMap&1,d.children[10].children[1].checked=t.availableProducts[a.value].seasonsMap&2,d.children[10].children[2].checked=t.availableProducts[a.value].seasonsMap&4,d.children[10].children[3].checked=t.availableProducts[a.value].seasonsMap&8});let f=document.getElementById("allCrops"),E=document.getElementById("cropList"),x={},c={};await p(b(m,"productData")).then(e=>{e.docs.forEach(l=>{let i=l.data();if(!i.isCrop)return;c[l.id]=!1,x[l.id]=i;let n=document.createElement("div");n.innerText=l.id,n.dataset.crop=l.id,f.appendChild(n);let r=n.cloneNode(!0);r.classList.add("!hidden"),E.appendChild(r);let s=document.createElement("option");s.value=l.id,s.innerText=l.id,s.classList.add("!hidden"),a.appendChild(s),n.addEventListener("click",o=>{n.classList.toggle("!hidden"),r.classList.toggle("!hidden"),s.classList.toggle("!hidden"),c[l.id]=!0,t.availableProducts[l.id]={isCrop:!0,basePrice:i.defaultPrice,maxScored:i.defaultMaxScored,minSeasons:i.defaultMinSeasons,seasonsMap:i.defaultSeasonsMap,efficiencyMin:i.defaultEfficiencyMin,efficiencyMax:i.defaultEfficiencyMax}}),r.addEventListener("click",o=>{n.classList.toggle("!hidden"),r.classList.toggle("!hidden"),s.classList.toggle("!hidden"),d.classList.add("!hidden"),c[l.id]=!1;let u=!1;Array.from(a.children).forEach(h=>{u||h.classList.contains("!hidden")||(a.value=h.value,u=!0)}),u||(a.value=""),delete t.availableProducts[l.id]})})}),a.value="";let v={};(await p(b(m,"productData"))).docs.forEach(e=>{v[e.id]=e.data()}),document.getElementById("submitNewGame").addEventListener("click",async e=>{e.preventDefault();let l=(await p(b(m,"recipes"))).docs.map(n=>n.data()),i=!1;for(;!i;){i=!0;let n=Object.keys(t.availableProducts);l.forEach(r=>{if(!i)return;let s=!0;r.ingredients.forEach(o=>{s&&(n.includes(o.name)||(s=!1))}),s&&r.results.forEach(o=>{n.includes(o.name)||(t.availableProducts[o.name]=v[o.name],i=!1)})})}fetch("https://api.crop-trade-sim.physictype.dev/createGame",{method:"POST",credentials:"include",body:JSON.stringify(t),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(async n=>{n.ok?window.location.pathname="/host/"+await n.text():window.sendInfoDialog("error","Could not create game.",!1)})})}export{S as renderElement};
