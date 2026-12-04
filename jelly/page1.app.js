(function(){
var d=document;var l=d.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Jua&family=Nanum+Gothic:wght@400;700;800&display=swap";d.head.appendChild(l);var st=d.createElement("style");st.textContent="\n/* VOICE playful classroom jelly board for 5th graders, but the numbers stay exact\n   IDEA a jar of jelly candies on an observation desk: every control and figure is a glossy jelly piece, the chart is the clear glass sheet\n   PICTURE the big overlay chart of each year's temperature, 2026 as a thick strawberry-red line\n   COLOUR lavender-ice ground, white glass panels, grape ink for UI, blueberry ramp for past years, strawberry for 2026, lemon/mint/peach tiles\n   TYPE Jua for titles and big numbers, Nanum Gothic for text\n   LAYOUT title + 4 candy tiles, controls jar, full-width chart, then compare table + range, then El Nino panel, then go-to-page-2 band */\n:root{color-scheme:light;--bg:#f3f0ff;--ink:#2a2346;--mut:#6b6488;--rule:#e6e1f7;--panel:#ffffff;--grape:#6c4dff;--grape2:#e9e3ff;--red:#ff3158;--blue:#2f6fe4;--grey:#b9b3d1;--band:#e8f0ff;--lemon:#fff4c2;--mint:#d6f7ec;--peach:#ffe3d6;--straw:#ffe0e7}\n*{box-sizing:border-box;min-width:0}\nhtml,body{margin:0}\nbody{background:radial-gradient(1200px 500px at 10% -10%,#ffe9f3 0,transparent 60%),radial-gradient(900px 500px at 100% 0,#e3f3ff 0,transparent 60%),var(--bg);color:var(--ink);font:16px/1.6 \"Nanum Gothic\",\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;overflow-x:clip;word-break:keep-all}\n.wrap{max-width:1240px;margin:0 auto;padding:0 max(3vw,14px)}\n.band{padding:clamp(18px,2.6vw,36px) 0}\nh1,h2,h3,.kf b,.chip,.seg button,.btn,.pre,.jua{font-family:Jua,\"Nanum Gothic\",sans-serif;font-weight:400}\nh1{font-size:clamp(28px,4.2vw,46px);line-height:1.15;letter-spacing:-.01em;margin:6px 0 8px;text-wrap:balance}\nh1 .hot{color:var(--red)}\nh2{font-size:clamp(23px,2.8vw,32px);line-height:1.2;margin:0 0 8px;text-wrap:balance}\nh3{font-size:19px;margin:0 0 6px}\np{margin:0 0 10px;max-width:72ch}\n.lede{color:var(--mut);font-size:17px}\n.pill{display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:6px 14px 6px 8px;font-size:14px;color:var(--mut);box-shadow:0 3px 0 var(--grape2)}\n.pill i{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 18%,transparent 19%),linear-gradient(160deg,#ff7a95,#ff3158);display:block}\n.jel{background:var(--panel);border-radius:26px;box-shadow:inset 0 2px 0 #fff,0 7px 0 var(--grape2),0 18px 36px rgba(76,56,170,.10);padding:clamp(14px,2vw,24px)}\n.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9.6em),1fr));gap:14px;margin-top:16px}\n.kf{position:relative;border-radius:22px;padding:14px 16px 12px;overflow:hidden;box-shadow:inset 0 3px 0 rgba(255,255,255,.8),0 5px 0 rgba(42,35,70,.08)}\n.kf::after{content:\"\";position:absolute;left:14px;right:40%;top:7px;height:9px;border-radius:9px;background:rgba(255,255,255,.75)}\n.kf:nth-child(1){background:var(--straw)}.kf:nth-child(2){background:#dfeaff}.kf:nth-child(3){background:var(--mint)}.kf:nth-child(4){background:var(--lemon)}\n.kf b{display:block;font-size:clamp(30px,3.4vw,40px);line-height:1.15;white-space:nowrap;margin-top:6px}\n.kf span{font-size:14px;color:var(--mut);display:block}\n.kf .up{color:#e0193f}.kf .dn{color:var(--blue)}\n.ctl{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:end;margin:0 0 12px}\n.ctl label,.lab{display:block;font-size:14px;color:var(--mut);margin-bottom:5px;font-weight:700}\nselect{font:inherit;font-size:17px;font-weight:700;color:var(--ink);background:#fff;border:3px solid var(--grape2);border-radius:16px;padding:8px 34px 8px 14px;min-height:48px}\n.seg{display:inline-flex;gap:6px;background:var(--grape2);border-radius:18px;padding:5px}\n.seg button{font-size:17px;border:0;background:transparent;color:var(--ink);padding:0 14px;min-height:40px;border-radius:14px;cursor:pointer}\n.seg button[aria-pressed=true]{background:var(--grape);color:#fff;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 3px 0 #4a2fd6}\nbutton:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid var(--grape);outline-offset:2px}\n.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}\n.chip{font-size:16px;display:inline-flex;align-items:center;gap:8px;border:0;background:#f4f2fb;color:#9a94b5;border-radius:999px;padding:0 14px 0 8px;min-height:40px;cursor:pointer;box-shadow:0 3px 0 #e2ddf3;transition:transform .12s}\n.chip i{width:20px;height:20px;border-radius:50%;background:var(--c);opacity:.3;box-shadow:inset 0 3px 0 rgba(255,255,255,.55)}\n.chip[aria-pressed=true]{background:#fff;color:var(--ink);box-shadow:0 3px 0 var(--grape2),0 0 0 2px var(--grape2)}\n.chip[aria-pressed=true] i{opacity:1}\n.chip:active{transform:translateY(2px)}\n.chip small{font-size:12px;padding:1px 6px;border-radius:8px;background:#f1eefc;color:var(--mut)}\n.chip small.e{background:var(--straw);color:#d0143a}.chip small.l{background:#dfeaff;color:var(--blue)}\n.pre{font-size:15px;border:0;background:#fff;color:var(--grape);border-radius:999px;cursor:pointer;padding:0 14px;min-height:38px;box-shadow:0 3px 0 var(--grape2)}\n.pre:active{transform:translateY(2px);box-shadow:0 1px 0 var(--grape2)}\n.fig{position:relative;height:clamp(330px,54vh,540px)}\n.fig>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;touch-action:pan-y}\n.fig.sm{height:clamp(260px,34vh,360px)}\nsvg text{font:13px \"Nanum Gothic\",sans-serif;font-weight:700;fill:var(--mut);paint-order:stroke;stroke:#fff;stroke-width:4px}\nsvg text.lbl{font:16px Jua,sans-serif}\n.tip{position:absolute;pointer-events:none;background:#fff;border-radius:16px;padding:9px 12px;font-size:14px;line-height:1.5;box-shadow:0 4px 0 var(--grape2),0 10px 24px rgba(42,35,70,.16);min-width:150px;z-index:3;display:none}\n.tip b{display:block;font:17px Jua,sans-serif;margin-bottom:2px}\n.tip div{display:flex;gap:8px;align-items:center;font-variant-numeric:tabular-nums}\n.tip div i{width:12px;height:12px;border-radius:50%;background:var(--c);flex:none}\n.tip div span{flex:1}\n.tip .cur{font-weight:800;color:var(--red)}\n.note{font-size:14px;color:var(--mut);margin:10px 0 0}\n.grid2{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:clamp(16px,2.4vw,28px);align-items:start}\n.panel{background:#f7f5ff;border-radius:22px;padding:16px 18px}\n.rng{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 12px;align-items:center;margin:6px 0 6px}\n.rng output{font:19px Jua,sans-serif;white-space:nowrap}\ninput[type=range]{width:100%;accent-color:var(--grape);min-height:36px}\n.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}\n.scroll{overflow-x:auto}\ntable{border-collapse:collapse;width:100%;font-size:15px;font-variant-numeric:tabular-nums}\nth{font-size:13px;color:var(--mut);font-weight:800;text-align:right;padding:6px 8px;border-bottom:3px solid var(--grape2);white-space:nowrap}\nth:first-child,td:first-child{text-align:left}\ntd{padding:6px 8px;border-bottom:1px solid var(--rule);text-align:right;white-space:nowrap}\ntd.bar{width:32%;padding:6px 4px}\n.bw{position:relative;height:16px}\n.bw::before{content:\"\";position:absolute;left:50%;top:-4px;bottom:-4px;border-left:2px dotted var(--grey)}\n.bw i{position:absolute;top:0;height:16px;border-radius:8px;background:var(--c);box-shadow:inset 0 3px 0 rgba(255,255,255,.45)}\ntr.off td{color:#aaa4c4}\ntr.off .bw i{opacity:.35}\ntr.cur td{font-weight:800;color:var(--red)}\n.tag{font-size:11px;color:var(--mut);font-weight:400;margin-left:4px}\n.go{display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:center;background:linear-gradient(135deg,#7a5cff,#5a3df0);color:#fff;border-radius:28px;padding:clamp(16px,2.4vw,28px);box-shadow:inset 0 3px 0 rgba(255,255,255,.35),0 8px 0 #3f26c4}\n.go h2{color:#fff;margin:0 0 4px}\n.go p{margin:0;color:#ece8ff}\n.go svg{width:88px;height:88px}\nfooter{color:var(--mut);font-size:13px;padding-bottom:30px}\nfooter p{max-width:none}\n@media(max-width:900px){.grid2{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:600px){table{font-size:13px}th,td{padding:5px 4px}td.bar,th.bar{display:none}.go{grid-template-columns:minmax(0,1fr)}.go svg{display:none}.seg button{padding:0 10px;font-size:16px}}\n@media(prefers-reduced-motion:reduce){.chip{transition:none}}\n";d.head.appendChild(st);
d.body.innerHTML="\n<header class=\"band\" style=\"padding-bottom:6px\">\n <div class=\"wrap\">\n  <span class=\"pill\"><i></i>1페이지 · 데이터 보고 비교하기 → 다 보면 2페이지에서 탐구해요</span>\n  <h1 id=\"title\">우리가 태어난 해부터 올해까지, 기온을 겹쳐 봅시다</h1>\n  <p class=\"lede\" id=\"lede\">기상청 관측자료를 여는 중이에요…</p>\n  <div class=\"figs\" id=\"figs\"></div>\n </div>\n</header>\n\n<main>\n<section class=\"band\" aria-label=\"연도별 기온 겹쳐보기\">\n <div class=\"wrap\">\n  <div class=\"jel\">\n   <div class=\"ctl\">\n    <div><label for=\"stn\">관측 지점</label><select id=\"stn\"></select></div>\n    <div><span class=\"lab\">기온 종류</span><div class=\"seg\" id=\"vVar\"><button data-v=\"tavg\" aria-pressed=\"true\">평균</button><button data-v=\"tmax\" aria-pressed=\"false\">최고</button><button data-v=\"tmin\" aria-pressed=\"false\">최저</button></div></div>\n    <div><span class=\"lab\">보는 기간</span><div class=\"seg\" id=\"vView\"><button data-v=\"year\" aria-pressed=\"true\">1년 전체</button><button data-v=\"winter\" aria-pressed=\"false\">겨울 11~3월</button></div></div>\n    <div><span class=\"lab\">선 다듬기</span><div class=\"seg\" id=\"vSm\"><button data-v=\"1\" aria-pressed=\"false\">하루하루</button><button data-v=\"7\" aria-pressed=\"true\">7일 평균</button><button data-v=\"31\" aria-pressed=\"false\">한 달 평균</button></div></div>\n   </div>\n   <div class=\"chips\" id=\"chips\"></div>\n   <div class=\"chips\" id=\"presets\"></div>\n   <div class=\"fig\" id=\"mainFig\"><svg id=\"main\" role=\"img\" aria-label=\"연도별 기온 겹쳐보기 그래프\"></svg><div class=\"tip\" id=\"tip\"></div></div>\n   <p class=\"note\" id=\"mainNote\"></p>\n  </div>\n </div>\n</section>\n\n<section class=\"band\" aria-label=\"같은 기간 비교\">\n <div class=\"wrap grid2\">\n  <div class=\"jel\">\n   <h2 id=\"cmpTitle\">같은 기간끼리 비교하기</h2>\n   <p class=\"note\" id=\"cmpHint\" style=\"margin:0 0 8px\"></p>\n   <div class=\"scroll\"><table id=\"cmp\"></table></div>\n  </div>\n  <div class=\"jel\">\n   <h3>비교할 날짜 범위 고르기</h3>\n   <p class=\"note\" style=\"margin:0 0 6px\">위 그래프의 옅은 파랑 구역이 이 범위예요. 아직 끝나지 않은 2026년과 비교할 때는 끝 날짜를 마지막 관측일에 맞춰야 공정해요.</p>\n   <div class=\"rng\"><span>시작</span><output id=\"aOut\"></output><span></span><input type=\"range\" id=\"rA\" min=\"0\" max=\"364\" aria-label=\"비교 시작 날짜\"><span>끝</span><output id=\"bOut\"></output><span></span><input type=\"range\" id=\"rB\" min=\"0\" max=\"364\" aria-label=\"비교 끝 날짜\"></div>\n   <div class=\"row\" id=\"winPresets\"></div>\n   <p class=\"note\">영하일: 최저기온 0℃ 미만 · 결빙일: 최고기온 0℃ 미만 · 폭염일: 최고기온 33℃ 이상 · 열대야: 최저기온 25℃ 이상(간이 기준). 자료가 범위의 90%가 안 되는 해는 순위에서 빼요.</p>\n  </div>\n </div>\n</section>\n\n<section class=\"band\" aria-label=\"엘니뇨와 우리나라 겨울\">\n <div class=\"wrap\">\n  <div class=\"jel\">\n   <h2 id=\"ensoTitle\">엘니뇨가 오면 우리 겨울은 따뜻해질까?</h2>\n   <p>엘니뇨는 적도 태평양 동쪽 바다가 평소보다 따뜻해지는 현상이에요. 과학자들은 <b>니뇨3.4 해역</b> 바다 온도가 평소보다 얼마나 높은지를 3개월씩 평균 낸 <b>ONI 지수</b>로 판단해요. +0.5℃ 이상이면 엘니뇨, −0.5℃ 이하면 라니냐, +1.5℃ 이상이면 강한 엘니뇨예요.</p>\n   <div class=\"grid2\" style=\"margin-top:10px\">\n    <div class=\"panel\">\n     <h3>ONI 지수 2015~2026 (빨강 엘니뇨 · 파랑 라니냐)</h3>\n     <div class=\"fig sm\" id=\"oniFig\"><svg id=\"oni\" role=\"img\" aria-label=\"ONI 지수 막대 그래프\"></svg><div class=\"tip\" id=\"tip2\"></div></div>\n    </div>\n    <div class=\"panel\">\n     <h3 id=\"scTitle\">겨울(12~2월) ONI와 겨울 기온 편차</h3>\n     <div class=\"fig sm\" id=\"scFig\"><svg id=\"sc\" role=\"img\" aria-label=\"ONI와 겨울 기온 산점도\"></svg><div class=\"tip\" id=\"tip3\"></div></div>\n    </div>\n   </div>\n   <p class=\"note\" id=\"scNote\"></p>\n  </div>\n </div>\n</section>\n\n<section class=\"band\" aria-label=\"2페이지로\">\n <div class=\"wrap\">\n  <div class=\"go\">\n   <svg viewBox=\"0 0 88 88\" aria-hidden=\"true\"><defs><linearGradient id=\"gj\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff8aa3\"/><stop offset=\"1\" stop-color=\"#ff3158\"/></linearGradient></defs><rect x=\"30\" y=\"6\" width=\"28\" height=\"60\" rx=\"14\" fill=\"#fff\"/><rect x=\"37\" y=\"30\" width=\"14\" height=\"34\" rx=\"7\" fill=\"url(#gj)\"/><circle cx=\"44\" cy=\"68\" r=\"17\" fill=\"#fff\"/><circle cx=\"44\" cy=\"68\" r=\"11\" fill=\"url(#gj)\"/><rect x=\"39\" y=\"14\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#ffd1dc\"/><circle cx=\"40\" cy=\"64\" r=\"3\" fill=\"#fff\" opacity=\".8\"/></svg>\n   <div>\n    <h2>다 살펴봤나요? 이제 2페이지로 가요</h2>\n    <p>게시판 위쪽의 페이지 목록에서 <b>2페이지 · 탐구 활동지</b>를 누르세요. 그래프에서 찾은 증거를 쓰고, 이번 겨울 기온을 예측해 우리 반 친구들과 비교해요. 쓰다가 그래프가 다시 보고 싶으면 언제든 1페이지로 돌아와도 돼요.</p>\n   </div>\n  </div>\n </div>\n</section>\n</main>\n\n<footer>\n <div class=\"wrap\">\n  <p><b>자료 출처.</b> 기온: 기상청 날씨누리 과거관측 일별자료(종관기상관측 ASOS, 공공누리 제1유형, 원자료는 기상자료개방포털 data.kma.go.kr). 엘니뇨: 미국 해양대기청(NOAA) 기후예측센터 ONI 지수.</p>\n  <p id=\"foot\"></p>\n  <p>읽는 법. 2월 29일은 다른 해와 맞추려고 빼고 그렸어요. ‘7일 평균’, ‘한 달 평균’은 그날을 가운데 두고 앞뒤 날의 기온을 평균한 선이에요. 겨울별 엘니뇨 구분은 그 겨울 12~2월 ONI 한 값으로 정한 간이 기준이에요(2026-27 겨울은 아직 12~2월 값이 없어 9~11월 값을 씁니다).</p>\n </div>\n</footer>\n\n";
})();

{

const DATA_URLS=["https://cdn.jsdelivr.net/gh/jammanbogem-hsy/climatepro1@6e40f9e4cd5718b9ed17b7f2235d2c0bb7e74f72/jelly/kma-data.js","kma-data.js"];
const loadJS=u=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=()=>no(new Error("자료 파일을 열 수 없어요"));document.head.appendChild(s)});
let META=null;
async function unpack(){
 for(const u of DATA_URLS){if(window.KMA_DATA)break;try{await loadJS(u)}catch(e){}}
 if(!window.KMA_DATA)throw new Error("자료 파일(cdn.jsdelivr.net)을 열 수 없어요. 인터넷 연결을 확인해 주세요.");
 META=window.KMA_DATA.meta;
 const bin=Uint8Array.from(atob(window.KMA_DATA.blob),c=>c.charCodeAt(0));let raw;
 try{raw=new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}
 catch(e){await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako_inflate.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s)});raw=window.pako.inflate(bin)}
 const a=new Int16Array(raw.buffer,raw.byteOffset,raw.byteLength>>1),n=META.n,series={};let o=0;
 META.order.forEach(s=>{const q=new Array(n),tv=new Array(n),tn=new Array(n),tx=new Array(n);let prev=0;
  for(let i=0;i<n;i++){const v=a[o++];if(v===-32768){q[i]=null;tv[i]=null}else{prev+=v;q[i]=prev;tv[i]=prev/10}}
  [tn,tx].forEach(arr=>{for(let i=0;i<n;i++){const v=a[o++];arr[i]=v===-32768?null:(q[i]==null?v:v+q[i])/10}});
  series[s]={tavg:tv,tmin:tn,tmax:tx}});
 return{data:{start:META.start,last_date:META.last_date,retrieved:META.retrieved,stations:META.stations,series},oni:{rows:META.oni.map(r=>({season:r[0],year:r[1],mid_month:r[2],anom:r[3]}))}};
}

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const DAY=864e5;
let D=null,ONI=null,S0=0,LAST=0;
const st={stn:"108",v:"tavg",view:"year",sm:7,sel:{year:null,winter:null},win:{year:null,winter:null},focus:null};
const VN={tavg:"평균기온",tmax:"최고기온",tmin:"최저기온"};
const f1=x=>x==null||isNaN(x)?"–":(Math.round(x*10)/10).toFixed(1);
const sg=x=>{const r=Math.round(x*10)/10;return(r>0?"+":r<0?"−":"±")+f1(Math.abs(r))};
const isDark=()=>false;const _unusedDark=()=>{const t=document.documentElement.dataset.theme;return t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches)};
const RAMP_L=["#9dc8f7","#84b9f3","#6aabf1","#519ced","#338ced","#257de0","#2370cd","#1b64be","#1757ac","#0f4a96","#0e3d7e"];
const RAMP_D=["#1757ac","#1b64be","#2370cd","#257de0","#338ced","#519ced","#6aabf1","#84b9f3","#9dc8f7","#b6d5f8","#cce3fd"];
const red=()=>"#ff3158";
const css=n=>getComputedStyle(document.body).getPropertyValue(n).trim();

