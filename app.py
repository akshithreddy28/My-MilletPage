from flask import Flask

from config import Config

from routes.auth import auth_bp
from routes.dashboard import dashboard_bp
from routes.orders import orders_bp
from routes.sales import sales_bp
from routes.tracking import tracking_bp
from routes.settings import settings_bp

app = Flask(__name__)
app.config.from_object(Config)
app.secret_key = Config.SECRET_KEY

app.register_blueprint(auth_bp)
app.register_blueprint(dashboard_bp)
app.register_blueprint(orders_bp)
app.register_blueprint(sales_bp)
app.register_blueprint(tracking_bp)
app.register_blueprint(settings_bp)

if __name__ == "__main__":
    app.run(debug=True)