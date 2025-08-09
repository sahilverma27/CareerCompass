function redirectToPayment(professionalName, fee) {
    // Redirect to a dynamic payment page with fee
    window.location.href = `payment.html?professional=${encodeURIComponent(professionalName)}&fee=${fee}`;
}

