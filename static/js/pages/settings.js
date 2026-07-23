// =============================================
// Settings Page JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Settings Page Loaded");

    initializeProfileForm();
    initializePasswordForm();
    initializeNotificationSettings();
    initializeThemeToggle();
    initializeApiSettings();

});


// =============================================
// Profile Form
// =============================================

function initializeProfileForm(){

    const form=document.getElementById("profileForm");

    if(!form) return;

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        saveProfile();

    });

}

function saveProfile(){

    console.log("Saving Profile...");

    alert("Profile Updated Successfully");

}


// =============================================
// Change Password
// =============================================

function initializePasswordForm(){

    const form=document.getElementById("passwordForm");

    if(!form) return;

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        changePassword();

    });

}

function changePassword(){

    const password=document.getElementById("newPassword")?.value;

    const confirm=document.getElementById("confirmPassword")?.value;

    if(password!==confirm){

        alert("Passwords do not match");

        return;

    }

    console.log("Password Changed");

    alert("Password Updated");

}


// =============================================
// Notification Settings
// =============================================

function initializeNotificationSettings(){

    document.querySelectorAll(".notification-toggle").forEach(toggle=>{

        toggle.addEventListener("change",()=>{

            console.log(toggle.id,toggle.checked);

        });

    });

}


// =============================================
// Theme Toggle
// =============================================

function initializeThemeToggle(){

    const theme=document.getElementById("themeToggle");

    if(!theme) return;

    theme.addEventListener("change",()=>{

        document.body.classList.toggle("dark-mode");

        console.log("Theme Changed");

    });

}


// =============================================
// API Settings
// =============================================

function initializeApiSettings(){

    const save=document.getElementById("saveApi");

    if(!save) return;

    save.addEventListener("click",saveApiSettings);

}

function saveApiSettings(){

    const supabase=document.getElementById("supabaseKey")?.value;

    const shiprocket=document.getElementById("shiprocketKey")?.value;

    console.log(supabase);

    console.log(shiprocket);

    alert("API Keys Saved");

}


// =============================================
// Upload Profile Image
// =============================================

function uploadProfile(){

    console.log("Uploading Profile Image");

}


// =============================================
// Remove Profile Image
// =============================================

function removeProfile(){

    console.log("Removing Profile Image");

}


// =============================================
// Reset Settings
// =============================================

function resetSettings(){

    const confirmReset=confirm("Reset all settings?");

    if(!confirmReset) return;

    console.log("Settings Reset");

}


// =============================================
// Logout
// =============================================

function logout(){

    const confirmLogout=confirm("Logout from Admin Portal?");

    if(!confirmLogout) return;

    window.location="/";

}


// =============================================
// Delete Account
// =============================================

function deleteAccount(){

    const confirmDelete=confirm("Delete Account Permanently?");

    if(!confirmDelete) return;

    console.log("Account Deleted");

}


// =============================================
// Save All Settings
// =============================================

function saveAllSettings(){

    console.log("Saving All Settings");

    alert("Settings Saved Successfully");

}