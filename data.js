/* Sample data for the Scarlett demo. Every name, room, number and price here is made up. */

const AGENTS = [
  {id:"scarlett", name:"Scarlett", dept:"Orchestrator · directors", wave:"Hub", status:"live", color:"#1d79b8",
   about:"The single entry point for directors. She works out who is asking and hands the request to the agent that owns it. She never reads department data herself."},
  {id:"watt", name:"Watt", dept:"Engineering", wave:"Wave 1 · January", status:"live", color:"#d9822b",
   about:"Preventive maintenance: due and overdue lists, weekly schedule drafts, completions with photos, compliance report. A schedule goes live only when the Chief Engineer approves it."},
  {id:"otto", name:"Otto", dept:"Operations", wave:"Wave 1 · January", status:"built", color:"#2e8b57",
   about:"Daily pickup report, arrivals and departures, and chasing guest requests nobody has accepted."},
  {id:"ravis", name:"RAVIS", dept:"Reservations and revenue", wave:"Wave 1 · January", status:"built", color:"#7b4fb5",
   about:"Pickup, rates and allotment, competitor rate checks, deposits due, follow-ups and BEO drafts."},
  {id:"penny", name:"Penny", dept:"Finance and accounting", wave:"Wave 1 · January", status:"built", color:"#c0397b",
   about:"Matches receipt photos to purchase orders so Accounting reviews only the exceptions."},
  {id:"basil", name:"Basil", dept:"Food and beverage", wave:"Wave 2 · Feb to Mar", status:"built", color:"#5a8f29",
   about:"Watches orders that sit too long and items marked 86 that still show. Never punches into the POS."},
  {id:"percy", name:"Percy", dept:"Purchasing", wave:"Wave 2 · Feb to Mar", status:"built", color:"#0f7c86",
   about:"Sourcing rules and landed-cost quote comparisons (price, shipping, duty, VAT). Flags sellers with no BIR-valid receipt. Never orders or pays."},
  {id:"frime", name:"FRIME", dept:"MIS help desk", wave:"Wave 2 · Feb to Mar", status:"built", color:"#34495e",
   about:"Tier-1 IT help: tries the MIS-approved fix first, then opens, triages and routes a ticket."},
  {id:"quinn", name:"Quinn", dept:"Purchasing, Moronimaya", wave:"Wave 2 · Feb to Mar", status:"defined", color:"#6c7a89",
   about:"Quotations and purchase follow-ups for Moronimaya, kept apart from Solea's data."},
  {id:"fern", name:"Fern", dept:"Accounting, BW Farms", wave:"Wave 2 · Feb to Mar", status:"defined", color:"#6c7a89",
   about:"Delivery receipts and accounting checks for BW Farms, kept apart from Solea's data."},
  {id:"savi", name:"SAVI", dept:"Projects, Moronimaya", wave:"Wave 2 · Feb to Mar", status:"defined", color:"#6c7a89",
   about:"Project tracker for Moronimaya builds: updates, missing submissions, blockers."},
  {id:"audra", name:"Audra", dept:"Audit", wave:"Wave 3 · Mar to Apr", status:"defined", color:"#6c7a89",
   about:"Reads the finance departments through named, read-only grants. Changes nothing."},
  {id:"chester", name:"Chester", dept:"Check printing", wave:"Wave 3 · Mar to Apr", status:"defined", color:"#6c7a89",
   about:"Prepares check runs from approved vouchers. A person always approves and presses print."},
  {id:"harper", name:"Harper", dept:"Human resources", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"HR questions for HR staff only. Off until a privacy review."},
  {id:"remy", name:"Remy", dept:"Payroll", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"Reads payroll registers only and releases nothing. Off until a privacy review."},
  {id:"bennie", name:"Bennie", dept:"Benefits", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"SSS, PhilHealth, Pag-IBIG and HMO answers from the employee's own record. Off until a privacy review."},
  {id:"mira", name:"Mira", dept:"Clinic", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"Clinic records, kept apart from HR. Off until a privacy review."},
  {id:"sage", name:"Sage", dept:"Solea University docs", wave:"Next to add", status:"planned", color:"#8a9a5b",
   about:"Turns processes into draft memos, then approved memos into manuals, training and onboarding."}
];

