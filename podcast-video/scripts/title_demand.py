import json,subprocess,sys,urllib.parse as p
from concurrent.futures import ThreadPoolExecutor as T
# views of this month's videos whose TITLE holds all the given words
Q=[("Nscale Anthropic data center",["nscale"]),("data center canceled AI bubble",["data center"]),("Anthropic data center collapse",["anthropic","data cent"]),("neocloud collapse CoreWeave",["coreweave"]),("AI agents attack Hugging Face notes",["hugging face"]),("AI escaped hacked company",["ai","hacked"]),("OpenAI Altman whistleblower December",["openai","whistleblower"])]
def f(a):
    q,ws=a; u="https://www.youtube.com/results?search_query="+p.quote_plus(q)+"&sp=EgIIBA%253D%253D"
    try: es=json.loads(subprocess.run(["yt-dlp","--flat-playlist","--playlist-end","120","-J",u],capture_output=True,text=True,timeout=80).stdout)['entries']
    except Exception as e: return f"{q}: fail"
    v=sorted([(e.get('view_count') or 0,(e.get('channel') or '')[:22],e['title'][:85]) for e in es if all(w in e['title'].lower() for w in ws) and (e.get('duration') or 0)>240],reverse=True)
    if not v: return f"## {q} {ws}: none"
    return f"## {q} {ws}: n={len(v)} median={v[len(v)//2][0]:,} over10k={sum(x[0]>1e4 for x in v)}\n"+'\n'.join(f"   {a:,} {b} | {c}" for a,b,c in v[:4])
with T(5) as t: print('\n'.join(t.map(f,Q)))
