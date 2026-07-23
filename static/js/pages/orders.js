// =============================================
// Orders Page JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Orders Page Loaded");

    initializeSearch();
    initializeStatusFilter();
    initializeActionButtons();
    initializeOrderStatus();
    initializeRefresh();

});


// =============================================
// Search Orders
// =============================================

function initializeSearch() {

    const search = document.getElementById("orderSearch");

    if (!search) return;

    search.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const rows = document.querySelectorAll(".orders-table tbody tr");

        rows.forEach(row => {

            row.style.display = row.innerText.toLowerCase().includes(value)
                ? ""
                : "none";

        });

    });

}


// =============================================
// Filter Orders
// =============================================

function initializeStatusFilter() {

    const filter = document.getElementById("statusFilter");

    if (!filter) return;

    filter.addEventListener("change", function () {

        const value = this.value.toLowerCase();

        const rows = document.querySelectorAll(".orders-table tbody tr");

        rows.forEach(row => {

            if (value === "all") {

                row.style.display = "";

                return;

            }

            const status = row.dataset.status.toLowerCase();

            row.style.display = status === value
                ? ""
                : "none";

        });

    });

}


// =============================================
// Action Buttons
// =============================================

function initializeActionButtons() {

    document.querySelectorAll(".view-order").forEach(button => {

        button.addEventListener("click", () => {

            viewOrder(button.dataset.id);

        });

    });

    document.querySelectorAll(".edit-order").forEach(button => {

        button.addEventListener("click", () => {

            editOrder(button.dataset.id);

        });

    });

    document.querySelectorAll(".delete-order").forEach(button => {

        button.addEventListener("click", () => {

            deleteOrder(button.dataset.id);

        });

    });

}


// =============================================
// View Order
// =============================================

function viewOrder(id) {

    window.location.href = `/orders/${id}`;

}


// =============================================
// Edit Order
// =============================================

function editOrder(id) {

    window.location.href = `/orders/edit/${id}`;

}


// =============================================
// Delete Order
// =============================================

async function deleteOrder(id) {

    const confirmDelete = confirm("Delete this order?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(`/orders/delete/${id}`, {

            method: "DELETE"

        });

        const result = await response.json();

        if (result.success) {

            alert("Order Deleted Successfully");

            location.reload();

        } else {

            alert("Failed to Delete Order");

        }

    }

    catch (error) {

        console.error(error);

        alert("Server Error");

    }

}


// =============================================
// Update Status
// =============================================

function initializeOrderStatus() {

    document.querySelectorAll(".status-select").forEach(select => {

        select.addEventListener("change", async () => {

            try {

                const response = await fetch(`/orders/update/${select.dataset.id}`, {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/x-www-form-urlencoded"

                    },

                    body: `status=${encodeURIComponent(select.value)}`

                });

                const result = await response.json();

                if (result.success) {

                    alert("Order Status Updated");

                }

            }

            catch (error) {

                console.error(error);

                alert("Unable to Update Status");

            }

        });

    });

}


// =============================================
// Generate Shipping Label
// =============================================

function generateShipping(orderId) {

    window.location.href = `/orders/shipping/${orderId}`;

}


// =============================================
// Download Invoice
// =============================================

function downloadInvoice(orderId) {

    window.open(`/orders/invoice/${orderId}`, "_blank");

}


// =============================================
// Track Order
// =============================================

function trackOrder(orderId) {

    window.location.href = `/tracking/${orderId}`;

}


// =============================================
// Refresh Orders
// =============================================

function initializeRefresh() {

    const button = document.getElementById("refreshOrders");

    if (!button) return;

    button.addEventListener("click", () => {

        location.reload();

    });

}


// =============================================
// Load Orders
// =============================================

function loadOrders() {

    location.reload();

}


// =============================================
// Export Orders
// =============================================

function exportOrders() {

    window.location.href = "/orders/export";

}


// =============================================
// Print Invoice
// =============================================

function printInvoice(orderId) {

    window.open(`/orders/invoice/${orderId}`, "_blank");

}


// =============================================
// Select All
// =============================================

function toggleSelectAll(source) {

    document.querySelectorAll(".order-checkbox").forEach(cb => {

        cb.checked = source.checked;

    });

}


// =============================================
// Bulk Delete
// =============================================

async function bulkDelete() {

    const selected = [];

    document.querySelectorAll(".order-checkbox:checked").forEach(cb => {

        selected.push(cb.value);

    });

    if (selected.length === 0) {

        alert("Select at least one order.");

        return;

    }

    alert("Bulk Delete will be implemented with Supabase.");

}


// =============================================
// Bulk Status Update
// =============================================

function bulkStatus(status) {

    alert(`Bulk Status Update to "${status}" will be implemented.`);

}