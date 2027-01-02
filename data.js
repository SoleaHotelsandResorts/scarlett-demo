/* Sample data for the Scarlett demo. Every name, room, number and price here is made up. */

const AGENTS = [
  {id:"scarlett", img:"brand/scarlett.png", name:"Scarlett", dept:"Orchestrator · directors", wave:"Hub", status:"live", color:"#1d79b8",
   about:"The single entry point for directors. She works out who is asking and hands the request to the agent that owns it. She never reads department data herself."},
  {id:"watt", img:"brand/agents/watt.png", name:"Watt", dept:"Engineering", wave:"Wave 1 · January", status:"live", color:"#d9822b",
   about:"Preventive maintenance: due and overdue lists, weekly schedule drafts, completions with photos, compliance report. A schedule goes live only when the Chief Engineer approves it."},
  {id:"otto", img:"brand/agents/otto.png", name:"Otto", dept:"Operations", wave:"Wave 1 · January", status:"built", color:"#2e8b57",
   about:"Makes the daily rooms briefing and pickup report, watches arrivals and departures, and chases guest requests nobody has accepted."},
  {id:"ravis", img:"brand/agents/ravis.png", name:"RAVIS", dept:"Reservations and revenue", wave:"Wave 1 · January", status:"built", color:"#7b4fb5",
   about:"Reservations and revenue in one: pickup, rates and allotment, the forecast, competitor rate checks, deposits due and reservation follow-ups."},
  {id:"penny", img:"brand/agents/penny.png", name:"Penny", dept:"Finance and accounting", wave:"Wave 1 · January", status:"built", color:"#c0397b",
   about:"Matches receipt photos to purchase orders so Accounting reviews only the exceptions."},
  {id:"basil", img:"brand/agents/basil.png", name:"Basil", dept:"Food and beverage", wave:"Wave 2 · Feb to Mar", status:"built", color:"#5a8f29",
   about:"Watches orders that sit too long and items marked 86 that still show. Drafts banquet event orders (BEOs) and event follow-ups for the Sales and Events head. Never punches into the POS."},
  {id:"percy", img:"brand/agents/percy.png", name:"Percy", dept:"Purchasing", wave:"Wave 2 · Feb to Mar", status:"built", color:"#0f7c86",
   about:"Sourcing rules and landed-cost quote comparisons (price, shipping, duty, VAT). Flags sellers with no BIR-valid receipt. Never orders or pays."},
  {id:"sodesk", img:"brand/agents/sodesk.png", name:"SoDesk", dept:"MIS help desk", wave:"Wave 2 · Feb to Mar", status:"built", color:"#1d79b8",
   about:"Tier-1 IT help: tries the MIS-approved fix first, then opens, triages and routes a ticket."},
  {id:"sage", img:"brand/agents/sage.png", name:"Sage", dept:"Solea University", wave:"Wave 2 · Feb to Mar", status:"built", color:"#8a9a5b",
   about:"Drafts process memos, onboarding manuals and training steps for each position, and keeps Solea's history. A document is official only after the department head and the final approver sign it."},
  {id:"quinn", img:"brand/agents/quinn.png", name:"Quinn", dept:"Purchasing, Moronimaya", wave:"Wave 2 · Feb to Mar", status:"defined", color:"#6c7a89",
   about:"Quotations and purchase follow-ups for Moronimaya, kept apart from Solea's data."},
  {id:"fern", img:"brand/agents/fern.png", name:"Fern", dept:"Accounting, BW Farms", wave:"Wave 2 · Feb to Mar", status:"defined", color:"#6c7a89",
   about:"Delivery receipts and accounting checks for BW Farms, kept apart from Solea's data."},
  {id:"savi", img:"brand/agents/savi.png", name:"SAVI", dept:"Projects, Moronimaya", wave:"Wave 2 · Feb to Mar", status:"defined", color:"#6c7a89",
   about:"Architect and interior designer for Moronimaya projects: tracks builds, missing submissions and blockers, and drafts design briefs."},
  {id:"audra", img:"brand/agents/audra.png", name:"Audra", dept:"Audit", wave:"Wave 3 · Mar to Apr", status:"defined", color:"#6c7a89",
   about:"Reads the finance departments through named, read-only grants. Changes nothing."},
  {id:"chester", img:"brand/agents/chester.png", name:"Chester", dept:"Check printing", wave:"Wave 3 · Mar to Apr", status:"defined", color:"#6c7a89",
   about:"Prepares check runs from approved vouchers. A person always approves and presses print."},
  {id:"harper", img:"brand/agents/harper.png", name:"Harper", dept:"Human resources", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"HR questions for HR staff only. In real use it stays off until a privacy review, so this demo uses made-up people only."},
  {id:"remy", img:"brand/agents/remy.png", name:"Remy", dept:"Payroll", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"Reads payroll registers only and releases nothing. In real use it stays off until a privacy review, so this demo uses made-up people only."},
  {id:"bennie", img:"brand/agents/bennie.png", name:"Bennie", dept:"Benefits", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"SSS, PhilHealth, Pag-IBIG and HMO answers from the employee's own record. In real use it stays off until a privacy review, so this demo uses made-up people only."},
  {id:"mira", img:"brand/agents/mira.png", name:"Mira", dept:"Clinic", wave:"Wave 4 · Apr to Jun", status:"restricted", color:"#8e6c8a",
   about:"Clinic records, kept apart from HR. In real use it stays off until a privacy review, so this demo uses made-up people only."}
];

