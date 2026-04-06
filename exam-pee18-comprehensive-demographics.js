(function () {
  "use strict";

  const MC_QUESTIONS = [
    { n: 1, q: "What is the study of human populations — their size, composition, and distribution across space?", opts: ["Geography", "Demography", "Sociology", "Anthropology"] },
    { n: 2, q: "Which of the following are considered the \"Big Three\" of demography?", opts: ["Population, Economy, Geography", "Births, Deaths, Migration", "Growth, Decline, Stability", "Urban, Rural, Suburban"] },
    { n: 3, q: "According to the IMF 2020 data presented in the lecture, the economy of the Philippines is the world's _____ largest economy by nominal GDP.", opts: ["13th", "21st", "31st", "41st"] },
    { n: 4, q: "Which government agency is primarily responsible for providing census data and population statistics in the Philippines?", opts: ["Department of Energy", "National Economic Development Authority", "Philippine Statistics Authority", "Banko Sentral ng Pilipinas"] },
    { n: 5, q: "Power plants are considered long-term investments because they have a long _____ period.", opts: ["Operation", "Gestation", "Depreciation", "Amortization"] },
    { n: 6, q: "Which of the following is the best benchmark for forecasting residential electricity demand?", opts: ["GDP growth rate", "Industrial output", "Population data", "Geographic area"] },
    { n: 7, q: "Geography, in the context of power plant planning, is an indicator of:", opts: ["Population growth rate", "Residential electricity demand", "Market distribution networks and indigenous energy sources", "Industrial and commercial demand drivers"] },
    { n: 8, q: "Which data source provides information about the wholesale electricity spot market in the Philippines?", opts: ["National Electrification Administration", "Philippine Electricity Market Corporation", "Banko Sentral ng Pilipinas", "Department of Energy"] },
    { n: 9, q: "Based on the Population Census of Guimaras, what was the population in the year 2015?", opts: ["162,943", "151,238", "174,613", "141,450"] },
    { n: 10, q: "In the Guimaras demographic data, the average household size in 2015 was:", opts: ["5.142", "4.699", "4.589", "4.296"] },
    { n: 11, q: "What was the coincident peak demand registered by GUIMELCO for its captive customers in May 2016?", opts: ["5.87 MW", "6.69 MW", "7.65 MW", "10.75 MW"] },
    { n: 12, q: "The forecasted Average Annual Growth Rate (AAGR) of peak demand for GUIMELCO's captive customers in the planning horizon is:", opts: ["1.33%", "2.50%", "4.40%", "5.69%"] },
    { n: 13, q: "In the Guimaras Forecast Model, the formula for computing the number of households is:", opts: ["Household = Population × Average Household Size", "Household = Population + Average Household Size", "Household = Population ÷ Average Household Size", "Household = Population − Average Household Size"] },
    { n: 14, q: "How many total hours are there in one year, as used in the kW demand formula?", opts: ["8,640", "8,760", "8,520", "9,000"] },
    { n: 15, q: "The formula for computing kW Demand in the Guimaras Forecast Model is:", opts: ["kW Demand = Annual Sales × 8760 × %LF", "kW Demand = (Annual Sales ÷ %LF) × 8760", "kW Demand = (Annual Sales ÷ 8760) ÷ %LF", "kW Demand = Annual Sales ÷ (8760 + %LF)"] },
    { n: 16, q: "In the context of supply-demand patterns, PEAK LOAD is considered a _____ characteristic.", opts: ["Power plant supplier operation", "Customer consumption", "Investment cost", "Plant factor"] },
    { n: 17, q: "The Load Factor measures:", opts: ["The efficient use of available installed capacity", "The basis of investment cost incurred to provide service", "The efficient use of capacity provided to customers", "The maximum demand a power plant can generate"] },
    { n: 18, q: "A typical 24-hour load curve shows that electricity demand is:", opts: ["Constant throughout the day", "Highest at midnight and lowest at noon", "Variable every hour throughout the day", "Only high during business hours"] },
    { n: 19, q: "Based on the typical 24-hour load curve shown in the lecture, demand generally reaches its LOWEST point at approximately what hour?", opts: ["Hour 1", "Hour 6", "Hour 12", "Hour 18"] },
    { n: 20, q: "What key observation was noted about the one-month hourly load curve?", opts: ["Each day has a completely different load pattern", "Demand is constant throughout the month", "Same pattern but different magnitudes", "Seasonal patterns dominate the curve"] },
    { n: 21, q: "In the 365-day hourly load curve, which of the following observations is correct?", opts: ["Demand is random and unpredictable throughout the year", "Seasonal patterns can be seen across all 8,760 hours", "Demand is highest in the rainy season", "Load curves are identical every day of the year"] },
    { n: 22, q: "What is the key difference between a Load Curve and a Load Duration Curve?", opts: ["Load Curve uses MW while Load Duration Curve uses MWh", "Load Curve is time-based while Load Duration Curve arranges demand from highest to lowest", "Load Duration Curve shows seasonal patterns while Load Curve does not", "Load Curve is used for annual data while Load Duration Curve is for daily data"] },
    { n: 23, q: "In a Load Duration Curve, the x-axis represents:", opts: ["Power demand in MW", "Energy consumed in MWh", "Duration or number of hours a demand level is met or exceeded", "Time of day in chronological order"] },
    { n: 24, q: "What does the area under the Load Duration Curve represent?", opts: ["Peak demand in MW", "Total energy consumed in MWh", "Load Factor percentage", "Plant capacity in MW"] },
    { n: 25, q: "In the Load Duration Curve data table, the PEAK demand recorded was:", opts: ["5,203 MW", "6,569 MW", "7,813 MW", "8,000 MW"] },
    { n: 26, q: "What is the BASE LOAD in the context of a Load Duration Curve?", opts: ["The highest demand level that occurs only once", "The demand level that is exceeded during peak hours", "The minimum demand level that exists 100% of the time", "The average demand level throughout the year"] },
    { n: 27, q: "Which market segment commands the CHEAPEST electricity rates?", opts: ["Peak Load", "Mid-Merit Load", "Base Load", "Intermediate Load"] },
    { n: 28, q: "Which market segment is considered the MOST EXPENSIVE in terms of electricity rates?", opts: ["Base Load", "Intermediate Load", "Mid-Merit Load", "Peak to Mid-Merit Load"] },
    { n: 29, q: "Based on the Guimaras segmentation, what is the overall load factor of the Guimaras system?", opts: ["85.04%", "73.01%", "70.36%", "47.96%"] },
    { n: 30, q: "In the Guimaras segmentation, the TOTAL DEMAND for the 2028 forecast is:", opts: ["6.69 MW", "8.76 MW", "10.75 MW", "12.00 MW"] },
    { n: 31, q: "What type of power plant generates dependable power continuously and runs 24/7 throughout the year?", opts: ["Peaking Plant", "Intermediate Plant", "Base Load Plant", "Diesel Plant"] },
    { n: 32, q: "Which of the following is an example of a Base Load Power Plant in the Philippines?", opts: ["Magat Hydroelectric Power Plant", "Subic Diesel Power Plant", "Sual Coal-fired Power Plant", "CBK Hydroelectric Power Plant"] },
    { n: 33, q: "Peaking plants are characterized by being:", opts: ["Cheap to operate and running 24/7", "Very expensive to operate and only running during peak demand", "Moderate in cost and filling demand gaps", "Running at 85% load factor continuously"] },
    { n: 34, q: "Which of the following power plants is an example of a Philippine PEAKING plant?", opts: ["Pagbilao Coal-fired Power Plant", "Sta. Rita Natural Gas-fired Plant", "Leyte Geothermal Power Plant", "CBK Hydroelectric Power Plant"] },
    { n: 35, q: "Intermediate Load Plants are characterized by:", opts: ["Running 24/7 at the lowest possible cost", "Filling the gap between base load and peaking plants", "Starting up instantly during demand spikes", "Producing no greenhouse gas emissions"] },
    { n: 36, q: "Which type of fuel is most commonly used by Intermediate Load Plants in the Philippines?", opts: ["Coal", "Oil/Diesel", "Natural Gas", "Geothermal"] },
    { n: 37, q: "In the Luzon Segmentation (2016), the total peak demand of the Luzon grid was:", opts: ["8,232 MW", "9,679 MW", "4,957 MW", "3,654 MW"] },
    { n: 38, q: "The overall Load Factor of the Luzon grid in 2016 was:", opts: ["85.01%", "73.01%", "70.36%", "56.64%"] },
    { n: 39, q: "Which principle in market segmentation states that a power supplier with a greater market share should receive the lowest electricity rates?", opts: ["Higher load factors get lower rates", "Peak to mid-merit load is most expensive", "The greater market share should get lowest rates", "Base load commands cheapest rates"] },
    { n: 40, q: "In the Guimaras Forecast Model, the Load Factor used to compute kW Demand was:", opts: ["70.36%", "85.04%", "47.96%", "100.00%"] },
  ];

  const MC_ANSWERS = [
    "B", "B", "C", "C", "B", "C", "C", "B", "C", "D", "B", "C", "C", "B", "C", "B", "C", "C", "B", "C",
    "B", "B", "C", "B", "C", "C", "C", "D", "C", "C", "C", "C", "B", "D", "B", "C", "B", "B", "C", "C",
  ];

  const ID_QUESTIONS = [
    "It is the scientific study of human populations — their size, composition, and distribution across space, and the process through which populations change.",
    "These are the \"Big Three\" factors of demography that jointly produce population stability or change.",
    "This Philippine government agency is the primary source of census data, population counts, and household statistics.",
    "This type of graph plots electricity demand in chronological order — showing when peaks and valleys occur throughout the day or year.",
    "This curve rearranges electricity demand data from highest to lowest, regardless of when the demand occurred, and is the primary tool for power plant market segmentation.",
    "This is the minimum level of electricity demand that exists 100% of the time and must be served continuously around the clock.",
    "This ratio measures the efficient use of the capacity provided to customers, calculated as average load divided by peak load.",
    "This ratio, from the supplier's perspective, measures the efficient use of a power plant's available installed capacity.",
    "This type of power plant runs continuously 24/7 at low cost and is designed to serve the minimum demand that never goes away.",
    "This type of power plant provides electricity only during peak demand periods, can start up quickly, but is very expensive to operate.",
    "This type of power plant fills the gap between base load and peaking plants, runs more efficiently than peaking plants, and typically uses natural gas.",
    "This is the total number of hours in one year, used as the denominator when converting annual energy sales (MWh) to power demand (kW).",
    "This Philippine electric cooperative serves the franchise area of Guimaras and registered a coincident peak demand of 6.69 MW in May 2016.",
    "In the forecast model, this variable is computed by dividing the population by the average household size, and it serves as a key input for estimating residential electricity demand.",
    "This is the term for the demand level that occurs only during certain hours of the day — above base load but below peak load — and is served by intermediate/mid-merit power plants.",
    "This Philippine market operator manages the wholesale electricity spot market and is one of the key data sources for power plant planning.",
    "This is the process of dividing the Load Duration Curve into distinct demand segments — base load, intermediate, and peak — for the purpose of pricing and power plant selection.",
    "In the Guimaras Forecast Model, this value (expressed as a percentage) represents how efficiently the electrical system's peak demand capacity is being utilized over time.",
    "This 1,294 MW coal-fired power plant in the Philippines is cited as an example of a base load plant.",
    "This is the type of energy source found in the municipalities of Taysan and Talisay in Guimaras, with potential capacities of 8.0 MW and 12.0 MW respectively, identified as a potential renewable energy resource.",
  ];

  const ID_KEYS = [
    ["demography"],
    ["births", "deaths", "migration"],
    ["philippine statistics authority", "psa"],
    ["load curve"],
    ["load duration curve", "ldc"],
    ["base load"],
    ["load factor"],
    ["plant factor"],
    ["base load plant", "baseload"],
    ["peaking plant", "peaker"],
    ["intermediate", "mid merit", "mid-merit"],
    ["8760", "8,760"],
    ["guimelco", "guimaras electric cooperative"],
    ["number of households", "households"],
    ["intermediate load", "mid merit load", "mid-merit"],
    ["philippine electricity market corporation", "pemc"],
    ["market segmentation"],
    ["load factor", "47.96", "4796", "%lf"],
    ["sual", "coal"],
    ["mini hydro", "hydroelectric", "hydro"],
  ];

  const ID_OFFICIAL = [
    "Demography",
    "Births, Deaths, and Migration",
    "Philippine Statistics Authority (PSA)",
    "Load Curve",
    "Load Duration Curve (LDC)",
    "Base Load",
    "Load Factor",
    "Plant Factor",
    "Base Load Plant",
    "Peaking Plant",
    "Intermediate (Mid-Merit) Load Plant",
    "8,760 hours",
    "GUIMELCO (Guimaras Electric Cooperative)",
    "Number of Households",
    "Intermediate Load / Mid-Merit Load",
    "Philippine Electricity Market Corporation (PEMC)",
    "Market Segmentation",
    "Load Factor (%LF) — 47.96%",
    "Sual Coal-fired Power Plant",
    "Mini Hydro (Hydroelectric)",
  ];

  const ENUM_PROMPTS = [
    { n: 1, text: "Enumerate any FIVE (5) data sources used for power plant planning and demand forecasting in the Philippines as discussed in the lecture." },
    { n: 2, text: "Enumerate the FIVE (5) key formulas or variables used in the Guimaras Demand Forecast Model (state the formula or describe what each variable computes)." },
    { n: 3, text: "Enumerate FIVE (5) demographic indicators recorded by the Philippine Statistics Authority (PSA) for Guimaras as shown in the lecture." },
    { n: 4, text: "Enumerate the THREE (3) types of power plants based on market segmentation and give TWO (2) characteristics for each. (Format: Plant Type — Characteristic 1, Characteristic 2.)" },
    { n: 5, text: "Enumerate FIVE (5) key principles of market segmentation related to electricity pricing and load factors as discussed in the Guimaras and Luzon segmentation slides." },
  ];

  const ENUM_KEY_HTML = [
    "<p><strong>1. Data sources:</strong> Department of Energy (Philippines); PSA; NEA; PEMC; NEDA. (Also: USDOE-EIA-World Bank-ADB, BSP, IEMOP, electric utility websites, LGU websites.)</p>",
    "<p><strong>2. Guimaras model:</strong> Household = Population ÷ Avg. household size; kWh res/mo formula; Annual Sales = 12 × kWh res/mo × (Total Sales MWh ÷ Res Sales MWh); kW Demand = (Annual Sales ÷ 8760) ÷ %LF; %LF = Average Load ÷ Peak Load × 100%.</p>",
    "<p><strong>3. PSA indicators (Guimaras):</strong> Total population; number of households; average household size; annual population growth rate; sex ratio. (Also: urban/rural, male/female, household population.)</p>",
    "<p><strong>4. Plant types + characteristics:</strong> Base load — 24/7, lowest cost / serves minimum demand. Peaking — peak hours only, expensive / quick start, oil or hydro. Intermediate — between base and peak, more efficient than peaking, often natural gas.</p>",
    "<p><strong>5. Segmentation pricing principles:</strong> Base load cheapest rates; peak to mid-merit most expensive; higher load factors → lower rates; lower load factor → higher rates; greater market share → lower rates.</p>",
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
    luck.textContent =
      "Good luck on your exam! Review the Load Duration Curve concepts and the three types of power plants especially — those are heavily tested!";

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
