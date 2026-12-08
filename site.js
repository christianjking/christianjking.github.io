// Shared helpers, theme and menu used by every page. You normally don't need to edit this.
(function(){
const S=window.SITE||{}, T=S.theme||{}, E=S.effects||{};
const h=(tag,attrs,...kids)=>{const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attrs||{})){if(v==null||v==="")continue;k==="class"?e.className=v:e.setAttribute(k,v)}
  kids.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c)});return e};
const link=l=>h("a",{href:l.url,...(/^https?:/.test(l.url)?{target:"_blank",rel:"noopener"}:{})},l.label);
const list=(items,cls)=>h("ul",{class:cls},(items||[]).map(i=>h("li",{},typeof i==="string"?i:link(i))));
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches, root=document.documentElement;
const slug=(p,i)=>p.slug||"p"+(i+1);
// Project pages live in /entries/, so file paths from config.js need "../" there
const entryId=document.body.dataset.project, base=entryId?"../":"";
const A=p=>!p||/^(https?:|\/|data:|\.\.\/)/.test(p)?p:base+p;

// Theme colors and fonts
const st=document.createElement("style");
st.textContent=`:root{--accent:${T.accent||"#00195E"};--glow:${T.glow||"#263DBD"};${T.headingFont?`--heading:"${T.headingFont}",system-ui,sans-serif;`:""}${T.bodyFont?`--body:"${T.bodyFont}",system-ui,sans-serif;`:""}}`;
document.head.append(st);
const fams=[T.headingFont,T.bodyFont].filter(Boolean).map(f=>encodeURIComponent(f).replace(/%20/g,"+")+":400,600,700");
if(fams.length)document.head.append(h("link",{rel:"stylesheet",href:"https://fonts.googleapis.com/css?family="+fams.join("|")+"&display=swap"}));
document.title=`${S.name||"Portfolio"} – ${S.role||"Engineer"}`;

// Pop-out menu
const titles={about:"Introduction",projects:"Projects",experience:"Experience",skills:"Skills",contact:"Contact"};
function menu(order,onHome){
  const pre=onHome?"":base+"index.html";
  const items=[["Home",pre+"#home"],...order.map(k=>[titles[k],pre+"#"+k])];
  const btn=h("button",{class:"menu-btn",id:"mb","aria-expanded":"false","aria-controls":"mp"},h("i",{"aria-hidden":"true"}),"Menu");
  const panel=h("nav",{class:"menu-panel",id:"mp","aria-label":"Pages and sections"},
    h("ul",{},items.map(([t,u])=>h("li",{},h("a",{href:u},t)))));
  document.body.prepend(btn,panel);
  const set=o=>{panel.classList.toggle("open",o);btn.setAttribute("aria-expanded",String(o))};
  btn.addEventListener("click",e=>{e.stopPropagation();set(!panel.classList.contains("open"))});
  panel.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
  document.addEventListener("click",e=>{if(!panel.contains(e.target))set(false)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.classList.contains("open")){set(false);btn.focus()}});
}