/* ---------- calendar templates ---------- */
const TPL={year:[],winter:[]};
for(let k=0;k<365;k++){const d=new Date(Date.UTC(2015,0,1+k));TPL.year.push([0,d.getUTCMonth()+1,d.getUTCDate()])}
for(let k=0;k<151;k++){const d=new Date(Date.UTC(2014,10,1+k));const m=d.getUTCMonth()+1;TPL.winter.push([m>=11?0:1,m,d.getUTCDate()])}
const idxOf=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-S0)/DAY);
const md=t=>`${t[1]}월 ${t[2]}일`;
const kOf=(view,m,d)=>TPL[view].findIndex(t=>t[1]===m&&t[2]===d);

function seasons(view){
 const ly=new Date(LAST).getUTCFullYear(),out=[];
 if(view==="year")for(let y=2015;y<=ly;y++)out.push({y,label:String(y),short:String(y)});
 else{const lm=new Date(LAST).getUTCMonth()+1;const last=lm>=11?ly:ly-1;for(let y=2014;y<=last;y++)out.push({y,label:`${y}-${String((y+1)%100).padStart(2,"0")}`,short:`${String(y%100).padStart(2,"0")}-${String((y+1)%100).padStart(2,"0")}`})}
 const n=out.length;
 out.forEach((s,i)=>{s.cur=i===n-1;s.i=i;s.enso=view==="winter"?ensoOf(s.y):null});
 return out;
}
function colorOf(s,list){if(s.cur)return red();const R=isDark()?RAMP_D:RAMP_L;const n=list.length-1;const t=n<=1?1:s.i/(n-1);return R[Math.round(t*(R.length-1))]}
const gIdx=(view,s,k)=>{const t=TPL[view][k];return idxOf(s.y+t[0],t[1],t[2])};

