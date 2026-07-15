"use client";

import { FormEvent, useMemo, useState } from "react";

type View = "home" | "inventory" | "lending" | "outside";
type ModalKind = "space" | "container" | "item" | "lend" | null;

type DemoItem = {
  id: string;
  name: string;
  description: string;
  quantity: number;
  containerId: string | null;
  status?: "lent" | "outside" | "lost";
};

type DemoContainer = { id: string; name: string; description: string };
type DemoSpace = { id: string; name: string; description: string; tone: string; containers: DemoContainer[]; items: DemoItem[] };
type DemoLoan = { id: string; itemId: string; itemName: string; borrower: string; quantity: number; note: string; dueDate: string; lentOn: string; location: string };

const initialSpaces: DemoSpace[] = [
  {
    id: "garage", name: "Garage", description: "Tools, repairs, and outdoor equipment", tone: "#6b7f99",
    containers: [
      { id: "tool-cabinet", name: "Tool cabinet", description: "Power tools and hand tools" },
      { id: "outdoor-bin", name: "Outdoor box", description: "Camping and outdoor gear" },
      { id: "top-shelf", name: "Top shelf", description: "Occasionally used equipment" },
    ],
    items: [
      { id: "drill", name: "Cordless drill", description: "18V drill with charger", quantity: 1, containerId: "tool-cabinet", status: "lent" },
      { id: "hammer", name: "Claw hammer", description: "Steel framing hammer", quantity: 1, containerId: "tool-cabinet" },
      { id: "screwdrivers", name: "Screwdriver set", description: "12-piece precision set", quantity: 1, containerId: "tool-cabinet" },
      { id: "stove", name: "Camping stove", description: "Portable single-burner stove", quantity: 1, containerId: "outdoor-bin" },
      { id: "lantern", name: "Camping lantern", description: "Rechargeable LED lantern", quantity: 2, containerId: "outdoor-bin", status: "outside" },
      { id: "extension", name: "Extension cord", description: "15-meter heavy-duty cord", quantity: 1, containerId: null },
    ],
  },
  {
    id: "office", name: "Home office", description: "Work equipment, documents, and electronics", tone: "#9b72cb",
    containers: [
      { id: "tech-drawer", name: "Tech drawer", description: "Cables and small accessories" },
      { id: "filing-cabinet", name: "Filing cabinet", description: "Documents and records" },
    ],
    items: [
      { id: "hdmi", name: "HDMI adapter", description: "USB-C to HDMI adapter", quantity: 1, containerId: "tech-drawer" },
      { id: "microphone", name: "USB microphone", description: "Desktop condenser microphone", quantity: 1, containerId: null },
      { id: "passport", name: "Passport", description: "Travel documents", quantity: 1, containerId: "filing-cabinet" },
    ],
  },
  { id: "bedroom", name: "Bedroom", description: "Personal items and clothing", tone: "#c08a3a", containers: [{ id: "top-drawer", name: "Top drawer", description: "Daily personal items" }], items: [{ id: "watch", name: "Dress watch", description: "Formal wristwatch", quantity: 1, containerId: "top-drawer" }] },
  { id: "kitchen", name: "Kitchen", description: "Cooking tools and household supplies", tone: "#6b9e7a", containers: [{ id: "upper-cabinet", name: "Upper cabinet", description: "Safety and first aid" }], items: [{ id: "first-aid", name: "First-aid kit", description: "Home emergency supplies", quantity: 1, containerId: "upper-cabinet" }] },
  { id: "storage", name: "Storage room", description: "Seasonal and archived belongings", tone: "#5ba08a", containers: [{ id: "bin-04", name: "Bin 04", description: "Travel and camping" }], items: [{ id: "tent", name: "Two-person tent", description: "Lightweight camping tent", quantity: 1, containerId: "bin-04" }] },
  { id: "living", name: "Living room", description: "Media, games, and shared items", tone: "#e07b54", containers: [{ id: "media-console", name: "Media console", description: "Remotes and game accessories" }], items: [{ id: "controller", name: "Game controller", description: "Wireless controller", quantity: 2, containerId: "media-console" }] },
];

const initialLoans: DemoLoan[] = [{ id: "loan-drill", itemId: "drill", itemName: "Cordless drill", borrower: "Jamie Martinez", quantity: 1, note: "For the bookshelf project", dueDate: "2026-07-18", lentOn: "2026-07-08", location: "Garage › Tool cabinet" }];

