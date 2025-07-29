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
	const htmlElement = html`<div
			class="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/20"
			id="newGameOverlay"
		>
			<div
				class="flex flex-col h-min w-72 gap-2 overflow-y-auto rounded-2xl bg-white p-6 opacity-100 items-center shadow-lg"
			>
            <input type="number" id="gameId" placeholder="Game ID" class="hide-nums text-center"></input>
            <input type="text" id="nickname" placeholder="Nickname" class="text-center"></input>
            <button id="joinButton">Join Game</button></div>
	</div>`;
	window.addEventListener("contextmenu", function (e) {
		e.preventDefault();
	});
	render(htmlElement, container);
	document.getElementById("joinButton").addEventListener("click", (e) => {
		window.clearInfoDialog();
		fetch("https://api.crop-trade-sim.physictype.dev/joinGame", {
			method: "POST",
			credentials: "include",
			body: JSON.stringify({
				gameId: document.getElementById("gameId").value,
				nickname: document.getElementById("nickname").value,
			}),
			headers: {
				"Content-type": "application/json; charset=UTF-8",
			},
		}).then(async (value) => {
			let msg = await value.text();
			if (msg == "Game already started.") {
				window.sendInfoDialog(
					"error",
					"That game has already started.",
					false,
				);
				return;
			}
			if (msg == "Invalid game ID.") {
				window.sendInfoDialog("error", "Invalid game ID.", false);
				return;
			}
			if (msg == "Game does not exist.") {
				console.log("what");
				window.sendInfoDialog(
					"error",
					"That game does not exist.",
					false,
				);
				return;
			}
			window.location.pathname =
				"/game/" + document.getElementById("gameId").value;
		});
	});
}
