
export type RouteMatch =
	| { view: "library" }
	| { view: "panel"; bookId: string };


export type ViewRenderers = {
	library: (container: HTMLElement) => void;
	panel: (container: HTMLElement, bookId: string) => void;
};


// Convierte "#/panel/libro-1" -> "/panel/libro-1" o "" -> "/library"
export function parseRoute(hash: string): RouteMatch {
	const path = hash.replace(/^#/, '') || "/library";

	if (path.startsWith("/panel/")) {
		const rawBookId = path.slice("/panel/".length);

		const bookId = decodeURIComponent(rawBookId).trim();

		if (bookId) return { view: "panel", bookId };

	}

	return { view: "library" };
}



// Si el hash no es una ruta válida (por ejemplo está vacío o es "#/otra-cosa"),
// forzamos "#/library" para tener un punto de partida único en la URL.
export function ensureDefaultRoute(): RouteMatch {
	const route = parseRoute(window.location.hash);

	if (route.view === "library" && window.location.hash !== "#/library") {
		window.location.hash = "/library";
	}

	return route;
}

//Configura que el enlace empiece por "/" y se lo pasa al location
export function navigate(path: string): void {

	window.location.hash = path;

}

export function renderRoute(
	container: HTMLElement,
	route: RouteMatch,
	views: ViewRenderers,
): void {
	container.innerHTML = "";

	route.view === "library"
		? views.library(container)
		: views.panel(container, route.bookId)

}

export function startRouter(
	container: HTMLElement,
	views: ViewRenderers,
): () => void {
	const syncRoute = () => {
		renderRoute(container, ensureDefaultRoute(), views);
	};

	syncRoute();
	window.addEventListener("hashchange", syncRoute);

	return () => {
		window.removeEventListener("hashchange", syncRoute);
	};
}

