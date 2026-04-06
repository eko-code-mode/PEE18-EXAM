(function () {
  "use strict";

  const MC_QUESTIONS = [
    { n: 1, q: "Power Plant Engineering is best defined as:", opts: ["The science of generating electricity from nuclear sources", "The art of designing and installing a generating plant for maximum return on investment", "The study of electrical distribution systems", "The process of converting solar energy to electricity"] },
    { n: 2, q: "A power plant is a station that converts which of the following into electrical energy?", opts: ["Kinetic, potential, and thermal energy only", "Mechanical, chemical, and/or nuclear energy", "Solar, wind, and tidal energy only", "Chemical and biological energy"] },
    { n: 3, q: "Which type of thermal power plant uses ipil-ipil wood as fuel?", opts: ["Coal Fired", "Oil Fired Steam", "Dendro", "Geothermal"] },
    { n: 4, q: "A Nuclear Steam power plant generates electricity using heat from:", opts: ["Solar radiation", "Combustion of uranium", "Fission process of nuclear fuel", "Geothermal steam"] },
    { n: 5, q: "Which type of power plant uses the earth's natural underground steam from magma?", opts: ["Solar Steam", "Geothermal", "Nuclear Steam", "Gas Turbine"] },
    { n: 6, q: "A Solar or Photovoltaic Plant converts solar energy into:", opts: ["AC electricity directly", "Steam then electricity", "DC electricity through chemical conversion", "Mechanical energy then electricity"] },
    { n: 7, q: "In a Reaction Turbine, the water pressure before entering the runner is:", opts: ["Fully converted into velocity", "Partly converted into velocity", "Not converted at all", "Doubled in pressure"] },
    { n: 8, q: "In an Impulse Turbine, the water pressure before entering the runner is:", opts: ["Partly converted into velocity", "Not converted at all", "Entirely converted into velocity", "Maintained as pressure throughout"] },
    { n: 9, q: "Which type of hydraulic turbine is best described as having cup/bucket-shaped blades hit by a high-speed water jet?", opts: ["Francis", "Kaplan", "Propeller", "Pelton"] },
    { n: 10, q: "The Francis turbine belongs to which category of hydraulic turbine?", opts: ["Impulse Turbine", "Reaction Turbine", "Crossflow Turbine", "Axial Turbine"] },
    { n: 11, q: "Which type of hydroelectric plant uses a large reservoir to maintain constant power output throughout the year?", opts: ["Run-of-River Plant", "Pumped Storage Plant", "Plant with Storage Capacity", "Base Load Plant"] },
    { n: 12, q: "A Pumped Storage Plant generates energy during:", opts: ["Off-peak periods using pumped water", "Peak demand periods using water pumped during off-peak hours", "Rainy seasons only", "Periods of low water flow"] },
    { n: 13, q: "A Diesel Power Plant uses what type of prime mover?", opts: ["Steam Turbine", "Hydraulic Turbine", "Internal Combustion Engine", "Gas Turbine"] },
    { n: 14, q: "Which type of power plant (as to use) operates continuously to meet normal system load requirements?", opts: ["Peaking Plant", "Regulating Plant", "Reserve Plant", "Base Load Plant"] },
    { n: 15, q: "A Spinning Reserve is best described as:", opts: ["Units kept cold but ready for service", "Units at operating temperature but not producing", "Generating capacity already connected to the bus and ready to take load", "Capacity in actual service in excess of peak load"] },
    { n: 16, q: "Which reserve type is maintained at operating temperature and ready for service but NOT currently generating?", opts: ["Cold Reserve", "Spinning Reserve", "Hot Reserve", "Operating Reserve"] },
    { n: 17, q: "Demand is defined as:", opts: ["The maximum load ever recorded on the power station", "The load at the receiving terminals averaged over a specified time interval", "The total connected load of all consumers", "The rated capacity of all generators"] },
    { n: 18, q: "The difference between Capacity and Capability is:", opts: ["Capacity is the maximum load; Capability is the rated load", "Capacity is the rated load; Capability is the maximum load under specified conditions", "They mean the same thing", "Capacity is for generators; Capability is for transformers"] },
    { n: 19, q: "The Connected Load (CL) is:", opts: ["The average load during peak hours", "The maximum demand of the system", "The sum of continuous ratings of all equipment connected to the supply", "The load that coincides with maximum demand"] },
    { n: 20, q: "The formula for Demand Factor is:", opts: ["DF = AL / MD", "DF = MD / CL", "DF = CL / MD", "DF = ΣMD / Simultaneous MD"] },
    { n: 21, q: "The Demand Factor value is always:", opts: ["Greater than 1", "Equal to 1", "Less than or equal to 1", "Greater than or equal to 1"] },
    { n: 22, q: "Diversity Factor is the ratio of:", opts: ["Average load to maximum demand", "Sum of individual maximum demands to simultaneous maximum demand", "Maximum demand to connected load", "Actual energy to maximum possible energy"] },
    { n: 23, q: "A high Diversity Factor indicates that:", opts: ["All loads peak at the same time", "The system is overloaded", "Individual loads peak at different times, reducing system stress", "The plant is running at full capacity"] },
    { n: 24, q: "Load Factor (LF) is calculated as:", opts: ["LF = MD / AL", "LF = AL / CL", "LF = AL / MD", "LF = MD / CL"] },
    { n: 25, q: "A Load Factor of 1.0 (or 100%) means:", opts: ["The plant is not being used efficiently", "The plant runs at maximum demand all the time", "The average load is zero", "The plant is overloaded"] },
    { n: 26, q: "Capacity Factor is equal to:", opts: ["LF × DF", "UF × LF", "UF × DF", "AL × MD"] },
    { n: 27, q: "Plant Use Factor (PUF) is the ratio of:", opts: ["Energy generated to plant capacity times period hours", "Energy generated to plant capacity times hours of operation", "Maximum demand to connected load", "Average load to maximum demand"] },
    { n: 28, q: "Utilization Factor (UF) is defined as:", opts: ["Average load divided by generator capacity", "Maximum generator demand divided by generator capacity", "Energy generated divided by total capacity", "Connected load divided by maximum demand"] },
    { n: 29, q: "The Operating (Service) Factor can also be defined as:", opts: ["Ratio of period hours to service hours", "Ratio of service hours to period hours", "Ratio of maximum demand to average load", "Ratio of connected load to capacity"] },
    { n: 30, q: "Plant Ratio uses how many hours per year in its calculation?", opts: ["8,000 hours", "8,500 hours", "8,760 hours", "9,000 hours"] },
    { n: 31, q: "Connected Load Factor is the product of:", opts: ["UF and CF", "LF and DF", "LF and UF", "DF and CF"] },
    { n: 32, q: "In the economics of power generation, which cost element depends on the SIZE of the enterprise?", opts: ["Energy Element", "Customer Element", "Fixed Element", "Investor's Profit"] },
    { n: 33, q: "Fuel, labor for operation, and maintenance during operation are all part of which cost element?", opts: ["Fixed Element", "Customer Element", "Investor's Element", "Energy Element"] },
    { n: 34, q: "The franchise period for electric distribution utilities is:", opts: ["25 years", "30 years", "40 years", "50 years"] },
    { n: 35, q: "In Block Rate Tariff, successive blocks of energy are charged at:", opts: ["Increasing rates", "The same rate", "Progressively reduced rates", "The maximum demand rate"] },
    { n: 36, q: "In Power Factor Tariff, what is the value of Fk when the power factor is between 80.1% and 85.0%?", opts: ["0.95", "0.99", "1.0", "1.05"] },
    { n: 37, q: "If a consumer's power factor is LOWER than 80.1%, what happens to their electric bill?", opts: ["It decreases", "It stays the same", "It increases (penalty applies)", "It is waived"] },
    { n: 38, q: "The Three Part Tariff is also known as:", opts: ["Two Charge Rate", "Doherty Rate", "Block Rate", "Flat Rate"] },
    { n: 39, q: "Which component in a hydraulic turbine system controls the amount of water entering the runner?", opts: ["Surge Chamber", "Draft Tube", "Wicket Gates", "Scroll Case"] },
    { n: 40, q: "The Surge Chamber in a hydroelectric system serves what purpose?", opts: ["Directs water into the runner", "Absorbs pressure surges in the penstock", "Controls turbine speed", "Releases excess steam"] },
  ];

  const MC_ANSWERS = [
    "B", "B", "C", "C", "B", "C", "B", "C", "D", "B", "C", "B", "C", "D", "C", "C", "B", "B", "C", "B", "C", "B", "C", "C", "B", "B", "B", "B", "B", "C", "B", "C", "D", "D", "C", "C", "C", "B", "C", "B",
  ];

  const ID_QUESTIONS = [
    "It is the largest demand of load recorded on a power station during a given period of time.",
    "A hydraulic turbine type where the runner has adjustable blades and is suitable for variable water flow conditions.",
    "The type of reserve where units are already connected to the bus and rotating, ready to instantly take on load.",
    "It is the ratio of the sum of individual maximum demands to the simultaneous maximum demand on the power station.",
    "The type of tariff where a fixed charge is based on maximum demand and a running charge based on energy consumed.",
    "This type of hydroelectric plant generates power during high-demand periods using water that was pumped into a reservoir during off-peak hours.",
    "It is the cost element in electric rate making that depends on the number of customers served.",
    "The type of turbine where water pressure is entirely converted into velocity before hitting the runner, and the runner spins freely in air.",
    "The ratio of the average load to the maximum demand during a given period.",
    "It is the pipe or channel that carries pressurized water from the reservoir down to the turbine nozzle or inlet.",
    "The type of plant that is normally operated only during peak load periods to supplement the base load plant.",
    "Energy supplied during designated periods of relatively HIGH system demand.",
    "The type of tariff where different consumer types are charged at different but uniform rates, commonly used for domestic purposes.",
    "It is the component in a hydraulic turbine that automatically regulates the speed of the turbine.",
    "The ratio of actual energy produced to the maximum possible energy that could have been produced, also equal to UF × LF.",
    "The sum of all continuous ratings of all utilization equipment in a consumer's premises connected to the supply system.",
    "The type of reserve kept in operable condition but NOT at operating temperature and not available for immediate loading.",
    "The type of tariff where total charge is split into three components, also called the \"Doherty Rate.\"",
    "It is the difference between the sum of individual maximum demands and the combined simultaneous maximum demand.",
    "The channel or structure that carries away water after it has passed through the turbine runner.",
  ];

  const ID_KEYS = [
    ["maximum demand", "peak load", "md"],
    ["kaplan", "kaplan turbine"],
    ["spinning reserve"],
    ["diversity factor"],
    ["two part tariff", "two-part tariff", "two part rate"],
    ["pumped storage", "pumped storage plant"],
    ["customer element"],
    ["impulse turbine"],
    ["load factor", "lf"],
    ["penstock"],
    ["peaking plant", "peaking"],
    ["on peak energy", "on-peak energy", "on peak"],
    ["flat rate tariff", "flat rate"],
    ["governor"],
    ["capacity factor", "cf"],
    ["connected load", "cl"],
    ["cold reserve"],
    ["three part tariff", "three-part tariff", "doherty rate", "doherty"],
    ["load diversity"],
    ["tailrace", "draft tube"],
  ];

  const ID_OFFICIAL = [
    "Maximum Demand / Peak Load (MD)",
    "Kaplan Turbine",
    "Spinning Reserve",
    "Diversity Factor",
    "Two Part Tariff",
    "Pumped Storage Plant",
    "Customer Element",
    "Impulse Turbine",
    "Load Factor (LF)",
    "Penstock",
    "Peaking Plant",
    "On Peak Energy",
    "Flat Rate Tariff",
    "Governor",
    "Capacity Factor (CF)",
    "Connected Load (CL)",
    "Cold Reserve",
    "Three Part Tariff",
    "Load Diversity",
    "Tailrace / Draft Tube",
  ];

  const ENUM_PROMPTS = [
    { n: 1, text: "Give any 5 subtypes of Thermal Power Plant (as to energy source). (List up to 5.)" },
    { n: 2, text: "Enumerate the 4 types of Plant Reserves. (Give all 4.)" },
    { n: 3, text: "Give any 5 components of a hydraulic turbine system." },
    { n: 4, text: "Enumerate the 4 elements that make up the cost of electric energy to consumers (Electric Rate Elements)." },
    { n: 5, text: "Give any 5 types of Tariff used in power generation economics." },
    { n: 6, text: "Enumerate the 3 types of Hydroelectric Power Plant." },
    { n: 7, text: "Give any 5 of the 27 Definition of Terms covered in this lesson (term name only)." },
    { n: 8, text: "Enumerate the 4 types of Power Plant as to USE." },
    { n: 9, text: "Give any 5 items included under the Fixed Element of electric rate making." },
    { n: 10, text: "Enumerate any 5 of the Rate Making consumer classifications." },
  ];

  const ENUM_KEY_HTML = [
    "<p><strong>1.</strong> Any 5 of: Oil Fired Steam, Coal Fired, Dendro, Nuclear Steam, Gas Turbine, Geothermal, Solar Steam</p>",
    "<p><strong>2.</strong> Cold Reserve, Operating Reserve, Hot Reserve, Spinning Reserve</p>",
    "<p><strong>3.</strong> Any 5 of: By Pass Valve, Scroll Case, Guided Vanes, Wicket Gates, Operating Ring, Governor, Runner and Cone, Draft Tube, Surge Chamber, Penstock, Tailrace Tunnel, Vacuum Valves, Diffuser Tripod</p>",
    "<p><strong>4.</strong> Fixed Element, Energy Element, Customer Element, Investor's Profit / Return on Investment</p>",
    "<p><strong>5.</strong> Any 5 of: Uniform Rate Tariff, Flat Rate Tariff, Block Rate Tariff, Two Part Tariff, Maximum Demand Tariff, Power Factor Tariff, Three Part Tariff</p>",
    "<p><strong>6.</strong> Run-of-River, Plant with Storage Capacity, Pumped Storage Plant</p>",
    "<p><strong>7.</strong> Any 5 of the 27 terms: Demand, Capacity, Capability, Net Capability, Maximum Demand, Minimum Demand, Connected Load, Average Load, Load Diversity, Coincident Demand, Noncoincident Demand, Ratchet Demand, Seasonal Diversity, Off Peak Energy, On Peak Energy, Demand Factor, Diversity Factor, Coincidence Factor, Load Factor, Capacity Factor, Plant Use Factor, Utilization Factor, Operating Plant Factor, Operating Load Factor, Operating Factor, Plant Ratio, Connected Load Factor</p>",
    "<p><strong>8.</strong> Base Load Plant, Peaking Plant, Regulating Plant, Reserve/Standby Plant</p>",
    "<p><strong>9.</strong> Any 5 of: Power plant and building structure, Primary distribution lines and substations, Management and administrative staff, Depreciation, General maintenance (whether operating or not)</p>",
    "<p><strong>10.</strong> Any 5 of: Domestic Consumer, Industrial Consumer, Public Utilities, Public Institution, Commercial Consumer</p>",
  ];

  const LETTERS = ["A", "B", "C", "D"];

  function normalize(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/['’]/g, "'")
      .replace(/\//g, " ")
      .replace(/\+/g, " ")
      .replace(/-/g, " ")
      .replace(/[()[\]]/g, "")
      .replace(/\s+/g, " ")
      .replace(/[.,;:]/g, "")
      .trim();
  }

  function idMatches(input, acceptedList) {
    const n = normalize(input);
    if (!n) return false;
    return acceptedList.some(function (acc) {
      const a = normalize(acc);
      if (n === a) return true;
      if (a.length >= 2 && a.length <= 3) {
        return n === a;
      }
      if (a.length >= 4 && (n.includes(a) || a.includes(n))) return true;
      return false;
    });
  }

  function applyMcItemGlow(qnum) {
    const idx = MC_QUESTIONS.findIndex(function (q) {
      return q.n === qnum;
    });
    if (idx < 0) return;
    const block = document.querySelector('.mc-item[data-q="' + qnum + '"]');
    if (!block) return;
    block.classList.remove("answer-correct", "answer-incorrect");
    const selected = document.querySelector('input[name="mc_' + qnum + '"]:checked');
    if (!selected) return;
    const ok = selected.value === MC_ANSWERS[idx];
    block.classList.add(ok ? "answer-correct" : "answer-incorrect");
  }

  function applyIdItemGlow(idNum) {
    const idx = idNum - 1;
    if (idx < 0 || idx >= ID_KEYS.length) return;
    const block = document.querySelector('.id-item[data-id="' + idNum + '"]');
    const input = document.getElementById("id_" + idNum);
    if (!block || !input) return;
    block.classList.remove("answer-correct", "answer-incorrect");
    if (!String(input.value).trim()) return;
    const ok = idMatches(input.value, ID_KEYS[idx]);
    block.classList.add(ok ? "answer-correct" : "answer-incorrect");
  }

  function renderMC() {
    const container = document.getElementById("mc-container");
    const frag = document.createDocumentFragment();
    MC_QUESTIONS.forEach(function (item) {
      const wrap = document.createElement("div");
      wrap.className = "mc-item";
      wrap.setAttribute("data-q", String(item.n));
      const stem = document.createElement("p");
      stem.className = "mc-stem";
      stem.textContent = item.n + ". " + item.q;
      const opts = document.createElement("div");
      opts.className = "mc-options";
      item.opts.forEach(function (text, oi) {
        const lab = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "mc_" + item.n;
        radio.value = LETTERS[oi];
        const span = document.createElement("span");
        span.textContent = LETTERS[oi] + ") " + text;
        radio.addEventListener("change", function () {
          applyMcItemGlow(item.n);
        });
        lab.appendChild(radio);
        lab.appendChild(span);
        opts.appendChild(lab);
      });
      wrap.appendChild(stem);
      wrap.appendChild(opts);
      frag.appendChild(wrap);
    });
    container.appendChild(frag);
  }

  function renderID() {
    const container = document.getElementById("id-container");
    const frag = document.createDocumentFragment();
    ID_QUESTIONS.forEach(function (text, i) {
      const num = i + 1;
      const wrap = document.createElement("div");
      wrap.className = "id-item";
      wrap.setAttribute("data-id", String(num));
      const lab = document.createElement("label");
      lab.setAttribute("for", "id_" + num);
      lab.textContent = num + ". " + text;
      const input = document.createElement("input");
      input.type = "text";
      input.name = "id_" + num;
      input.id = "id_" + num;
      input.setAttribute("autocomplete", "off");
      input.addEventListener("input", function () {
        applyIdItemGlow(num);
      });
      wrap.appendChild(lab);
      wrap.appendChild(input);
      frag.appendChild(wrap);
    });
    container.appendChild(frag);
  }

  function renderEnum() {
    const container = document.getElementById("enum-container");
    if (!container) return;
    const frag = document.createDocumentFragment();
    ENUM_PROMPTS.forEach(function (item) {
      const wrap = document.createElement("div");
      wrap.className = "enum-item";
      wrap.setAttribute("data-enum", String(item.n));
      const lab = document.createElement("label");
      lab.setAttribute("for", "enum_" + item.n);
      lab.textContent = item.n + ". " + item.text;
      const ta = document.createElement("textarea");
      ta.id = "enum_" + item.n;
      ta.name = "enum_" + item.n;
      ta.setAttribute("rows", "5");
      ta.setAttribute("spellcheck", "true");
      wrap.appendChild(lab);
      wrap.appendChild(ta);
      frag.appendChild(wrap);
    });
    container.appendChild(frag);
  }

  function renderAnswerKey() {
    const el = document.getElementById("answer-key-content");
    const mcTitle = document.createElement("p");
    mcTitle.innerHTML = "<strong>Part I — Multiple Choice</strong>";
    const mcTable = document.createElement("table");
    const thead = document.createElement("thead");
    thead.innerHTML = "<tr><th>No.</th><th>Answer</th><th>No.</th><th>Answer</th></tr>";
    mcTable.appendChild(thead);
    const tbody = document.createElement("tbody");
    for (let row = 0; row < 20; row++) {
      const i = row;
      const j = row + 20;
      const tr = document.createElement("tr");
      const li1 = LETTERS.indexOf(MC_ANSWERS[i]);
      const li2 = LETTERS.indexOf(MC_ANSWERS[j]);
      const t1 = li1 >= 0 ? MC_QUESTIONS[i].opts[li1] : MC_ANSWERS[i];
      const t2 = li2 >= 0 ? MC_QUESTIONS[j].opts[li2] : MC_ANSWERS[j];
      tr.innerHTML =
        "<td>" +
        (i + 1) +
        "</td><td>" +
        MC_ANSWERS[i] +
        " — " +
        escapeHtml(t1) +
        "</td><td>" +
        (j + 1) +
        "</td><td>" +
        MC_ANSWERS[j] +
        " — " +
        escapeHtml(t2) +
        "</td>";
      tbody.appendChild(tr);
    }
    mcTable.appendChild(tbody);

    const idTitle = document.createElement("p");
    idTitle.innerHTML = "<strong>Part II — Identification</strong>";
    idTitle.style.marginTop = "1.25rem";
    const idTable = document.createElement("table");
    const idThead = document.createElement("thead");
    idThead.innerHTML = "<tr><th>No.</th><th>Answer</th></tr>";
    idTable.appendChild(idThead);
    const idTbody = document.createElement("tbody");
    ID_OFFICIAL.forEach(function (ans, i) {
      const tr = document.createElement("tr");
      tr.innerHTML = "<td>" + (i + 1) + "</td><td>" + escapeHtml(ans) + "</td>";
      idTbody.appendChild(tr);
    });
    idTable.appendChild(idTbody);

    const enumTitle = document.createElement("p");
    enumTitle.innerHTML = "<strong>Part III — Enumeration</strong>";
    enumTitle.style.marginTop = "1.25rem";
    const enumWrap = document.createElement("div");
    enumWrap.className = "key-enum-answers";
    enumWrap.innerHTML = ENUM_KEY_HTML.join("");

    const luck = document.createElement("p");
    luck.className = "footer-note";
    luck.style.marginTop = "1.25rem";
    luck.textContent = "Good luck sa exam!";

    el.innerHTML = "";
    el.appendChild(mcTitle);
    el.appendChild(mcTable);
    el.appendChild(idTitle);
    el.appendChild(idTable);
    el.appendChild(enumTitle);
    el.appendChild(enumWrap);
    el.appendChild(luck);
  }

  function clearAnswerGlows() {
    document.querySelectorAll(".mc-item.answer-correct, .mc-item.answer-incorrect").forEach(function (el) {
      el.classList.remove("answer-correct", "answer-incorrect");
    });
    document.querySelectorAll(".id-item.answer-correct, .id-item.answer-incorrect").forEach(function (el) {
      el.classList.remove("answer-correct", "answer-incorrect");
    });
  }

  function grade() {
    clearAnswerGlows();

    let mcCorrect = 0;
    const mcRows = [];
    MC_QUESTIONS.forEach(function (item, i) {
      const name = "mc_" + item.n;
      const selected = document.querySelector('input[name="' + name + '"]:checked');
      const user = selected ? selected.value : "—";
      const correct = MC_ANSWERS[i];
      const ok = user === correct;
      if (ok) mcCorrect++;
      mcRows.push({ num: item.n, user: user, correct: correct, ok: ok });
    });

    let idCorrect = 0;
    const idRows = [];
    for (let i = 0; i < ID_QUESTIONS.length; i++) {
      const input = document.getElementById("id_" + (i + 1));
      const raw = input ? input.value : "";
      const ok = idMatches(raw, ID_KEYS[i]);
      if (ok) idCorrect++;
      idRows.push({ num: i + 1, user: raw.trim() || "—", ok: ok, official: ID_OFFICIAL[i] });
    }

    const totalMC = MC_QUESTIONS.length;
    const totalID = ID_QUESTIONS.length;
    const total = totalMC + totalID;
    const score = mcCorrect + idCorrect;

    const summary = document.getElementById("results-summary");
    summary.textContent =
      "Score: " +
      score +
      " / " +
      total +
      " (Part I: " +
      mcCorrect +
      "/" +
      totalMC +
      "; Part II: " +
      idCorrect +
      "/" +
      totalID +
      "). Part III is not auto-graded — check your lists against the answer key.";

    const detail = document.getElementById("results-detail");
    let html = "<h3>Part I detail</h3><table><thead><tr><th>#</th><th>Your answer</th><th>Key</th></tr></thead><tbody>";
    mcRows.forEach(function (r) {
      const cls = r.ok ? "correct" : "incorrect";
      html += "<tr class='" + cls + "'><td>" + r.num + "</td><td>" + r.user + "</td><td>" + r.correct + "</td></tr>";
    });
    html += "</tbody></table>";

    html += "<h3>Part II detail</h3><table><thead><tr><th>#</th><th>Your answer</th><th>Status</th></tr></thead><tbody>";
    idRows.forEach(function (r) {
      const cls = r.ok ? "correct" : "incorrect";
      html +=
        "<tr class='" +
        cls +
        "'><td>" +
        r.num +
        "</td><td>" +
        escapeHtml(r.user) +
        "</td><td>" +
        (r.ok ? "Correct" : "Incorrect — key: " + escapeHtml(r.official)) +
        "</td></tr>";
    });
    html += "</tbody></table>";
    detail.innerHTML = html;

    mcRows.forEach(function (r) {
      const block = document.querySelector('.mc-item[data-q="' + r.num + '"]');
      if (block) {
        block.classList.add(r.ok ? "answer-correct" : "answer-incorrect");
      }
    });
    idRows.forEach(function (r) {
      const block = document.querySelector('.id-item[data-id="' + r.num + '"]');
      if (block) {
        block.classList.add(r.ok ? "answer-correct" : "answer-incorrect");
      }
    });

    document.getElementById("results-panel").classList.remove("hidden");
    document.getElementById("results-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function escapeHtml(t) {
    const div = document.createElement("div");
    div.textContent = t;
    return div.innerHTML;
  }

  function init() {
    renderMC();
    renderID();
    renderEnum();
    renderAnswerKey();

    const today = new Date().toISOString().slice(0, 10);
    const dateInput = document.getElementById("exam_date");
    if (dateInput) dateInput.value = today;

    document.getElementById("exam-form").addEventListener("submit", function (e) {
      e.preventDefault();
      grade();
    });

    document.getElementById("btn-reset").addEventListener("click", function () {
      if (!confirm("Clear all answers? This cannot be undone.")) return;
      clearAnswerGlows();
      document.getElementById("exam-form").reset();
      document.getElementById("results-panel").classList.add("hidden");
      if (dateInput) dateInput.value = today;
    });

    document.getElementById("btn-print").addEventListener("click", function () {
      window.print();
    });

    document.getElementById("btn-toggle-key").addEventListener("click", function () {
      const key = document.getElementById("answer-key-content");
      const hidden = key.classList.toggle("hidden");
      this.textContent = hidden ? "Show Answer Key" : "Hide Answer Key";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
