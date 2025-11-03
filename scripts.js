let selectedpicks = 0;

function autoPick() {

}

function addSelection(clickId) {
    const team = document.getElementById(clickId);
    let valueId = team.getAttribute("value");

    if (valueId == 0) {
        document.getElementById(clickId).style.backgroundColor = "lightgreen";
        team.setAttribute("value", "1");
        selectedpicks++;
        console.log(selectedpicks);
    } else {
        document.getElementById(clickId).style.backgroundColor = "white";
        team.setAttribute("value", "0");
        selectedpicks--;
        console.log(selectedpicks);
    }
}

function removeSelection(clickId) {
    const team = document.getElementById(clickId);
    let valueId = team.getAttribute("value");

    if (valueId == 1) {
        document.getElementById(clickId).style.backgroundColor = "white";
        team.setAttribute("value", "0");
        selectedpicks--;
        console.log(selectedpicks);
    }
}

function maxElement(clickId) {
    const maxpicks = 16;
    if (selectedpicks < maxpicks) {
        addSelection(clickId);
    } else {
        removeSelection(clickId);
    }
}

function clearSelection() {
    const selectors = document.querySelectorAll(".selector");
    selectors.forEach(th => {
        th.setAttribute('value', '0');
        th.style.backgroundColor = "white";
    });
    selectedpicks = 0;
    console.log(selectedpicks);
}