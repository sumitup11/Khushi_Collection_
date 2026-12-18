const $ = id => document.getElementById(id);

const money = n => "₹" + n.toLocaleString("en-IN");

function setTheme(dark) {

    document.body.classList.toggle("dark", dark);

    $("theme").textContent = dark ? "☀️ Light Mode"
        : "🌙 Night Mode";

    $("theme").setAttribute("aria-label",
        dark ? "Switch to light mode" : "Switch to night mode"
    );

}

function toggleTheme() {

    const dark = !document.body.classList.contains("dark");

    setTheme(dark);

    try {

        localStorage.kcTheme = dark ? "dark" : "light";

    }

    catch (error) { }

}

function initTheme() {

    let dark = false;

    try {

        dark = localStorage.kcTheme === "dark";

    }

    catch (error) { }

    setTheme(dark);

}

initTheme();

// 50 different product photos

const groups = [["Saree",
    1499,

    "Black|Copper|Ivory|Purple|Red|Pink|Yellow|Blue|Maroon|Mustard",

    39857905,
    28943474,
    37054322,
    28135787,
    14928074,
    7326221,
    40290281,
    27719401,
    11629757,
    38969253],

["Kurti",
    599,

    "Pink|Yellow|White|Orange|Mint|Red|Mustard|Aqua|Navy|Blue",

    36311379,
    8770996,
    28512776,
    35521738,
    28512787,
    37523799,
    28213774,
    38641810,
    13178920,
    39287864],

["Lehenga",
    3999,

    "Pink|Floral|Ivory|Black|Blue|Peach|Wine|Silver|Bridal|Yellow",

    33343591,
    37628608,
    35637857,
    5192861,
    16612743,
    5721528,
    12062663,
    16125951,
    12791932,
    35591476],

["Jewellery",
    399,

    "Jhumka|Pendant|Turquoise|Bridal|Antique|Bangles|Festive|Gold|Rose|Pearl",

    37601639,
    32780784,
    33154729,
    29038003,
    15787782,
    35059564,
    27155550,
    2064505,
    9808451,
    33154633],

["Bag",
    699,

    "Yellow|Classic|Mint|Brown|Wine|Mustard|Bow|Pastel|Green|White",

    5352628,
    7953286,
    22432991,
    9327162,
    22434759,
    35666033,
    8989582,
    21897141,
    23223830,
    18601568]];

// Products

const products = groups.flatMap(([cat, base, names, ...pics], g) => pics.map((pic, i) => ({

    id: g * 10 + i,
    cat: cat,
    pic: pic,
    price: base + 100 * i,

    name: names.split("|")[i] + " " + cat,

    code: "KC-" + String(g * 10 + i + 1).padStart(3, "0")
})));

let category = "All";
let only = false;
let likes = [];

let bag = {}

    ;

// Save shopping data

try {

    likes = JSON.parse(localStorage.kcLikes || "[]"
    );

    bag = JSON.parse(localStorage.kcBag || "{}"
    );

}

catch (error) { }

function save() {

    try {

        localStorage.kcLikes = JSON.stringify(likes);

        localStorage.kcBag = JSON.stringify(bag);

    }

    catch (error) { }

}

// Wishlist

function like(id) {

    if (likes.includes(id)) {

        likes = likes.filter(x => x !== id);

    }

    else {

        likes.push(id);

    }

    save();
    render();

}

// Product photo zoom

function zoomPhoto(src) {

    $("bigphoto").src = src;

    $("photoDialog").showModal();

}

// Show products

function render() {

    const q = $("search").value.trim().toLowerCase().replace(/(saree|kurti|lehenga|bag)s\b/g,
        "$1"
    );

    const list = products.filter(p => (category === "All" || p.cat === category) && (!only || likes.includes(p.id)) && (p.name + " " + p.code).toLowerCase().includes(q));

    list.sort((a, b) => (a.price - b.price) * Number($("sort").value));

    $("cats").innerHTML = ["All",
        ...groups.map(g => g[0])].map(c => ` <button class="${category === c ? " active" : " "}" > $ {
                    c
                }

                </button> `).join("");

    $("saved").classList.toggle("active", only);

    $("count").textContent = list.length + " Products • Sample prices";

    $("bag").textContent = "🛍 Bag (" + Object.values(bag).reduce((n, x) => n + x, 0) + ")";

    $("grid").innerHTML = list.map(p => ` <article> <img loading="lazy"
                alt="${p.name}"
                onclick="zoomPhoto(this.src)"
                src="https://images.pexels.com/photos/${p.pic}/pexels-photo-${p.pic}.jpeg?auto=compress&cs=tinysrgb&w=600" > <button class="fav"
                aria-label="Save ${p.name}"

                onclick="like(${p.id})" > $ {
                    likes.includes(p.id) ? "♥" : "♡"
                }

                </button> <div class="info" > <small>$ {
                    p.code
                }

                </small> <h3>$ {
                    p.name
                }

                </h3> <b>$ {
                    money(p.price)
                }

                </b> <select id="s${p.id}"

                aria-label="Size" > $ {
                    (["Kurti", "Lehenga"].includes(p.cat) ? ["S", "M", "L", "XL", "XXL"] : ["One size"]).map(s=> "<option>" + s + "</option>"

                    ).join("")
                }

                </select> <button onclick="add(${p.id})" > 🛍 Add to Bag </button> </div> </article> `).join("") || "No matching products found.";

}

// Add to shopping bag

function add(id) {

    const key = id + ":" + $("s" + id).value;

    bag[key] = (bag[key] || 0) + 1;

    save();

    render();

    showBag();

}

// Shopping cart

function showBag() {

    const box = $("lines");

    box.replaceChildren();

    let sum = 0;

    let msg = "Hi Khushi Collection, I want to order these products. Please confirm availability.\n\n";

    for (const [key, qty] of Object.entries(bag)) {

        const [id,
            size] = key.split(":");

        const p = products[id];

        if (!p) continue;

        sum += p.price * qty;

        const text = p.code + " " + p.name + " | Size " + size + " | Quantity " + qty;

        msg += text + "\n";

        const row = document.createElement("div");

        row.className = "row";

        row.textContent = text + " | " + money(p.price * qty);

        const remove = document.createElement("button");

        remove.textContent = "−";

        remove.onclick = () => {

            if (--bag[key] <= 0) {

                delete bag[key];

            }

            save();

            render();

            showBag();

        }

            ;

        row.append(remove);

        box.append(row);

    }

    // Delivery charges

    const fee = sum && sum < 999 ? 49 : 0;

    $("total").textContent = sum ? "Delivery " + money(fee) + " | Total " + money(sum + fee) : "Your shopping bag is empty.";

    $("send").style.display = sum ? "inline-block" : "none";

    $("send").href = "https://wa.me/918791864043?text=" + encodeURIComponent(msg + "\nEstimated Total " + money(sum + fee));

    if (!$("cart").open) {

        $("cart").showModal();

    }

}

// Category filters

$("cats").onclick = e => {

    if (e.target.tagName !== "BUTTON") return;

    category = e.target.textContent.trim();

    only = false;

    $("search").value = "";

    render();

}

    ;

// Search and sorting

$("search").oninput = render;

$("sort").onchange = render;

// Start website

render();