//your JS code here. If required.
const changeBtn = document.getElementById("change_button");
const resetBtn = document.getElementById("reset_button");
const blockIdInput = document.getElementById("block_id");
const colorInput = document.getElementById("colour_id");

changeBtn.addEventListener("click", () => {
	const blockId = blockIdInput.value;
	const color = colorInput.value;

    // Check if blockId is between 1 and 9
    if (!blockId || blockId < 1 || blockId > 9) {
        alert("Please enter a valid block ID (1-9)");
        return;
    }

	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.setProperty('background-color', 'transparent', 'important');
	});

	document.getElementById(blockId).style.setProperty('background-color', color, 'important');
	blockIdInput.value = "";
});

resetBtn.addEventListener("click", () => {
	document.querySelectorAll(".grid-item").forEach(item => {
		item.style.setProperty('background-color', 'transparent', 'important');
	});
	blockIdInput.value = "";
});