import { render } from "preact";
const routes = {
	"/login": () => import("/pages/login.js"),
	"/": () => import("/pages/home.js"),
	"/game": () => import("/pages/game.js"),
	"/404": () => import("/pages/404.js"),
	"/finishLogin": () => import("/pages/finishLogin.js"),
	"/host": () => import("/pages/host.js"),
	"/join": () => import("/pages/join.js"),
	// "/home": () => import("/pages/finishLogin.js"),
	// "/dashboard": () => import("./pages/dashboard.js"),
	// "/verify": () => import("./pages/verify.js"),
};
let dialogElement = document.getElementById("infoDialog");

function reloadDialog() {
	if (!parseInt(window.localStorage.getItem("dialogVisible"))) {
		dialogElement.classList.add("!hidden");
		return;
	}
	dialogElement.classList.remove("!hidden");
	let type = window.localStorage.getItem("dialogType");
	if (type == "error") {
		dialogElement.style.backgroundColor = "var(--color-red-500)";
	} else {
		dialogElement.style.backgroundColor = "var(--color-blue-400)";
	}
	console.log("e?");
	dialogElement.innerText = window.localStorage.getItem("dialogMessage");
}
async function loadRoute() {
	console.log("ia");
	const path = location.pathname;
	console.log(path);
	var route;
	var args = {};
	args["playerId"] = window.localStorage.getItem("userId") || null;
	if (path.includes("game")) {
		route = routes["/game"];
		args["gameId"] = path.substring(6);
	} else {
		route = routes[path] || routes["/404"];
	}
	if (path.includes("host")) {
		route = routes["/host"];
		args["gameId"] = path.substring(6);
	}
	if (parseInt(window.localStorage.getItem("dialogSeen"))) {
		window.localStorage.setItem("dialogVisible", 0);
	} else {
		window.localStorage.setItem("dialogSeen", 1);
	}
	const module = await route();
	module.renderElement(document.getElementById("app"), args);
	reloadDialog();
}
window.sendInfoDialog = (type, msg, persistent) => {
	window.localStorage.setItem("dialogMessage", msg);
	window.localStorage.setItem("dialogType", type);
	window.localStorage.setItem("dialogVisible", 1);
	window.localStorage.setItem("dialogSeen", 1 - persistent);
	reloadDialog();
};
window.clearInfoDialog = () => {
	window.localStorage.setItem("dialogVisible", 0);
	window.localStorage.setItem("dialogSeen", 1);
	reloadDialog();
};
if (!parseInt(window.localStorage.getItem("unfinishedDialogShown"))) {
	window.localStorage.setItem("unfinishedDialogShown", 1);
	window.sendInfoDialog(
		"info",
		"This is an so far unfinished game. Please forgive any mistakes or visual issues.",
	);
}

window.addEventListener("hashchange", loadRoute);
window.addEventListener("load", loadRoute);
fetch("https://api.crop-trade-sim.physictype.dev/authenticated", {
	method: "GET",
	credentials: "include",
	headers: {
		"Content-type": "application/json; charset=UTF-8",
	},
}).then((value) => {
	console.log(value);
	if (value.ok) {
		if (
			location.pathname == "/login" ||
			location.pathname == "/finishLogin"
		) {
			window.location.replace("/");
		}
	} else {
		if (
			location.pathname != "/login" &&
			location.pathname != "/finishLogin"
		) {
			window.location.replace("/login");
		}
	}
});
