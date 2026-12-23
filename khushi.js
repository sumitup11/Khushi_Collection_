const $ = id => document.getElementById(id);
const money = n => "₹" + n.toLocaleString("en-IN");
const photo = id => "images/" + id + ".jpg";

// Manual copies without the images folder can still load the original Pexels photos.
function useOriginalPhoto(img, id) {
    img.onerror = null;
    img.src = "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=600";
}

let stock = null;
let category = "All";
let only = false;
let likes = [];
let bag = {};

// Load saved data
try {
    likes = JSON.parse(localStorage.kcLikes || "[]");
    bag = JSON.parse(localStorage.kcBag || "{}");
} catch (error) { }

if (!Array.isArray(likes)) likes=[];
bag=Object.fromEntries(Object.entries(bag||{}).filter(([k,q])=>{
    const [id,size]=k.split(":");
    return products[id]?.cat && availableSizes(products[id]).includes(size) && k===id+":"+size && Number.isInteger(q) && q>0 && q<=20;
}));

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
    .map(p => `<img loading="lazy" onerror="useOriginalPhoto(this, ${p.pic})" alt="${p.name}" onclick="zoomPhoto(this.src)" src="${photo(p.pic)}">`)
    .join("");

// Show products
function currentStock(id, size) {
    return stock ? (stock[id]?.[size] ?? 0) : 20;
}

function render() {
    const previous = new Map(Array.from(document.querySelectorAll("#grid select"), s => [s.id, s.value]));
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
  <img loading="lazy" onerror="useOriginalPhoto(this, ${p.pic})" alt="${p.name}" onclick="zoomPhoto(this.src)" src="${photo(p.pic)}">
  <button class="fav" aria-label="Save ${p.name}" onclick="like(${p.id})">${likes.includes(p.id) ? "♥" : "♡"}</button>
  <div class="info">
   <small>${p.code}</small>
   <h3>${p.name}</h3>
   <b>${money(p.price)}</b>
   <select id="s${p.id}" aria-label="Size">
 ${availableSizes(p).map(s =>
    `<option ${previous.get("s"+p.id)===s && currentStock(p.id,s)>0?"selected":""}
     value="${s}" ${currentStock(p.id,s)?"":"disabled"}>${s}${currentStock(p.id,s)?"":" · Sold out"}</option>`
 ).join("")}
 </select>
 <button onclick="add(${p.id})" ${availableSizes(p).some(s=>currentStock(p.id,s))?"":"disabled"}>
 ${availableSizes(p).some(s=>currentStock(p.id,s))?"🛍 Add to Bag":"Sold out"}
 </button>

  </div>
 </article>`).join("") || "No matching products found.";
}

// Add to bag
function add(id) {
    const key = id + ":" + $("s" + id).value;
    if ((bag[key] || 0) >= Math.min(20, currentStock(id, $("s"+id).value))) {
        showBag();
        $("bagNote").textContent = "No more units available for this size.";
        return;
    }
    bag[key] = (bag[key] || 0) + 1;
    save();
    render();
    showBag();
}

// Shopping bag
function showBag() {
    const box = $("lines");
    box.replaceChildren();
    let sum = 0;
    let msg = "Hi Khushi Collection, I want to order these products. Please confirm availability.\n\n";

    for (const [key, qty] of Object.entries(bag)) {
        const [id, size] = key.split(":");
        const p = products[id];
        if (!p) continue;
        sum += p.price * qty;

        const text = p.code + " " + p.name + " | Size " + size + " | Quantity " + qty;
        msg += text + " | " + money(p.price * qty) + "\n";

        const row = document.createElement("div");
        row.className = "row";
        row.textContent = text + " | " + money(p.price * qty);

        const remove = document.createElement("button");
        remove.textContent = "−";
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
    $("send").textContent = stock ? "Enquire on WhatsApp" : "Order on WhatsApp";
    msg += "\nDelivery " + (fee ? money(fee) : "Free") + "\nEstimated Total " + money(sum + fee);
    $("send").href = "https://wa.me/918791864043?text=" + encodeURIComponent(msg);

    $("bagNote").textContent = sum && !stock
        ? "Tap Send in WhatsApp to share your order. We’ll confirm stock and delivery in the chat."
        : "";
    $("checkout").hidden = !sum || !stock;
    $("checkout").disabled = !sum || Object.entries(bag).some(([key,q])=>{
        const [id,size] = key.split(":");
        return q>currentStock(id,size);
    });
    if (sum && stock && $("checkout").disabled) $("bagNote").textContent="Please remove unavailable quantities before checking out.";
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
