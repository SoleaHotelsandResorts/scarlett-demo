/* Scarlett demo: everything runs in the browser with the sample data in data.js. */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const byId = Object.fromEntries(AGENTS.map(a => [a.id, a]));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  const state = {
    view: "chat",
    viewas: "director",
    agent: "scarlett",
    logs: {},            // agent id -> array of message html strings
    approvals: SEED_APPROVALS.map(a => ({...a})),
    decided: [],
    nextId: 103,
    busy: false
  };

  /* ---------- helpers ---------- */
  function avatar(a, sm) {
    const cls = "av" + (sm ? " sm" : "");
    if (a.img) return `<span class="${cls} pic"><img src="${a.img}" alt="" loading="lazy"></span>`;
    const ini = a.name.length <= 5 && a.name === a.name.toUpperCase() ? a.name.slice(0, 2) : a.name[0];
    return `<span class="${cls}" style="background:${a.color}" aria-hidden="true">${ini}</span>`;
  }
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), 3200);
  }
  function feedbackHref(a) {
    const subject = a ? `Scarlett demo feedback: ${a.name} (${a.dept})` : "Scarlett demo feedback";
    const body = [
      "Tester name: ",
      "Department: ",
      a ? `Agent: ${a.name}, ${a.dept}` : "Agent (if any): ",
      "",
      "What I asked or tapped: ",
      "",
      "What worked: ",
      "",
      "What was wrong or confusing: ",
      "",
      "What I'd like it to do: ",
      ""
    ].join("\n");
    return `mailto:${FEEDBACK_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  function feedbackBtn(a, extra) {
    return `<a class="btn secondary fb ${extra || ""}" href="${feedbackHref(a)}" title="Email your feedback about ${esc(a.name)} to ${FEEDBACK_TO}">✉️ Feedback</a>`;
  }
  const isDirector = () => state.viewas === "director";
  const myAgent = () => isDirector() ? null : STAFF_AGENT[state.viewas];
  const scriptsFor = id => SCRIPTS[id] || [];
  const findScript = key => {
    for (const id in SCRIPTS) { const s = SCRIPTS[id].find(x => x.key === key); if (s) return {agent:id, s}; }
    return null;
  };

  /* ---------- navigation ---------- */
  function setView(v) {
    state.view = v;
    document.querySelectorAll(".view").forEach(el => (el.hidden = el.id !== "view-" + v));
    document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
    if (v === "approvals") renderApprovals();
    if (v === "dashboard") renderDashboard();
    if (v === "report") renderReport();
    if (v === "agents") renderRoster();
    if (v === "chat") scrollLog();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("#tabs button").forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));

  $("#viewas").addEventListener("change", e => {
    state.viewas = e.target.value;
    state.agent = isDirector() ? "scarlett" : myAgent();
    renderPicker(); selectAgent(state.agent);
    const label = e.target.options[e.target.selectedIndex].text;
    toast(isDirector() ? "Director view: you talk to Scarlett, who asks the agents." : `${label}: you only see your own department's agent.`);
    if (state.view !== "chat") setView(state.view);
  });

  /* ---------- chat ---------- */
  function renderPicker() {
    const p = $("#picker");
    const btn = a => `<button class="agent-btn" data-id="${a.id}" aria-pressed="${a.id === state.agent}">${avatar(a)}<span class="meta"><span class="nm">${esc(a.name)}<span class="dot ${SCRIPTS[a.id] ? "live" : ""}"></span></span><span class="dp">${esc(a.dept)}</span></span></button>`;
    if (!isDirector()) {
      p.innerHTML = `<h3>Your agent</h3>` + btn(byId[myAgent()]) +
        `<p class="muted small" style="margin:10px 8px">Staff see only their own department's agent. Switch <b>Viewing as</b> to Director to talk to Scarlett.</p>`;
    } else {
      const ready = AGENTS.filter(a => a.id !== "scarlett" && SCRIPTS[a.id]);
      const later = AGENTS.filter(a => a.id !== "scarlett" && !SCRIPTS[a.id]);
      p.innerHTML = `<h3>Directors</h3>` + btn(byId.scarlett) + `<h3>Department agents · all ${ready.length} in the demo</h3>` + ready.map(btn).join("") +
        (later.length ? `<h3>Coming later</h3>` + later.map(btn).join("") : "");
    }
    p.querySelectorAll(".agent-btn").forEach(b => b.addEventListener("click", () => selectAgent(b.dataset.id)));
  }

  function intro(a) {
    if (a.id === "scarlett") return `<p>Maayong adlaw! I'm Scarlett. Ask me anything about Solea and I'll get the answer from the right agent. Try a suggestion below.</p>`;
    if (SCRIPTS[a.id]) return `<p>Hi! I'm ${esc(a.name)}, the ${esc(a.dept)} agent. ${esc(a.about)}</p>` +
      (a.status === "restricted" ? `<p class="muted small">Every person and number I show here is made up.</p>` : "") +
      `<p class="muted small">Try a suggestion below. Tap <b>Feedback</b> at the top to tell MIS what you think.</p>`;
    return `<p>Hi! I'm ${esc(a.name)} (${esc(a.dept)}). I'm not live yet: <b>${esc(STATUS_LABEL[a.status])}</b>, planned for ${esc(a.wave)}.</p><p>${esc(a.about)}</p>`;
  }

  function selectAgent(id) {
    state.agent = id;
    const a = byId[id];
    document.querySelectorAll(".agent-btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
    $("#chatHead").innerHTML = `${avatar(a)}<div class="grow"><div class="t">${esc(a.name)} <span class="tag ${STATUS_TAG[a.status]}">${esc(STATUS_LABEL[a.status])}</span></div><div class="s">${esc(a.dept)}</div></div>${feedbackBtn(a)}`;
    if (!state.logs[id]) { state.logs[id] = []; pushBot(id, intro(a)); }
    else renderLog();
    renderChips();
    const sel = document.querySelector(`.agent-btn[data-id="${id}"]`);
    if (sel) sel.scrollIntoView({block:"nearest", inline:"center"});
  }

  function renderChips() {
    const list = scriptsFor(state.agent).filter(s => !s.hidden);
    $("#chips").innerHTML = list.map(s => `<button class="chip" data-key="${s.key}">${esc(s.q)}</button>`).join("");
    $("#chips").querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
      const f = findScript(c.dataset.key); ask(f.s.q, c.dataset.key);
    }));
    const live = !!SCRIPTS[state.agent];
    $("#input").disabled = !live; $("#composer button").disabled = !live;
    $("#input").placeholder = live ? "Ask anything, English, Bisaya or Taglish" : "This agent isn't live yet";
  }

  function renderLog() {
    $("#log").innerHTML = state.logs[state.agent].join("");
    wireActions($("#log")); fillSummaries(); scrollLog();
  }
  function scrollLog() { const l = $("#log"); l.scrollTop = l.scrollHeight; }

  let actionSeq = 0;
  const actionMap = {};
  function botHtml(agentId, html, actions, via) {
    const a = byId[agentId];
    const who = via ? `${esc(a.name)}, via Scarlett` : esc(a.name);
    const btns = (actions || []).map(act => {
      const id = "act" + (++actionSeq); actionMap[id] = act;
      return `<button class="btn ${act.go ? "secondary" : ""}" data-act="${id}">${esc(act.label)}</button>`;
    }).join("");
    return `<div class="msg">${avatar(a, true)}<div class="bubble"><div class="who">${who}</div>${html}${btns ? `<div class="actions">${btns}</div>` : ""}</div></div>`;
  }
  function pushBot(logId, html, actions, speaker, via) {
    state.logs[logId].push(botHtml(speaker || logId, html, actions, via));
    if (logId === state.agent) renderLog();
  }
  function pushRaw(logId, html) { state.logs[logId].push(html); if (logId === state.agent) renderLog(); }

  function wireActions(root) {
    root.querySelectorAll("[data-act]").forEach(b => {
      if (b.dataset.wired) return; b.dataset.wired = "1";
      b.addEventListener("click", () => runAction(b, actionMap[b.dataset.act]));
    });
  }
  function fillSummaries() {
    document.querySelectorAll("#log #apprSummary").forEach(el => {
      el.innerHTML = state.approvals.length
        ? "<ul>" + state.approvals.map(x => `<li><b>${esc(x.title)}</b> from ${esc(byId[x.agent].name)}, for the ${esc(x.who)}</li>`).join("") + "</ul>"
        : "<p><i>Nothing right now. You're all caught up.</i></p>";
      el.removeAttribute("id");
    });
  }

  function runAction(btn, act) {
    if (!act) return;
    if (act.switchTo) return selectAgent(act.switchTo);
    if (act.go) return setView(act.go);
    if (act.ask) { const f = findScript(act.ask); if (f) ask(f.s.q, act.ask); return; }
    if (act.approval) {
      if (btn.disabled) return;
      const ap = {...act.approval, id:"A-" + (state.nextId++), when:"Just now"};
      state.approvals.unshift(ap); updateCount();
      btn.disabled = true; btn.textContent = "Sent for approval ✔";
      // keep the disabled state when the log re-renders
      const logId = state.agent;
      state.logs[logId] = state.logs[logId].map(h => h.replace(`data-act="${btn.dataset.act}"`, `data-act="${btn.dataset.act}" disabled`).replace(`>${esc(act.label)}</button>`, `>Sent for approval ✔</button>`));
      think(() => pushBot(logId, `<p>Sent to the <b>${esc(ap.who)}</b>. It waits in Approvals and nothing happens until they say yes.</p>`, [{label:"Open Approvals", go:"approvals"}], act.approval.agent === logId ? null : act.approval.agent));
      toast("Added to Approvals");
    }
  }

  function think(fn, ms) {
    state.busy = true;
    const id = state.agent;
    const typing = `<div class="msg typing-msg">${avatar(byId[id], true)}<div class="bubble typing"><span></span><span></span><span></span></div></div>`;
    $("#log").insertAdjacentHTML("beforeend", typing); scrollLog();
    setTimeout(() => { state.busy = false; if (id === state.agent) renderLog(); fn(); }, ms || 650 + Math.random() * 500);
  }

  function ask(text, key) {
    if (state.busy) return;
    const logId = state.agent;
    pushRaw(logId, `<div class="msg me"><div class="bubble">${esc(text)}</div></div>`);
    if (key) return answerKey(logId, key);
    const m = KEYWORDS.find(k => k.re.test(text));
    const cur = byId[logId];
    if (!m) {
      return think(() => pushBot(logId, `<p>In the live Scarlett I'd look this up in Solea's own systems. This demo only knows the sample questions, so try one of the suggestions below.</p>`));
    }
    if (m.agent === logId) return answerKey(logId, m.key);
    if (logId === "scarlett" && byId[m.agent].status === "restricted") {
      const r = byId[m.agent];
      return think(() => pushBot(logId, `<p>That's ${esc(r.name)}'s area (${esc(r.dept)}). HR, payroll, benefits and clinic answer only staff in their own department, so I don't pass those questions along.</p><p class="muted small">To try ${esc(r.name)} in this demo, tap ${esc(r.name)} in the list or switch <b>Viewing as</b> to that department. Everything there is made up.</p>`,
        [{label:`Try ${r.name}`, switchTo:r.id}]));
    }
    if (logId === "scarlett") return answerKey(logId, m.key); // Scarlett routes it to the owning agent
    // a department agent asked about another department: the wall
    const other = byId[m.agent];
    if (!isDirector()) {
      return think(() => pushBot(logId, `<p>That's ${esc(other.name)}'s area (${esc(other.dept)}). I can only see ${esc(cur.dept)} data, so I can't answer that one. A director can ask Scarlett, who will ask ${esc(other.name)}.</p><p class="muted small">This is the department wall: each agent's database access stops at its own department.</p>`));
    }
    return think(() => pushBot(logId, `<p>That's ${esc(other.name)}'s area (${esc(other.dept)}), and I only see ${esc(cur.dept)} data. Want to ask ${esc(other.name)}?</p>`,
      [{label:`Ask ${other.name}`, switchTo:other.id}]));
  }

  function answerKey(logId, key) {
    const f = findScript(key);
    if (!f) return;
    const s = f.s;
    const viaScarlett = logId === "scarlett" && f.agent !== "scarlett";
    const route = s.route || (viaScarlett ? [f.agent] : null);
    if (logId === "scarlett" && route) {
      think(() => {
        pushRaw(logId, `<div class="route">Scarlett asked ${route.map(r => esc(byId[r].name)).join(" · ")}</div>`);
        think(() => pushBot(logId, s.a, s.actions, viaScarlett ? f.agent : null, viaScarlett), 700);
      }, 500);
    } else {
      think(() => pushBot(logId, s.a, s.actions));
    }
  }

  $("#composer").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#input").value.trim(); if (!v) return;
    $("#input").value = ""; ask(v);
  });

  /* ---------- approvals ---------- */
  function updateCount() {
    const c = $("#apprCount"); c.textContent = state.approvals.length; c.hidden = !state.approvals.length;
  }
  function renderApprovals() {
    const list = $("#apprList");
    if (!state.approvals.length) list.innerHTML = `<div class="card"><p class="muted">All caught up. Ask an agent to draft something (for example Percy's quote comparison) and it will land here.</p></div>`;
    else list.innerHTML = state.approvals.map(x => `
      <div class="card">
        <div class="card-top">${avatar(byId[x.agent])}<div class="grow"><div class="t">${esc(x.title)}</div><div class="muted small">${esc(byId[x.agent].name)} · ${esc(x.kind)} · ${esc(x.when)}</div></div><span class="tag wait">Waiting</span></div>
        <p>${esc(x.detail)}</p>
        <dl class="kv"><dt>Approver</dt><dd>${esc(x.who)}</dd><dt>${x.runs ? "Then" : "Runs"}</dt><dd>${x.runs ? esc(x.runs) : "Once, exactly as shown, before it expires"}</dd></dl>
        <div class="actions"><button class="btn" data-yes="${x.id}">Approve</button><button class="btn danger" data-no="${x.id}">Decline</button></div>
      </div>`).join("");
    list.querySelectorAll("[data-yes]").forEach(b => b.addEventListener("click", () => decide(b.dataset.yes, true)));
    list.querySelectorAll("[data-no]").forEach(b => b.addEventListener("click", () => decide(b.dataset.no, false)));
    const done = $("#apprDone");
    done.innerHTML = state.decided.length ? state.decided.map(x => `
      <div class="card"><div class="card-top">${avatar(byId[x.agent], true)}<div class="grow"><div class="t">${esc(x.title)}</div><div class="muted small">${esc(byId[x.agent].name)} · ${x.ok ? "approved" : "declined"} just now · logged in the audit trail</div></div><span class="tag ${x.ok ? "yes" : "no"}">${x.ok ? "Approved" : "Declined"}</span></div></div>`).join("")
      : `<p class="muted small">Nothing decided yet in this demo.</p>`;
  }
  function decide(id, ok) {
    const i = state.approvals.findIndex(x => x.id === id); if (i < 0) return;
    const [x] = state.approvals.splice(i, 1); x.ok = ok; state.decided.unshift(x);
    // a document needs two signatures: the first yes only passes it to the next signer
    if (ok && x.next) state.approvals.unshift({...x.next, id:"A-" + (state.nextId++), when:"Just now"});
    updateCount(); renderApprovals();
    if (x.runs) {
      const said = !ok ? `The ${x.who} sent it back. It stays a draft.`
        : x.next ? `The ${x.who} signed. It's still a draft until the ${x.next.who.toLowerCase()} signs too.`
        : "Both signatures are in. It's official now, and on the reading list.";
      toast(said);
      if (state.logs[x.agent]) state.logs[x.agent].push(botHtml(x.agent, `<p>${esc(said)}</p>`));
      return;
    }
    toast(ok ? `Approved. ${byId[x.agent].name} runs it once, and it's logged.` : `Declined. ${byId[x.agent].name} won't do it, and it's logged.`);
    const log = state.logs[x.agent];
    if (log) log.push(botHtml(x.agent, ok ? `<p>✔ The ${esc(x.who)} approved <b>${esc(x.title)}</b>. Done, and recorded in the audit log.</p>` : `<p>The ${esc(x.who)} declined <b>${esc(x.title)}</b>. I won't go ahead.</p>`));
  }

  /* ---------- dashboard ---------- */
  const sum = arr => arr.reduce((a, b) => a + b, 0);
  function bar(pct) { return `<div class="bar ${pct >= 80 ? "warn" : ""}"><i style="width:${Math.min(pct, 100)}%"></i></div><small>${pct}%</small>`; }
  function renderDashboard(agentId) {
    const d = $("#dash");
    if (!isDirector()) agentId = myAgent();
    if (agentId) return renderAgentPage(d, agentId, isDirector());
    const ids = Object.keys(STATS);
    const answers = sum(ids.map(i => STATS[i].answers));
    const saved = sum(ids.map(i => STATS[i].saved));
    const live = AGENTS.filter(a => SCRIPTS[a.id]).length;
    d.innerHTML = `
      <h1>Scarlett overview</h1>
      <p class="muted small">Sample week. Counts cover the last 7 days; the budget bar is today. Tap an agent for its own page.</p>
      <div class="kpis">
        <div class="kpi"><b>${live} of ${AGENTS.length}</b><small>agents in the demo</small></div>
        <div class="kpi"><b>${answers}</b><small>answers this week</small></div>
        <div class="kpi"><b>${Math.round(100 * saved / answers)}%</b><small>answered from saved answers, no AI cost</small></div>
        <div class="kpi"><b>${state.approvals.length}</b><small>approvals waiting</small></div>
        <div class="kpi"><b>${sum(ids.map(i => STATS[i].errors))}</b><small>errors this week</small></div>
      </div>
      <div class="scroll"><table class="data">
        <tr><th>Agent</th><th>Status</th><th class="num">Answers</th><th class="num">No AI cost</th><th>Today's budget</th><th class="num">Approvals</th><th class="num">Errors</th></tr>
        ${ids.map(i => { const a = byId[i], s = STATS[i];
          const waiting = state.approvals.filter(x => x.agent === i).length;
          return `<tr class="click" data-agent="${i}" tabindex="0"><td>${avatar(a, true)} <b>${esc(a.name)}</b> <span class="muted small">${esc(a.dept)}</span></td><td><span class="tag ${STATUS_TAG[a.status]}">${esc(STATUS_LABEL[a.status])}</span></td><td class="num">${s.answers}</td><td class="num">${s.saved}</td><td>${bar(s.budget)}</td><td class="num">${waiting}</td><td class="num">${s.errors}</td></tr>`; }).join("")}
      </table></div>
      <p class="muted small">Each agent has a daily budget. At 80% the head is alerted; at 100% the agent pauses until tomorrow. ${AGENTS.length - ids.length - 1 > 0 ? `${AGENTS.length - ids.length - 1} more planned.` : ""}</p>`;
    d.querySelectorAll("tr.click").forEach(r => {
      r.addEventListener("click", () => renderDashboard(r.dataset.agent));
      r.addEventListener("keydown", e => { if (e.key === "Enter") renderDashboard(r.dataset.agent); });
    });
    window.scrollTo(0, 0);
  }
  function renderAgentPage(d, id, back) {
    const a = byId[id], s = STATS[id];
    const peak = Math.max(...s.runs);
    const recent = scriptsFor(id).filter(x => !x.hidden).slice(0, 3).map((x, i) => [["9:12 AM", "10:40 AM", "1:05 PM"][i], x.q, i === 2 && s.errors ? "Retried, answered" : "Answered"]);
    d.innerHTML = `
      ${back ? `<a href="#" class="back" id="dashBack">&larr; All agents</a>` : ""}
      <div class="card-top">${avatar(a)}<div class="grow"><h1 style="margin:0">${esc(a.name)} <span class="tag ${STATUS_TAG[a.status]}">${esc(STATUS_LABEL[a.status])}</span></h1><div class="muted small">${esc(a.dept)}</div></div></div>
      <p class="muted">${esc(a.about)}</p>
      <div class="kpis">
        <div class="kpi"><b>${s.answers}</b><small>answers this week</small></div>
        <div class="kpi"><b>${s.saved}</b><small>from saved answers, no AI cost</small></div>
        <div class="kpi"><b>${state.approvals.filter(x => x.agent === id).length}</b><small>approvals waiting</small></div>
        <div class="kpi"><b>${s.errors}</b><small>errors</small></div>
      </div>
      ${s.pm ? `<h2>Preventive maintenance</h2><div class="kpis"><div class="kpi"><b>${s.pm.overdue}</b><small>overdue</small></div><div class="kpi"><b>${s.pm.due}</b><small>due in 7 days</small></div><div class="kpi"><b>${s.pm.nohist}</b><small>no PM history</small></div></div>` : ""}
      <h2>Questions per day</h2>
      <div class="chart">${s.runs.map((r, i) => `<div style="height:${Math.round(100 * r / peak)}%" title="${DAY_LABELS[i]}: ${r}"></div>`).join("")}</div>
      <div class="days">${DAY_LABELS.map(x => `<span>${x}</span>`).join("")}</div>
      <h2>Today's budget</h2><div style="max-width:320px">${bar(s.budget)}</div>
      <h2>Top questions</h2>
      <div class="scroll"><table class="data"><tr><th>Question</th><th class="num">Times</th></tr>${s.top.map(([q, n]) => `<tr><td>${esc(q)}</td><td class="num">${n}</td></tr>`).join("")}</table></div>
      <h2>Recent activity</h2>
      <div class="scroll"><table class="data"><tr><th>When</th><th>What</th><th>Result</th></tr>${recent.map(r => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${r[2]}</td></tr>`).join("")}</table></div>
      ${!back && !isDirector() ? `<p class="muted small">Department heads see their own agent's page. Directors see every agent.</p>` : ""}`;
    const b = $("#dashBack", d); if (b) b.addEventListener("click", e => { e.preventDefault(); renderDashboard(); });
    window.scrollTo(0, 0);
  }

  /* ---------- 9 AM report ---------- */
  function renderReport() {
    $("#report").innerHTML = `
      <h1>Daily 9 AM report</h1>
      <p class="muted">Scarlett emails this to directors every morning. It's built straight from the database, so it costs no AI tokens.</p>
      <div class="mail">
        <div class="mail-h">
          <div><b>From</b> Scarlett</div>
          <div><b>To</b> Directors</div>
          <div><b>Subject</b> Solea daily report, sample day</div>
        </div>
        <div class="mail-b">
          <p>Maayong buntag! Here's where things stand at 9:00 AM.</p>
          <h3>Rooms and guests (Otto)</h3>
          <ul><li>Mactan: 78% tonight, 42 arrivals, 37 departures, 156 rooms in-house</li><li>Panglao: 71% tonight, 18 arrivals, 22 departures</li><li>Pickup, next 7 days: +18 room nights</li></ul>
          <h3>Revenue (RAVIS)</h3>
          <ul><li>Saturday is 93% on the books; a rate change to PHP 7,300 is suggested</li><li>4 group deposits due this week</li></ul>
          <h3>Engineering (Watt)</h3>
          <ul><li>3 PM tasks overdue, 1 critical (Chiller 1 coil cleaning)</li><li>5 PM tasks due in the next 7 days</li><li>December PM compliance: Mactan 91%, Panglao 88%</li></ul>
          <h3>Accounting (Penny)</h3>
          <ul><li>19 of 23 receipt photos matched to POs; 4 sent to Accounting to check</li></ul>
          <h3>Purchasing (Percy)</h3>
          <ul><li>2 quote comparisons done; 1 PO request waiting for approval</li></ul>
          <h3>Food and beverage (Basil)</h3>
          <ul><li>Breakfast: 214 covers so far; prep for about 300 tomorrow</li><li>1 item marked 86 still on the room-service menu</li></ul>
          <h3>Moronimaya and BW Farms (Quinn, SAVI, Fern)</h3>
          <ul><li>Villa block B is 2 weeks behind, waiting on windows</li><li>2 Moronimaya deliveries late</li><li>BW Farms egg sales covered feed cost 1.6 times this week</li></ul>
          <h3>Audit and checks (Audra, Chester)</h3>
          <ul><li>1 possible duplicate payment to check</li><li>9 checks prepared, waiting for approval to print</li></ul>
          <h3>Solea University (Sage)</h3>
          <ul><li>2 documents became official this week; 1 is waiting for a department head</li></ul>
          <h3>IT help desk (SoDesk)</h3>
          <ul><li>6 open tickets, 1 near its time limit</li><li>12 of 31 tickets this week solved by self-help</li></ul>
          <h3>Waiting for a yes</h3>
          <ul>${state.approvals.map(x => `<li>${esc(x.title)} (${esc(x.who)})</li>`).join("") || "<li>Nothing waiting</li>"}</ul>
          <p class="muted small">Reply to this email or open Scarlett to ask about any line.</p>
        </div>
      </div>`;
  }

  /* ---------- roster ---------- */
  function renderRoster() {
    const waves = [...new Set(AGENTS.map(a => a.wave))];
    $("#roster").innerHTML = waves.map(w => `
      <div class="wave"><h2>${esc(w)}</h2><div class="grid">${AGENTS.filter(a => a.wave === w).map(a => `
        <div class="card"><div class="card-top">${avatar(a)}<div class="grow"><div class="t">${esc(a.name)}</div><div class="muted small">${esc(a.dept)}</div></div></div>
        <p style="margin:8px 0"><span class="tag ${STATUS_TAG[a.status]}">${esc(STATUS_LABEL[a.status])}</span></p>
        <p class="small" style="margin:6px 0">${esc(a.about)}</p>
        <div class="actions">${isDirector() && SCRIPTS[a.id] ? `<button class="btn secondary" data-chat="${a.id}">Chat with ${esc(a.name)}</button>` : ""}${SCRIPTS[a.id] ? feedbackBtn(a) : ""}</div></div>`).join("")}</div></div>`).join("");
    $("#roster").querySelectorAll("[data-chat]").forEach(b => b.addEventListener("click", () => { setView("chat"); selectAgent(b.dataset.chat); }));
  }

  /* ---------- start ---------- */
  $("#footFb").href = feedbackHref(null);
  $("#reset").addEventListener("click", e => { e.preventDefault(); try { sessionStorage.clear(); } catch (_) {} location.reload(); });
  $("#wGo").addEventListener("click", () => { $("#welcome").hidden = true; try { sessionStorage.setItem("seen", "1"); } catch (_) {} $("#input").focus({preventScroll:true}); });
  try { if (!sessionStorage.getItem("seen")) $("#welcome").hidden = false; } catch (_) { $("#welcome").hidden = false; }

  renderPicker(); selectAgent("scarlett"); updateCount();
})();