const STATUS_LABEL = {live:"Live", built:"Built, in testing", defined:"Defined", restricted:"Off until privacy review", planned:"Planned"};
const STATUS_TAG = {live:"live", built:"built", defined:"", restricted:"off", planned:""};

/* Which agent each "Viewing as" staff role talks to. */
const STAFF_AGENT = {engineering:"watt", operations:"otto", purchasing:"percy", mis_user:"frime"};

/* Scripted answers. Each agent has suggestion chips; free text is matched by keywords in app.js. */
const SCRIPTS = {
  scarlett: [
    {q:"How's today looking?", key:"s_today", route:["otto","watt","penny","frime"], a:`
<p>Maayong buntag! Here's today across Solea Mactan and Panglao, from four agents:</p>
<ul>
<li><b>Rooms (Otto):</b> 78% occupied tonight, 42 arrivals and 37 departures. Pickup is up 18 room nights for the next 7 days.</li>
<li><b>Engineering (Watt):</b> 3 PM tasks overdue, one is the Chiller 1 coil cleaning, marked critical.</li>
<li><b>Accounting (Penny):</b> 23 receipt photos read, 19 matched to POs. 4 need a person to check.</li>
<li><b>IT (FRIME):</b> 6 open tickets, 1 close to its 4-hour limit (Front Office printer).</li>
</ul>
<p>Your Approvals inbox has the items waiting for your yes.</p>`, actions:[{label:"Open Approvals", go:"approvals"},{label:"Why is the chiller overdue?", ask:"s_chiller"}]},
    {q:"Anything waiting for my yes?", key:"s_appr", a:`<p>Yes, these are in your Approvals inbox:</p><div id="apprSummary"></div><p>Nothing runs until a named approver says yes. Approved items run once, then close.</p>`, actions:[{label:"Open Approvals", go:"approvals"}]},
    {q:"Unsa may overdue sa Engineering?", key:"s_bisaya", route:["watt"], a:`
<p>Naa koy <b>3 ka overdue</b> nga PM sa Mactan, from Watt:</p>
<ol><li>Chiller 1, quarterly coil cleaning: 5 days na overdue <span class="flag">critical</span></li>
<li>Standby generator 2, monthly load test: 2 days</li>
<li>Pool pump 4, filter backwash: 1 day</li></ol>
<p>Gi-assign na ni Watt sa Chief Engineer. Want me to ask for this week's full schedule?</p>`, actions:[{label:"Yes, show the schedule", ask:"w_sched"}]},
    {q:"Who handles reservations?", key:"s_who", a:`
<p><b>RAVIS</b> handles both reservations and revenue: pickup, rates and allotment, deposits due, follow-ups and BEO drafts.</p>
<p>Reservations staff chat with RAVIS directly. When you ask me, I pass it to RAVIS and bring the answer back. Rate changes always wait for the Revenue Manager's yes.</p>`, actions:[{label:"Ask RAVIS about this weekend", ask:"r_rates"}]},
    {q:"Can an agent see another department's data?", key:"s_walls", a:`
<p>No. Every record carries a department, and the database itself hides other departments' rows from each agent. So even if a prompt goes wrong, Watt can't read Accounting's data, and Moronimaya and BW Farms have walls of their own.</p>
<p>Try it: switch <b>Viewing as</b> to <i>Staff · Engineering</i> and ask about receipts.</p>`},
    {q:"Why is the chiller overdue?", key:"s_chiller", hidden:true, route:["watt"], a:`
<p>From Watt: the Chiller 1 coil cleaning was due Dec 23. The record shows it was moved because the contractor's crew was booked for the Panglao cooling tower that week.</p>
<p>Watt suggests Thursday 6 AM, before guests are up, with Chiller 2 carrying the load. It's in next week's schedule draft for the Chief Engineer to approve.</p>`, actions:[{label:"See the schedule draft", ask:"w_sched"}]}
  ],
  watt: [
    {q:"What PM is overdue?", key:"w_over", a:`
<p>3 overdue at Mactan, and 5 more due this week:</p>
<div class="tbl"><table><tr><th>Asset</th><th>Task</th><th>Overdue</th></tr>
<tr><td>CH-01 Chiller 1 <span class="flag">critical</span></td><td>Quarterly coil cleaning</td><td>5 days</td></tr>
<tr><td>GEN-02 Standby generator</td><td>Monthly load test</td><td>2 days</td></tr>
<tr><td>PMP-04 Pool pump</td><td>Filter backwash</td><td>1 day</td></tr></table></div>
<p>All three are assigned to the Chief Engineer's team.</p>`, actions:[{label:"Draft next week's schedule", ask:"w_sched"}]},
    {q:"Draft next week's PM schedule", key:"w_sched", a:`
<p>Here's a draft for Jan 4 to 8. It goes live only when the Chief Engineer approves it.</p>
<div class="tbl"><table><tr><th>Day</th><th>Asset</th><th>Task</th></tr>
<tr><td>Mon</td><td>GEN-02</td><td>Monthly load test</td></tr>
<tr><td>Mon</td><td>PMP-04</td><td>Filter backwash</td></tr>
<tr><td>Tue</td><td>AHU-03</td><td>Filter change, lobby</td></tr>
<tr><td>Thu 6 AM</td><td>CH-01</td><td>Coil cleaning, Chiller 2 on load</td></tr>
<tr><td>Fri</td><td>ELV-01</td><td>Monthly lift inspection with contractor</td></tr></table></div>`,
     actions:[{label:"Send to Chief Engineer for approval", approval:{agent:"watt", title:"PM schedule, Jan 4 to 8 (Mactan)", who:"Chief Engineer", detail:"5 PM tasks, including the overdue Chiller 1 coil cleaning on Thursday 6 AM.", kind:"Schedule"}}]},
    {q:"Log a completed PM", key:"w_log", a:`
<p>Sure. Send the asset code and a photo, like this: <i>"GEN-02 load test done"</i> with the photo attached. You can also email the photo to my mailbox.</p>`, actions:[{label:"GEN-02 load test done 📷", ask:"w_logged"}]},
    {q:"GEN-02 load test done", key:"w_logged", hidden:true, a:`
<p>Logged ✔ <b>GEN-02 Standby generator, monthly load test</b>, done today with 1 photo.</p>
<p>Next due Jan 29. Mactan's PM compliance for December is now 92%.</p>`},
    {q:"PM compliance this month", key:"w_comp", a:`
<p>December PM compliance, done on time:</p>
<ul><li>Mactan: <b>91%</b> (64 of 70)</li><li>Panglao: <b>88%</b> (37 of 42)</li></ul>
<p>4 assets have no PM history yet. They're new kitchen units still waiting for their PM plan.</p>`}
  ],
  otto: [
    {q:"9 AM pickup report", key:"o_pick", a:`
<p>Pickup report, sample day, Mactan:</p>
<p>Tonight 78% occupied · 42 arrivals · 37 departures · 156 rooms in-house.</p>
<div class="tbl"><table><tr><th>Date</th><th>On the books</th><th>Pickup, last 24h</th></tr>
<tr><td>Tue</td><td>78%</td><td>+4</td></tr><tr><td>Wed</td><td>74%</td><td>+3</td></tr>
<tr><td>Thu</td><td>81%</td><td>+5</td></tr><tr><td>Fri</td><td>88%</td><td>+4</td></tr>
<tr><td>Sat</td><td>93%</td><td>+2</td></tr></table></div>
<p>This report comes straight from the database, so it costs no AI tokens.</p>`},
    {q:"Guest requests nobody accepted", key:"o_req", a:`
<p>2 guest requests have no one on them yet:</p>
<ul><li>Room 1208, extra towels, waiting 25 min. I nudged Housekeeping.</li>
<li>Room 0915, noisy aircon, waiting 40 min. Sent to Engineering's queue.</li></ul>
<p>If nobody accepts in 10 minutes, I'll tell the Duty Manager.</p>`},
    {q:"Arrivals with special requests", key:"o_arr", a:`
<p>Today's arrivals with notes (sample guests):</p>
<ul><li>Guest A, 3 nights: birthday, cake requested for 7 PM.</li>
<li>Guest B, 2 nights: early check-in 10 AM.</li>
<li>Group "Sample Corp", 12 rooms: welcome drinks at the lobby.</li></ul>`}
  ],
  ravis: [
    {q:"Our rate vs competitors this weekend", key:"r_rates", a:`
<p>Saturday, deluxe room, sample rates:</p>
<div class="tbl"><table><tr><th>Hotel</th><th>Sat rate</th></tr>
<tr><td>Solea (us)</td><td>PHP 6,800</td></tr><tr><td>Competitor A</td><td>PHP 7,600</td></tr>
<tr><td>Competitor B</td><td>PHP 7,250</td></tr><tr><td>Competitor C</td><td>PHP 6,500</td></tr></table></div>
<p>We're 93% on the books for Saturday. I suggest <b>PHP 7,300</b>. Rate changes need the Revenue Manager's yes.</p>`,
     actions:[{label:"Request approval for PHP 7,300", approval:{agent:"ravis", title:"Saturday deluxe rate to PHP 7,300", who:"Revenue Manager", detail:"From PHP 6,800. Saturday is 93% on the books; competitors are at PHP 6,500 to 7,600.", kind:"Rate change"}}]},
    {q:"Deposits due this week", key:"r_dep", a:`
<p>4 deposits due by Friday:</p>
<ul><li>Sample Corp group, 12 rooms: due Wed</li><li>Wedding block "A &amp; B", 20 rooms: due Thu</li>
<li>Travel agent X, 6 rooms: due Fri</li><li>Seminar group Y, 8 rooms: due Fri</li></ul>`, actions:[{label:"Draft reminder emails", ask:"r_draft"}]},
    {q:"Draft a deposit reminder", key:"r_draft", a:`
<p>Here's a draft. Nothing goes to a guest until Reservations says send.</p>
<div class="draft">Hi Ms. Santos,

Thank you for booking your group with Solea. A friendly reminder that the deposit for your 12 rooms is due this Wednesday. You can settle it by bank transfer or card, and we'll send the receipt right away.

Salamat, and see you soon!
Solea Reservations</div>`, actions:[{label:"Send for Reservations' yes", approval:{agent:"ravis", title:"Deposit reminder to Sample Corp group", who:"Reservations Manager", detail:"Email draft reminding the group contact that the 12-room deposit is due Wednesday.", kind:"Guest email"}}]}
  ],
  penny: [
    {q:"Match today's receipt photos", key:"p_match", a:`
<p>23 receipt photos read from the Accounting mailbox. <b>19 matched</b> their purchase orders. 4 need a person:</p>
<div class="tbl"><table><tr><th>Receipt</th><th>Issue</th></tr>
<tr><td>Hardware store, PHP 4,350</td><td>PO says PHP 4,150 <span class="flag">PHP 200 more</span></td></tr>
<tr><td>Office supplies, PHP 1,280</td><td>No PO found</td></tr>
<tr><td>Gas station, PHP 2,000</td><td>Photo blurry, total not readable</td></tr>
<tr><td>Laundry chemicals, PHP 9,600</td><td>Possible duplicate of Dec 27 receipt</td></tr></table></div>`},
    {q:"POs with no receipt yet", key:"p_norec", a:`
<p>5 POs delivered more than 7 days ago with no receipt on file. The oldest is a plumbing supplies PO from Dec 15. Want a list to send to Purchasing?</p>`}
  ],
  basil: [
    {q:"Orders waiting too long", key:"b_wait", a:`
<p>2 orders are over the 20-minute target:</p>
<ul><li>Lobby bar, table 6: 2 mango shakes, 24 min</li><li>Room service, room 1102: club sandwich, 31 min</li></ul>
<p>I told the outlet supervisors. I don't change anything in the POS myself.</p>`},
    {q:"Items marked 86 still showing", key:"b_86", a:`
<p>1 item is marked 86 (out) but still shows on the room-service menu: <b>Grilled tuna belly</b>. I've flagged it for the F&amp;B Manager to hide.</p>`}
  ],
  percy: [
    {q:"Compare quotes for a 24-port PoE switch", key:"pc_quote", a:`
<p>Landed cost for one 24-port PoE switch, 3 sample quotes:</p>
<div class="tbl"><table><tr><th>Seller</th><th>Price</th><th>Shipping</th><th>Duty + VAT</th><th>Landed</th><th>Receipt</th></tr>
<tr><td>Local distributor</td><td>38,500<br><small>VAT incl.</small></td><td>500</td><td>incl.</td><td><b>39,000</b></td><td><span class="ok">BIR OR</span></td></tr>
<tr><td>Online marketplace</td><td>31,900</td><td>350</td><td>incl.</td><td><b>32,250</b></td><td><span class="flag">no BIR receipt</span></td></tr>
<tr><td>Overseas store</td><td>30,160<br><small>USD 520</small></td><td>4,200</td><td>4,630</td><td><b>38,990</b></td><td>import docs</td></tr></table></div>
<p>All amounts PHP. The marketplace is cheapest but can't give a BIR-valid receipt, so by our sourcing rules I'd go with the <b>local distributor</b>: same cost as importing, with warranty and faster delivery.</p>
<p>I never order or pay. Purchasing places the PO.</p>`,
     actions:[{label:"Send PO request for approval", approval:{agent:"percy", title:"PO request: 24-port PoE switch, local distributor", who:"Purchasing Head", detail:"Landed cost PHP 39,000 with BIR official receipt. Cheaper marketplace option rejected: no BIR-valid receipt.", kind:"Purchase"}}]},
    {q:"Draft an RFQ for 10 UPS units", key:"pc_rfq", a:`
<p>RFQ draft, for Purchasing to send:</p>
<div class="draft">Subject: Request for quotation, 10 units 1500VA line-interactive UPS

Good day! Solea Hotels &amp; Resorts requests your best quotation for 10 units of 1500VA line-interactive UPS, delivered to Mactan.

Please include unit price (VAT inclusive), delivery fee, lead time, warranty, and confirm you can issue a BIR official receipt.

Thank you!
Solea Purchasing</div>`},
    {q:"Which suppliers can we use for IT gear?", key:"pc_sup", a:`
<p>From the approved supplier list (sample): 3 local IT distributors and 1 networking specialist, all able to issue BIR official receipts. Overseas buys are allowed only when landed cost wins by more than 10%.</p>`}
  ],
  frime: [
    {q:"My printer won't print", key:"f_print", a:`
<p>Let's try the MIS-approved fix first:</p>
<ol><li>Turn the printer off, wait 10 seconds, then on.</li><li>On your PC, open <b>Printers</b>, right-click the printer, choose <b>See what's printing</b>, and cancel stuck jobs.</li><li>Print a test page.</li></ol>
<p>Did that fix it?</p>`, actions:[{label:"Yes, salamat!", ask:"f_yes"},{label:"No, still not printing", ask:"f_no"}]},
    {q:"Fixed na", key:"f_yes", hidden:true, a:`<p>Nice! I've noted that the self-help steps worked. No ticket needed. 🙌</p>`},
    {q:"Still not printing", key:"f_no", hidden:true, a:`
<p>Okay, I opened ticket <b>MIS-1042</b>:</p>
<dl class="kv"><dt>Issue</dt><dd>Front Office printer not printing, restart and queue clear tried</dd><dt>Priority</dt><dd>Normal, 4-hour target</dd><dt>Assigned</dt><dd>MIS on-duty tech</dd><dt>Onsite contact</dt><dd>Front Office supervisor</dd></dl>
<p>I'll message you when the tech is on the way.</p>`},
    {q:"Wi-Fi is slow in my area", key:"f_wifi", a:`
<p>Which area are you in? For now: forget the network on your device and reconnect. If it's still slow, I'll open a ticket for the network team with your location.</p>`},
    {q:"Tickets near their time limit", key:"f_sla", a:`
<p>1 of 6 open tickets is close to its limit:</p>
<ul><li>MIS-1037, Front Office printer, 3h 20m of 4h. Tech on site.</li></ul>
<p>This week: 31 tickets, 12 solved by self-help with no tech needed.</p>`}
  ]
};

