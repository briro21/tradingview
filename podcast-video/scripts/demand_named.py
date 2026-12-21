"""topic_demand, but only videos whose title contains the guest's surname (this month, > 4 min)."""
import json, subprocess, sys, time, urllib.parse
for a in sys.argv[1:]:
    q, _, must = a.partition("::")
    must = (must or q.split()[1] if len(q.split()) > 1 else q).lower()
    url = "https://www.youtube.com/results?search_query=" + urllib.parse.quote_plus(q) + "&sp=EgIIBA%253D%253D"
    out = subprocess.run(["yt-dlp", "--flat-playlist", "-J", url], capture_output=True, text=True).stdout
    try: es = json.loads(out).get("entries", [])
    except Exception: print(q, "fetch failed"); continue
    m = [e for e in es if e and must in (e.get("title") or "").lower() and (e.get("duration") or 0) > 240]
    v = sorted((e.get("view_count") or 0 for e in m), reverse=True)
    print(f"{q:<22} n={len(m):>3}  median={v[len(v)//2] if v else 0:>8,}  top={v[:3]}")
    time.sleep(3)