export function MobileReplica({ view, setView, notify }: { view: View; setView: (view: View) => void; notify: (message: string) => void }) {
  const [dark, setDark] = useState(false);
  const [segment, setSegment] = useState<"today" | "activity" | "alerts">("today");
  const [spaces, setSpaces] = useState(initialSpaces);
  const [loans, setLoans] = useState(initialLoans);
  const [quickAdd, setQuickAdd] = useState(false);
  const [modal, setModal] = useState<ModalKind>(null);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(null);
  const [selectedContainerId, setSelectedContainerId] = useState<string | null>(null);
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "containers" | "items" | "lent">("all");
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formQuantity, setFormQuantity] = useState("1");
  const [formSpaceId, setFormSpaceId] = useState("garage");
  const [formContainerId, setFormContainerId] = useState("");
  const [lendItemId, setLendItemId] = useState("");
  const [borrower, setBorrower] = useState("");
  const [lendNote, setLendNote] = useState("");
  const [dueDate, setDueDate] = useState("2026-07-25");

  const allItems = useMemo(() => spaces.flatMap(space => space.items.map(item => ({ ...item, spaceId: space.id, spaceName: space.name, containerName: space.containers.find(container => container.id === item.containerId)?.name ?? null }))), [spaces]);
  const selectedSpace = spaces.find(space => space.id === selectedSpaceId) ?? null;
  const selectedContainer = selectedSpace?.containers.find(container => container.id === selectedContainerId) ?? null;
  const selectedLoan = loans.find(loan => loan.id === selectedLoanId) ?? null;
  const availableItems = allItems.filter(item => !loans.some(loan => loan.itemId === item.id) && item.status !== "outside" && item.status !== "lost");

  const resetForm = () => {
    setFormName(""); setFormDescription(""); setFormQuantity("1"); setFormSpaceId(selectedSpaceId ?? "garage"); setFormContainerId(selectedContainerId ?? "");
    setLendItemId(availableItems[0]?.id ?? ""); setBorrower(""); setLendNote(""); setDueDate("2026-07-25");
  };

  const openModal = (kind: Exclude<ModalKind, null>) => { resetForm(); setQuickAdd(false); setModal(kind); };
  const selectTab = (next: View) => { setSelectedSpaceId(null); setSelectedContainerId(null); setSelectedLoanId(null); setSearch(""); setView(next); };
  const mobileOnly = (feature: string) => notify(`You can use ${feature} in the full Synop mobile app`);

  const submitForm = (event: FormEvent) => {
    event.preventDefault();
    if (modal === "space") {
      if (!formName.trim()) return;
      const id = `space-${Date.now()}`;
      setSpaces(current => [...current, { id, name: formName.trim(), description: formDescription.trim() || "New storage space", tone: "#6b7f99", containers: [], items: [] }]);
      setModal(null); setView("inventory"); notify(`${formName.trim()} was added to Spaces`);
    } else if (modal === "container") {
      if (!formName.trim() || !formSpaceId) return;
      const id = `container-${Date.now()}`;
      setSpaces(current => current.map(space => space.id === formSpaceId ? { ...space, containers: [...space.containers, { id, name: formName.trim(), description: formDescription.trim() || "New container" }] } : space));
      setModal(null); setView("inventory"); setSelectedSpaceId(formSpaceId); notify(`${formName.trim()} container was added`);
    } else if (modal === "item") {
      if (!formName.trim() || !formSpaceId) return;
      const newItem: DemoItem = { id: `item-${Date.now()}`, name: formName.trim(), description: formDescription.trim() || "No description", quantity: Math.max(1, Number(formQuantity) || 1), containerId: formContainerId || null };
      setSpaces(current => current.map(space => space.id === formSpaceId ? { ...space, items: [...space.items, newItem] } : space));
      setModal(null); setView("inventory"); setSelectedSpaceId(formSpaceId); notify(`${formName.trim()} was added to inventory`);
    } else if (modal === "lend") {
      const item = allItems.find(candidate => candidate.id === lendItemId);
      if (!item || !borrower.trim()) return;
      setLoans(current => [...current, { id: `loan-${Date.now()}`, itemId: item.id, itemName: item.name, borrower: borrower.trim(), quantity: Math.max(1, Number(formQuantity) || 1), note: lendNote.trim(), dueDate, lentOn: "2026-07-15", location: `${item.spaceName}${item.containerName ? ` › ${item.containerName}` : ""}` }]);
      setSpaces(current => current.map(space => ({ ...space, items: space.items.map(candidate => candidate.id === item.id ? { ...candidate, status: "lent" } : candidate) })));
      setModal(null); setView("lending"); notify(`${item.name} is now lent to ${borrower.trim()}`);
    }
  };

  const returnLoan = (loan: DemoLoan) => {
    setLoans(current => current.filter(candidate => candidate.id !== loan.id));
    setSelectedLoanId(null);
    setSpaces(current => current.map(space => ({ ...space, items: space.items.map(item => item.id === loan.itemId ? { ...item, status: undefined } : item) })));
    notify(`${loan.itemName} was marked as returned`);
  };

  return <div className="replica-stage">
    <aside className="replica-guide"><span className="kicker">MOBILE-FAITHFUL DEMO</span><h3>Try the complete core flow.</h3><p>This preview follows Synop&apos;s real mobile layout while letting visitors organize Spaces, add inventory, and track a loan.</p><div className="guide-point"><b>1</b><span>Create or open a Space.</span></div><div className="guide-point"><b>2</b><span>Browse containers and items in the real grid layout.</span></div><div className="guide-point"><b>3</b><span>Lend an item and mark it returned.</span></div><div className="demo-disclaimer"><span>✓</span><div><b>Safe demo mode</b><small>Sample changes reset after refresh.</small></div></div></aside>

    <div className={`synop-device ${dark ? "is-dark" : ""}`}>
      <div className="device-status"><span>9:41</span><span>● ● ▰</span></div>
      <div className="synop-screen">
        {view === "home" && <HomeScreen dark={dark} setDark={setDark} segment={segment} setSegment={setSegment} spaces={spaces} loans={loans} setView={selectTab} notify={notify} />}
        {view === "inventory" && !selectedSpace && <SpacesScreen spaces={spaces} search={search} setSearch={setSearch} openSpace={id => { setSelectedSpaceId(id); setSearch(""); }} openModal={openModal} mobileOnly={mobileOnly} />}
        {view === "inventory" && selectedSpace && <SpaceDetail space={selectedSpace} container={selectedContainer} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} loans={loans} goBack={() => selectedContainer ? setSelectedContainerId(null) : setSelectedSpaceId(null)} openContainer={setSelectedContainerId} openLend={itemId => { resetForm(); setLendItemId(itemId); setModal("lend"); }} mobileOnly={mobileOnly} />}
        {view === "lending" && !selectedLoan && <LendingScreen loans={loans} openLoan={setSelectedLoanId} openLend={() => openModal("lend")} mobileOnly={mobileOnly} />}
        {view === "lending" && selectedLoan && <LoanDetail loan={selectedLoan} goBack={() => setSelectedLoanId(null)} returnLoan={() => returnLoan(selectedLoan)} mobileOnly={mobileOnly} />}
        {view === "outside" && <ToolsScreen mobileOnly={mobileOnly} />}
      </div>

      {view === "inventory" && selectedSpace ? <nav className="space-context-actions" aria-label="Space actions"><button onClick={() => openModal("container")}>+ Container</button><button onClick={() => openModal("item")}>+ Add Item</button></nav> : <nav className="floating-mobile-tabs" aria-label="Synop demo tabs"><button className={view === "home" ? "active" : ""} onClick={() => selectTab("home")} aria-label="Home"><img src="/app-icons/tabs/home.png" alt=""/><i /></button><button className={view === "inventory" ? "active" : ""} onClick={() => selectTab("inventory")} aria-label="Spaces"><img src="/app-icons/tabs/spaces.png" alt=""/><i /></button><button className="mobile-plus" onClick={() => setQuickAdd(true)} aria-label="Quick Add">+</button><button className={view === "lending" ? "active" : ""} onClick={() => selectTab("lending")} aria-label="Lending"><img src="/app-icons/tabs/lending.png" alt=""/><i /></button><button className={view === "outside" ? "active" : ""} onClick={() => selectTab("outside")} aria-label="Tools"><img src="/app-icons/tabs/tools.png" alt=""/><i /></button></nav>}

      {quickAdd && <div className="mobile-sheet-backdrop" onMouseDown={() => setQuickAdd(false)}><div className="mobile-action-sheet" onMouseDown={event => event.stopPropagation()}><span className="sheet-handle"/><div className="sheet-title"><b>Quick Add</b><button onClick={() => setQuickAdd(false)}>×</button></div>{[["space","Add Space","Create a new storage space","S"],["container","Add Container","Add a container inside a space","C"],["item","Add Item","Track a new item","I"],["lend","Lend","Lend an item to someone","L"]].map(([kind,title,description,mark]) => <button className="sheet-action" key={kind} onClick={() => openModal(kind as Exclude<ModalKind,null>)}><span>{mark}</span><span><b>{title}</b><small>{description}</small></span><strong>›</strong></button>)}</div></div>}
      {modal && <DemoForm kind={modal} spaces={spaces} availableItems={availableItems} name={formName} setName={setFormName} description={formDescription} setDescription={setFormDescription} quantity={formQuantity} setQuantity={setFormQuantity} spaceId={formSpaceId} setSpaceId={value => { setFormSpaceId(value); setFormContainerId(""); }} containerId={formContainerId} setContainerId={setFormContainerId} lendItemId={lendItemId} setLendItemId={setLendItemId} borrower={borrower} setBorrower={setBorrower} note={lendNote} setNote={setLendNote} dueDate={dueDate} setDueDate={setDueDate} close={() => setModal(null)} submit={submitForm} />}
      <div className="device-home-indicator" />
    </div>
  </div>;
}

