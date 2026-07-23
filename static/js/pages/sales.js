// =============================================
// Sales Page JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Sales Page Loaded");

    initializeDateFilter();
    initializeRevenueCards();
    initializeExport();
    initializeRefresh();

});


// =============================================
// Date Filter
// =============================================

function initializeDateFilter(){

    const filter=document.getElementById("salesFilter");

    if(!filter) return;

    filter.addEventListener("change",()=>{

        console.log("Filter:",filter.value);

        loadSalesData();

    });

}


// =============================================
// Revenue Cards Animation
// =============================================

function initializeRevenueCards(){

    const cards=document.querySelectorAll(".sales-card");

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-5px)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0px)";

        });

    });

}


// =============================================
// Load Sales Data
// =============================================

function loadSalesData(){

    console.log("Loading Sales Data...");

    // Flask/Supabase Integration Later

}


// =============================================
// Revenue Chart
// =============================================

function loadRevenueChart(){

    console.log("Revenue Chart Loaded");

}


// =============================================
// Top Products
// =============================================

function loadTopProducts(){

    console.log("Loading Top Products...");

}


// =============================================
// Monthly Summary
// =============================================

function loadMonthlySummary(){

    console.log("Loading Monthly Summary...");

}


// =============================================
// Export Report
// =============================================

function initializeExport(){

    const exportBtn=document.getElementById("exportSales");

    if(!exportBtn) return;

    exportBtn.addEventListener("click",()=>{

        exportSales();

    });

}

function exportSales(){

    console.log("Exporting Sales Report...");

    alert("Sales Report Download Started");

}


// =============================================
// Print Report
// =============================================

function printSales(){

    window.print();

}


// =============================================
// Refresh
// =============================================

function initializeRefresh(){

    const refresh=document.getElementById("refreshSales");

    if(!refresh) return;

    refresh.addEventListener("click",()=>{

        console.log("Refreshing Sales Dashboard...");

        loadSalesData();

        loadRevenueChart();

        loadTopProducts();

        loadMonthlySummary();

    });

}


// =============================================
// Calculate Growth
// =============================================

function calculateGrowth(previous,current){

    if(previous===0) return 0;

    return (((current-previous)/previous)*100).toFixed(2);

}


// =============================================
// Currency Formatter
// =============================================

function formatRevenue(amount){

    return "₹"+Number(amount).toLocaleString("en-IN");

}


// =============================================
// Download CSV
// =============================================

function downloadCSV(){

    console.log("Downloading CSV...");

}


// =============================================
// Download PDF
// =============================================

function downloadPDF(){

    console.log("Downloading PDF...");

}