/* ---------- data helpers ---------- */
const smCache=new Map();
function smoothed(stn,v,w){
 const key=stn+v+w;if(smCache.has(key))return smCache.get(key);
 const a=D.series[stn][v],n=a.length,o=new Array(n).fill(null),h=(w-1)>>1;
 if(w===1){for(let i=0;i<n;i++)o[i]=a[i]}
 else for(let i=0;i<n;i++){let s=0,c=0;for(let j=i-h;j<=i+h;j++){if(j>=0&&j<n&&a[j]!=null){s+=a[j];c++}}if(c>=Math.ceil(w/2)&&a[i]!=null)o[i]=s/c}
 smCache.set(key,o);return o;
}
const val=(arr,i)=>i>=0&&i<arr.length?arr[i]:null;
function stats(stn,v,view,s,a,b){
 const ser=D.series[stn],xs=[];let fr=0,ice=0,hot=0,tn=0;
 for(let k=a;k<=b;k++){const i=gIdx(view,s,k);if(i<0)continue;
  const x=val(ser[v],i);if(x!=null)xs.push(x);
  const mn=val(ser.tmin,i),mx=val(ser.tmax,i);
  if(mn!=null&&mn<0)fr++;if(mx!=null&&mx<0)ice++;if(mx!=null&&mx>=33)hot++;if(mn!=null&&mn>=25)tn++}
 const n=xs.length,len=b-a+1;
 return{mean:n?xs.reduce((p,q)=>p+q,0)/n:null,n,len,full:n>=.9*len,fr,ice,hot,tn};
}
function ensoOf(y){
 const r=ONI.rows.find(r=>r.season==="DJF"&&r.year===y+1);
 const v=r?r.anom:(y+1>new Date(LAST).getUTCFullYear()?ONI.rows[ONI.rows.length-1].anom:null);
 if(v==null)return null;
 return{v,prov:!r,k:v>=.5?"e":v<=-.5?"l":"n",strong:Math.abs(v)>=1.5};
}
const ensoName=e=>!e?"":e.k==="e"?(e.strong?"강한 엘니뇨":"엘니뇨"):e.k==="l"?(e.strong?"강한 라니냐":"라니냐"):"중립";

