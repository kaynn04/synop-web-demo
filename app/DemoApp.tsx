"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";

type View = "home" | "inventory" | "lending" | "outside";

type Item = {
  id: number;
  name: string;
  location: string;
  detail: string;
  tone: string;
};

const initialItems: Item[] = [
  { id: 1, name: "Cordless drill", location: "Garage", detail: "Tool cabinet · Shelf 2", tone: "blue" },
  { id: 2, name: "Passport", location: "Bedroom", detail: "Top drawer · Document pouch", tone: "sand" },
  { id: 3, name: "Camping stove", location: "Storage room", detail: "Outdoor box · Bin 04", tone: "green" },
  { id: 4, name: "HDMI adapter", location: "Home office", detail: "Tech drawer · Cable tray", tone: "violet" },
  { id: 5, name: "First-aid kit", location: "Kitchen", detail: "Upper cabinet · Left side", tone: "red" },
];

const navItems: { id: View; label: string; mark: string }[] = [
  { id: "home", label: "Overview", mark: "H" },
  { id: "inventory", label: "Inventory", mark: "I" },
  { id: "lending", label: "Lending", mark: "L" },
  { id: "outside", label: "Outside", mark: "O" },
];

function AppMark({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "app-mark app-mark-small" : "app-mark"} aria-hidden="true">
      <Image src="/synop-logo.png" alt="" fill sizes={small ? "36px" : "44px"} priority={!small} />
    </span>
  );
}

