import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <button className="new-chat">＋ New chat</button>
      </div>

      <div className="sidebar-menu">
        <div className="menu-item">🔍 Search chats</div>
        <div className="menu-item">🖼 Images</div>
        <div className="menu-item">🧩 Apps</div>
        <div className="menu-item">⚡ Codex</div>
        <div className="menu-item">📁 Projects</div>
      </div>

      <div className="sidebar-chats">
        <p className="section-title">Your chats</p>
        <div className="chat-item active">React chat layout</div>
        <div className="chat-item">Redux setup guide</div>
        <div className="chat-item">Dummy API project</div>
      </div>

      <div className="sidebar-footer">
        <div className="profile">👤 Ankit Yadav</div>
      </div>
    </div>
  );
}
