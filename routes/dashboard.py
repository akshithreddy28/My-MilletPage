# =============================================
# Dashboard Routes
# =============================================

from flask import (
    Blueprint,
    render_template,
    jsonify
)

from utils.auth import login_required

from services.dashboard_service import (

    get_dashboard_stats,

    get_recent_orders,

    get_dashboard_chart_data

)

dashboard_bp = Blueprint(

    "dashboard",

    __name__

)


# =============================================
# Dashboard Page
# =============================================

@dashboard_bp.route("/dashboard")
@login_required
def dashboard():

    stats = get_dashboard_stats()

    recent_orders = get_recent_orders()

    return render_template(

        "dashboard/dashboard.html",

        stats=stats,

        recent_orders=recent_orders

    )


# =============================================
# Dashboard Charts API
# =============================================

@dashboard_bp.route("/dashboard/chart-data")
@login_required
def dashboard_chart_data():

    data = get_dashboard_chart_data()

    return jsonify(data)