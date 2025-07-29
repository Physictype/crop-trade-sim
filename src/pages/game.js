import htm from "htm";
import { h, render } from "preact";
const html = htm.bind(h);
import { firestore } from "../firebase.js";
import {
	doc,
	collection,
	getDoc,
	getDocs,
	onSnapshot,
} from "firebase/firestore";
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

async function renderTradeStand(
	container,
	playerId,
	gameId,
	availableProducts,
) {
	let gameDataRef = doc(firestore, "games", gameId);
	let playerRef = doc(firestore, "games", gameId, "players", playerId);
	let playerData = (await getDoc(playerRef)).data();
	let nickname = playerData.nickname || playerId;
	let offers = playerData.offers || {};
	const htmlElement = html`<div class="flex flex-col items-center">
		<p>User <span class="font-bold">${nickname}</span></p>
		<table class="m-2 w-full items-center border-2 p-2 text-center">
			<tr>
				<td>Product</td>
				<td>Amount</td>
				<td>Price Per</td>
				<td>Efficiency</td>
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
		<td><input type="number" min="0" class="w-20 text-center"></input></td>
		<td>0</td>
	</tr>`;
	render(tradeHeading, temp);
	table.appendChild(temp.children[0]);
	temp = document.createElement("div");
	render(tradeFields, temp);
	table.appendChild(temp.children[0]);
	let tradeRow = table.children[table.children.length - 1];
	tradeRow.children[0].children[0].addEventListener("change", (e) => {
		tradeRow.children[1].children[0].value = 0;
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
	onSnapshot(playerRef, async (playerDocSnap) => {
		if (playerDocSnap.exists()) {
			let playerData = playerDocSnap.data();
			let gameData = (await getDoc(gameDataRef)).data();
			playerData = applyUpgradeBundles(playerData, gameData);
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
						"bg-gray-200",
						"text-gray-200",
					);
				}
			}
		}
	});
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
			fetch("https://api.crop-trade-sim.physictype.dev/tradeFromOffer", {
				method: "POST",
				credentials: "include",
				body: JSON.stringify({
					gameId: gameId,
					targetId: playerId,
					product: product,
					num: amount,
				}),
				headers: {
					"Content-type": "application/json; charset=UTF-8",
				},
			});
		},
	);
}

// function ingredientsToKey(ingredients) {
// 	let components = [];
// 	ingredients.forEach(function (ingredient) {
// 		components.push(ingredient.name + "," + ingredient.count);
// 	});
// 	return components.sort().join(";");
// }

