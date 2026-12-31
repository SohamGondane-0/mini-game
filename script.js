var board = ['', '', '', '', '', '', '', '', ''];
var turn = 'X';
var over = false;

var lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

var boardEl = document.getElementById('board');
var statusEl = document.getElementById('status');
var cells = [];

for (var i = 0; i < 9; i++) {
    var b = document.createElement('button');

    b.className = 'cell';
    b.setAttribute('aria-label', 'Cell ' + (i + 1));
    b.setAttribute('data-i', i);
    b.onclick = onCellClick;

    boardEl.appendChild(b);
    cells.push(b);
}

function onCellClick() {

    var i = parseInt(this.getAttribute('data-i'), 10);

    if (over || board[i] !== '') return;

    board[i] = turn;

    this.textContent = turn;
    this.className = 'cell ' + turn.toLowerCase();

    var win = findWin();

    if (win) {

        over = true;

        for (var k = 0; k < 3; k++) {
            cells[win[k]].classList.add('win');
        }

        statusEl.textContent = 'Player ' + turn + ' wins!';

    } else if (board.indexOf('') === -1) {

        over = true;
        statusEl.textContent = 'It is a draw.';

    } else {

        turn = (turn === 'X') ? 'O' : 'X';

        statusEl.textContent = 'Player ' + turn + ' to play';
    }
}

function findWin() {

    for (var n = 0; n < lines.length; n++) {

        var a = lines[n][0];
        var b = lines[n][1];
        var c = lines[n][2];

        if (
            board[a] !== '' &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return lines[n];
        }
    }

    return null;
}

function reset() {

    board = ['', '', '', '', '', '', '', '', ''];

    turn = 'X';
    over = false;

    for (var i = 0; i < 9; i++) {
        cells[i].textContent = '';
        cells[i].className = 'cell';
    }

    statusEl.textContent = 'Player X to play';
}

document.getElementById('reset').onclick = reset;