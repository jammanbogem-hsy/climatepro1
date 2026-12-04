#!/usr/bin/env python3
"""NOAA CPC 해양 니뇨 지수(ONI)를 받아 data/oni.json 으로 저장합니다.

출처: https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt
ONI = 니뇨3.4 해역(5°N–5°S, 170°W–120°W) 해수면온도 편차의 3개월 이동평균(℃).
+0.5 이상이 5개 계절 이상 이어지면 엘니뇨, -0.5 이하면 라니냐.
"""
import json
import os
import sys
import urllib.request

URL = "https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt"
SEAS = ["DJF", "JFM", "FMA", "MAM", "AMJ", "MJJ", "JJA", "JAS", "ASO", "SON", "OND", "NDJ"]


def main(start_year=2014):
    src = sys.argv[1] if len(sys.argv) > 1 else None
    if src:
        text = open(src, encoding="utf-8").read()
    else:
        with urllib.request.urlopen(URL, timeout=40) as r:
            text = r.read().decode("utf-8")
    rows = []
    for line in text.splitlines()[1:]:
        p = line.split()
        if len(p) != 4 or p[0] not in SEAS:
            continue
        yr = int(p[1])
        if yr < start_year:
            continue
        # 가운데 달: DJF→1월 … NDJ→12월
        rows.append({"season": p[0], "year": yr, "mid_month": SEAS.index(p[0]) + 1, "anom": float(p[3])})
    out = {"source": "NOAA CPC Oceanic Niño Index (ERSSTv5)", "source_url": URL, "rows": rows}
    path = os.path.join(os.path.dirname(__file__), "..", "data", "oni.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print("saved", path, len(rows), "rows; last", rows[-1])


if __name__ == "__main__":
    main()
