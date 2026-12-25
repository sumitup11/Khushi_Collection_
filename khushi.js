let category = "All";
let only = false;
let likes = [];
let bag = {};

let storageKey = "guest";
const sizes = p => ["Kurti", "Lehenga"].includes(p.cat) ? ["S","M","L","XL","XXL"] : ["One size"];
const selected = {};
function loadBag(uid) {
    storageKey = "khushi100." + uid;
    bag = {};
    likes = [];
    for (const id of Object.keys(selected)) delete selected[id];
    only = false;
    category = "All";
    $("search").value = "";
    $("sort").value = "0";
    $("budget").value = "";

try {
    likes = JSON.parse(localStorage[storageKey+".likes"] || "[]");
    bag = JSON.parse(localStorage[storageKey+".bag"] || "{}");
} catch (error) { }

likes = Array.isArray(likes) ? [...new Set(likes.filter(id => Number.isInteger(id) && productById(id)))] : [];
bag = Object.fromEntries(Object.entries(bag || {}).filter(([key, qty]) => {
    const [id, size] = key.split(":");
    const p = productById(id);
    return p && key === p.id + ":" + size && sizes(p).includes(size) && Number.isSafeInteger(qty) && qty > 0 && qty <= 99;
}));
    render();
}
new ResizeObserver(([entry]) => {
    document.documentElement.style.scrollPaddingTop = entry.target.offsetHeight + 6 + "px";
}).observe(document.querySelector(".menu"));

function save() {
    try {
        localStorage[storageKey+".likes"] = JSON.stringify(likes);
        localStorage[storageKey+".bag"] = JSON.stringify(bag);
    } catch (error) { }
}

// Night mode
function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    $("theme").textContent = dark ? "☀️" : "🌙";
    try { localStorage.kcTheme = dark ? "dark" : "light"; } catch (error) { }
}

$("theme").onclick = () => setTheme(!document.body.classList.contains("dark"));

(function () {
    let saved = null;
    try { saved = localStorage.kcTheme; } catch (error) { }
    const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark);
})();

// Wishlist
function like(id) {
    if (likes.includes(id)) {
        likes = likes.filter(x => x !== id);
    } else {
        likes.push(id);
    }
    save();
    render();
}

// Gallery (8 photos taken from the products)
$("galleryGrid").innerHTML = products
    .filter((p, i) => i % 13 === 0)
    .slice(0, 8)
    .map(p => `<img tabindex="0" role="button" loading="lazy" alt="${p.name}" onclick="openGallery(${p.id})" src="${p.photos[0]}">`)
    .join("");

// Use the same WhatsApp number as the contact section.
function enquiryLink(product, size) {
    const message = [
        "Hello Khushi Collection,",
        "I am interested in " + product.name + ".",
        "Product code: " + product.code,
        "Size: " + size,
        "Price: " + money(product.price),
        "Is this available?"
    ].join("\n");
    return $("storeWhatsApp").href + "?text=" + encodeURIComponent(message);
}