/* Keyword routing for typed questions: first match wins. */
const KEYWORDS = [
  {re:/approv|yes ko|pending/i, agent:"scarlett", key:"s_appr"},
  {re:/today|summary|overview|kumusta|kamusta/i, agent:"scarlett", key:"s_today"},
  {re:/overdue|pm\b|chiller|generator|maintenance|aircon|sira|guba/i, agent:"watt", key:"w_over"},
  {re:/schedule/i, agent:"watt", key:"w_sched"},
  {re:/compliance/i, agent:"watt", key:"w_comp"},
  {re:/pickup|occupan|arrival|departure|in-house|rooms tonight/i, agent:"otto", key:"o_pick"},
  {re:/request|towel|housekeep/i, agent:"otto", key:"o_req"},
  {re:/rate|competitor|price.*room|weekend/i, agent:"ravis", key:"r_rates"},
  {re:/deposit/i, agent:"ravis", key:"r_dep"},
  {re:/receipt|resibo|\bpo\b|purchase order/i, agent:"penny", key:"p_match"},
  {re:/quote|supplier|switch|landed|canvass|rfq|ups/i, agent:"percy", key:"pc_quote"},
  {re:/86|order.*long|menu|kitchen|bar\b/i, agent:"basil", key:"b_wait"},
  {re:/print/i, agent:"frime", key:"f_print"},
  {re:/wifi|wi-fi|internet|network|slow/i, agent:"frime", key:"f_wifi"},
  {re:/ticket|computer|pc\b|laptop|password|email/i, agent:"frime", key:"f_sla"},
  {re:/walls?|other department|see.*data|privacy|secure|safe/i, agent:"scarlett", key:"s_walls"},
  {re:/reserv/i, agent:"scarlett", key:"s_who"}
];