export async function renderElement(container, args) {
	const htmlElement = html`<div class="pointer-none select-none">
		<div class="flex w-full">
			<div class="flex-1/2">
				<div>Game ID <span id="gameId"></span></div>
				<div>Money: <span id="money"></span></div>
				<div>Season: <span id="season">Spring</span></div>
				<div>Stage: <span id="stage">Planting</span></div>
			</div>
			<div class="flex-1/2 text-right text-6xl" id="timer">0:00</div>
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
                            <td>Price per</td>
                        </tr>
                    </table>
				</div>
				<div class="w-full border-4 p-2">
					<h3 class="box-heading w-full text-center">Trading</h3>
					<div>
						<button
							class="overlay-button w-full text-center bg-amber-100 border-2 rounded-md mt-2"
							data-pointer="tradeOverlay"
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
						>
							Open recipebook
						</button>
                        <hr class="mt-2 mb-2 h-[2px] border-0 bg-black"/>
                        <p>Next blender cost: <span id="blenderCost"></span>. <button id="buyBlender" class="w-full text-center bg-amber-100 border-2 rounded-md">Buy blender</button></p>
					</div>
				</div>
				<div class="hidden w-full border-4 p-2" id="upgradeSection">
					<h3 class="box-heading w-full text-center">Upgrades</h3>
					<div>
						<button
							class="overlay-button"
							data-pointer="upgradeOverlay"
						>
							Open upgrade store
						</button>
					</div>
				</div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="tradeOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white p-6 opacity-100 shadow-lg"
			>
				<h3 class="text-center">Trading stands</h3>
				<div
					class="grid w-full grid-cols-2 gap-15"
					id="tradingStands"
				></div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="marketOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white p-6 opacity-100 shadow-lg"
			>
				<h3 class="text-center mb-2">Marketplace</h3>
				<div
					class="grid w-full grid-cols-2 gap-5"
					id="marketplace"
				></div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="upgradeOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white p-6 opacity-100 shadow-lg"
			>
				<h3 class="text-center">Upgrade store</h3>
				<div class="" id="upgradeStore"> </div>
				<div id="specialUpgrade">
					<h3 class="text-2xl">Special upgrade:</h3>
					<p>
						Time until expires:<span> </span>
						<span id="specialUpgradeTimer">0:00</span>
					</p>
					<h4 class="text-xl">Title</h4>
					<p>Description</p>
					<br />
					<p>Bid to beat: <span id="currentBid"></span></p>
					<label>Your bid: </label>
					<input id="specialUpgradeBid" type="number" />
					<br />
					<button id="submitSpecialUpgradeBid">Submit bid</button>
				</div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="recipebookOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white p-6 opacity-100 shadow-lg flex flex-col"
			>
				<h3 class="text-center">Recipebook</h3>
                <input type="text" id="recipebookSearch" class="w-full"/>
                <p>Click a recipe to select it.</p>
				<div class="w-full h-[90%]" id="recipebook">
                    <div class="flex text-center flex-col p-3 rounded-2xl overflow-y-scroll h-[95%]">
                    </div>
				</div>
                <div class="flex gap-5 h-min p-5 mt-auto justify-self-end justify-start [&>*]:content-center">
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
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="finishedOverlay"
		>
			<div
				class="h-[90%] w-[650px] rounded-2xl bg-white p-6 opacity-100 shadow-lg flex flex-col"
			>
				<p class="text-center text-4xl">Game Finished!</p>
                <br/>
                <p class="text-center text-2xl">With your utility of <span id="finalUtility" class="font-semibold">100.00</span>, you got</p>
                <br/>
                <h3 class="text-center text-7xl" id="finalPlace"></h3>
			</div>
		</div>
        <div
			class="tooltip-transparent pointer-events-none absolute m-1 !hidden h-min w-fit bg-amber-300 p-2 z-50"
			id="tooltip"
		></div>
	</div>`;
	window.addEventListener("contextmenu", function (e) {
		e.preventDefault();
	});
	render(htmlElement, container);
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

	document.querySelectorAll(".box-heading").forEach((element) => {
		element.addEventListener("click", function () {
			element.parentElement.children[1].classList.toggle("!hidden");
		});
	});
	let plot = document.getElementById("plot");
	let money = document.getElementById("money");
	var gameDoc = doc(firestore, "games", args["gameId"]);
	const playerRef = doc(
		firestore,
		"games",
		args["gameId"],
		"players",
		args["playerId"],
	);
	var [gameDocSnapshot, playerSnapshot] = await Promise.all([
		getDoc(gameDoc),
		getDoc(playerRef),
	]);
	var infoDialog = document.getElementById("infoDialog");
	console.log(gameDocSnapshot);
	if (gameDocSnapshot.exists() == false) {
		window.sendInfoDialog(
			"error",
			"Game not found. Try joining again.",
			true,
		);
		window.location.replace("/join");
		return;
	}
	if (playerSnapshot.exists() == false) {
		window.sendInfoDialog(
			"error",
			"You are not in that game. Please try joining it.",
			true,
		);
		window.location.replace("/join");
		return;
	}
	var gameDocData = gameDocSnapshot.data();
	document.getElementById("season").innerText = [
		"Spring",
		"Summer",
		"Fall",
		"Winter",
	][gameDocData.season];
	document.getElementById("stage").innerText = gameDocData.roundSection;

	let recipebook = document.getElementById("recipebook");
	// let recipesMap = {};
	let filterInput = document.getElementById("recipebookSearch");
	let blenderIdInput = document.getElementById("sendBlenderId");
	let multiplierInput = document.getElementById("recipeMultiplier");
	let blendButton = document.getElementById("blendButton");
	let currentSelectedRecipe = -1;
	let recipeIds = [];
	let recipes = [];
	getDocs(collection(firestore, "recipes")).then(function (snapshot) {
		snapshot.docs.forEach(function (doc) {
			console.log(doc);
			let data = doc.data();
			let recipeElement = html`<div
				class="flex w-full items-center justify-end rounded-2xl p-5 text-center hover:bg-gray-200"
			>
				<div
					class="flex justify-items-center gap-2 [&>*]:relative [&>*]:m-auto [&>*]:h-[53.33px] [&>*]:w-[53.33px] [&>*]:justify-self-center [&>*]:bg-contain"
				></div>
				<div class="ml-auto justify-self-end text-right">
					<p>Time required: ${data.time}</p>
					<p>Cost: ${data.cost}</p>
				</div>
			</div>`;
			console.log(recipebook.children[0]);
			let tempContainer = document.createElement("div");
			render(recipeElement, tempContainer);
			recipebook.children[0].appendChild(tempContainer.children[0]);
			let el =
				recipebook.children[0].children[
					recipebook.children[0].children.length - 1
				];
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
			console.log(el);
			data.ingredients.forEach(function (ingredient) {
				if (el.children[0].children.length > 0) {
					let div = document.createElement("div");
					render(plusElement, div);
					el.children[0].appendChild(div.children[0]);
				}
				let ingredientElement = html`<div
					class="border-2"
					style="background-image: url('/products/${ingredient.name}.png');"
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
					style="background-image: url('/products/${result.name}.png');"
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
			let i = recipebook.children[0].children.length - 1;
			el.addEventListener("click", function () {
				recipebook.children[0].children[i].classList.add("bg-gray-100");
				if (currentSelectedRecipe != -1) {
					recipebook.children[0].children[
						currentSelectedRecipe
					].classList.remove("bg-gray-100");
				}
				if (currentSelectedRecipe == i) {
					currentSelectedRecipe = -1;
				} else {
					currentSelectedRecipe = i;
				}
			});
		});
		recipeIds = snapshot.docs.map((doc) => doc.id);
		recipes = snapshot.docs.map((doc) => doc.data());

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
					recipebook.children[0].children[i].classList.remove(
						"!hidden",
					);
				} else {
					recipebook.children[0].children[i].classList.add("!hidden");
				}
			}
		});
		// blenderIdInput.addEventListener("input", function () {
		// 	if (blenderIdInput.value == "") {
		// 		return;

		// });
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
			// if (multiplier < 1) {
			// 	multiplier = 1;
			// }
			multiplierInput.value = multiplier;
		});
		blendButton.addEventListener("click", function () {
			if (currentSelectedRecipe == -1) {
				return;
			}
			if (multiplierInput.value == "" || blenderIdInput.value == "") {
				return;
			}
			fetch("https://api.crop-trade-sim.physictype.dev/queueBlend", {
				method: "POST",
				credentials: "include",
				body: JSON.stringify({
					gameId: args["gameId"],
					blenderId: blenderIdInput.value - 1,
					recipeId: recipeIds[currentSelectedRecipe],
					count: parseInt(multiplierInput.value),
				}),
				headers: {
					"Content-type": "application/json; charset=UTF-8",
				},
			});
			multiplierInput.value = "";
		});
	});

	// let upgradeSection = document.getElementById("upgradeSection");
	// let specialUpgradeSection = document.getElementById("specialUpgrade");
	// let upgradeBidInput = document.getElementById("specialUpgradeBid");
	// if (gameDocData.specialUpgradeBundle != null) {
	// 	specialUpgradeSection.children[2].innerText =
	// 		gameDocData.specialUpgradeBundle?.upgradeBundle.name;
	// 	specialUpgradeSection.children[3].innerText =
	// 		gameDocData.specialUpgradeBundle?.upgradeBundle.description;
	// 	document.getElementById("currentBid").innerText =
	// 		gameDocData.specialUpgradeBundle.currentBid;
	// 	upgradeBidInput.addEventListener("input", function () {
	// 		if (parseInt(upgradeBidInput.value) > playerData.money) {
	// 			upgradeBidInput.value = playerData.money;
	// 		}
	// 	});
	// }
	// document
	// 	.getElementById("submitSpecialUpgradeBid")
	// 	.addEventListener("click", function () {
	// 		fetch(
	// 			"https://api.crop-trade-sim.physictype.dev/specialUpgradeBid",
	// 			{
	// 				method: "POST",
	// 				credentials: "include",
	// 				body: JSON.stringify({
	// 					gameId: args["gameId"],
	// 					bid: parseInt(upgradeBidInput.value),
	// 				}),
	// 				headers: {
	// 					"Content-type": "application/json; charset=UTF-8",
	// 				},
	// 			},
	// 		);
	// 	});
	// if (gameDocData.specialUpgradeBundle != null) {
	// 	upgradeSection.classList.remove("hidden");
	// }

	// let bundleProperty = gameDocData.specialUpgradeBundle;

	// // gameDocData = {
	// // 	availableProducts: gameDocData.availableProducts,
	// // 	currentRound: gameDocData.currentRound,
	// // 	endTimestamp: gameDocData.endTimestamp,
	// // 	plotHeight: gameDocData.plotHeight,
	// // 	plotWidth: gameDocData.plotWidth,
	// // 	roundSection: gameDocData.roundSection,
	// // 	season: gameDocData.season,
	// // 	specialUpgradesEnabled: gameDocData.specialUpgradesEnabled,

	// // };
	// if (gameDocData.specialUpgradesEnabled) {
	// 	gameDocData.specialUpgradeBundle = new Proxy(bundleProperty, {
	// 		set(target, prop, value) {
	// 			target[prop] = value;
	// 			specialUpgradeSection.children[2].innerText =
	// 				gameDocData.specialUpgradeBundle?.upgradeBundle?.name;
	// 			specialUpgradeSection.children[3].innerText =
	// 				gameDocData.specialUpgradeBundle?.upgradeBundle?.description;
	// 			document.getElementById("currentBid").innerText =
	// 				gameDocData.specialUpgradeBundle.currentBid;
	// 			return true; // lazy
	// 		},
	// 	});
	// }

	var availableProducts = gameDocData.availableProducts;
	var timer = document.getElementById("timer");
	setInterval(function () {
		let seconds = Math.ceil((gameDocData.endTimestamp - Date.now()) / 1000);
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
	var playerData = playerSnapshot.data();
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
			//if (type == "constant") {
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
		let productContent = html`<p class="absolute top-0 right-1 text-sm">
				≤${uto0(gameDocData.availableProducts[product].maxScored)}
			</p>
			<p class="absolute right-1 bottom-0 text-sm">
				${uto0(playerData.products[product])}
			</p>`;
		///HERE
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

		// Create seed button
		if (gameDocData.availableProducts[product].isCrop) {
			let seedContainer = document.createElement("div");
			seedContainer.style.backgroundImage = `url('/products/${product}.png')`;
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
					gameDocData.currentRound == 0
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

		// Create offering input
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
					gameDocData.currentRound == 0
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
					playerData.offers[product].num ==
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
				fetch(
					"https://api.crop-trade-sim.physictype.dev/offerProduct",
					{
						method: "POST",
						credentials: "include",
						body: JSON.stringify({
							gameId: args["gameId"],
							product: product,
							num:
								parseInt(
									offeringContainer.children[1].children[0]
										.value,
								) || 0,
							price:
								parseFloat(
									offeringContainer.children[2].children[0]
										.value,
								) || 0,
						}),
						headers: {
							"Content-type": "application/json; charset=UTF-8",
						},
					},
				);
			},
		);
		offeringContainer.children[2].children[0].addEventListener(
			"input",
			(e) => {
				if (
					gameDocData.roundSection == "Trading" ||
					gameDocData.currentRound == 0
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
					playerData.offers[product].pricePer ==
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
				fetch(
					"https://api.crop-trade-sim.physictype.dev/offerProduct",
					{
						method: "POST",
						credentials: "include",
						body: JSON.stringify({
							gameId: args["gameId"],
							product: product,
							num:
								parseInt(
									offeringContainer.children[1].children[0]
										.value,
								) || 0,
							price:
								parseFloat(
									offeringContainer.children[2].children[0]
										.value,
								) || 0,
						}),
						headers: {
							"Content-type": "application/json; charset=UTF-8",
						},
					},
				);
			},
		);
		document.getElementById("offers").appendChild(offeringContainer);

		// Create marketplace seed row
		if (gameDocData.availableProducts[product].isCrop) {
			// clean up multiple instances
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
			let cropRow = html`<div class="flex h-min w-full gap-10">
				<div class="w-min text-center">
					<div
						class="h-20 w-20 bg-contain bg-no-repeat"
						style="background-image: url('/products/${product}.png');"
					></div>
					<p>${product}</p>
				</div>
				<div class="w-[320px]">
					<p>Harvests in ${harvestSeasons.join(", ")}.</p>
					<p>
						Minimum seasons:${" "}
						${availableProducts[product].minSeasons}
					</p>
					<p>
						Maximum scored:${" "}
						${availableProducts[product].maxScored}
					</p>
				</div>
				<div class="ml-auto flex gap-2">
					<div>
						<input class="w-30" type="number" min="0" />
						<p>Total cost: <span>0</span></p>
						<p>
							Price per:${" "}
							<span>${availableProducts[product].basePrice}</span>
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
				if (gameDocData.currentRound == 0) {
					return;
				}
				let amount = parseInt(buyFields.children[0].value);
				if (isNaN(amount) || amount <= 0) {
					return;
				}
				let totalCost = Math.round(
					availableProducts[product].basePrice *
						Math.pow(amount, 0.9),
				);
				playerData.money -= totalCost;
				playerData.seeds[product] =
					uto0(playerData.seeds[product]) + amount;
				buyFields.children[0].value = 0;
				buyFields.children[1].children[0].innerText = 0;
				buyFields.children[2].children[0].innerText = 0;
				fetch("https://api.crop-trade-sim.physictype.dev/buySeed", {
					method: "POST",
					credentials: "include",
					body: JSON.stringify({
						gameId: args["gameId"],
						seed: product,
						count: parseInt(amount) || 0,
					}),
					headers: {
						"Content-type": "application/json; charset=UTF-8",
					},
				});
			});
			document
				.getElementById("marketplace")
				.appendChild(temp.children[0]);
		}

		// Create trading stand
	});

	function renderPlotCell(plot, idx) {
		let cell = document.createElement("div");
		cell.innerText = "";
		cell.addEventListener("click", function () {
			if (
				gameDocData.roundSection != "Planting" ||
				gameDocData.currentRound == 0
			) {
				return;
			}
			if (playerData.seeds[selectedSeed] > 0) {
				fetch("https://api.crop-trade-sim.physictype.dev/plantSeed", {
					method: "POST",
					credentials: "include",
					body: JSON.stringify({
						gameId: args["gameId"],
						seed: selectedSeed,
						idx: parseInt(idx),
					}),
					headers: {
						"Content-type": "application/json; charset=UTF-8",
					},
				});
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
				let plantInfo = html`${playerData.plot[idx]?.type}, stage
				${" " + playerData.plot[idx]?.stage}`;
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
					// TODO: for now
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
	document.getElementById("gameId").innerText = args["gameId"];
	Object.keys(playerData.plot).forEach((key) => {
		if (key < 0 || key >= plot.children.length) {
			return;
		}
		plot.children[key].style.backgroundImage =
			"url('/products/" + playerData.plot[key].type + ".png')";
	});
	Object.keys(gameDocData.availableProducts).forEach((key) => {
		if (!gameDocData.availableProducts[key].isCrop) return;
		seedButtons[key].children[0].innerText =
			"+" + uto0(playerData.cropEfficiencies[key]);
		seedButtons[key].children[1].innerText = uto0(playerData.seeds[key]);
	});

	// getDocs(collection(gameDoc, "players")).then((snapshot) => {
	// 	snapshot.forEach((doc) => {
	// 		if (doc.id == args["playerId"]) {
	// 			return;
	// 		}
	// 		renderTradeStand(
	// 			document.getElementById("tradingStands"),
	// 			doc.id,
	// 			args["gameId"],
	// 			availableProducts,
	// 		);
	// 	});
	// });
	onSnapshot(collection(gameDoc, "players"), (snapshot) => {
		snapshot.docChanges().forEach((change) => {
			if (change.type != "added") return;
			if (change.doc.id == args["playerId"]) {
				return;
			}
			renderTradeStand(
				document.getElementById("tradingStands"),
				change.doc.id,
				args["gameId"],
				availableProducts,
			);
		});
	});
	// where to move this
	let blenderEndTimestamps = [0];
	let blenderRef = collection(
		firestore,
		"games",
		args["gameId"],
		"players",
		args["playerId"],
		"blenders",
	);

	let createdBlenderOptions = false;
	let blenderCostElement = document.getElementById("blenderCost");
	onSnapshot(blenderRef, (snap) => {
		let replace = [];
		console.log(snap.docs.length);
		snap.docs.forEach((doc) => {
			let data = doc.data();
			let currentTimestamp = data.endTimestamp;
			data.queuedBlends.slice(1).forEach((blend) => {
				currentTimestamp +=
					recipes[recipeIds.findIndex(blend.recipeId)] * blend.count;
			});
			replace.push(currentTimestamp);
		});
		blenderEndTimestamps = replace;
		if (!createdBlenderOptions) {
			createdBlenderOptions = true;
			Array.from(
				document.getElementsByClassName("blenderSelect"),
			).forEach((el) => {
				for (let i = 0; i < blenderEndTimestamps.length; i++) {
					let option = document.createElement("option");
					option.innerText = i + 1;
					option.value = i + 1;
					el.appendChild(option);
				}
			});
		}
		console.log(gameDocData);
		console.log(
			gameDocData.initialBlenderCost,
			gameDocData.blenderCostRate,
			blenderEndTimestamps.length,
		);
		blenderCostElement.innerText =
			gameDocData.initialBlenderCost *
			Math.pow(
				gameDocData.blenderCostRate,
				uto0(blenderEndTimestamps.length),
			);
	});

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

	// document.getElementById("finishOverlay").children[0].addEventListener("click", (e) => {
	// 	e.stopPropagation();
	// });
	// document.getElementById("finishOverlay").addEventListener("click", (e) => {
	// 	overlay.classList.toggle("!hidden");
	// });

	let waitingPlayerUpdate = false;
	onSnapshot(gameDoc, async (docSnap) => {
		let data = docSnap.data();
		if (data.currentRound > gameDocData.numRounds) {
			let sortedDocs = await getDocs(
				collection(firestore, "games", args["gameId"], "players"),
			);
			Array.from(sortedDocs).sort(
				(a, b) => b.data().utility - a.data().utility,
			);
			let place = 1;
			sortedDocs.forEach((doc) => {
				if (doc.id == args["playerId"]) {
					document.getElementById("finalUtility").innerText =
						doc.data().utility;
					let placeContainer = document.getElementById("finalPlace");
					if (place == 1) {
						placeContainer.classList.add("result-1st");
						placeContainer.innerText = "1st place!!!";
					} else if (place == 2) {
						placeContainer.classList.add("result-2nd");
						placeContainer.innerText = "2nd place!!";
					} else if (place == 3) {
						placeContainer.classList.add("result-3rd");
						placeContainer.innerText = "3rd place!";
					} else if (place < 20) {
						placeContainer.innerText = place + "th place";
					} else if (place % 10 == 1) {
						placeContainer.innerText = place + "st place";
					} else if (place % 10 == 2) {
						placeContainer.innerText = place + "rd place";
					} else {
						placeContainer.innerText = place + "th place";
					}
				}
				place++;
			});
			document
				.getElementById("finishedOverlay")
				.classList.remove("!hidden");
			return;
		}
		if (data.specialUpgradesEnabled) {
			gameDocData.specialUpgradeBundle.currentBid =
				data.specialUpgradeBundle.currentBid;
			gameDocData.specialUpgradeBundle.currentHolder =
				data.specialUpgradeBundle.currentHolder;
			gameDocData.specialUpgradeBundle.endTimestamp =
				data.specialUpgradeBundle.endTimestamp;
			gameDocData.specialUpgradeBundle.upgradeBundle =
				data.specialUpgradeBundle.upgradeBundle;
		}
		if (
			timer.innerText == "0:00" ||
			data.roundSection != gameDocData.roundSection ||
			data.roundSection == "Trading"
		) {
			waitingPlayerUpdate = true;
			gameDocData.availableProducts = data.availableProducts;
			gameDocData.currentRound = data.currentRound;
			gameDocData.endTimestamp = data.endTimestamp;
			gameDocData.plotHeight = data.plotHeight;
			gameDocData.plotWidth = data.plotWidth;
			gameDocData.roundSection = data.roundSection;
			gameDocData.season = data.season;
			gameDocData.specialUpgradesEnabled = data.specialUpgradesEnabled;
			document.getElementById("season").innerText = [
				"Spring",
				"Summer",
				"Fall",
				"Winter",
			][data.season];
			document.getElementById("stage").innerText = data.roundSection;

			let seconds = Math.ceil((data.endTimestamp - Date.now()) / 1000);
			if (seconds < 0) {
				seconds = 0;
			}
			timer.innerText =
				Math.floor(seconds / 60) +
				":" +
				(seconds % 60).toString().padStart(2, "0");
			let offersElement = document.getElementById("offers");
			if (gameDocData.roundSection == "Trading") {
				offersElement.classList.add("!hidden");
				Array.from(offersElement.children).forEach((element) => {
					element.children[1].disabled = true;
					element.children[2].disabled = true;
				});
			} else {
				Array.from(offersElement.children).forEach((element) => {
					element.children[1].disabled = false;
					element.children[2].disabled = false;
				});
			}
		}
	});
	document
		.getElementById("buyBlender")
		.addEventListener("click", function () {
			if (parseFloat(blenderCostElement.innerText) > playerData.money) {
				return;
			}
			fetch("https://api.crop-trade-sim.physictype.dev/buyBlender", {
				method: "POST",
				credentials: "include",
				body: JSON.stringify({
					gameId: args["gameId"],
				}),
				headers: {
					"Content-type": "application/json; charset=UTF-8",
				},
			});
			Array.from(
				document.getElementsByClassName("blenderSelect"),
			).forEach((el) => {
				let option = document.createElement("option");
				option.innerText = el.children.length + 1;
				option.value = el.children.length + 1;
				el.appendChild(option);
			});
		});
	onSnapshot(playerRef, (playerDocSnap) => {
		let data = playerDocSnap.data();
		if (data.upgradeBundles.length > playerData.upgradeBundles.length) {
			// TODO: update gameDocData?
			applyNewUpgradeBundles(
				playerData,
				gameDocData,
				data.upgradeBundles.slice(playerData.upgradeBundles.length),
			);
			console.log(
				data.upgradeBundles.slice(playerData.upgradeBundles.length),
			);
		}
		data = applyUpgradeBundles(data, gameDocData);
		Object.keys(data.products).forEach((key) => {
			playerData.products[key] = data.products[key];
		});
		if (
			timer.innerText == "0:00" ||
			waitingPlayerUpdate ||
			gameDocData.roundSection == "Trading"
		) {
			waitingPlayerUpdate = false;
			playerData.money = data.money;
			playerData.plotWidth = data.plotWidth;
			playerData.plotHeight = data.plotHeight;
			Object.keys(data.plot).forEach((key) => {
				if (key < 0 || key >= plot.children.length) {
					return;
				}
				playerData.plot[key] = data.plot[key];
			});
			Object.keys(playerData.plot).forEach((key) => {
				if (!Object.keys(data.plot).includes(key)) {
					delete playerData.plot[key];
				}
			});
			Object.keys(data.seeds).forEach((key) => {
				playerData.seeds[key] = data.seeds[key];
			});
			Object.keys(data.cropEfficiencies).forEach((key) => {
				playerData.cropEfficiencies[key] = data.cropEfficiencies[key];
			});
			// Object.keys(availableCrops).forEach((crop) => {
			// 	if (seedButtons[crop]) {
			// 		seedButtons[crop].children[1].innerText = uto0(
			// 			playerData.seeds[crop],
			// 		);
			// 	}
			// });
		}
	});
}
