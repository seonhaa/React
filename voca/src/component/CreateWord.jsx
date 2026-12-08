import { useRef, useState } from "react";
import useFetch from "../hooks/useFetch";
import { useHistory } from "react-router-dom";

export default function CreateWord() {
  const days = useFetch("http://localhost:3001/days");
  const history = useHistory();
  const [isLoading, setIsLoading] = useState(false);
  const engRef = useRef(null);
  const korRef = useRef(null);
  const dayRef = useRef(null);

  function onSubmit(event) {
    event.preventDefault();

    if (isLoading || !dayRef.current || !korRef.current || !engRef.current) {
      return;
    }

    setIsLoading(true);
    const day = dayRef.current.value;

    fetch("http://localhost:3001/words/", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        eng: engRef.current.value,
        kor: korRef.current.value,
        day,
        isDone: false,
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }
        alert("생성되었습니다!");
        history.push(`/day/${day}`);
      })
      .catch((error) => {
        console.error("Unable to create word:", error);
        alert("단어를 저장하지 못했습니다. 다시 시도해 주세요.");
      })
      .finally(() => setIsLoading(false));
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="input_area">
        <label>Eng</label>
        <input type="text" placeholder="computer" ref={engRef} />
        <label>Kor</label>
        <input type="text" placeholder="컴퓨터" ref={korRef} />
      </div>
      <div className="input_area">
        <label>Day</label>
        <select ref={dayRef}>
          {days.map((day) => (
            <option key={day.id} value={day.day}>
              {day.day}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" disabled={isLoading} style={{ opacity: isLoading ? 0.3 : 1 }}>
        {isLoading ? "Saving..." : "저장"}
      </button>
    </form>
  );
}