export function DemoApp() {
  const [view, setView] = useState<View>("home");
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [newItem, setNewItem] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [returned, setReturned] = useState(false);
  const [checked, setChecked] = useState([true, true, false, false]);
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) => `${item.name} ${item.location} ${item.detail}`.toLowerCase().includes(query));
  }, [items, search]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  const addItem = (event: FormEvent) => {
    event.preventDefault();
    if (!newItem.trim()) return;
    setItems((current) => [
      { id: Date.now(), name: newItem.trim(), location: "Home office", detail: "Desk drawer · Added just now", tone: "blue" },
      ...current,
    ]);
    setNewItem("");
    setShowAdd(false);
    setView("inventory");
    showToast("Item added to this demo");
  };

  const goToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Synop home">
          <AppMark small />
          <span>Synop</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#why">Why Synop</a>
          <a href="#features">Features</a>
          <a href="#demo">Live demo</a>
        </nav>
        <button className="button button-small" onClick={goToDemo}>Try it now <span>↗</span></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Now in open beta on Android</div>
          <h1>Everything you own.<br /><em>Exactly where it belongs.</em></h1>
          <p className="hero-lede">Synop is a private, offline-first inventory companion for the things you keep, lend, and take outside.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={goToDemo}>Explore the live demo <span>→</span></button>
            <a className="text-link" href="https://play.google.com/store/apps/details?id=com.kaynn.synop" target="_blank" rel="noreferrer">View on Google Play <span>↗</span></a>
          </div>
          <div className="trust-row">
            <span><b>●</b> Works offline</span>
            <span><b>●</b> No account needed</span>
            <span><b>●</b> Your data stays yours</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Synop product preview">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="phone-card phone-card-back">
            <span className="mini-label">OUTSIDE SESSION</span>
            <strong>Weekend camping</strong>
            <div className="mini-progress"><span /></div>
            <small>3 of 5 packed</small>
          </div>
          <div className="phone-card phone-card-main">
            <div className="phone-top"><AppMark small /><span>Good morning, Alex</span><i>•••</i></div>
            <div className="phone-title">Your things, at a glance.</div>
            <div className="phone-stats">
              <div><b>48</b><span>Items</span></div>
              <div><b>6</b><span>Spaces</span></div>
              <div><b>9</b><span>Containers</span></div>
            </div>
            <span className="mini-label">RECENTLY ADDED</span>
            <div className="mini-item"><span className="item-icon blue">D</span><div><b>Cordless drill</b><small>Garage · Tool cabinet</small></div><span>›</span></div>
            <div className="mini-item"><span className="item-icon violet">H</span><div><b>HDMI adapter</b><small>Office · Tech drawer</small></div><span>›</span></div>
            <div className="phone-tabs"><b>⌂</b><span>□</span><span>↔</span><span>✓</span></div>
          </div>
          <div className="float-note"><span>✓</span><div><b>Found it</b><small>Passport · Top drawer</small></div></div>
        </div>
      </section>

      <section className="problem-strip" id="why">
        <p>One simple app for three everyday questions</p>
        <div className="question-grid">
          <article><span>01</span><h2>Where is it?</h2><p>Find any item down to its room, container, and shelf.</p></article>
          <article><span>02</span><h2>Who has it?</h2><p>Remember what you lent, to whom, and when it is due.</p></article>
          <article><span>03</span><h2>Did I bring it?</h2><p>Use a simple checklist so everything comes home with you.</p></article>
        </div>
      </section>

      <section className="demo-section" id="demo">
        <div className="section-heading">
          <div><span className="kicker">INTERACTIVE PREVIEW</span><h2>Try Synop right here.</h2></div>
          <p>This sample workspace resets when you refresh. Add an item, return a loan, or complete a packing list.</p>
        </div>

        <div className="demo-shell">
          <aside className="demo-sidebar">
            <div className="demo-brand"><AppMark small /><span>Synop</span></div>
            <div className="demo-profile"><span>AK</span><div><b>Alex&apos;s home</b><small>Demo workspace</small></div></div>
            <nav aria-label="Demo navigation">
              {navItems.map((item) => (
                <button key={item.id} className={view === item.id ? "active" : ""} onClick={() => setView(item.id)}>
                  <span>{item.mark}</span>{item.label}{item.id === "lending" && !returned ? <i>1</i> : null}
                </button>
              ))}
            </nav>
            <div className="privacy-note"><span>✓</span><div><b>Private by design</b><small>This demo saves nothing.</small></div></div>
          </aside>

          <section className="demo-content">
            <div className="demo-topbar">
              <div className="demo-mobile-brand"><AppMark small /><b>Synop</b></div>
              <div className="demo-nav-mobile">
                {navItems.map((item) => <button key={item.id} className={view === item.id ? "active" : ""} onClick={() => setView(item.id)}>{item.label}</button>)}
              </div>
              <button className="appearance" aria-label="Appearance">☼</button>
            </div>
            {view === "home" && <Overview onNavigate={setView} />}
            {view === "inventory" && (
              <Inventory items={filtered} search={search} setSearch={setSearch} onAdd={() => setShowAdd(true)} onSelect={(name) => showToast(`${name} is saved in your inventory`)} />
            )}
            {view === "lending" && <Lending returned={returned} onReturn={() => { setReturned(true); showToast("Loan marked as returned"); }} />}
            {view === "outside" && <Outside checked={checked} setChecked={setChecked} onComplete={() => showToast("Everything is packed — you’re ready!")} />}
          </section>
        </div>
      </section>

      <section className="features" id="features">
        <div className="feature-intro"><span className="kicker">BUILT FOR REAL LIFE</span><h2>Less searching.<br />More knowing.</h2><p>Synop keeps everyday organization simple, private, and close at hand.</p></div>
        <div className="feature-list">
          <article><span className="feature-number">01</span><div><h3>Organize your way</h3><p>Build spaces and containers that match your real home—from rooms to drawers.</p></div></article>
          <article><span className="feature-number">02</span><div><h3>Track every handoff</h3><p>Record borrowed items and due dates without chasing messages or memory.</p></div></article>
          <article><span className="feature-number">03</span><div><h3>Take it. Check it. Return it.</h3><p>Turn a group of belongings into a reusable checklist for any trip outside.</p></div></article>
          <article><span className="feature-number">04</span><div><h3>Private and offline</h3><p>No account, no cloud dependency. Your personal inventory stays on your device.</p></div></article>
        </div>
      </section>

      <section className="cta-section">
        <div><span className="kicker">READY WHEN YOU ARE</span><h2>Give every thing<br />a place to belong.</h2></div>
        <div><p>Try the complete Android app and help shape Synop while it is in open beta.</p><a className="button button-light" href="https://play.google.com/store/apps/details?id=com.kaynn.synop" target="_blank" rel="noreferrer">Join the open beta <span>↗</span></a></div>
      </section>

      <footer><a className="brand" href="#top"><AppMark small /><span>Synop</span></a><p>Personal inventory, without the clutter.</p><span>© 2026 Synop</span></footer>

      {showAdd && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowAdd(false)}>
          <form className="modal" onSubmit={addItem} onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setShowAdd(false)} aria-label="Close">×</button>
            <span className="kicker">DEMO ACTION</span><h2>Add an item</h2><p>We&apos;ll place it in the Home office for this preview.</p>
            <label htmlFor="item-name">Item name</label><input id="item-name" autoFocus value={newItem} onChange={(event) => setNewItem(event.target.value)} placeholder="e.g. USB microphone" />
            <button className="button button-primary" type="submit">Add to inventory <span>→</span></button>
          </form>
        </div>
      )}
      {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
    </main>
  );
}

