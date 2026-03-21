//your JS code here. If required.
const changeBtn = document.getElementById("change_button");
const resetBtn = document.getElementById("Reset");
const blockIdInput = document.getElementById("block_id");
const colorInput = document.getElementById("colour_id");

changeBtn.addEventListener("click", () => {
	const blockId = blockIdInput.value.trim();
	const color = colorInput.value.trim();

	// Reset all items to transparent
	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.backgroundColor = "transparent";
	});

	const selectedBlock = document.getElementById(blockId);
	if (selectedBlock && color) {
		selectedBlock.style.backgroundColor = color;
	}
});

resetBtn.addEventListener("click", () => {
	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.backgroundColor = "transparent";
	});
});