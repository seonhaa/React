export default function MyButton() {
  function handleClick() {
    alert('Button Clicked!');
  }
  return (
    <div>
      <h2>Welcome to React Study</h2>
      <button>I'm a Button.</button>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}
