import "./TopNavbar.css";

export default function TopNavbar() {
  return (
    <div className="topbar">
      <div className="left">
        <span className="model">ChatGPT 5.2 ⌄</span>
      </div>

      <div className="right">
        <span className="icon">⟳</span>
        <span className="icon">👤</span>
      </div>
    </div>
  );
}