/* ---------- state ---------- */
function defaults(view){
 const L=seasons(view);
 if(!st.sel[view])st.sel[view]=new Set(L.map(s=>s.label));
 if(!st.win[view]){const ld=new Date(LAST);
  st.win[view]=view==="year"?[0,kOf("year",ld.getUTCMonth()+1,ld.getUTCDate())]:[kOf("winter",12,1),kOf("winter",2,28)]}
}
function saveState(){try{localStorage.setItem("cp1-state",JSON.stringify({stn:st.stn,v:st.v,view:st.view,sm:st.sm}))}catch(e){}}

/* ---------- header figures ---------- */
function header(){
 const stn=st.stn,name=D.stations[stn].name,ld=new Date(LAST),lm=ld.getUTCMonth()+1,ldd=ld.getUTCDate();
 const Y=seasons("year"),kb=kOf("year",lm,ldd);
 const ys=Y.map(s=>({s,r:stats(stn,"tavg","year",s,0,kb)}));
 const cur=ys[ys.length-1],past=ys.filter(o=>!o.s.cur&&o.r.full);
 const ref=past.reduce((p,o)=>p+o.r.mean,0)/past.length;
 const rank=ys.filter(o=>o.r.full).sort((a,b)=>b.r.mean-a.r.mean).findIndex(o=>o===cur)+1;
 const nY=ys.filter(o=>o.r.full).length;
 const W=seasons("winter"),djfA=kOf("winter",12,1),djfB=kOf("winter",2,28);
 const ws=W.map(s=>({s,r:stats(stn,"tavg","winter",s,djfA,djfB)})).filter(o=>o.r.full);
 const lw=ws[ws.length-1],wref=ws.filter(o=>o!==lw).reduce((p,o)=>p+o.r.mean,0)/(ws.length-1);
 const wrank=[...ws].sort((a,b)=>b.r.mean-a.r.mean).indexOf(lw)+1;
 // last full month vs same month in past years
 const pm=lm===1?12:lm-1,py=lm===1?ld.getUTCFullYear()-1:ld.getUTCFullYear();
 const mon=y=>{const a=D.series[stn].tavg,xs=[];for(let d=1;d<=31;d++){const dt=new Date(Date.UTC(y,pm-1,d));if(dt.getUTCMonth()!==pm-1)break;const x=val(a,idxOf(y,pm,d));if(x!=null)xs.push(x)}return xs.length>=25?xs.reduce((p,q)=>p+q,0)/xs.length:null};
 const pmv=mon(py),pms=[];for(let y=2015;y<py;y++){const m=mon(y);if(m!=null)pms.push(m)}
 const pmref=pms.reduce((p,q)=>p+q,0)/pms.length;
 const oni=ONI.rows[ONI.rows.length-1];
 const word=rank===1?"가장 따뜻한":rank===nY?"가장 추운":`${nY}해 중 ${rank}번째로 따뜻한`;
 $("title").innerHTML=`${esc(name)}의 2026년은 2015년 이후 <span class="hot">${esc(word)}</span> 해예요`;
 $("lede").textContent=`1월 1일부터 마지막 관측일(${lm}월 ${ldd}일)까지 같은 날짜끼리 비교한 결과예요. 아래 그래프에서 해마다의 기온 선을 겹쳐 보고, 엘니뇨가 우리 겨울에 어떤 영향을 주는지 탐구해 봅시다.`;
 const k=(big,cls,txt)=>`<div class="kf"><b class="${cls}">${big}</b><span>${txt}</span></div>`;
 $("figs").innerHTML=[
  k(`${f1(cur.r.mean)}℃`,"",`2026년 평균기온 (1/1~${lm}/${ldd})<br><span class="${cur.r.mean-ref>=0?"up":"dn"}" style="display:inline;font-weight:700">${sg(cur.r.mean-ref)}℃</span> 2015~2025년 같은 기간 평균과 비교`),
  k(`${f1(lw.r.mean)}℃`,"",`지난 겨울 ${esc(lw.s.label)} 평균 (12~2월)<br><span class="${lw.r.mean-wref>=0?"up":"dn"}" style="display:inline;font-weight:700">${sg(lw.r.mean-wref)}℃</span> · ${ws.length}번의 겨울 중 ${wrank}번째로 따뜻함`),
  k(`${f1(pmv)}℃`,"",`${py}년 ${pm}월 평균 (이번 겨울의 길목)<br><span class="${pmv-pmref>=0?"up":"dn"}" style="display:inline;font-weight:700">${sg(pmv-pmref)}℃</span> 2015년 이후 ${pm}월 평균과 비교`),
  k(`${oni.anom>0?"+":""}${oni.anom.toFixed(2)}℃`,"up",`최신 ONI (${oni.year}년 ${esc(oni.season)}: 9~11월)<br>${esc(ensoName({v:oni.anom,k:oni.anom>=.5?"e":oni.anom<=-.5?"l":"n",strong:Math.abs(oni.anom)>=1.5}))} 상태`)
 ].join("");
}

