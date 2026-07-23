from flask import (
    Blueprint,
    render_template,
    request,
    jsonify
)

from services.orders_service import (
    get_all_orders,
    update_status,
    delete_order
)

from utils.auth import login_required

orders_bp = Blueprint(
    "orders",
    __name__
)


@orders_bp.route("/orders")
@login_required
def orders():

    orders = get_all_orders()

    return render_template(
        "orders/orders.html",
        orders=orders
    )


# ==========================================
# Update Status
# ==========================================

@orders_bp.route("/orders/update/<order_id>", methods=["POST"])
@login_required
def update_order(order_id):

    status = request.form.get("status")

    update_status(order_id, status)

    return jsonify({
        "success": True
    })


# ==========================================
# Delete
# ==========================================

@orders_bp.route("/orders/delete/<order_id>", methods=["DELETE"])
@login_required
def remove_order(order_id):

    delete_order(order_id)

    return jsonify({
        "success": True
    })