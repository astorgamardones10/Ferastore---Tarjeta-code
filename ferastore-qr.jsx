import { useState, useRef } from "react";

const DEFAULT_URL = "https://tu-url-aqui.com/tarjeta";

export default function App() {
  const [url, setUrl] = useState(DEFAULT_URL);
  const [inputUrl, setInputUrl] = useState(DEFAULT_URL);
  const [view, setView] = useState("edit"); // edit | preview
  const printRef = useRef(null);

  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(url)}&color=1c1007&bgcolor=f5f0e8&format=png&margin=10`;

  const handleSave = () => {
    if (!inputUrl.trim()) return;
    setUrl(inputUrl.trim());
    setView("preview");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@400;500;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; }

        @media print {
          body * { visibility: hidden !important; }
          #print-area, #print-area * { visibility: visible !important; }
          #print-area {
            position: fixed !important;
            inset: 0 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            background: white !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #0f0a00 0%, #1c1007 40%, #0a1628 100%)",
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "flex-start", padding: "28px 16px",
        fontFamily: "'DM Sans', sans-serif",
      }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28, width: "100%", maxWidth: 480 }} className="no-print">
          <p style={{ color: "#d97706", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 800, marginBottom: 6 }}>
            Ferastore · Diseño Creativo
          </p>
          <h1 style={{ color: "#f5f0e8", fontSize: 26, fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}>
            Código QR — Tarjeta de Fidelización
          </h1>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, background: "rgba(255,255,255,0.05)", borderRadius: 12,
          padding: 4, marginBottom: 24, width: "100%", maxWidth: 480,
        }} className="no-print">
          {["edit", "preview"].map(tab => (
            <button key={tab} onClick={() => setView(tab)} style={{
              flex: 1, padding: "10px 0", borderRadius: 9, border: "none", cursor: "pointer",
              background: view === tab ? "#f5f0e8" : "transparent",
              color: view === tab ? "#1c1007" : "#57534e",
              fontWeight: 800, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
            }}>
              {tab === "edit" ? "⚙️  Configurar URL" : "🖨️  Vista previa"}
            </button>
          ))}
        </div>

        {/* EDIT VIEW */}
        {view === "edit" && (
          <div style={{
            background: "#f5f0e8", borderRadius: 22, padding: 28,
            width: "100%", maxWidth: 480,
            boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          }} className="no-print">
            <h3 style={{ color: "#1c1007", fontFamily: "'Cormorant Garamond', serif", fontSize: 20, marginBottom: 6 }}>
              URL de la tarjeta digital
            </h3>
            <p style={{ color: "#78716c", fontSize: 13, marginBottom: 20, lineHeight: 1.6 }}>
              Pega aquí la URL donde esté alojada la tarjeta de fidelización. 
              El QR apuntará directamente a esa dirección.
            </p>

            <label style={{ fontSize: 11, fontWeight: 800, color: "#78716c", letterSpacing: 1, textTransform: "uppercase" }}>
              URL
            </label>
            <input
              value={inputUrl}
              onChange={e => setInputUrl(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSave()}
              placeholder="https://tu-dominio.com/tarjeta"
              style={{
                width: "100%", padding: "12px 14px", borderRadius: 10, fontSize: 14,
                border: "2px solid #e7e0d5", background: "white", color: "#1c1007",
                marginTop: 4, marginBottom: 20, display: "block",
                fontFamily: "'DM Sans', sans-serif", outline: "none",
              }}
            />

            <button onClick={handleSave} style={{
              width: "100%", padding: 14, borderRadius: 12,
              background: "linear-gradient(135deg, #b45309, #d97706)",
              color: "white", fontWeight: 800, fontSize: 15, border: "none", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 24px rgba(180,83,9,0.35)",
            }}>
              Generar QR →
            </button>

            <div style={{ marginTop: 24, padding: 16, background: "#fef3c7", borderRadius: 12, border: "1px solid #fde68a" }}>
              <p style={{ fontSize: 12, color: "#92400e", fontWeight: 700, marginBottom: 6 }}>💡 ¿Cómo alojar la tarjeta gratis?</p>
              <p style={{ fontSize: 12, color: "#92400e", lineHeight: 1.7 }}>
                1. Sube el archivo <code style={{ background: "rgba(0,0,0,0.1)", padding: "1px 4px", borderRadius: 4 }}>ferastore-loyalty.jsx</code> a <strong>Vercel.com</strong> o <strong>Netlify.com</strong><br />
                2. Obtendrás una URL gratuita tipo <em>ferastore.vercel.app</em><br />
                3. Pégala arriba y genera el QR
              </p>
            </div>
          </div>
        )}

        {/* PREVIEW VIEW */}
        {view === "preview" && (
          <div style={{ width: "100%", maxWidth: 480 }}>
            <div style={{ marginBottom: 16, display: "flex", gap: 10 }} className="no-print">
              <button onClick={handlePrint} style={{
                flex: 1, padding: 13, borderRadius: 12,
                background: "linear-gradient(135deg, #b45309, #d97706)",
                color: "white", fontWeight: 800, fontSize: 14, border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 24px rgba(180,83,9,0.35)",
              }}>
                🖨️ Imprimir / Guardar PDF
              </button>
            </div>

            {/* PRINTABLE CARD */}
            <div id="print-area" ref={printRef}>
              <div style={{
                background: "#f5f0e8",
                borderRadius: 24,
                padding: "32px 28px",
                boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
                position: "relative",
                overflow: "hidden",
                border: "1px solid #e7e0d5",
              }}>

                {/* Decorative corner */}
                <div style={{
                  position: "absolute", top: 0, right: 0,
                  width: 100, height: 100,
                  background: "linear-gradient(225deg, #d97706 0%, transparent 60%)",
                  opacity: 0.15,
                }} />
                <div style={{
                  position: "absolute", bottom: 0, left: 0,
                  width: 80, height: 80,
                  background: "linear-gradient(45deg, #b45309 0%, transparent 60%)",
                  opacity: 0.1,
                }} />

                {/* Logo + nombre */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: "50%",
                    background: "linear-gradient(135deg, #b45309, #d97706)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 24, flexShrink: 0,
                    boxShadow: "0 6px 20px rgba(180,83,9,0.35)",
                  }}>📚</div>
                  <div>
                    <h2 style={{
                      color: "#1c1007", fontSize: 26, fontWeight: 700, margin: 0,
                      fontFamily: "'Cormorant Garamond', serif", letterSpacing: 1,
                    }}>FERASTORE</h2>
                    <p style={{ color: "#d97706", fontSize: 10, margin: 0, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>
                      Diseño Creativo · Lautaro
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: 1, background: "linear-gradient(90deg, #d97706, transparent)", marginBottom: 24 }} />

                {/* QR + texto */}
                <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                  {/* QR */}
                  <div style={{
                    padding: 10, background: "white", borderRadius: 16,
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                    border: "1px solid #e7e0d5", flexShrink: 0,
                  }}>
                    <img
                      src={qrSrc}
                      alt="QR Tarjeta Ferastore"
                      width={140}
                      height={140}
                      style={{ display: "block", borderRadius: 8 }}
                    />
                  </div>

                  {/* Texto */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      color: "#1c1007", fontSize: 17, fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 700, marginBottom: 8, lineHeight: 1.3,
                    }}>
                      Tu Tarjeta de Fidelización Digital
                    </h3>
                    <p style={{ color: "#78716c", fontSize: 12, lineHeight: 1.7, marginBottom: 12 }}>
                      Escanea el código QR con tu teléfono y accede a tu tarjeta de sellos.
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {[
                        { color: "#b45309", text: "10 sellos → 5% descuento" },
                        { color: "#15803d", text: "8 sellos → 10% descuento" },
                        { color: "#1d4ed8", text: "6 sellos → 15% descuento" },
                      ].map((item, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                          <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.color, flexShrink: 0 }} />
                          <span style={{ fontSize: 11, color: "#57534e", fontWeight: 500 }}>{item.text}</span>
                        </div>
                      ))}
                      <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 2 }}>
                        <span style={{ fontSize: 13 }}>🏆</span>
                        <span style={{ fontSize: 11, color: "#92400e", fontWeight: 800 }}>Completa todo → 20% extra</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #d97706, transparent)", margin: "22px 0" }} />

                {/* URL visible */}
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 10, color: "#a8a29e", marginBottom: 4, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>
                    O ingresa directamente en tu navegador:
                  </p>
                  <p style={{
                    fontSize: 12, color: "#b45309", fontWeight: 800,
                    wordBreak: "break-all", letterSpacing: 0.3,
                  }}>{url}</p>
                </div>

                {/* Footer */}
                <div style={{ marginTop: 18, textAlign: "center" }}>
                  <p style={{ fontSize: 10, color: "#d1c5b0", letterSpacing: 1 }}>
                    Libros · Papelería · Arte · Juegos · TCG
                  </p>
                </div>
              </div>
            </div>

            {/* URL actual */}
            <div style={{ marginTop: 16, padding: 12, background: "rgba(255,255,255,0.05)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }} className="no-print">
              <p style={{ color: "#57534e", fontSize: 11, margin: "0 0 4px", textTransform: "uppercase", letterSpacing: 1, fontWeight: 700 }}>URL actual del QR</p>
              <p style={{ color: "#d97706", fontSize: 13, wordBreak: "break-all", margin: 0 }}>{url}</p>
            </div>

            <button onClick={() => setView("edit")} style={{
              width: "100%", marginTop: 10, padding: 11,
              background: "transparent", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10, color: "#57534e", fontSize: 13, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }} className="no-print">
              ← Cambiar URL
            </button>
          </div>
        )}
      </div>
    </>
  );
}