/* ---------- chips ---------- */
function chips(){
 const L=seasons(st.view),sel=st.sel[st.view];
 $("chips").innerHTML=L.map(s=>`<button class="chip${s.cur?" now":""}" data-s="${esc(s.label)}" aria-pressed="${sel.has(s.label)}" style="--c:${colorOf(s,L)}"><i></i>${esc(st.view==="winter"?s.label:s.label)}${s.cur?" (진행 중)":""}${s.enso&&s.enso.k!=="n"?`<small class="${s.enso.k}">${s.enso.k==="e"?"엘":"라"}</small>`:""}</button>`).join("");
 const P=st.view==="year"?[["all","모두"],["mine","2015 vs 2026"],["recent","최근 5년"],["none","모두 끄기"]]:[["all","모두"],["e","엘니뇨 겨울만"],["l","라니냐 겨울만"],["mine","15-16 vs 25-26 vs 올겨울"],["none","모두 끄기"]];
 $("presets").innerHTML=`<span class="lab" style="margin:0 4px 0 0">빠른 선택</span>`+P.map(p=>`<button class="pre" data-p="${p[0]}">${p[1]}</button>`).join("");
}
function preset(p){
 const L=seasons(st.view),sel=new Set(),cur=L[L.length-1].label;
 if(p==="all")L.forEach(s=>sel.add(s.label));
 if(p==="mine"){if(st.view==="year"){sel.add("2015");sel.add(cur)}else{sel.add("2015-16");sel.add("2025-26");sel.add(cur)}}
 if(p==="recent")L.slice(-5).forEach(s=>sel.add(s.label));
 if(p==="e"||p==="l"){L.forEach(s=>{if(s.enso&&s.enso.k===p)sel.add(s.label)})}
 st.sel[st.view]=sel;all();
}

