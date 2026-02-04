// Select all needed elements (ONLY ONCE)
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

// Function to update total price
function updateTotal() {
    let total = 0;

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
    const price = parseInt(card.querySelector(".unit-price").dataset.price);
    const quantity = parseInt(card.querySelector(".quantity").innerText);
    total += price * quantity;
    });

    totalDisplay.innerText = total + " $";
}

// ✅ PLUS BUTTON
plusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
    const Span = this.parentElement.querySelector(".quantity");
    Span.innerText = parseInt(Span.innerText) + 1;
    updateTotal();
    });
});

// ✅ MINUS BUTTON
minusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
    const Span = this.parentElement.querySelector(".quantity");

    if (parseInt(Span.innerText) > 1) {
        Span.innerText = parseInt(Span.innerText) - 1;
        updateTotal();
    }
    });
});

// ✅ DELETE BUTTON
deleteBtns.forEach(btn => {
    btn.addEventListener("click", function () {
    this.closest(".card").remove();
    updateTotal();
    });
});

// ✅ LIKE BUTTON
likeBtns.forEach(btn => {
    btn.addEventListener("click", function () {
    this.classList.toggle("liked");
    });
});

// Initial total
updateTotal( );
