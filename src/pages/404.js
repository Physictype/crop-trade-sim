import htm from "htm";
import { h, render } from "preact";
const html = htm.bind(h);
import { firebaseApp, firebaseAuth } from "../firebase.js";
import { sendSignInLinkToEmail } from "firebase/auth";

export function renderElement(container,args) {
	const htmlElement = html` <div>Error 404! You shouldn't need to manually type the URL, so click <u id="returnButton">here</u> to return to the main page.</div>`;
	render(htmlElement, container);
	document.getElementById("returnButton").addEventListener("click", function () {
		window.location.replace("/");
	})
}
