function subscriptionAccess() {
    let isPaid = document.getElementById("isPaid").value === "true";
    let plan = document.getElementById("plans").value;

    if (!isPaid) {
        document.getElementById("subscriptionAccess").textContent = "blocked";
    } else if (plan === "premium") {
        document.getElementById("subscriptionAccess").textContent = "full";
    } else {
        document.getElementById("subscriptionAccess").textContent = "limited";
    }
}
