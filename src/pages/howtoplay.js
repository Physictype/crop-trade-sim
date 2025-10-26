import htm from "htm";
import { h, render } from "preact";
const html = htm.bind(h);
import _ from "lodash";

function uto0(x) {
	if (x == null) {
		return 0;
	}
	return x;
}

function nestedIndex(obj, path) {
	let curr = obj;
	path.split(".").forEach((segment) => {
		curr = curr[segment];
	});
	return curr;
}
function assignNestedIndex(obj, path, val) {
	if (path.split(".").length == 1) {
		obj[path] = val;
		return obj;
	}
	let split = path.split(/\.(.*)/s);
	let head = split[0];
	let tail = split[1];
	obj[head] = assignNestedIndex(obj[head], tail, val);
	return obj;
}

function expandKeys(obj, path) {
	if (path.split(".").length == 1) {
		if (path == "*") {
			return Object.keys(obj);
		} else {
			return path;
		}
	}
	let split = path.split(/\.(.*)/s);
	let head = split[0];
	let tail = split[1];
	let res = [];
	if (head == "*") {
		Object.keys(obj).forEach((key) => {
			expandKeys(obj[key], tail).forEach((pathTail) => {
				res.push(key + "." + pathTail);
			});
		});
	} else {
		expandKeys(obj[head], tail).forEach((pathTail) => {
			res.push(head + "." + pathTail);
		});
	}
	return res;
}

function evaluateUpgrade(data, upgrade, target) {
	if (typeof upgrade == "undefined") {
		return NaN;
	}
	if (typeof upgrade == "number") {
		return upgrade;
	}
	if (upgrade == "this") {
		return nestedIndex(data, target);
	}
	if (typeof upgrade == "string") {
		return nestedIndex(data, upgrade);
	}
	let leftEval = evaluateUpgrade(data, upgrade.left, target);
	let rightEval = evaluateUpgrade(data, upgrade.right, target);
	switch (upgrade.operation) {
		case "+":
			return leftEval + rightEval;
		case "-":
			return leftEval - rightEval;
		case "*":
			return leftEval * rightEval;
		case "/":
			return leftEval / rightEval;
		case "&":
			return leftEval & rightEval;
		case "|":
			return leftEval | rightEval;
		default:
			return NaN;
	}
}
function applyUpgradeBundles(_player, _data) {
	let data = _.cloneDeep(_data);
	data.player = _.cloneDeep(_player);
	_player.upgradeBundles.forEach((upgradeBundle) => {
		upgradeBundle.upgrades.forEach((upgrade) => {
			let _data = _.cloneDeep(data);
			expandKeys(_data, upgrade.target).forEach((key) => {
				assignNestedIndex(
					data,
					key,
					evaluateUpgrade(_data, upgrade, key),
				);
			});
		});
	});
	return data.player;
}
function applyNewUpgradeBundles(_player, _data, _upgradeBundles) {
	let data = _.cloneDeep(_data);
	data.player = _.cloneDeep(_player);
	_upgradeBundles.forEach((upgradeBundle) => {
		upgradeBundle.upgrades.forEach((upgrade) => {
			let _data = _.cloneDeep(data);
			expandKeys(_data, upgrade.target).forEach((key) => {
				assignNestedIndex(
					data,
					key,
					evaluateUpgrade(_data, upgrade, key),
				);
			});
			data.player.upgradeBundles.push(upgradeBundle);
		});
	});
	return data.player;
}

function capitalizeFirstLetter(str) {
	return str[0].toUpperCase() + str.slice(1);
}

function calcSeasons(season, minSeasons, seasonsMap) {
	for (let i = minSeasons; i < minSeasons+4; i++) {
		if ((seasonsMap & (1 << ((season+i+3) % 4))) > 0) {
			return i;
		}
	}
	return Infinity;
}
async function renderTradeStand(
	container,
	playerId,
	gameId,
	availableProducts,
) {
	let playerData = {
		"seeds": {},
		"upgradeBundles": [],
		"plotHeight": 6,
		"plotWidth": 6,
		"nickname": "Player2",
		"offers": {"lettuce": {"num":50,"pricePer":2500}},
		"cropEfficiencies": {
			"wheat": 5,
			"lettuce": 13,
		},
		"plot": {},
		"products": {},
		"utility": 0,
		"money": 100000
	};
	var gameData = {
		"productUtilityDecay": "linear",
		"productWeight": 1,
		"plantingTime": 120,
		"normalizeProductUtility": false,
		"offeringTime": 60,
		"initialUtility": 0,
		"moneyWeight": 0,
		"plotHeight": 6,
		"roundSection": "Planting",
		"pauseTimestamp": 0,
		"host": "EOdlBKGjzyRWmvMGzl8nivFcN443",
		"season": 0,
		"endTimestamp": 120000,
		"availableProducts": {
			"wheat": {
				"maxScored": 1500,
				"seasonsMap": 12,
				"basePrice": 750,
				"minSeasons": 2,
				"efficiencyMax": 20,
				"efficiencyMin": 3,
				"isCrop": true
			},
			"lettuce": {
				"maxScored": 1000,
				"seasonsMap": 9,
				"basePrice": 750,
				"minSeasons": 2,
				"efficiencyMax": 13,
				"efficiencyMin": 1,
				"isCrop": true
			},
			"bread": {
				"maxScored": 300,
				"isCrop": false
			}
		},
		"specialUpgradesEnabled": false,
		"moneyUtilityFunction": "linear",
		"plotWidth": 6,
		"currentRound": 1,
		"initialBlenderCost": 20000,
		"blenderCostRate": 15,
		"useUpgrades": [],
		"processId": -1,
		"initialMoney": 100000,
		"paused": true,
		"zeroBlendTime": false,
		"numRounds": 10,
		"tradingTime": 80
	};
	let nickname = playerData.nickname || playerId;
	let offers = playerData.offers || {};
	const htmlElement = html`<div class="flex flex-col items-center">
		<p>User <span class="font-bold">${nickname}</span></p>
		<table class="m-2 w-full items-center border-2 p-2 text-center">
			<tr>
				<td>Product</td>
				<td>Amount</td>
				<td>Price Per</td>
				<td>Their Efficiency</td>
			</tr>
		</table>
		<button class="w-full text-center">Trade!</button>
	</div>`;
	let temp = document.createElement("div");
	render(htmlElement, temp);
	container.appendChild(temp.children[0]);
	let tradingStand = container.children[container.children.length - 1];
	let table = container.children[container.children.length - 1].children[1];
	Object.keys(availableProducts).forEach((product) => {
		let rowContents = html`<td>${product}</td>
			<td></td>
			<td></td>
			<td></td>`;
		let row = document.createElement("tr");
		render(rowContents, row);
		table.appendChild(row);
	});
	table.children[table.children.length - 1].classList.add(
		"border-b-4",
		"border-double",
	);
	temp = document.createElement("div");
	let tradeHeading = html`<tr>
		<td>Product</td>
		<td>Number</td>
		<td>Total Cost</td>
	</tr>`;
	let tradeFields = html`<tr>
		<td><select class="text-center"></select></td>
		<td><input type="number" min="0" placeholder="0" class="w-20 text-center"></input></td>
		<td>0</td>
	</tr>`;
	render(tradeHeading, temp);
	table.appendChild(temp.children[0]);
	temp = document.createElement("div");
	render(tradeFields, temp);
	table.appendChild(temp.children[0]);
	let tradeRow = table.children[table.children.length - 1];
	tradeRow.children[0].children[0].addEventListener("change", (e) => {
		tradeRow.children[1].children[0].value = "";
		tradeRow.children[2].innerText = 0;
	});
	tradeRow.children[1].children[0].addEventListener("input", (e) => {
		let amount = parseInt(tradeRow.children[1].children[0].value);
		if (isNaN(amount) || amount < 0) {
			amount = 0;
		}
		let product = tradeRow.children[0].children[0].value;
		if (amount > uto0(offers[product]?.num)) {
			amount = uto0(offers[product]?.num);
			tradeRow.children[1].children[0].value = amount;
			tradeRow.children[2].innerText =
				amount * (offers[product]?.pricePer || 0);
		}
		let pricePer = offers[product]?.pricePer || 0;
		let totalCost = Math.round(pricePer * amount);
		if (totalCost > playerData.money) {
			amount = Math.floor(playerData.money / pricePer);
			tradeRow.children[1].children[0].value = amount;
			totalCost = Math.round(pricePer * amount);
		}
		tradeRow.children[2].innerText = totalCost;
	});
	Object.keys(availableProducts).forEach((product) => {
		let option = document.createElement("option");
		option.innerHTML = product;
		option.value = product;
		table.children[
			table.children.length - 1
		].children[0].children[0].appendChild(option);
	});
	offers = playerData.offers;
	let rows = table.children;
	for (let i = 1; i < rows.length - 2; i++) {
		let productName = rows[i].children[0].innerText.toLowerCase();
		rows[i].children[1].innerText =
			parseInt(uto0(offers[productName]?.num)) || 0;
		rows[i].children[2].innerText =
			parseInt(uto0(offers[productName]?.pricePer)) || 0;
		rows[i].children[3].innerText = parseInt(
			uto0(playerData.cropEfficiencies[productName]),
		);
		if (!gameData.availableProducts[productName].isCrop) {
			rows[i].children[3].classList.add(
				"bg-amber-200",
				"text-amber-200",
			);
		}
	}
	tradingStand.children[tradingStand.children.length - 1].addEventListener(
		"click",
		(e) => {
			let product = tradeRow.children[0].children[0].value;
			let amount = parseInt(tradeRow.children[1].children[0].value);
			if (isNaN(amount) || amount <= 0) {
				return;
			}
			let totalCost = Math.round(
				(offers[product]?.pricePer || 0) * amount,
			);
			if (totalCost > playerData.money) {
				return;
			}
			offers[product].num = (offers[product]?.num || 0) - amount;
			tradeRow.children[1].children[0].value = "";
			tradeRow.children[2].innerText = 0;
			table.children[2].children[1].innerText = offers[product]?.num;
			playerData.money
		},
	);
}

