const $ = id => document.getElementById(id);
const money = n => "₹" + n.toLocaleString("en-IN");
const categories = ["Saree", "Kurti", "Lehenga", "Jewellery", "Bag"];
// Look up products by stored ID, regardless of the catalog display order.
const productsById = new Map();
for (const product of products) {
    const id = product.id;
    if (!Number.isSafeInteger(id) || id < 0 || productsById.has(String(id))) {
        throw new Error("Missing or duplicate product ID for " + product.code);
    }
    productsById.set(String(id), product);
}

function productById(id) {
    return productsById.get(String(id));
}

function invoice(items) {
    const lines = Object.entries(items).map(([key, qty]) => {
        const [id, size] = key.split(':');
        const product = productById(id);
        return {id, product, size, qty, amount: product ? product.price * qty : null};
    });
    // Never substitute another item or show a partial total for a retired product.
    if (lines.some(line => !line.product)) return {lines, delivery:null, total:null};
    const subtotal = lines.reduce((n,line) => n + line.amount,0);
    const delivery = subtotal && subtotal < 999 ? 49 : 0;
    return {lines, delivery, total: subtotal + delivery};
}

const stages = ["Placed", "Packed", "Shipped", "Delivered"];

// Store only order details, never product images or live catalog objects.
function snapshot(items) {
    const bill = invoice(items);
    if (!bill.total) throw Error("Check the products in your bag.");
    const lines = bill.lines.map(({id, product, size, qty}) => ({
        id, code: product.code, name: product.name, size, price: product.price, qty
    }));
    return {version:3, items:{...items}, lines, delivery:bill.delivery, total:bill.total};
}

// Consistency checks cannot prove a browser-supplied price. Verify before fulfilment.
function orderBill(order) {
    if (order.version !== 3) return {...invoice(order.items), legacy:order.version === 2};
    const invalid = {lines:[], total:null, delivery:null, invalid:true};
    if (!Array.isArray(order.lines) || order.lines.length !== Object.keys(order.items).length) return invalid;
    const seen = new Set();
    const lines = [];
    let subtotal = 0;
    for (const line of order.lines) {
        if (!line || typeof line.id !== 'string' || typeof line.size !== 'string') return invalid;
        const {id, code, name, size, price, qty} = line;
        const key = id + ':' + size;
        if (seen.has(key) || order.items[key] !== qty || !Number.isSafeInteger(qty) || qty < 1 ||
            !Number.isSafeInteger(price) || price < 1 || typeof name !== 'string' || !name.trim() ||
            typeof code !== 'string' || !code.trim() || name.length > 160 || code.length > 50) return invalid;
        seen.add(key);
        subtotal += price * qty;
        lines.push({id, product:{code,name,price}, size, qty, amount:price * qty});
    }
    const {delivery,total} = order;
    if (!Number.isSafeInteger(total) || !Number.isSafeInteger(delivery) || delivery < 0 ||
        subtotal + delivery !== total) return invalid;
    return {lines,delivery,total};
}

function orderSummary(order) {
    const bill = orderBill(order);
    if (bill.invalid) return "Order details need review. Contact the store.";
    const lines = bill.lines.map(line => !line.product
        ? "Unavailable product #" + line.id + " · " + line.size + " × " + line.qty
        : line.product.name + " · " + line.size + " · " + money(line.product.price) + " × " + line.qty + " = " + money(line.amount));
    if (bill.legacy) lines.unshift("Estimate using current prices. Original prices were not saved.");
    if (bill.total === null) return lines.concat("Total unavailable").join("\n");
    lines.push("Delivery " + money(bill.delivery) + "  ·  Total " + money(bill.total));
    return lines.join("\n");
}
