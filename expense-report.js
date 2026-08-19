function moneyOrDash(v) { return v ? esc(v) : "&mdash;"; }

function dataTable(title, headers, rows, rowRenderer, emptyColSpan) {
  const rowsHtml = rows.length
    ? rows.map(rowRenderer).join("")
    : `<tr><td class="empty-row" colspan="${emptyColSpan}">No entries submitted for this category.</td></tr>`;
  return `
    <h2 class="section-title">${title}</h2>
    <table class="data-table">
      <thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>`;
}

function prescriptionBlock(d) {
  return dataTable(
    "Prescription Drugs",
    ["Drug Name", "Prescription Date", "Date Purchased", "Healthcare Provider Name", "Paid Amount"],
    d.prescriptionDrugs,
    (r) => `<tr><td>${esc(r.drug)}</td><td>${esc(r.prescriptionDate)}</td><td>${esc(r.datePurchased)}</td><td>${esc(r.provider)}</td><td>${moneyOrDash(r.amount)}</td></tr>`,
    5
  );
}

function otcBlock(d) {
  return dataTable(
    "Over-the-Counter Drugs",
    ["Drug Name", "Date Purchased", "Paid Amount", "Seller's Name", "Reason for Purchasing"],
    d.otcDrugs,
    (r) => `<tr><td>${esc(r.drug)}</td><td>${esc(r.datePurchased)}</td><td>${moneyOrDash(r.amount)}</td><td>${esc(r.seller)}</td><td>${esc(r.reason)}</td></tr>`,
    5
  );
}

function suppliesBlock(d) {
  return dataTable(
    "Bandages, Braces or Other Medical Supplies",
    ["Item Purchased", "Date Purchased", "Was this Prescribed?", "Healthcare Provider Name", "Paid Amount", "Seller's Name"],
    d.supplies,
    (r) => `<tr><td>${esc(r.item)}</td><td>${esc(r.datePurchased)}</td><td>${r.prescribed ? "Yes" : "No"}</td><td>${esc(r.provider) || "&mdash;"}</td><td>${moneyOrDash(r.amount)}</td><td>${esc(r.seller)}</td></tr>`,
    6
  );
}

function parkingBlock(d) {
  return dataTable(
    "Parking for Medical Appointments",
    ["Address of Healthcare Provider/Medical Facility", "Date", "Paid Amount", "Meter Used?", "Meter Number"],
    d.parking,
    (r) => `<tr><td>${esc(r.address)}</td><td>${esc(r.date)}</td><td>${moneyOrDash(r.amount)}</td><td>${r.meterUsed ? "Yes" : "No"}</td><td>${esc(r.meterNumber) || "&mdash;"}</td></tr>`,
    5
  );
}

function mileageBlock(d) {
  return `
    <h2 class="section-title">Mileage to Medical Appointments</h2>
    <p class="note-star" style="margin-bottom:8px;">The WCB will generally reimburse only those transportation costs which are in excess of costs that would be incurred by the worker while travelling to and from work.</p>
    <table class="data-table">
      <thead><tr><th>Appointment Date</th><th>Address of Healthcare Provider/Medical Facility</th><th>Address of Workplace</th><th>Number of km (Round Trip)</th></tr></thead>
      <tbody>
        ${d.mileage.length
          ? d.mileage.map((r) => `<tr><td>${esc(r.date)}</td><td>${esc(r.providerAddress)}</td><td>${esc(r.workplaceAddress)}</td><td>${esc(r.km)}</td></tr>`).join("")
          : `<tr><td class="empty-row" colspan="4">No entries submitted for this category.</td></tr>`}
      </tbody>
    </table>`;
}

