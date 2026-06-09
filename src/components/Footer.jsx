import React, { useState } from "react";

export default function Footer() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    address: "",
    message: "",
  });

  const phoneNumber = "917320833655";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const msg = `Hi, I'm ${form.name} from ${form.address}. ${form.message}`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;

    window.open(url, "_blank");
    setOpen(false);
    setForm({ name: "", address: "", message: "" });
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* LEFT */}
        <div>
          <div style={styles.name}>Raju Kumar</div>
          <div style={styles.sub}>
            Sales Professional · Entrepreneur · IT Solution
          </div>
        </div>

        {/* ICONS */}
        <div style={styles.iconRow}>

          {/* EMAIL */}
          <a href="mailto:rajusinghd0001@gmail.com" style={styles.icon}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>

          {/* PHONE */}
          <a href="tel:+917320833655" style={styles.icon}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M6.6 10.8c1.6 3.1 4.5 5 7.8 5l2.4-2.4c.3-.3.8-.4 1.2-.2 1 .4 2 .7 3.1.7.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.3 21 3 13.7 3 4c0-.6.4-1 1-1h3.7c.6 0 1 .4 1 1 0 1.1.2 2.1.7 3.1.1.4 0 .9-.3 1.2L6.6 10.8z" />
            </svg>
          </a>

          {/* WHATSAPP */}
          <button onClick={() => setOpen(true)} style={styles.whatsapp}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
              <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.2 14.3c-.2.6-1.2 1.2-1.7 1.3-.5.1-1.2.1-2-.2-3.2-1.3-5.2-4.5-5.4-4.7-.2-.2-1.3-1.7-1.3-3.3 0-1.6.8-2.4 1.1-2.7.3-.3.6-.3.8-.3h.6c.2 0 .5-.1.7.5.3.6 1 2.2 1.1 2.4.1.2.1.5 0 .7-.1.2-.2.3-.4.5-.2.2-.4.4-.2.7.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.3 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.8.8 2.1 1 .3.1.5.2.6.3.1.1.1.6-.1 1.2z" />
            </svg>
          </button>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/rajukumar7320/"
            target="_blank"
            rel="noreferrer"
            style={styles.icon}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0H12v2.2h.1c.6-1.1 2.1-2.2 4.3-2.2 4.6 0 5.4 3 5.4 6.9V24h-5v-7.5c0-1.8 0-4.1-2.5-4.1s-2.9 2-2.9 4V24h-5V8z" />
            </svg>
          </a>

        </div>

        <div style={styles.line} />

        <div style={styles.copy}>
          © {new Date().getFullYear()} Raju Kumar · Patna, Bihar, India
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3>WhatsApp Contact</h3>

            <form onSubmit={handleSubmit}>
              <input name="name" placeholder="Name" onChange={handleChange} style={styles.input} required />
              <input name="address" placeholder="Address" onChange={handleChange} style={styles.input} required />
              <textarea name="message" placeholder="Message" onChange={handleChange} style={styles.input} required />

              <button type="submit" style={styles.submit}>
                Send
              </button>
            </form>

            <button onClick={() => setOpen(false)} style={styles.close}>
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

/* STYLES */
const styles = {
  footer: {
    background: "#1d1d1f",
    color: "white",
    padding: "48px 24px",
  },
  container: {
    maxWidth: 960,
    margin: "auto",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 24,
    alignItems: "center",
  },
  name: {
    fontSize: 22,
    fontFamily: "serif",
  },
  sub: {
    fontSize: 13,
    opacity: 0.6,
  },
  iconRow: {
    display: "flex",
    gap: 14,
    alignItems: "center",
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },
  whatsapp: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "#25D366",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },
  line: {
    width: "100%",
    height: 1,
    background: "rgba(255,255,255,0.08)",
  },
  copy: {
    width: "100%",
    textAlign: "center",
    fontSize: 13,
    opacity: 0.5,
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modal: {
    background: "#fff",
    color: "#000",
    padding: 20,
    borderRadius: 12,
    width: 320,
  },
  input: {
    width: "100%",
    padding: 8,
    marginTop: 8,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  submit: {
    width: "100%",
    padding: 10,
    marginTop: 10,
    background: "#25D366",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  close: {
    width: "100%",
    marginTop: 8,
    padding: 8,
  },
};