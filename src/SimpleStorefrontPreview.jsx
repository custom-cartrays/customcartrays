import React, { useState } from "react";

/**
 * Draft storefront only. Products, checkout and contact delivery require
 * real data and server integrations before launch.
 */
const sampleProducts = Array.from({ length: 5 }, (_, i) => ({
  id: `sample-${i + 1}`,
  name: `Pieza única ${String(i + 1).padStart(2, "0")}`,
  description: "Descripción y detalles de la pieza por confirmar.",
  image: null,
  price: null,
  available: false,
}));

export default function SimpleStorefrontPreview() {
  const [message, setMessage] = useState("");
  return (
    <main style={{ background: "#faf9f6", color: "#222", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <header style={{ padding: "24px 6%", borderBottom: "1px solid #ddd", fontWeight: 700, letterSpacing: 2 }}>
        CUSTOM CAR TRAYS
      </header>
      <section style={{ textAlign: "center", padding: "90px 20px 65px" }}>
        <p style={{ textTransform: "uppercase", letterSpacing: 3, fontSize: 12 }}>Hecho a mano · Piezas únicas</p>
        <h1 style={{ fontSize: "clamp(34px, 6vw, 64px)", margin: "20px auto", maxWidth: 760 }}>Cada pieza tiene su propia historia.</h1>
        <p style={{ maxWidth: 550, margin: "auto", lineHeight: 1.7 }}>Tablas hechas a mano, una por una. Explora las piezas disponibles o cuéntanos qué tienes en mente.</p>
      </section>
      <section style={{ maxWidth: 1200, margin: "auto", padding: "0 24px 90px" }}>
        <h2 style={{ marginBottom: 25 }}>Piezas disponibles próximamente</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 22 }}>
          {sampleProducts.map(p => <article key={p.id} style={{ background: "white", border: "1px solid #e6e4df", paddingBottom: 22 }}>
            <div style={{ aspectRatio: "4 / 5", background: "#e9e6df", display: "grid", placeItems: "center", color: "#777" }}>Fotografía pendiente</div>
            <div style={{ padding: "18px 18px 0" }}>
              <h3>{p.name}</h3><p style={{ fontSize: 13, lineHeight: 1.6 }}>{p.description}</p>
              <p style={{ fontWeight: 700 }}>Precio por confirmar</p>
              <button disabled style={{ padding: "12px 18px", background: "#ddd", border: 0, cursor: "not-allowed" }}>Próximamente</button>
            </div>
          </article>)}
        </div>
      </section>
      <section style={{ background: "#eeeae3", padding: "70px 24px", textAlign: "center" }}>
        <h2>¿Tienes algo en mente?</h2>
        <p style={{ margin: "14px auto 28px", maxWidth: 530 }}>Cuéntanos tu idea para una pieza personalizada. Te responderemos por correo.</p>
        <form onSubmit={e => e.preventDefault()} style={{ maxWidth: 520, margin: "auto", display: "grid", gap: 12 }}>
          <input disabled placeholder="Tu nombre" aria-label="Tu nombre" style={{ padding: 14 }} />
          <input disabled placeholder="Tu correo" aria-label="Tu correo" type="email" style={{ padding: 14 }} />
          <textarea disabled placeholder="Cuéntanos tu idea" aria-label="Tu idea" rows={5} style={{ padding: 14 }} />
          <button disabled style={{ padding: 15, background: "#222", color: "white", border: 0 }}>Formulario próximamente</button>
        </form>
      </section>
      <footer style={{ padding: 30, textAlign: "center", fontSize: 12 }}>Custom Car Trays · Hecho a mano</footer>
    </main>
  );
}
