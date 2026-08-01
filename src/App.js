import "./style.css";
function App() {
  return (
    <header className="header">
      <div className="logo">
        <img src="logo.png" height="68" width="68" alt="Logo" />
        <h1>TODAY I LEARN</h1>
      </div>
      <button className="btn btn-large btn-open">Share a fact</button>
    </header>
  );
}
export default App;
