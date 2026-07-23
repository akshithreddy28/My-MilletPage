// =============================================
// Login Page JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Login Page Loaded");

    initializeLoginForm();

});

// =============================================
// Login Form
// =============================================

function initializeLoginForm(){

    const form=document.querySelector("form");

    if(!form) return;

    form.addEventListener("submit",(e)=>{

        const email=form.email.value.trim();

        const password=form.password.value.trim();

        if(email==="" || password===""){

            e.preventDefault();

            alert("Please fill in all fields.");

        }

    });

}