// Fade-in on scroll
function reveal(sel){
  if(E.reveal===false||calm||!("IntersectionObserver"in window))return;
  root.classList.add("fx-reveal");
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll(sel).forEach(el=>{el.classList.add("rv");io.observe(el)});
}
// Photo slots: <figure data-photo="file.jpg"> becomes an image; an empty data-photo shows a placeholder box
function photos(scope){
  scope.querySelectorAll("img[src]").forEach(i=>i.setAttribute("src",A(i.getAttribute("src"))));
  scope.querySelectorAll("figure[data-photo]").forEach(f=>{const s=f.dataset.photo;
    f.prepend(s?h("img",{src:A(s),alt:f.dataset.alt||"",loading:"lazy"}):h("div",{class:"ph"},'Add a photo here: put your file name in this figure\u2019s data-photo'))});
}
// Resume entry: built from education, experience, projects and skills in config.js
function cv(el){
  const P=S.projects||[];
  if((S.resumeStyle||"pdf")==="pdf"&&S.resume){
    el.append(h("p",{},h("a",{class:"btn",href:A(S.resume),download:S.resume.split("/").pop()},"Download resume (PDF)")),
      h("object",{class:"pdf",data:A(S.resume),type:"application/pdf","aria-label":"Resume PDF"}));
    return}
  const ed=(S.education||[]).map(e=>h("p",{},h("strong",{},e.program),", "+e.school+(e.period?" ("+e.period+")":"")));
  const ex=(S.experience||[]).map(x=>h("div",{class:"job"},h("time",{},x.period),h("div",{},h("h4",{},x.role+", "+x.org),h("ul",{},(x.points||[]).map(t=>h("li",{},t))))));
  const pr=P.map((p,k)=>[p,k]).filter(([p])=>!p.inProgress&&p.slug!==entryId).map(([p,k])=>h("li",{},h("a",{href:slug(p,k)+".html"},p.title),[p.role,p.year].filter(Boolean).length?" \u2013 "+[p.role,p.year].filter(Boolean).join(", "):""));
  const sk=(S.skills||[]).map(g=>h("p",{},h("strong",{},g.group+": "),g.items.join(", ")));
  el.append(...[ed.length&&h("h3",{},"Education"),...ed,ex.length&&h("h3",{},"Experience"),...ex,pr.length&&h("h3",{},"Projects"),pr.length&&h("ul",{},pr),
    sk.length&&h("h3",{},"Skills"),...sk,S.resume&&h("p",{},h("a",{class:"btn",href:A(S.resume)},"Download resume (PDF)"))].filter(Boolean));
}
// Builds the top and bottom of a project page from config.js; the middle is your own HTML
function entry(){
  const P=S.projects||[], i=P.findIndex((p,k)=>slug(p,k)===entryId);
  menu((S.sections||[]).filter(k=>titles[k]),false);
  const art=document.querySelector(".entry"), body=art.querySelector(".entry-body");
  if(i<0){art.prepend(h("p",{},"No project in config.js has the slug \u201c"+entryId+"\u201d."));return}
  const p=P[i];
  document.title=p.title+" \u2013 "+(S.name||"Portfolio");
  const facts=[["Role",p.role],["Course",p.course],["Team",p.team],["Year",p.year],["Status",p.status],...(p.metrics||[]).map(m=>[m.label,m.value]),["Tools",(p.stack||[]).join(", ")]].filter(f=>f[1]);
  art.prepend(...[p.logo?h("img",{class:"org-logo",src:A(p.logo),alt:p.logoAlt||""}):null,
    h("p",{class:"meta"},"Entry "+String(i+1).padStart(2,"0")+(p.type?", "+p.type.toLowerCase():"")),h("h1",{},p.title),
    facts.length?h("dl",{class:"tb"},facts.map(([k,v])=>h("div",{},h("dt",{},k),h("dd",{},v)))):null,
    p.image?h("figure",{class:"cover"},h("img",{src:A(p.image),alt:p.title}),p.imageCaption?h("figcaption",{},p.imageCaption):null):null].filter(Boolean));
  const foot=[];
  if((p.shows||[]).length)foot.push(h("h4",{},"What this entry shows"),h("ul",{},p.shows.map(x=>h("li",{},x))));
  if((p.links||[]).length)foot.push(list(p.links,"plinks"));
  const nb=d=>{for(let q=i+d;q>=0&&q<P.length;q+=d)if(!P[q].inProgress)return q;return -1};
  const n=q=>q>=0?h("a",{href:slug(P[q],q)+".html"},(q<i?"\u2190 ":"Next: ")+P[q].title):h("span");
  art.append(...foot,h("nav",{class:"pnav","aria-label":"Projects"},h("a",{href:base+"index.html#projects"},"All projects"),n(nb(-1)),n(nb(1))),
    h("footer",{},S.email?h("a",{href:"mailto:"+S.email},S.email):null,S.location?" \u00b7 "+S.location:""));
  const cvEl=document.getElementById("cv");if(cvEl)cv(cvEl);
  photos(body);
  reveal(".entry>*,.entry-body>*");
}
window.UI={S,T,E,h,link,list,calm,root,slug,menu,reveal,titles,entry,photos,A};
})();
