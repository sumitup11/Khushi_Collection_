let category = "All";
let only = false;
let likes = [];
let bag = {};

// Load saved data
try {
    likes = JSON.parse(localStorage.kcLikes || "[]");
    bag = JSON.parse(localStorage.kcBag || "{}");
} catch (error) { }

const sizes = p => ["Kurti", "Lehenga"].includes(p.cat) ? ["S","M","L","XL","XXL"] : ["One size"];
const selected = {};
likes = Array.isArray(likes) ? [...new Set(likes.filter(id => Number.isInteger(id) && products[id]))] : [];
bag = Object.fromEntries(Object.entries(bag || {}).filter(([key, qty]) => {
    const [id, size] = key.split(":");
    const p = products[id];
    return p && key === p.id + ":" + size && sizes(p).includes(size) && Number.isSafeInteger(qty) && qty > 0;
}));
new ResizeObserver(([entry]) => {
    document.documentElement.style.scrollPaddingTop = entry.target.offsetHeight + 6 + "px";
}).observe(document.querySelector(".menu"));

function save() {
    try {
        localStorage.kcLikes = JSON.stringify(likes);
        localStorage.kcBag = JSON.stringify(bag);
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

// Photo zoom
function zoomPhoto(src) {
    $("bigphoto").src = src;
    $("photoDialog").showModal();
}

// Gallery (8 photos taken from the products)
$("galleryGrid").innerHTML = products
    .filter((p, i) => i % 6 === 0)
    .slice(0, 8)
    .map(p => `<img loading="lazy" alt="${p.name}" onclick="zoomPhoto(this.src)" src="${photo(p.pic)}">`)
    .join("");

// Show products
function toggleWishlist() {
    only = !only;
    category = "All";
    $("search").value = "";
    render();
}
function render() {
    $("saved").setAttribute("aria-pressed", String(only));
    const q = $("search").value.trim().toLowerCase().replace(/(saree|kurti|lehenga|bag)s\b/g, "$1");

    const list = products.filter(p =>
        (category === "All" || p.cat === category)
        && (!only || likes.includes(p.id))
        && (p.name + " " + p.code).toLowerCase().includes(q)
    );

    list.sort((a, b) => (a.price - b.price) * Number($("sort").value));

    $("cats").innerHTML = ["All", ...groups.map(g => g[0])]
        .map(c => `<button class="${category === c ? "active" : ""}">${c}</button>`).join("");

    $("saved").classList.toggle("active", only);

    $("count").textContent = list.length + " Products • Sample prices";

    $("bag").textContent = "🛍 Bag (" + Object.values(bag).reduce((n, x) => n + x, 0) + ")";

    $("grid").innerHTML = list.map(p => `
 <article>
  <img loading="lazy" alt="${p.name}" onclick="zoomPhoto(this.src)" src="${photo(p.pic)}">
  <button class="fav" aria-pressed="${likes.includes(p.id)}" aria-label="Save ${p.name}" onclick="like(${p.id})">${likes.includes(p.id) ? "♥" : "♡"}</button>
  <div class="info">
   <small>${p.code}</small>
   <h3>${p.name}</h3>
   <b>${money(p.price)}</b>
   <select id="s${p.id}" aria-label="Size">
    ${sizes(p).map(s => `<option ${selected[p.id] === s ? "selected" : ""}>${s}</option>`).join("")}
   </select>
   <button onclick="add(${p.id})">🛍 Add to Bag</button>
  </div>
 </article>`).join("") || "No matching products found.";
}

$("grid").onchange = e => {
    if (e.target.matches("select")) selected[e.target.id.slice(1)] = e.target.value;
};
// Add to bag
function add(id) {
    const key = id + ":" + $("s" + id).value;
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
        const p = products[id];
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

        row.append(remove);
        box.append(row);
    }

    // Delivery charges
    const fee = sum && sum < 999 ? 49 : 0;

    $("total").textContent = sum ? "Delivery " + money(fee) + " | Total " + money(sum + fee) : "Your shopping bag is empty.";
    $("send").style.display = sum ? "inline-block" : "none";

    const order = invoice(bag).lines.map(({product,size,qty}) => product.code+" "+product.name+" · "+size+" × "+qty);
    $("whatsappOrder").href="https://wa.me/919368187066?text="+encodeURIComponent(["Khushi Collection",...order,"Total "+money(sum+fee)].join("\n"));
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
