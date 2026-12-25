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

function orderSummary(order) {
    const bill = invoice(order.items);
    const lines = bill.lines.map(line => !line.product
        ? "Unavailable product #" + line.id + " · " + line.size + " × " + line.qty
        : line.product.name + " · " + line.size + " × " + line.qty + " · " + money(line.amount));
    if (bill.total === null) return lines.concat("Total unavailable").join("\n");
    lines.push("Delivery " + money(bill.delivery) + "  ·  Total " + money(bill.total));
    return lines.join("\n");
}
