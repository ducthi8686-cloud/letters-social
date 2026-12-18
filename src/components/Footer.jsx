import { useRef, useState } from "react";

function Footer() {
  const feedbackRef = useRef(null);
  const [notice, setNotice] = useState("");

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const rawValue = feedbackRef.current.value.trim();

    if (!rawValue) {
      setNotice("Vui lòng nhập góp ý trước khi gửi.");
      return;
    }

    setNotice(`Đã ghi nhận góp ý: "${rawValue}"`);
    feedbackRef.current.value = "";
  }

  return (
    <footer className="footer">
      <p>© 2026 | Letters Social Mini</p>
      <form onSubmit={handleFeedbackSubmit} style={{ marginTop: "10px" }}>
        <input
          ref={feedbackRef}
          type="text"
          placeholder="Góp ý nhanh cho lớp học..."
          style={{
            padding: "8px 10px",
            borderRadius: "6px",
            border: "1px solid #94a3b8",
            marginRight: "8px",
          }}
        />
        <button type="submit">Gửi góp ý</button>
      </form>
      {notice && <p style={{ fontSize: "13px", marginTop: "8px" }}>{notice}</p>}
    </footer>
  );
}

export default Footer;
