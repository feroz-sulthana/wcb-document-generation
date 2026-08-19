function docHeaderHtml(d, titleText, extraBadge) {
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
        <h1>${titleText}</h1>
        <span class="claim-box">Claim No. ${esc(d.claimNo)}</span>
        ${extraBadge ? `<span class="wp-box">${extraBadge}</span>` : ""}
      </div>
    </div>`;
}

function docFooterHtml(d, pageIndex, pageCount) {
  return `
    <div class="doc-footer">
      <div>Worker App ID: ${esc(d.workerAppId)}</div>
      <div class="page-num">
        Submitted: ${esc(d.submittedAt)}<br>
        Page ${pageIndex} of ${pageCount}
      </div>
    </div>`;
}

function returnToWorkBlock(d) {
  const opts = [
    ["notMissed", "I have not missed time from work"],
    ["notReturned", "I have not returned to work"],
    ["returned", "I returned to work on:"]
  ];
  const choices = opts.map(([key, label]) => {
    const on = d.returnToWork === key;
    let extra = "";
    if (key === "returned") {
      extra = `<div><span class="underline-field">${on ? esc(d.returnDate) : "&nbsp;"}</span><span class="field-caption">Date</span></div>`;
    }
    return `<div class="choice">${checkbox(on)}<div>${label}${extra}</div></div>`;
  }).join("");

  return `
    <h2 class="section-title">Return to Work</h2>
    <div class="box">
      <div class="label">Select one:</div>
      <div class="choice-row">${choices}</div>
    </div>`;
}

function workTypeBlock(d) {
  const opts = [
    ["fullRegular", "Full duties, regular hours"],
    ["fullReduced", "Full duties, reduced hours"],
    ["modifiedRegular", "Modified duties, regular hours"],
    ["modifiedReduced", "Modified duties, reduced hours"]
  ];
  const choices = opts.map(([key, label]) => `<div class="choice">${checkbox(d.workType === key)}<div>${label}</div></div>`).join("");
  const otherOn = d.workType === "other";
  return `
    <div class="box">
      <div class="label">I am working:</div>
      <div class="choice-row">${choices}</div>
      <div class="choice" style="margin-top:10px;">${checkbox(otherOn)}<div>Other: <span class="underline-field" style="min-width:260px;">${otherOn ? esc(d.workTypeOther) : "&nbsp;"}</span></div></div>
    </div>`;
}

function goingBlock(d) {
  return `
    <div class="box">
      <div class="label">My return to work is going:</div>
      ${freeText(d.goingComment)}
    </div>`;
}

function expectedReturnBlock(d) {
  return `
    <div style="margin-bottom:14px;">
      I expect to return to work on:
      <span class="underline-field">${d.expectedReturnDate ? esc(d.expectedReturnDate) : "&nbsp;"}</span>
      <span class="field-caption">Date</span>
    </div>`;
}

function concernsBlock(d) {
  return `
    <div class="box">
      <div class="label">I have the following concerns about returning to work:</div>
      ${freeText(d.concerns)}
    </div>`;
}

function contactBlock(d) {
  return `
    <div style="margin-bottom:16px;">
      I was most recently in contact with:
      <span class="underline-field">${d.contactName ? esc(d.contactName) : "&nbsp;"}</span>
      <span class="field-caption">(Name of employer contact)</span>
      &nbsp;on&nbsp;
      <span class="underline-field">${d.contactDate ? esc(d.contactDate) : "&nbsp;"}</span>
      <span class="field-caption">Date</span>
    </div>`;
}

function recoveryStatusBlock(d) {
  const choices = [
    ["not", "I have not fully recovered from my workplace injury.", !d.recovered],
    ["yes", "I have fully recovered from my workplace injury.", d.recovered]
  ].map(([, label, on]) => `<div class="choice">${checkbox(on)}<div>${label}</div></div>`).join("");
  return `
    <h2 class="section-title">Recovery</h2>
    <div class="box">
      <div class="label">Select one:</div>
      <div class="choice-row">${choices}</div>
    </div>`;
}

function recoveryCommentBlock(d) {
  return `
    <div class="box">
      <div class="label">I have provided the following comments about my recovery:</div>
      ${freeText(d.recoveryComment)}
    </div>`;
}

function painScaleBlock(d) {
  const cells = Array.from({ length: 10 }, (_, i) => i + 1).map(
    (n) => `<div class="pain-cell${d.painLevel === n ? " selected" : ""}">${n}</div>`
  ).join("");
  return `
    <div class="box">
      <div class="label">I rate my current pain/discomfort on a scale of 1-10, where 1 is no pain and 10 is severe pain.</div>
      <div class="pain-scale">${cells}</div>
    </div>`;
}

function medicalTreatmentBlock(d) {
  const notOn = !d.onMedicalTreatment;
  const onOn = d.onMedicalTreatment;
  let details = "";
  if (onOn) {
    details = `
      <div style="margin-top:8px;">from
        <span class="underline-field">${esc(d.providerType)}</span>
        <span class="field-caption">(Medical Provider Type)</span>
      </div>
      <div style="margin-top:10px;">
        My last medical treatment was from
        <span class="underline-field">${esc(d.lastTreatmentDate)}</span><span class="field-caption">Date</span>
        <span class="underline-field">${esc(d.lastTreatmentProvider)}</span><span class="field-caption">(Medical Provider Name)</span>
      </div>
      <div style="margin-top:10px;">
        My next medical treatment is
        <span class="underline-field">${esc(d.nextTreatmentDate)}</span><span class="field-caption">Date</span>
        <span class="underline-field">${esc(d.nextTreatmentProvider)}</span><span class="field-caption">(Medical Provider Name)</span>
      </div>
      ${d.attendingFrequency ? `<div style="margin-top:10px;">I am attending a Chiropractor or Physiotherapist <span class="underline-field">${esc(d.attendingFrequency)}</span><span class="field-caption">(Frequency)</span></div>` : ""}
    `;
  }
  return `
    <div class="box">
      <div class="label">Select one:</div>
      <div class="choice-row">
        <div class="choice">${checkbox(notOn)}<div>I am not continuing to receive medical treatment for my workplace injury.</div></div>
        <div class="choice">${checkbox(onOn)}<div>I am continuing to receive medical treatment for my workplace injury</div></div>
      </div>
      ${details}
    </div>`;
}

function medicationBlock(d) {
  const notOn = !d.onMedication;
  const onOn = d.onMedication;
  return `
    <div class="box">
      <div class="label">Select one:</div>
      <div class="choice-row">
        <div class="choice">${checkbox(notOn)}<div>I am not taking medication for my workplace injury.</div></div>
        <div class="choice">${checkbox(onOn)}<div>I am taking medication for my workplace injury:</div></div>
      </div>
      ${onOn ? `<div style="margin-top:8px;"><span class="underline-field" style="min-width:260px;">${esc(d.medicationName)}</span><span class="field-caption">(Name of prescribed medication)</span></div>` : ""}
    </div>`;
}

function exercisesBlock(d) {
  const notOn = !d.doingExercises;
  const onOn = d.doingExercises;
  return `
    <div class="box">
      <div class="label">Select one:</div>
      <div class="choice-row">
        <div class="choice">${checkbox(notOn)}<div>I am not doing home exercises for my workplace injury.</div></div>
        <div class="choice">${checkbox(onOn)}<div>I am doing home exercises for my workplace injury.</div></div>
      </div>
      ${onOn ? `<div class="label" style="margin-top:8px;">List the exercises you are doing:</div>${freeText(d.exercisesList)}` : ""}
    </div>`;
}

function otherInfoBlock(d) {
  return `
    <h2 class="section-title">Other Information</h2>
    <div class="box">
      <div class="label">I would like to provide the following additional information about my claim/injury:</div>
      ${freeText(d.otherInfo)}
    </div>`;
}

function certifyBlock() {
  return `
    <div class="certify">
      I certify that the information given on this form is true, correct and complete to the best of my knowledge.
      I agree to notify the Workers Compensation Board of Manitoba (WCB) immediately once I return to any form
      of work and/or employment. I understand that it is an offence to knowingly make a false statement to the
      WCB. I also understand that it is an offence to withhold information from WCB which affects my entitlement
      to compensation (e.g., full or partial recovery from injury, ability to return to work, sources of
      additional income, etc.). I understand that refusing to co-operate with, or follow my treatment, may
      result in the WCB reducing or suspending my benefits.
    </div>
    <div class="privacy-line">
      <span class="chk on"></span>
      I understand that the <a href="#">Privacy Notice</a> applies to the personal information collected in this document.
    </div>`;
}

function renderProgressReport(d) {
  const container = document.getElementById("report-root");
  container.innerHTML = "";

  const blocks = [
    { html: returnToWorkBlock(d), weight: 120 },
    { html: workTypeBlock(d), weight: 130 },
    { html: goingBlock(d), weight: 60 + weighOfText(d.goingComment) },
    { html: expectedReturnBlock(d), weight: 46 },
    { html: concernsBlock(d), weight: 60 + weighOfText(d.concerns, 3) },
    { html: contactBlock(d), weight: 46 },
    { html: recoveryStatusBlock(d), weight: 100, breakBefore: false },
    { html: recoveryCommentBlock(d), weight: 60 + weighOfText(d.recoveryComment, 3) },
    { html: painScaleBlock(d), weight: 110, breakBefore: true },
    { html: medicalTreatmentBlock(d), weight: d.onMedicalTreatment ? 220 : 110 },
    { html: medicationBlock(d), weight: d.onMedication ? 120 : 90 },
    { html: exercisesBlock(d), weight: 90 + (d.doingExercises ? 40 + weighOfText(d.exercisesList, 2) : 0) },
    { html: otherInfoBlock(d), weight: 90 + weighOfText(d.otherInfo, 3), breakBefore: true },
    { html: certifyBlock(), weight: 220 }
  ];

  const pages = layoutBlocks(blocks);
  const pageCount = pages.length;

  const introLine = `<div class="intro-line"><span class="name">${esc(d.workerName)}</span> provided the following updates in relation to their claim:</div>`;

  pages.forEach((pageBlocks, i) => {
    const pageIndex = i + 1;
    const pageEl = document.createElement("div");
    pageEl.className = "page";
    pageEl.innerHTML = `
      ${docHeaderHtml(d, "Worker Progress Report", "WP")}
      ${pageIndex === 1 ? introLine : `<div class="continued-tag">(continued)</div>`}
      <div class="page-body">${pageBlocks.join("")}</div>
      ${docFooterHtml(d, pageIndex, pageCount)}
    `;
    container.appendChild(pageEl);
  });
}

function initProgressReportPage() {
  const select = document.getElementById("dataset-select");
  Object.entries(progressDataSets).forEach(([key, val]) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = val.label;
    select.appendChild(opt);
  });

  function refresh() {
    const key = select.value;
    renderProgressReport(progressDataSets[key]);
  }

  select.addEventListener("change", refresh);
  document.getElementById("refresh-btn").addEventListener("click", refresh);
  refresh();
}

document.addEventListener("DOMContentLoaded", initProgressReportPage);
