const msg = document.querySelector("p");
const squares = document.querySelectorAll("button.square");
const restart = document.querySelector("#restart");
// 0  1  2
// 3  4  5
// 6  7  8
const lines = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
];
const players = ["X", "O"];
let curr_player_idx = 0;

msg.textContent = `${players[curr_player_idx]}'s turn`;

squares.forEach((sq) => {
	sq.addEventListener("click", () => {
		if (sq.textContent !== "") return;

		sq.textContent = players[curr_player_idx];
		sq.disabled = true;

		if (
			lines.some(
				([a, b, c]) =>
					squares[a].textContent === players[curr_player_idx] &&
					squares[b].textContent === players[curr_player_idx] &&
					squares[c].textContent === players[curr_player_idx],
			)
		) {
			msg.textContent = `${players[curr_player_idx]} wins!`;
			squares.forEach((sq) => (sq.disabled = true));
			return;
		}

		if ([...squares].every((sq) => sq.textContent !== "")) {
			msg.textContent = "It's a draw!";
			return;
		}

		curr_player_idx = (curr_player_idx + 1) % players.length;
		msg.textContent = `${players[curr_player_idx]}'s turn`;
	});
});

restart.addEventListener("click", () => {
	curr_player_idx = 0;

	squares.forEach((sq) => {
		sq.textContent = "";
		sq.disabled = false;
	});

	msg.textContent = `${players[curr_player_idx]}'s turn`;
});
