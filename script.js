const fields = [
    "brand",
    "type",
    "discount",
    "title",
    "message",
    "code",
    "expiry"
];

function updateVoucher() {
    document.getElementById("pBrand").textContent =
        document.getElementById("brand").value;

    document.getElementById("pType").textContent =
        document.getElementById("type").value;

    document.getElementById("pDiscount").textContent =
        document.getElementById("discount").value;

    document.getElementById("pTitle").textContent =
        document.getElementById("title").value;

    document.getElementById("pMessage").textContent =
        document.getElementById("message").value;

    document.getElementById("pCode").textContent =
        document.getElementById("code").value.toUpperCase();

    const date = document.getElementById("expiry").value;

    document.getElementById("pExpiry").textContent =
        date ? "Valid until: " + date : "No expiry date";
}

fields.forEach(function(id) {
    document.getElementById(id).addEventListener("input", updateVoucher);
});

document.querySelectorAll(".theme").forEach(function(button) {
    button.addEventListener("click", function() {
        const voucher = document.getElementById("voucher");

        voucher.className = "voucher " + button.dataset.theme;
    });
});

document.getElementById("random").addEventListener("click", function() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";

    for (let i = 0; i < 8; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
    }

    document.getElementById("code").value = code;
    updateVoucher();
});

document.getElementById("print").addEventListener("click", function() {
    window.print();
});

updateVoucher();