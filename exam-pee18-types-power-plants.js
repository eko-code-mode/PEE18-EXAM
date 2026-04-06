(function () {
  "use strict";

  const MC_QUESTIONS = [
    { n: 1, q: "What is the primary function of an electric generator in a power plant?", opts: ["Convert electrical energy into mechanical energy", "Convert mechanical energy into electrical energy", "Convert thermal energy into chemical energy", "Convert nuclear energy into solar energy"] },
    { n: 2, q: "Which principle does an electric generator operate on?", opts: ["Nuclear Fission", "Thermodynamic Expansion", "Electromagnetic Induction", "Photovoltaic Effect"] },
    { n: 3, q: "In a coal-fired thermal power plant, what is the correct sequence of energy conversion?", opts: ["Steam → Coal → Turbine → Generator", "Coal → Boiler → Steam → Turbine → Generator", "Coal → Generator → Steam → Turbine", "Boiler → Coal → Generator → Steam"] },
    { n: 4, q: "What is the role of the condenser in a thermal power plant?", opts: ["Heat water to produce steam", "Increase steam pressure", "Cool steam back into water for reuse", "Regulate voltage output"] },
    { n: 5, q: "The 1200 MW Sual Coal Fired Thermal Power Plant is located in which province?", opts: ["Batangas", "Laguna", "Pangasinan", "Cavite"] },
    { n: 6, q: "In a combustion turbine (simple cycle) power plant, what directly spins the turbine?", opts: ["Steam from boiled water", "High-pressure combustion gases", "River water flow", "Wind energy"] },
    { n: 7, q: "What makes a Combined Cycle Power Plant more efficient than a simple cycle plant?", opts: ["It uses two types of coal", "It recovers waste heat from the gas turbine to generate additional steam", "It uses larger generators", "It burns fuel twice in the same chamber"] },
    { n: 8, q: "What does HRSG stand for in a combined cycle power plant?", opts: ["High-Range Steam Generator", "Heat Recovery Steam Generator", "Hydraulic Rotation Steam Generator", "High-Resistance Steam Gauge"] },
    { n: 9, q: "The 1200 MW Ilijan Combined Cycle Power Plant is fueled by what energy source?", opts: ["Coal", "Diesel", "Natural Gas", "Biomass"] },
    { n: 10, q: "In a Diesel (Internal Combustion Engine) power plant, where does combustion take place?", opts: ["Outside the engine cylinders", "In a separate boiler", "Inside the engine cylinders", "In the condenser"] },
    { n: 11, q: "Which of the following is a renewable alternative fuel that can be used in a Diesel ICE power plant?", opts: ["Natural Gas", "Coal", "Bio-Diesel", "Uranium"] },
    { n: 12, q: "The 210 MW Bauang Diesel Power Plant is located in which province?", opts: ["Batangas", "La Union", "Ilocos Sur", "Pangasinan"] },
    { n: 13, q: "In a hydroelectric power plant, what component converts the potential energy of water into kinetic energy?", opts: ["Draft Tube", "Tailrace", "Penstock", "Headpond"] },
    { n: 14, q: "Which type of hydraulic turbine is best suited for HIGH head and LOW flow conditions?", opts: ["Kaplan Turbine", "Francis Turbine", "Pelton Turbine", "Crossflow Turbine"] },
    { n: 15, q: "The Kaplan turbine is classified as what type of turbine?", opts: ["Impulse Turbine", "Reaction Turbine", "Combustion Turbine", "Steam Turbine"] },
    { n: 16, q: "Which turbine is the most widely used hydraulic turbine worldwide, handling medium head and medium flow?", opts: ["Pelton Turbine", "Kaplan Turbine", "Francis Turbine", "Darrieus Turbine"] },
    { n: 17, q: "The 388 MW Magat Hydroelectric Power Plant is located on which river?", opts: ["Pasig River", "Cagayan River", "Agno River", "Pampanga River"] },
    { n: 18, q: "A Pump Storage Power Plant primarily functions as what?", opts: ["A backup diesel generator", "A large rechargeable battery for the electrical grid", "A coal-powered peaking plant", "A run-of-river micro hydro facility"] },
    { n: 19, q: "During off-peak hours, what does a pump storage power plant do?", opts: ["Releases water to generate electricity", "Burns excess coal", "Pumps water from a low reservoir to a high reservoir", "Shuts down all generators"] },
    { n: 20, q: "The 684.6 MW Kalayaan Pump Storage Plant uses which body of water as its lower reservoir?", opts: ["Manila Bay", "Laguna de Bay", "Lake Sebu", "Taal Lake"] },
    { n: 21, q: "In a Nuclear Power Plant, what is the function of the control rods?", opts: ["Generate steam for the turbine", "Cool the condenser water", "Absorb neutrons to control the rate of nuclear fission", "Transmit electricity to the grid"] },
    { n: 22, q: "The Bataan Nuclear Power Plant was built but never operated. What is its rated capacity?", opts: ["500 MW", "750 MW", "621 MW", "900 MW"] },
    { n: 23, q: "What is the primary safety feature of a nuclear power plant that prevents radiation leakage?", opts: ["Transformer", "Control Rods", "Pressurizer", "Containment Structure"] },
    { n: 24, q: "In a nuclear power plant, what is the purpose of the Steam Generator?", opts: ["Burns uranium fuel", "Transfers heat from the radioactive primary loop to the clean secondary loop", "Cools the reactor vessel", "Regulates grid voltage"] },
    { n: 25, q: "Which type of wind turbine has its rotor shaft positioned horizontally, parallel to the ground?", opts: ["Vertical Axis Wind Turbine (VAWT)", "Darrieus Turbine", "Horizontal Axis Wind Turbine (HAWT)", "Savonius Turbine"] },
    { n: 26, q: "What is the main advantage of a Vertical Axis Wind Turbine (VAWT) over a Horizontal Axis Wind Turbine?", opts: ["Higher power output", "Can capture wind from any direction without a yaw system", "Less expensive to manufacture", "Can operate at lower altitudes only"] },
    { n: 27, q: "The 150 MW Burgos Wind Power Plant is located in which province?", opts: ["Batanes", "Ilocos Sur", "Ilocos Norte", "La Union"] },
    { n: 28, q: "What does the photovoltaic effect produce when sunlight hits a solar panel?", opts: ["AC Electricity directly", "Steam for turbines", "DC Electricity", "Thermal heat only"] },
    { n: 29, q: "In a solar PV grid-tied system, what is the function of the inverter?", opts: ["Stores energy in the battery", "Converts DC from solar panels to AC for home use", "Steps up voltage for transmission", "Measures power consumed from the grid"] },
    { n: 30, q: "The Ivanpah Solar Thermal Power Plant is located in which US state?", opts: ["Nevada", "Arizona", "Texas", "California"] },
    { n: 31, q: "What special feature of the Ivanpah Solar Thermal Plant allows it to potentially generate electricity even at night?", opts: ["Battery storage system", "Molten salt thermal storage", "Diesel backup generators", "Pump storage reservoir"] },
    { n: 32, q: "In a geothermal power plant, what is the purpose of the injection well?", opts: ["Extract hot steam from underground", "Supply cooling water to the condenser", "Return used brine to the geothermal reservoir to maintain pressure", "Pump secondary fluid to the turbine"] },
    { n: 33, q: "The Philippines is known as one of the world's top geothermal energy producers mainly because of what geological feature?", opts: ["Large river systems", "Abundant coal deposits", "Volcanic geology and geothermal activity", "High solar irradiance"] },
    { n: 34, q: "The 291.73 MW Makban Geothermal Power Plant is located in which province?", opts: ["Albay", "Laguna", "Batangas", "Cavite"] },
    { n: 35, q: "In a biomass power plant, what is the role of the boiler?", opts: ["Generate DC electricity from organic waste", "Cool the steam turbine", "Burn biomass fuel to produce steam", "Control the speed of the generator"] },
    { n: 36, q: "Which of the following is used as fuel in the 12 MW San Jose City I Power Corporation biomass plant?", opts: ["Wood chips", "Sugarcane bagasse", "Rice husk", "Corn stalks"] },
    { n: 37, q: "Which power plant type operates on the principle of the Rankine Cycle combined with the Brayton Cycle?", opts: ["Diesel Power Plant", "Combined Cycle Power Plant", "Nuclear Power Plant", "Run-of-River Plant"] },
    { n: 38, q: "In the formula P = ρgQH × η for hydroelectric power, what does Q represent?", opts: ["Quality factor", "Flow rate in m³/s", "Head in meters", "Generator efficiency"] },
    { n: 39, q: "A solar tracking system that rotates panels horizontally to follow the sun from east to west is called:", opts: ["Horizontal Tracking", "Fixed Panel", "Azimuth Tracking", "Dual-Axis Tracking"] },
    { n: 40, q: "Which of the following power plants has the LOWEST environmental impact in terms of greenhouse gas emissions during operation?", opts: ["Coal Fired Thermal Power Plant", "Diesel Power Plant", "Combustion Turbine Power Plant", "Hydroelectric Power Plant"] },
  ];

  const MC_ANSWERS = [
    "B", "C", "B", "C", "C", "B", "B", "B", "C", "C", "C", "B", "C", "C", "B", "C", "B", "B", "C", "B",
    "C", "C", "D", "B", "C", "B", "C", "C", "B", "D", "B", "C", "C", "B", "C", "C", "B", "B", "C", "D",
  ];

  const ID_QUESTIONS = [
    "I am the large pipe in a hydroelectric power plant that carries water from the reservoir down to the turbine, converting potential energy into kinetic energy.",
    "I am the only pump storage power plant in the Philippines, located in Laguna, with a capacity of 684.6 MW.",
    "I am the process by which an electric generator produces electricity — a conductor moving through a magnetic field induces an electric current.",
    "I am the type of hydraulic turbine that uses a high-velocity jet of water striking buckets on a runner. I am best used in high head, low flow conditions.",
    "I am the component in a nuclear power plant that surrounds the reactor to prevent radiation from escaping to the environment.",
    "I am the 621 MW nuclear power plant built in the Philippines that was completed but never operated due to safety concerns.",
    "I am the device in a solar PV system that converts DC electricity from solar panels into AC electricity usable by home appliances.",
    "I am the thousands of flat, sun-tracking mirrors in a concentrated solar power plant that focus sunlight onto a central tower receiver.",
    "I am the geothermal power plant located in Tiwi, Albay with a capacity of 275 MW, situated near Mayon Volcano.",
    "I am the type of wind turbine where the rotor shaft is vertical. I can capture wind from any direction without needing a yaw system.",
    "I am the component in a combined cycle power plant that captures waste heat from the gas turbine exhaust and uses it to produce steam for a secondary steam turbine.",
    "I am the 150 MW wind power plant located in Ilocos Norte, developed by EBWPC, and one of the largest wind farms in Southeast Asia.",
    "I am the well in a geothermal power plant that returns used brine back underground to maintain reservoir pressure and sustain long-term production.",
    "I am the Francis turbine component that surrounds the runner in a spiral shape, distributing water evenly around the entire circumference of the runner.",
    "I am the billing mechanism in solar energy that allows a solar panel owner to sell excess electricity back to the utility grid, reducing their monthly electric bill.",
    "I am the 1200 MW coal-fired thermal power plant located in Sual, Pangasinan — one of the largest power plants in the Philippines.",
    "I am the type of geothermal plant cycle that uses a secondary fluid with a lower boiling point (such as isopentane) when geothermal steam temperature is not high enough to directly drive turbines.",
    "I am the channel or waterway in a hydroelectric power plant that carries water away from the turbine draft tube and releases it back to the river after power generation.",
    "I am the 12 MW biomass power plant located in San Jose City, Nueva Ecija, that uses rice husk as its primary fuel.",
    "I am the adjustable vanes in a Francis turbine that control the amount and direction of water flowing into the runner, directly regulating the turbine's power output.",
  ];

  const ID_KEYS = [
    ["penstock"],
    ["kalayaan", "kalayaan pump storage", "pump storage"],
    ["electromagnetic induction"],
    ["pelton"],
    ["containment"],
    ["bataan", "bataan nuclear"],
    ["inverter"],
    ["heliostat"],
    ["tiwi"],
    ["vertical axis", "vawt"],
    ["hrsg", "heat recovery steam generator"],
    ["burgos"],
    ["injection well", "injection"],
    ["spiral case", "scroll case"],
    ["net metering", "netmetering"],
    ["sual"],
    ["binary cycle", "binary"],
    ["tailrace"],
    ["san jose", "husk biomass", "rice husk"],
    ["guide vane", "wicket gate", "wicket gates"],
  ];

  const ID_OFFICIAL = [
    "Penstock",
    "Kalayaan Pump Storage Plant",
    "Electromagnetic Induction",
    "Pelton Turbine",
    "Containment Structure",
    "Bataan Nuclear Power Plant",
    "Inverter",
    "Heliostats",
    "Tiwi Geothermal Power Plant",
    "Vertical Axis Wind Turbine (VAWT)",
    "Heat Recovery Steam Generator (HRSG)",
    "Burgos Wind Power Plant",
    "Injection Well",
    "Spiral Case",
    "Net Metering",
    "Sual Coal Fired Thermal Power Plant",
    "Binary Cycle",
    "Tailrace",
    "San Jose City I Power Corporation Husk Biomass",
    "Guide Vanes (Wicket Gates)",
  ];

  const ENUM_PROMPTS = [
    { n: 1, text: "Enumerate 5 types of power plants discussed in the lesson." },
    { n: 2, text: "Enumerate 5 key components found in a Hydroelectric Power Plant (as shown in the diagram)." },
    { n: 3, text: "Enumerate 5 Philippine power plants mentioned in the lesson along with their type (name — type)." },
    { n: 4, text: "Enumerate 5 renewable energy sources used in power generation as discussed in the lesson." },
    { n: 5, text: "Enumerate 5 key components of a Nuclear Power Plant and state the function of each." },
  ];

  const ENUM_KEY_HTML = [
    "<p><strong>1. Five types:</strong> Coal fired thermal; hydroelectric; nuclear; geothermal; solar. (Also: wind, diesel, biomass, combined cycle.)</p>",
    "<p><strong>2. Hydro components:</strong> Penstock; turbine; generator; draft tube; tailrace. (Also: headpond, intake, transformer.)</p>",
    "<p><strong>3. Philippine plants:</strong> e.g. Sual — coal thermal; Ilijan — combined cycle (natural gas); Magat — hydro; Kalayaan — pump storage; Makban — geothermal (or other valid pairs from the lesson).</p>",
    "<p><strong>4. Renewables:</strong> Hydroelectric (water); solar; wind; geothermal; biomass.</p>",
    "<p><strong>5. Nuclear components:</strong> Reactor vessel — contains fuel, fission; control rods — absorb neutrons; steam generator — primary to secondary heat; turbine — steam to mechanical; containment — radiation barrier.</p>",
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
      .replace(/[.,;:₱]/g, "")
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
      ta.setAttribute("rows", "6");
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
    luck.textContent = "Good luck on your examination! Study well and you've got this!";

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
      "). Part III is not auto-graded — compare with the answer key.";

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
