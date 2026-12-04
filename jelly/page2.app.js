(function(){
var d=document;var l=d.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Jua&family=Nanum+Gothic:wght@400;700;800&display=swap";d.head.appendChild(l);var st=d.createElement("style");st.textContent="\n/* VOICE playful classroom worksheet, short clear questions, big buttons\n   IDEA a jelly-candy worksheet: each inquiry step is a glossy jelly card that drops onto the class board when posted\n   PICTURE the class prediction jar: every classmate's forecast for winter 2026-27 as a jelly dot beside the real past winters\n   COLOUR lavender-ice ground, white panels, grape ink, one candy colour per step, strawberry for predictions\n   TYPE Jua for titles and numbers, Nanum Gothic for text\n   LAYOUT title + reference strip, then steps in one column with the class answers under each; prediction chart full width */\n:root{color-scheme:light;--bg:#f3f0ff;--ink:#2a2346;--mut:#6b6488;--rule:#e6e1f7;--grape:#6c4dff;--grape2:#e9e3ff;--red:#ff3158;--blue:#2f6fe4;--grey:#b9b3d1}\n*{box-sizing:border-box;min-width:0}\nhtml,body{margin:0}\nbody{background:radial-gradient(1200px 500px at 10% -10%,#ffe9f3 0,transparent 60%),radial-gradient(900px 500px at 100% 0,#e3f3ff 0,transparent 60%),var(--bg);color:var(--ink);font:16px/1.6 \"Nanum Gothic\",\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;overflow-x:clip;word-break:keep-all}\n.wrap{max-width:1100px;margin:0 auto;padding:0 max(3vw,14px)}\n.band{padding:clamp(18px,2.6vw,34px) 0}\nh1,h2,h3,.btn,.num,.jua,.big{font-family:Jua,\"Nanum Gothic\",sans-serif;font-weight:400}\nh1{font-size:clamp(28px,4vw,44px);line-height:1.15;margin:6px 0 8px;text-wrap:balance}\nh2{font-size:clamp(22px,2.6vw,28px);line-height:1.2;margin:0 0 4px}\nh3{font-size:19px;margin:0 0 6px}\np{margin:0 0 10px;max-width:72ch}\n.lede{color:var(--mut);font-size:17px}\n.pill{display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:6px 14px 6px 8px;font-size:14px;color:var(--mut);box-shadow:0 3px 0 var(--grape2)}\n.pill i{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 18%,transparent 19%),linear-gradient(160deg,#9a85ff,#6c4dff);display:block}\n.jel{background:#fff;border-radius:26px;box-shadow:inset 0 2px 0 #fff,0 7px 0 var(--grape2),0 18px 36px rgba(76,56,170,.10);padding:clamp(14px,2.2vw,24px)}\n.ref{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:18px;align-items:start}\nselect,textarea,input{font:inherit;font-size:16px;color:var(--ink);background:#fff;border:3px solid var(--grape2);border-radius:16px;padding:10px 14px;width:100%}\nselect{font-weight:700;font-size:17px;min-height:50px}\ntextarea{min-height:110px;resize:vertical;line-height:1.55}\ninput[type=number]{font:28px Jua,sans-serif;max-width:180px;min-height:56px}\nselect:focus-visible,textarea:focus-visible,input:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid var(--grape);outline-offset:2px}\n.lab{display:block;font-size:14px;color:var(--mut);margin-bottom:5px;font-weight:700}\n.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.5em),1fr));gap:10px;margin-top:12px}\n.fact{border-radius:18px;padding:10px 12px;background:#f7f5ff;box-shadow:inset 0 3px 0 #fff}\n.fact b{display:block;font:28px/1.15 Jua,sans-serif;white-space:nowrap}\n.fact span{font-size:13px;color:var(--mut)}\n.scroll{overflow-x:auto}\ntable{border-collapse:collapse;width:100%;font-size:14px;font-variant-numeric:tabular-nums}\nth{font-size:13px;color:var(--mut);font-weight:800;text-align:right;padding:5px 8px;border-bottom:3px solid var(--grape2);white-space:nowrap}\nth:first-child,td:first-child{text-align:left}\ntd{padding:5px 8px;border-bottom:1px solid var(--rule);text-align:right;white-space:nowrap}\ntd .e{color:#d0143a;font-weight:800}td .l{color:var(--blue);font-weight:800}\n.steps{display:grid;gap:22px}\n.step{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);gap:16px}\n.num{width:64px;height:64px;border-radius:22px;display:grid;place-items:center;font-size:32px;color:#fff;background:var(--c);box-shadow:inset 0 4px 0 rgba(255,255,255,.45),0 5px 0 var(--cd)}\n.q{font-size:17px;font-weight:700;margin:2px 0 4px}\n.hint{font-size:14px;color:var(--mut);margin:0 0 10px;padding:8px 12px;border-radius:14px;background:#f7f5ff}\n.hint b{color:var(--ink)}\n.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px}\n.btn{font-size:18px;border:0;border-radius:18px;background:var(--c,var(--grape));color:#fff;padding:0 22px;min-height:50px;cursor:pointer;box-shadow:inset 0 3px 0 rgba(255,255,255,.35),0 5px 0 var(--cd,#4a2fd6)}\n.btn:active{transform:translateY(3px);box-shadow:inset 0 3px 0 rgba(255,255,255,.35),0 2px 0 var(--cd,#4a2fd6)}\n.btn:disabled{opacity:.55;cursor:default}\n.msg{font-size:14px;color:var(--mut)}\ndetails{margin-top:12px}\nsummary{cursor:pointer;font:17px Jua,sans-serif;color:var(--grape);list-style:none;display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:var(--grape2);min-height:40px}\nsummary::-webkit-details-marker{display:none}\n.ans{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15em),1fr));gap:10px;margin-top:10px}\n.card{border-radius:18px;padding:10px 14px;background:var(--cl);box-shadow:inset 0 3px 0 rgba(255,255,255,.7),0 3px 0 rgba(42,35,70,.07);font-size:15px;white-space:pre-wrap;overflow-wrap:anywhere}\n.card b{display:block;font:15px Jua,sans-serif;color:var(--mut);margin-bottom:2px}\n.card.mine{outline:3px solid var(--c)}\n.empty{color:var(--mut);font-size:14px}\n.pred{display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px;align-items:end}\n.fig{position:relative;height:300px;margin-top:8px}\n.fig>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\nsvg text{font:13px \"Nanum Gothic\",sans-serif;font-weight:700;fill:var(--mut);paint-order:stroke;stroke:#fff;stroke-width:4px}\nsvg text.big{font:18px Jua,sans-serif}\n.tip{position:absolute;pointer-events:none;background:#fff;border-radius:14px;padding:7px 11px;font-size:14px;box-shadow:0 4px 0 var(--grape2),0 10px 24px rgba(42,35,70,.16);display:none;z-index:3;max-width:240px}\n.tip b{font:16px Jua,sans-serif;display:block}\n.who{font-size:14px;color:var(--mut)}\nfooter{color:var(--mut);font-size:13px;padding-bottom:30px}\n@media(max-width:760px){.ref{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:600px){.step{grid-template-columns:minmax(0,1fr)}.num{width:52px;height:52px;font-size:26px;border-radius:18px}.pred{grid-template-columns:minmax(0,1fr)}table{font-size:13px}th,td{padding:5px 4px}}\n";d.head.appendChild(st);
d.body.innerHTML="\n<header class=\"band\" style=\"padding-bottom:6px\">\n <div class=\"wrap\">\n  <span class=\"pill\"><i></i>2페이지 · 탐구 활동지 (그래프는 1페이지에 있어요)</span>\n  <h1>그래프에서 찾은 증거로 우리 겨울을 설명해 봐요</h1>\n  <p class=\"lede\" id=\"hello\">질문마다 생각을 쓰고 ‘올리기’를 누르면 우리 반 게시판에 카드로 남아요. 친구들 답도 바로 볼 수 있어요.</p>\n </div>\n</header>\n\n<main class=\"wrap\" style=\"padding-bottom:24px\">\n <section class=\"jel ref\" aria-label=\"내 탐구 지점과 참고 숫자\">\n  <div>\n   <label class=\"lab\" for=\"stn\">내가 탐구하는 관측 지점</label>\n   <select id=\"stn\"></select>\n   <div class=\"facts\" id=\"facts\"></div>\n  </div>\n  <div>\n   <h3 id=\"refTitle\">겨울(12~2월) 평균기온과 엘니뇨</h3>\n   <div class=\"scroll\"><table id=\"ref\"></table></div>\n  </div>\n </section>\n\n <div class=\"steps band\" id=\"steps\"></div>\n\n <section class=\"jel\" aria-label=\"우리 반 예측\">\n  <h2 id=\"pTitle\">우리 반 예측: 2026-27 겨울은 몇 도일까?</h2>\n  <p class=\"msg\" id=\"pSub\"></p>\n  <div class=\"fig\" id=\"pFig\"><svg id=\"pSvg\" role=\"img\" aria-label=\"우리 반 예측과 지난 겨울들\"></svg><div class=\"tip\" id=\"tip\"></div></div>\n  <p class=\"msg\">작은 막대는 지난 겨울들의 실제 평균기온(빨강 엘니뇨 · 파랑 라니냐 · 회색 중립), 동그라미는 친구들의 예측이에요. 3월이 되면 실제 값을 확인해서 누구 예측이 가장 가까웠는지 알아봐요.</p>\n </section>\n</main>\n\n<footer>\n <div class=\"wrap\">\n  <p>자료: 기상청 날씨누리 과거관측 일별자료(ASOS) · NOAA 기후예측센터 ONI 지수 · 마지막 관측일 <span id=\"last\"></span>. 쓴 글은 게시판 카드로 저장되고, 올리기 전 글은 이 화면을 새로 고치면 사라질 수 있어요.</p>\n </div>\n</footer>\n\n";
})();

{
const META={"start":"2015-01-01","last_date":"2026-12-03","stations":{"108":{"name":"서울","region":"수도권"},"112":{"name":"인천","region":"수도권"},"119":{"name":"수원","region":"수도권"},"101":{"name":"춘천","region":"강원"},"105":{"name":"강릉","region":"강원"},"100":{"name":"대관령","region":"강원"},"131":{"name":"청주","region":"충청"},"133":{"name":"대전","region":"충청"},"146":{"name":"전주","region":"전라"},"156":{"name":"광주","region":"전라"},"143":{"name":"대구","region":"경상"},"159":{"name":"부산","region":"경상"},"184":{"name":"제주","region":"제주"}},"order":["108","112","119","101","105","100","131","133","146","156","143","159","184"],"oni":[["DJF",2014,1,-0.24],["JFM",2014,2,-0.21],["FMA",2014,3,-0.02],["MAM",2014,4,0.25],["AMJ",2014,5,0.35],["MJJ",2014,6,0.22],["JJA",2014,7,0.07],["JAS",2014,8,0.07],["ASO",2014,9,0.24],["SON",2014,10,0.51],["OND",2014,11,0.7],["NDJ",2014,12,0.8],["DJF",2015,1,0.73],["JFM",2015,2,0.65],["FMA",2015,3,0.72],["MAM",2015,4,0.86],["AMJ",2015,5,1.04],["MJJ",2015,6,1.19],["JJA",2015,7,1.44],["JAS",2015,8,1.73],["ASO",2015,9,2.02],["SON",2015,10,2.28],["OND",2015,11,2.45],["NDJ",2015,12,2.59],["DJF",2016,1,2.5],["JFM",2016,2,2.21],["FMA",2016,3,1.69],["MAM",2016,4,1.11],["AMJ",2016,5,0.57],["MJJ",2016,6,0.09],["JJA",2016,7,-0.19],["JAS",2016,8,-0.34],["ASO",2016,9,-0.42],["SON",2016,10,-0.51],["OND",2016,11,-0.49],["NDJ",2016,12,-0.37],["DJF",2017,1,-0.08],["JFM",2017,2,0.08],["FMA",2017,3,0.27],["MAM",2017,4,0.32],["AMJ",2017,5,0.35],["MJJ",2017,6,0.32],["JJA",2017,7,0.14],["JAS",2017,8,-0.07],["ASO",2017,9,-0.23],["SON",2017,10,-0.44],["OND",2017,11,-0.61],["NDJ",2017,12,-0.76],["DJF",2018,1,-0.71],["JFM",2018,2,-0.67],["FMA",2018,3,-0.55],["MAM",2018,4,-0.35],["AMJ",2018,5,-0.07],["MJJ",2018,6,0.13],["JJA",2018,7,0.2],["JAS",2018,8,0.3],["ASO",2018,9,0.52],["SON",2018,10,0.82],["OND",2018,11,1.04],["NDJ",2018,12,1.05],["DJF",2019,1,0.99],["JFM",2019,2,0.94],["FMA",2019,3,0.87],["MAM",2019,4,0.82],["AMJ",2019,5,0.71],["MJJ",2019,6,0.59],["JJA",2019,7,0.38],["JAS",2019,8,0.2],["ASO",2019,9,0.31],["SON",2019,10,0.51],["OND",2019,11,0.72],["NDJ",2019,12,0.75],["DJF",2020,1,0.71],["JFM",2020,2,0.66],["FMA",2020,3,0.57],["MAM",2020,4,0.33],["AMJ",2020,5,0.04],["MJJ",2020,6,-0.18],["JJA",2020,7,-0.29],["JAS",2020,8,-0.43],["ASO",2020,9,-0.77],["SON",2020,10,-1.0],["OND",2020,11,-1.11],["NDJ",2020,12,-1.06],["DJF",2021,1,-0.99],["JFM",2021,2,-0.85],["FMA",2021,3,-0.74],["MAM",2021,4,-0.56],["AMJ",2021,5,-0.4],["MJJ",2021,6,-0.31],["JJA",2021,7,-0.35],["JAS",2021,8,-0.46],["ASO",2021,9,-0.64],["SON",2021,10,-0.77],["OND",2021,11,-0.91],["NDJ",2021,12,-0.83],["DJF",2022,1,-0.76],["JFM",2022,2,-0.68],["FMA",2022,3,-0.77],["MAM",2022,4,-0.86],["AMJ",2022,5,-0.83],["MJJ",2022,6,-0.73],["JJA",2022,7,-0.7],["JAS",2022,8,-0.78],["ASO",2022,9,-0.87],["SON",2022,10,-0.89],["OND",2022,11,-0.82],["NDJ",2022,12,-0.7],["DJF",2023,1,-0.55],["JFM",2023,2,-0.33],["FMA",2023,3,-0.11],["MAM",2023,4,0.19],["AMJ",2023,5,0.46],["MJJ",2023,6,0.73],["JJA",2023,7,1.0],["JAS",2023,8,1.25],["ASO",2023,9,1.5],["SON",2023,10,1.74],["OND",2023,11,1.9],["NDJ",2023,12,1.99],["DJF",2024,1,1.84],["JFM",2024,2,1.53],["FMA",2024,3,1.18],["MAM",2024,4,0.77],["AMJ",2024,5,0.43],["MJJ",2024,6,0.18],["JJA",2024,7,0.06],["JAS",2024,8,-0.04],["ASO",2024,9,-0.12],["SON",2024,10,-0.19],["OND",2024,11,-0.29],["NDJ",2024,12,-0.43],["DJF",2025,1,-0.46],["JFM",2025,2,-0.22],["FMA",2025,3,-0.08],["MAM",2025,4,0.02],["AMJ",2025,5,-0.04],["MJJ",2025,6,-0.02],["JJA",2025,7,-0.11],["JAS",2025,8,-0.26],["ASO",2025,9,-0.43],["SON",2025,10,-0.57],["OND",2025,11,-0.61],["NDJ",2025,12,-0.6],["DJF",2026,1,-0.39],["JFM",2026,2,-0.21],["FMA",2026,3,0.11],["MAM",2026,4,0.46],["AMJ",2026,5,0.95],["MJJ",2026,6,1.39],["JJA",2026,7,1.8],["JAS",2026,8,2.16],["ASO",2026,9,2.51],["SON",2026,10,2.73]],"summary":{"108":{"year":{"2015":14.63,"2016":14.63,"2017":14.35,"2018":14.21,"2019":14.61,"2020":14.42,"2021":14.85,"2022":14.64,"2023":15.18,"2024":16.07,"2025":15.21,"2026":15.22},"winter":{"2014":null,"2015":-0.45,"2016":-0.28,"2017":-2.55,"2018":-0.21,"2019":1.78,"2020":-0.09,"2021":-0.91,"2022":-0.78,"2023":1.39,"2024":-0.22,"2025":0.03}},"112":{"year":{"2015":14.12,"2016":14.27,"2017":13.79,"2018":13.72,"2019":14.19,"2020":13.91,"2021":14.43,"2022":13.86,"2023":14.48,"2024":15.39,"2025":14.42,"2026":14.8},"winter":{"2014":null,"2015":0.38,"2016":0.51,"2017":-2.31,"2018":-0.01,"2019":2.04,"2020":0.02,"2021":-0.7,"2022":-0.95,"2023":1.24,"2024":-0.36,"2025":-0.12}},"119":{"year":{"2015":14.5,"2016":14.62,"2017":13.85,"2018":13.98,"2019":14.24,"2020":14.06,"2021":14.51,"2022":14.24,"2023":14.42,"2024":15.31,"2025":14.4,"2026":14.55},"winter":{"2014":null,"2015":0.41,"2016":0.06,"2017":-2.25,"2018":-0.27,"2019":1.76,"2020":-0.27,"2021":-0.85,"2022":-1.59,"2023":1.2,"2024":-0.84,"2025":-0.26}},"101":{"year":{"2015":13.62,"2016":13.52,"2017":13.11,"2018":12.94,"2019":13.42,"2020":13.45,"2021":13.57,"2022":13.33,"2023":13.51,"2024":14.54,"2025":13.48,"2026":13.55},"winter":{"2014":null,"2015":-1.99,"2016":-1.4,"2017":-4.19,"2018":-2.19,"2019":0.31,"2020":-2.19,"2021":-2.63,"2022":-3.02,"2023":-0.37,"2024":-2.63,"2025":-2.02}},"105":{"year":{"2015":14.77,"2016":14.61,"2017":15.03,"2018":14.73,"2019":15.55,"2020":15.25,"2021":15.47,"2022":15.9,"2023":16.51,"2024":16.32,"2025":16.11,"2026":15.64},"winter":{"2014":null,"2015":2.48,"2016":3.32,"2017":0.61,"2018":3.08,"2019":4.88,"2020":2.76,"2021":2.68,"2022":2.95,"2023":3.1,"2024":2.51,"2025":3.42}},"100":{"year":{"2015":8.92,"2016":9.02,"2017":8.51,"2018":8.35,"2019":9.07,"2020":8.9,"2021":8.95,"2022":8.91,"2023":9.63,"2024":10.02,"2025":9.56,"2026":9.56},"winter":{"2014":null,"2015":-4.43,"2016":-4.4,"2017":-7.25,"2018":-4.69,"2019":-2.93,"2020":-5.02,"2021":-5.72,"2022":-5.85,"2023":-4.32,"2024":-5.78,"2025":-4.36}},"131":{"year":{"2015":15.06,"2016":14.86,"2017":14.68,"2018":14.77,"2019":15.26,"2020":15.12,"2021":15.46,"2022":15.32,"2023":15.92,"2024":16.78,"2025":15.94,"2026":15.98},"winter":{"2014":null,"2015":0.6,"2016":0.76,"2017":-1.46,"2018":0.68,"2019":2.75,"2020":0.79,"2021":0.29,"2022":-0.04,"2023":2.51,"2024":0.59,"2025":1.0}},"133":{"year":{"2015":14.94,"2016":15.02,"2017":14.63,"2018":14.76,"2019":15.03,"2020":14.89,"2021":15.34,"2022":14.89,"2023":15.08,"2024":16.07,"2025":15.55,"2026":15.44},"winter":{"2014":null,"2015":1.12,"2016":1.11,"2017":-1.11,"2018":0.84,"2019":2.88,"2020":1.07,"2021":0.39,"2022":-0.25,"2023":2.19,"2024":0.77,"2025":1.05}},"146":{"year":{"2015":15.12,"2016":15.25,"2017":14.78,"2018":15.09,"2019":15.08,"2020":15.02,"2021":15.56,"2022":15.29,"2023":15.76,"2024":16.86,"2025":16.02,"2026":15.9},"winter":{"2014":null,"2015":2.28,"2016":2.2,"2017":-0.06,"2018":1.68,"2019":3.86,"2020":2.09,"2021":1.38,"2022":1.14,"2023":3.9,"2024":1.6,"2025":1.92}},"156":{"year":{"2015":15.5,"2016":15.91,"2017":15.74,"2018":15.74,"2019":15.55,"2020":15.51,"2021":16.05,"2022":16.01,"2023":16.21,"2024":17.02,"2025":16.2,"2026":16.47},"winter":{"2014":null,"2015":3.23,"2016":3.22,"2017":1.11,"2018":2.81,"2019":4.83,"2020":3.01,"2021":2.49,"2022":2.29,"2023":4.59,"2024":2.28,"2025":3.03}},"143":{"year":{"2015":15.71,"2016":15.54,"2017":15.59,"2018":15.26,"2019":15.85,"2020":15.64,"2021":15.63,"2022":15.97,"2023":16.15,"2024":16.92,"2025":16.15,"2026":16.27},"winter":{"2014":null,"2015":2.48,"2016":2.75,"2017":0.33,"2018":2.51,"2019":4.02,"2020":2.2,"2021":1.87,"2022":1.82,"2023":3.69,"2024":2.04,"2025":2.65}},"159":{"year":{"2015":16.13,"2016":16.45,"2017":16.24,"2018":15.97,"2019":16.48,"2020":16.13,"2021":16.58,"2022":16.43,"2023":16.87,"2024":17.63,"2025":16.8,"2026":17.28},"winter":{"2014":null,"2015":5.55,"2016":5.65,"2017":3.1,"2018":5.54,"2019":6.82,"2020":4.86,"2021":4.53,"2022":4.56,"2023":6.27,"2024":4.25,"2025":5.58}},"184":{"year":{"2015":17.33,"2016":17.66,"2017":17.65,"2018":17.42,"2019":17.47,"2020":17.51,"2021":18.23,"2022":17.93,"2023":18.18,"2024":19.0,"2025":18.33,"2026":18.22},"winter":{"2014":null,"2015":7.87,"2016":7.65,"2017":5.85,"2018":7.52,"2019":9.21,"2020":7.89,"2021":6.94,"2022":7.13,"2023":8.88,"2024":6.92,"2025":7.8}}}};
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const f1=x=>x==null||isNaN(x)?"–":(Math.round(x*10)/10).toFixed(1);
const sg=x=>{const r=Math.round(x*10)/10;return(r>0?"+":r<0?"−":"±")+f1(Math.abs(r))};
const COL={yellow:["#ffc83d","#e0a400","#fff4c2"],green:["#22c08a","#14945f","#d6f7ec"],blue:["#3f86ff","#2160d0","#dfeaff"],purple:["#8a6bff","#6040e0","#ece6ff"],red:["#ff3158","#c8123a","#ffe0e7"],carrot:["#ff8a3d","#d9661c","#ffe6d4"],white:["#9a94b5","#7b7598","#ffffff"]};
const STEPS=[
 {k:"1",color:"yellow",t:"관찰하기",q:"1년 전체 그래프에서 빨간 2026년 선이 다른 해보다 유난히 높거나 낮았던 때는 언제인가요?",h:"1페이지 <b>1년 전체 · 7일 평균</b>. 그래프 위를 눌러 그날의 기온을 읽어 보세요.",ph:"예) 7월 중순에 2026년 선이 다른 해보다 2℃쯤 높았다."},
 {k:"2",color:"green",t:"태어난 해와 비교하기",q:"우리가 태어난 2015년과 2026년은 어떻게 달랐나요? 숫자로 근거를 대 보세요.",h:"1페이지 빠른 선택 <b>2015 vs 2026</b>을 누르고, 아래 <b>같은 날짜끼리 비교</b> 표의 평균기온·폭염일·열대야를 보세요.",ph:"예) 2015년은 14.6℃, 2026년은 15.2℃로 0.6℃ 더 따뜻했다. 열대야는 …"},
 {k:"3",color:"blue",t:"겨울만 떼어 보기",q:"엘니뇨 겨울은 항상 따뜻했나요? 2015-16년 겨울(아주 강한 엘니뇨)에는 어떤 일이 있었나요?",h:"1페이지 <b>겨울 11~3월</b> → 빠른 선택 <b>엘니뇨 겨울만</b>. 1월 말 선을 잘 보세요.",ph:"예) 2015-16년은 강한 엘니뇨였지만 1월 말에 기온이 −10℃ 아래로 떨어졌다."},
 {k:"4",color:"purple",t:"관계 확인하기",q:"ONI가 클수록 우리 겨울이 따뜻해지나요? 산점도의 r 값과 점의 모양을 보고 설명하세요. 엘니뇨 말고 다른 원인도 있을까요?",h:"1페이지 <b>엘니뇨가 오면 우리 겨울은 따뜻해질까?</b> 산점도. r 이 0에 가까우면 관계가 약해요. 북극의 찬 공기, 시베리아 고기압, 지구 온난화도 생각해 봐요.",ph:"예) r=0.46으로 보통 정도. 하지만 2017-18 라니냐 겨울은 아주 추웠고 …"},
 {k:"5",color:"red",t:"이번 겨울 예측하기",q:"2026년 가을 ONI는 +2.7로 매우 강한 엘니뇨예요. 이번 겨울(2026-27, 12~2월) 우리 지점의 평균기온을 예측해 보세요.",h:"위 표에서 지난 겨울들의 평균기온, 특히 <b>엘니뇨 겨울</b>의 값을 참고하세요. 11월 기온도 힌트가 될 수 있어요.",ph:"이유) 엘니뇨 겨울 평균이 … 이고, 올해 11월이 … 했기 때문에",pred:true},
 {k:"6",color:"carrot",t:"지역 비교하기",q:"관측 지점을 바꿔 보세요. 산(대관령)·섬(제주)·바닷가(부산, 강릉)는 겨울 기온이 어떻게 다른가요? 왜 그럴까요?",h:"1페이지 맨 위 <b>관측 지점</b>을 바꾸고 겨울 보기로 비교해요.",ph:"예) 대관령은 서울보다 겨울 평균이 4℃쯤 낮다. 높은 곳이라서 …"},
 {k:"7",color:"white",t:"우리의 결론",q:"오늘 탐구로 알게 된 것을 한두 문장으로 정리해요. 그리고 더 알아보고 싶은 질문을 하나 남겨요.",h:"증거(숫자, 그래프에서 본 것)를 꼭 함께 쓰세요.",ph:"결론) …  더 궁금한 점) …"}
];
const ST=META.stations,ORD=META.order,SUM=META.summary;
const ld=new Date(META.last_date+"T00:00:00Z"),LY=ld.getUTCFullYear(),LM=ld.getUTCMonth()+1,LD=ld.getUTCDate();
const djf=y=>{const r=META.oni.find(r=>r[0]==="DJF"&&r[1]===y+1);return r?r[3]:null};
const lastOni=META.oni[META.oni.length-1];
const ensoTag=v=>v==null?"":v>=1.5?'<span class="e">강한 엘니뇨</span>':v>=.5?'<span class="e">엘니뇨</span>':v<=-.5?'<span class="l">라니냐</span>':"중립";
let stn="108",CARDS=[],DRAFT={};
try{const s=sessionStorage.getItem("cp1-p2");if(s){const o=JSON.parse(s);if(o.stn&&ST[o.stn])stn=o.stn;DRAFT=o.d||{}}}catch(e){}
const keep=()=>{try{sessionStorage.setItem("cp1-p2",JSON.stringify({stn,d:DRAFT}))}catch(e){}};

$("stn").innerHTML=ORD.map(k=>`<option value="${esc(k)}">${esc(ST[k].name)} (${esc(ST[k].region)})</option>`).join("");
$("stn").value=stn;
$("last").textContent=`${LY}년 ${LM}월 ${LD}일`;

function winters(s){const w=SUM[s].winter;return Object.keys(w).map(Number).filter(y=>w[y]!=null).map(y=>({y,label:`${y}-${String((y+1)%100).padStart(2,"0")}`,t:w[y],o:djf(y)}))}
function refPanel(){
 const W=winters(stn),Y=SUM[stn].year,ys=Object.keys(Y).map(Number).filter(y=>Y[y]!=null);
 const past=ys.filter(y=>y<LY),avg=past.reduce((p,y)=>p+Y[y],0)/past.length;
 const rank=[...ys].sort((a,b)=>Y[b]-Y[a]).indexOf(LY)+1;
 const el=W.filter(w=>w.o!=null&&w.o>=.5),la=W.filter(w=>w.o!=null&&w.o<=-.5),av=a=>a.length?a.reduce((p,w)=>p+w.t,0)/a.length:null;
 const wav=av(W);
 $("facts").innerHTML=[
  [`${f1(Y[LY])}℃`,`2026년 평균 (1/1~${LM}/${LD}) · ${ys.length}해 중 ${rank}위`],
  [`${sg(Y[LY]-avg)}℃`,`2015~2025년 같은 기간 평균(${f1(avg)}℃)과 비교`],
  [`${f1(av(el))}℃`,`엘니뇨 겨울 평균 (${el.length}번)`],
  [`${f1(av(la))}℃`,`라니냐 겨울 평균 (${la.length}번)`]
 ].map(f=>`<div class="fact"><b>${f[0]}</b><span>${f[1]}</span></div>`).join("");
 $("refTitle").textContent=`${ST[stn].name}의 겨울(12~2월) 평균기온과 엘니뇨`;
 $("ref").innerHTML=`<thead><tr><th>겨울</th><th>평균기온</th><th>평균과 차이</th><th>ONI</th><th>상태</th></tr></thead><tbody>`+
  W.map(w=>`<tr><td>${w.label}</td><td>${f1(w.t)}℃</td><td>${sg(w.t-wav)}</td><td>${w.o==null?"–":(w.o>0?"+":"")+w.o.toFixed(1)}</td><td>${ensoTag(w.o)}</td></tr>`).join("")+
  `<tr><td><b>2026-27</b></td><td>?</td><td>?</td><td>+${lastOni[3].toFixed(1)}*</td><td>${ensoTag(lastOni[3])}</td></tr></tbody>`;
}

function stepHTML(s){
 const c=COL[s.color];
 return`<section class="jel step" id="s${s.k}" style="--c:${c[0]};--cd:${c[1]};--cl:${c[2]}">
  <div class="num" aria-hidden="true">${s.k}</div>
  <div>
   <h2>${s.t}</h2>
   <p class="q">${s.q}</p>
   <p class="hint">어디를 볼까? ${s.h}</p>
   ${s.pred?`<div class="pred"><div><label class="lab" for="pv">예측 평균기온 (℃)</label><input type="number" id="pv" step="0.1" inputmode="decimal" placeholder="0.0"></div><div><label class="lab" for="t${s.k}">왜 그렇게 예측했나요?</label><textarea id="t${s.k}" placeholder="${esc(s.ph)}"></textarea></div></div>`
   :`<label class="lab" for="t${s.k}">나의 생각</label><textarea id="t${s.k}" placeholder="${esc(s.ph)}"></textarea>`}
   <div class="row"><button class="btn" data-k="${s.k}">우리 반 게시판에 올리기</button><span class="msg" id="m${s.k}" role="status"></span></div>
   <details id="d${s.k}"><summary>친구들 답 보기 <span id="c${s.k}">0</span></summary><div class="ans" id="a${s.k}"></div></details>
  </div></section>`;
}
$("steps").innerHTML=STEPS.map(stepHTML).join("");
STEPS.forEach(s=>{const t=$("t"+s.k);t.value=DRAFT[s.k]||"";t.addEventListener("input",()=>{DRAFT[s.k]=t.value;keep()})});
$("pv").value=DRAFT.pv||"";$("pv").addEventListener("input",()=>{DRAFT.pv=$("pv").value;keep()});

const PRED=/^5\. 예측 · (.+?) (-?\d+(?:\.\d+)?)℃/;
function title(s){if(s.pred){const v=parseFloat($("pv").value);return isNaN(v)?null:`5. 예측 · ${ST[stn].name} ${(Math.round(v*10)/10).toFixed(1)}℃`}return`${s.k}. ${s.t}`}
async function post(k){
 const s=STEPS.find(x=>x.k===k),m=$("m"+k),btn=document.querySelector(`.btn[data-k="${k}"]`);
 const text=$("t"+k).value.trim(),ti=title(s);
 if(s.pred&&!ti){m.textContent="예측 온도를 숫자로 먼저 적어 주세요.";$("pv").focus();return}
 if(text.length<5){m.textContent="조금 더 자세히 써 주세요 (5글자 이상).";$("t"+k).focus();return}
 if(!window.jelly||!jelly.post){m.textContent="젤리셔스 게시판 안에서 열어야 올릴 수 있어요.";return}
 btn.disabled=true;m.textContent="올리는 중…";
 try{await jelly.post({title:ti,text:(s.pred?"":`[${ST[stn].name}] `)+text,color:s.color});
  m.textContent="올렸어요! 아래에서 친구들 답과 함께 볼 수 있어요.";$("d"+k).open=true;DRAFT[k]="";$("t"+k).value="";keep();jelly.toast&&jelly.toast(`${s.k}번 ‘${s.t}’ 답을 올렸어요`)}
 catch(e){m.textContent=window.jelly&&!jelly.me?"이름을 먼저 정해야 올릴 수 있어요. 이름을 정한 뒤 다시 눌러 주세요.":"올리지 못했어요. 잠시 뒤에 다시 눌러 주세요."}
 setTimeout(()=>{btn.disabled=false},2000);
}
$("steps").addEventListener("click",e=>{const b=e.target.closest(".btn");if(b)post(b.dataset.k)});

function answers(){
 STEPS.forEach(s=>{
  const mine=CARDS.filter(c=>String(c.title||"").startsWith(s.k+". ")).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
  $("c"+s.k).textContent=mine.length;
  $("a"+s.k).innerHTML=mine.length?mine.map(c=>`<div class="card${c.mine?" mine":""}"><b>${esc(c.author||"익명")}${s.pred?" · "+esc(String(c.title).replace(/^5\. 예측 · /,"")):""}</b>${esc(c.text)}</div>`).join(""):`<p class="empty">아직 올라온 답이 없어요. 첫 번째로 올려 볼까요?</p>`;
 });
 drawPred();
}

function drawPred(){
 const s=$("pSvg"),W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const name=ST[stn].name,P=CARDS.map(c=>{const m=PRED.exec(String(c.title||""));return m&&m[1]===name?{v:parseFloat(m[2]),who:c.author||"익명",mine:c.mine}:null}).filter(Boolean);
 const Wn=winters(stn);
 const vals=[...Wn.map(w=>w.t),...P.map(p=>p.v)];
 let lo=Math.floor(Math.min(...vals)-1),hi=Math.ceil(Math.max(...vals)+1);if(hi-lo<6){lo-=1;hi+=1}
 const m={l:16,r:16,t:20,b:58},X=v=>m.l+(v-lo)/(hi-lo)*(W-m.l-m.r),base=H-m.b;
 const step=hi-lo>12?2:1;let g="";
 for(let t=Math.ceil(lo/step)*step;t<=hi;t+=step)g+=`<line x1="${X(t)}" x2="${X(t)}" y1="${m.t}" y2="${base}" stroke="${t===0?"#b9b3d1":"#eeeaf9"}" stroke-width="${t===0?2:1}"/><text x="${X(t)}" y="${base+18}" text-anchor="middle">${t}℃</text>`;
 // past winters: ticks under the baseline
 Wn.forEach(w=>{const c=w.o==null?"#b9b3d1":w.o>=.5?"#ff3158":w.o<=-.5?"#2f6fe4":"#b9b3d1";g+=`<rect x="${X(w.t)-3}" y="${base+26}" width="6" height="22" rx="3" fill="${c}"><title>${w.label} 겨울 ${f1(w.t)}℃</title></rect>`});
 g+=`<text x="${m.l}" y="${H-1}">지난 겨울 실제 평균</text>`;
 // prediction dots stacked
 const r=Math.max(7,Math.min(12,W/70)),bins=new Map(),dots=[];
 P.sort((a,b)=>a.v-b.v).forEach(p=>{const key=Math.round(X(p.v)/(2*r+2));const n=bins.get(key)||0;bins.set(key,n+1);dots.push({...p,cx:key*(2*r+2),cy:base-r-2-n*(2*r+2)})});
 dots.forEach(d=>{g+=`<circle cx="${d.cx}" cy="${Math.max(m.t+r,d.cy)}" r="${r}" fill="${d.mine?"#6c4dff":"#ff3158"}" stroke="#fff" stroke-width="2"/><circle cx="${d.cx-r*.3}" cy="${Math.max(m.t+r,d.cy)-r*.35}" r="${r*.25}" fill="#fff" opacity=".7"/>`});
 if(P.length){const avg=P.reduce((p,d)=>p+d.v,0)/P.length;g+=`<line x1="${X(avg)}" x2="${X(avg)}" y1="${m.t}" y2="${base}" stroke="#2a2346" stroke-dasharray="4 4"/><text class="big" x="${X(avg)}" y="${m.t-4}" text-anchor="middle" style="fill:#2a2346">우리 반 평균 ${f1(avg)}℃</text>`}
 else g+=`<text class="big" x="${W/2}" y="${base/2}" text-anchor="middle">5번에서 예측을 올리면 여기에 젤리가 쌓여요</text>`;
 g+=`<rect id="hit" x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`;
 s.innerHTML=g;s._dots=dots;s._r=r;
 const wav=Wn.reduce((p,w)=>p+w.t,0)/Wn.length;
 $("pTitle").textContent=`우리 반 예측: ${name}의 2026-27 겨울은 몇 도일까?`;
 $("pSub").textContent=P.length?`${name} 예측 ${P.length}개 · 가장 낮은 ${f1(Math.min(...P.map(p=>p.v)))}℃, 가장 높은 ${f1(Math.max(...P.map(p=>p.v)))}℃ · 지난 ${Wn.length}번 겨울 평균은 ${f1(wav)}℃예요.`:`지난 ${Wn.length}번 겨울 평균은 ${f1(wav)}℃예요. 보라색 동그라미가 내 예측이에요.`;
}
$("pSvg").addEventListener("pointermove",e=>{const s=$("pSvg"),b=s.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,t=$("tip");const d=(s._dots||[]).find(d=>(d.cx-x)**2+(Math.max(20+s._r,d.cy)-y)**2<(s._r+4)**2);
 if(!d){t.style.display="none";return}t.innerHTML=`<b>${esc(d.who)}</b>${f1(d.v)}℃ 예측`;t.style.display="block";t.style.left=Math.min(b.width-160,d.cx+14)+"px";t.style.top=Math.max(0,d.cy-50)+"px"});
$("pSvg").addEventListener("pointerleave",()=>$("tip").style.display="none");
const roP=new ResizeObserver(()=>drawPred());roP.observe($("pFig"));

$("stn").addEventListener("change",e=>{stn=e.target.value;keep();refPanel();drawPred()});
refPanel();answers();

function start(j){
 CARDS=j.cards||[];
 if(j.me&&j.me.name)$("hello").textContent=`${j.me.name}${j.me.isTeacher?" 선생님":""}, 반가워요! 질문마다 생각을 쓰고 ‘올리기’를 누르면 우리 반 게시판에 카드로 남아요.`;
 answers();
 if(j.onCards)j.onCards(c=>{CARDS=c||[];answers()});
}
let started=false;const go=j=>{if(!started){started=true;start(j)}};
if(window.jelly&&jelly.ready){jelly.ready(go);setTimeout(()=>{if(!started&&jelly.cards)go(jelly)},2000)}
else $("hello").textContent="젤리셔스 게시판 밖에서 열려 있어요. 게시판 안에서 열면 답을 올리고 친구들 답을 볼 수 있어요.";
}

