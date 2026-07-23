from functools import wraps

from flask import redirect, session


def login_required(function):

    @wraps(function)

    def wrapper(*args, **kwargs):

        if "user" not in session:

            return redirect("/")

        return function(*args, **kwargs)

    return wrapper