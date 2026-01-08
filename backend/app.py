from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
import os
from routes.auth import auth_bp
from routes.admin import admin_bp
from routes.manufacturer import manufacturer_bp
from routes.farmer import farmer_bp

load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev_secret_key')
    
    # Register Blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(manufacturer_bp, url_prefix='/api/manufacturer')
    app.register_blueprint(farmer_bp, url_prefix='/api/farmer')
    
    @app.route('/')
    def index():
        return {"message": "SeedGuard API is running"}

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
