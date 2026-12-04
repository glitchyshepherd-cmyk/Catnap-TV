const APPS=[
{name:"YouTube",url:"https://www.youtube.com",color:"#e52d27",symbol:"▶"},
{name:"Netflix",url:"https://www.netflix.com",color:"#b20710",symbol:"N"},
{name:"Prime Video",url:"https://www.primevideo.com",color:"#17628b",symbol:"prime"},
{name:"Disney+",url:"https://www.disneyplus.com",color:"#193a75",symbol:"D+"},
{name:"Hulu",url:"https://www.hulu.com",color:"#168c53",symbol:"h"},
{name:"Spotify",url:"https://open.spotify.com",color:"#167a43",symbol:"≋"},
{name:"Apple TV",url:"https://tv.apple.com",color:"#42434a",symbol:"tv"},
{name:"Twitch",url:"https://www.twitch.tv",color:"#6441a5",symbol:"▣"}
];
const defaults={theme:"purple",favorites:["YouTube","Netflix"],recent:"Nothing opened yet"};
let settings={...defaults,...JSON.parse(localStorage.getItem("catnap-settings")||"{}")};
const $=s=>document.querySelector(s);
function save(){localStorage.setItem("catnap-settings",JSON.stringify(settings))}
function go(page){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id==="page-"+page));document.querySelectorAll(".nav-btn").forEach(x=>x.classList.toggle("active",x.dataset.page===page));}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
function launch(app){settings.recent=app.name;save();$("#recent-app").textContent=app.name;window.open(app.url,"_blank","noopener,noreferrer")}
function appCard(app){return `<button class="app-card" data-app="${app.name}"><div class="app-icon" style="background:${app.color}">${app.symbol}</div><b>${app.name}</b></button>`}
function renderApps(){$("#all-apps").innerHTML=APPS.map(appCard).join("");$("#home-apps").innerHTML=[...APPS].sort((a,b)=>settings.favorites.indexOf(b.name)-settings.favorites.indexOf(a.name)).slice(0,4).map(appCard).join("");document.querySelectorAll("[data-app]").forEach(b=>b.addEventListener("click",()=>launch(APPS.find(a=>a.name===b.dataset.app))))}
function renderSettings(){document.querySelectorAll("[data-theme]").forEach(b=>b.classList.toggle("selected",b.dataset.theme===settings.theme));$("#favorite-settings").innerHTML=APPS.map(a=>`<label class="favorite-row"><input type="checkbox" data-favorite="${a.name}" ${settings.favorites.includes(a.name)?"checked":""}> ${a.name}</label>`).join("");document.querySelectorAll("[data-favorite]").forEach(c=>c.addEventListener("change",()=>{settings.favorites=c.checked?[...settings.favorites,c.dataset.favorite]:settings.favorites.filter(x=>x!==c.dataset.favorite);save();renderApps()}))}
function applyTheme(){const themes={purple:["#b99aff","#7956b8"],blue:["#83adff","#426bb0"],teal:["#68d8c7","#287f78"]};const [a,b]=themes[settings.theme]||themes.purple;document.documentElement.style.setProperty("--accent",a);document.documentElement.style.setProperty("--accent2",b)}
document.querySelectorAll("[data-theme]").forEach(b=>b.addEventListener("click",()=>{settings.theme=b.dataset.theme;save();applyTheme();renderSettings()}));
$("#reset-settings").addEventListener("click",()=>{settings={...defaults};save();applyTheme();renderSettings();renderApps();$("#recent-app").textContent=settings.recent});
function assistant(text){const q=text.toLowerCase();let answer="I can help with launcher commands. Try “open YouTube”, “show apps”, “go home”, or “open settings”.";
if(q.includes("home")){go("home");answer="Taking you home."}
else if(q.includes("setting")){go("settings");answer="Opening settings."}
else if(q.includes("live")){go("live");answer="Opening Live TV."}
else if(q.includes("show")&&q.includes("app")||q==="apps"){go("apps");answer="Here's your app library."}
else{const app=APPS.find(a=>q.includes(a.name.toLowerCase()));if(app){launch(app);answer=`Opening ${app.name}.`;}}
$("#ai-reply").textContent=answer}
$("#ai-form").addEventListener("submit",e=>{e.preventDefault();const input=$("#ai-input");if(input.value.trim())assistant(input.value.trim());input.value=""});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>assistant(b.dataset.prompt)));
function tick(){const d=new Date();$("#clock").textContent=d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});$("#date").textContent=d.toLocaleDateString([], {weekday:"short",month:"short",day:"numeric"})}
applyTheme();renderApps();renderSettings();$("#recent-app").textContent=settings.recent;tick();setInterval(tick,30000);
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