/* ---------- main chart ---------- */
function ticks(lo,hi){const span=hi-lo,step=span>36?10:span>16?5:span>7?2:1;const a=Math.floor(lo/step)*step,b=Math.ceil(hi/step)*step,o=[];for(let t=a;t<=b+1e-9;t+=step)o.push(t);return o}
function pathOf(xs,ys){let d="",pen=false;for(let k=0;k<xs.length;k++){const y=ys[k];if(y==null){pen=false;continue}d+=(pen?"L":"M")+xs[k].toFixed(1)+" "+y.toFixed(1);pen=true}return d}
let MAIN=null;
function drawMain(){
 const s=$("main"),W=s.clientWidth,H=s.clientHeight;if(!W||!D)return;
 const T=TPL[st.view],N=T.length,L=seasons(st.view),sel=st.sel[st.view];
 const arr=smoothed(st.stn,st.v,st.sm),vis=L.filter(x=>sel.has(x.label));
 const vals=new Map(L.map(x=>[x.label,T.map((t,k)=>val(arr,gIdx(st.view,x,k)))]));
 const past=L.filter(x=>!x.cur);
 const mean=T.map((t,k)=>{let a=0,c=0;past.forEach(x=>{const v=vals.get(x.label)[k];if(v!=null){a+=v;c++}});return c>=3?a/c:null});
 let lo=Infinity,hi=-Infinity;
 [...vis.map(x=>vals.get(x.label)),mean].forEach(a=>a.forEach(v=>{if(v!=null){lo=Math.min(lo,v);hi=Math.max(hi,v)}}));
 if(!isFinite(lo)){lo=-10;hi=30}
 const narrow=W<520,m={l:narrow?34:42,r:narrow?40:58,t:12,b:28};
 const tk=ticks(lo,hi),y0=tk[0],y1=tk[tk.length-1];
 const X=k=>m.l+k/(N-1)*(W-m.l-m.r),Y=v=>m.t+(y1-v)/(y1-y0)*(H-m.t-m.b);
 const xs=T.map((t,k)=>X(k));
 const [wa,wb]=st.win[st.view];
 let g=`<rect x="${X(wa)}" y="${m.t}" width="${Math.max(1,X(wb)-X(wa))}" height="${H-m.t-m.b}" fill="var(--band)" opacity=".55"/>`;
 tk.forEach(t=>{g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--rule)" ${t===0?'stroke="var(--grey)" stroke-width="1.5"':""}/><text x="${m.l-8}" y="${Y(t)+4}" text-anchor="end">${t}${t===tk[tk.length-1]?"℃":""}</text>`});
 T.forEach((t,k)=>{if(t[2]===1){g+=`<line x1="${X(k)}" x2="${X(k)}" y1="${H-m.b}" y2="${H-m.b+5}" stroke="var(--grey)"/>`;
  const nk=T.findIndex((u,j)=>j>k&&u[2]===1),mid=(X(k)+X(nk<0?N-1:nk))/2;if(!narrow||t[1]%2===1||st.view==="winter")g+=`<text x="${mid}" y="${H-m.b+19}" text-anchor="middle">${t[1]}월</text>`}});
 // envelope of selected past seasons
 const ps=vis.filter(x=>!x.cur);
 if(ps.length>=2){let up="",dn=[];T.forEach((t,k)=>{const v=ps.map(x=>vals.get(x.label)[k]).filter(v=>v!=null);if(v.length>=2){up+=(up?"L":"M")+X(k).toFixed(1)+" "+Y(Math.max(...v)).toFixed(1);dn.push(X(k).toFixed(1)+" "+Y(Math.min(...v)).toFixed(1))}});
  if(up)g+=`<path d="${up}L${dn.reverse().join("L")}Z" fill="var(--grey)" opacity=".16"/>`}
 g+=`<path d="${pathOf(xs,mean.map(v=>v==null?null:Y(v)))}" fill="none" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
 g+=`<g id="lines">`;
 const order=[...vis].sort((a,b)=>(a.cur-b.cur)||(st.focus===a.label)-(st.focus===b.label)||a.i-b.i);
 order.forEach(x=>{const op=st.focus&&st.focus!==x.label?.15:x.cur?1:.9;const sw=x.cur?3:st.focus===x.label?2.75:1.6;
  g+=`<path d="${pathOf(xs,vals.get(x.label).map(v=>v==null?null:Y(v)))}" fill="none" stroke="${colorOf(x,L)}" stroke-width="${sw}" stroke-linejoin="round" opacity="${op}"/>`});
 g+=`</g>`;
 // end labels: current + focused
 const lab=[...vis.filter(x=>x.cur||x.label===st.focus)];
 const ends=lab.map(x=>{const a=vals.get(x.label);let k=N-1;while(k>0&&a[k]==null)k--;return a[k]==null?null:{x,k,y:Y(a[k])}}).filter(Boolean);
 if(ends.length===2&&Math.abs(ends[0].y-ends[1].y)<16)ends[1].y+=ends[1].y>ends[0].y?16:-16;
 ends.forEach(e=>{const t=narrow?e.x.short:e.x.label;const nearR=X(e.k)>W-m.r-4;
  g+=`<circle cx="${X(e.k)}" cy="${Y(vals.get(e.x.label)[e.k])}" r="4" fill="${colorOf(e.x,L)}" stroke="var(--bg)" stroke-width="2"/><text class="lbl" x="${nearR?X(e.k)+7:X(e.k)+8}" y="${e.y+5}" style="fill:${colorOf(e.x,L)}">${esc(t)}</text>`});
 // mean label
 {let k=N-1;while(k>0&&mean[k]==null)k--;if(mean[k]!=null&&!narrow)g+=`<text x="${X(N-1)+6}" y="${Y(mean[k])+4}">평균</text>`}
 g+=`<g id="hov"></g><rect id="hit" x="${m.l}" y="0" width="${W-m.l-m.r}" height="${H}" fill="transparent"/>`;
 s.innerHTML=g;
 MAIN={X,Y,m,W,H,N,T,L,vis,vals,mean};
 const sm=st.sm===1?"하루하루 값":st.sm===7?"7일 이동평균":"31일 이동평균";
 $("mainNote").textContent=`${D.stations[st.stn].name} ${VN[st.v]} · ${sm} · 점선은 2015년 이후 평균(올해 제외), 회색 띠는 고른 해들의 가장 높고 낮은 범위, 옅은 파랑 구역은 아래 표의 비교 기간이에요. 그래프 위에 손가락이나 마우스를 올리면 그날 값이 나와요.`;
}
function hover(ev){
 if(!MAIN)return;const s=$("main"),r=s.getBoundingClientRect(),px=ev.clientX-r.left;
 const {X,Y,m,W,N,T,L,vis,vals,mean}=MAIN;
 const k=Math.max(0,Math.min(N-1,Math.round((px-m.l)/(W-m.l-m.r)*(N-1))));
 const rows=vis.map(x=>({x,v:vals.get(x.label)[k]})).filter(o=>o.v!=null).sort((a,b)=>b.v-a.v);
 let g=`<line x1="${X(k)}" x2="${X(k)}" y1="${m.t}" y2="${MAIN.H-m.b}" stroke="var(--ink)" stroke-width="1" opacity=".5"/>`;
 rows.forEach(o=>{g+=`<circle cx="${X(k)}" cy="${Y(o.v)}" r="${o.x.cur?4.5:3}" fill="${colorOf(o.x,L)}" stroke="var(--bg)" stroke-width="1.5"/>`});
 $("hov").innerHTML=g;
 const tip=$("tip");
 tip.innerHTML=`<b>${md(T[k])}</b>`+rows.map(o=>`<div class="${o.x.cur?"cur":""}"><i style="--c:${colorOf(o.x,L)}"></i><span>${esc(o.x.label)}</span>${f1(o.v)}℃</div>`).join("")+(mean[k]!=null?`<div><i style="--c:var(--mut)"></i><span>평균</span>${f1(mean[k])}℃</div>`:"");
 tip.style.display="block";
 const tw=tip.offsetWidth,fx=X(k);tip.style.left=(fx+14+tw>W?Math.max(0,fx-14-tw):fx+14)+"px";tip.style.top=m.t+"px";
}
function unhover(){if($("hov"))$("hov").innerHTML="";$("tip").style.display="none"}

/* ---------- comparison table ---------- */
function table(){
 const L=seasons(st.view),sel=st.sel[st.view],[a,b]=st.win[st.view],T=TPL[st.view];
 const R=L.map(s=>({s,r:stats(st.stn,st.v,st.view,s,a,b)}));
 const full=R.filter(o=>o.r.full&&o.r.mean!=null),pastF=full.filter(o=>!o.s.cur);
 const ref=pastF.length?pastF.reduce((p,o)=>p+o.r.mean,0)/pastF.length:null;
 const rk=[...full].sort((x,y)=>y.r.mean-x.r.mean);
 const maxD=Math.max(.5,...full.map(o=>Math.abs(o.r.mean-ref)));
 const W=st.view==="winter";
 const head=`<tr><th>${W?"겨울":"연도"}</th>${W?"<th>엘니뇨</th>":""}<th class="bar">기준보다 추움 ← → 따뜻함</th><th>${VN[st.v]}</th><th>차이</th><th>순위</th><th>영하일</th>${W?"<th>결빙일</th>":"<th>폭염일</th><th>열대야</th>"}</tr>`;
 const body=R.map(o=>{const d=o.r.mean!=null&&ref!=null?o.r.mean-ref:null;const c=d==null?"":d>=0?"var(--red)":"var(--blue)";
  const w=d==null?0:Math.min(50,Math.abs(d)/maxD*50);const showBar=o.r.full&&d!=null;const rank=o.r.full?rk.indexOf(o)+1:null;
  const e=o.s.enso;
  return`<tr class="${sel.has(o.s.label)?"":"off"} ${o.s.cur?"cur":""}"><td>${esc(o.s.label)}${o.r.full?"":`<span class="tag">자료 ${o.r.n}일</span>`}</td>${W?`<td>${e?`${esc(ensoName(e))} ${e.v>0?"+":""}${e.v.toFixed(1)}${e.prov?"*":""}`:"–"}</td>`:""}<td class="bar"><div class="bw">${!showBar?"":`<i style="--c:${c};left:${d>=0?50:50-w}%;width:${Math.max(.6,w)}%"></i>`}</div></td><td>${f1(o.r.mean)}℃</td><td>${d==null?"–":o.r.full?sg(d):`(${sg(d)})`}</td><td>${rank?rank:"–"}</td><td>${o.r.fr}</td>${W?`<td>${o.r.ice}</td>`:`<td>${o.r.hot}</td><td>${o.r.tn}</td>`}</tr>`}).join("");
 $("cmp").innerHTML=`<thead>${head}</thead><tbody>${body}</tbody>`;
 $("cmpTitle").textContent=`${md(T[a])} ~ ${md(T[b])}, 같은 날짜끼리 비교`;
 const top=rk[0];
 $("cmpHint").textContent=ref==null?"":`기준: 2015년 이후 이 기간 평균 ${f1(ref)}℃ (올해 제외). 가장 따뜻했던 ${W?"겨울":"해"}는 ${top.s.label} (${f1(top.r.mean)}℃). 순위는 따뜻한 순서이고, 회색 줄은 위에서 끈 ${W?"겨울":"해"}예요.${W?" * 2026-27은 아직 겨울 ONI가 없어 가을(9~11월) 값." :""}`;
 $("aOut").textContent=md(T[a]);$("bOut").textContent=md(T[b]);
 $("rA").max=$("rB").max=T.length-1;$("rA").value=a;$("rB").value=b;
 const ld=new Date(LAST),lk=kOf(st.view,ld.getUTCMonth()+1,ld.getUTCDate());
 const WP=W?[["12~2월 (겨울)",kOf("winter",12,1),kOf("winter",2,28)],["11월",0,29],["12월 1일~오늘",kOf("winter",12,1),lk],["1월",kOf("winter",1,1),kOf("winter",1,31)]]:[["1월 1일~오늘",0,lk],["여름 6~8월",kOf("year",6,1),kOf("year",8,31)],["1~2월",0,kOf("year",2,28)],["11월",kOf("year",11,1),kOf("year",11,30)]];
 $("winPresets").innerHTML=WP.filter(p=>p[2]>=p[1]).map(p=>`<button class="pre" data-a="${p[1]}" data-b="${p[2]}">${p[0]}</button>`).join("");
}

/* ---------- ONI strip ---------- */
let ONIV=null;
function drawOni(){
 const s=$("oni"),W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const R=ONI.rows.filter(r=>r.year>=2015||(r.year===2014&&r.mid_month===12));
 const narrow=W<520,m={l:narrow?30:38,r:8,t:14,b:26};
 const t0=Date.UTC(2015,0,1),t1=Date.UTC(2027,0,1),xt=(y,mo)=>m.l+(Date.UTC(y,mo-1,15)-t0)/(t1-t0)*(W-m.l-m.r);
 const lo=-2,hi=3,Y=v=>m.t+(hi-v)/(hi-lo)*(H-m.t-m.b),bw=Math.max(1.5,(W-m.l-m.r)/144-1.5);
 let g="";
 [-2,-1,0,1,2,3].forEach(t=>{g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${t===0?"var(--grey)":"var(--rule)"}"/><text x="${m.l-6}" y="${Y(t)+4}" text-anchor="end">${t>0?"+":""}${t}</text>`});
 [.5,-.5].forEach(t=>{g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--grey)" stroke-dasharray="3 4"/>`});
 for(let y=2015;y<=2026;y++){if(narrow&&y%2)continue;g+=`<text x="${xt(y,7)}" y="${H-m.b+18}" text-anchor="middle">${narrow?"'"+String(y).slice(2):y}</text>`}
 const ec=isDark()?"#eb6263":"#ec4647",lc=isDark()?"#338ced":"#257de0";
 R.forEach(r=>{const x=xt(r.year,r.mid_month),c=r.anom>=.5?ec:r.anom<=-.5?lc:"var(--grey)";g+=`<rect x="${x-bw/2}" y="${Math.min(Y(0),Y(r.anom))}" width="${bw}" height="${Math.max(1,Math.abs(Y(r.anom)-Y(0)))}" rx="1" fill="${c}"/>`});
 const last=R[R.length-1];g+=`<text class="lbl" x="${Math.min(W-m.r-4,xt(last.year,last.mid_month))}" y="${Y(last.anom)-6}" text-anchor="end" style="fill:${ec}">2026 가을 +${last.anom.toFixed(1)}</text>`;
 const pk=R.filter(r=>r.year<=2016).reduce((a,b)=>b.anom>a.anom?b:a);g+=`<text x="${xt(pk.year,pk.mid_month)+8}" y="${Y(pk.anom)+4}">2015-16 +${pk.anom.toFixed(1)}</text>`;
 const pk2=R.filter(r=>r.year>=2023&&r.year<=2024).reduce((a,b)=>b.anom>a.anom?b:a);g+=`<text x="${xt(pk2.year,pk2.mid_month)}" y="${Y(pk2.anom)-6}" text-anchor="middle">2023-24</text>`;
 g+=`<rect id="hit2" x="${m.l}" y="0" width="${W-m.l-m.r}" height="${H}" fill="transparent"/>`;
 s.innerHTML=g;ONIV={R,xt,W,m};
}
const SN={DJF:"12~2월",JFM:"1~3월",FMA:"2~4월",MAM:"3~5월",AMJ:"4~6월",MJJ:"5~7월",JJA:"6~8월",JAS:"7~9월",ASO:"8~10월",SON:"9~11월",OND:"10~12월",NDJ:"11~1월"};
function hoverOni(ev){if(!ONIV)return;const r=$("oni").getBoundingClientRect(),px=ev.clientX-r.left;let best=null,bd=1e9;ONIV.R.forEach(o=>{const d=Math.abs(ONIV.xt(o.year,o.mid_month)-px);if(d<bd){bd=d;best=o}});
 const t=$("tip2");const e=best.anom>=.5?"엘니뇨":best.anom<=-.5?"라니냐":"중립";t.innerHTML=`<b>${best.season==="DJF"?best.year-1+"-"+best.year:best.year}년 ${SN[best.season]}</b><div><span>ONI</span>${best.anom>0?"+":""}${best.anom.toFixed(2)}℃</div><div><span>${e}</span></div>`;t.style.display="block";const x=ONIV.xt(best.year,best.mid_month),tw=t.offsetWidth;t.style.left=(x+12+tw>ONIV.W?x-12-tw:x+12)+"px";t.style.top="8px"}

