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

export async function renderElement(container, args) {
	const htmlElement = html`<div class="pointer-none select-none">
		<div class="flex gap-3">
			<div>Game ID <span id="gameId" class="select-all"></span></div>

			<div><button id="startButton">Start Game!</button></div>
		</div>
		<div class="w-100 items-center justify-center border-2 text-center">
			<h3>Leaderboard</h3>
			<table id="leaderboard" class="table w-full text-center"></table>
		</div>
	</div>`;
	window.addEventListener("contextmenu", function (e) {
		e.preventDefault();
	});
	render(htmlElement, container);
	document.getElementById("gameId").innerText = args["gameId"];
	document.getElementById("startButton").addEventListener("click", (e) => {
		fetch("https://api.crop-trade-sim.physictype.dev/startGame", {
			method: "POST",
			credentials: "include",
			body: JSON.stringify({
				gameId: args["gameId"],
			}),
			headers: {
				"Content-type": "application/json; charset=UTF-8",
			},
		});
	});
	let playerElements = {};
	let gameData = await getDoc(doc(firestore, "games", args["gameId"]));
	if (!gameData.exists()) {
		window.sendInfoDialog("error", "Game not found.", true);
		location.pathname = "/";
		return;
	}
	if (gameData.data().host != args["playerId"]) {
		window.sendInfoDialog(
			"error",
			"You are not the host of this game.",
			true,
		);
		location.pathname = "/";
		return;
	}
	let playersRef = collection(firestore, "games", args["gameId"], "players");
	let leaderboard = document.getElementById("leaderboard");
	let idx = 1;
	(await getDocs(playersRef)).forEach((doc) => {
		let el = document.createElement("tr");
		// let place = document.createElement("td");
		// place.innerText = idx;
		let nickname = document.createElement("td");
		nickname.innerText = doc.data().nickname;
		let score = document.createElement("td");
		score.innerText = doc.data().utility;
		// el.appendChild(place);
		el.appendChild(nickname);
		el.appendChild(score);
		playerElements[doc.id] = el;
		leaderboard.appendChild(el);
		idx++;
	});
	onSnapshot(playersRef, (snapshot) => {
		console.log("erm");
		snapshot.docs.forEach((doc) => {
			let playerData = doc.data();
			// console.log(doc.id, score);
			if (!(doc.id in playerElements)) {
				let el = document.createElement("tr");
				let nickname = document.createElement("td");
				nickname.innerText = playerData.nickname;
				let score = document.createElement("td");
				el.appendChild(nickname);
				el.appendChild(score);
				playerElements[doc.id] = el;
			}
			playerElements[doc.id].children[1].innerText =
				playerData.utility.toFixed(3);
		});
		let playerIds = snapshot.docs.map((doc) => doc.id);
		Object.keys(playerElements).forEach((id) => {
			if (!playerIds.includes(id)) {
				console.log("??");
				delete playerElements[id];
			}
		});
		let elementsArray = Object.values(playerElements);
		elementsArray.sort((a, b) => {
			console.log(
				parseInt(a.children[1].innerText),
				"<",
				parseInt(b.children[1].innerText),
			);
			return (
				parseInt(b.children[1].innerText) -
				parseInt(a.children[1].innerText)
			);
		});
		Array.from(leaderboard.children).forEach((child) => {
			leaderboard.removeChild(child);
		});
		elementsArray.forEach((element) => {
			leaderboard.appendChild(element);
		});
	});
}
