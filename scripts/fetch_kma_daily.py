#!/usr/bin/env python3
"""기상청 날씨누리 '과거관측 > 일별자료'(ASOS 종관기상관측)에서
지점별 일평균·최고·최저기온과 일강수량을 모아 data/kma_daily.json 으로 저장합니다.

출처: https://www.weather.go.kr/w/weather/land/past-obs/obs-by-day.do
(서비스 키가 필요 없는 공개 페이지. 기상청 공공데이터, 공공누리 제1유형)

사용법:
    python3 scripts/fetch_kma_daily.py                # 기본 지점, 2015-01 ~ 이번 달
    python3 scripts/fetch_kma_daily.py --end 2026-12 --cache /tmp/kma_cache
"""
import argparse
import concurrent.futures as cf
import datetime as dt
import json
import os
import re
import time
import urllib.request

URL = "https://www.weather.go.kr/w/weather/land/past-obs/obs-by-day.do?stn={stn}&yy={yy}&mm={mm}&obs=1"

# 지점번호: (이름, 권역)
STATIONS = {
    108: ("서울", "수도권"), 112: ("인천", "수도권"), 119: ("수원", "수도권"),
    101: ("춘천", "강원"), 114: ("원주", "강원"), 105: ("강릉", "강원"), 100: ("대관령", "강원"),
    131: ("청주", "충청"), 133: ("대전", "충청"), 177: ("홍성", "충청"),
    146: ("전주", "전라"), 156: ("광주", "전라"), 165: ("목포", "전라"), 168: ("여수", "전라"),
    143: ("대구", "경상"), 136: ("안동", "경상"), 138: ("포항", "경상"),
    152: ("울산", "경상"), 159: ("부산", "경상"), 155: ("창원", "경상"),
    184: ("제주", "제주"), 189: ("서귀포", "제주"),
}

ROW_RE = re.compile(r"<tr>(.*?)</tr>", re.S)
TD_RE = re.compile(r"<td[^>]*>(.*?)</td>", re.S)
SPAN_RE = re.compile(r"<span>([^<]*)</span>")
VAL_RE = {
    "tavg": re.compile(r"평균기온:\s*(-?[\d.]+)"),
    "tmax": re.compile(r"최고기온:\s*(-?[\d.]+)"),
    "tmin": re.compile(r"최저기온:\s*(-?[\d.]+)"),
    "rain": re.compile(r"일강수량:\s*(-?[\d.]+)"),
}
DAY_RE = re.compile(r"^(\d{1,2})일$")


def parse_month(html):
    """달력 형태 표를 {일: {tavg,tmax,tmin,rain}} 로 바꿉니다."""
    out = {}
    labels = None
    for row in ROW_RE.findall(html):
        cells = TD_RE.findall(row)
        if not cells:
            continue
        texts = [[s.strip() for s in SPAN_RE.findall(c) if s.strip()] for c in cells]
        days = [next((int(DAY_RE.match(t).group(1)) for t in tx if DAY_RE.match(t)), None) for tx in texts]
        if any(d is not None for d in days) and all(len(tx) <= 1 for tx in texts):
            labels = days
            continue
        if labels is None or len(labels) != len(cells):
            continue
        for d, tx in zip(labels, texts):
            if d is None:
                continue
            joined = " ".join(tx)
            rec = {}
            for k, rx in VAL_RE.items():
                m = rx.search(joined)
                rec[k] = float(m.group(1)) if m else None
            if any(v is not None for v in rec.values()):
                out[d] = rec
        labels = None
    return out


def fetch(stn, yy, mm, cache_dir):
    path = os.path.join(cache_dir, f"{stn}_{yy}_{mm:02d}.html") if cache_dir else None
    if path and os.path.exists(path):
        with open(path, encoding="utf-8") as f:
            return f.read()
    req = urllib.request.Request(URL.format(stn=stn, yy=yy, mm=mm), headers={"User-Agent": "Mozilla/5.0 (education climate project)"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                html = r.read().decode("utf-8", "replace")
            break
        except Exception:
            if attempt == 3:
                raise
            time.sleep(2 * (attempt + 1))
    if path:
        with open(path, "w", encoding="utf-8") as f:
            f.write(html)
    time.sleep(0.15)
    return html


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--start", default="2015-01")
    ap.add_argument("--end", default=dt.date.today().strftime("%Y-%m"))
    ap.add_argument("--cache", default=None, help="원본 HTML 캐시 폴더")
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "..", "data", "kma_daily.json"))
    ap.add_argument("--workers", type=int, default=6)
    a = ap.parse_args()
    if a.cache:
        os.makedirs(a.cache, exist_ok=True)

    sy, sm = map(int, a.start.split("-"))
    ey, em = map(int, a.end.split("-"))
    months = []
    y, m = sy, sm
    while (y, m) <= (ey, em):
        months.append((y, m))
        y, m = (y + 1, 1) if m == 12 else (y, m + 1)

    start = dt.date(sy, sm, 1)
    ny, nm = (ey + 1, 1) if em == 12 else (ey, em + 1)
    n_days = (dt.date(ny, nm, 1) - start).days

    jobs = [(s, y, m) for s in STATIONS for (y, m) in months]
    results = {}
    with cf.ThreadPoolExecutor(a.workers) as ex:
        futs = {ex.submit(fetch, s, y, m, a.cache): (s, y, m) for (s, y, m) in jobs}
        for i, fu in enumerate(cf.as_completed(futs), 1):
            s, y, m = futs[fu]
            results[(s, y, m)] = parse_month(fu.result())
            if i % 200 == 0:
                print(f"{i}/{len(jobs)}", flush=True)

    series = {}
    last_date = None
    for s in STATIONS:
        arr = {k: [None] * n_days for k in VAL_RE}
        for (y, m) in months:
            for d, rec in results[(s, y, m)].items():
                try:
                    idx = (dt.date(y, m, d) - start).days
                except ValueError:
                    continue
                for k, v in rec.items():
                    arr[k][idx] = v
                if rec.get("tavg") is not None:
                    day = dt.date(y, m, d)
                    last_date = day if last_date is None or day > last_date else last_date
        series[str(s)] = arr

    # 마지막 관측일 이후의 빈 칸은 잘라냅니다.
    keep = (last_date - start).days + 1
    for s in series:
        for k in series[s]:
            series[s][k] = series[s][k][:keep]

    out = {
        "source": "기상청 날씨누리 과거관측 일별자료 (종관기상관측 ASOS)",
        "source_url": "https://www.weather.go.kr/w/weather/land/past-obs/obs-by-day.do",
        "license": "공공누리 제1유형 (출처표시)",
        "retrieved": dt.date.today().isoformat(),
        "start": start.isoformat(),
        "last_date": last_date.isoformat(),
        "stations": {str(k): {"name": v[0], "region": v[1]} for k, v in STATIONS.items()},
        "series": series,
    }
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print("saved", a.out, "last_date", last_date)


if __name__ == "__main__":
    main()
