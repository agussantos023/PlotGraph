import libraryHtml from "./library.html?raw";
import { navigate } from "../../router";

export function renderLibrary(container: HTMLElement): void {
	container.innerHTML = libraryHtml;

	const openBookBtn = container.querySelector<HTMLButtonElement>("[data-book-id]");

	openBookBtn?.addEventListener("click", () => {
		const bookId = openBookBtn.dataset.bookId;
		if (bookId) {
			navigate(`/panel/${encodeURIComponent(bookId)}`);
		}
	});
}
