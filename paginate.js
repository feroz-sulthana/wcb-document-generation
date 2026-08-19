
const PAGE_USABLE_HEIGHT = 760; 
const LINE_HEIGHT = 19;         
const CHARS_PER_LINE = 78;      

function weighOfText(text, minLines = 1) {
  const len = (text || "").length;
  const lines = Math.max(minLines, Math.ceil(len / CHARS_PER_LINE));
  return lines * LINE_HEIGHT;
}

function weighOfTable(rowCount, rowHeight = 30, headerHeight = 32, minRows = 1) {
  const rows = Math.max(minRows, rowCount);
  return headerHeight + rows * rowHeight + 24; // + table bottom margin
}

/**
 * Lay out blocks into pages.
 * @param {Array<{html: string, weight: number, breakBefore?: boolean}>} blocks
 * @returns {Array<string[]>} 
 */
function layoutBlocks(blocks) {
  const pages = [[]];
  let currentWeight = 0;

  blocks.forEach((block) => {
    const startsNewPage =
      block.breakBefore ||
      currentWeight + block.weight > PAGE_USABLE_HEIGHT;

    if (startsNewPage && pages[pages.length - 1].length > 0) {
      pages.push([]);
      currentWeight = 0;
    }
    pages[pages.length - 1].push(block.html);
    currentWeight += block.weight;
  });

  return pages;
}

function esc(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function freeText(value, placeholder = "Not provided") {
  if (value && String(value).trim() !== "") {
    return `<div class="free-text">${esc(value)}</div>`;
  }
  return `<div class="free-text empty">${placeholder}</div>`;
}

function checkbox(isOn) {
  return `<span class="chk${isOn ? " on" : ""}"></span>`;
}
