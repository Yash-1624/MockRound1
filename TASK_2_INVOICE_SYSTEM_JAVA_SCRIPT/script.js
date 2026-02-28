let items = [];
const TAX_RATE = 0.18;

function addItem() {

    const invoiceNo = document.getElementById("invoice-no").value.trim();
    const invoiceDate = document.getElementById("invoice-date").value;
    const customerName = document.getElementById("customer-name").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();

    if (!invoiceNo || !invoiceDate || !customerName || !address || !city) {
        alert("Please fill all customer and invoice details first.");
        return;
    }

    const name = document.getElementById("item-name").value.trim();
    const quantity = parseFloat(document.getElementById("quantity").value);
    const price = parseFloat(document.getElementById("price").value);
    const discountPercent = parseFloat(document.getElementById("discount").value) || 0;

    if (!name || quantity <= 0 || price <= 0) {
        alert("Please enter valid item details.");
        return;
    }

    if (discountPercent < 0 || discountPercent > 100) {
        alert("Discount must be between 0 and 100.");
        return;
    }

    const total = quantity * price;
    const discountAmount = (total * discountPercent) / 100;
    const finalAmount = total - discountAmount;

    const item = {
        name,
        quantity,
        price,
        discountPercent,
        discountAmount,
        finalAmount
    };

    items.push(item);

    renderInvoice();
    clearInputs();
}

function renderInvoice() {
    const tbody = document.getElementById("invoice-body");
    tbody.innerHTML = "";

    let subtotal = 0;
    let totalDiscount = 0;

    items.forEach(item => {
        subtotal += item.quantity * item.price;
        totalDiscount += item.discountAmount;

        const row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹ ${item.price}</td>
                <td>${item.discountPercent}%</td>
                <td>₹ ${item.finalAmount.toFixed(2)}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    const tax = (subtotal - totalDiscount) * TAX_RATE;
    const grandTotal = subtotal - totalDiscount + tax;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("total-discount").innerText = totalDiscount.toFixed(2);
    document.getElementById("tax").innerText = tax.toFixed(2);
    document.getElementById("grand-total").innerText = grandTotal.toFixed(2);
}

function clearInputs() {
    document.getElementById("item-name").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";
    document.getElementById("discount").value = "";
}

function resetInvoice() {
    items = [];
    document.querySelectorAll("input").forEach(input => input.value = "");
    renderInvoice();
}


function printInvoice() {

    if (items.length === 0) {
        alert("Add at least one item before printing.");
        return;
    }

    window.print();
}