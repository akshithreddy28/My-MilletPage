// ======================================
// MilletMart Global JavaScript
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("✅ MilletMart Admin Loaded");

    initializeTooltips();
    initializeDropdowns();
    initializeAlerts();
    initializeSidebar();
    initializeSearch();

});

// ======================================
// Bootstrap Tooltips
// ======================================

function initializeTooltips() {

    const tooltipTriggerList =
        [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));

    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

}

// ======================================
// Dropdown Animation
// ======================================

function initializeDropdowns() {

    document.querySelectorAll(".dropdown-toggle").forEach(dropdown => {

        dropdown.addEventListener("click", () => {

            dropdown.classList.toggle("active");

        });

    });

}

// ======================================
// Sidebar Toggle
// ======================================

function initializeSidebar() {

    const menuBtn = document.querySelector(".menu-toggle");

    const sidebar = document.querySelector(".sidebar");

    if (!menuBtn || !sidebar) return;

    menuBtn.addEventListener("click", () => {

        sidebar.classList.toggle("active");

    });

}

// ======================================
// Search
// ======================================

function initializeSearch() {

    const searchInput = document.querySelector(".search input");

    if (!searchInput) return;

    searchInput.addEventListener("keyup", function () {

        console.log("Searching:", this.value);

    });

}

// ======================================
// Success Alert
// ======================================

function showSuccess(message) {

    alert(message);

}

// ======================================
// Error Alert
// ======================================

function showError(message) {

    alert(message);

}

// ======================================
// Loader
// ======================================

function showLoader() {

    document.body.classList.add("loading");

}

function hideLoader() {

    document.body.classList.remove("loading");

}

// ======================================
// Number Formatter
// ======================================

function formatNumber(number) {

    return new Intl.NumberFormat().format(number);

}

// ======================================
// Currency Formatter
// ======================================

function formatCurrency(amount) {

    return "₹" + Number(amount).toLocaleString("en-IN");

}

// ======================================
// Date Formatter
// ======================================

function formatDate(date) {

    return new Date(date).toLocaleDateString("en-IN");

}