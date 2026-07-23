// =============================================
// Tracking Page JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Tracking Page Loaded");

    initializeTrackingSearch();
    initializeRefresh();
    initializeCourierFilter();

});

// =============================================
// Tracking Search
// =============================================

function initializeTrackingSearch(){

    const search=document.getElementById("trackingSearch");

    if(!search) return;

    search.addEventListener("keyup",()=>{

        const value=search.value.toLowerCase();

        const rows=document.querySelectorAll(".tracking-table tbody tr");

        rows.forEach(row=>{

            row.style.display=row.innerText.toLowerCase().includes(value)
                ? ""
                : "none";

        });

    });

}

// =============================================
// Courier Filter
// =============================================

function initializeCourierFilter(){

    const filter=document.getElementById("courierFilter");

    if(!filter) return;

    filter.addEventListener("change",()=>{

        const value=filter.value.toLowerCase();

        const rows=document.querySelectorAll(".tracking-table tbody tr");

        rows.forEach(row=>{

            if(value==="all"){

                row.style.display="";

                return;

            }

            const courier=row.dataset.courier.toLowerCase();

            row.style.display=courier===value
                ? ""
                : "none";

        });

    });

}

// =============================================
// Search Tracking ID
// =============================================

function searchTracking(){

    const id=document.getElementById("trackingId").value;

    if(id===""){

        alert("Enter Tracking ID");

        return;

    }

    console.log("Searching:",id);

}

// =============================================
// View Shipment
// =============================================

function viewShipment(id){

    console.log("Shipment:",id);

}

// =============================================
// Shipment Timeline
// =============================================

function loadTimeline(id){

    console.log("Loading Timeline:",id);

}

// =============================================
// Shipment Status
// =============================================

function updateShipmentStatus(id,status){

    console.log(id,status);

}

// =============================================
// Refresh Tracking
// =============================================

function initializeRefresh(){

    const refresh=document.getElementById("refreshTracking");

    if(!refresh) return;

    refresh.addEventListener("click",()=>{

        refreshTracking();

    });

}

function refreshTracking(){

    console.log("Refreshing Tracking...");

    loadTrackingData();

}

// =============================================
// Load Tracking Data
// =============================================

function loadTrackingData(){

    console.log("Loading Tracking Data...");

}

// =============================================
// Generate Shipping Label
// =============================================

function generateLabel(id){

    console.log("Generate Label:",id);

}

// =============================================
// Download Shipping Label
// =============================================

function downloadLabel(id){

    console.log("Download Label:",id);

}

// =============================================
// Copy Tracking Number
// =============================================

function copyTrackingNumber(number){

    navigator.clipboard.writeText(number);

    alert("Tracking Number Copied");

}

// =============================================
// Open Courier Website
// =============================================

function openCourier(url){

    window.open(url,"_blank");

}

// =============================================
// Print Tracking Details
// =============================================

function printTracking(){

    window.print();

}