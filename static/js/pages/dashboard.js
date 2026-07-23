// =============================================
// Dashboard JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Dashboard Loaded 🚀");

    animateCounters();

    updateCurrentTime();

    setInterval(updateCurrentTime,1000);

    initializeNotifications();

    initializeDashboardSearch();

    initializeCards();

    initializeQuickActions();

});


// =============================================
// Animated Counter
// =============================================

function animateCounters(){

    const counters=document.querySelectorAll("[data-count]");

    counters.forEach(counter=>{

        const target=parseInt(counter.dataset.count);

        let current=0;

        const increment=Math.ceil(target/100);

        const timer=setInterval(()=>{

            current+=increment;

            if(current>=target){

                current=target;

                clearInterval(timer);

            }

            counter.innerText=current.toLocaleString();

        },20);

    });

}


// =============================================
// Live Date & Time
// =============================================

function updateCurrentTime(){

    const clock=document.getElementById("currentTime");

    if(!clock) return;

    const now=new Date();

    clock.innerHTML=now.toLocaleString();

}


// =============================================
// Notifications
// =============================================

function initializeNotifications(){

    const bell=document.querySelector(".notification-btn");

    if(!bell) return;

    bell.addEventListener("click",()=>{

        alert("No new notifications.");

    });

}


// =============================================
// Dashboard Search
// =============================================

function initializeDashboardSearch(){

    const input=document.querySelector(".dashboard-search");

    if(!input) return;

    input.addEventListener("keyup",()=>{

        console.log("Searching:",input.value);

    });

}


// =============================================
// KPI Hover Effect
// =============================================

function initializeCards(){

    const cards=document.querySelectorAll(".kpi-card");

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-6px)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0px)";

        });

    });

}


// =============================================
// Quick Action Cards
// =============================================

function initializeQuickActions(){

    const buttons=document.querySelectorAll(".quick-card");

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            console.log(button.innerText);

        });

    });

}


// =============================================
// Load Recent Orders
// =============================================

function loadRecentOrders(){

    console.log("Loading Recent Orders...");

}


// =============================================
// Load Dashboard Stats
// =============================================

function loadDashboardStats(){

    console.log("Loading Dashboard Statistics...");

}


// =============================================
// Sales Chart
// =============================================

function loadSalesChart(){

    console.log("Sales Chart Ready");

}


// =============================================
// Order Status Chart
// =============================================

function loadStatusChart(){

    console.log("Status Chart Ready");

}


// =============================================
// Refresh Dashboard
// =============================================

function refreshDashboard(){

    loadDashboardStats();

    loadRecentOrders();

    loadSalesChart();

    loadStatusChart();

}


// =============================================
// Export Report
// =============================================

function exportDashboard(){

    alert("Dashboard Report Download Started");

}


// =============================================
// Logout
// =============================================

function logout(){

    if(confirm("Are you sure you want to logout?")){

        window.location="/";

    }

}// =============================================
// Dashboard JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Dashboard Loaded 🚀");

    animateCounters();

    updateCurrentTime();

    setInterval(updateCurrentTime,1000);

    initializeNotifications();

    initializeDashboardSearch();

    initializeCards();

    initializeQuickActions();

});


// =============================================
// Animated Counter
// =============================================

function animateCounters(){

    const counters=document.querySelectorAll("[data-count]");

    counters.forEach(counter=>{

        const target=parseInt(counter.dataset.count);

        let current=0;

        const increment=Math.ceil(target/100);

        const timer=setInterval(()=>{

            current+=increment;

            if(current>=target){

                current=target;

                clearInterval(timer);

            }

            counter.innerText=current.toLocaleString();

        },20);

    });

}


// =============================================
// Live Date & Time
// =============================================

function updateCurrentTime(){

    const clock=document.getElementById("currentTime");

    if(!clock) return;

    const now=new Date();

    clock.innerHTML=now.toLocaleString();

}


// =============================================
// Notifications
// =============================================

function initializeNotifications(){

    const bell=document.querySelector(".notification-btn");

    if(!bell) return;

    bell.addEventListener("click",()=>{

        alert("No new notifications.");

    });

}


// =============================================
// Dashboard Search
// =============================================

function initializeDashboardSearch(){

    const input=document.querySelector(".dashboard-search");

    if(!input) return;

    input.addEventListener("keyup",()=>{

        console.log("Searching:",input.value);

    });

}


// =============================================
// KPI Hover Effect
// =============================================

function initializeCards(){

    const cards=document.querySelectorAll(".kpi-card");

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-6px)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0px)";

        });

    });

}


// =============================================
// Quick Action Cards
// =============================================

function initializeQuickActions(){

    const buttons=document.querySelectorAll(".quick-card");

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            console.log(button.innerText);

        });

    });

}


// =============================================
// Load Recent Orders
// =============================================

function loadRecentOrders(){

    console.log("Loading Recent Orders...");

}


// =============================================
// Load Dashboard Stats
// =============================================

function loadDashboardStats(){

    console.log("Loading Dashboard Statistics...");

}


// =============================================
// Sales Chart
// =============================================

function loadSalesChart(){

    console.log("Sales Chart Ready");

}


// =============================================
// Order Status Chart
// =============================================

function loadStatusChart(){

    console.log("Status Chart Ready");

}


// =============================================
// Refresh Dashboard
// =============================================

function refreshDashboard(){

    loadDashboardStats();

    loadRecentOrders();

    loadSalesChart();

    loadStatusChart();

}


// =============================================
// Export Report
// =============================================

function exportDashboard(){

    alert("Dashboard Report Download Started");

}


// =============================================
// Logout
// =============================================

function logout(){

    if(confirm("Are you sure you want to logout?")){

        window.location="/";

    }

}