function HomeScreen({ dark, setDark, segment, setSegment, spaces, loans, setView, notify }: { dark:boolean; setDark:(value:boolean)=>void; segment:"today"|"activity"|"alerts"; setSegment:(value:"today"|"activity"|"alerts")=>void; spaces:DemoSpace[]; loans:DemoLoan[]; setView:(view:View)=>void; notify:(message:string)=>void }) {
  const itemCount = spaces.reduce((total, space) => total + space.items.length, 0);
  const containerCount = spaces.reduce((total, space) => total + space.containers.length, 0);
  return <div className="app-page home-page"><div className="app-header home-header"><div><small>Good morning</small><h3>Alex</h3></div><div className="header-actions"><button onClick={() => notify("QR scanning is available in the full Synop mobile app")} aria-label="QR scanner"><i className="qr-symbol"/></button><button onClick={() => notify("Voice input is available in the full Synop mobile app")} aria-label="Voice input">●</button><button onClick={() => setDark(!dark)} aria-label="Toggle appearance">{dark ? "☀" : "☾"}</button><button onClick={() => notify("Settings are available in the full Synop mobile app")} aria-label="Settings">⚙</button></div></div><div className="mobile-stats"><button onClick={() => setView("inventory")}><b>{itemCount}</b><span>Items</span></button><button onClick={() => setView("inventory")}><b>{spaces.length}</b><span>Spaces</span></button><button onClick={() => setView("inventory")}><b>{containerCount}</b><span>Containers</span></button></div><button className="priority-card" onClick={() => setView("lending")}><span className="app-icon">↔</span><span><small>{loans.length ? "ACTIVE LENDING" : "NEXT STEP"}</small><b>{loans[0]?.itemName ?? "Add your first loan"}</b><em>{loans[0] ? `Lent to ${loans[0].borrower}` : "Track who has what"}</em></span><strong>›</strong></button><div className="mobile-segments">{(["today","activity","alerts"] as const).map(item => <button key={item} className={segment===item?"active":""} onClick={() => setSegment(item)}>{item[0].toUpperCase()+item.slice(1)}</button>)}</div>{segment==="today"&&<><div className="mobile-section-title"><b>Lending</b><button onClick={() => setView("lending")}>View all</button></div>{loans.slice(0,2).map(loan=><button className="mobile-card compact-row" key={loan.id} onClick={() => setView("lending")}><span className="active-dot purple"/><span><b>{loan.borrower}</b><small>{loan.itemName} · Due {formatShortDate(loan.dueDate)}</small></span><strong>›</strong></button>)}<div className="mobile-section-title"><b>Recently added</b><button onClick={() => setView("inventory")}>Spaces</button></div><div className="mobile-card recent-mobile">{spaces.flatMap(space=>space.items.map(item=>({...item,spaceName:space.name}))).slice(0,3).map(item=><button key={item.id} onClick={() => setView("inventory")}><span className="item-icon blue">{item.name[0]}</span><span><b>{item.name}</b><small>{item.spaceName}</small></span><em>›</em></button>)}</div></>}{segment==="activity"&&<div className="mobile-empty"><span>↻</span><b>Inventory activity</b><p>Your latest additions and moves appear here.</p></div>}{segment==="alerts"&&<div className="mobile-empty"><span>✓</span><b>No urgent alerts</b><p>Your tracked items look good.</p></div>}</div>;
}

