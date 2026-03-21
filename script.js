//your JS code here. If required.
const changeBtn = document.getElementById("change_button");
const resetBtn = document.getElementById("reset_button");
const blockIdInput = document.getElementById("block_id");
const colorInput = document.getElementById("colour_id");

changeBtn.addEventListener("click", () => {
	const blockId = blockIdInput.value;
	const color = colorInput.value;

	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.backgroundColor = "transparent";
	});

	document.getElementById(blockId).style.backgroundColor = color;
	blockIdInput.value = "";
});

resetBtn.addEventListener("click", () => {
	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.backgroundColor = "transparent";
	});
	blockIdInput.value = "";
});