const STATUS_LABEL = {live:"Live", built:"Built, in testing", defined:"Planned, try the demo", restricted:"Made-up data only", planned:"Planned"};
const STATUS_TAG = {live:"live", built:"built", defined:"built", restricted:"off", planned:""};

/* Which agent each "Viewing as" staff role talks to. */
const STAFF_AGENT = {engineering:"watt", reservations:"ravis", accounting:"penny", purchasing:"percy", mor_purchasing:"quinn",
  bwfarms:"fern", mor_projects:"savi", operations:"otto", fnb:"basil", hr:"harper", payroll:"remy", benefits:"bennie",
  clinic:"mira", audit:"audra", checks:"chester", mis_user:"sodesk", learner:"sage"};

/* Where tester feedback goes. The demo is a static page, so each Feedback button opens a prefilled email. */
const FEEDBACK_TO = "sodesk@soleahotels.com";

/* Scripted answers. Each agent has suggestion chips; free text is matched by keywords in app.js. */
const SCRIPTS = {
  scarlett: [
    {q:"How's today looking?", key:"s_today", route:["otto","watt","penny","sodesk"], a:`
<p>Maayong buntag! Here's today across Solea Mactan and Panglao, from four agents:</p>
<ul>
<li><b>Rooms (Otto):</b> 78% occupied tonight, 42 arrivals and 37 departures. Pickup is up 18 room nights for the next 7 days.</li>
<li><b>Engineering (Watt):</b> 3 PM tasks overdue, one is the Chiller 1 coil cleaning, marked critical.</li>
<li><b>Accounting (Penny):</b> 23 receipt photos read, 19 matched to POs. 4 need a person to check.</li>
<li><b>IT (SoDesk):</b> 6 open tickets, 1 close to its 4-hour limit (Front Office printer).</li>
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
<p><b>RAVIS</b> handles both reservations and revenue: pickup, rates and allotment, deposits due and reservation follow-ups.</p>
<p>Reservations staff chat with RAVIS directly. When you ask me, I pass it to RAVIS and bring the answer back. Rate changes always wait for the Revenue Manager's yes.</p>
<p>BEOs and event follow-ups are separate: they belong to the Sales and Events head, and Basil drafts them.</p>`, actions:[{label:"Ask RAVIS about this weekend", ask:"r_rates"}]},
    {q:"Can an agent see another department's data?", key:"s_walls", a:`
<p>No. Every record carries a department, and the database itself hides other departments' rows from each agent. So even if a prompt goes wrong, Watt can't read Accounting's data, and Moronimaya and BW Farms have walls of their own.</p>
<p>Try it: switch <b>Viewing as</b> to <i>Staff · Engineering</i> and ask about receipts.</p>`},
    {q:"Give me the director brief", key:"s_brief", route:["otto","ravis","watt","penny","percy","basil","sodesk","quinn","fern","savi","audra","chester"], a:`
<p>Director brief, sample day. I asked 12 agents and rolled it up:</p>
<ul>
<li><b>Rooms (Otto):</b> Mactan 78% tonight, Panglao 71%. 2 guest requests waited over 20 minutes.</li>
<li><b>Revenue (RAVIS):</b> next 14 days forecast at 82%. Saturday is 93% booked, and a PHP 7,300 rate is suggested.</li>
<li><b>Engineering (Watt):</b> 3 PM tasks overdue, 1 critical.</li>
<li><b>Accounting (Penny):</b> 4 receipts need a person, and PHP 412,000 in supplier bills is due this week.</li>
<li><b>Purchasing (Percy and Quinn):</b> 1 Solea PO request waiting, and 2 Moronimaya deliveries are late.</li>
<li><b>F&amp;B (Basil):</b> 1 item marked 86 still shows on the room-service menu.</li>
<li><b>BW Farms (Fern):</b> egg sales covered feed cost 1.6 times this week.</li>
<li><b>Projects (SAVI):</b> Villa block B is 2 weeks behind, waiting on the window supplier.</li>
<li><b>Audit (Audra):</b> 1 possible duplicate payment to check.</li>
<li><b>Checks (Chester):</b> 9 checks prepared, waiting for a person to approve and print.</li>
<li><b>IT (SoDesk):</b> 6 open tickets, 1 near its 4-hour limit.</li>
</ul>
<p class="muted small">HR, payroll, benefits and clinic stay out of the director brief. Those agents answer only their own department.</p>`, actions:[{label:"Open Approvals", go:"approvals"}]},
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
    {q:"Daily rooms briefing", key:"o_brief", a:`
<p>Rooms briefing for the 7:30 AM huddle, sample day, Mactan:</p>
<ul><li><b>House:</b> 156 rooms in-house, 78% tonight.</li>
<li><b>Arrivals:</b> 42, including 1 group of 12 rooms and 3 VIPs.</li>
<li><b>Departures:</b> 37, with 6 late check-outs approved until 2 PM.</li>
<li><b>Rooms out of order:</b> 4 (2 aircon, 1 plumbing, 1 repainting).</li>
<li><b>Watch:</b> room 0915 aircon complaint is with Engineering.</li></ul>
<p>I send this to the Front Office and Housekeeping heads every morning, and Scarlett adds it to the director brief.</p>`},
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
    {q:"Forecast for the next 14 days", key:"r_fcst", a:`
<p>14-day forecast, Mactan, sample data:</p>
<div class="tbl"><table><tr><th>Week</th><th>On the books</th><th>Forecast</th><th>Last year</th></tr>
<tr><td>Jan 4 to 10</td><td>71%</td><td>80%</td><td>76%</td></tr>
<tr><td>Jan 11 to 17</td><td>63%</td><td>84%</td><td>79%</td></tr></table></div>
<p>The Sinulog weekend pushes the second week up. I suggest holding back 10 rooms from online channels for that weekend. Allotment changes need the Revenue Manager's yes.</p>`},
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
<p>5 POs delivered more than 7 days ago with no receipt on file. The oldest is a plumbing supplies PO from Dec 15. Want a list to send to Purchasing?</p>`},
    {q:"Supplier bills due this week", key:"p_due", a:`
<p>Supplier bills due by Friday, sample suppliers:</p>
<div class="tbl"><table><tr><th>Supplier</th><th>Due</th><th>Amount</th></tr>
<tr><td>Meat and poultry supplier</td><td>Wed</td><td>PHP 186,400</td></tr>
<tr><td>Linen rental</td><td>Thu</td><td>PHP 92,750</td></tr>
<tr><td>Electrical contractor</td><td>Fri</td><td>PHP 132,850</td></tr></table></div>
<p>Total PHP 412,000. I only list them. Paying goes through vouchering and a named approver.</p>`}
  ],
  basil: [
    {q:"Orders waiting too long", key:"b_wait", a:`
<p>2 orders are over the 20-minute target:</p>
<ul><li>Lobby bar, table 6: 2 mango shakes, 24 min</li><li>Room service, room 1102: club sandwich, 31 min</li></ul>
<p>I told the outlet supervisors. I don't change anything in the POS myself.</p>`},
    {q:"Items marked 86 still showing", key:"b_86", a:`
<p>1 item is marked 86 (out) but still shows on the room-service menu: <b>Grilled tuna belly</b>. I've flagged it for the F&amp;B Manager to hide.</p>`},
    {q:"Breakfast covers today", key:"b_cover", a:`
<p>Breakfast so far, sample day, Mactan: <b>214 covers</b> out of 260 expected from in-house guests with breakfast.</p>
<p>The group of 12 rooms arrives tonight, so tomorrow's estimate is about 285. I'd tell the kitchen to prep for 300.</p>`},
    {q:"Top food cost items this week", key:"b_cost", a:`
<p>This week's top 3 by food cost, sample figures:</p>
<ol><li>Imported beef: PHP 48,200, up 12% on last week</li><li>Prawns: PHP 31,900</li><li>Cheese: PHP 18,600</li></ol>
<p>Beef usage went up with the Christmas buffet. Want me to ask Percy for fresh quotes?</p>`},
    {q:"Draft a BEO for Saturday's seminar", key:"b_beo", a:`
<p>Here's a draft banquet event order. It's not final until the Sales and Events head says yes.</p>
<div class="draft">BANQUET EVENT ORDER (draft)
Event: Seminar group Y, Saturday, 8:00 AM to 5:00 PM
Venue: Function room 1, classroom setup
Guests: 45 expected, final count to confirm
Food: AM snack 10:00, lunch buffet 12:00, PM snack 3:00
Kitchen note: 3 vegetarian meals
Equipment: projector, 2 microphones</div>
<p>Still missing: the <b>final guest count</b>. I've drafted a follow-up asking the client for it, for Sales and Events to send.</p>`,
     actions:[{label:"Send for Sales and Events' yes", approval:{agent:"basil", title:"BEO: Seminar group Y, Saturday", who:"Sales and Events Head", detail:"45 guests, classroom setup, lunch buffet and 2 snacks. Final guest count still to confirm; a follow-up to the client is drafted.", kind:"Event order"}}]}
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
  quinn: [
    {q:"Canvass for 50 bags of cement", key:"q_quote", a:`
<p>Canvass for 50 bags of Portland cement, delivered to the Moronimaya site (sample quotes):</p>
<div class="tbl"><table><tr><th>Supplier</th><th>Per bag</th><th>Delivery</th><th>Total</th><th>Receipt</th></tr>
<tr><td>Hardware A</td><td>265</td><td>free</td><td><b>13,250</b></td><td><span class="ok">BIR OR</span></td></tr>
<tr><td>Hardware B</td><td>255</td><td>800</td><td><b>13,550</b></td><td><span class="ok">BIR OR</span></td></tr>
<tr><td>Depot C</td><td>248</td><td>1,500</td><td><b>13,900</b></td><td><span class="flag">no BIR receipt</span></td></tr></table></div>
<p>All amounts PHP. I'd go with <b>Hardware A</b>: lowest total, free delivery and a BIR receipt. Moronimaya's purchasing head places the PO.</p>`,
     actions:[{label:"Send PO request for approval", approval:{agent:"quinn", title:"PO request: 50 bags cement, Hardware A", who:"Moronimaya Purchasing Head", detail:"PHP 13,250 delivered, BIR official receipt. 3 quotes compared.", kind:"Purchase"}}]},
    {q:"POs not delivered yet", key:"q_follow", a:`
<p>2 Moronimaya POs are past their delivery date:</p>
<ul><li>Aluminum windows, villa block B: 9 days late. The supplier promised Jan 6.</li>
<li>Tiles, 120 boxes: 3 days late, no reply yet. I drafted a follow-up for the purchasing team to send.</li></ul>`},
    {q:"Who are our usual suppliers for rebar?", key:"q_sup", a:`
<p>From Moronimaya's own supplier list (sample): 2 steel dealers in Mandaue and 1 in Talisay, all with BIR receipts. Solea's supplier list is kept separate, and I can't see it.</p>`}
  ],
  fern: [
    {q:"Today's delivery receipts", key:"fe_dr", a:`
<p>4 delivery receipts read for BW Farms today (sample):</p>
<ul><li>Layer feed, 40 sacks: matches the PO ✔</li><li>Vitamins and vaccines: matches ✔</li><li>Egg trays, 2,000 pcs: matches ✔</li>
<li>Rice hull, 1 truck: <span class="flag">no PO found</span>, sent to accounting to check</li></ul>`},
    {q:"Egg sales vs feed cost this week", key:"fe_eggs", a:`
<p>BW Farms this week, sample figures:</p>
<dl class="kv"><dt>Eggs sold</dt><dd>1,240 trays, PHP 297,600</dd><dt>Feed cost</dt><dd>PHP 186,000</dd><dt>Sales to feed</dt><dd>1.6 times</dd></dl>
<p>That's up from 1.4 last week, mostly from the holiday egg orders.</p>`},
    {q:"Deliveries with no matching PO", key:"fe_check", a:`
<p>1 delivery this week has no matching PO: the rice hull truck from today. Everything else matches. BW Farms data is kept apart from Solea's.</p>`}
  ],
  savi: [
    {q:"Project status this week", key:"sv_status", a:`
<p>Moronimaya projects, sample status:</p>
<div class="tbl"><table><tr><th>Project</th><th>Progress</th><th>Status</th></tr>
<tr><td>Villa block A</td><td>92%</td><td><span class="ok">on track</span></td></tr>
<tr><td>Villa block B</td><td>61%</td><td><span class="flag">2 weeks behind</span></td></tr>
<tr><td>Clubhouse interiors</td><td>35%</td><td><span class="ok">on track</span></td></tr></table></div>
<p>Block B waits on the aluminum windows. Quinn is chasing the supplier.</p>`, actions:[{label:"What's blocking block B?", ask:"sv_block"}]},
    {q:"Missing submissions", key:"sv_missing", a:`
<p>3 submissions are still missing:</p>
<ul><li>Electrical contractor: as-built drawings, villa block A</li><li>Plumbing contractor: pressure test report, block B</li><li>Interior fit-out: material samples for the clubhouse lounge</li></ul>
<p>I drafted reminders for the project manager to send.</p>`},
    {q:"What's blocking block B?", key:"sv_block", a:`
<p>Villa block B has 1 blocker: the aluminum windows, 9 days late. Without them, the ceiling and painting crews can't start.</p>
<p>My suggestion: move the crews to the clubhouse for a week so nobody sits idle.</p>`},
    {q:"Draft a design brief for a deluxe room", key:"sv_design", a:`
<p>Design brief draft, for the design team to refine:</p>
<div class="draft">Deluxe room refresh, 32 sqm

Mood: calm island resort, light woods and sea blues.
Bed wall: woven rattan headboard with warm indirect lighting.
Floor: light oak-look vinyl plank, easy to clean.
Bath: walk-in shower, matte white tiles, brass fixtures.
Work corner: compact desk with 2 power and 2 USB-C outlets.
Budget guide: to be set by the project head.</div>`}
  ],
  audra: [
    {q:"Possible duplicate payments", key:"au_dup", a:`
<p>1 possible duplicate in December (sample):</p>
<dl class="kv"><dt>Supplier</dt><dd>Laundry chemicals supplier</dd><dt>Amount</dt><dd>PHP 9,600, paid Dec 27 and again Dec 29</dd><dt>Invoice</dt><dd>Same invoice number on both</dd></dl>
<p>I only read and report. Accounting decides what to do.</p>`},
    {q:"Vouchers missing approvals", key:"au_gap", a:`
<p>2 December vouchers were paid with an approval missing:</p>
<ul><li>V-2291, PHP 48,000: no second signature</li><li>V-2307, PHP 12,500: approved after the check date</li></ul>`},
    {q:"Who can see Finance data?", key:"au_access", a:`
<p>I can read Accounting, Purchasing, Vouchering and Check Printing through named, read-only grants. I can't change anything, and every read is logged so the auditors can see what I looked at.</p>`}
  ],
  chester: [
    {q:"Prepare this week's check run", key:"c_run", a:`
<p>Check run prepared from approved vouchers (sample suppliers):</p>
<div class="tbl"><table><tr><th>Payee</th><th>Voucher</th><th>Amount</th></tr>
<tr><td>Meat and poultry supplier</td><td>V-2312</td><td>PHP 186,400</td></tr>
<tr><td>Linen rental</td><td>V-2315</td><td>PHP 92,750</td></tr>
<tr><td>Electrical contractor</td><td>V-2318</td><td>PHP 132,850</td></tr></table></div>
<p>I only prepare. A person approves the run and presses print.</p>`,
     actions:[{label:"Send check run for approval", approval:{agent:"chester", title:"Check run: 3 checks, PHP 412,000", who:"Finance Manager", detail:"From approved vouchers V-2312, V-2315 and V-2318. Printing happens only after approval.", kind:"Check run"}}]},
    {q:"Checks waiting to be printed", key:"c_status", a:`
<p>9 checks are prepared and waiting for approval. The oldest has waited 2 days. None have been printed.</p>`},
    {q:"How do voids work?", key:"c_void", a:`
<p>I never void a check. If a check is wrong, Accounting voids it and records the reason, and I prepare a fresh one from the corrected voucher.</p>`}
  ],
  harper: [
    {q:"Leave balance of a sample employee", key:"h_leave", a:`
<p class="muted small">Made-up employee. Real HR data stays off until the privacy review.</p>
<dl class="kv"><dt>Employee</dt><dd>Juana Halimbawa (sample)</dd><dt>Vacation leave</dt><dd>6 of 12 days left</dd><dt>Sick leave</dt><dd>9 of 12 days left</dd><dt>Pending</dt><dd>2 days, Jan 8 to 9, waiting for her manager</dd></dl>`},
    {q:"What's the dress code policy?", key:"h_policy", a:`
<p>From the sample handbook: uniforms for guest-facing staff, business casual for offices, closed shoes in kitchens and Engineering. In the live version I'd quote Solea's real handbook and link the page.</p>`},
    {q:"Onboarding checklist for a new hire", key:"h_onboard", a:`
<p>Day-one checklist (sample):</p>
<ol><li>Contract signed and 201 file opened</li><li>ID photo and uniform sizing</li><li>MIS account request sent to SoDesk</li><li>Orientation and property tour</li><li>Buddy assigned for the first week</li></ol>`}
  ],
  remy: [
    {q:"Payroll register summary, Dec 16 to 31", key:"rm_reg", a:`
<p class="muted small">Made-up figures. Real payroll data stays off until the privacy review.</p>
<dl class="kv"><dt>Employees</dt><dd>212 (sample)</dd><dt>Gross pay</dt><dd>PHP 3,180,000</dd><dt>Overtime</dt><dd>PHP 214,000</dd><dt>Net pay</dt><dd>PHP 2,640,000</dd></dl>
<p>I read the register only. Payroll staff release pay, not me.</p>`},
    {q:"Overtime above normal", key:"rm_ot", a:`
<p>2 departments ran overtime above their usual level this cutoff (sample): Kitchen at 1.8 times and Housekeeping at 1.4 times, both from the holiday occupancy.</p>`},
    {q:"When is the next cutoff?", key:"rm_cutoff", a:`
<p>Sample schedule: the Jan 1 to 15 cutoff closes Jan 15, and payday is Jan 20. Timekeeping corrections are due to Payroll by Jan 16.</p>`}
  ],
  bennie: [
    {q:"How do I add a dependent to my HMO?", key:"bn_hmo", a:`
<p>Sample steps:</p>
<ol><li>Fill in the dependent form from HR.</li><li>Attach a birth or marriage certificate.</li><li>Submit to HR by the 15th, and coverage starts the next month.</li></ol>
<p>In the live version I'd check your own HMO plan first.</p>`},
    {q:"Sample employee's contributions", key:"bn_sss", a:`
<p class="muted small">Made-up employee and amounts. Real records stay off until the privacy review.</p>
<div class="tbl"><table><tr><th>Month</th><th>SSS</th><th>PhilHealth</th><th>Pag-IBIG</th></tr>
<tr><td>Oct</td><td>posted</td><td>posted</td><td>posted</td></tr>
<tr><td>Nov</td><td>posted</td><td>posted</td><td>posted</td></tr>
<tr><td>Dec</td><td>pending</td><td>pending</td><td>posted</td></tr></table></div>`},
    {q:"Pag-IBIG loan status (sample)", key:"bn_loan", a:`
<p class="muted small">Made-up loan.</p>
<p>Juan Halimbawa's sample multi-purpose loan: 14 of 24 payments made, deducted every payday. The next deduction is on Jan 20.</p>`}
  ],
  mira: [
    {q:"Clinic visits today", key:"mi_visit", a:`
<p class="muted small">Made-up visits. Real clinic records stay off until the privacy review.</p>
<p>3 visits so far today: a headache, a minor kitchen cut that was cleaned and dressed, and a routine blood pressure check. No one was sent home.</p>`},
    {q:"Medicine running low", key:"mi_stock", a:`
<p>2 clinic items are below their reorder level (sample): paracetamol tablets and adhesive bandages. I can draft a purchase request for Purchasing.</p>`},
    {q:"Fit-to-work notes pending", key:"mi_fit", a:`
<p>1 sample staff member needs a fit-to-work note before returning tomorrow. The clinic nurse has it on today's list.</p>`}
  ],
  sodesk: [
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
  ],
  sage: [
    {q:"Write a memo for early check-in requests", key:"sg_memo", a:`
<p><span class="flag">Draft, not official yet</span></p>
<div class="draft">PROCESS MEMO (sample)
Early check-in requests
For: Front Office

Purpose
Answer every early check-in request the same way.

Steps
1. Front desk agent checks if the room type is clean and ready.
2. If ready, offer it and record the time in the guest's booking.
3. If not ready, store the bags and give the guest a ready time.
4. Shift supervisor approves any fee waiver.

If something goes wrong
Call the duty manager.

Still to confirm
The early check-in fee. I don't guess prices or policies.</div>
<p>Want any changes? When it's right, send it for sign-off: the department head first, then the final approver.</p>`,
     actions:[{label:"Send for sign-off", approval:{agent:"sage", title:"First sign-off, memo: Early check-in requests", who:"Front Office Head", detail:"First of two signatures. The memo stays a draft until the final approver signs too.", kind:"Document sign-off", runs:"Not official yet. After this signature it goes to the final approver.", next:{agent:"sage", title:"Final sign-off, memo: Early check-in requests", who:"Final approver", detail:"Second and last signature. The Front Office Head has signed.", kind:"Document sign-off", runs:"The memo becomes official and joins the reading list."}}}]},
    {q:"Onboarding manual for a front desk agent", key:"sg_onb", a:`
<p>Here's the outline I'd draft for a <b>Front Desk Agent</b> (sample):</p>
<ol><li><b>Before day one:</b> uniform, ID and system accounts, and who prepares each</li>
<li><b>First day:</b> tour, meet the team, watch two check-ins</li>
<li><b>First week:</b> check in a guest with a supervisor beside you</li>
<li><b>First month:</b> run a shift's arrivals on your own</li>
<li><b>Who to ask:</b> by position, not by phone number</li></ol>
<p>I'd ask the Front Office supervisor a few questions, one at a time, then fill it in. I don't make up steps.</p>`, actions:[{label:"See a finished memo draft", ask:"sg_memo"}]},
    {q:"Bag-o ko sa F&B. Unsa akong tun-an?", key:"sg_learn", a:`
<p>Welcome! Mao ni ang basahon sa usa ka <b>Waiter</b>, in order (sample):</p>
<ol><li>Welcome to F&amp;B: onboarding manual <span class="ok">official</span></li>
<li>Taking an order: process memo <span class="ok">official</span></li>
<li>Carrying a tray: training steps <span class="ok">official</span></li></ol>
<p>Official documents ra akong ipakita diri. Sugdi sa number 1, unya pangutan-a ko kung naay dili klaro.</p>`},
    {q:"Tell me Solea's history and milestones", key:"sg_hist", a:`
<p>I don't have Solea's history yet, and I won't guess dates. Each milestone needs a source first, like this made-up example:</p>
<dl class="kv"><dt>Milestone</dt><dd>Sample resort opens its second pool</dd><dt>Date</dt><dd>To confirm</dd><dt>Source</dt><dd>Interview or company record goes here</dd></dl>
<p>Tell me a milestone and where it comes from, and I'll draft the page for sign-off.</p>`}
  ]
};

/* Keyword routing for typed questions: first match wins. */
const KEYWORDS = [
  {re:/director brief|\bbrief\b/i, agent:"scarlett", key:"s_brief"},
  {re:/solea.*histor|histor.*solea|milestone/i, agent:"sage", key:"sg_hist"},
  {re:/tun-?an|(what|unsa).*learn|learn.*first|training|bag-o ko|i'?m new/i, agent:"sage", key:"sg_learn"},
  {re:/checklist.*(onboard|new hire)|onboard.*checklist/i, agent:"harper", key:"h_onboard"},
  {re:/onboard|new hire|new employee|manual/i, agent:"sage", key:"sg_onb"},
  {re:/\bmemo\b|\bsop\b|document (a|the|our) process|early check-?in/i, agent:"sage", key:"sg_memo"},
  {re:/\bbeos?\b|banquet|\bevent (order|follow)|follow-?\s?ups?.*\bevents?\b/i, agent:"basil", key:"b_beo"},
  {re:/egg|farm|feed|poultry|chicken/i, agent:"fern", key:"fe_eggs"},
  {re:/cement|rebar|moronimaya.*(quote|po|purchas)|canvass/i, agent:"quinn", key:"q_quote"},
  {re:/project|villa|site|design|architect|interior|blocker/i, agent:"savi", key:"sv_status"},
  {re:/audit|duplicate|missing approval/i, agent:"audra", key:"au_dup"},
  {re:/check run|cheque|checks? (to|waiting|print)|void/i, agent:"chester", key:"c_run"},
  {re:/payroll|overtime|\bot\b|cut-?off|payslip|sweldo|sahod/i, agent:"remy", key:"rm_reg"},
  {re:/sss|philhealth|pag-?ibig|hmo|dependent|benefit/i, agent:"bennie", key:"bn_hmo"},
  {re:/clinic|medicine|nurse|fit to work|sick|tambal/i, agent:"mira", key:"mi_visit"},
  {re:/\bleave\b|dress code|\bhr\b|policy|bakasyon/i, agent:"harper", key:"h_leave"},
  {re:/forecast/i, agent:"ravis", key:"r_fcst"},
  {re:/briefing|huddle|out of order/i, agent:"otto", key:"o_brief"},
  {re:/bills? due|payables|supplier bill/i, agent:"penny", key:"p_due"},
  {re:/cover|breakfast|food cost/i, agent:"basil", key:"b_cover"},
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
  {re:/print/i, agent:"sodesk", key:"f_print"},
  {re:/wifi|wi-fi|internet|network|slow/i, agent:"sodesk", key:"f_wifi"},
  {re:/ticket|computer|pc\b|laptop|password|email/i, agent:"sodesk", key:"f_sla"},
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
  quinn:{answers:18, saved:7, approvals:0, errors:0, budget:15, runs:[2,3,2,3,3,3,2], top:[["Canvass for cement",7],["POs not delivered",6]]},
  fern:{answers:15, saved:6, approvals:0, errors:0, budget:11, runs:[2,2,2,3,2,2,2], top:[["Egg sales vs feed",6],["Delivery receipts",5]]},
  savi:{answers:21, saved:5, approvals:0, errors:0, budget:24, runs:[2,3,3,4,3,3,3], top:[["Project status",9],["Missing submissions",6]]},
  audra:{answers:12, saved:4, approvals:0, errors:0, budget:9, runs:[1,2,2,2,2,2,1], top:[["Possible duplicates",5],["Vouchers missing approvals",4]]},
  chester:{answers:10, saved:6, approvals:0, errors:0, budget:6, runs:[1,1,2,2,1,2,1], top:[["Prepare check run",5],["Checks waiting",3]]},
  harper:{answers:14, saved:9, approvals:0, errors:0, budget:8, runs:[2,2,2,2,2,2,2], top:[["Leave balance",6],["Dress code",4]]},
  remy:{answers:9, saved:4, approvals:0, errors:0, budget:7, runs:[1,1,1,2,1,2,1], top:[["Register summary",4],["Next cutoff",3]]},
  bennie:{answers:16, saved:11, approvals:0, errors:0, budget:6, runs:[2,2,3,2,2,3,2], top:[["Add HMO dependent",6],["SSS contributions",5]]},
  mira:{answers:11, saved:5, approvals:0, errors:0, budget:7, runs:[1,2,2,2,1,2,1], top:[["Clinic visits today",5],["Medicine running low",3]]},
  sodesk:{answers:84, saved:52, approvals:0, errors:0, budget:28, runs:[10,12,11,14,12,13,12], top:[["Printer not printing",21],["Wi-Fi slow",17],["Password reset",14]]},
  sage:{answers:19, saved:8, approvals:0, errors:0, budget:16, runs:[2,2,3,3,3,3,3], top:[["What do I learn first?",8],["Draft a process memo",6],["Onboarding manual",4]]}
};
const DAY_LABELS = ["Tue","Wed","Thu","Fri","Sat","Sun","Mon"];
