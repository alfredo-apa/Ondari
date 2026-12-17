/* Ondari: what a teammate can do from the guest page or from "Shared with me" in their own Ondari.
   One copy for both pages. The page gives: call(method, path, body) to the host's guest API, table() for the
   current round table, refresh() to reload, and the global helpers esc(), md() and tr(). */
(function(){
  const T = window.Teammate = {};
  let cfg = null, last = null;
  const t = s => (window.tr ? tr(s) : s);
  const e = s => esc(s == null ? "" : String(s));

  T.setup = function(c){ cfg = c; };

  // ---------- a small dialog of its own (the guest page has none)
  function dlg(html, wide){
    close();
    const o = document.createElement("div");
    o.id = "tmDlg"; o.className = "tm-overlay";
    o.innerHTML = `<div class="tm-box ${wide?"wide":""}">${html}</div>`;
    o.addEventListener("click", ev => { if(ev.target === o) close(); });
    document.body.appendChild(o);
    return o.firstChild;
  }
  function close(){ const o = document.getElementById("tmDlg"); if(o) o.remove(); }
  T.close = close;
  async function call(m, p, b){ return cfg.call(m, p, b); }
  function oops(err){ alert(err && err.message ? err.message : String(err)); }

  // ---------- the panel under the conversation
  T.panelHTML = function(d){
    last = d;
    if(!d || !d.teammate || d.offline) return "";
    const tm = d.teammate, run = d.run || {}, tasks = (d.tasks||[]);
    const open = tasks.filter(x=>!x.done), done = tasks.filter(x=>x.done).slice(-3);
    let h = `<div class="tm-panel">`;
    if(tm.ai_off){
      h += `<div class="hint">${t("AIs are off in this round table.")}</div>`;
    } else if(run.running){
      h += `<div class="tm-row"><span class="tm-spin"></span><span class="grow">${e(t(run.step||"The table is working…"))}${run.by?` <span class="hint">(${t("started by")} ${e(run.by)})</span>`:""}</span>
        <button onclick="Teammate.stop()">■ ${t("Stop")}</button></div>`;
    } else {
      h += `<div class="tm-row"><button class="primary" onclick="Teammate.ask()" ${tm.rounds_left<=0?"disabled":""}>🤝 ${t("Ask the table")}</button>
        <select id="tmMode" title="${t("How the AIs answer")}">
          <option value="round">${t("Round table")}</option><option value="quick">${t("Quick answer")}</option>
          <option value="debate">${t("Debate")}</option><option value="team">${t("Team up")}</option><option value="independent">${t("Independent")}</option></select>
        ${tm.can_edit && d.has_code ? `<label class="tm-chk"><input type="checkbox" id="tmEdit"> ${t("Let them edit files")}</label>` : ""}
        <span class="hint grow">${tm.rounds_left} ${t("rounds left today")}</span></div>
        <div class="hint">${t("Write your message first, then ask the table: the AIs read the whole conversation.")}</div>`;
    }
    h += `<div class="tm-row" style="margin-top:6px">
      ${d.has_code ? `<button onclick="Teammate.code()">📂 ${t("Code")}</button><button onclick="Teammate.commitAsk()">✅ ${t("Ask to commit")}</button>` : ""}
      ${(d.tables||[]).length > 1 ? `<button onclick="Teammate.note()">📨 ${t("Note to another table")}</button>` : ""}</div>`;
    if(open.length || done.length){
      h += `<div class="tm-tasks"><b>${t("Your tasks")}</b> <span class="hint">${open.length} ${t("open")}</span>
        ${open.map(x=>`<label class="tm-task"><input type="checkbox" onchange="Teammate.task('${e(x.id)}', this.checked)"> <span>${e(x.task)}${x.by?` <span class="hint">· ${e(x.by)}</span>`:""}</span></label>`).join("")}
        ${done.map(x=>`<label class="tm-task" style="opacity:.6"><input type="checkbox" checked onchange="Teammate.task('${e(x.id)}', this.checked)"> <s>${e(x.task)}</s></label>`).join("")}</div>`;
    }
    const reqs = (d.commit_requests||[]).filter(c=>c.status==="open");
    if(reqs.length) h += `<div class="hint" style="margin-top:4px">✅ ${t("Waiting for the host to commit")}: ${reqs.map(c=>e(c.message.split("\n")[0])).join(" · ")}</div>`;
    return h + `</div>`;
  };

  T.ask = async function(){
    const mode = (document.getElementById("tmMode")||{}).value || "round";
    const edit = !!(document.getElementById("tmEdit")||{}).checked;
    try{ await call("POST","round",{table:cfg.table(), mode, allow_edits:edit}); cfg.refresh(true); }catch(err){ oops(err); }
  };
  T.stop = async function(){ try{ await call("POST","stop",{table:cfg.table()}); cfg.refresh(true); }catch(err){ oops(err); } };
  T.task = async function(id, done){ try{ await call("POST","task",{id, done}); cfg.refresh(true); }catch(err){ oops(err); } };

  T.note = function(){
    const others = (last.tables||[]).filter(x=>x.id !== cfg.table());
    const b = dlg(`<h3>📨 ${t("Note to another table")}</h3>
      <p class="hint">${t("It appears in that table, and its AIs read it in their next round.")}</p>
      <select id="tmTo">${others.map(x=>`<option value="${e(x.id)}">${e(x.title)}</option>`).join("")}</select>
      <textarea id="tmNote" rows="4" placeholder="${t("What should that table know?")}"></textarea>
      <label class="tm-chk"><input type="checkbox" id="tmWake"> ${t("Ask that table to answer now (read-only)")}</label>
      <div class="tm-row" style="margin-top:8px"><span class="grow"></span><button onclick="Teammate.close()">${t("Cancel")}</button><button class="primary" id="tmSendNote">${t("Send note")}</button></div>`);
    b.querySelector("#tmSendNote").onclick = async () => {
      const text = b.querySelector("#tmNote").value.trim(); if(!text) return;
      try{ await call("POST","note",{table:cfg.table(), to:b.querySelector("#tmTo").value, text, wake:b.querySelector("#tmWake").checked}); close(); cfg.refresh(true); }catch(err){ oops(err); }
    };
  };

  T.commitAsk = async function(){
    let ch = []; try{ ch = (await call("GET","code/changes")).changes || []; }catch(err){}
    const b = dlg(`<h3>✅ ${t("Ask to commit")}</h3>
      <p class="hint">${t("The host reviews the changes and commits them, with your name recorded.")}</p>
      <div class="hint">${ch.length ? ch.length+" "+t("changed files")+": "+ch.slice(0,12).map(c=>e(c.path)).join(", ") : t("No changes right now.")}</div>
      <textarea id="tmMsg" rows="3" placeholder="${t("Commit message, e.g. Add catalog search to the API")}"></textarea>
      <textarea id="tmWhy" rows="2" placeholder="${t("Anything the host should check (optional)")}"></textarea>
      <div class="tm-row" style="margin-top:8px"><span class="grow"></span><button onclick="Teammate.close()">${t("Cancel")}</button><button class="primary" id="tmAskC">${t("Send request")}</button></div>`);
    b.querySelector("#tmAskC").onclick = async () => {
      const message = b.querySelector("#tmMsg").value.trim(); if(!message) return;
      try{ await call("POST","commit-request",{message, note:b.querySelector("#tmWhy").value.trim()}); close(); cfg.refresh(true); }catch(err){ oops(err); }
    };
  };

  // ---------- read-only code view
  let code = {folder:0, tab:"files"};
  T.code = async function(){
    let f; try{ f = (await call("GET","code/folders")).folders; }catch(err){ return oops(err); }
    if(!f.length) return oops(new Error(t("This project has no code folder.")));
    code.folders = f; code.folder = Math.min(code.folder, f.length-1);
    const b = dlg(`<div class="tm-row"><h3 class="grow" style="margin:0">📂 ${t("Code")} <span class="hint">(${t("read-only")})</span></h3>
        ${f.length>1?`<select id="tmFolder">${f.map(x=>`<option value="${x.index}" ${x.index===code.folder?"selected":""}>${e(x.name)}</option>`).join("")}</select>`:`<span class="hint">${e(f[0].name)}</span>`}
        <button onclick="Teammate.close()">✕</button></div>
      <div class="tm-tabs"><button data-t="files">${t("Files")}</button><button data-t="changes">${t("Changes")}</button><button data-t="log">${t("History")}</button></div>
      <div class="tm-code"><div id="tmList" class="tm-list"></div><pre id="tmView" class="tm-view"></pre></div>`, true);
    if(b.querySelector("#tmFolder")) b.querySelector("#tmFolder").onchange = ev => { code.folder = +ev.target.value; tab(code.tab); };
    b.querySelectorAll(".tm-tabs button").forEach(x => x.onclick = () => tab(x.dataset.t));
    tab(code.tab);
  };
  const q = () => `folder=${code.folder}`;
  async function tab(name){
    code.tab = name;
    document.querySelectorAll(".tm-tabs button").forEach(x => x.classList.toggle("on", x.dataset.t === name));
    const L = document.getElementById("tmList"), V = document.getElementById("tmView");
    if(!L) return; L.innerHTML = `<div class="hint">${t("Loading…")}</div>`; V.textContent = "";
    try{
      if(name === "files"){
        const r = await call("GET","code/tree?"+q());
        L.innerHTML = `<input id="tmFilter" placeholder="${t("Filter files…")}">` + `<div id="tmFiles"></div>` + (r.truncated?`<div class="hint">${t("Only the first 4000 files are listed.")}</div>`:"");
        const draw = () => { const f = (document.getElementById("tmFilter").value||"").toLowerCase();
          document.getElementById("tmFiles").innerHTML = r.files.filter(x=>!f || x.path.toLowerCase().includes(f)).slice(0,600)
            .map(x=>`<div class="tm-item" data-p="${e(x.path)}">${e(x.path)}</div>`).join(""); };
        draw(); document.getElementById("tmFilter").oninput = draw;
        L.onclick = async ev => { const p = ev.target.closest(".tm-item"); if(!p) return; mark(p);
          const r2 = await call("GET","code/file?"+q()+"&path="+encodeURIComponent(p.dataset.p));
          V.textContent = r2.binary ? t("(binary file)") : r2.content + (r2.truncated?"\n\n"+t("(cut here: the file is longer)"):""); };
      } else if(name === "changes"){
        const r = await call("GET","code/changes?"+q());
        L.innerHTML = r.changes.length ? r.changes.map(c=>`<div class="tm-item" data-p="${e(c.path)}"><b>${e(c.code)}</b> ${e(c.path)}</div>`).join("") : `<div class="hint">${t("No uncommitted changes.")}</div>`;
        L.onclick = async ev => { const p = ev.target.closest(".tm-item"); if(!p) return; mark(p);
          V.innerHTML = diffHTML((await call("GET","code/diff?"+q()+"&path="+encodeURIComponent(p.dataset.p))).diff); };
      } else {
        const r = await call("GET","code/log?"+q());
        L.innerHTML = r.log.length ? r.log.map(c=>`<div class="tm-item" data-s="${e(c.sha)}"><b>${e(c.subject)}</b><br><span class="hint">${e(c.author)} · ${e((c.date||"").slice(0,16))} · ${e(c.sha.slice(0,7))}</span></div>`).join("") : `<div class="hint">${t("No commits yet.")}</div>`;
        L.onclick = async ev => { const p = ev.target.closest(".tm-item"); if(!p) return; mark(p);
          V.innerHTML = diffHTML((await call("GET","code/commit?"+q()+"&sha="+p.dataset.s)).show); };
      }
    }catch(err){ L.innerHTML = `<div class="hint">${e(err.message||err)}</div>`; }
  }
  function mark(el){ el.parentElement.querySelectorAll(".tm-item.on").forEach(x=>x.classList.remove("on")); el.classList.add("on"); }
  function diffHTML(d){
    return String(d||"").split("\n").map(l => `<span class="${l.startsWith("+")&&!l.startsWith("+++")?"tm-add":l.startsWith("-")&&!l.startsWith("---")?"tm-del":l.startsWith("@@")?"tm-hunk":""}">${e(l)}</span>`).join("\n");
  }

  // ---------- styles (both pages)
  const css = document.createElement("style");
  css.textContent = `.tm-panel{border-top:1px dashed var(--line,#3a3d55);margin-top:8px;padding-top:8px}
.tm-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.tm-row .grow{flex:1}
.tm-row select,.tm-box select{width:auto;font:inherit;padding:5px 8px;border-radius:8px;border:1px solid var(--line,#3a3d55);background:var(--panel,#1c1e2b);color:inherit}
.tm-chk{display:inline-flex;gap:6px;align-items:center;font-size:13px}.tm-chk input{width:auto}
.tm-spin{width:12px;height:12px;border-radius:50%;border:2px solid var(--accent,#6d5ef5);border-right-color:transparent;animation:tmspin .8s linear infinite}
@keyframes tmspin{to{transform:rotate(360deg)}}
.tm-tasks{margin-top:8px}.tm-task{display:flex;gap:8px;align-items:flex-start;margin:4px 0;font-size:14px}.tm-task input{width:auto;margin-top:3px}
.tm-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9998;display:flex;align-items:center;justify-content:center;padding:12px}
.tm-box{background:var(--panel,#fff);color:var(--ink,var(--text,#111));border:1px solid var(--line,#ccc);border-radius:14px;padding:16px;width:min(520px,96vw);max-height:92vh;overflow:auto;box-shadow:0 10px 40px rgba(0,0,0,.35)}
.tm-box.wide{width:min(1100px,98vw);height:min(760px,92vh);display:flex;flex-direction:column}
.tm-box textarea,.tm-box input{width:100%;box-sizing:border-box;font:inherit;margin-top:8px;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--bg,transparent);color:inherit}
.tm-box h3{margin:0 0 6px}
.tm-tabs{display:flex;gap:6px;margin:10px 0}.tm-tabs button.on{background:var(--accent,#6d5ef5);color:#fff}
.tm-code{display:flex;gap:10px;flex:1;min-height:0}.tm-list{width:34%;overflow:auto;border:1px solid var(--line,#ccc);border-radius:8px;padding:6px}
.tm-list input{margin:0 0 6px}.tm-item{padding:4px 6px;border-radius:6px;cursor:pointer;font:12px ui-monospace,monospace;word-break:break-all}
.tm-item:hover,.tm-item.on{background:rgba(109,94,245,.16)}.tm-view{flex:1;overflow:auto;margin:0;border:1px solid var(--line,#ccc);border-radius:8px;padding:10px;font:12px/1.45 ui-monospace,monospace;white-space:pre}
.tm-add{color:#2e9d57}.tm-del{color:#d0473f}.tm-hunk{color:#6d5ef5}
@media (max-width:700px){.tm-code{flex-direction:column}.tm-list{width:auto;max-height:30vh}}`;
  document.head.appendChild(css);
})();
