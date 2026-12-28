import React, { useState } from "react";
import { Bell, ShieldCheck, Eye, Globe, ChevronRight } from "lucide-react";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [compact, setCompact] = useState(false);
  return <div className="page">
    <div className="page-heading-row"><div><div className="eyebrow">PREFERENCES</div><h1>Settings</h1><p>Manage your SmartBank demo preferences.</p></div></div>
    <section className="content-card settings-card">
      <h2>Preferences</h2>
      <Setting icon={<Bell />} title="Notifications" desc="Receive updates about account activity." control={<Toggle checked={notifications} onChange={setNotifications} />} />
      <Setting icon={<Eye />} title="Compact view" desc="Use a more condensed dashboard layout." control={<Toggle checked={compact} onChange={setCompact} />} />
      <Setting icon={<Globe />} title="Language" desc="English (India)" control={<ChevronRight size={19} />} />
    </section>
    <section className="content-card security-card"><div className="security-symbol"><ShieldCheck /></div><div><h2>Security & Privacy</h2><p>This frontend demo stores sample signup data in your browser's local storage. It is not suitable for real banking credentials.</p></div></section>
  </div>;
}
function Setting({ icon, title, desc, control }) { return <div className="setting-row"><span className="setting-icon">{icon}</span><div className="setting-copy"><strong>{title}</strong><small>{desc}</small></div>{control}</div>; }
function Toggle({ checked, onChange }) { return <button type="button" role="switch" aria-checked={checked} className={`toggle ${checked ? "toggle-on" : ""}`} onClick={() => onChange(!checked)}><span /></button>; }
