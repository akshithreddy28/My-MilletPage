from flask import (
    Blueprint,
    render_template,
    request,
    redirect,
    url_for,
    flash,
    session
)

from services.supabase_service import supabase

auth_bp = Blueprint(
    "auth",
    __name__
)


# ==============================
# Login Page
# ==============================

@auth_bp.route("/")
def login_page():

    return render_template(
        "auth/login.html"
    )


# ==============================
# Login
# ==============================

@auth_bp.route("/login", methods=["POST"])
def login():

    email = request.form.get("email")

    password = request.form.get("password")

    try:

        response = supabase.auth.sign_in_with_password({

            "email": email,

            "password": password

        })

        if response.user:

            # Store logged in user in session
            session["user"] = response.user.email

            flash(
                "Login Successful!",
                "success"
            )

            return redirect(
                url_for("dashboard.dashboard")
            )

        flash(
            "Invalid Email or Password",
            "danger"
        )

        return redirect(
            url_for("auth.login_page")
        )

    except Exception as e:

        print(e)

        flash(
            "Login Failed. Please try again.",
            "danger"
        )

        return redirect(
            url_for("auth.login_page")
        )


# ==============================
# Logout
# ==============================

@auth_bp.route("/logout")
def logout():

    session.clear()

    flash(
        "Logged Out Successfully",
        "success"
    )

    return redirect(
        url_for("auth.login_page")
    )
from flask import session


@auth_bp.route("/logout")
def logout():

    session.clear()

    return redirect("/")