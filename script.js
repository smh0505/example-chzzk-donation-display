const listDisplay = document.getElementById("donation-list");
let interval = 0;

/** @type {string[]} */ const tier1 = [];
/** @type {string[]} */ const tier2 = [];
/** @type {string} */ let current = "";

function drawList() {
  let listHTML = "";
  if (current !== "") listHTML += `<li>${current}</li>`;
  tier2.forEach((item) => (listHTML += `<li>${item}</li>`));
  tier1.forEach((item) => (listHTML += `<li>${item}</li>`));
  listDisplay.innerHTML = listHTML;
}

function nextItem() {
  current = tier2.shift() || tier1.shift() || "";
  drawList();
}

/** @param {boolean} isTier2 */
function getNewItem(isTier2) {
  return [
    { check: current === "", getElement: () => listDisplay.firstElementChild },
    {
      check: isTier2,
      getElement: () =>
        listDisplay.querySelector(`li:nth-child(${1 + tier2.length})`),
    },
    { check: true, getElement: () => listDisplay.lastElementChild },
  ]
    .find((c) => c.check)
    .getElement();
}

/** @param {boolean} isTier2 */
function addItem(isTier2) {
  const targetArray = isTier2 ? tier2 : tier1;
  const tierName = isTier2 ? "Tier 2" : "Tier 1";

  targetArray.push(`${tierName} ${crypto.randomUUID()}`);
  if (current === "") {
    current = targetArray.shift();
    begin();
  }
  drawList();

  const newItem = getNewItem(isTier2);
  if (newItem) {
    newItem.classList.add("fade-in-up");
    newItem.addEventListener(
      "animationend",
      () => newItem.classList.remove("fade-in-up"),
      { once: true }
    );
  }
}

function begin() {
  clearInterval(interval);
  interval = setInterval(() => {
    const topItem = listDisplay.querySelector("li:first-child");
    const secondItem = listDisplay.querySelector("li:nth-child(2)");

    if (topItem) {
      topItem.classList.add("fade-out-up");
      if (secondItem) secondItem.classList.add("becoming-first");

      /**
       * marginTop needs to be calculated as:
       * - (padding-block from li * 2 + font-size from li:first-child)
       * (check out style.css)
       */
      listDisplay.style.transition = "margin-top 0.5s ease-in-out";
      listDisplay.style.marginTop = "-3.5rem";

      setTimeout(() => {
        listDisplay.style.transition = "none";
        listDisplay.style.marginTop = "0";
        nextItem();
      }, 500);
    }
  }, 5000);
}
