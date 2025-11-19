from flask import Blueprint
from .auth import auth_bp
from .products import products_bp
from .admin import admin_bp

api_bp = Blueprint('api', __name__)

api_bp.register_blueprint(auth_bp, url_prefix='/auth')
api_bp.register_blueprint(products_bp, url_prefix='/products')
api_bp.register_blueprint(admin_bp, url_prefix='/admin')