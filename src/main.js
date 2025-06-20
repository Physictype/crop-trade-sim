import { render } from "preact";
const routes = {
	"/login": () => import("/pages/login.js"),
	"/": () => import("/pages/home.js"),
	"/game": () => import("/pages/game.js"),
	"/404": () => import("/pages/404.js"),
	"/finishLogin": () => import("/pages/finishLogin.js"),
	"/host": () => import("/pages/host.js"),
	// "/home": () => import("/pages/finishLogin.js"),
	// "/dashboard": () => import("./pages/dashboard.js"),
	// "/verify": () => import("./pages/verify.js"),
};
let dialog = { visible: false };
let dialogElement = document.getElementById("infoDialog");
function reloadDialog() {
	if (!dialog.visible) return;
	dialogElement.classList.remove("hidden");
	dialogElement.innerText = dialog.msg;
}
async function loadRoute() {
	const path = location.pathname.substring(15);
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
	const module = await route();
	module.renderElement(document.getElementById("app"), args);
	reloadDialog();
}
window.sendInfoDialog = (type, msg) => {
	dialog.type = type;
	dialog.msg = msg;
	dialog.visible = true;
	reloadDialog();
};

window.addEventListener("hashchange", loadRoute);
window.addEventListener("load", loadRoute);
fetch("https://crop-trade-sim-7a47a59e19f1.herokuapp.com/authenticated", {
	method: "GET",
	credentials: "include",
	headers: {
		"Content-type": "application/json; charset=UTF-8",
	},
}).then((value) => {
	if (value.ok) {
		if (
			location.pathname == "/crop-trade-sim/login" ||
			location.pathname == "/crop-trade-sim/finishLogin"
		) {
			window.location.replace("/crop-trade-sim/");
		}
	} else {
		if (
			location.pathname != "/crop-trade-sim/login" &&
			location.pathname != "/crop-trade-sim/finishLogin"
		) {
			window.location.replace("/crop-trade-sim/login");
		}
	}
});
