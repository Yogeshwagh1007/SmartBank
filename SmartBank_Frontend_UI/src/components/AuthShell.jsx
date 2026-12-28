import { Landmark, ShieldCheck } from "lucide-react";
import React from "react";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-form-panel">
          <div className="brand auth-brand"><span className="brand-icon"><Landmark size={27} /></span><span>SmartBank</span></div>
          <div className="auth-heading"><h1>{title}</h1><p>{subtitle}</p></div>
          {children}
          <div className="auth-footer">{footer}</div>
        </div>
        <aside className="auth-art">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-shield"><ShieldCheck size={76} strokeWidth={1.4} /></div>
          <h2>Your Trusted<br />Banking Partner</h2>
          <p>Fast <span>•</span> Secure <span>•</span> Reliable</p>
          <div className="art-caption">BANK WITH CONFIDENCE</div>
        </aside>
      </section>
      <div className="auth-note"><ShieldCheck size={15} /> Your information is protected in this demo experience.</div>
    </main>
  );
}