/* ---------- scatter ---------- */
let SC=null;
function drawSc(){
 const s=$("sc"),W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const L=seasons("winter"),a=kOf("winter",12,1),b=kOf("winter",2,28);
 const P=L.map(x=>({x,r:stats(st.stn,st.v,"winter",x,a,b),e:ensoOf(x.y)})).filter(o=>o.r.full&&o.e&&!o.e.prov);
 const ref=P.reduce((p,o)=>p+o.r.mean,0)/P.length;P.forEach(o=>o.d=o.r.mean-ref);
 const cur=L[L.length-1],ce=ensoOf(cur.y);
 const narrow=W<520,m={l:narrow?34:42,r:14,t:14,b:38};
 const dmax=Math.max(1.5,...P.map(o=>Math.abs(o.d)))*1.15;
 const xlo=-1.5,xhi=3,X=v=>m.l+(v-xlo)/(xhi-xlo)*(W-m.l-m.r),Y=v=>m.t+(dmax-v)/(2*dmax)*(H-m.t-m.b);
 let g="";
 const yt=ticks(-dmax,dmax).filter(t=>Math.abs(t)<=dmax);
 yt.forEach(t=>{g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${t===0?"var(--grey)":"var(--rule)"}"/><text x="${m.l-6}" y="${Y(t)+4}" text-anchor="end">${t>0?"+":""}${t}</text>`});
 [-1,0,1,2,3].forEach(t=>{g+=`<text x="${X(t)}" y="${H-m.b+17}" text-anchor="middle">${t>0?"+":""}${t}</text>`});
 g+=`<text x="${W-m.r}" y="${H-4}" text-anchor="end">겨울 ONI (오른쪽일수록 엘니뇨) →</text><text x="${m.l}" y="${m.t-2}" >↑ 따뜻한 겨울 (℃)</text>`;
 g+=`<rect x="${X(.5)}" y="${m.t}" width="${X(xhi)-X(.5)}" height="${H-m.t-m.b}" fill="var(--red)" opacity=".06"/><rect x="${X(xlo)}" y="${m.t}" width="${X(-.5)-X(xlo)}" height="${H-m.t-m.b}" fill="var(--blue)" opacity=".07"/>`;
 // regression
 const n=P.length,mx=P.reduce((p,o)=>p+o.e.v,0)/n,my=P.reduce((p,o)=>p+o.d,0)/n;
 let sxy=0,sxx=0,syy=0;P.forEach(o=>{sxy+=(o.e.v-mx)*(o.d-my);sxx+=(o.e.v-mx)**2;syy+=(o.d-my)**2});
 const sl=sxy/sxx,r=sxy/Math.sqrt(sxx*syy);
 g+=`<line x1="${X(-1.3)}" y1="${Y(my+sl*(-1.3-mx))}" x2="${X(2.8)}" y2="${Y(my+sl*(2.8-mx))}" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="6 5"/>`;
 if(ce){g+=`<line x1="${X(ce.v)}" x2="${X(ce.v)}" y1="${m.t+16}" y2="${H-m.b}" stroke="var(--red)" stroke-width="2" stroke-dasharray="2 4"/><text class="lbl" x="${X(ce.v)-6}" y="${m.t+12}" text-anchor="end" style="fill:var(--red)">${esc(cur.label)}은 여기쯤?</text>`}
 const ec=isDark()?"#eb6263":"#ec4647",lc=isDark()?"#338ced":"#257de0";
 P.forEach(o=>{const c=o.e.k==="e"?ec:o.e.k==="l"?lc:"var(--grey)";g+=`<circle cx="${X(o.e.v)}" cy="${Y(o.d)}" r="6" fill="${c}" stroke="var(--bg)" stroke-width="2"/>`;
  if(!narrow||o.e.strong)g+=`<text x="${X(o.e.v)+(o.e.v>2.2?-9:9)}" y="${Y(o.d)+4}" ${o.e.v>2.2?'text-anchor="end"':""}>${esc(o.x.short)}</text>`});
 g+=`<rect id="hit3" x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`;
 s.innerHTML=g;SC={P,X,Y,W};
 const str=Math.abs(r)<.3?"약한":Math.abs(r)<.6?"보통 정도의":"꽤 강한";
 $("scTitle").textContent=`겨울(12~2월) ONI와 ${D.stations[st.stn].name} 겨울 ${VN[st.v]} 편차`;
 $("scNote").textContent=`상관계수 r = ${r.toFixed(2)} (${n}번의 겨울): ${r>0?"엘니뇨가 강할수록 따뜻해지는":"엘니뇨가 강할수록 오히려 추워지는"} ${str} 경향이에요. 편차는 이 ${n}번 겨울의 평균(${f1(ref)}℃)과의 차이, 점선은 경향선이에요. 점이 ${n}개뿐이라 한두 해 때문에 결과가 크게 바뀔 수 있어요. 빨간 세로선은 올해 가을 ONI 값이고, 이번 겨울의 점은 3월이 되어야 찍을 수 있어요.`;
 const ew=P.filter(o=>o.e.k==="e"),lw=P.filter(o=>o.e.k==="l");
 const av=a=>a.length?a.reduce((p,o)=>p+o.d,0)/a.length:null;
 $("ensoTitle").textContent=ew.length&&lw.length?`${D.stations[st.stn].name}의 엘니뇨 겨울은 평균 ${sg(av(ew))}℃, 라니냐 겨울은 ${sg(av(lw))}℃`:"엘니뇨가 오면 우리 겨울은 따뜻해질까?";
}
function hoverSc(ev){if(!SC)return;const r=$("sc").getBoundingClientRect(),px=ev.clientX-r.left,py=ev.clientY-r.top;let best=null,bd=900;SC.P.forEach(o=>{const d=(SC.X(o.e.v)-px)**2+(SC.Y(o.d)-py)**2;if(d<bd){bd=d;best=o}});const t=$("tip3");if(!best){t.style.display="none";return}
 t.innerHTML=`<b>${esc(best.x.label)} 겨울</b><div><span>ONI</span>${best.e.v>0?"+":""}${best.e.v.toFixed(2)} (${esc(ensoName(best.e))})</div><div><span>${VN[st.v]}</span>${f1(best.r.mean)}℃</div><div><span>편차</span>${sg(best.d)}℃</div>`;t.style.display="block";const x=SC.X(best.e.v),tw=t.offsetWidth;t.style.left=(x+12+tw>SC.W?x-12-tw:x+12)+"px";t.style.top=Math.max(0,SC.Y(best.d)-30)+"px"}

/* ---------- render all ---------- */
function all(){defaults(st.view);header();chips();drawMain();table();drawSc();drawOni();saveState()}

/* ---------- events ---------- */
function segBind(id,key,conv){$(id).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;st[key]=conv(b.dataset.v);[...$(id).children].forEach(x=>x.setAttribute("aria-pressed",x===b));all()})}
function syncSeg(id,v){[...$(id).children].forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.v===String(v))))}
segBind("vVar","v",x=>x);segBind("vView","view",x=>x);segBind("vSm","sm",x=>+x);
$("stn").addEventListener("change",e=>{st.stn=e.target.value;all()});
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;const sel=st.sel[st.view],k=b.dataset.s;sel.has(k)?sel.delete(k):sel.add(k);all()});
$("chips").addEventListener("pointerover",e=>{const b=e.target.closest(".chip");const f=b&&b.getAttribute("aria-pressed")==="true"?b.dataset.s:null;if(f!==st.focus){st.focus=f;drawMain()}});
$("chips").addEventListener("pointerleave",()=>{if(st.focus){st.focus=null;drawMain()}});
$("presets").addEventListener("click",e=>{const b=e.target.closest(".pre");if(b)preset(b.dataset.p)});
$("winPresets").addEventListener("click",e=>{const b=e.target.closest(".pre");if(!b)return;st.win[st.view]=[+b.dataset.a,+b.dataset.b];drawMain();table()});
const rng=()=>{let a=+$("rA").value,b=+$("rB").value;if(a>b)[a,b]=[b,a];st.win[st.view]=[a,b];drawMain();table()};
$("rA").addEventListener("input",rng);$("rB").addEventListener("input",rng);
$("main").addEventListener("pointermove",hover);$("main").addEventListener("pointerdown",hover);$("main").addEventListener("pointerleave",unhover);
$("oni").addEventListener("pointermove",hoverOni);$("oni").addEventListener("pointerleave",()=>$("tip2").style.display="none");
$("sc").addEventListener("pointermove",hoverSc);$("sc").addEventListener("pointerleave",()=>$("tip3").style.display="none");
const roMain=new ResizeObserver(()=>{if(D){drawMain();drawOni();drawSc()}});roMain.observe($("mainFig"));roMain.observe($("oniFig"));roMain.observe($("scFig"));
const reTheme=()=>{if(D){chips();drawMain();table();drawOni();drawSc()}};
new MutationObserver(reTheme).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",reTheme);

