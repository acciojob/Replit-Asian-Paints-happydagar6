//your JS code here. If required.
const changeBtn = document.getElementById("change_button");
const resetBtn = document.getElementById("reset_button");
const blockIdInput = document.getElementById("block_id");
const colorInput = document.getElementById("colour_id");

changeBtn.addEventListener("click", () => {
	const blockId = blockIdInput.value;
	const color = colorInput.value;

	// Reset all items to transparent
	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.setProperty('background-color', 'transparent', 'important');
	});

	// Apply selected color to selected block
	if (blockId) {
		const element = document.getElementById(blockId);
		if (element) {
			element.style.setProperty('background-color', color, 'important');
		}
	}
});

resetBtn.addEventListener("click", () => {
	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.setProperty('background-color', 'transparent', 'important');
	});
});