function busTaxiBlock(d) {
  return `
    <h2 class="section-title">Bus or Taxi Fare for Medical Appointments<sup>*</sup></h2>
    <p class="note-star">*Note: Pre-approval is required from your WCB representative to claim taxi fare(s).</p>
    <table class="data-table">
      <thead><tr><th>Appointment Date</th><th>Address of Starting Point</th><th>Address of Healthcare Provider/Medical Facility</th><th>Bus or Taxi</th><th>Total Fare Paid</th></tr></thead>
      <tbody>
        ${d.busTaxi.length
          ? d.busTaxi.map((r) => `<tr><td>${esc(r.date)}</td><td>${esc(r.start) || "&mdash;"}</td><td>${esc(r.destination)}</td><td>${esc(r.mode)}</td><td>${moneyOrDash(r.fare)}</td></tr>`).join("")
          : `<tr><td class="empty-row" colspan="5">No entries submitted for this category.</td></tr>`}
      </tbody>
    </table>`;
}

function privacyBlock() {
  return `
    <div class="privacy-line">
      <span class="chk on"></span>
      I understand that the <a href="#">Privacy Notice</a> applies to the personal information collected in this document.
    </div>`;
}

function docHeaderHtmlExpense(d) {
  return `
    <div class="doc-header">
      <div class="brand">
        <img src="assets/wcb-logo.svg" alt="Workers Compensation Board of Manitoba logo">
        <div class="addr">
          333 Broadway<br>
          Winnipeg, MB R3C 4W3<br>
          Phone: (204) 954-4321<br>
          Toll Free: 1-855-954-4321<br>
          wcb.mb.ca
        </div>
      </div>
      <div class="titleblock">
        <h1>Medical &amp; Travel Expense Request</h1>
        <span class="claim-box">Claim No. ${esc(d.claimNo)}</span>
      </div>
    </div>`;
}

function docFooterHtmlExpense(d, pageIndex, pageCount) {
  return `
    <div class="doc-footer">
      <div>Worker App ID: ${esc(d.workerAppId)}</div>
      <div class="page-num">
        Submitted: ${esc(d.submittedAt)}<br>
        Page ${pageIndex} of ${pageCount}
      </div>
    </div>`;
}

function renderExpenseReport(d) {
  const container = document.getElementById("report-root");
  container.innerHTML = "";

  const blocks = [
    { html: prescriptionBlock(d), weight: weighOfTable(d.prescriptionDrugs.length) + 30 },
    { html: otcBlock(d), weight: weighOfTable(d.otcDrugs.length) + 30 },
    { html: suppliesBlock(d), weight: weighOfTable(d.supplies.length) + 30 },
    { html: parkingBlock(d), weight: weighOfTable(d.parking.length) + 30 },
    { html: mileageBlock(d), weight: weighOfTable(d.mileage.length) + 60 },
    { html: busTaxiBlock(d), weight: weighOfTable(d.busTaxi.length) + 60, breakBefore: true },
    { html: privacyBlock(), weight: 50 }
  ];

  const pages = layoutBlocks(blocks);
  const pageCount = pages.length;

  const introLine = `<div class="intro-line"><span class="name">${esc(d.workerName)}</span> requested reimbursement for the following medical and/or travel expenses:</div>`;

  pages.forEach((pageBlocks, i) => {
    const pageIndex = i + 1;
    const pageEl = document.createElement("div");
    pageEl.className = "page";
    pageEl.innerHTML = `
      ${docHeaderHtmlExpense(d)}
      ${pageIndex === 1 ? introLine : `<div class="continued-tag">(continued)</div>`}
      <div class="page-body">${pageBlocks.join("")}</div>
      ${docFooterHtmlExpense(d, pageIndex, pageCount)}
    `;
    container.appendChild(pageEl);
  });
}

function initExpenseReportPage() {
  const select = document.getElementById("dataset-select");
  Object.entries(expenseDataSets).forEach(([key, val]) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = val.label;
    select.appendChild(opt);
  });

  function refresh() {
    const key = select.value;
    renderExpenseReport(expenseDataSets[key]);
  }

  select.addEventListener("change", refresh);
  document.getElementById("refresh-btn").addEventListener("click", refresh);
  refresh();
}

document.addEventListener("DOMContentLoaded", initExpenseReportPage);
