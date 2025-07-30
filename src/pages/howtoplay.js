import htm from "htm";
import { h, render } from "preact";
const html = htm.bind(h);

export async function renderElement(container, args) {
	const htmlElement = html`<div
		class="pointer-none flex flex-col items-center select-none"
	>
		<div>
			<h3>Step 1. Buy seeds!</h3>
		</div>
        <div class="flex items-center">
            
            <h3>Step 2. Plant seeds!</h3>
            
        </div>
	</div>`;
	window.addEventListener("contextmenu", function (e) {
		e.preventDefault();
	});
	render(htmlElement, container);
}
