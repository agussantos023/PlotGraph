import { startRouter } from "./router";
import { renderLibrary } from "./views/library/library";
import { renderPanel } from "./views/panel/panel";

const appEl = document.querySelector<HTMLElement>("#app");

if (!appEl) {
	throw new Error("No se encontró el contenedor #app en index.html");
}

window.addEventListener("DOMContentLoaded", () => {
	startRouter(appEl, {
		library: renderLibrary,
		panel: renderPanel,
	});
});
