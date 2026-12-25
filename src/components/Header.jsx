function Header({ darkMode, onToggleDarkMode }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div>
          <h1>Letters Social Mini</h1>
          <p>Bảng tin lớp Ứng dụng Web</p>
        </div>
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleDarkMode}
          aria-label="Chuyển chế độ sáng tối"
        >
          {darkMode ? "☀️ Sáng" : "🌙 Tối"}
        </button>
      </div>
    </header>
  );
}

export default Header;
