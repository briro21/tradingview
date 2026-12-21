"""Long videos (>20 min) uploaded this week for each query, sorted by views.  python3 scripts/week_long.py "AI bubble" "Nvidia"."""
import json, subprocess, sys, time, urllib.parse
seen={}
for q in sys.argv[1:]:
    url="https://www.youtube.com/results?search_query="+urllib.parse.quote_plus(q)+"&sp=EgQIAxgC"  # this week, long >20min
    out=subprocess.run(["yt-dlp","--flat-playlist","-J",url],capture_output=True,text=True)
    try: es=json.loads(out.stdout).get("entries",[])
    except Exception: print(q,"FAIL",out.stderr[-200:]); continue
    for e in es:
        if e and e.get("id") not in seen: seen[e["id"]]=(e.get("view_count") or 0,int((e.get("duration") or 0)//60),(e.get("channel") or "")[:22],(e.get("title") or "")[:90],q)
    time.sleep(2)
for v in sorted(seen.values(),reverse=True)[:45]: print(f"{v[0]:>10,} {v[1]:>4}m  {v[2]:<22} {v[3]}")
