function setupGameUI(p1Board, p2Board) {
    const body = document.querySelector("body")
    body.style.flexDirection = "row";
    body.style.backgroundColor = "white";
    body.style.padding = "0";
    body.style.gap = "0";

    const p1Side = document.createElement("div");
    p1Side.classList.add("player-container");
    p1Side.classList.add("player")
    p1Side.innerHTML = `
            <div class="banner">Your Side</div>
    `
    p1Side.appendChild(p1Board);
    body.appendChild(p1Side);

    const p2Side = document.createElement("div");
    p2Side.classList.add("player-container");
    p2Side.classList.add("opponent");
    p2Side.innerHTML = `  
            <div class="banner">Opponent</div>
    `

    p2Side.appendChild(p2Board);
    body.appendChild(p2Side);
}

export default setupGameUI;