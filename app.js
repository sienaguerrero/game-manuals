const menu = document.getElementById("menu");
const fields = {
  title: document.getElementById("manual-title"),
  edition: document.getElementById("manual-edition"),
  facts: document.getElementById("facts"),
  scan: document.getElementById("scan-status"),
  notes: document.getElementById("notes"),
  source: document.getElementById("facts-source"),
  prompt: document.getElementById("prompt-command"),
  counts: document.getElementById("counts"),
};

let manuals = [];
let selected = 0;

function fact(label, value) {
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  return [dt, dd];
}

function show(index, moveFocus) {
  selected = (index + manuals.length) % manuals.length;
  const manual = manuals[selected];

  menu.querySelectorAll("button").forEach((button, i) => {
    button.setAttribute("aria-current", String(i === selected));
    if (i === selected && moveFocus) button.focus();
  });

  fields.title.textContent = manual.title;
  fields.edition.textContent = `${manual.edition} manual, ${manual.year}`;
  fields.facts.replaceChildren(
    ...fact("Platform", manual.platform),
    ...fact("Developer", manual.developer),
    ...fact("Publisher", manual.publisher),
    ...fact("Pages", manual.pages === null ? "not counted yet" : String(manual.pages)),
  );
  fields.scan.dataset.scanned = String(manual.scan !== null);
  fields.scan.textContent = manual.scan === null ? "NO SCAN ON FILE" : "SCAN ON FILE";
  fields.notes.textContent = manual.notes;
  fields.source.textContent = `Facts: ${manual.facts}`;
  fields.prompt.textContent = `TYPE ${manual.file}`;
}

function renderMenu() {
  menu.replaceChildren(
    ...manuals.map((manual, i) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      const hotkey = document.createElement("span");
      hotkey.className = "hotkey";
      hotkey.textContent = i < 10 ? String((i + 1) % 10) : " ";
      button.append(hotkey, ` ${manual.title} (${manual.edition})`);
      button.addEventListener("click", () => show(i, false));
      item.append(button);
      return item;
    }),
  );
}

document.addEventListener("keydown", (event) => {
  if (!manuals.length || event.metaKey || event.ctrlKey || event.altKey) return;
  const digit = /^[0-9]$/.test(event.key) ? (Number(event.key) + 9) % 10 : -1;
  if (event.key === "ArrowDown") show(selected + 1, true);
  else if (event.key === "ArrowUp") show(selected - 1, true);
  else if (event.key === "Home") show(0, true);
  else if (event.key === "End") show(manuals.length - 1, true);
  else if (digit >= 0 && digit < manuals.length) show(digit, true);
  else return;
  event.preventDefault();
});

fetch("data/manuals.json")
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then((data) => {
    manuals = data;
    const scanned = manuals.filter((manual) => manual.scan !== null).length;
    fields.counts.textContent = `${manuals.length} manuals, ${scanned} scanned`;
    renderMenu();
    show(0, false);
  })
  .catch((error) => {
    fields.title.textContent = "Bad command or file name";
    fields.notes.textContent = `Could not read data/manuals.json (${error.message}). Serve this folder over HTTP, the page cannot load its data from a file:// address.`;
  });
