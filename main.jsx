import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import {
  Droplets, Phone, MessageCircle, Menu, X, ShieldCheck, Wrench,
  ShoppingCart, Package, CalendarDays, MapPin, ArrowRight, Settings,
  LogOut, LayoutDashboard, Users, ClipboardList, Boxes, FileText,
  Bell, Search, Plus, AlertTriangle
} from "lucide-react";
import "./styles.css";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const BUSINESS = {
  name: "RS AQUA TECH",
  owner: "RAJESH R",
  phone: "8344264910",
  whatsapp: "8344264910",
  upi: "rajeshftr98-5@oksbi",
  address: "No.25, Sundrambal Nagar, Acharya Complex, Velayuthampalayam, Karur - 639117",
  tagline: "ASSURING PURITY"
};

function wa(text) {
  return `https://wa.me/91${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <div className="container nav">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <div className="logoMark"><Droplets size={25}/></div>
        <div><strong>RS AQUA TECH</strong><span>{BUSINESS.tagline}</span></div>
      </Link>
      <button className="mobileMenu" onClick={() => setOpen(!open)}>{open ? <X/>:<Menu/>}</button>
      <nav className={open ? "navLinks open":"navLinks"}>
        <Link to="/products" onClick={()=>setOpen(false)}>RO Purifiers</Link>
        <Link to="/service" onClick={()=>setOpen(false)}>RO Service</Link>
        <Link to="/spare-parts" onClick={()=>setOpen(false)}>Spare Parts</Link>
        <Link to="/about" onClick={()=>setOpen(false)}>About</Link>
        <Link to="/contact" onClick={()=>setOpen(false)}>Contact</Link>
        <Link className="ownerLink" to="/owner/login" onClick={()=>setOpen(false)}><Settings size={16}/> Owner</Link>
      </nav>
      <div className="navActions">
        <a href={`tel:${BUSINESS.phone}`} className="iconBtn"><Phone size={18}/></a>
        <a href={wa("Hello RS AQUA TECH, I would like to know more about your RO Water Purifiers and services.")} target="_blank" className="iconBtn wa"><MessageCircle size={18}/></a>
      </div>
    </div>
  </header>
}

function Footer() {
  return <footer className="footer">
    <div className="container footerGrid">
      <div><div className="brand"><div className="logoMark"><Droplets/></div><div><strong>RS AQUA TECH</strong><span>{BUSINESS.tagline}</span></div></div><p>RO Water Purifier Sales & Service<br/>CCTV • Solar • UPS • Battery</p></div>
      <div><h4>Quick Links</h4><Link to="/products">RO Purifiers</Link><Link to="/service">Book Service</Link><Link to="/contact">Contact</Link></div>
      <div><h4>Contact</h4><a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phone}</a><a href={wa("Hello RS AQUA TECH, I need assistance.")} target="_blank">WhatsApp</a><p>{BUSINESS.address}</p></div>
    </div>
    <div className="container footerBottom">© 2026 RS AQUA TECH. All Rights Reserved. <Link to="/owner/login">Owner Login</Link></div>
  </footer>
}

function PublicLayout({children}) {
  return <><Header/><main>{children}</main><div className="mobileBar"><a href={`tel:${BUSINESS.phone}`}><Phone/>Call</a><a href={wa("Hello RS AQUA TECH, I need assistance.")} target="_blank"><MessageCircle/>WhatsApp</a><Link to="/service"><CalendarDays/>Book Service</Link></div><Footer/></>
}

function Home() {
  return <PublicLayout>
    <section className="hero"><div className="container heroGrid"><div>
      <div className="eyebrow"><span></span> VELAYUTHAMPALAYAM • KARUR</div>
      <h1>Pure Water.<br/><em>Better Living.</em></h1>
      <p className="heroText">Quality RO Water Purifiers, Professional Installation, Reliable Service & Genuine Spare Parts.</p>
      <div className="actions"><Link className="btn primary" to="/service">Book RO Service <ArrowRight/></Link><Link className="btn secondary" to="/products">Shop RO Purifiers</Link></div>
      <div className="trustRow"><div><ShieldCheck/> Genuine Parts</div><div><Wrench/> Professional Service</div></div>
    </div><div className="heroVisual"><div className="orb"></div><div className="machine"><Droplets size={110}/><b>PURE</b><small>WATER</small></div></div></div></section>
    <section className="section"><div className="container"><div className="sectionHead"><div><div className="eyebrow">WHAT WE DO</div><h2>Everything your water system needs.</h2></div><Link to="/service" className="textLink">Book a service <ArrowRight/></Link></div>
      <div className="cards four"><ServiceCard icon={<Droplets/>} title="RO Purifier Sales" text="Browse owner-added RO products and enquire or order." link="/products"/><ServiceCard icon={<Wrench/>} title="RO Service & Repair" text="Installation, maintenance, repair and genuine spare parts." link="/service"/><ServiceCard icon={<ShieldCheck/>} title="CCTV & Solar" text="Sales and service for your technology needs." link="/contact"/><ServiceCard icon={<Package/>} title="UPS & Battery" text="Reliable sales and service support." link="/contact"/></div>
    </div></section>
    <section className="section light"><div className="container split"><div><div className="eyebrow">WHY RS AQUA TECH</div><h2>Built around trust, quality and service.</h2><p>Professional RO purifier sales, installation, service, repair and genuine spare parts in Velayuthampalayam, Karur.</p></div><div className="featureList"><Feature title="Quality Products"/><Feature title="Professional Installation"/><Feature title="Genuine Spare Parts"/><Feature title="Reliable Service"/><Feature title="Customer Support"/></div></div></section>
  </PublicLayout>
}

function ServiceCard({icon,title,text,link}) { return <Link className="card serviceCard" to={link}><div className="cardIcon">{icon}</div><h3>{title}</h3><p>{text}</p><span>Explore <ArrowRight/></span></Link> }
function Feature({title}) { return <div className="feature"><ShieldCheck/><span>{title}</span></div> }

function Products() {
  const [products,setProducts]=useState([]);
  useEffect(()=>{ if(supabase) supabase.from("products").select("*").eq("is_archived",false).order("created_at",{ascending:false}).then(({data})=>setProducts(data||[])); },[]);
  return <PublicLayout><section className="pageHero"><div className="container"><div className="eyebrow">RO PURIFIERS</div><h1>Choose your purifier.</h1><p>Only products added by RS AQUA TECH appear here.</p></div></section><section className="section"><div className="container"><div className="productGrid">
    {products.length ? products.map(p=><ProductCard key={p.id} p={p}/>) : <Empty text="Products will appear here once the owner adds them."/>}
  </div></div></section></PublicLayout>
}
function ProductCard({p}) { return <div className="productCard"><div className="productImage">{p.image_url?<img src={p.image_url} alt={p.name}/>:<Droplets size={64}/>}</div><div className="productBody"><small>{p.category||"RO Purifier"}</small><h3>{p.name}</h3><p>{p.description||"Quality water purification solution."}</p>{p.price!=null&&<strong className="price">₹{Number(p.price).toLocaleString("en-IN")}</strong>}<div className="actions"><Link className="btn primary small" to={`/order?product=${p.id}`}>Order</Link><a className="btn secondary small" target="_blank" href={wa(`Hello RS AQUA TECH, I am interested in ${p.name}. Please share available options and price.`)}>WhatsApp</a></div></div></div> }

function Service() {
  const [form,setForm]=useState({name:"",mobile:"",address:"",service_type:"RO General Service",preferred_date:"",preferred_time:"",message:""});
  const [done,setDone]=useState("");
  const submit=async e=>{e.preventDefault(); if(!supabase)return setDone("Database is not connected yet. Add Supabase keys to enable booking."); const {data,error}=await supabase.from("service_bookings").insert(form).select().single(); if(error)setDone(error.message); else setDone(`Booking received. Reference: ${data.reference_no}`);};
  return <PublicLayout><section className="pageHero"><div className="container"><div className="eyebrow">SERVICE</div><h1>Book RO Service.</h1><p>Tell us what you need and your preferred time.</p></div></section><section className="section"><div className="container narrow">{done&&<div className="notice">{done}</div>}<form className="form card" onSubmit={submit}><div className="formGrid"><Field label="Name" value={form.name} onChange={v=>setForm({...form,name:v})} required/><Field label="Mobile" value={form.mobile} onChange={v=>setForm({...form,mobile:v})} required/><Field label="Address" value={form.address} onChange={v=>setForm({...form,address:v})} required/><label>Service Required<select value={form.service_type} onChange={e=>setForm({...form,service_type:e.target.value})}>{["RO Installation","RO General Service","Filter Replacement","Membrane Replacement","Pump Replacement","Repair","TDS Checking","RO Cleaning & Maintenance","Other"].map(x=><option key={x}>{x}</option>)}</select></label><Field label="Preferred Date" type="date" value={form.preferred_date} onChange={v=>setForm({...form,preferred_date:v})} required/><Field label="Preferred Time" type="time" value={form.preferred_time} onChange={v=>setForm({...form,preferred_time:v})} required/></div><label>Additional Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><button className="btn primary" type="submit">Submit Booking <ArrowRight/></button></form></div></section></PublicLayout>
}
function Field({label,value,onChange,type="text",required=false}) {return <label>{label}<input type={type} value={value} onChange={e=>onChange(e.target.value)} required={required}/></label>}

function Order() {
  const params=new URLSearchParams(location.search), productId=params.get("product");
  const [product,setProduct]=useState(null),[method,setMethod]=useState("COD"),[form,setForm]=useState({name:"",mobile:"",address:"",quantity:1,message:""}),[done,setDone]=useState("");
  useEffect(()=>{if(supabase&&productId)supabase.from("products").select("*").eq("id",productId).single().then(({data})=>setProduct(data));},[productId]);
  const submit=async e=>{e.preventDefault(); if(!supabase)return setDone("Database is not connected yet. Add Supabase keys to enable orders."); if(!product)return; const total=Number(product.price||0)*Number(form.quantity||1); const {data,error}=await supabase.rpc("create_machine_order",{p_customer_name:form.name,p_mobile:form.mobile,p_address:form.address,p_payment_method:method,p_message:form.message,p_product_id:product.id,p_quantity:Number(form.quantity),p_total:total}); if(error)setDone(error.message);else setDone(`Order received: ${data.order_no}. Payment: ${method==="COD"?"Cash on Delivery":"UPI - verification pending"}.`);};
  return <PublicLayout><section className="pageHero"><div className="container"><div className="eyebrow">MACHINE ORDER</div><h1>Order your purifier.</h1><p>Choose COD or UPI. UPI payments are verified by the owner.</p></div></section><section className="section"><div className="container narrow">{done&&<div className="notice">{done}</div>}{product?<form className="form card" onSubmit={submit}><div className="orderPreview"><div className="productImage small">{product.image_url?<img src={product.image_url} alt={product.name}/>:<Droplets/>}</div><div><small>{product.category}</small><h3>{product.name}</h3><strong className="price">₹{Number(product.price||0).toLocaleString("en-IN")}</strong></div></div><div className="formGrid"><Field label="Name" value={form.name} onChange={v=>setForm({...form,name:v})} required/><Field label="Mobile / WhatsApp" value={form.mobile} onChange={v=>setForm({...form,mobile:v})} required/><Field label="Address" value={form.address} onChange={v=>setForm({...form,address:v})} required/><Field label="Quantity" type="number" value={form.quantity} onChange={v=>setForm({...form,quantity:v})} required/></div><div className="paymentChoices"><button type="button" className={method==="COD"?"payChoice active":"payChoice"} onClick={()=>setMethod("COD")}><b>Cash on Delivery</b><span>Pay when delivered</span></button><button type="button" className={method==="UPI"?"payChoice active":"payChoice"} onClick={()=>setMethod("UPI")}><b>UPI Payment</b><span>{BUSINESS.upi}</span></button></div>{method==="UPI"&&<div className="upiBox"><b>UPI ID</b><strong>{BUSINESS.upi}</strong><button type="button" onClick={()=>navigator.clipboard?.writeText(BUSINESS.upi)}>Copy UPI ID</button><p>Complete payment externally. The owner will verify the UTR before marking it paid.</p></div>}<label>Additional Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><button className="btn primary" type="submit">Place Order <ArrowRight/></button></form>:<Empty text="Select a product from the RO Purifiers page."/>}</div></section></PublicLayout>
}

function About(){return <PublicLayout><section className="pageHero"><div className="container"><div className="eyebrow">ABOUT</div><h1>Assuring Purity.</h1><p>RS AQUA TECH provides RO water purifier sales, installation, service, repair and genuine spare parts in Velayuthampalayam, Karur.</p></div></section><section className="section"><div className="container split"><div><h2>Quality. Reliability. Professional Service.</h2><p>We also support CCTV, Solar, UPS and Battery sales & service. Customer support is at the center of our work.</p></div><div className="card"><h3>RS AQUA TECH</h3><p>{BUSINESS.address}</p><a className="btn primary" href={`tel:${BUSINESS.phone}`}>Call {BUSINESS.phone}</a></div></div></section></PublicLayout>}
function Contact(){return <PublicLayout><section className="pageHero"><div className="container"><div className="eyebrow">CONTACT</div><h1>Let's connect.</h1><p>For RO service, machine enquiries and support.</p></div></section><section className="section"><div className="container contactGrid"><div className="card"><MapPin/><h3>Address</h3><p>{BUSINESS.address}</p></div><div className="card"><Phone/><h3>Phone</h3><p>{BUSINESS.phone}</p><a className="btn primary" href={`tel:${BUSINESS.phone}`}>Call Now</a></div><div className="card"><MessageCircle/><h3>WhatsApp</h3><p>{BUSINESS.whatsapp}</p><a className="btn primary" target="_blank" href={wa("Hello RS AQUA TECH, I would like to know more about your services.")}>WhatsApp</a></div></div></section></PublicLayout>}
function SpareParts(){return <PublicLayout><section className="pageHero"><div className="container"><div className="eyebrow">SPARE PARTS</div><h1>Genuine RO spare parts.</h1><p>Ask for availability and price.</p></div></section><section className="section"><div className="container cards four">{["RO Membrane","Booster Pump","Sediment Filter","Pre Carbon Filter","Post Carbon Filter","Filter Housing","SMPS","Solenoid Valve","Flow Restrictor","Connectors","Tubes","Fittings"].map(x=><div className="card serviceCard" key={x}><div className="cardIcon"><Package/></div><h3>{x}</h3><a className="textLink" target="_blank" href={wa(`Hello RS AQUA TECH, I need ${x}. Please share availability and price.`)}>Ask on WhatsApp <ArrowRight/></a></div>)}</div></section></PublicLayout>}

function OwnerLogin(){
  const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState(""),nav=useNavigate();
  const submit=async e=>{e.preventDefault();if(!supabase)return setError("Supabase is not configured. Add environment variables first.");const {error}=await supabase.auth.signInWithPassword({email,password});if(error)setError(error.message);else nav("/owner");};
  return <div className="authPage"><div className="authCard"><Link to="/" className="brand"><div className="logoMark"><Droplets/></div><div><strong>RS AQUA TECH</strong><span>OWNER ACCESS</span></div></Link><h1>Owner Login</h1><p>Private business management access.</p>{error&&<div className="error">{error}</div>}<form className="form" onSubmit={submit}><Field label="Email" value={email} onChange={setEmail} required/><Field label="Password" type="password" value={password} onChange={setPassword} required/><button className="btn primary" type="submit">Sign In</button></form><Link to="/" className="back">← Back to website</Link></div></div>
}

const ownerItems=[["Dashboard",LayoutDashboard],["Bookings",CalendarDays],["Orders",ShoppingCart],["Customers",Users],["Services",ClipboardList],["Products",Package],["Inventory",Boxes],["Payments",FileText],["Notifications",Bell],["Settings",Settings]];
function Owner(){
  const [session,setSession]=useState(null),[tab,setTab]=useState("Dashboard"),[stats,setStats]=useState({bookings:0,orders:0,customers:0,low:0}),nav=useNavigate();
  useEffect(()=>{if(!supabase){nav("/owner/login");return;}supabase.auth.getSession().then(({data})=>{if(!data.session)nav("/owner/login");else setSession(data.session)});},[]);
  useEffect(()=>{if(!supabase)return; Promise.all([supabase.from("service_bookings").select("*",{count:"exact",head:true}),supabase.from("machine_orders").select("*",{count:"exact",head:true}),supabase.from("customers").select("*",{count:"exact",head:true}),supabase.from("products").select("*",{count:"exact",head:true}).lte("stock_quantity",5).eq("is_archived",false)]).then(r=>setStats({bookings:r[0].count||0,orders:r[1].count||0,customers:r[2].count||0,low:r[3].count||0}));},[tab]);
  const logout=async()=>{await supabase?.auth.signOut();nav("/owner/login")};
  if(!session)return null;
  return <div className="ownerShell"><aside className="sidebar"><Link to="/" className="brand"><div className="logoMark"><Droplets/></div><div><strong>RS AQUA TECH</strong><span>OWNER</span></div></Link><div className="sideNav">{ownerItems.map(([name,Icon])=><button className={tab===name?"active":""} key={name} onClick={()=>setTab(name)}><Icon size={18}/>{name}</button>)}</div><button className="logout" onClick={logout}><LogOut size={18}/> Sign out</button></aside><section className="ownerMain"><div className="ownerTop"><div><div className="eyebrow">BUSINESS COMMAND CENTER</div><h1>Good day, RAJESH.</h1></div><div className="ownerUser">{session.user.email}</div></div>{tab==="Dashboard"?<Dashboard stats={stats}/>:<OwnerPlaceholder tab={tab}/>}</section></div>
}
function Dashboard({stats}){return <div><div className="statGrid"><Stat title="Bookings" value={stats.bookings} icon={CalendarDays}/><Stat title="Orders" value={stats.orders} icon={ShoppingCart}/><Stat title="Customers" value={stats.customers} icon={Users}/><Stat title="Low Stock" value={stats.low} icon={AlertTriangle} alert/></div><div className="ownerCards"><div className="card"><h3>Quick Actions</h3><div className="quick"><button><Plus/> New Customer</button><button><Plus/> New Service</button><button><Plus/> New Order</button><button><Plus/> Add Product</button><button><Plus/> Add Stock</button><button><Plus/> Create Invoice</button></div></div><div className="card"><h3>Business priorities</h3><div className="priority"><span>Due tomorrow</span><b>Review service reminders</b></div><div className="priority"><span>Inventory</span><b>Review low-stock items</b></div><div className="priority"><span>Payments</span><b>Verify submitted UPI payments</b></div></div></div></div>}
function Stat({title,value,icon:Icon,alert}){return <div className={"stat "+(alert?"alert":"")}><Icon/><span>{title}</span><strong>{value}</strong></div>}
function OwnerPlaceholder({tab}){return <div className="card ownerPlaceholder"><Search/><h2>{tab}</h2><p>This module is wired to the platform architecture and is ready for its database-backed management screens. Add the corresponding records from Supabase and extend this module without changing the public website.</p><small>Production note: external integrations such as Meta WhatsApp Cloud API and payment gateways require server-side credentials/configuration.</small></div>}
function Empty({text}){return <div className="empty"><Package/><h3>Nothing here yet</h3><p>{text}</p></div>}

function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/products" element={<Products/>}/><Route path="/service" element={<Service/>}/><Route path="/order" element={<Order/>}/><Route path="/spare-parts" element={<SpareParts/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/owner/login" element={<OwnerLogin/>}/><Route path="/owner" element={<Owner/>}/></Routes>}
createRoot(document.getElementById("root")).render(<BrowserRouter><App/></BrowserRouter>);