export async function renderElement(container, args) {
	const htmlElement = html`<div class="pointer-none select-none">
		<div class="flex w-full">
			<div class="flex-1/2">
				<div id="leftParams" class="w-45"><div>No Game ID</div>
				<div>Money: <span id="money"></span></div>
				<div>Season: <span id="season">Spring</span></div>
				<div>Stage: <span id="stage">Planting</span></div></div>
			</div>
			<div><div class="flex-1/2 text-right text-6xl w-45" id="timer">0:00</div></div>
		</div>
		<br />
		<div class="flex gap-1">
			<div
				class="grid border-1 bg-amber-100 [&>*]:h-full [&>*]:w-full [&>*]:border-1 [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain"
				id="plot"
			></div>
			<div class="flex flex-col gap-1">
				<div class="border-4 p-2">
					<h3 class="box-heading w-75 text-center">Seeds</h3>
					<div>
						<div
							class="grid-rows-auto grid w-75 grid-cols-5 gap-2 [&>*]:relative [&>*]:h-[53.33px] [&>*]:w-full [&>*]:border-1 [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain pb-2 mt-2"
							id="seeds"
						></div>
						<button
							class="overlay-button w-full text-center bg-amber-100 border-2 rounded-md"
							data-pointer="marketOverlay"
							id="marketplaceButton"
						>
							Open crop marketplace
						</button>
					</div>
				</div>
				<div class="border-4 p-2">
					<h3 class="box-heading w-75 text-center">Products</h3>
					<div
						class="grid-rows-auto grid w-75 grid-cols-5 gap-2 [&>*]:relative [&>*]:h-[53.33px] [&>*]:w-full [&>*]:border-1 [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain mt-2"
						id="products"
					></div>
				</div>
			</div>
			<div class="flex w-75 flex-col items-center gap-1">
				<div class="w-full border-4 p-2">
					<h3 class="box-heading w-full text-center">Offers</h3>
                    <table class="m-2 w-full items-center p-2 text-center mt-2" id="offers">
                        <tr>
                            <td>Product</td>
                            <td>Amount</td>
                            <td>Price Per</td>
                        </tr>
                    </table>
				</div>
				<div class="w-full border-4 p-2">
					<h3 class="box-heading w-full text-center">Trading</h3>
					<div id="tradingSection">
						<button
							class="overlay-button w-full text-center bg-amber-100 border-2 rounded-md mt-2"
							data-pointer="tradeOverlay"
							id="tradingStandsButton"
						>
							Open trading stands
						</button>
					</div>
				</div>
				<div class="w-full border-4 p-2">
					<h3 class="box-heading w-full text-center">Blenders</h3>
					<!-- <select id="blenderSelect"></select>
					<p
						>Time until all finished:
						<span id="blenderFinishTime"></span
					></p> -->
					<div
						>
                        <p class="mt-2">Blender <select id="blenderTimeSelect" class="blenderSelect"></select> will be finished in <span id="blenderTimer"></span>.</p>
                        <button
							class="overlay-button w-full text-center bg-amber-100 border-2 rounded-md"
							data-pointer="recipebookOverlay"
							id="openRecipebook"
						>
							Open recipebook
						</button>
                        <hr class="mt-2 mb-2 h-[2px] border-0 bg-black"/>
                        <p>Next blender cost: <span id="blenderCost"></span>. <button id="buyBlender" class="w-full text-center bg-amber-100 border-2 rounded-md">Buy blender</button></p>
					</div>
				</div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="tradeOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white pt-5 pl-6 pr-6 pb-6 opacity-100 shadow-lg flex flex-col"
			>
				<h3 class="text-center mb-3">Trading stands</h3>
				<div
					class="grid w-full grid-cols-2 gap-15 pl-6 pr-6 overflow-y-scroll"
					id="tradingStands"
				></div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="marketOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white pt-5 pl-6 pr-6 pb-6 opacity-100 shadow-lg flex flex-col"
			>
				<h3 class="text-center mb-3">Marketplace</h3>
				<div
					class="flex w-full flex-col overflow-y-scroll"
					id="marketplace"
				></div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="recipebookOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white pt-5 pl-6 pr-6 pb-6 opacity-100 shadow-lg flex flex-col"
			>
				<h3 class="text-center mb-3">Recipebook</h3>
                <p class="indent-[3px]">Click a recipe to select it.</p>
                <input type="text" id="recipebookSearch" class="w-full" placeholder="Search for recipes..."/>
                <div class="flex text-center flex-col p-3 rounded-2xl overflow-y-scroll" id="recipebook">
                </div>
                <div class="flex gap-6 h-min pt-2 mt-auto justify-self-end justify-start [&>*]:content-center">
                    <div>
                        <label>Blender to send to: </label>
                        <select id="sendBlenderId" class="blenderSelect"></select>
                    </div>
                    <div>
                        <label>Recipe multiplier: </label>
                        <input type="number" min="1" id="recipeMultiplier"></input>
                    </div>
                    <div class="justify-self-end ml-auto">
                        <p>
                            Time until finish: <span id="blenderFinishTimer">0:00</span>
                        </p>
                    </div>
                    <button class="border-2 p-1" id="blendButton">Blend!</button>
                </div>
			</div>
		</div>
        <div
			class="tooltip-transparent pointer-events-none absolute m-1 !hidden h-min w-fit bg-amber-300 p-2 z-50 rounded-2xl shadow-2xl"
			id="tooltip"
		></div>
		<div id="howToGuide" class="flex flex-col absolute m-1 bg-amber-300 p-2 z-50 rounded-2xl shadow-2xl w-70 h-fit" style="left:300px;top:10px">
			<p></p>
			<p class="mt-auto"><button class="pr-2" id="howToBackwards">≪</button><span></span><button class="pl-2" id="howToForwards">≫</button></p>
		</div>
	</div>`;
	window.addEventListener("contextmenu", function (e) {
		e.preventDefault();
	});
	render(htmlElement, container);
	document.querySelectorAll(".box-heading").forEach((element) => {
		element.addEventListener("click", function () {
			element.parentElement.children[1].classList.toggle("!hidden");
		});
	});
	let plot = document.getElementById("plot");
	let money = document.getElementById("money");
	var gameDocData = {
		"productUtilityDecay": "linear",
		"productWeight": 1,
		"plantingTime": 120,
		"normalizeProductUtility": false,
		"offeringTime": 60,
		"initialUtility": 0,
		"moneyWeight": 0,
		"plotHeight": 6,
		"roundSection": "Planting",
		"pauseTimestamp": 0,
		"host": "EOdlBKGjzyRWmvMGzl8nivFcN443",
		"season": 0,
		"endTimestamp": 120000,
		"availableProducts": {
			"wheat": {
				"maxScored": 1500,
				"seasonsMap": 12,
				"basePrice": 750,
				"minSeasons": 2,
				"efficiencyMax": 20,
				"efficiencyMin": 3,
				"isCrop": true
			},
			"lettuce": {
				"maxScored": 1000,
				"seasonsMap": 9,
				"basePrice": 2000,
				"minSeasons": 2,
				"efficiencyMax": 13,
				"efficiencyMin": 1,
				"isCrop": true
			},
			"bread": {
				"maxScored": 300,
				"isCrop": false
			}
		},
		"specialUpgradesEnabled": false,
		"moneyUtilityFunction": "linear",
		"plotWidth": 6,
		"currentRound": 1,
		"initialBlenderCost": 20000,
		"blenderCostRate": 15,
		"useUpgrades": [],
		"processId": -1,
		"initialMoney": 100000,
		"paused": true,
		"zeroBlendTime": false,
		"numRounds": 10,
		"tradingTime": 80
	};
	document.getElementById("season").innerText = [
		"Spring",
		"Summer",
		"Fall",
		"Winter",
	][gameDocData.season];
	document.getElementById("stage").innerText = gameDocData.roundSection;

	let recipebook = document.getElementById("recipebook");
	let filterInput = document.getElementById("recipebookSearch");
	let blenderIdInput = document.getElementById("sendBlenderId");
	let multiplierInput = document.getElementById("recipeMultiplier");
	let blendButton = document.getElementById("blendButton");
	let currentSelectedRecipe = -1;
	let recipeIds = [];
	let recipes = [];
	{
			let data = {
				"results": [
					{
						"name": "bread",
						"count": 2
					}
				],
				"time": 20,
				"ingredients": [
					{
						"count": 10,
						"name": "wheat"
					}
				],
				"cost": 2250
			}
			let recipeElement = html`<div
				class="flex w-full items-center justify-end rounded-2xl p-5 text-center odd:bg-amber-100 hover:bg-amber-200"
			>
				<div
					class="flex justify-items-center gap-2 [&>*]:relative [&>*]:m-auto [&>*]:h-[53.33px] [&>*]:w-[53.33px] [&>*]:justify-self-center [&>*]:bg-contain"
				></div>
				<div class="ml-auto justify-self-end text-right">
					<p>Time required: ${data.time}</p>
					<p>Cost: ${data.cost}</p>
				</div>
			</div>`;
			let tempContainer = document.createElement("div");
			render(recipeElement, tempContainer);
			recipebook.appendChild(tempContainer.children[0]);
			let el = recipebook.children[recipebook.children.length - 1];
			let plusElement = html`<div
				class="flex items-center justify-center text-3xl"
			>
				+
			</div>`;
			let arrowElement = html`<div
				class="flex items-center justify-center text-2xl"
			>
				→
			</div>`;
			data.ingredients.forEach(function (ingredient) {
				if (el.children[0].children.length > 0) {
					let div = document.createElement("div");
					render(plusElement, div);
					el.children[0].appendChild(div.children[0]);
				}
				let ingredientElement = html`<div
					class="border-2"
					style="background-image: url('/products/${ingredient.name}.png');background-position-y: 50%;background-repeat:no-repeat;"
				>
					<p class="absolute right-1 bottom-0 text-sm">
						${ingredient.count}
					</p>
				</div>`;
				let div = document.createElement("div");
				render(ingredientElement, div);
				div.children[0].addEventListener("mouseenter", function () {
					if (tooltip.numHover == 0) {
						tooltip.element.classList.remove("!hidden");
					}
					tooltip.numHover++;
					render(
						html`${ingredient.count} x ${ingredient.name}`,
						tooltip.element,
					);
				});
				div.children[0].addEventListener("mouseleave", function () {
					if (tooltip.numHover == 1) {
						tooltip.element.classList.add("!hidden");
					}
					tooltip.numHover--;
				});
				el.children[0].appendChild(div.children[0]);
			});
			let div = document.createElement("div");
			render(arrowElement, div);
			el.children[0].appendChild(div.children[0]);
			let resultsAdded = false;
			data.results.forEach(function (result) {
				if (resultsAdded) {
					let div = document.createElement("div");
					render(plusElement, div);
					el.children[0].appendChild(div.children[0]);
				}
				resultsAdded = true;
				let resultElement = html`<div
					class="border-2"
					style="background-image: url('/products/${result.name}.png');background-position-y: 50%;background-repeat:no-repeat;"
				>
					<p class="absolute right-1 bottom-0 text-sm">
						${result.count}
					</p>
				</div>`;
				let div = document.createElement("div");
				render(resultElement, div);
				div.children[0].addEventListener("mouseenter", function () {
					if (tooltip.numHover == 0) {
						tooltip.element.classList.remove("!hidden");
					}
					tooltip.numHover++;
					render(
						html`${result.count} x ${result.name}`,
						tooltip.element,
					);
				});
				div.children[0].addEventListener("mouseleave", function () {
					if (tooltip.numHover == 1) {
						tooltip.element.classList.add("!hidden");
					}
					tooltip.numHover--;
				});
				el.children[0].appendChild(div.children[0]);
			});
			let i = recipebook.children.length - 1;
			el.addEventListener("click", function () {
				recipebook.children[i].classList.add("!bg-amber-200");
				if (currentSelectedRecipe != -1) {
					recipebook.children[currentSelectedRecipe].classList.remove(
						"!bg-amber-200",
					);
				}
				if (currentSelectedRecipe == i) {
					currentSelectedRecipe = -1;
				} else {
					currentSelectedRecipe = i;
				}
			});
		recipeIds = ["lZ6BqJ1qyMPgxRVfCdzW"];
		recipes = [{
				"results": [
					{
						"name": "bread",
						"count": 2
					}
				],
				"time": 20,
				"ingredients": [
					{
						"count": 11,
						"name": "wheat"
					}
				],
				"cost": 2250
			}];

		filterInput.addEventListener("input", function () {
			let filterValues = filterInput.value.split(",");
			for (let i = 0; i < snapshot.docs.length; i++) {
				let show = true;
				filterValues.forEach(function (value) {
					if (!show) {
						return;
					}
					let found = false;
					recipes[i].ingredients.forEach((ingredient) => {
						if (found) {
							return;
						}
						if (ingredient.name.includes(value.toLowerCase())) {
							found = true;
						}
					});
					if (found == true) {
						return;
					}
					recipes[i].results.forEach((result) => {
						if (found) {
							return;
						}
						if (result.name.includes(value.toLowerCase())) {
							found = true;
						}
					});
					if (found == false) {
						show = false;
					}
				});
				if (show) {
					recipebook.children[i].classList.remove("!hidden");
				} else {
					recipebook.children[i].classList.add("!hidden");
				}
			}
		});
		multiplierInput.addEventListener("input", function () {
			if (currentSelectedRecipe == -1) {
				multiplierInput.value = "";
			}
			if (multiplierInput.value == "") {
				return;
			}
			let multiplier = parseInt(multiplierInput.value);
			let recipeData = recipes[currentSelectedRecipe];
			if (recipeData.time * multiplier > 1800) {
				multiplier = Math.floor(1800 / recipeData.time);
			}
			if (playerData.money < recipeData.cost * multiplier) {
				multiplier = Math.floor(playerData.money / recipeData.cost);
			}
			recipeData.ingredients.forEach((ingredient) => {
				if (
					uto0(playerData.products[ingredient.name]) <
					ingredient.count * multiplier
				) {
					multiplier = Math.floor(
						uto0(playerData.products[ingredient.name]) /
							ingredient.count,
					);
				}
			});
			multiplierInput.value = multiplier;
		});
		blendButton.addEventListener("click", function () {
			if (currentSelectedRecipe == -1) {
				return;
			}
			if (multiplierInput.value == "" || blenderIdInput.value == "") {
				return;
			}
			multiplierInput.value = "";
		});
	};

	var availableProducts = gameDocData.availableProducts;
	var timer = document.getElementById("timer");
	setInterval(function () {
		let seconds = Math.ceil((gameDocData.endTimestamp - Date.now()) / 1000);
		if (gameDocData.paused) {
			seconds = Math.ceil((gameDocData.endTimestamp-gameDocData.pauseTimestamp)/1000);
		}
		if (isNaN(seconds)) {
			seconds = 0;
		}
		if (seconds < 0) {
			seconds = 0;
		}
		if (seconds <= 10) {
			timer.style.color = "red";
		} else {
			timer.style.color = "black";
		}
		timer.innerText =
			Math.floor(seconds / 60) +
			":" +
			(seconds % 60).toString().padStart(2, "0");
	});
	var upgradeTimer = document.getElementById("specialUpgradeTimer");
	setInterval(function () {
		if (gameDocData.specialUpgradeBundle == null) {
			return;
		}
		let seconds = Math.ceil(
			(gameDocData.specialUpgradeBundle.endTimestamp - Date.now()) / 1000,
		);
		if (isNaN(seconds)) {
			seconds = 0;
		}
		if (seconds < 0) {
			seconds = 0;
		}
		if (seconds <= 10) {
			upgradeTimer.style.color = "red";
		} else {
			upgradeTimer.style.color = "black";
		}
		upgradeTimer.innerText =
			Math.floor(seconds / 60) +
			":" +
			(seconds % 60).toString().padStart(2, "0");
	});
	var playerData = {
		"seeds": {},
		"upgradeBundles": [],
		"plotHeight": 6,
		"plotWidth": 6,
		"nickname": "a",
		"offers": {},
		"cropEfficiencies": {
			"wheat": 10,
			"lettuce": 2,
		},
		"plot": {},
		"products": {},
		"utility": 0,
		"money": 100000
	};
	playerData = applyUpgradeBundles(playerData, gameDocData);

	plot.style.gridTemplateColumns = `repeat(${playerData.plotWidth}, minmax(0, 1fr)`;
	plot.style.gridTemplateRows = `repeat(${playerData.plotHeight}, minmax(0, 1fr)`;
	let maxDim = Math.max(playerData.plotWidth, playerData.plotHeight);
	plot.style.width = (600 / maxDim) * playerData.plotWidth + "px";
	plot.style.height = (600 / maxDim) * playerData.plotHeight + "px";

	let tooltip = { element: document.getElementById("tooltip"), numHover: 0 };
	(function () {
		let lastMouseMoved = [];
		let moved = false;
		document.addEventListener("mousemove", function (e) {
			tooltip.element.style.left = e.clientX + "px";
			tooltip.element.style.top = e.clientY + "px";
			moved = true;
		});
		setInterval(function () {
			lastMouseMoved.push(moved);
			if (lastMouseMoved.length > 125) {
				lastMouseMoved = lastMouseMoved.slice(
					lastMouseMoved.length - 125,
					lastMouseMoved.length,
				);
			}
			moved = false;
			for (let i = 0; i < lastMouseMoved.length; i++) {
				if (lastMouseMoved[i]) {
					tooltip.element.classList.add("tooltip-transparent");
					tooltip.element.classList.remove("tooltip-opaque");
					return;
				}
			}
			tooltip.element.classList.add("tooltip-opaque");
			tooltip.element.classList.remove("tooltip-transparent");
		});
	})();

	var seedButtons = {};
	var productDisplays = {};
	let selectedSeed = "";
	function productUtilityDelta(num, max, type) {
		if (type == "linear") {
			return max - num + 1;
		} else if (type == "hyperbolic") {
			return max / num;
		} else {
			return 1;
		}
	}

	function productUtilityFunction(num, max, type) {
		let res = 0;
		for (let i = 1; i <= Math.min(num, max); i++) {
			res += productUtilityDelta(i, max, type);
		}
		return res;
	}
	Object.keys(availableProducts).forEach((product) => {
		let productContainer = document.createElement("div");
		productContainer.style.backgroundImage = `url('/products/${product}.png')`;
		productContainer.style.backgroundPositionY = "50%";
		let productContent = html`<p class="absolute top-0 right-1 text-sm">
				≤${uto0(gameDocData.availableProducts[product].maxScored)}
			</p>
			<p class="absolute right-1 bottom-0 text-sm">
				${uto0(playerData.products[product])}
			</p>`;
		document.getElementById("products").appendChild(productContainer);
		productDisplays[product] = productContainer;
		render(productContent, productContainer);

		productContainer.addEventListener("mouseenter", function () {
			tooltip.numHover++;
			if (tooltip.numHover == 1) {
				tooltip.element.classList.remove("!hidden");
			}
			let harvestSeasons = [];
			for (let i = 0; i < 4; i++) {
				if (
					(gameDocData.availableProducts[product].seasonsMap &
						(1 << i)) >
					0
				) {
					harvestSeasons.push(
						["Spring", "Summer", "Fall", "Winter"][i],
					);
				}
			}
			let productUtility = productUtilityFunction(
				uto0(playerData.products[product]),
				gameDocData.availableProducts[product].maxScored,
				gameDocData.productUtilityDecay,
			);
			productUtility *= gameDocData.productWeight;
			if (gameDocData.normalizeProductUtility) {
				productUtility /= productUtilityFunction(
					gameDocData.availableProducts[product].maxScored,
					gameDocData.availableProducts[product].maxScored,
					gameDocData.productUtilityDecay,
				);
				productUtility *= 100;
			}
			let productInfo;
			if (gameDocData.availableProducts[product].isCrop) {
				productInfo = html`<p>Crops of <span>${product}</span>.</p>
					<p>
						Harvests in${" "}
						<span>${harvestSeasons.join(", ")}.</span>
					</p>
					<p>
						Takes a minimum of
						<span
							>${" " +
							gameDocData.availableProducts[product].minSeasons +
							" "}</span
						>
						seasons to grow.
					</p>
					<p>
						A maximum of
						<span
							>${" " +
							gameDocData.availableProducts[product].maxScored +
							" "}</span
						>
						crops give utility.
					</p>
					<p>
						You harvest
						<span
							>${" " +
							playerData.cropEfficiencies[product] +
							" "}</span
						>
						crops per one seed.
					</p>
					<p>
						Your current utility from this crop is
						<span>${" " + productUtility.toFixed(3)}</span>.
					</p>`;
			} else {
				productInfo = html`<p>Products of <span>${product}</span>.</p>
					<p>
						A maximum of
						<span
							>${" " +
							gameDocData.availableProducts[product].maxScored +
							" "}</span
						>
						products give utility.
					</p>
					<p>
						Your current utility from this product is
						<span>${" " + productUtility.toFixed(3)}</span>.
					</p>`;
			}

			render(productInfo, tooltip.element);
		});
		productContainer.addEventListener("mouseleave", function () {
			tooltip.numHover--;
			if (tooltip.numHover == 0) {
				tooltip.element.classList.add("!hidden");
			}
		});

		if (gameDocData.availableProducts[product].isCrop) {
			let seedContainer = document.createElement("div");
			seedContainer.style.backgroundImage = `url('/products/${product}.png')`;
			seedContainer.style.backgroundPositionY = "50%";
			let seedContent = html`<p class="absolute top-0 right-1 text-sm">
					+1
				</p>
				<p class="absolute right-1 bottom-0 text-sm">
					${uto0(playerData.seeds[product])}
				</p>`;
			document.getElementById("seeds").appendChild(seedContainer);
			render(seedContent, seedContainer);
			seedContainer.addEventListener("click", (e) => {
				if (
					gameDocData.roundSection != "Planting" ||
					gameDocData.currentRound == 0 ||
					gameDocData.currentRound > gameDocData.numRounds
				) {
					return;
				}
				if (uto0(playerData.seeds[product]) == 0) {
					return;
				}
				if (selectedSeed != "") {
					seedButtons[selectedSeed].style.borderWidth = "1px";
				}
				if (selectedSeed == product) {
					selectedSeed = "";
				} else {
					selectedSeed = product;
					seedButtons[selectedSeed].style.borderWidth = "3px";
				}
			});
			seedButtons[product] = seedContainer;
			seedContainer.addEventListener("mouseenter", function () {
				tooltip.numHover++;
				if (tooltip.numHover == 1) {
					tooltip.element.classList.remove("!hidden");
				}
				let harvestSeasons = [];
				for (let i = 0; i < 4; i++) {
					if (
						(gameDocData.availableProducts[product].seasonsMap &
							(1 << i)) >
						0
					) {
						harvestSeasons.push(
							["Spring", "Summer", "Fall", "Winter"][i],
						);
					}
				}
				let productUtility = productUtilityFunction(
					uto0(playerData.products[product]),
					gameDocData.availableProducts[product].maxScored,
					gameDocData.productUtilityDecay,
				);
				productUtility *= gameDocData.productWeight;
				if (gameDocData.normalizeProductUtility) {
					productUtility /= productUtilityFunction(
						gameDocData.availableProducts[product].maxScored,
						gameDocData.availableProducts[product].maxScored,
						gameDocData.productUtilityDecay,
					);
					productUtility *= 100;
				}
				let productInfo = html`<p>Seeds of <span>${product}</span>.</p>
					<p>
						Harvests in${" "}
						<span>${harvestSeasons.join(", ")}</span>.
					</p>
					<p>
						Takes a minimum of
						<span
							>${" " +
							gameDocData.availableProducts[product].minSeasons +
							" "}</span
						>
						seasons to grow.
					</p>
					<p>
						A maximum of
						<span
							>${" " +
							gameDocData.availableProducts[product].maxScored +
							" "}</span
						>
						products give utility.
					</p>
					<p>
						You harvest
						<span
							>${" " +
							playerData.cropEfficiencies[product] +
							" "}</span
						>
						crops per one seed.
					</p>
					<p>
						Your current utility from this product is
						<span>${" " + productUtility.toFixed(3)}</span>.
					</p>`;
				render(productInfo, tooltip.element);
			});
			seedContainer.addEventListener("mouseleave", function () {
				tooltip.numHover--;
				if (tooltip.numHover == 0) {
					tooltip.element.classList.add("!hidden");
				}
			});
		}

		const offeringEl = html`<td>${product}</td>
			<td>
				<input type="number" placeholder="0" class="w-20 text-center" />
			</td>
			<td>
				<input type="number" placeholder="0" class="w-20 text-center" />
			</td>
			<td />`;
		const offeringContainer = document.createElement("tr");
		render(offeringEl, offeringContainer);
		offeringContainer.children[1].children[0].value =
			playerData.offers[product]?.num || "";
		offeringContainer.children[2].children[0].value =
			playerData.offers[product]?.pricePer || "";
		offeringContainer.children[1].children[0].addEventListener(
			"input",
			(e) => {
				if (
					gameDocData.roundSection != "Offering" ||
					gameDocData.currentRound == 0 ||
					gameDocData.currentRound > gameDocData.numRounds
				) {
					offeringContainer.children[1].children[0].value =
						playerData.offers[product]?.num || "";
					return;
				}
				if (
					parseInt(offeringContainer.children[1].children[0].value) >
					uto0(playerData.products[product])
				) {
					offeringContainer.children[1].children[0].value = uto0(
						playerData.products[product],
					);
				}
				if (
					!(
						parseInt(
							offeringContainer.children[1].children[0].value,
						) >= 0
					)
				) {
					offeringContainer.children[1].children[0].value =
						playerData.offers[product]?.num || "";
				}
				if (
					uto0(playerData.offers[product]?.num) ==
					uto0(
						parseInt(
							offeringContainer.children[1].children[0].value,
						),
					)
				) {
					return;
				}
				playerData.offers[product] = {
					num: uto0(
						parseInt(
							offeringContainer.children[1].children[0].value,
						),
					),
					pricePer: uto0(playerData.offers[product]?.pricePer),
				};
			},
		);
		offeringContainer.children[2].children[0].addEventListener(
			"input",
			(e) => {
				if (
					gameDocData.roundSection == "Trading" ||
					gameDocData.currentRound == 0 ||
					gameDocData.currentRound > gameDocData.numRounds
				) {
					offeringContainer.children[2].children[0].value =
						playerData.offers[product]?.pricePer || "";
					e.preventDefault();
					return;
				}
				if (
					!(
						parseInt(
							offeringContainer.children[2].children[0].value,
						) >= 0
					)
				) {
					offeringContainer.children[2].children[0].value =
						playerData.offers[product]?.pricePer || "";
				}
				if (
					uto0(playerData.offers[product]?.pricePer) ==
					uto0(
						parseInt(
							offeringContainer.children[2].children[0].value,
						),
					)
				) {
					return;
				}
				playerData.offers[product] = {
					pricePer: uto0(
						parseInt(
							offeringContainer.children[2].children[0].value,
						),
					),
					num: uto0(playerData.offers[product]?.num),
				};
			},
		);
		document.getElementById("offers").appendChild(offeringContainer);

		if (gameDocData.availableProducts[product].isCrop) {
			let harvestSeasons = [];
			for (let i = 0; i < 4; i++) {
				if (
					(gameDocData.availableProducts[product].seasonsMap &
						(1 << i)) >
					0
				) {
					harvestSeasons.push(
						["Spring", "Summer", "Fall", "Winter"][i],
					);
				}
			}
			let cropRow = html`<div
				class="flex h-min w-full gap-10 rounded-2xl p-3 odd:bg-amber-100 hover:bg-amber-200"
			>
				<div class="flex h-24 w-min items-center text-center">
					<div
						class="h-20 w-20 bg-contain bg-no-repeat"
						style="background-image: url('/products/${product}.png');background-position-y: 25%;background-repeat:no-repeat;"
					></div>
				</div>
				<div class="w-[320px]">
					<p><b>${product}</b></p>
					<p>Harvests in ${harvestSeasons.join(", ")}.</p>
					<p>
						Minimum seasons:${" "}
						${availableProducts[product].minSeasons}.
					</p>
					<p>
						Maximum scored:${" "}
						${availableProducts[product].maxScored}.
					</p>
				</div>
				<div class="ml-auto flex items-center gap-5">
					<div class="text-right">
						<input
							class="w-30 text-right"
							type="number"
							min="0"
							placeholder="0"
						/>
						<p>Total cost: <span>0</span></p>
						<p>
							Price per:${" "}
							<span
								>${availableProducts[product]
									.basePrice}.00</span
							>
						</p>
					</div>
					<button
						class="h-20 rounded bg-blue-500 px-4 py-2 text-white"
					>
						Buy
					</button>
				</div>
			</div>`;
			let temp = document.createElement("div");
			render(cropRow, temp);
			let buyFields = temp.children[0].children[2].children[0];
			buyFields.children[0].addEventListener("input", (e) => {
				let amount = parseInt(buyFields.children[0].value);
				if (!(amount >= 0)) {
					amount = 0;
					buyFields.children[0].value = "";
				}
				let totalCost = Math.round(
					availableProducts[product].basePrice *
						Math.pow(amount, 0.9),
				);
				if (totalCost > playerData.money) {
					amount = Math.floor(
						Math.pow(
							playerData.money /
								availableProducts[product].basePrice,
							1 / 0.9,
						),
					);
					buyFields.children[0].value = amount;
					totalCost = Math.round(
						availableProducts[product].basePrice *
							Math.pow(amount, 0.9),
					);
				}
				let pricePer =
					totalCost / amount || availableProducts[product].basePrice;
				buyFields.children[1].children[0].innerText = totalCost;
				buyFields.children[2].children[0].innerText =
					pricePer.toFixed(2);
			});
			let buyButton = temp.children[0].children[2].children[1];
			buyButton.addEventListener("click", (e) => {
				if (gameDocData.currentRound == 0 || gameDocData.currentRound > gameDocData.numRounds) {
					return;
				}
				let amount = parseInt(buyFields.children[0].value);
				if (isNaN(amount) || amount <= 0) {
					return;
				}
				let totalCost = Math.round(
					availableProducts["wheat"].basePrice *
						Math.pow(amount, 0.9),
				);
				playerData.money -= totalCost;
				playerData.seeds["wheat"] =
					uto0(playerData.seeds["wheat"]) + amount;
				buyFields.children[0].value = 0;
				buyFields.children[1].children[0].innerText = 0;
				buyFields.children[2].children[0].innerText = 0;
			});
			document
				.getElementById("marketplace")
				.appendChild(temp.children[0]);
		}
	});

	function renderPlotCell(plot, idx) {
		let cell = document.createElement("div");
		cell.innerText = "";
		cell.addEventListener("click", function () {
			if (
				gameDocData.roundSection != "Planting" ||
				gameDocData.currentRound == 0 ||
				gameDocData.currentRound > gameDocData.numRounds
			) {
				return;
			}
			if (playerData.seeds[selectedSeed] > 0) {
				playerData.plot[idx] = { type: selectedSeed, stage: 0 };
				playerData.seeds[selectedSeed]--;
			}
		});
		let hovering = false;
		cell.addEventListener("mouseenter", function () {
			if (playerData.plot[idx]?.type > "") {
				tooltip.numHover += 1;
				tooltip.element.classList.remove("!hidden");
				hovering = true;
			}
		});
		cell.addEventListener("mouseleave", function () {
			if (playerData.plot[idx]?.type > "" && hovering) {
				tooltip.numHover -= 1;
				hovering = false;
			}
			if (tooltip.numHover == 0) {
				tooltip.element.classList.add("!hidden");
			}
		});
		cell.addEventListener("mousemove", function (e) {
			if (playerData.plot[idx]?.type > "") {
				tooltip.element.classList.remove("!hidden");
				let plantInfo = html`<p>
						A ${playerData.plot[idx]?.type} crop of stage
						${" " + playerData.plot[idx]?.stage}.
					</p>
					<p>
						Will be ready in${" "}
						${calcSeasons(
							gameDocData.season,
							gameDocData.availableProducts[
								playerData.plot[idx]?.type
							].minSeasons - playerData.plot[idx]?.stage,
							gameDocData.availableProducts[
								playerData.plot[idx]?.type
							].seasonsMap,
						)}
						${" "}season(s).
					</p>`;
				render(plantInfo, tooltip.element);
			}
		});
		plot.appendChild(cell);
	}

	money.innerText = playerData.money;

	playerData = {
		_money: playerData.money,
		_plotWidth: playerData.plotWidth,
		_plotHeight: playerData.plotHeight,
		products: new Proxy(playerData.products, {
			set(target, prop, value) {
				if (Object.keys(gameDocData.availableProducts).includes(prop)) {
					productDisplays[prop].children[1].innerText = uto0(value);
				}
				target[prop] = uto0(value);
				return true;
			},
		}),
		seeds: new Proxy(playerData.seeds, {
			set(target, prop, value) {
				seedButtons[prop].children[1].innerText = uto0(value);
				target[prop] = uto0(value);
				return true;
			},
		}),
		plot: new Proxy(playerData.plot, {
			set(target, prop, value) {
				if (
					prop < 0 ||
					prop >= playerData.plotWidth * playerData.plotHeight
				) {
					return false;
				}
				plot.children[prop].style.backgroundImage =
					"url('/products/" + value.type + ".png')";
				plot.children[prop].style.backgroundPositionY = "40%";
				target[prop] = value;
				return true;
			},
			deleteProperty(target, property) {
				if (
					property < 0 ||
					property >= playerData.plotWidth * playerData.plotHeight
				) {
					return false;
				}
				plot.children[property].style.backgroundImage = "";
				if (plot.children[property].matches(":hover")) {
					tooltip.numHover--;
					if (tooltip.numHover == 0) {
						tooltip.element.classList.add("!hidden");
					}
				}
				delete target[property];
				return true;
			},
		}),
		cropEfficiencies: new Proxy(playerData.cropEfficiencies, {
			set(target, prop, value) {
				seedButtons[prop].children[0].innerText = "+" + uto0(value);
				target[prop] = uto0(value);
				return true;
			},
		}),
		get money() {
			return this._money;
		},
		set money(val) {
			money.innerText = val;
			this._money = val;
		},
		get plotWidth() {
			return this._plotWidth;
		},
		set plotWidth(val) {
			if (val < this._plotWidth) {
				for (
					let i = val * this._plotHeight;
					i < this._plotWidth * this._plotHeight;
					i++
				) {
					plot.removeChild(plot.children[val * this._plotHeight]);
				}
			} else {
				for (
					let i = this._plotWidth * this._plotHeight;
					i < val * this._plotHeight;
					i++
				) {
					renderPlotCell(plot, i);
				}
			}
			this._plotWidth = val;
			plot.style.gridTemplateColumns = `repeat(${playerData.plotWidth}, minmax(0, 1fr)`;
			plot.style.gridTemplateRows = `repeat(${playerData.plotHeight}, minmax(0, 1fr)`;
			let maxDim = Math.max(playerData.plotWidth, playerData.plotHeight);
			plot.style.width = (600 / maxDim) * playerData.plotWidth + "px";
			plot.style.height = (600 / maxDim) * playerData.plotHeight + "px";
		},
		get plotHeight() {
			return this._plotHeight;
		},
		set plotHeight(val) {
			if (val < this._plotHeight) {
				for (
					let i = val * this._plotWidth;
					i < this._plotWidth * this._plotHeight;
					i++
				) {
					plot.removeChild(plot.children[val * this._plotWidth]);
				}
			} else {
				for (
					let i = this._plotWidth * this._plotHeight;
					i < val * this._plotWidth;
					i++
				) {
					renderPlotCell(plot, i);
				}
			}
			this._plotHeight = val;
			plot.style.gridTemplateColumns = `repeat(${this._plotWidth}, minmax(0, 1fr)`;
			plot.style.gridTemplateRows = `repeat(${this._plotHeight}, minmax(0, 1fr)`;
			let maxDim = Math.max(this.plotWidth, this.plotHeight);
			plot.style.width = (600 / maxDim) * this.plotWidth + "px";
			plot.style.height = (600 / maxDim) * this.plotHeight + "px";
		},
		upgradeBundles: playerData.upgradeBundles,
		offers: playerData.offers,
	};

	for (let i = 0; i < playerData.plotWidth * playerData.plotHeight; i++) {
		renderPlotCell(plot, i);
	}
	Object.keys(playerData.plot).forEach((key) => {
		if (key < 0 || key >= plot.children.length) {
			return;
		}
		plot.children[key].style.backgroundImage =
			"url('/products/" + playerData.plot[key].type + ".png')";
		plot.children[key].style.backgroundPositionY = "40%";
	});
	Object.keys(gameDocData.availableProducts).forEach((key) => {
		if (!gameDocData.availableProducts[key].isCrop) return;
		seedButtons[key].children[0].innerText =
			"+" + uto0(playerData.cropEfficiencies[key]);
		seedButtons[key].children[1].innerText = uto0(playerData.seeds[key]);
	});
	renderTradeStand(document.getElementById("tradingStands"),"","",availableProducts)
	let blenderEndTimestamps = [0];

	let createdBlenderOptions = false;
	let blenderCostElement = document.getElementById("blenderCost");

	blenderCostElement.innerText =
		gameDocData.initialBlenderCost;
	let blenderFinishTimer = document.getElementById("blenderFinishTimer");

	setInterval(function () {
		let seconds =
			blenderEndTimestamps[parseInt(blenderIdInput.value) - 1] -
			Date.now();
		if (isNaN(seconds)) {
			seconds = 0;
		}
		if (seconds < 0) {
			seconds = 0;
		}
		if (currentSelectedRecipe != -1 && multiplierInput.value != "") {
			seconds +=
				parseInt(multiplierInput.value) *
				recipes[currentSelectedRecipe].time *
				1000;
		}
		seconds = Math.ceil(seconds / 1000);
		if (seconds <= 10) {
			blenderFinishTimer.style.color = "red";
		} else {
			blenderFinishTimer.style.color = "black";
		}
		blenderFinishTimer.innerText =
			Math.floor(seconds / 60) +
			":" +
			(seconds % 60).toString().padStart(2, "0");
	});

	let blenderTimer = document.getElementById("blenderTimer");
	let blenderTimeSelect = document.getElementById("blenderTimeSelect");
	setInterval(function () {
		let seconds =
			blenderEndTimestamps[parseInt(blenderTimeSelect.value) - 1] -
			Date.now();
		if (isNaN(seconds)) {
			seconds = 0;
		}
		if (seconds < 0) {
			seconds = 0;
		}
		seconds = Math.ceil(seconds / 1000);
		if (seconds <= 10) {
			blenderTimer.style.color = "red";
		} else {
			blenderTimer.style.color = "black";
		}
		blenderTimer.innerText =
			Math.floor(seconds / 60) +
			":" +
			(seconds % 60).toString().padStart(2, "0");
	});

	document
		.getElementById("buyBlender")
		.addEventListener("click", function () {
			if (gameDocData.currentRound == 0 || gameDocData.currentRound > gameDocData.numRounds) {
				return;
			}
			if (parseFloat(blenderCostElement.innerText) > playerData.money) {
				return;
			}
			playerData.money -= parseFloat(blenderCostElement.innerText);
			Array.from(
				document.getElementsByClassName("blenderSelect"),
			).forEach((el) => {
				let option = document.createElement("option");
				option.innerText = el.children.length + 1;
				option.value = el.children.length + 1;
				el.appendChild(option);
			});
		});
	
	let howToGuide = document.getElementById("howToGuide");
	let howToFollow = false;
	let howToPosX = 300;
	let howToPosY = 10;
	let howToIndex = 0;
	let howToContents = [
		{
			"text": "Welcome to crop trade sim! This simulation was started in a project to teach comparative advantage. Click the right arrow to continue.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "First, look at the left side of the screen. One important part of this is the 'Stage,' which determines what you can and cannot do.",
			"highlight": [document.getElementById("leftParams")],
			"advance": [],
			"special": [],
		},
		{
			"text": "The right of the screen contains the timer, which tells you how much time is left in the current <em>stage</em>.",
			"highlight": [document.getElementById("timer")],
			"advance": [],
			"special": [],
		},
		{
			"text": "The goal of this game is to have the most utility, a measure of value. To gain utility, we need to buy some crops. Open the crop marketplace.",
			"highlight": [document.getElementById("marketplaceButton")],
			"advance": [{"target":document.getElementById("marketplaceButton"),"type":"click"}],
			"special": [],
		},
		{
			"text": "Now, click the input box to choose how many wheat you'd like to purchase. Try entering 10.",
			"highlight": [document.getElementById("marketplace").children[0].children[2].children[0].children[0]],
			"advance": [{"target":document.getElementById("marketplace").children[0].children[2].children[0].children[0],"type":"input"}],
			"special": [],
		},
		{
			"text": "Notice that the price for each crop lowers when buying in bulk. Now, buy the crops!",
			"highlight": [document.getElementById("marketplace").children[0].children[2].children[1]],
			"advance": [{"target":document.getElementById("marketplace").children[0].children[2].children[1],"type":"click"}],
			"special": [],
		},
		{
			"text": "Now, exit the marketplace by clicking outside of the window.",
			"highlight": [],
			"advance": [{"target":document.getElementById("marketOverlay"),"type":"click"}],
			"special": [],
		},
		{
			"text": "In the planting stage, we can plant our crops! First, let's hover over the crop icon to see the 'tooltip.'",
			"highlight": [document.getElementById("seeds").children[0]],
			"advance": [{"target":document.getElementById("seeds").children[0],"type":"mouseenter"}],
			"special": [],
		},
		{
			"text": "This can be very helpful when there are many crops and too many parameters to remember, such as when a crop will grow. Now, click to select the crop.",
			"highlight": [document.getElementById("seeds").children[0]],
			"advance": [{"target":document.getElementById("seeds").children[0],"type":"click"}],
			"special": [],
		},
		{
			"text": "Click the square to plant. The tooltip will appear again, showing the properties of this crop.",
			"highlight": [document.getElementById("plot").children[0]],
			"advance": [{"target":document.getElementById("plot").children[0],"type":"click"}],
			"special": [],
		},
		{
			"text": "Normally, you would have to wait until the end of the planting stage for your crops to get harvested, but just click the right arrow in this case.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "You'll notice for each wheat crop, you got 10 wheat product! This is because your <em>crop efficiency</em> for wheat is 10.",
			"highlight": [document.getElementById("products").children[0].children[1]],
			"advance": [],
			"special": [() => {
				Object.keys(playerData.plot).forEach((key) => {
					delete playerData.plot[key];
					playerData.products["wheat"] = uto0(playerData.products["wheat"]);
					playerData.products["wheat"] += playerData.cropEfficiencies["wheat"];
				})
			}],
		},
		{
			"text": "Your efficiency is displayed in the seeds section with a plus sign before it, and is also displayed on the tooltip when hovering over the icons in the crops or products sections.",
			"highlight": [document.getElementById("seeds").children[0].children[0]],
			"advance": [],
			"special": [],
		},
		{
			"text": "Now, we are in the offering phase! Offer a few crops...",
			"highlight": [document.getElementById("offers").children[1].children[1].children[0]],
			"advance": [{"target":document.getElementById("offers").children[1].children[1].children[0],"type":"input"}],
			"special": [() => {
				document.getElementById("stage").innerText = "Offering";
				gameDocData.roundSection = "Offering";
			}],
		},
		{
			"text": "...and set a price!",
			"highlight": [document.getElementById("offers").children[1].children[2].children[0]],
			"advance": [{"target":document.getElementById("offers").children[1].children[2].children[0],"type":"input"}],
			"special": [],
		},
		{
			"text": "After the offering stage, there is the trading stage. Open the trading stands.",
			"highlight": [document.getElementById("tradingStandsButton")],
			"advance": [{"target":document.getElementById("tradingStandsButton"),"type":"click"}],
			"special": [() => {
				document.getElementById("stage").innerText = "Trading";
				gameDocData.roundSection = "Trading";
			}],
		},
		{
			"text": "You can trade with other players here! The possible trades are controlled by what other players have offered. Select 'lettuce.'",
			"highlight": [document.getElementById("tradingStands").children[0].children[1].children[5].children[0].children[0]],
			"advance": [{"target":document.getElementById("tradingStands").children[0].children[1].children[5].children[0].children[0],"type":"input"}],
			"special": [],
		},
		{
			"text": "Choose how many lettuce <em>product</em> you'd like to purchase!",
			"highlight": [document.getElementById("tradingStands").children[0].children[1].children[5].children[1].children[0]],
			"advance": [{"target":document.getElementById("tradingStands").children[0].children[1].children[5].children[1].children[0],"type":"input"}],
			"special": [],
		},
		{
			"text": "Now, click the trade button!",
			"highlight": [document.getElementById("tradingStands").children[0].children[2]],
			"advance": [{"target":document.getElementById("tradingStands").children[0].children[2],"type":"click"}],
			"special": [],
		},
		{
			"text": "Exit the trading stands.",
			"highlight": [],
			"advance": [{"target":document.getElementById("tradeOverlay"),"type":"click"}],
			"special": [],
		},
		{
			"text": "One more way to make products: the blender. First, buy a blender.",
			"highlight": [document.getElementById("buyBlender")],
			"advance": [{"target":document.getElementById("buyBlender"),"type":"click"}],
			"special": [],
		},
		{
			"text": "Then, open the recipebook!",
			"highlight": [document.getElementById("openRecipebook")],
			"advance": [{"target":document.getElementById("openRecipebook"),"type":"click"}],
			"special": [],
		},
		{
			"text": "Click the recipe...",
			"highlight": [document.getElementById("recipebook").children[0]],
			"advance": [{"target":document.getElementById("recipebook").children[0],"type":"click"}],
			"special": [],
		},
		{
			"text": "...enter the amount of the recipe you want to blend...",
			"highlight": [document.getElementById("recipeMultiplier")],
			"advance": [{"target":document.getElementById("recipeMultiplier"),"type":"input"}],
			"special": [],
		},
		{
			"text": "...and blend! In a real game, the timer will start, but alas deadlines...",
			"highlight": [document.getElementById("blendButton")],
			"advance": [{"target":document.getElementById("blendButton"),"type":"click"}],
			"special": [],
		},
		{
			"text": "Now, exit the recipebooks.",
			"highlight": [],
			"advance": [{"target":document.getElementById("recipebookOverlay"),"type":"click"}],
			"special": [],
		},
		{
			"text": "There's one more thing to talk about—how is everything scored? This depends on the specific parameters of each game.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "One important concept this is built on is the <em>law of diminishing marginal utility</em>. This is the idea that each unit of product will yield less extra value.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "In the default settings, the utility of each unit decreases <em>linearly</em>. In other words, each product will be valued at one less utility than the last, but this is clamped to never go below zero.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "To control this, each crop has a 'maximum scored' property, in the products section before a less than or equal sign and also on the tooltip.",
			"highlight": [],
			"advance": [document.getElementById("products").children[0].children[0]],
			"special": [],
		},
		{
			"text": "If the maximum scored of some product is 1000, the first product will be worth 1000 utility, and the 1000th product will be worth 1 utility.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "These utilities may be <em>normalized</em>, meaning the maximum utility from one product is set to equal the maximum utility from every other product. Now, hover over the wheat product icon.",
			"highlight": [document.getElementById("products").children[0]],
			"advance": [{"target":document.getElementById("products").children[0],"type":"mouseenter"}],
			"special": [],
		},
		{
			"text": "Your current utility gained from each crop is displayed here for convenience.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "Additionally, there can be utility gained from saving money, but the default options do not turn this on. Be careful of what your game's settings are—they can change your score a lot.",
			"highlight": [],
			"advance": [],
			"special": [],
		},
		{
			"text": "That's all for now! Thank you for taking the time to play this game.",
			"highlight": [],
			"advance": [],
			"special": [],
		}

	];
	function removeHowToInteractions() {
		howToContents[howToIndex]["highlight"].forEach((el) => {
			el.classList.remove("highlight");
		});
		howToContents[howToIndex]["advance"].forEach((obj) => {
			obj.target.removeEventListener(obj.type,advanceHowTo);
		})
	}
	function displayHowTo() {
		howToContents[howToIndex]["special"].forEach((func) => {
			func();
		})
		howToGuide.children[0].innerHTML = howToContents[howToIndex]["text"];
		howToContents[howToIndex]["highlight"].forEach((el) => {
			el.classList.add("highlight");
		});
		howToGuide.children[1].children[1].innerText = (howToIndex + 1) + "/" + howToContents.length;
		setTimeout(function () {
			howToContents[howToIndex]["advance"].forEach((obj) => {
			obj.target.addEventListener(obj.type,advanceHowTo);
		})
		},10);
	}
	function advanceHowTo() {
		if (howToIndex == howToContents.length - 1) {
			return;
		}
		removeHowToInteractions();
		howToIndex++;
		displayHowTo();
	}
	function retreatHowTo() {
		if (howToIndex == 0) {
			return;
		}
		removeHowToInteractions();
		howToIndex--;
		displayHowTo();
	}
	document.getElementById("howToBackwards").addEventListener("click", retreatHowTo);
	document.getElementById("howToForwards").addEventListener("click", advanceHowTo);

	document.addEventListener("mousemove", function (e) {
		if (!howToFollow) {
			return;
		}
		howToPosX += e.movementX;
		howToPosY += e.movementY;
		howToGuide.style.left = howToPosX + "px";
		howToGuide.style.top = howToPosY + "px";
	})
	document.querySelectorAll(".overlay-button").forEach((element) => {
		let overlay = document.getElementById(element.dataset.pointer);
		overlay.children[0].addEventListener("click", (e) => {
			e.stopPropagation();
		});
		overlay.addEventListener("click", (e) => {
			overlay.classList.toggle("!hidden");
		});
		element.addEventListener("click", (e) => {
			overlay.classList.toggle("!hidden");
		});
	});

	howToGuide.addEventListener("mousedown", function (e) {
		howToFollow = true;
	})
	document.addEventListener("mouseup", function (e) {
		howToFollow = false;
	})
	displayHowTo();
};