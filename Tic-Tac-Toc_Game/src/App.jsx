import { useState } from 'react';
import './App.css';

// App.jsx
useState;

// 게임판
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}
// 게임 결과 발표
function calculateWinner(square) {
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

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]; // lines의 i번째 인덱스의 값을 각각 저장

    // 칸에 들어가 있는 값이 같을 때
    if (square[a] && square[a] === square[b] && square[a] === square[c]) {
      return square[a];
    }
  }
  return null;
}

export default function Board() {
  // xIsNext: 현재 X 차례인지 확인하는 상태값 (초기값 true)
  // setXIsNext: xIsNext 값을 변경하는 함수
  const [xIsNext, setXIsNext] = useState(true);

  // 게임의 상태를 각 컴포넌트가 아닌 부모 컴포넌트에 저장하기 위한 코드
  const [square, setSquare] = useState(Array(9).fill(null));

  // i번째 칸 클릭 시 실행되는 함수
  function handleClick(i) {
    // square[i]에 이미 'X' 또는 'O'가 들어 있다면 함수를 바로 종료합니다.
    // 빙고 완성 시 조기 종료
    if (square[i] || calculateWinner(square)) {
      return;
    }

    const nextSquare = square.slice();
    if (xIsNext) {
      nextSquare[i] = 'X';
    } else {
      nextSquare[i] = 'O';
    }
    setSquare(nextSquare);
    setXIsNext(!xIsNext);
  }

  // 다음 플레이어 & 결과 표시 코드
  const winner = calculateWinner(square);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next Player:' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={square[0]} onSquareClick={() => handleClick(0)} />
        <Square value={square[1]} onSquareClick={() => handleClick(1)} />
        <Square value={square[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={square[3]} onSquareClick={() => handleClick(3)} />
        <Square value={square[4]} onSquareClick={() => handleClick(4)} />
        <Square value={square[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={square[6]} onSquareClick={() => handleClick(6)} />
        <Square value={square[7]} onSquareClick={() => handleClick(7)} />
        <Square value={square[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}
