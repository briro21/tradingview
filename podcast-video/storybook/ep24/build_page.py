"""Copy page for the YouTube upload, built from UPLOAD.txt."""
import json, re
from pathlib import Path
u = Path(__file__).with_name('UPLOAD.txt').read_text()
sec = {k: v.strip() for k, v in re.findall(r'=== ([^=(]+?)(?: \([^)]*\))? ===\n(.*?)(?=\n===|\Z)', u, re.S)}
t = [l for l in sec['TITLE'].splitlines() if l and not l.startswith('(')]
D = [{'k': 'Judul', 'v': t[0], 'm': 100}] + [{'k': f'Judul cadangan {i}', 'v': x, 'm': 100} for i, x in enumerate(t[1:], 1)] + [
    {'k': 'Deskripsi', 'v': re.sub(r'^-{20,}\n|\n-{20,}$', '', sec['DESCRIPTION']).strip(), 'm': 5000}, {'k': 'Tags', 'v': sec['TAGS'], 'm': 500},
    {'k': 'Pinned comment', 'v': sec['PINNED COMMENT']}, {'k': 'Thumbnail', 'v': sec['THUMBNAIL']}, {'k': 'Kategori', 'v': sec['CATEGORY']}, {'k': 'End screen', 'v': sec['END SCREEN']}]
for d in D: assert len(d['v']) <= d.get('m', 9e9), d['k']; print(d['k'], len(d['v']))
P = r'''<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Upload copy Ep24</title>
<meta name="claude:search" content="A copy sheet for one YouTube upload: title, backup titles, description, tags and pinned comment, each in a box with a copy button, a character count and a done tick. Like a clipboard checklist for publishing a video.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Inter:wght@400;600&display=swap">
<style>:root{color-scheme:light dark;--bg:light-dark(#fff,#0a0a0a);--ink:light-dark(#0b0b0b,#f2f2f2);--f:light-dark(#b8f5d0,#123524);--z:light-dark(#f3f3f3,#191919)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
header{background:var(--f);padding:36px max(5vw,16px)}h1{font:700 clamp(32px,6vw,48px)/1.05 'Space Grotesk',sans-serif;margin:0 0 8px}header p{margin:0 0 16px;max-width:65ch}
main{max-width:940px;margin:auto;padding:28px 16px 60px;display:grid;gap:30px}h2{font:700 21px 'Space Grotesk',sans-serif;margin:0;flex:1}
.h{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:10px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;background:var(--z);padding:14px 16px;border-radius:8px;margin:0;user-select:all}
button{font:600 15px Inter,sans-serif;min-height:44px;padding:0 18px;border:0;border-radius:8px;background:var(--ink);color:var(--bg);cursor:pointer}button:focus-visible{outline:3px solid #0a8f4c;outline-offset:2px}
label{display:flex;gap:8px;align-items:center;min-height:44px}input{width:22px;height:22px;accent-color:#0a8f4c}.done pre{opacity:.4}small{font-size:14px}</style></head><body>
<header><h1>Upload copy Ep24</h1><p>Tekan Copy, lalu tempel ke YouTube Studio. Centang yang sudah selesai.</p><button id="all">Copy semua</button></header><main id="list"></main>
<script>{const D=__D__;const L=document.getElementById('list');let S={};try{S=JSON.parse(localStorage.getItem('ep24')||'{}')}catch(e){}
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
L.innerHTML=D.map((d,i)=>`<section class="${S[d.k]?'done':''}"><div class="h"><h2>${esc(d.k)}</h2><small>${d.v.length}${d.m?' / '+d.m:''} karakter</small><label><input type="checkbox" data-c="${i}" ${S[d.k]?'checked':''}>Selesai</label><button data-i="${i}">Copy</button></div><pre id="p${i}">${esc(d.v)}</pre></section>`).join('');
const copy=async(b,v,p)=>{const o=b.dataset.o||(b.dataset.o=b.textContent);let ok=true;try{await navigator.clipboard.writeText(v)}catch(e){ok=false;if(p){const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r)}}b.textContent=ok?'Tersalin':'Blok teksnya, lalu salin';setTimeout(()=>b.textContent=o,1600)};
L.addEventListener('click',e=>{const b=e.target.closest('button');if(b)copy(b,D[b.dataset.i].v,document.getElementById('p'+b.dataset.i))});
L.addEventListener('change',e=>{const d=D[e.target.dataset.c];S[d.k]=e.target.checked;e.target.closest('section').classList.toggle('done',e.target.checked);try{localStorage.setItem('ep24',JSON.stringify(S))}catch(x){}});
document.getElementById('all').addEventListener('click',e=>copy(e.target,D.map(d=>d.k.toUpperCase()+'\n'+d.v).join('\n\n'),L))}</script></body></html>'''
Path(__file__).with_name('upload_page.html').write_text(P.replace('__D__', json.dumps(D, ensure_ascii=False).replace('<', '\\u003c')))
