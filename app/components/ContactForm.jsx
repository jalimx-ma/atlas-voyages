"use client";

import { useState } from "react";

export default function ContactForm({ circuits }) {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next = {};
    const nom = String(f.get("nom") || "").trim();
    const email = String(f.get("email") || "").trim();
    if (nom.length < 2) next.nom = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "Indiquez une adresse e-mail valide, par exemple nom@exemple.fr.";
    setErrors(next);
    setSent(false);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      e.currentTarget.elements[first]?.focus();
      return;
    }
    // Démonstration : rien n'est envoyé.
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="nom">Nom complet</label>
        <input id="nom" name="nom" type="text" autoComplete="name" maxLength={80}
          placeholder="Camille Martin…" aria-invalid={!!errors.nom} aria-describedby={errors.nom ? "nom-err" : undefined} />
        {errors.nom && <p className="err" id="nom-err">{errors.nom}</p>}
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} maxLength={120}
          placeholder="camille@exemple.fr…" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
        {errors.email && <p className="err" id="email-err">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="circuit">Circuit souhaité</label>
        <select id="circuit" name="circuit" defaultValue="sur-mesure" autoComplete="off">
          {circuits.map((c) => <option key={c} value={c}>{c}</option>)}
          <option value="sur-mesure">Voyage sur mesure</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Votre projet</label>
        <textarea id="message" name="message" rows={4} maxLength={1000} autoComplete="off"
          placeholder="Dates, nombre de voyageurs, envies…" />
      </div>
      <button type="submit" className="btn btn-saffron">Envoyer ma demande</button>
      <p className="form-note" role="status" aria-live="polite">
        {sent ? "Merci, votre demande est notée. Démonstration : rien n'a été envoyé." : "Formulaire de démonstration, aucune donnée n'est envoyée."}
      </p>
    </form>
  );
}