// Show products
function toggleWishlist() {
    only = !only;
    $("budget").value = "";
    category = "All";
    $("search").value = "";
    render();
}
function render() {
    $("saved").setAttribute("aria-pressed", String(only));
    const q = $("search").value.trim().toLowerCase().replace(/(saree|kurti|lehenga|bag)s\b/g, "$1");

    const list = products.filter(p =>
        (category === "All" || p.cat === category)
        && (!$("budget").value || p.price <= Number($("budget").value))
        && (!only || likes.includes(p.id))
        && (p.name + " " + p.code + " " + p.title).toLowerCase().includes(q)
    );

    list.sort((a, b) => (a.price - b.price) * Number($("sort").value));

    $("cats").innerHTML = ["All", ...categories]
        .map(c => `<button class="${category === c ? "active" : ""}">${c}</button>`).join("");

    $("saved").classList.toggle("active", only);

    $("count").textContent = list.length + " Products • Sample prices";

    $("bag").textContent = "🛍 Bag (" + Object.values(bag).reduce((n, x) => n + x, 0) + ")";

    $("grid").innerHTML = list.map(p => `
 <article>
  <img tabindex="0" role="button" loading="lazy" alt="${p.name}" onclick="openGallery(${p.id})" src="${p.photos[0]}">
  <button class="fav" aria-pressed="${likes.includes(p.id)}" aria-label="Save ${p.name}" onclick="like(${p.id})">${likes.includes(p.id) ? "♥" : "♡"}</button>
  <div class="info">
   <small>${p.code} · ${p.photos.length} photos</small>
   <h3>${p.name}</h3>
   <b>${money(p.price)}</b>
   <select id="s${p.id}" aria-label="Size">
    ${sizes(p).map(s => `<option value="${s}" ${selected[p.id] === s ? "selected" : ""}>${s}</option>`).join("")}
   </select>
   <button onclick="add(${p.id})">🛍 Add to Bag</button>
   <small class="availability" aria-live="polite"></small>
   <a class="enquiry" href="${enquiryLink(p, selected[p.id] || sizes(p)[0])}"
      target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquiry for ${p.code}">WhatsApp enquiry</a>
  </div>
 </article>`).join("") || "No matching products found.";
    if (typeof syncCards === "function") syncCards();
}

$("grid").onchange = e => {
    if (!e.target.matches("select")) return;
    const id = e.target.id.slice(1);
    selected[id] = e.target.value;
    updateCard(e.target);
    e.target.closest(".info").querySelector(".enquiry").href = enquiryLink(productById(id), selected[id]);
};
// Add to bag
function add(id) {
    const key = id + ":" + $("s" + id).value;
    if ((bag[key] || 0) >= Math.min(99, remaining(key))) return showBag();
    bag[key] = (bag[key] || 0) + 1;
    save();
    render();
    showBag();
}

// Shopping bag
function showBag() {
    $("fallback").hidden=true;
    const box = $("lines");
    box.replaceChildren();
    let sum = 0;

    for (const [key, qty] of Object.entries(bag)) {
        const [id, size] = key.split(":");
        const p = productById(id);
        if (!p) continue;
        sum += p.price * qty;

        const text = p.code + " " + p.name + " | Size " + size + " | Quantity " + qty;

        const row = document.createElement("div");
        row.className = "row";
        row.textContent = text + " | " + money(p.price * qty);

        const remove = document.createElement("button");
        remove.textContent = "−";
        remove.setAttribute("aria-label", "Remove one " + p.name + " " + size);
        remove.onclick = () => {
            if (--bag[key] <= 0) { delete bag[key]; }
            save();
            render();
            showBag();
        };

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.disabled = qty >= Math.min(99,remaining(key));
        if (qty > remaining(key)) row.append(" · Available "+remaining(key));
        plus.setAttribute("aria-label", "Add one " + p.name);
        plus.onclick = () => {
            bag[key]++;
            save();
            render();
            showBag();
        };
        row.append(remove, plus);
        box.append(row);
    }

    // Delivery charges
    const fee = sum && sum < 999 ? 49 : 0;

    $("saving").textContent = fee ? "Add " + money(999-sum) + " for free shipping" : sum ? "Free shipping unlocked" : "";
    $("total").textContent = sum ? "Delivery " + money(fee) + " | Total " + money(sum + fee) : "Your shopping bag is empty.";
    $("send").disabled = !canFill(bag);
    if (!canFill(bag)) {
        $("fallback").hidden=false;
        $("fallback").textContent="Reduce or remove items that exceed available stock.";
    }
    $("send").style.display = sum ? "inline-block" : "none";

    if (!$("cart").open) { $("cart").showModal(); }
}

// Category filters
$("cats").onclick = e => {
    if (e.target.tagName !== "BUTTON") return;
    category = e.target.textContent.trim();
    only = false;
    $("search").value = "";
    render();
};

// Search and sorting
$("search").oninput = render;
$("sort").onchange = render;

// Start website
render();

$("budget").onchange = render;
document.addEventListener("keydown", event => {
  if (event.target.matches('img[role="button"]') && ["Enter"," "].includes(event.key)) {
    event.preventDefault();
    event.target.click();
  }
});
