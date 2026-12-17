import{c,r as x,j as e,L as m,A as j}from"./index-ClKYMEyN.js";import{U as p}from"./users-CGl-TDA0.js";import{S as u}from"./square-CetdpFc0.js";import{C as N}from"./chevron-right-QCg2qUVd.js";/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],b=c("funnel",v);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]],f=c("quote",g);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",key:"2acyp4"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],y=c("square-check-big",k);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],q=c("star",z);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],L=c("user-check",_),d=[{id:"industry",label:"產 (產業部)"},{id:"gov",label:"官 (政府單位)"},{id:"aca",label:"學 (學術研究)"},{id:"tech",label:"技術"},{id:"research",label:"研究"},{id:"prod",label:"生產"},{id:"process",label:"加工"},{id:"storage",label:"貯藏"},{id:"sale",label:"銷售"}];function $(){const[l,r]=x.useState([]),n=[],o=s=>{r(a=>a.includes(s)?a.filter(i=>i!==s):[...a,s])},t=l.length===0?n:n.filter(s=>s.tags.some(a=>l.includes(a)));return e.jsxs("div",{className:"ei-container",children:[e.jsx("header",{className:"ei-header",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"header-badge",children:[e.jsx(p,{size:16})," 產業供需媒合"]}),e.jsx("h1",{className:"ei-title",children:"專業技術媒合中心"}),e.jsx("p",{className:"ei-subtitle",children:"有機農業的專業訪談與媒合資訊。"})]})}),n.length===0?e.jsx("section",{className:"container ei-preparing",children:e.jsxs("div",{className:"no-result glass-panel",children:[e.jsx("h2",{children:"媒合資訊籌備中"}),e.jsx(m,{className:"btn btn-outline",to:j.contact.path,children:"聯絡中心"})]})}):e.jsxs("div",{className:"container ei-content-layout",children:[e.jsxs("aside",{className:"ei-filter-pane glass-panel",children:[e.jsxs("div",{className:"filter-header",children:[e.jsx(b,{size:18}),e.jsx("h3",{children:"維度過濾"})]}),e.jsx("div",{className:"tag-groups",children:d.map(s=>e.jsxs("label",{className:`filter-label ${l.includes(s.id)?"active":""}`,children:[e.jsx("div",{className:"checkbox-wrap",onClick:()=>o(s.id),children:l.includes(s.id)?e.jsx(y,{size:18,color:"var(--color-primary)"}):e.jsx(u,{size:18})}),e.jsx("span",{children:s.label})]},s.id))}),l.length>0&&e.jsx("button",{className:"btn-text reset-btn",onClick:()=>r([]),children:"清空過濾條件"})]}),e.jsx("section",{className:"ei-list-main","aria-label":"訪談與媒合資訊",children:t.length===0?e.jsxs("div",{className:"no-result glass-panel",children:[e.jsx(q,{size:48,opacity:.2}),e.jsx("p",{children:"目前選取的標籤組合無對應訪談內容"})]}):e.jsx("div",{className:"ei-grid",children:t.map(s=>e.jsxs("div",{className:"ei-card glass-panel hover-lift",children:[e.jsxs("div",{className:"ei-card-header",children:[e.jsxs("div",{className:"expert-info",children:[e.jsx(L,{className:"expert-icon",size:24}),e.jsxs("div",{children:[e.jsx("h4",{children:s.name}),e.jsx("span",{className:"role",children:s.role})]})]}),e.jsx("span",{className:"ei-date",children:s.date})]}),e.jsxs("div",{className:"ei-quote-box",children:[e.jsx(f,{size:32,className:"quote-icon"}),e.jsx("p",{className:"expert-quote",children:s.quote})]}),e.jsx("div",{className:"ei-tags-row",children:s.tags.map(a=>{const i=d.find(h=>h.id===a);return e.jsxs("span",{className:"ei-tag",children:["#",i==null?void 0:i.label]},a)})}),e.jsxs("button",{className:"btn btn-outline w-full",style:{marginTop:"auto"},children:["查看媒合規格與詳情 ",e.jsx(N,{size:16})]})]},s.id))})})]})]})}export{$ as default};