function SpacesScreen({ spaces, search, setSearch, openSpace, openModal, mobileOnly }: { spaces:DemoSpace[]; search:string; setSearch:(value:string)=>void; openSpace:(id:string)=>void; openModal:(kind:Exclude<ModalKind,null>)=>void; mobileOnly:(feature:string)=>void }) {
  const filtered=spaces.filter(space=>`${space.name} ${space.description} ${space.items.map(item=>item.name).join(" ")}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="app-page spaces-page"><div className="app-header"><div><h2>Spaces</h2><p>Organize your belongings</p></div><button className="app-primary-pill" onClick={()=>openModal("space")}>+ Add Space</button></div><label className="mobile-search"><span>⌕</span><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search items & containers across all spaces..."/>{search&&<button onClick={()=>setSearch("")}>×</button>}</label><div className="space-controls"><span>{search?`${filtered.length} SEARCH RESULT${filtered.length===1?"":"S"}`:"YOUR SPACES"}</span><div><button onClick={()=>mobileOnly("List view")}>☷</button><button onClick={()=>mobileOnly("Grid view")}>▦</button><button onClick={()=>mobileOnly("Space filters")}>Filter⌄</button></div></div><div className="space-stack">{filtered.map(space=><button className="space-card" key={space.id} onClick={()=>openSpace(space.id)}><span className="space-color" style={{background:space.tone}}/><span><b>{space.name}</b><small>{space.items.length} items · {space.containers.length} containers</small></span><strong>›</strong></button>)}</div></div>;
}

function SpaceDetail({ space, container, search, setSearch, filter, setFilter, loans, goBack, openContainer, openLend, mobileOnly }: { space:DemoSpace; container:DemoContainer|null; search:string; setSearch:(value:string)=>void; filter:"all"|"containers"|"items"|"lent"; setFilter:(value:"all"|"containers"|"items"|"lent")=>void; loans:DemoLoan[]; goBack:()=>void; openContainer:(id:string)=>void; openLend:(itemId:string)=>void; mobileOnly:(feature:string)=>void }) {
  const sourceItems=container?space.items.filter(item=>item.containerId===container.id):space.items.filter(item=>!item.containerId);
  const sourceContainers=container?[]:space.containers;
  const entries=[...sourceContainers.map(value=>({kind:"container" as const,value})),...sourceItems.map(value=>({kind:"item" as const,value}))].filter(entry=>entry.value.name.toLowerCase().includes(search.toLowerCase())).filter(entry=>filter==="all"||(filter==="containers"&&entry.kind==="container")||(filter==="items"&&entry.kind==="item")||(filter==="lent"&&entry.kind==="item"&&loans.some(loan=>loan.itemId===entry.value.id)));
  return <div className="app-page space-detail-page"><div className="space-detail-header"><button onClick={goBack}>‹</button><b>{container?.name??space.name}</b><button onClick={()=>mobileOnly(container?"Container options":"Space options")}>⋮</button></div>{!container&&<button className="space-photo-placeholder" onClick={()=>mobileOnly("Space photos")}>+ Add Space Photo</button>}<label className="mobile-search"><span>⌕</span><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search containers & items..."/>{search&&<button onClick={()=>setSearch("")}>×</button>}</label><div className="mobile-segments detail-segments">{(["all","containers","items","lent"] as const).map(value=><button key={value} className={filter===value?"active":""} onClick={()=>setFilter(value)}>{value[0].toUpperCase()+value.slice(1)}</button>)}</div><div className="detail-toolbar"><span>{sourceContainers.length} container{sourceContainers.length===1?"":"s"} · {sourceItems.length} item{sourceItems.length===1?"":"s"}</span><div><button onClick={()=>mobileOnly("List view")}>☷</button><button className="selected" onClick={()=>mobileOnly("Grid view options")}>▦</button><button onClick={()=>mobileOnly("Inventory sorting")}>A-Z⌄</button></div></div><div className="space-grid">{entries.map(entry=>entry.kind==="container"?<button key={entry.value.id} className="grid-entry" onClick={()=>openContainer(entry.value.id)}><div className="grid-entry-art folder-art">▰</div><span><em>CONTAINER</em><b>{entry.value.name}</b><small>{space.items.filter(item=>item.containerId===entry.value.id).length} items</small></span></button>:<button key={entry.value.id} className="grid-entry" onClick={()=>openLend(entry.value.id)}><div className="grid-entry-art item-art">□</div><span>{entry.value.status&&<em className={`status-${entry.value.status}`}>{entry.value.status.toUpperCase()}</em>}<b>{entry.value.name}</b><small>Qty {entry.value.quantity}</small></span></button>)}</div>{entries.length===0&&<div className="mobile-empty grid-empty"><span>□</span><b>No contents here yet</b><p>Add an item or container below.</p></div>}</div>;
}

function LendingScreen({ loans, openLoan, openLend, mobileOnly }: { loans:DemoLoan[]; openLoan:(id:string)=>void; openLend:()=>void; mobileOnly:(feature:string)=>void }) { return <div className="app-page lending-page"><div className="app-header"><div><h2>Lending</h2><p>Track items you&apos;ve lent out</p></div><div className="app-header-buttons"><button onClick={()=>mobileOnly("Lending history")} aria-label="Lending history">↶</button><button className="app-primary-pill" onClick={openLend}>+ Lend Item</button></div></div>{loans.length?<><label className="mobile-search"><span>⌕</span><input placeholder="Search items or borrowers..."/></label><div className="space-controls"><span>{loans.length} ACTIVE ITEM{loans.length===1?"":"S"}</span><div><button onClick={()=>mobileOnly("Lending list view")}>☷</button><button onClick={()=>mobileOnly("Lending grid view")}>▦</button><button onClick={()=>mobileOnly("Lending sorting")}>Sort⌄</button></div></div><div className="loan-list">{loans.map(loan=><button className="loan-list-card" key={loan.id} onClick={()=>openLoan(loan.id)}><span className="active-dot purple"/><span><b>{loan.itemName}</b><small>Lent to {loan.borrower}</small><em>Due {formatShortDate(loan.dueDate)}</em></span><strong>›</strong></button>)}</div></>:<div className="mobile-empty tall"><span>↔</span><b>No Active Lendings</b><p>Lend an item from any space to start tracking.</p><button onClick={openLend}>+ Choose an Item to Lend</button></div>}</div>; }

function LoanDetail({ loan, goBack, returnLoan, mobileOnly }: { loan:DemoLoan; goBack:()=>void; returnLoan:()=>void; mobileOnly:(feature:string)=>void }) { return <div className="app-page loan-detail-page"><div className="space-detail-header"><button onClick={goBack}>‹</button><b>Lending details</b><button onClick={()=>mobileOnly("Lending options")}>⋮</button></div><div className="loan-hero"><span className="item-icon blue">{loan.itemName[0]}</span><h3>{loan.itemName}</h3><p>{loan.location}</p><i>IN PROGRESS</i></div><div className="detail-info-card"><span><small>BORROWED BY</small><b>{loan.borrower}</b></span><span><small>QUANTITY</small><b>{loan.quantity}</b></span><span><small>LENT ON</small><b>{formatLongDate(loan.lentOn)}</b></span><span><small>DUE BACK</small><b>{formatLongDate(loan.dueDate)}</b></span>{loan.note&&<span className="full-info"><small>NOTE</small><b>{loan.note}</b></span>}</div><button className="return-primary" onClick={returnLoan}><img src="/app-icons/actions/returned.png" alt=""/>Mark as returned</button><p className="return-hint">Synop will remind you where this item belongs after it is returned.</p></div>; }

function ToolsScreen({ mobileOnly }: { mobileOnly:(feature:string)=>void }) { const tools=[["▣","Outside Sessions","Track items taken out of the house with a checklist.","blue-tool"],["▦","QR scanner","Create printable QR labels and scan saved locations.","violet-tool"],["▥","Barcode Scanner","Scan product barcodes to find saved items instantly.","orange-tool"],["◆","Warranty Tracker","Track expiry dates before warranties end.","amber-tool"],["₱","Wishlist Savings","Save toward items on your wishlist and track progress.","green-tool"]]; return <div className="app-page tools-page"><div className="app-header"><div><h2>Tools</h2><p>Utilities connected to your inventory</p></div></div><span className="tool-label">AVAILABLE</span><div className="tool-stack">{tools.map(([icon,title,description,tone])=><button className="tool-info-card" key={title} onClick={()=>mobileOnly(title)}><span className={`tool-icon ${tone}`}>{icon}</span><span><b>{title}</b><small>{description}</small></span><strong>›</strong></button>)}</div></div>; }

function DemoForm({ kind, spaces, availableItems, name, setName, description, setDescription, quantity, setQuantity, spaceId, setSpaceId, containerId, setContainerId, lendItemId, setLendItemId, borrower, setBorrower, note, setNote, dueDate, setDueDate, close, submit }: { kind:Exclude<ModalKind,null>; spaces:DemoSpace[]; availableItems:(DemoItem&{spaceId:string;spaceName:string;containerName:string|null})[]; name:string;setName:(value:string)=>void;description:string;setDescription:(value:string)=>void;quantity:string;setQuantity:(value:string)=>void;spaceId:string;setSpaceId:(value:string)=>void;containerId:string;setContainerId:(value:string)=>void;lendItemId:string;setLendItemId:(value:string)=>void;borrower:string;setBorrower:(value:string)=>void;note:string;setNote:(value:string)=>void;dueDate:string;setDueDate:(value:string)=>void;close:()=>void;submit:(event:FormEvent)=>void }) {
  const titles={space:"Add Space",container:"Add Container",item:"Add Item",lend:"Lend an Item"}; const selectedSpace=spaces.find(space=>space.id===spaceId);
  return <div className="mobile-sheet-backdrop form-backdrop" onMouseDown={close}><form className="mobile-form-sheet" onSubmit={submit} onMouseDown={event=>event.stopPropagation()}><span className="sheet-handle"/><div className="sheet-title"><b>{titles[kind]}</b><button type="button" onClick={close}>×</button></div>{kind==="lend"?<><label>Choose item<select value={lendItemId} onChange={event=>setLendItemId(event.target.value)} required><option value="">Select an available item</option>{availableItems.map(item=><option value={item.id} key={item.id}>{item.name} — {item.spaceName}</option>)}</select></label><label>Borrower name<input value={borrower} onChange={event=>setBorrower(event.target.value)} placeholder="e.g. Jamie Martinez" required/></label><div className="form-row"><label>Quantity<input type="number" min="1" value={quantity} onChange={event=>setQuantity(event.target.value)}/></label><label>Due date<input type="date" value={dueDate} onChange={event=>setDueDate(event.target.value)}/></label></div><label>Note<textarea value={note} onChange={event=>setNote(event.target.value)} placeholder="What is it for?"/></label></>:<><label>{kind==="space"?"Space name":kind==="container"?"Container name":"Item name"}<input value={name} onChange={event=>setName(event.target.value)} placeholder={kind==="space"?"e.g. Garage":kind==="container"?"e.g. Tool cabinet":"e.g. Cordless drill"} required/></label><label>Description<textarea value={description} onChange={event=>setDescription(event.target.value)} placeholder="Optional details"/></label>{kind!=="space"&&<label>Space<select value={spaceId} onChange={event=>setSpaceId(event.target.value)}>{spaces.map(space=><option value={space.id} key={space.id}>{space.name}</option>)}</select></label>}{kind==="item"&&<><div className="form-row"><label>Container<select value={containerId} onChange={event=>setContainerId(event.target.value)}><option value="">Space root</option>{selectedSpace?.containers.map(container=><option value={container.id} key={container.id}>{container.name}</option>)}</select></label><label>Quantity<input type="number" min="1" value={quantity} onChange={event=>setQuantity(event.target.value)}/></label></div></>}</>}<button className="form-submit" type="submit">{kind==="lend"?"Confirm Lending":`Create ${titles[kind].replace("Add ","")}`}</button></form></div>;
}

function formatShortDate(value:string){return new Date(`${value}T00:00:00`).toLocaleDateString(undefined,{month:"short",day:"numeric"});}
function formatLongDate(value:string){return new Date(`${value}T00:00:00`).toLocaleDateString(undefined,{month:"long",day:"numeric",year:"numeric"});}
