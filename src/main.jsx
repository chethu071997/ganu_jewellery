import React, {useMemo,useState} from "react";
import {createRoot} from "react-dom/client";
import "./style.css";
const money=v=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(Number(v)||0);
const n=v=>Number.isFinite(Number(v))?Number(v):0;
function App(){
 const [shop,setShop]=useState("ಚೇತನ್ ಜ್ಯುವೆಲ್ಲರ್ಸ್"),[bill,setBill]=useState("001"),[date,setDate]=useState(new Date().toLocaleDateString("en-CA"));
 const [customer,setCustomer]=useState(""),[mobile,setMobile]=useState(""),[item,setItem]=useState("");
 const [rate24,setRate24]=useState("15000"),[purity,setPurity]=useState("22"),[weight,setWeight]=useState("");
 const [making,setMaking]=useState("0"),[waste,setWaste]=useState("0"),[extra,setExtra]=useState("0"),[gstOn,setGstOn]=useState(true);
 const [oldOn,setOldOn]=useState(false),[oldWeight,setOldWeight]=useState(""),[oldPurity,setOldPurity]=useState("22"),[oldCut,setOldCut]=useState("0"),[notes,setNotes]=useState("");
 const ks=[24,22,20,18,14];
 const c=useMemo(()=>{const rate=n(rate24)*n(purity)/24,gold=n(weight)*rate,mk=n(weight)*n(making),ww=n(weight)*n(waste)/100,wv=ww*rate,ex=n(extra),sub=gold+mk+wv+ex,gst=gstOn?sub*.03:0,total=sub+gst,or=n(rate24)*n(oldPurity)/24,og=oldOn?n(oldWeight)*or:0,cut=og*n(oldCut)/100,oldNet=og-cut;return {rate,gold,mk,ww,wv,ex,sub,gst,total,or,og,cut,oldNet,pay:Math.max(0,total-oldNet)}},[rate24,purity,weight,making,waste,extra,gstOn,oldOn,oldWeight,oldPurity,oldCut]);
 const field=(label,control)=><label className="field"><span>{label}</span>{control}</label>;
 const reset=()=>{setCustomer("");setMobile("");setItem("");setWeight("");setMaking("0");setWaste("0");setExtra("0");setOldOn(false);setOldWeight("");setOldPurity("22");setOldCut("0");setNotes("");setBill(String(Number(bill||0)+1).padStart(3,"0"));};
 return <main className="wrap">
  <header><div><small>ಜ್ಯುವೆಲ್ಲರಿ ಬಿಲ್ಲಿಂಗ್ ವ್ಯವಸ್ಥೆ</small><h1>{shop}</h1><p>ಚಿನ್ನದ ಬಿಲ್ · ಹಳೆಯ ಚಿನ್ನ ಕಡಿತ · GST ಲೆಕ್ಕಾಚಾರ</p></div><div className="actions no-print"><button className="light" onClick={()=>window.print()}>ಬಿಲ್ ಪ್ರಿಂಟ್ / PDF</button><button onClick={reset}>ಹೊಸ ಬಿಲ್</button></div></header>
  <section><h2>ಅಂಗಡಿ ಮತ್ತು ಗ್ರಾಹಕರ ವಿವರ</h2><div className="grid">
   {field("ಅಂಗಡಿ ಹೆಸರು",<input value={shop} onChange={e=>setShop(e.target.value)}/>)}{field("ಬಿಲ್ ಸಂಖ್ಯೆ",<input value={bill} onChange={e=>setBill(e.target.value)}/>)}{field("ದಿನಾಂಕ",<input type="date" value={date} onChange={e=>setDate(e.target.value)}/>)}
   {field("ಗ್ರಾಹಕರ ಹೆಸರು",<input placeholder="Customer name" value={customer} onChange={e=>setCustomer(e.target.value)}/>)}{field("ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",<input placeholder="Mobile number" value={mobile} onChange={e=>setMobile(e.target.value)}/>)}{field("ಆಭರಣದ ಹೆಸರು",<input placeholder="Chain / Ring" value={item} onChange={e=>setItem(e.target.value)}/>)}
  </div></section>
  <section><h2>ಚಿನ್ನದ ದರ ಮತ್ತು ಕ್ಯಾರೆಟ್ ಪರಿವರ್ತನೆ</h2><div className="grid">
   {field("24 ಕ್ಯಾರೆಟ್ ದರ (₹ / ಗ್ರಾಂ)",<input type="number" min="0" value={rate24} onChange={e=>setRate24(e.target.value)}/> )}
   {field("ಬಿಲ್ಲಿನ ಕ್ಯಾರೆಟ್",<select value={purity} onChange={e=>setPurity(e.target.value)}>{ks.map(k=><option key={k} value={k}>{k}K {k===22?"(916)":k===18?"(750)":""}</option>)}</select>)}
   {field("ಆಯ್ದ ಕ್ಯಾರೆಟ್ ದರ",<input readOnly value={money(c.rate)+" / ಗ್ರಾಂ"}/>)}
  </div><div className="rates">{ks.map(k=><div key={k}><b>{k}K</b><span>{money(n(rate24)*k/24)} / ಗ್ರಾಂ</span></div>)}</div><p className="hint">24K ದರ × ಕ್ಯಾರೆಟ್ ÷ 24 ಆಧಾರದ ಅಂದಾಜು ಪರಿವರ್ತನೆ. ನಿಜವಾದ ಅಂಗಡಿ ದರವನ್ನು ಪರಿಶೀಲಿಸಿ.</p></section>
  <section><h2>ಹೊಸ ಚಿನ್ನದ ಬಿಲ್ ವಿವರ</h2><div className="grid">
   {field("ಚಿನ್ನದ ತೂಕ (ಗ್ರಾಂ)",<input type="number" min="0" step="0.001" value={weight} onChange={e=>setWeight(e.target.value)}/>)}{field("ಮೇಕಿಂಗ್ ಚಾರ್ಜ್ (₹ / ಗ್ರಾಂ)",<input type="number" min="0" value={making} onChange={e=>setMaking(e.target.value)}/>)}{field("ವೇಸ್ಟೇಜ್ (%)",<input type="number" min="0" step="0.01" value={waste} onChange={e=>setWaste(e.target.value)}/>)}{field("ಹೆಚ್ಚುವರಿ ಮೊತ್ತ (₹)",<input type="number" min="0" value={extra} onChange={e=>setExtra(e.target.value)}/>)}<label className="check"><input type="checkbox" checked={gstOn} onChange={e=>setGstOn(e.target.checked)}/> 3% GST ಸೇರಿಸಿ</label>
  </div></section>
  <section><div className="between"><h2>ಹಳೆಯ ಚಿನ್ನ ಕಡಿತ (Old Gold Less)</h2><label className="check"><input type="checkbox" checked={oldOn} onChange={e=>setOldOn(e.target.checked)}/> ಹಳೆಯ ಚಿನ್ನ ಸೇರಿಸಿ</label></div>
   {oldOn&&<div className="grid">{field("ಹಳೆಯ ಚಿನ್ನದ ತೂಕ (ಗ್ರಾಂ)",<input type="number" min="0" step="0.001" value={oldWeight} onChange={e=>setOldWeight(e.target.value)}/>)}{field("ಹಳೆಯ ಚಿನ್ನದ ಕ್ಯಾರೆಟ್",<select value={oldPurity} onChange={e=>setOldPurity(e.target.value)}>{ks.map(k=><option key={k} value={k}>{k}K</option>)}</select>)}{field("ಕಡಿತ (%)",<input type="number" min="0" max="100" value={oldCut} onChange={e=>setOldCut(e.target.value)}/>)}{field("ಹಳೆಯ ಚಿನ್ನದ ದರ",<input readOnly value={money(c.or)}/>)}{field("ಕಡಿತಕ್ಕೂ ಮುಂಚಿನ ಮೊತ್ತ",<input readOnly value={money(c.og)}/>)}{field("ಕಡಿತದ ಮೊತ್ತ",<input readOnly value={money(c.cut)}/>)}</div>}
  </section>
  <section><h2>ಬಿಲ್ ಲೆಕ್ಕಾಚಾರ</h2><div className="totals">
   <span>ಚಿನ್ನದ ಮೊತ್ತ</span><b>{money(c.gold)}</b><span>ಮೇಕಿಂಗ್ ಚಾರ್ಜ್</span><b>{money(c.mk)}</b><span>ವೇಸ್ಟೇಜ್ ತೂಕ ({c.ww.toFixed(3)} ಗ್ರಾಂ)</span><b>{money(c.wv)}</b><span>ಹೆಚ್ಚುವರಿ ಮೊತ್ತ</span><b>{money(c.ex)}</b><span>ಉಪಮೊತ್ತ</span><b>{money(c.sub)}</b><span>GST {gstOn?"(3%)":"(ಅನ್ವಯಿಸಿಲ್ಲ)"}</span><b>{money(c.gst)}</b><span className="grand">ಒಟ್ಟು ಮೊತ್ತ</span><b className="grand">{money(c.total)}</b>{oldOn&&<><span>ಹಳೆಯ ಚಿನ್ನದ ಮೌಲ್ಯ ಕಡಿತ</span><b className="minus">− {money(c.oldNet)}</b></>}
  </div><div className="pay"><b>ಗ್ರಾಹಕರು ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ</b><strong>{money(c.pay)}</strong></div>{field("ಟಿಪ್ಪಣಿ",<textarea rows="2" value={notes} onChange={e=>setNotes(e.target.value)}/>)}<div className="actions no-print"><button onClick={()=>window.print()}>ಬಿಲ್ ಪ್ರಿಂಟ್ / PDF</button><button className="light" onClick={reset}>ಹೊಸ ಬಿಲ್ ಪ್ರಾರಂಭಿಸಿ</button></div><p className="hint">ತೆರಿಗೆ, ಶುದ್ಧತೆ ಮತ್ತು ದರಗಳನ್ನು ಅಂಗಡಿಯ ನಿಯಮಗಳ ಪ್ರಕಾರ ಪರಿಶೀಲಿಸಿ.</p></section>
  <article className="print-only"><h2>{shop} — ಬಿಲ್</h2><p>ಬಿಲ್: {bill}　ದಿನಾಂಕ: {date}</p><p>ಗ್ರಾಹಕರು: {customer||"—"}　ಮೊಬೈಲ್: {mobile||"—"}</p><p>ಆಭರಣ: {item||"—"}　ಕ್ಯಾರೆಟ್: {purity}K　ತೂಕ: {n(weight).toFixed(3)} ಗ್ರಾಂ</p><hr/><div className="totals"><span>ಚಿನ್ನದ ಮೊತ್ತ</span><b>{money(c.gold)}</b><span>ಮೇಕಿಂಗ್ ಚಾರ್ಜ್</span><b>{money(c.mk)}</b><span>ವೇಸ್ಟೇಜ್ ({waste}%)</span><b>{money(c.wv)}</b><span>ಹೆಚ್ಚುವರಿ ಮೊತ್ತ</span><b>{money(c.ex)}</b><span>ಉಪಮೊತ್ತ</span><b>{money(c.sub)}</b><span>GST</span><b>{money(c.gst)}</b><span>ಒಟ್ಟು ಮೊತ್ತ</span><b>{money(c.total)}</b>{oldOn&&<><span>ಹಳೆಯ ಚಿನ್ನ ಕಡಿತ</span><b>− {money(c.oldNet)}</b></>}<span className="grand">ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ</span><b className="grand">{money(c.pay)}</b></div>{notes&&<p>ಟಿಪ್ಪಣಿ: {notes}</p>}<p className="sign">ಗ್ರಾಹಕರ ಸಹಿ __________________　ಅಂಗಡಿ ಸಹಿ __________________</p></article>
 </main>
}
createRoot(document.getElementById("root")).render(<App/>);
