export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-in">
        <strong>TibaBook</strong>
        <span className="muted">Book hospital appointments online. Your details are used only for your appointment booking.</span>
        <span className="muted">© {new Date().getFullYear()} TibaBook</span>
      </div>
    </footer>
  );
}
