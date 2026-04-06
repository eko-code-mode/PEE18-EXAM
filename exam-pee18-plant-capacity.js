(function () {
  "use strict";

  const MC_QUESTIONS = [
    { n: 1, q: "Which type of analysis provides information about available resources in an area such as water, wind, and solar irradiance to help determine the appropriate plant technology?", opts: ["Load Analysis", "Geographical Analysis", "Demand Forecasting", "Resource Adequacy Test"] },
    { n: 2, q: "A power plant located near an area with volcanoes and hot springs is most suitable for which technology?", opts: ["Solar", "Biomass", "Geothermal", "Hydroelectric"] },
    { n: 3, q: "Which resource availability is the primary consideration when planning a hydroelectric power plant?", opts: ["Feedstock availability", "Wind resource", "Water resource", "Solar irradiance"] },
    { n: 4, q: "Availability of ports in a location is most important for which type of power plant?", opts: ["Geothermal", "Wind", "Hydroelectric", "Fuel-based plants (coal, gas, oil)"] },
    { n: 5, q: "Which of the following best describes a base load plant?", opts: ["Operates only during peak demand hours", "Adjusts output frequently throughout the day", "Runs continuously over extended periods at low cost", "Has short startup time and can shut down multiple times a day"] },
    { n: 6, q: "Geothermal power plants are typically classified as base load plants because:", opts: ["They have short startup times", "Their fuel supply is not fully controllable", "They only operate during daytime", "They are the cheapest to build"] },
    { n: 7, q: "Which plant type is also known as a \"load following plant\"?", opts: ["Base load plant", "Peaking plant", "Intermediate or mid-merit plant", "Renewable plant"] },
    { n: 8, q: "A peaking plant is characterized by all of the following EXCEPT:", opts: ["Short startup time", "Operates only during peak demand hours", "Can start and shut down multiple times a day", "Runs continuously with long starting time requirements"] },
    { n: 9, q: "In a weekly demand profile diagram, which zone is represented by the large flat area at the bottom that remains constant throughout the week?", opts: ["Peak load", "Reserve margin", "Intermediate load", "Base load"] },
    { n: 10, q: "The reserve margin in a power system refers to:", opts: ["The energy stored in batteries", "The gap between total available capacity and the highest peak demand", "The average demand during nighttime", "The minimum demand served by base load plants"] },
    { n: 11, q: "What is a Load Duration Curve (LDC)?", opts: ["A chart showing demand over 24 hours in chronological order", "A chart showing hourly demand arranged in descending order of magnitude", "A chart showing weekly demand from Sunday to Saturday", "A chart showing monthly energy consumption for the year"] },
    { n: 12, q: "The Load Duration Curve (LDC) can only be plotted if you have:", opts: ["Only the peak demand data for the year", "Hourly demand data for the full year", "Daily demand data for one month", "Weekly demand data for one quarter"] },
    { n: 13, q: "On a Load Duration Curve, the left side (near 0 hours) represents:", opts: ["The lowest demand of the year", "The average demand of the year", "The highest demand (peak) of the year", "The base load level"] },
    { n: 14, q: "The area under the Load Duration Curve is equal to:", opts: ["Plant capacity in MW", "Total energy consumed in a year in MWh", "Reserve margin of the system", "Capacity factor of the plant"] },
    { n: 15, q: "If you have hourly demand data for one full year, how many Daily Load Curves (DLCs) can you plot?", opts: ["1", "2", "3", "4"] },
    { n: 16, q: "The three Daily Load Curves that can be generated from one year of hourly data represent:", opts: ["Morning, afternoon, and evening demand", "Weekday, weekend, and holiday demand", "Peak demand day, average demand day, and lowest demand day", "Base, intermediate, and peak load days"] },
    { n: 17, q: "Pro-rating in demand forecasting means:", opts: ["Using the exact same historical data without modification", "Proportionally scaling forecasted demand based on a known ratio", "Removing outliers from the dataset", "Averaging all hourly demand values"] },
    { n: 18, q: "In the LDC-based plant allocation, which plants are assigned to the flat bottom portion of the curve?", opts: ["Peaking plants (P1, P2)", "Mid-merit plants (M1, M2, M3)", "Base load plants (B1, B2)", "Solar plants only"] },
    { n: 19, q: "The Availability Factor of a power plant is computed as:", opts: ["Energy generated ÷ Maximum possible energy", "Hours the plant is available ÷ Total hours in a year", "Actual demand served ÷ Plant capacity", "Capital cost ÷ Annual energy generation"] },
    { n: 20, q: "A plant that is available for 8,322 hours out of 8,760 hours in a year has an Availability Factor of approximately:", opts: ["85%", "90%", "95%", "100%"] },
    { n: 21, q: "The Availability Factor accounts for which two types of plant downtime?", opts: ["Startup time and shutdown time", "Planned maintenance and forced outages", "Peak hours and off-peak hours", "Capital cost and fuel cost"] },
    { n: 22, q: "The Initial Plant Capacity Factor is computed as:", opts: ["Annuity of Capital Cost ÷ Billing Determinant", "Area under the LDC ÷ Area of the rectangle", "Total energy served ÷ Plant life in years", "Hours in operation × Plant capacity"] },
    { n: 23, q: "In the resource adequacy chart, the system is considered adequate when:", opts: ["The demand curve exceeds all capacity lines", "The demand curve stays below the total capacity lines at all hours", "Only base load plants can meet the demand", "The reserve margin is zero"] },
    { n: 24, q: "The Plant Capacity Factor formula is:", opts: ["MW Capacity × 8,760 ÷ Energy Served", "Energy Served in a Year ÷ (MW Capacity × 8,760)", "Availability Factor × Plant Life", "Capital Cost ÷ Annual O&M Cost"] },
    { n: 25, q: "A peaking plant with 500 MW capacity served 438,000 MWh in a year. What is its capacity factor?", opts: ["5%", "10%", "15%", "20%"] },
    { n: 26, q: "In the energy served computation table, the energy served by P1 at a specific hour is calculated as:", opts: ["P1 cumulative value + M1 cumulative value", "P1 cumulative value − M1 cumulative value", "Demand × P1 capacity", "P2 cumulative value − P1 cumulative value"] },
    { n: 27, q: "From the sample table in the lecture, at Hour 11, P1's cumulative value is 11,400 and M1's is 10,400. What is P1's energy served at Hour 11?", opts: ["21,800 MWh", "778 MWh", "1,000 MWh", "12,178 MWh"] },
    { n: 28, q: "Why must caution be exercised when using solar as a peaking or intermediate plant?", opts: ["Solar plants are too expensive to build", "Solar is limited to daytime hours only and cannot operate at night", "Solar plants have very long startup times", "Solar cannot be connected to the grid"] },
    { n: 29, q: "When only limited demand data is available (not a full year), which DLC should be used to determine plant capacity?", opts: ["Average demand DLC", "Lowest demand DLC", "Peak demand DLC", "Any of the three DLCs"] },
    { n: 30, q: "When weights are assigned to the three DLCs to estimate annual energy, what must the sum of all weights equal?", opts: ["8,760", "365", "100%", "24"] },
    { n: 31, q: "Which of the following is NOT listed as data needed for Rates Design?", opts: ["Plant Capacity", "Availability Factor", "Geographic coordinates of the plant", "Cost of Capital"] },
    { n: 32, q: "The Fuel Cost using the Heat Rate methodology is computed as:", opts: ["Plant Capacity × Hours in Operation", "Heat Rate × Fuel Cost per MMBTU", "Capital Cost × Cost of Capital", "O&M Cost ÷ Billing Determinant"] },
    { n: 33, q: "The Annuity of Capital Cost represents:", opts: ["The total interest paid over the plant's lifetime", "The annual payment needed to recover the capital cost over the plant's life", "The monthly fuel expenditure of the plant", "The depreciation rate of equipment per year"] },
    { n: 34, q: "In the sample rates design computation, the Actual Billing Determinant (1,061,055,000 kWh) considers which factor?", opts: ["Reserve margin", "Plant life", "Capacity factor", "Fuel cost"] },
    { n: 35, q: "The Capacity Cost (₱/kWh) in rates design is computed as:", opts: ["Total O&M Expenses ÷ Actual Billing Determinant", "Annuity of Capital Cost ÷ Actual Billing Determinant", "Total Variable Cost ÷ Actual Billing Determinant", "Capital Cost ÷ Plant Life"] },
    { n: 36, q: "Based on the sample computation in the lecture, the Reasonable Cost of Generation is:", opts: ["₱2.9160/kWh", "₱5.0112/kWh", "₱7.2844/kWh", "₱4.3684/kWh"] },
    { n: 37, q: "The Reasonable Cost of Generation is the sum of:", opts: ["Capital Cost + Fuel Cost + Plant Life", "Capacity Cost + O&M Cost + Variable Cost", "Availability Factor + Capacity Factor + Plant Life", "Annuity + O&M + Reserve Margin"] },
    { n: 38, q: "Which optimization strategy involves ensuring that reserve is sufficient even if the largest unit goes down?", opts: ["Maximizing low-cost fuel technologies", "Choosing cheaper alternative technologies", "Optimizing total plant capacity while maintaining adequate reserve", "Reducing the number of peaking plants"] },
    { n: 39, q: "Which of the following correctly describes the relationship between a plant's capacity factor and its cost of generation?", opts: ["Higher capacity factor always means higher generation cost", "A higher capacity factor spreads capital cost over more kWh, reducing cost per kWh", "Capacity factor has no effect on generation cost", "Lower capacity factor means lower fuel cost per kWh"] },
    { n: 40, q: "The No. of Hours in Operation Yearly in the sample computation is derived from:", opts: ["Maximum Hours × Capacity Factor", "Maximum Hours × Availability Factor", "Plant Life × 365", "Billing Determinant ÷ Plant Capacity"] },
  ];

  const MC_ANSWERS = [
    "B", "C", "C", "D", "C", "B", "C", "D", "D", "B",
    "B", "B", "C", "B", "C", "C", "B", "C", "B", "C",
    "B", "B", "B", "B", "B", "B", "C", "B", "C", "C",
    "C", "B", "B", "C", "B", "C", "B", "C", "B", "B",
  ];

  const ID_QUESTIONS = [
    "This type of analysis studies the physical characteristics of a location — such as water resources, wind, solar irradiance, and volcanic activity — to determine the most appropriate power plant technology for that area.",
    "A power plant that runs continuously over extended periods, serves the minimum constant demand of the grid, is not economical to shut down, and produces efficient power at low cost.",
    "The type of plant that adjusts its power output frequently during the day and is also known as a load following plant.",
    "A power plant that operates only during times of peak demand, has short startup time, and is capable of starting and shutting down multiple times per day.",
    "A chart that shows hourly load data for an entire year arranged in descending order of magnitude, regardless of the time of occurrence.",
    "A chart that shows electricity demand plotted on an hour-by-hour basis over a 24-hour period for a specific day.",
    "The ratio of the number of hours a plant is available in a year to the total number of hours in a year, considering both planned maintenance and forced outages.",
    "The ratio computed as the area under the LDC divided by the area of the rectangle formed by the plant's MW capacity and 8,760 hours.",
    "The buffer capacity that exists between the total available generation capacity and the highest peak demand in the system.",
    "The process of checking whether the total capacity of all plants in a system can meet the electricity demand at every hour of the day.",
    "The formula used to calculate Plant Capacity Factor using generated energy in a year.",
    "The process of proportionally scaling forecasted peak demand to obtain hourly demand values when only limited historical data is available.",
    "The total number of kilowatt-hours generated by a plant in a year, used as the denominator in calculating the different components of the generation rate.",
    "The annual payment computed to recover the total capital cost of a power plant over its useful life, taking into account the cost of capital and plant life.",
    "The component of the generation rate (₱/kWh) computed by dividing the annuity of capital cost by the actual billing determinant.",
    "The method of computing fuel cost per kWh by multiplying the heat rate by the fuel cost per MMBTU.",
    "The component of the generation rate that covers annual expenses for operating and maintaining the power plant, including general and administrative expenses.",
    "The final computed generation rate in the lecture's sample problem, representing the sum of capacity cost, O&M cost, and variable cost.",
    "The limitation of solar power plants that makes them unsuitable as a standalone solution for peaking or intermediate plants that must operate during nighttime hours.",
    "When full-year hourly demand data is unavailable, this approach assigns percentage weights to the peak, average, and lowest DLCs to estimate annual energy distribution.",
  ];

  const ID_KEYS = [
    ["geographical analysis"],
    ["base load plant", "baseload"],
    ["intermediate plant", "mid merit", "mid-merit", "load following"],
    ["peaking plant", "peaker"],
    ["load duration curve", "ldc"],
    ["daily load curve", "dlc"],
    ["availability factor"],
    ["initial plant capacity factor", "initial capacity factor"],
    ["reserve margin"],
    ["resource adequacy", "supply adequacy", "adequacy test"],
    ["plant capacity factor", "energy served", "mw capacity", "8760", "8,760"],
    ["pro rating", "prorating", "pro-rating"],
    ["actual billing determinant", "billing determinant"],
    ["annuity of capital cost", "capital cost annuity"],
    ["capacity cost"],
    ["heat rate", "fuel cost methodology", "mmbtu", "methodology conversion"],
    ["o&m", "om cost", "operation and maintenance"],
    ["7.2844", "reasonable cost of generation", "72844"],
    ["daytime", "day time", "cannot generate at night", "night", "solar is limited"],
    ["weighted dlc", "weighted daily load", "assigning weights"],
  ];

  const ID_OFFICIAL = [
    "Geographical Analysis",
    "Base Load Plant",
    "Intermediate / Mid-Merit Plant (Load Following Plant)",
    "Peaking Plant",
    "Load Duration Curve (LDC)",
    "Daily Load Curve (DLC)",
    "Availability Factor",
    "Initial Plant Capacity Factor",
    "Reserve Margin",
    "Resource (Supply) Adequacy Test",
    "Plant Capacity Factor = Energy Served in a Year ÷ (MW Capacity × 8,760)",
    "Pro-rating",
    "Actual Billing Determinant",
    "Annuity of Capital Cost",
    "Capacity Cost (₱/kWh)",
    "Fuel Cost Methodology Conversion",
    "O&M Cost (₱/kWh)",
    "₱7.2844/kWh (Reasonable Cost of Generation)",
    "Solar is limited to daytime hours only (cannot generate at night)",
    "Weighted DLC Method (assigning weights to peak, average, and lowest DLCs)",
  ];

  const ENUM_PROMPTS = [
    { n: 1, text: "Enumerate any 5 resources identified through Geographical Analysis and their corresponding suitable power plant technologies." },
    { n: 2, text: "Enumerate the 5 data categories needed for Rates Design as discussed in the lecture." },
    { n: 3, text: "Enumerate the 5 characteristics of a Base Load Plant as stated in the lecture." },
    { n: 4, text: "Enumerate the 3 components of the Reasonable Cost of Generation and provide the ₱/kWh value of each from the sample computation. (List all 3, total as 4th, formula as 5th.)" },
    { n: 5, text: "Enumerate the 5 steps or considerations when determining plant capacity when full-year hourly demand data is NOT available, as outlined in the lecture." },
  ];

  const ENUM_KEY_HTML = [
    "<p><strong>1. Resources and plant technologies:</strong> Water resource → Hydroelectric; Feedstock → Biomass; High irradiance → Solar; Ports → Fuel-based (coal/gas/oil); Volcanoes/hot springs → Geothermal. (Alternative: wind resource → Wind Farm.)</p>",
    "<p><strong>2. Data for Rates Design:</strong> (1) Plant-related technical info (capacity, availability factor, capacity factor, plant life); (2) Capital cost; (3) Cost of capital; (4) O&amp;M cost; (5) Fuel and other variable cost.</p>",
    "<p><strong>3. Base load plant characteristics:</strong> Runs continuously over extended periods; caters base demand; long starting time; fuel supply not fully controllable; not economical to shut down / efficient low-cost power.</p>",
    "<p><strong>4. Reasonable cost of generation:</strong> Capacity Cost = ₱2.9160/kWh; O&amp;M = ₱2.0952/kWh; Variable = ₱2.2732/kWh; Total = ₱7.2844/kWh; Formula = Capacity Cost + O&amp;M Cost + Variable Cost.</p>",
    "<p><strong>5. Without full-year data:</strong> Generate peak, average, and lowest DLCs; use peak DLC for plant capacity; determine capacity factor using the three DLCs; assign weights summing to 100%; justify weights with a similar demand profile.</p>",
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
    const note25 = document.createElement("p");
    note25.className = "key-note";
    note25.style.marginTop = "0.35rem";
    note25.innerHTML =
      "<strong>Solution for item 25:</strong> Capacity Factor = 438,000 ÷ (500 × 8,760) = 10% → <strong>B</strong>.";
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
    luck.textContent = "Good luck sa exam Jericho!";

    el.innerHTML = "";
    el.appendChild(mcTitle);
    el.appendChild(note25);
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