function Overview({ onNavigate }: { onNavigate: (view: View) => void }) {
  return <div className="view-content">
    <div className="view-heading"><div><span>WEDNESDAY, JULY 15</span><h2>Good morning, Alex.</h2><p>Everything looks organized.</p></div><button className="button button-demo" onClick={() => onNavigate("inventory")}>+ Add item</button></div>
    <div className="stat-grid">
      <button onClick={() => onNavigate("inventory")}><span className="stat-icon blue">I</span><div><b>48</b><small>Total items</small></div><i>+3 this month</i></button>
      <button onClick={() => onNavigate("inventory")}><span className="stat-icon sand">S</span><div><b>6</b><small>Spaces</small></div><i>9 containers</i></button>
      <button onClick={() => onNavigate("lending")}><span className="stat-icon violet">L</span><div><b>1</b><small>Item on loan</small></div><i>Due in 3 days</i></button>
    </div>
    <div className="dashboard-grid">
      <article className="panel"><div className="panel-head"><div><span className="kicker">RECENTLY ADDED</span><h3>Back where you expect them.</h3></div><button onClick={() => onNavigate("inventory")}>View all →</button></div>
        <div className="item-row"><span className="item-icon blue">D</span><div><b>Cordless drill</b><small>Garage · Tool cabinet</small></div><time>Today</time></div>
        <div className="item-row"><span className="item-icon violet">H</span><div><b>HDMI adapter</b><small>Home office · Tech drawer</small></div><time>Yesterday</time></div>
        <div className="item-row"><span className="item-icon green">C</span><div><b>Camping stove</b><small>Storage · Outdoor box</small></div><time>Jul 12</time></div>
      </article>
      <article className="panel session-panel"><div className="panel-head"><div><span className="kicker">ACTIVE OUTSIDE SESSION</span><h3>Weekend camping</h3></div><button onClick={() => onNavigate("outside")}>Open →</button></div><div className="progress-copy"><b>2 of 4 ready</b><span>50%</span></div><div className="progress"><span style={{ width: "50%" }} /></div><p>Camera and first-aid kit still need to be packed.</p></article>
    </div>
  </div>;
}

function Inventory({ items, search, setSearch, onAdd, onSelect }: { items: Item[]; search: string; setSearch: (value: string) => void; onAdd: () => void; onSelect: (name: string) => void }) {
  return <div className="view-content">
    <div className="view-heading"><div><span>YOUR THINGS</span><h2>Inventory</h2><p>Know exactly where everything lives.</p></div><button className="button button-demo" onClick={onAdd}>+ Add item</button></div>
    <div className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search items, spaces, or containers..." aria-label="Search inventory" />{search && <button onClick={() => setSearch("")}>Clear</button>}</div>
    <div className="inventory-layout"><div className="space-list"><span className="kicker">SPACES</span>{["All items", "Garage", "Home office", "Bedroom", "Kitchen", "Storage room"].map((space, index) => <button key={space} className={index === 0 ? "active" : ""}><span>{space.slice(0, 1)}</span>{space}<i>{index === 0 ? items.length : [12, 8, 7, 10, 11][index - 1]}</i></button>)}</div>
      <div className="items-panel"><div className="items-panel-head"><div><b>{search ? "Search results" : "All items"}</b><small>{items.length} shown in this demo</small></div><button>Sort: Recent⌄</button></div>{items.length ? items.map((item) => <button className="item-row interactive" key={item.id} onClick={() => onSelect(item.name)}><span className={`item-icon ${item.tone}`}>{item.name.slice(0, 1)}</span><div><b>{item.name}</b><small>{item.location} · {item.detail}</small></div><span>›</span></button>) : <div className="empty"><b>No items found</b><p>Try a room, container, or a different item name.</p></div>}</div>
    </div>
  </div>;
}

