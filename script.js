const msg = document.querySelector("p");
const squares = document.querySelectorAll("button.square");
const restart = document.querySelector("button#restart");

const players = ["X", "O"];
let curr_player_idx = 0;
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

msg.textContent = `${players[curr_player_idx]}'s turn`;

squares.forEach((sq) => {
	sq.addEventListener("click", () => {
		if (sq.textContent !== "") return;

		sq.textContent = players[curr_player_idx];
		sq.disabled = true;

		const strike = lines.find(
			([i, j, k]) =>
				squares[i].textContent === players[curr_player_idx] &&
				squares[j].textContent === players[curr_player_idx] &&
				squares[k].textContent === players[curr_player_idx],
		);

		if (strike) {
			msg.textContent = `${players[curr_player_idx]} wins!`;

			strike.forEach((idx) => {
				squares[idx].classList.add("strike");
			});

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
	msg.textContent = `${players[curr_player_idx]}'s turn`;

	squares.forEach((sq) => {
		sq.textContent = "";
		sq.classList.remove("strike");
		sq.disabled = false;
	});
});
