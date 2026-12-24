const $ = id => document.getElementById(id);
const money = n => "₹" + n.toLocaleString("en-IN");
const categories = ["Saree", "Kurti", "Lehenga", "Jewellery", "Bag"];
products.forEach((product, index) => product.id = index);

function invoice(items) {
    const lines = Object.entries(items).map(([key, qty]) => {
        const [id, size] = key.split(':');
        const product = products[id];
        return {product, size, qty, amount: product.price * qty};
    });
    const subtotal = lines.reduce((n,line) => n + line.amount,0);
    const delivery = subtotal && subtotal < 999 ? 49 : 0;
    return {lines, delivery, total: subtotal + delivery};
}

const stages = ["Placed", "Packed", "Shipped", "Delivered"];

function orderSummary(order) {
    const bill = invoice(order.items);
    const lines = bill.lines.map(line => line.product.name + " · " + line.size + " × " + line.qty + " · " + money(line.amount));
    lines.push("Delivery " + money(bill.delivery) + "  ·  Total " + money(bill.total));
    return lines.join("\n");
}