/* ---------- load ---------- */
async function getJSON(url,onp){const r=await fetch(url);if(!r.ok)throw new Error(url+" "+r.status);const rd=r.body&&r.body.getReader?r.body.getReader():null;if(!rd)return r.json();let got=0,parts=[];for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;onp&&onp(got)}const all=new Uint8Array(got);let o=0;parts.forEach(p=>{all.set(p,o);o+=p.length});return JSON.parse(new TextDecoder().decode(all))}
const boot=async()=>{
 try{
  const {data:d,oni:o}=await unpack();
  D=d;ONI=o;S0=Date.parse(D.start+"T00:00:00Z");LAST=Date.parse(D.last_date+"T00:00:00Z");
  const regs=[...new Set(Object.values(D.stations).map(s=>s.region))];
  $("stn").innerHTML=regs.map(r=>`<optgroup label="${esc(r)}">`+Object.entries(D.stations).filter(e=>e[1].region===r).map(([k,s])=>`<option value="${esc(k)}">${esc(s.name)}</option>`).join("")+"</optgroup>").join("");
  try{const p=JSON.parse(localStorage.getItem("cp1-state")||"{}");if(p.stn&&D.stations[p.stn])st.stn=p.stn;if(VN[p.v])st.v=p.v;if(p.view==="year"||p.view==="winter")st.view=p.view;if([1,7,31].includes(p.sm))st.sm=p.sm}catch(e){}
  $("stn").value=st.stn;syncSeg("vVar",st.v);syncSeg("vView",st.view);syncSeg("vSm",st.sm);
  const ld=new Date(LAST);
  $("foot").textContent=`이 화면에는 관측 지점 13곳의 자료를 담았어요 · 마지막 관측일: ${ld.getUTCFullYear()}년 ${ld.getUTCMonth()+1}월 ${ld.getUTCDate()}일 · 자료 수집일: ${D.retrieved} · 관측 지점 ${Object.keys(D.stations).length}곳 (지점번호 ${Object.keys(D.stations).join(", ")})`;
  all();
 }catch(err){$("lede").textContent="자료를 불러오지 못했어요: "+err.message}
};
if(window.jelly&&jelly.ready){let go=false;jelly.ready(()=>{if(!go){go=true;boot()}});setTimeout(()=>{if(!go){go=true;boot()}},1500)}else boot();
}

