#!/usr/bin/env python3
"""젤리셔스 맞춤 화면(HTML 한 장, 400KB 이하)과 자료 파일을 만듭니다.

맞춤 화면은 fetch 가 막혀 있지만 cdn.jsdelivr.net 의 <script src> 는 됩니다.
그래서 자료를 kma-data.js 로 만들어 이 공개 저장소에서 jsDelivr 로 불러옵니다.
일별 기온을 0.1℃ 정수로 바꾸고(평균기온은 전날과의 차이, 최고·최저는 평균기온과의 차이),
gzip + base64 로 줄입니다. 화면에서는 DecompressionStream 으로 풉니다.

    python3 jelly/build.py --sha <커밋>  →  jelly/kma-data.js, jelly/page1.html, jelly/page2.html
"""
import base64, datetime as dt, gzip, json, os, struct

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
STNS = ["108", "112", "119", "101", "105", "100", "131", "133", "146", "156", "143", "159", "184"]
MISS = -32768


def encode(d):
    raw = bytearray()
    for s in STNS:
        a = d["series"][s]
        prev = 0
        for x in a["tavg"]:
            if x is None:
                raw += struct.pack("<h", MISS); continue
            q = round(x * 10); raw += struct.pack("<h", q - prev); prev = q
        for v in ("tmin", "tmax"):
            for i, x in enumerate(a[v]):
                if x is None:
                    raw += struct.pack("<h", MISS); continue
                q = round(x * 10)
                t = a["tavg"][i]
                raw += struct.pack("<h", q - round(t * 10) if t is not None else q)
    return base64.b64encode(gzip.compress(bytes(raw), 9, mtime=0)).decode()


def summary(d):
    """2페이지 참고표: 지점별 같은 기간(1/1~마지막 관측일) 평균, 겨울(12~2월) 평균."""
    start = dt.date.fromisoformat(d["start"]); last = dt.date.fromisoformat(d["last_date"])
    out = {}
    for s in STNS:
        t = d["series"][s]["tavg"]
        get = lambda day: t[(day - start).days] if 0 <= (day - start).days < len(t) else None
        yrs = {}
        for y in range(2015, last.year + 1):
            xs = [get(dt.date(y, 1, 1) + dt.timedelta(k)) for k in range((dt.date(y, last.month, last.day) - dt.date(y, 1, 1)).days + 1)]
            xs = [x for x in xs if x is not None]
            yrs[y] = round(sum(xs) / len(xs), 2) if len(xs) > 300 else None
        wins = {}
        for y in range(2014, last.year):
            xs = []
            day = dt.date(y, 12, 1)
            while day < dt.date(y + 1, 3, 1):
                if not (day.month == 2 and day.day == 29):
                    xs.append(get(day))
                day += dt.timedelta(1)
            xs = [x for x in xs if x is not None]
            wins[y] = round(sum(xs) / len(xs), 2) if len(xs) >= 81 else None
        out[s] = {"year": yrs, "winter": wins}
    return out

LOADER = r"""
const DATA_URLS=["__DATA_URL__","kma-data.js"];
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
"""


def page1_script():
    """index.html 의 스크립트를 가져와 젤리셔스 맞춤 화면용으로 바꿉니다."""
    src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    js = src.split("<script>\n", 1)[1].rsplit("</script>", 1)[0]
    def sub(a, b):
        nonlocal js
        assert a in js, a[:60]
        js = js.replace(a, b)
    sub('const isDark=()=>{', 'const isDark=()=>false;const _unusedDark=()=>{')
    sub('const red=()=>isDark()?"#ff6a5c":"#d4231b";', 'const red=()=>"#ff3158";')
    # 탐구 기록장은 2페이지로 옮겼으니 뺍니다.
    a = js.index("/* notes */"); b = js.index("/* ---------- load ---------- */")
    js = js[:a] + js[b:]
    sub('$("copy").addEventListener', '//')  if '$("copy")' in js else None
    a = js.index("(async()=>{"); b = js.index("const [d,o]=await Promise.all(")
    b2 = js.index(";", js.index('getJSON("data/oni.json")')) + 1
    js = js[:b] + "const {data:d,oni:o}=await unpack();" + js[b2:]
    js = js.replace('{\nconst $=id=>', '{\n' + LOADER + '\nconst $=id=>', 1)
    sub('$("foot").textContent=`', '$("foot").textContent=`이 화면에는 관측 지점 13곳의 자료를 담았어요 · ')
    sub("(async()=>{", "const boot=async()=>{")
    js = js.rstrip()
    assert js.endswith("})();\n}") or js.endswith("})();\n}".strip()), js[-40:]
    js = js[: js.rindex("})();")] + "};\nif(window.jelly&&jelly.ready){let go=false;jelly.ready(()=>{if(!go){go=true;boot()}});setTimeout(()=>{if(!go){go=true;boot()}},1500)}else boot();\n}"
    return js