const SEED_APPROVALS = [
  {id:"A-101", agent:"watt", title:"PM schedule, Dec 28 to Jan 3 (Panglao)", who:"Chief Engineer", detail:"7 PM tasks, including the cooling tower cleaning with the contractor on Wednesday.", kind:"Schedule", when:"Today, 8:40 AM"},
  {id:"A-102", agent:"percy", title:"PO request: 2 access points for the spa", who:"Purchasing Head", detail:"Landed cost PHP 18,400 for 2 units from a local distributor, with BIR official receipt. 3 quotes compared.", kind:"Purchase", when:"Today, 9:15 AM"}
];

/* Dashboard sample stats (last 7 days). No tokens or costs shown. */
const STATS = {
  scarlett:{answers:148, saved:41, approvals:0, errors:0, budget:34, runs:[18,22,19,25,21,24,19], top:[["How's today looking?",31],["Anything waiting for my yes?",17],["Occupancy this weekend",12]]},
  watt:{answers:96, saved:38, approvals:1, errors:1, budget:52, runs:[11,14,12,16,13,17,13], pm:{overdue:3, due:5, nohist:4}, top:[["What PM is overdue?",28],["Log a completed PM",22],["Generator load test due?",9]]},
  otto:{answers:63, saved:44, approvals:0, errors:0, budget:21, runs:[8,9,9,10,8,10,9], top:[["9 AM pickup report",30],["Arrivals today",15],["Guest requests waiting",8]]},
  ravis:{answers:52, saved:19, approvals:0, errors:0, budget:40, runs:[6,7,8,8,7,9,7], top:[["Rates vs competitors",14],["Deposits due",12],["Group block status",9]]},
  penny:{answers:41, saved:6, approvals:0, errors:2, budget:61, runs:[5,6,6,7,5,6,6], top:[["Match today's receipts",19],["POs with no receipt",8]]},
  basil:{answers:22, saved:9, approvals:0, errors:0, budget:12, runs:[2,3,3,4,3,4,3], top:[["Orders waiting too long",10],["86 items still showing",5]]},
  percy:{answers:37, saved:11, approvals:1, errors:0, budget:47, runs:[4,5,6,5,6,6,5], top:[["Compare quotes",16],["Draft an RFQ",9],["Approved suppliers",6]]},
  frime:{answers:84, saved:52, approvals:0, errors:0, budget:28, runs:[10,12,11,14,12,13,12], top:[["Printer not printing",21],["Wi-Fi slow",17],["Password reset",14]]}
};
const DAY_LABELS = ["Tue","Wed","Thu","Fri","Sat","Sun","Mon"];
