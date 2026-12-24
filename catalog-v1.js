const $ = id => document.getElementById(id);
const money = n => "₹" + n.toLocaleString("en-IN");
const photo = id => "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=600";

// 50 different product photos
const groups = [
    ["Saree", 1499, "Black|Copper|Ivory|Purple|Red|Pink|Yellow|Blue|Maroon|Mustard",
        39857905, 28943474, 37054322, 28135787, 14928074, 7326221, 40290281, 27719401, 11629757, 38969253],
    ["Kurti", 599, "Pink|Yellow|White|Orange|Mint|Red|Mustard|Aqua|Navy|Blue",
        36311379, 8770996, 28512776, 35521738, 28512787, 37523799, 28213774, 38641810, 13178920, 39287864],
    ["Lehenga", 3999, "Pink|Floral|Ivory|Black|Blue|Peach|Wine|Silver|Bridal|Yellow",
        33343591, 37628608, 35637857, 5192861, 16612743, 5721528, 12062663, 16125951, 12791932, 35591476],
    ["Jewellery", 399, "Jhumka|Pendant|Turquoise|Bridal|Antique|Bangles|Festive|Gold|Rose|Pearl",
        37601639, 32780784, 33154729, 29038003, 15787782, 35059564, 27155550, 2064505, 9808451, 33154633],
    ["Bag", 699, "Yellow|Classic|Mint|Brown|Wine|Mustard|Bow|Pastel|Green|White",
        5352628, 7953286, 22432991, 9327162, 22434759, 35666033, 8989582, 21897141, 23223830, 18601568]
];

// Products
const products = groups.flatMap(([cat, base, names, ...pics], g) =>
    pics.map((pic, i) => ({
        id: g * 10 + i, cat: cat, pic: pic, price: base + 100 * i,
        name: names.split("|")[i] + " " + cat,
        code: "KC-" + String(g * 10 + i + 1).padStart(3, "0")
    }))
);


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