BOOT = """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<style>body{{margin:0;background:#f3f0ff;color:#2a2346;font:18px/1.6 "Nanum Gothic","Malgun Gothic",sans-serif}}#boot{{padding:40px 20px;text-align:center}}</style>
</head>
<body>
<div id="boot">화면을 여는 중이에요…</div>
<script>
(function(){{var s=document.createElement("script");s.src="{url}";
s.onerror=function(){{document.getElementById("boot").textContent="화면 파일(cdn.jsdelivr.net)을 열지 못했어요. 인터넷 연결을 확인하고 새로 고쳐 주세요."}};
document.body.appendChild(s)}})();
</script>
</body>
</html>
"""


def bundle(html, name):
    """완성된 HTML 한 장을 '스타일+화면+스크립트'를 붙이는 JS 하나로 바꿉니다."""
    head = html.split("<style>", 1)[0]
    css = html.split("<style>", 1)[1].split("</style>", 1)[0]
    body = html.split("<body>", 1)[1].rsplit("<script>", 1)[0]
    js = html.rsplit("<script>", 1)[1].rsplit("</script>", 1)[0]
    links = [l for l in head.split("\n") if 'rel="stylesheet"' in l]
    hrefs = [l.split('href="', 1)[1].split('"', 1)[0] for l in links]
    out = "(function(){\n"
    out += "var d=document;" + "".join(f'var l=d.createElement("link");l.rel="stylesheet";l.href={json.dumps(h)};d.head.appendChild(l);' for h in hrefs)
    out += f"var st=d.createElement(\"style\");st.textContent={json.dumps(css, ensure_ascii=False)};d.head.appendChild(st);\n"
    out += f"d.body.innerHTML={json.dumps(body, ensure_ascii=False)};\n"
    out += "})();\n" + js + "\n"
    with open(os.path.join(HERE, name), "w", encoding="utf-8") as f:
        f.write(out)


def main():
    """자료 파일(kma-data.js)은 jsDelivr 로 공개 저장소에서 불러옵니다. --sha 로 커밋을 고정하세요."""
    global DATA_URL
    import sys
    sha = sys.argv[sys.argv.index("--sha") + 1] if "--sha" in sys.argv else "main"
    DATA_URL = f"https://cdn.jsdelivr.net/gh/jammanbogem-hsy/climatepro1@{sha}/jelly/kma-data.js"
    d = json.load(open(os.path.join(ROOT, "data", "kma_daily.json"), encoding="utf-8"))
    oni = json.load(open(os.path.join(ROOT, "data", "oni.json"), encoding="utf-8"))
    meta = {"start": d["start"], "last_date": d["last_date"], "retrieved": d["retrieved"], "n": len(d["series"]["108"]["tavg"]),
            "stations": {s: d["stations"][s] for s in STNS}, "order": STNS,
            "oni": [[r["season"], r["year"], r["mid_month"], r["anom"]] for r in oni["rows"]]}
    blob = encode(d)
    with open(os.path.join(HERE, "kma-data.js"), "w", encoding="utf-8") as f:
        f.write("window.KMA_DATA=" + json.dumps({"meta": meta, "blob": blob}, ensure_ascii=False, separators=(",", ":")) + ";\n")
    p1 = open(os.path.join(HERE, "page1.shell.html"), encoding="utf-8").read()
    p1 = p1.replace("/*__SCRIPT__*/", page1_script())
    p1 = p1.replace("__DATA_URL__", DATA_URL)
    open(os.path.join(HERE, "page1.html"), "w", encoding="utf-8").write(p1)
    meta2 = {k: meta[k] for k in ("start", "last_date", "stations", "order", "oni")}
    meta2["summary"] = summary(d)
    p2 = open(os.path.join(HERE, "page2.template.html"), encoding="utf-8").read()
    p2 = p2.replace("/*__META__*/null", json.dumps(meta2, ensure_ascii=False, separators=(",", ":")))
    open(os.path.join(HERE, "page2.html"), "w", encoding="utf-8").write(p2)
    bundle(p1, "page1.app.js")
    bundle(p2, "page2.app.js")
    if "--app-sha" in sys.argv:
        app = sys.argv[sys.argv.index("--app-sha") + 1]
        for n, t in (("1", "우리 동네 기온 10년"), ("2", "기온 탐구 활동지")):
            url = f"https://cdn.jsdelivr.net/gh/jammanbogem-hsy/climatepro1@{app}/jelly/page{n}.app.js"
            with open(os.path.join(HERE, f"board-page{n}.html"), "w", encoding="utf-8") as f:
                f.write(BOOT.format(title=t, url=url))
    for f in ("kma-data.js", "page1.html", "page2.html", "page1.app.js", "page2.app.js"):
        print(f, os.path.getsize(os.path.join(HERE, f)) // 1024, "KB")


if __name__ == "__main__":
    main()
