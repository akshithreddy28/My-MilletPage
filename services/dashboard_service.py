# =============================================
# Dashboard Service
# =============================================

from services.supabase_service import supabase


# =============================================
# Dashboard Statistics
# =============================================

def get_dashboard_stats():

    orders = (
        supabase
        .table("orders")
        .select("*", count="exact")
        .execute()
    )

    customers = (
        supabase
        .table("customers")
        .select("*", count="exact")
        .execute()
    )

    products = (
        supabase
        .table("products")
        .select("*", count="exact")
        .execute()
    )

    pending = (
        supabase
        .table("orders")
        .select("*", count="exact")
        .eq("order_status", "Processing")
        .execute()
    )

    delivered = (
        supabase
        .table("orders")
        .select("*", count="exact")
        .eq("order_status", "Delivered")
        .execute()
    )

    revenue = (
        supabase
        .table("orders")
        .select("total_amount")
        .execute()
    )

    total_revenue = 0

    for row in revenue.data:

        if row["total_amount"]:

            total_revenue += float(row["total_amount"])

    return {

        "orders": orders.count,

        "customers": customers.count,

        "products": products.count,

        "pending": pending.count,

        "delivered": delivered.count,

        "revenue": round(total_revenue, 2)

    }


# =============================================
# Recent Orders
# =============================================

def get_recent_orders():

    response = (
        supabase
        .table("orders")
        .select("""
            *,
            customers(full_name)
        """)
        .order("created_at", desc=True)
        .limit(5)
        .execute()
    )

    return response.data


# =============================================
# Revenue Chart
# =============================================

def get_revenue_chart():

    response = (
        supabase
        .table("orders")
        .select("created_at,total_amount")
        .order("created_at")
        .execute()
    )

    months = [
        "Jan", "Feb", "Mar",
        "Apr", "May", "Jun",
        "Jul", "Aug", "Sep",
        "Oct", "Nov", "Dec"
    ]

    revenue = [0] * 12

    for row in response.data:

        month = int(row["created_at"][5:7]) - 1

        revenue[month] += float(row["total_amount"] or 0)

    return {

        "labels": months,

        "data": revenue

    }


# =============================================
# Orders Chart
# =============================================

def get_orders_chart():

    response = (
        supabase
        .table("orders")
        .select("created_at")
        .execute()
    )

    months = [
        "Jan", "Feb", "Mar",
        "Apr", "May", "Jun",
        "Jul", "Aug", "Sep",
        "Oct", "Nov", "Dec"
    ]

    orders = [0] * 12

    for row in response.data:

        month = int(row["created_at"][5:7]) - 1

        orders[month] += 1

    return {

        "labels": months,

        "data": orders

    }


# =============================================
# Order Status Chart
# =============================================

def get_status_chart():

    processing = (
        supabase
        .table("orders")
        .select("*", count="exact")
        .eq("order_status", "Processing")
        .execute()
    )

    shipped = (
        supabase
        .table("orders")
        .select("*", count="exact")
        .eq("order_status", "Shipped")
        .execute()
    )

    delivered = (
        supabase
        .table("orders")
        .select("*", count="exact")
        .eq("order_status", "Delivered")
        .execute()
    )

    cancelled = (
        supabase
        .table("orders")
        .select("*", count="exact")
        .eq("order_status", "Cancelled")
        .execute()
    )

    return {

        "labels": [

            "Processing",

            "Shipped",

            "Delivered",

            "Cancelled"

        ],

        "data": [

            processing.count,

            shipped.count,

            delivered.count,

            cancelled.count

        ]

    }


# =============================================
# Top Products Chart
# =============================================

def get_top_products_chart():

    response = (
        supabase
        .table("products")
        .select("product_name,stock")
        .order("stock", desc=True)
        .limit(5)
        .execute()
    )

    labels = []

    values = []

    for row in response.data:

        labels.append(row["product_name"])

        values.append(row["stock"])

    return {

        "labels": labels,

        "data": values

    }


# =============================================
# Complete Dashboard Data
# =============================================

def get_dashboard_chart_data():

    return {

        "revenue": get_revenue_chart(),

        "orders": get_orders_chart(),

        "status": get_status_chart(),

        "products": get_top_products_chart()

    }