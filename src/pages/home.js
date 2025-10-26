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

function uto0(x) {
	if (x == null) {
		return 0;
	}
	return x;
}

function addProductDependencies(
	currentRequest,
	recipes,
	productData,
	productOptions,
) {
	let changed = true;
	while (changed) {
		let products = Object.keys(currentRequest.availableProducts);
		changed = false;
		recipes.forEach((recipe) => {
			if (changed) return;
			let add = true;
			recipe.ingredients.forEach((ingredient) => {
				if (!add) return;
				if (!products.includes(ingredient.name)) {
					add = false;
				}
			});
			if (add) {
				recipe.results.forEach((result) => {
					if (!products.includes(result.name)) {
						currentRequest.availableProducts[result.name] =
							productData[result.name];
						productOptions[result.name].classList.remove("!hidden");
						changed = true;
					}
				});
			}
		});
	}
	return currentRequest;
}

export async function renderElement(container, args) {
	const htmlElement = html`<div class="pointer-none select-none">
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
	</div>`;
	window.addEventListener("contextmenu", function (e) {
		e.preventDefault();
	});
	render(htmlElement, container);
	document.getElementById("joinButton").addEventListener("click", (e) => {
		window.location.pathname = "/join";
	});
	document.getElementById("howToPlayButton").addEventListener("click", (e) => {
		window.location.pathname = "/howtoplay";
	});
	document.getElementById("reportBugButton").addEventListener("click", (e) => {
		window.location.href = "https://forms.gle/1KmHcom24ZgCXfK69";
	})

	document.querySelectorAll(".overlay-button").forEach((element) => {
		let overlay = document.getElementById(element.dataset.pointer);
		overlay.children[0].addEventListener("click", (e) => {
			e.stopPropagation();
		});
		overlay.addEventListener("click", (e) => {
			overlay.classList.toggle("hidden");
		});
		element.addEventListener("click", (e) => {
			overlay.classList.toggle("hidden");
		});
	});

	let currentRequest = {
		numRounds: 10,
		plantingTime: 120,
		offeringTime: 60,
		tradingTime: 80,
		initialMoney: 100000,
		plotWidth: 6,
		plotHeight: 6,
		availableProducts: {},
		// specialUpgradesEnabled: false,
		initialBlenderCost: 20000,
		blenderCostRate: 15,
		productWeight: 1,
		normalizeProductUtility: false,
		productUtilityDecay: "linear",
		moneyWeight: 0,
		moneyUtilityFunction: "linear",
	};

	document.querySelectorAll("#newGameForm > input").forEach((el) => {
		el.addEventListener("input", (e) => {
			if (el.type == "checkbox") return;
			currentRequest[el.id] = parseFloat(el.value);
		});
	});

	document
		.getElementById("productUtilityDecay")
		.addEventListener("input", (e) => {
			currentRequest.productUtilityDecay = e.target.value;
		});
	document
		.getElementById("moneyUtilityFunction")
		.addEventListener("input", (e) => {
			currentRequest.moneyUtilityFunction = e.target.value;
		});

	document
		.getElementById("normalizeProductUtility")
		.addEventListener("input", (e) => {
			currentRequest.normalizeProductUtility = e.target.checked;
		});

	document.getElementById("basePrice").addEventListener("input", (e) => {
		currentRequest.availableProducts[productSelector.value].basePrice =
			parseInt(e.target.value);
	});
	document.getElementById("max").addEventListener("input", (e) => {
		if (parseInt(e.target.value) > 25000) {
			e.target.value = 25000;
		}
		currentRequest.availableProducts[productSelector.value].maxScored =
			parseInt(e.target.value);
	});
	document.getElementById("minSeasons").addEventListener("input", (e) => {
		currentRequest.availableProducts[productSelector.value].minSeasons =
			parseInt(e.target.value);
	});
	document
		.getElementById("springHarvestable")
		.addEventListener("input", (e) => {
			if (e.target.checked) {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap |= 0b0001;
			} else {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap &= ~0b0001;
			}
		});
	document
		.getElementById("summerHarvestable")
		.addEventListener("input", (e) => {
			if (e.target.checked) {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap |= 0b0010;
			} else {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap &= ~0b0010;
			}
		});
	document
		.getElementById("fallHarvestable")
		.addEventListener("input", (e) => {
			if (e.target.checked) {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap |= 0b0100;
			} else {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap &= ~0b0100;
			}
		});
	document
		.getElementById("winterHarvestable")
		.addEventListener("input", (e) => {
			if (e.target.checked) {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap |= 0b1000;
			} else {
				currentRequest.availableProducts[
					productSelector.value
				].seasonsMap &= ~0b1000;
			}
		});

	let recipes = (await getDocs(collection(firestore, "recipes"))).docs.map(
		(doc) => doc.data(),
	);

	let productSelector = document.getElementById("productType");
	productSelector.value = "";
	let productProperties = document.getElementById("productProperties");
	productProperties.classList.add("!hidden");
	productSelector.addEventListener("input", (e) => {
		if (productSelector.value === "") {
			productProperties.classList.add("!hidden");
			return;
		}
		productProperties.classList.remove("!hidden");
		let typeDependent = [0, 1, 2, 6, 7, 8, 9, 10];
		if (currentRequest.availableProducts[productSelector.value].isCrop) {
			typeDependent.forEach((idx) => {
				productProperties.children[idx].classList.remove("!hidden");
			});
			productProperties.children[1].value =
				currentRequest.availableProducts[
					productSelector.value
				].basePrice;
			productProperties.children[7].value =
				currentRequest.availableProducts[
					productSelector.value
				].minSeasons;
			productProperties.children[10].children[0].checked =
				currentRequest.availableProducts[productSelector.value]
					.seasonsMap & 0b0001;
			productProperties.children[10].children[1].checked =
				currentRequest.availableProducts[productSelector.value]
					.seasonsMap & 0b0010;
			productProperties.children[10].children[2].checked =
				currentRequest.availableProducts[productSelector.value]
					.seasonsMap & 0b0100;
			productProperties.children[10].children[3].checked =
				currentRequest.availableProducts[productSelector.value]
					.seasonsMap & 0b1000;
		} else {
			typeDependent.forEach((idx) => {
				productProperties.children[idx].classList.add("!hidden");
			});
		}
		productProperties.children[4].value =
			currentRequest.availableProducts[productSelector.value].maxScored;
	});
	// Create the crop list
	let allCropsContainer = document.getElementById("allCrops");
	let cropListContainer = document.getElementById("cropList");
	let crops = {};
	let productOptions = {};
	await getDocs(collection(firestore, "productData")).then((snapshot) => {
		snapshot.docs.forEach((doc) => {
			let crop = doc.data();
			let option = document.createElement("option");
			option.value = doc.id;
			option.innerText = doc.id;
			option.classList.add("!hidden");
			productSelector.appendChild(option);
			productOptions[doc.id] = option;
			if (!crop.isCrop) return;
			crops[doc.id] = crop;
			let el1 = document.createElement("div");
			el1.innerText = doc.id;
			el1.dataset.crop = doc.id;
			allCropsContainer.appendChild(el1);
			let el2 = el1.cloneNode(true);
			el2.classList.add("!hidden");
			cropListContainer.appendChild(el2);

			el1.addEventListener("click", (e) => {
				el1.classList.toggle("!hidden");
				el2.classList.toggle("!hidden");
				option.classList.toggle("!hidden");
				currentRequest.availableProducts[doc.id] = {
					isCrop: true,
					basePrice: crop.defaultPrice,
					maxScored: crop.defaultMaxScored,
					minSeasons: crop.defaultMinSeasons,
					seasonsMap: crop.defaultSeasonsMap,
					efficiencyMin: crop.defaultEfficiencyMin,
					efficiencyMax: crop.defaultEfficiencyMax,
				};
				currentRequest = addProductDependencies(
					currentRequest,
					recipes,
					productData,
					productOptions,
				);
			});
			el2.addEventListener("click", (e) => {
				el1.classList.toggle("!hidden");
				el2.classList.toggle("!hidden");
				option.classList.toggle("!hidden");
				productProperties.classList.add("!hidden");
				let substituteFound = false;
				Array.from(productSelector.children).forEach((el) => {
					if (substituteFound) {
						return;
					}
					if (!el.classList.contains("!hidden")) {
						productSelector.value = el.value;
						substituteFound = true;
					}
				});
				if (!substituteFound) {
					productSelector.value = "";
				}
				delete currentRequest.availableProducts[doc.id];
				Object.keys(currentRequest.availableProducts).forEach(
					(product) => {
						if (!currentRequest.availableProducts[product].isCrop) {
							productOptions[product].classList.add("!hidden");
						}
					},
				);
				Object.keys(currentRequest.availableProducts).forEach(
					(product) => {
						if (!currentRequest.availableProducts[product].isCrop) {
							delete currentRequest.availableProducts[product];
						}
					},
				);
				currentRequest = addProductDependencies(
					currentRequest,
					recipes,
					productData,
					productOptions,
				);
			});
		});
	});
	productSelector.value = "";
	// document
	// 	.getElementById("useSpecialUpgrades")
	// 	.addEventListener("input", (e) => {
	// 		currentRequest.specialUpgradesEnabled = e.target.checked;
	// 	});
	let productData = {};
	(await getDocs(collection(firestore, "productData"))).docs.forEach(
		(doc) => {
			productData[doc.id] = doc.data();
		},
	);
	document
		.getElementById("submitNewGame")
		.addEventListener("click", async (e) => {
			window.clearInfoDialog();
			e.preventDefault();
			// add all products that could be created from crops
			fetch("https://api.crop-trade-sim.physictype.dev/createGame", {
				method: "POST",
				credentials: "include",
				body: JSON.stringify(currentRequest),
				headers: {
					"Content-type": "application/json; charset=UTF-8",
				},
			}).then(async (value) => {
				if (value.ok) {
					window.location.pathname = "/host/" + (await value.text());
				} else {
					window.sendInfoDialog(
						"error",
						"Could not create game.",
						false,
					);
				}
			});
		});
}
