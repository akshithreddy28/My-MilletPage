from services.supabase_service import supabase


# ==========================================
# Get All Orders
# ==========================================

def get_all_orders():

    response = (
        supabase
        .table("orders")
        .select("""
            *,
            customers(full_name,email,phone)
        """)
        .order("created_at", desc=True)
        .execute()
    )

    return response.data


# ==========================================
# Get Single Order
# ==========================================

def get_order(order_id):

    response = (
        supabase
        .table("orders")
        .select("""
            *,
            customers(*)
        """)
        .eq("id", order_id)
        .single()
        .execute()
    )

    return response.data


# ==========================================
# Update Status
# ==========================================

def update_status(order_id, status):

    return (
        supabase
        .table("orders")
        .update({
            "order_status": status
        })
        .eq("id", order_id)
        .execute()
    )


# ==========================================
# Delete Order
# ==========================================

def delete_order(order_id):

    return (
        supabase
        .table("orders")
        .delete()
        .eq("id", order_id)
        .execute()
    )