function Lending({ returned, onReturn }: { returned: boolean; onReturn: () => void }) {
  return <div className="view-content">
    <div className="view-heading"><div><span>KEEP TRACK</span><h2>Lending</h2><p>Remember who borrowed what.</p></div><button className="button button-demo">+ Record a loan</button></div>
    <div className="lending-summary"><div><span className="stat-icon violet">L</span><div><b>{returned ? 0 : 1} active loan</b><small>{returned ? "Everything is home" : "One item is due soon"}</small></div></div><span className={returned ? "badge green-badge" : "badge"}>{returned ? "All clear" : "Due in 3 days"}</span></div>
    {!returned ? <article className="loan-card"><div className="loan-person"><span>JM</span><div><small>BORROWED BY</small><h3>Jamie Martinez</h3><p>For the bookshelf project</p></div></div><div className="loan-item"><span className="item-icon blue">D</span><div><small>ITEM</small><b>Cordless drill</b><p>Garage · Tool cabinet</p></div></div><div className="loan-dates"><div><small>LENT ON</small><b>July 8, 2026</b></div><div><small>DUE BACK</small><b>July 18, 2026</b></div></div><button className="button button-demo full" onClick={onReturn}>✓ Mark as returned</button></article> : <div className="empty large"><span>✓</span><b>Everything made it home.</b><p>Your returned loans will remain in history in the full app.</p></div>}
  </div>;
}

function Outside({ checked, setChecked, onComplete }: { checked: boolean[]; setChecked: (value: boolean[]) => void; onComplete: () => void }) {
  const packed = checked.filter(Boolean).length;
  const items = ["Camping stove", "Tent", "Camera", "First-aid kit"];
  const toggle = (index: number) => setChecked(checked.map((value, itemIndex) => itemIndex === index ? !value : value));
  return <div className="view-content">
    <div className="view-heading"><div><span>TAKE IT OUTSIDE</span><h2>Weekend camping</h2><p>Check each item before you leave.</p></div><button className="button button-demo">View history</button></div>
    <div className="outside-grid"><article className="packing-card"><div className="packing-head"><div><span className="kicker">PACKING PROGRESS</span><h3>{packed === items.length ? "Everything is ready." : `${items.length - packed} items left to pack.`}</h3></div><strong>{packed}/{items.length}</strong></div><div className="progress large-progress"><span style={{ width: `${(packed / items.length) * 100}%` }} /></div><div className="check-list">{items.map((item, index) => <button key={item} className={checked[index] ? "checked" : ""} onClick={() => toggle(index)}><span>{checked[index] ? "✓" : ""}</span><div><b>{item}</b><small>{["Storage room · Outdoor box", "Storage room · Bin 04", "Home office · Camera bag", "Kitchen · Upper cabinet"][index]}</small></div></button>)}</div><button className="button button-demo full" disabled={packed !== items.length} onClick={onComplete}>Complete session</button></article><aside className="tip-card"><span>QUICK TIP</span><h3>Nothing left behind.</h3><p>Check items as you pack them. In the full app, use the same list again when it&apos;s time to come home.</p><div><b>{packed === items.length ? "100%" : `${Math.round((packed / items.length) * 100)}%`}</b><small>ready to go</small></div></aside></div>
  </div>;
}
