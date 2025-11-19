from flask import Flask, jsonify
from flask_jwt_extended import JWTManager
from pymongo import MongoClient
from flask_cors import CORS
import os

def create_app():
    app = Flask(__name__)
    
    # Load config
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'your-secret-key-change-this')
    app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'your-jwt-secret-change-this')
    
    # Initialize extensions
    jwt = JWTManager(app)
    CORS(app)
    
    # MongoDB connection
    mongo_uri = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/smartbuy')
    client = MongoClient(mongo_uri)
    app.db = client.smartbuy
    
    # Create text index for search (one-time setup on startup)
    try:
        app.db.products.create_index([('title', 'text'), ('description', 'text')])
        print("MongoDB text index created successfully.")
    except Exception as e:
        print(f"Index creation failed (may already exist): {e}")
    
    # Register blueprints
    from .api import api_bp
    app.register_blueprint(api_bp, url_prefix='/api')
    
    # Root route for testing
    @app.route('/', methods=['GET'])
    def index():
        return jsonify({
            "message": "Welcome to SmartBuy API!",
            "version": "1.0",
            "endpoints": {
                "Auth": "/api/auth/login (POST)",
                "Products": "/api/products (GET with filters)",
                "Categories": "/api/products/categories (GET)",
                "Platforms": "/api/products/platforms (GET)",
                "Admin (JWT required)": "/api/admin/scrape (POST)"
            },
            "docs": "Use tools like Postman or curl to test.",
            "frontend": "Run the React app on http://localhost:3000 to interact."
        }), 200
    
    return app