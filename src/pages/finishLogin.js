import htm from "htm";
import { h, render } from "preact";
const html = htm.bind(h);
import { firebaseApp, firebaseAuth } from "../firebase.js";
import { signInWithEmailLink } from "firebase/auth";

export async function renderElement(container, args) {
	const email = localStorage.getItem("email");
	const result = await signInWithEmailLink(
		firebaseAuth,
		email,
		window.location.href,
	);
	console.log("loading idToken");
	const idToken = await result.user.getIdToken(true);
	console.log("idToken loaded, fetching sessionLogin");
	await fetch(
		"https://crop-trade-sim-7a47a59e19f1.herokuapp.com/sessionLogin",
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ idToken }),
			credentials: "include",
		},
	);
	console.log("sessionLogin fetched");
	window.location.replace("/");
	window.localStorage.setItem("userId", result.user.uid);
}
