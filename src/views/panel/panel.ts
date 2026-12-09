import panelHtml from "./panel.html?raw";
import { navigate } from "../../router";

export function renderPanel(container: HTMLElement, bookId: string): void {
	container.innerHTML = panelHtml;

	const bookIdEl = container.querySelector<HTMLElement>("#panel-book-id");
	if (bookIdEl) bookIdEl.textContent = bookId;

	const backBtn = container.querySelector<HTMLButtonElement>("#back-to-library");
	backBtn?.addEventListener("click", () => {
		navigate("/library");
	});
}
