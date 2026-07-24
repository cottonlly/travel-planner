export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');

.tp-root{
  --ink:#151E31; --ink-2:#3A465E; --mist:#7E8AA3;
  --paper:#EBEEF4; --card:#FFFFFF; --line:#D6DDEA;
  --azure:#2B54F0; --amber:#F5A524;
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  color:var(--ink); background:var(--paper);
  min-height:100vh; -webkit-font-smoothing:antialiased;
}
.tp-root *{box-sizing:border-box;}
.tp-root button{font-family:inherit; cursor:pointer;}

.tp-topbar{display:flex; align-items:center; gap:18px; padding:16px 26px; background:var(--card); border-bottom:1px solid var(--line); position:sticky; top:0; z-index:20;}
.tp-brand{display:flex; align-items:center; gap:9px;}
.tp-brand-name{font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:19px; letter-spacing:.02em;}
.tp-brand-sub{font-family:'Space Mono',monospace; font-size:11px; color:var(--mist); letter-spacing:.14em; text-transform:uppercase;}
.tp-trip-pill{margin-left:6px; font-family:'Space Mono',monospace; font-size:12px; color:var(--ink-2); background:var(--paper); border:1px solid var(--line); padding:5px 12px; border-radius:20px; max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}
.tp-actions{margin-left:auto; display:flex; gap:10px;}
.tp-btn-ghost, .tp-btn-solid{display:inline-flex; align-items:center; gap:7px; font-size:13.5px; font-weight:500; padding:8px 15px; border-radius:10px; transition:transform .12s ease, background .15s ease, box-shadow .15s ease;}
.tp-btn-ghost{background:transparent; border:1px solid var(--line); color:var(--ink-2);}
.tp-btn-ghost:hover{background:var(--paper); color:var(--ink);}
.tp-btn-solid{background:var(--ink); border:1px solid var(--ink); color:#fff;}
.tp-btn-solid:hover{transform:translateY(-1px); box-shadow:0 6px 16px rgba(21,30,49,.22);}
.tp-btn-solid:disabled{opacity:.4; cursor:not-allowed; transform:none; box-shadow:none;}

.tp-shell{display:grid; grid-template-columns:290px minmax(0,1fr); gap:24px; max-width:1200px; margin:0 auto; padding:26px;}
.tp-aside{position:sticky; top:96px; align-self:start; display:flex; flex-direction:column; gap:18px;}
.tp-panel{background:var(--card); border:1px solid var(--line); border-radius:16px; padding:18px;}
.tp-eyebrow{display:flex; align-items:center; gap:6px; font-family:'Space Mono',monospace; font-size:11px; letter-spacing:.16em; text-transform:uppercase; color:var(--mist); margin-bottom:14px;}

.tp-days{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:6px;}
.tp-day-item{--c:var(--azure); width:100%; display:grid; grid-template-columns:auto auto 1fr auto; align-items:center; gap:10px; padding:10px 12px; border-radius:11px; border:1px solid transparent; background:transparent; text-align:left; transition:background .14s ease, border-color .14s ease;}
.tp-day-item:hover{background:var(--paper);}
.tp-day-item.is-active{background:var(--paper); border-color:var(--line);}
.tp-day-dot{width:9px; height:9px; border-radius:50%; background:var(--c);}
.tp-day-item.is-active .tp-day-dot{box-shadow:0 0 0 4px rgba(43,84,240,.14);}
.tp-day-n{font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:14px; color:var(--ink);}
.tp-day-date{font-family:'Space Mono',monospace; font-size:11.5px; color:var(--mist); justify-self:start;}
.tp-day-count{font-family:'Space Mono',monospace; font-size:11px; color:var(--ink-2); background:var(--paper); border:1px solid var(--line); min-width:22px; text-align:center; padding:1px 6px; border-radius:8px;}
.tp-day-item.is-active .tp-day-count{background:#fff;}
.tp-add-day{margin-top:12px; width:100%; display:flex; align-items:center; justify-content:center; gap:6px; padding:9px; border:1px dashed var(--line); border-radius:11px; background:transparent; color:var(--ink-2); font-size:13px; font-weight:500; transition:border-color .14s, color .14s;}
.tp-add-day:hover{border-color:var(--azure); color:var(--azure);}

.tp-budget-head{display:flex; align-items:baseline; gap:6px;}
.tp-budget-planned{font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:26px;}
.tp-budget-slash{color:var(--mist);}
.tp-budget-input{display:inline-flex; align-items:center; gap:1px; font-family:'Space Mono',monospace; font-size:13px; color:var(--mist);}
.tp-budget-input input{width:66px; font-family:'Space Mono',monospace; font-size:13px; color:var(--ink); background:var(--paper); border:1px solid var(--line); border-radius:7px; padding:3px 7px;}
.tp-budget-input input:focus{outline:none; border-color:var(--azure); background:#fff;}
.tp-budget-bar{height:7px; border-radius:6px; background:var(--paper); overflow:hidden; margin:10px 0 6px;}
.tp-budget-bar span{display:block; height:100%; border-radius:6px; transition:width .5s cubic-bezier(.2,.8,.2,1);}
.tp-budget-sub{font-family:'Space Mono',monospace; font-size:11px; color:var(--mist); margin-bottom:14px;}
.tp-cat-list{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:9px;}
.tp-cat-empty{font-size:12px; color:var(--mist);}
.tp-cat-list li{display:grid; grid-template-columns:auto 34px 1fr auto; align-items:center; gap:9px;}
.tp-cat-dot{width:8px; height:8px; border-radius:2px;}
.tp-cat-label{font-size:12.5px; color:var(--ink-2);}
.tp-cat-track{height:6px; background:var(--paper); border-radius:5px; overflow:hidden;}
.tp-cat-track span{display:block; height:100%; border-radius:5px; transition:width .5s cubic-bezier(.2,.8,.2,1);}
.tp-cat-amt{font-family:'Space Mono',monospace; font-size:11.5px; color:var(--ink);}

.tp-hero{background:var(--ink); color:#fff; border-radius:18px; padding:26px 28px; margin-bottom:22px; position:relative; overflow:hidden;}
.tp-hero:before{content:''; position:absolute; right:-40px; top:-60px; width:220px; height:220px; border-radius:50%; background:radial-gradient(circle at center, rgba(43,84,240,.55), transparent 70%);}
.tp-hero-top{display:flex; justify-content:space-between; align-items:flex-start; gap:16px; position:relative;}
.tp-hero-main{flex:1; min-width:0;}
.tp-hero-eyebrow{font-family:'Space Mono',monospace; font-size:11px; letter-spacing:.18em; text-transform:uppercase; color:rgba(255,255,255,.55); margin-bottom:6px;}
.tp-hero-input{font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:clamp(30px,5.2vw,46px); line-height:1.02; letter-spacing:-.01em; color:#fff; background:transparent; border:none; border-bottom:2px solid transparent; padding:2px 0; width:100%; max-width:460px;}
.tp-hero-input:focus{outline:none; border-bottom-color:rgba(255,255,255,.45);}
.tp-hero-input::placeholder{color:rgba(255,255,255,.32); font-weight:600;}
.tp-weather{display:inline-flex; align-items:center; gap:7px; font-family:'Space Mono',monospace; font-size:12px; color:rgba(255,255,255,.9); background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.14); padding:6px 12px; border-radius:20px; white-space:nowrap;}
.tp-weather-hint{color:rgba(255,255,255,.55);}
.tp-weather-btn{cursor:pointer;}
.tp-weather-btn:hover{background:rgba(255,255,255,.14);}
.tp-wx-refresh{background:transparent; border:none; color:rgba(255,255,255,.65); display:inline-flex; padding:1px; margin-left:2px;}
.tp-wx-refresh:hover{color:#fff;}
.tp-hero-stats{display:flex; flex-wrap:wrap; align-items:center; gap:10px 20px; margin-top:22px; position:relative;}
.tp-stat{display:inline-flex; align-items:center; gap:8px; font-size:13px; color:rgba(255,255,255,.72);}
.tp-stat b{font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:17px; color:#fff;}
.tp-stat svg{color:rgba(255,255,255,.55);}
.tp-stat-edit{gap:6px;}
.tp-stat-edit input{color-scheme:dark; background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.16); color:#fff; border-radius:8px; padding:4px 8px; font-family:'Space Mono',monospace; font-size:12px;}
.tp-stat-edit input:focus{outline:none; border-color:rgba(255,255,255,.4);}
.tp-hero-days{margin-left:auto; font-family:'Space Mono',monospace; font-size:12px; color:rgba(255,255,255,.6);}
.tp-hero-days b{color:#fff;}

.tp-day-head{display:flex; align-items:center; gap:12px; margin-bottom:6px; padding:0 2px; flex-wrap:wrap;}
.tp-day-badge{font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:12px; color:#fff; background:var(--day); padding:3px 10px; border-radius:7px;}
.tp-day-title{font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:19px; margin:0;}
.tp-day-right{margin-left:auto; display:flex; align-items:center; gap:12px;}
.tp-day-summary{font-family:'Space Mono',monospace; font-size:12px; color:var(--mist);}
.tp-ai-btn{display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:500; color:var(--azure); background:rgba(43,84,240,.08); border:1px solid rgba(43,84,240,.22); padding:6px 12px; border-radius:9px; transition:background .14s ease, transform .12s ease;}
.tp-ai-btn:hover{background:rgba(43,84,240,.14); transform:translateY(-1px);}
.tp-ai-btn:disabled{opacity:.45; cursor:not-allowed; transform:none;}

.tp-timeline{position:relative; padding:14px 0 4px;}
.tp-timeline:before{content:''; position:absolute; left:21px; top:24px; bottom:34px; width:3px; border-radius:3px; background:var(--day); opacity:.85;}
.tp-stop{display:grid; grid-template-columns:44px minmax(0,1fr); align-items:start; animation:tp-rise .4s both cubic-bezier(.2,.8,.2,1);}
.tp-rail{position:relative; height:100%;}
.tp-node{display:block; width:15px; height:15px; border-radius:50%; margin:22px 0 0 14px; box-shadow:0 0 0 4px var(--card); position:relative; z-index:2;}
.tp-node-add{display:flex; align-items:center; justify-content:center; width:22px; height:22px; margin-left:11px; margin-top:8px; background:var(--card); color:var(--mist); border:2px dashed var(--line);}
.tp-node-draft{width:15px; height:15px; margin:22px 0 0 14px; background:var(--card); border:2px solid var(--day); box-shadow:0 0 0 4px var(--card);}

.tp-card{background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px 16px; margin:12px 0; transition:transform .14s ease, box-shadow .14s ease, border-color .14s ease;}
.tp-card:hover{transform:translateX(2px); box-shadow:0 8px 22px rgba(21,30,49,.08); border-color:#C4CEDF;}
.tp-card.is-booked{border-left:3px solid var(--amber);}
.tp-card-top{display:flex; align-items:center; gap:10px; margin-bottom:8px; flex-wrap:wrap;}
.tp-time{font-family:'Space Mono',monospace; font-weight:700; font-size:14px; color:var(--ink);}
.tp-chip{display:inline-flex; align-items:center; gap:5px; font-size:11.5px; font-weight:600; padding:3px 9px; border-radius:8px; white-space:nowrap;}
.tp-booked{display:inline-flex; align-items:center; gap:4px; font-size:11px; color:#B9791A; background:rgba(245,165,36,.15); padding:2px 8px; border-radius:8px;}
.tp-cost{font-family:'Space Mono',monospace; font-size:12.5px; color:var(--ink-2); margin-left:auto;}
.tp-card-actions{display:flex; gap:4px; opacity:0; transition:opacity .14s ease;}
.tp-card:hover .tp-card-actions{opacity:1;}
.tp-icon-btn{display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:8px; border:1px solid var(--line); background:var(--card); color:var(--mist); transition:all .13s ease;}
.tp-icon-btn:hover{color:var(--ink); border-color:#C4CEDF;}
.tp-icon-btn.on{background:var(--amber); border-color:var(--amber); color:#fff;}
.tp-icon-btn.danger:hover{color:#E0483B; border-color:#F3B4AE; background:#FEF2F0;}
.tp-title{font-size:15.5px; font-weight:600; color:var(--ink);}
.tp-meta{display:flex; align-items:center; gap:12px; margin-top:5px; flex-wrap:wrap;}
.tp-dur{display:inline-flex; align-items:center; gap:5px; font-size:12px; color:var(--mist);}
.tp-note{font-size:12.5px; color:var(--ink-2); background:var(--paper); padding:2px 9px; border-radius:7px;}

.tp-leg{display:grid; grid-template-columns:44px minmax(0,1fr); align-items:center;}
.tp-leg-body{padding:2px 0;}
.tp-leg-pill{display:inline-flex; align-items:center; gap:6px; font-family:'Space Mono',monospace; font-size:11px; color:var(--mist); background:var(--paper); border:1px solid var(--line); padding:3px 10px; border-radius:20px;}

.tp-add-row{margin-top:2px;}
.tp-add-btn{margin:6px 0; padding:10px 16px; width:fit-content; border:1px dashed var(--line); border-radius:11px; background:transparent; color:var(--ink-2); font-size:13.5px; font-weight:500; transition:border-color .14s, color .14s, background .14s;}
.tp-add-btn:hover{border-color:var(--day); color:var(--day); background:var(--card);}
.tp-empty{margin:8px 0 8px 58px; padding:22px; border:1px dashed var(--line); border-radius:14px;}
.tp-empty-title{font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:15px;}
.tp-empty-sub{font-size:13px; color:var(--mist); margin-top:4px;}

.tp-form{background:var(--card); border:1px solid var(--day); border-radius:14px; padding:16px; margin:12px 0; box-shadow:0 10px 30px rgba(21,30,49,.1);}
.tp-form-head{display:flex; align-items:center; justify-content:space-between; font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:15px; margin-bottom:14px;}
.tp-form-grid{display:grid; grid-template-columns:repeat(6,1fr); gap:12px;}
.tp-field{display:flex; flex-direction:column; gap:5px; grid-column:span 3;}
.tp-f-time{grid-column:span 2;} .tp-f-title{grid-column:span 4;} .tp-f-note{grid-column:span 6;}
.tp-field span{font-family:'Space Mono',monospace; font-size:10.5px; letter-spacing:.1em; text-transform:uppercase; color:var(--mist);}
.tp-field input, .tp-field select{font-family:inherit; font-size:14px; color:var(--ink); padding:9px 11px; border:1px solid var(--line); border-radius:9px; background:var(--paper); transition:border-color .13s, background .13s;}
.tp-field input:focus, .tp-field select:focus{outline:none; border-color:var(--azure); background:#fff; box-shadow:0 0 0 3px rgba(43,84,240,.12);}
.tp-form-foot{display:flex; justify-content:flex-end; gap:10px; margin-top:16px;}

.tp-ai-panel{margin:14px 0 0; background:linear-gradient(180deg, rgba(43,84,240,.045), var(--card)); border:1px solid rgba(43,84,240,.22); border-radius:16px; padding:16px 18px;}
.tp-ai-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;}
.tp-ai-title{display:inline-flex; align-items:center; gap:7px; font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:14px; color:var(--azure);}
.tp-ai-loading{display:flex; align-items:center; gap:10px; font-size:13px; color:var(--ink-2); padding:6px 2px;}
.tp-ai-error{font-size:13px; color:#E0483B; padding:4px 2px;}
.tp-ai-empty{font-size:13px; color:var(--mist); padding:4px 2px;}
.tp-link{color:var(--azure); background:none; border:none; text-decoration:underline; font-size:13px; padding:0 2px;}
.tp-ai-list{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:8px;}
.tp-ai-item{display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:12px; align-items:start; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:11px 13px;}
.tp-ai-time{font-family:'Space Mono',monospace; font-weight:700; font-size:13px; color:var(--ink); padding-top:3px;}
.tp-ai-item-top{display:flex; align-items:center; gap:9px; flex-wrap:wrap;}
.tp-ai-name{font-size:14.5px; font-weight:600;}
.tp-ai-note{font-size:12.5px; color:var(--ink-2); margin-top:5px;}
.tp-ai-actions{display:flex; align-items:center; gap:5px;}
.tp-add-mini{display:inline-flex; align-items:center; gap:5px; font-size:12.5px; font-weight:600; color:#fff; background:var(--azure); border:1px solid var(--azure); border-radius:8px; padding:6px 11px; transition:transform .12s ease, box-shadow .14s ease;}
.tp-add-mini:hover{transform:translateY(-1px); box-shadow:0 5px 14px rgba(43,84,240,.32);}

.tp-spin{width:14px; height:14px; border:2px solid rgba(255,255,255,.3); border-top-color:#fff; border-radius:50%; animation:tp-spin .7s linear infinite; display:inline-block; flex:none;}
.tp-spin-dark{border-color:rgba(21,30,49,.15); border-top-color:var(--azure);}

@keyframes tp-rise{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}
@keyframes tp-spin{to{transform:rotate(360deg);}}

@media (max-width:900px){
  .tp-shell{grid-template-columns:1fr; padding:16px; gap:16px;}
  .tp-aside{position:static;}
  .tp-days{flex-direction:row; overflow-x:auto; padding-bottom:4px;}
  .tp-day-item{min-width:150px; grid-template-columns:auto 1fr auto;}
  .tp-day-item .tp-day-date{grid-column:1 / -1; justify-self:start;}
  .tp-topbar{padding:14px 16px; gap:12px;}
  .tp-trip-pill{display:none;}
  .tp-form-grid{grid-template-columns:repeat(2,1fr);}
  .tp-field, .tp-f-time, .tp-f-title, .tp-f-note{grid-column:span 2;}
  .tp-hero-days{margin-left:0; width:100%;}
  .tp-day-right{margin-left:0; width:100%; justify-content:space-between;}
  .tp-ai-item{grid-template-columns:auto minmax(0,1fr);}
  .tp-ai-actions{grid-column:1 / -1; justify-content:flex-end;}
}

.tp-root button:focus-visible, .tp-field input:focus-visible, .tp-field select:focus-visible, .tp-hero-input:focus-visible{outline:2px solid var(--azure); outline-offset:2px;}
@media (prefers-reduced-motion:reduce){ .tp-root *{animation:none !important; transition:none !important;} }
`
