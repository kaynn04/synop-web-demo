"use client";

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
      <img src="/synop-logo.png" alt="" />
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

        <MobileReplica
          view={view}
          setView={setView}
          items={filtered}
          search={search}
          setSearch={setSearch}
          returned={returned}
          onReturn={() => { setReturned(true); showToast("Loan marked as returned"); }}
          checked={checked}
          setChecked={setChecked}
          onAdd={() => setShowAdd(true)}
          notify={showToast}
        />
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

function MobileReplica({
  view,
  setView,
  items,
  search,
  setSearch,
  returned,
  onReturn,
  checked,
  setChecked,
  onAdd,
  notify,
}: {
  view: View;
  setView: (view: View) => void;
  items: Item[];
  search: string;
  setSearch: (value: string) => void;
  returned: boolean;
  onReturn: () => void;
  checked: boolean[];
  setChecked: (value: boolean[]) => void;
  onAdd: () => void;
  notify: (message: string) => void;
}) {
  const [dark, setDark] = useState(false);
  const [segment, setSegment] = useState<"today" | "activity" | "alerts">("today");
  const [quickAdd, setQuickAdd] = useState(false);
  const [outsideOpen, setOutsideOpen] = useState(false);
  const spaces = [
    { name: "Garage", detail: "12 items · 3 containers", tone: "#6b7f99" },
    { name: "Home office", detail: "8 items · 2 containers", tone: "#9b72cb" },
    { name: "Bedroom", detail: "7 items · 1 container", tone: "#c08a3a" },
    { name: "Kitchen", detail: "10 items · 2 containers", tone: "#6b9e7a" },
  ];

  const selectTab = (next: View) => {
    setOutsideOpen(false);
    setView(next);
  };

  const togglePacked = (index: number) => {
    setChecked(checked.map((value, itemIndex) => itemIndex === index ? !value : value));
  };

  return (
    <div className="replica-stage">
      <aside className="replica-guide">
        <span className="kicker">MOBILE-FAITHFUL DEMO</span>
        <h3>The same Synop experience.</h3>
        <p>This preview follows the actual app&apos;s portrait layout, floating navigation, cards, spacing, and colors.</p>
        <div className="guide-point"><b>1</b><span>Use the four tabs like the Android app.</span></div>
        <div className="guide-point"><b>2</b><span>Tap the center button to add sample data.</span></div>
        <div className="guide-point"><b>3</b><span>Try search, lending, and Outside Sessions.</span></div>
        <div className="demo-disclaimer"><span>✓</span><div><b>Safe demo mode</b><small>Changes reset when the page refreshes.</small></div></div>
      </aside>

      <div className={`synop-device ${dark ? "is-dark" : ""}`}>
        <div className="device-status"><span>9:41</span><span>● ● ▰</span></div>
        <div className="synop-screen">
          {view === "home" && (
            <div className="app-page home-page">
              <div className="app-header home-header">
                <div><small>Good morning</small><h3>Alex</h3></div>
                <div className="header-actions">
                  <button onClick={() => notify("QR scanning is available in the Android app")} aria-label="QR scanner"><i className="qr-symbol" /></button>
                  <button onClick={() => notify("Voice input is available in the Android app")} aria-label="Voice input">●</button>
                  <button onClick={() => setDark(!dark)} aria-label="Toggle appearance">{dark ? "☀" : "☾"}</button>
                  <button onClick={() => notify("Settings preview") } aria-label="Settings">⚙</button>
                </div>
              </div>
              <div className="mobile-stats">
                <button onClick={() => selectTab("inventory")}><b>{48 + Math.max(0, items.length - initialItems.length)}</b><span>Items</span></button>
                <button onClick={() => selectTab("inventory")}><b>6</b><span>Spaces</span></button>
                <button onClick={() => selectTab("inventory")}><b>9</b><span>Containers</span></button>
              </div>
              <button className="priority-card" onClick={() => setOutsideOpen(true)}>
                <span className="app-icon suitcase-symbol">▣</span>
                <span><small>CURRENT FOCUS</small><b>Weekend camping</b><em>{checked.filter(Boolean).length}/4 items checked</em></span><strong>›</strong>
              </button>
              <div className="mobile-segments">
                {(["today", "activity", "alerts"] as const).map((item) => <button key={item} className={segment === item ? "active" : ""} onClick={() => setSegment(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}
              </div>
              {segment === "today" && <>
                <div className="mobile-section-title"><b>Outside</b><button onClick={() => { setView("outside"); setOutsideOpen(true); }}>View</button></div>
                <button className="mobile-card outside-summary" onClick={() => { setView("outside"); setOutsideOpen(true); }}>
                  <div><span className="active-dot" /><b>Weekend camping</b><i>Active</i></div>
                  <div className="mobile-progress"><span style={{ width: `${checked.filter(Boolean).length * 25}%` }} /></div>
                  <small>{checked.filter(Boolean).length}/4 items checked</small>
                </button>
                {!returned && <><div className="mobile-section-title"><b>Lending</b><button onClick={() => selectTab("lending")}>View all</button></div><button className="mobile-card compact-row" onClick={() => selectTab("lending")}><span className="active-dot purple"/><span><b>Jamie Martinez</b><small>Cordless drill · Due Jul 18</small></span><strong>›</strong></button></>}
              </>}
              {segment === "activity" && <><div className="mobile-section-title"><b>Recently added</b><button onClick={() => selectTab("inventory")}>Spaces</button></div><div className="mobile-card recent-mobile">{items.slice(0,4).map(item => <button key={item.id} onClick={() => notify(`${item.name} · ${item.location}`)}><span className={`item-icon ${item.tone}`}>{item.name[0]}</span><span><b>{item.name}</b><small>{item.location} › {item.detail.split(" · ")[0]}</small></span><em>›</em></button>)}</div></>}
              {segment === "alerts" && <div className="mobile-empty"><span>✓</span><b>No urgent alerts</b><p>Your warranties and lending due dates look good.</p></div>}
            </div>
          )}

          {view === "inventory" && (
            <div className="app-page spaces-page">
              <div className="app-header"><div><h2>Spaces</h2><p>Organize your belongings</p></div><button className="app-primary-pill" onClick={() => { setQuickAdd(true); }}>+ Add Space</button></div>
              <label className="mobile-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search items & containers across all spaces..." />{search && <button onClick={() => setSearch("")}>×</button>}</label>
              {search ? <>
                <div className="space-controls"><span>{items.length} result{items.length !== 1 ? "s" : ""} for “{search}”</span></div>
                <div className="space-stack">{items.map(item => <button className="space-card" key={item.id} onClick={() => notify(`${item.name} is in ${item.location}`)}><span className="space-icon">{item.name[0]}</span><span><b>{item.name}</b><small>{item.location} › {item.detail.split(" · ")[0]}</small></span><strong>›</strong></button>)}</div>
              </> : <>
                <div className="space-controls"><span>YOUR SPACES</span><div><button>☷</button><button>▦</button><button>Filter⌄</button></div></div>
                <div className="space-stack">{spaces.map(space => <button className="space-card" key={space.name} onClick={() => notify(`${space.name}: ${space.detail}`)}><span className="space-color" style={{ background: space.tone }} /><span><b>{space.name}</b><small>{space.detail}</small></span><strong>›</strong></button>)}</div>
              </>}
            </div>
          )}

          {view === "lending" && (
            <div className="app-page lending-page">
              <div className="app-header"><div><h2>Lending</h2><p>Track items you&apos;ve lent out</p></div><div className="app-header-buttons"><button>↶</button><button className="app-primary-pill" onClick={() => { setQuickAdd(true); }}>+ Lend Item</button></div></div>
              {!returned ? <>
                <label className="mobile-search"><span>⌕</span><input placeholder="Search items or borrowers..." /></label>
                <div className="space-controls"><span>1 active item</span><div><button>☷</button><button>▦</button><button>Sort⌄</button></div></div>
                <article className="lending-mobile-card">
                  <div className="loan-top"><span className="active-dot purple"/><span><b>Cordless drill</b><small>Lent to Jamie Martinez</small><em>Due Jul 18 · 3 days</em></span><strong>›</strong></div>
                  <button onClick={onReturn}><img src="/app-icons/actions/returned.png" alt="" />Mark as returned</button>
                </article>
              </> : <div className="mobile-empty tall"><span>✓</span><b>No Active Lendings</b><p>Lend an item from any space to start tracking.</p><button onClick={() => setQuickAdd(true)}>+ Choose an Item to Lend</button></div>}
            </div>
          )}

          {view === "outside" && !outsideOpen && (
            <div className="app-page tools-page">
              <div className="app-header"><div><h2>Tools</h2><p>Utilities connected to your inventory</p></div></div>
              <span className="tool-label">AVAILABLE</span>
              <div className="tool-stack">
                <button onClick={() => setOutsideOpen(true)}><span className="tool-icon blue-tool">▣</span><span><b>Outside Sessions</b><small>Track items you&apos;ve taken out of the house with a checklist.</small></span><strong>›</strong></button>
                <button onClick={() => notify("QR scanner is available in the Android app")}><span className="tool-icon violet-tool">▦</span><span><b>QR scanner</b><small>Create printable QR labels and scan QR or product barcodes.</small></span><strong>›</strong></button>
                <button onClick={() => notify("Barcode Scanner is available in the Android app")}><span className="tool-icon orange-tool">▥</span><span><b>Barcode Scanner</b><small>Scan a barcode again to find saved items instantly.</small></span><strong>›</strong></button>
                <button onClick={() => notify("Warranty Tracker is available in the Android app")}><span className="tool-icon amber-tool">◆</span><span><b>Warranty Tracker</b><small>Attach expiry dates and get notified before warranties end.</small></span><strong>›</strong></button>
              </div>
              <span className="tool-label coming">COMING SOON</span>
              <div className="tool-stack disabled-tools"><button><span className="tool-icon green-tool">☷</span><span><b>Packing List Builder <i>Soon</i></b><small>Generate a ready-to-share packing list.</small></span></button></div>
            </div>
          )}

          {view === "outside" && outsideOpen && (
            <div className="app-page outside-page">
              <div className="app-header"><div className="back-title"><button onClick={() => setOutsideOpen(false)}>‹</button><div><h2>Outside</h2><p>Check items before leaving and going home</p></div></div><button className="history-pill">History</button></div>
              <article className="outside-mobile-card">
                <div className="outside-title"><span className="active-dot"/><b>Weekend camping</b><i>{checked.every(Boolean) ? "Ready" : "Active"}</i><strong>›</strong></div>
                <div className="dual-progress"><div><span><small>Leaving</small><b>{checked.filter(Boolean).length}/4</b></span><div className="mobile-progress"><em style={{ width: `${checked.filter(Boolean).length*25}%` }}/></div></div><div><span><small>Going home</small><b>0/4</b></span><div className="mobile-progress"><em style={{ width: "0%" }}/></div></div></div>
                <div className="outside-checklist">{["Camping stove","Tent","Camera","First-aid kit"].map((name,index) => <button key={name} onClick={() => togglePacked(index)}><span className={checked[index] ? "done" : ""}>{checked[index] ? "✓" : ""}</span><b>{name}</b></button>)}</div>
              </article>
              <button className="continue-button" onClick={() => checked.every(Boolean) ? notify("Everything is checked. You’re ready to go!") : notify(`${4-checked.filter(Boolean).length} items still need checking`)}>✓ Continue Checklist</button>
              <div className="recent-heading"><span>↶</span><b>RECENT SESSIONS</b></div>
              <div className="mobile-card compact-row"><span className="active-dot green-dot"/><span><b>Beach day</b><small>Completed Jul 10</small></span><strong>›</strong></div>
            </div>
          )}
        </div>

        <nav className="floating-mobile-tabs" aria-label="Synop demo tabs">
          <button className={view === "home" ? "active" : ""} onClick={() => selectTab("home")} aria-label="Home"><img src="/app-icons/tabs/home.png" alt=""/><i /></button>
          <button className={view === "inventory" ? "active" : ""} onClick={() => selectTab("inventory")} aria-label="Spaces"><img src="/app-icons/tabs/spaces.png" alt=""/><i /></button>
          <button className="mobile-plus" onClick={() => setQuickAdd(true)} aria-label="Add">+</button>
          <button className={view === "lending" ? "active" : ""} onClick={() => selectTab("lending")} aria-label="Lending"><img src="/app-icons/tabs/lending.png" alt=""/><i /></button>
          <button className={view === "outside" ? "active" : ""} onClick={() => selectTab("outside")} aria-label="Tools"><img src="/app-icons/tabs/tools.png" alt=""/><i /></button>
        </nav>

        {quickAdd && <div className="mobile-sheet-backdrop" onMouseDown={() => setQuickAdd(false)}><div className="mobile-action-sheet" onMouseDown={(event) => event.stopPropagation()}><span className="sheet-handle"/><div className="sheet-title"><b>Quick Add</b><button onClick={() => setQuickAdd(false)}>×</button></div>{[
          ["Add Space","Create a new storage space","S"],
          ["Add Container","Add a container inside a space","C"],
          ["Add Item","Track a new item","I"],
          ["Lend","Lend an item to someone","L"],
        ].map(([title,description,mark]) => <button className="sheet-action" key={title} onClick={() => { setQuickAdd(false); if(title === "Add Item") onAdd(); else if(title === "Lend") selectTab("lending"); else notify(`${title} is available in the full Android app`); }}><span>{mark}</span><span><b>{title}</b><small>{description}</small></span><strong>›</strong></button>)}</div></div>}
        <div className="device-home-indicator" />
      </div>
    </div>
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
