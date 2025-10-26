import{h as k}from"./htm.module-D5ksKIML.js";import{G as B,_ as I}from"./index-CiBeHHIM.js";import{g as y,c as f,a as x}from"./firebase-DeO2JE-o.js";const M=k.bind(I);function w(u,E,v,t){let s=!0;for(;s;){let a=Object.keys(u.availableProducts);s=!1,E.forEach(i=>{if(s)return;let p=!0;i.ingredients.forEach(d=>{p&&(a.includes(d.name)||(p=!1))}),p&&i.results.forEach(d=>{a.includes(d.name)||(u.availableProducts[d.name]=v[d.name],t[d.name].classList.remove("!hidden"),s=!0)})})}return u}async function U(u,E){const v=M`<div class="pointer-none select-none">
		<div
			class="fixed inset-0 z-50 flex flex-col h-full w-full gap-10 items-center p-10 justify-center bg-black/20"
		>
			<!-- <div class="z-100 mr-auto fixed pl-[4%] pr-[4%] h-[22%] w-[95%] flex [&>*]:h-full [&>*]:w-full [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain"> -->
			<div class="z-100 pl-[2%] pr-[2%] h-[22%] w-[95%] flex [&>*]:h-full [&>*]:w-full [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain">
				<div class="h-max" style="background-image:url('/products/bread.png')"></div>
				
				<div style="background-image:url('/products/lettuce.png')"></div>
				
				<div style="background-image:url('/products/matcha leaves.png')"></div>
				
				<div style="background-image:url('/products/paper.png')"></div>
				
				<div style="background-image:url('/products/potatoes.png')"></div>
				
				<div style="background-image:url('/products/tomatoes.png')"></div>
			</div>
			<div
				class="flex h-min w-72 flex-col items-center gap-2 rounded-2xl bg-white p-6 text-center opacity-100 shadow-lg"
			>
				<h3 class="w-55">Welcome to crop trade sim!</h3>
				<button id="joinButton">Join Game</button>
				<button class="overlay-button" data-pointer="newGameOverlay">
					Create Game
				</button>
				<button id="howToPlayButton">How To Play</button>
				<button id="reportBugButton">Report A Bug</button>
			</div>
			<div
				class="flex h-min w-100 flex-col items-center gap-2 rounded-2xl bg-white p-6 text-center opacity-100 shadow-lg"
			>
				<h3>About This Game</h3>
				<p>This game was created in a class as a project to teach the concept of <em>comparative advantage</em>. Essentially, this tells us that every party should manufacture and get better at manufacutring the things they are good at relative to <em>themselves</em>, rather than other parties.</p>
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
					<input type="number" id="plantingTime" value="120" />
					<label>Offering duration (seconds): </label>
					<input type="number" id="offeringTime" value="60" />
					<label>Trading duration (seconds): </label>
					<input type="number" id="tradingTime" value="80" />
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
					<input type="number" id="moneyWeight" value="0" />
					<label>Money utility function: </label>
					<select id="moneyUtilityFunction" value="linear">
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

					<h3 class="text-xl">Crops and Products</h3>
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

					<label>Edit product parameters:</label>
					<select id="productType">
						<option value=""></option></select
					><br />

					<div class="flex flex-col" id="productProperties">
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
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),B(v,u),document.getElementById("joinButton").addEventListener("click",e=>{window.location.pathname="/join"}),document.getElementById("howToPlayButton").addEventListener("click",e=>{window.location.pathname="/howtoplay"}),document.getElementById("reportBugButton").addEventListener("click",e=>{window.location.href="https://forms.gle/1KmHcom24ZgCXfK69"}),document.querySelectorAll(".overlay-button").forEach(e=>{let l=document.getElementById(e.dataset.pointer);l.children[0].addEventListener("click",n=>{n.stopPropagation()}),l.addEventListener("click",n=>{l.classList.toggle("hidden")}),e.addEventListener("click",n=>{l.classList.toggle("hidden")})});let t={numRounds:10,plantingTime:120,offeringTime:60,tradingTime:80,initialMoney:1e5,plotWidth:6,plotHeight:6,availableProducts:{},initialBlenderCost:2e4,blenderCostRate:15,productWeight:1,normalizeProductUtility:!1,productUtilityDecay:"linear",moneyWeight:0,moneyUtilityFunction:"linear"};document.querySelectorAll("#newGameForm > input").forEach(e=>{e.addEventListener("input",l=>{e.type!="checkbox"&&(t[e.id]=parseFloat(e.value))})}),document.getElementById("productUtilityDecay").addEventListener("input",e=>{t.productUtilityDecay=e.target.value}),document.getElementById("moneyUtilityFunction").addEventListener("input",e=>{t.moneyUtilityFunction=e.target.value}),document.getElementById("normalizeProductUtility").addEventListener("input",e=>{t.normalizeProductUtility=e.target.checked}),document.getElementById("basePrice").addEventListener("input",e=>{t.availableProducts[a.value].basePrice=parseInt(e.target.value)}),document.getElementById("max").addEventListener("input",e=>{parseInt(e.target.value)>25e3&&(e.target.value=25e3),t.availableProducts[a.value].maxScored=parseInt(e.target.value)}),document.getElementById("minSeasons").addEventListener("input",e=>{t.availableProducts[a.value].minSeasons=parseInt(e.target.value)}),document.getElementById("springHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=1:t.availableProducts[a.value].seasonsMap&=-2}),document.getElementById("summerHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=2:t.availableProducts[a.value].seasonsMap&=-3}),document.getElementById("fallHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=4:t.availableProducts[a.value].seasonsMap&=-5}),document.getElementById("winterHarvestable").addEventListener("input",e=>{e.target.checked?t.availableProducts[a.value].seasonsMap|=8:t.availableProducts[a.value].seasonsMap&=-9});let s=(await y(f(x,"recipes"))).docs.map(e=>e.data()),a=document.getElementById("productType");a.value="";let i=document.getElementById("productProperties");i.classList.add("!hidden"),a.addEventListener("input",e=>{if(a.value===""){i.classList.add("!hidden");return}i.classList.remove("!hidden");let l=[0,1,2,6,7,8,9,10];t.availableProducts[a.value].isCrop?(l.forEach(n=>{i.children[n].classList.remove("!hidden")}),i.children[1].value=t.availableProducts[a.value].basePrice,i.children[7].value=t.availableProducts[a.value].minSeasons,i.children[10].children[0].checked=t.availableProducts[a.value].seasonsMap&1,i.children[10].children[1].checked=t.availableProducts[a.value].seasonsMap&2,i.children[10].children[2].checked=t.availableProducts[a.value].seasonsMap&4,i.children[10].children[3].checked=t.availableProducts[a.value].seasonsMap&8):l.forEach(n=>{i.children[n].classList.add("!hidden")}),i.children[4].value=t.availableProducts[a.value].maxScored});let p=document.getElementById("allCrops"),d=document.getElementById("cropList"),P={},m={};await y(f(x,"productData")).then(e=>{e.docs.forEach(l=>{let n=l.data(),r=document.createElement("option");if(r.value=l.id,r.innerText=l.id,r.classList.add("!hidden"),a.appendChild(r),m[l.id]=r,!n.isCrop)return;P[l.id]=n;let c=document.createElement("div");c.innerText=l.id,c.dataset.crop=l.id,p.appendChild(c);let b=c.cloneNode(!0);b.classList.add("!hidden"),d.appendChild(b),c.addEventListener("click",L=>{c.classList.toggle("!hidden"),b.classList.toggle("!hidden"),r.classList.toggle("!hidden"),t.availableProducts[l.id]={isCrop:!0,basePrice:n.defaultPrice,maxScored:n.defaultMaxScored,minSeasons:n.defaultMinSeasons,seasonsMap:n.defaultSeasonsMap,efficiencyMin:n.defaultEfficiencyMin,efficiencyMax:n.defaultEfficiencyMax},t=w(t,s,h,m)}),b.addEventListener("click",L=>{c.classList.toggle("!hidden"),b.classList.toggle("!hidden"),r.classList.toggle("!hidden"),i.classList.add("!hidden");let g=!1;Array.from(a.children).forEach(o=>{g||o.classList.contains("!hidden")||(a.value=o.value,g=!0)}),g||(a.value=""),delete t.availableProducts[l.id],Object.keys(t.availableProducts).forEach(o=>{t.availableProducts[o].isCrop||m[o].classList.add("!hidden")}),Object.keys(t.availableProducts).forEach(o=>{t.availableProducts[o].isCrop||delete t.availableProducts[o]}),t=w(t,s,h,m)})})}),a.value="";let h={};(await y(f(x,"productData"))).docs.forEach(e=>{h[e.id]=e.data()}),document.getElementById("submitNewGame").addEventListener("click",async e=>{window.clearInfoDialog(),e.preventDefault(),fetch("https://api.crop-trade-sim.physictype.dev/createGame",{method:"POST",credentials:"include",body:JSON.stringify(t),headers:{"Content-type":"application/json; charset=UTF-8"}}).then(async l=>{l.ok?window.location.pathname="/host/"+await l.text():window.sendInfoDialog("error","Could not create game.",!1)})})}export{U as renderElement};
