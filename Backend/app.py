from flask import Flask, request, jsonify
from datetime import datetime
import os
from decimal import Decimal
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from dotenv import load_dotenv
from models import db, User, Transactions, Notes
from flask_cors import CORS
from werkzeug.security import check_password_hash, generate_password_hash

load_dotenv()

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)

# Configuration for SQLite database
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('SQLALCHEMY_DATABASE_URI')
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', os.getenv('SECRET_KEY')) # It's better to use a dedicated key
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Secret key for Jwt is left
jwt = JWTManager(app)
db.init_app(app)

# Basic test route  # For debugging
@app.route("/")
def hello_world():
    return "<p>Hello, World!</p>"

# route for signup
@app.route('/api/register', methods=['POST']) 
def register():
    data = request.get_json()

    username = data.get("username")
    email = data.get("email")
    password = data.get("password")
    initial_balance_str = data.get("balance", "0.00")

    if not username or not password or not email:
        return jsonify(message='Username, email, and password are required'), 400
    
    try:
        initial_balance = Decimal(initial_balance_str)
    except (ValueError, TypeError):
        return jsonify({"message": "Invalid format for initial balance."}), 400

    if User.query.filter((User.username == username) | (User.email == email)).first():
        return jsonify({"message": "Username already exists!"}), 409
    
    new_user = User(username=username, email=email, initial_balance = initial_balance)
    new_user.set_password(password)

    try:
        db.session.add(new_user)
        db.session.commit()
        access_token = create_access_token(identity=str(new_user.id))  # Store as string
        return jsonify({"message": "Successfully Registered!", "access_token": access_token}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"message": "An error occurred during registration."}), 500

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    email = data.get("email")

    # Allow login with either username or email
    login_identifier = username or email
    if not login_identifier:
        return jsonify({"message": "Username or email is required"}), 400
    user = User.query.filter((User.username == login_identifier) | (User.email == login_identifier)).first()
    if user and user.check_password(password):
        access_token = create_access_token(identity=str(user.id))
        return jsonify({"message": "Login successful!", "username": username, "access_token": access_token}), 200
    else:
        return jsonify({"message": "Invalid credentials"}), 401
    
@app.route("/me", methods=["GET"])
@jwt_required()
def me():
    current_user = get_jwt_identity()
    user = User.query.get(current_user)  # fetch from DB
    return jsonify({
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "initial_balance" : user.initial_balance
    })


@app.route('/api/protected', methods=['POST'])
@jwt_required()
def protected():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    if user:
        return jsonify(logged_in_as=user.username, message="You have access to protected data!"), 200
    return jsonify(message="User not found (token invalid or user deleted)"), 404

# transaction route --- add transaction
@app.route('/transactions', methods=['POST'])
@jwt_required()
def add_transaction():
    user_id = get_jwt_identity()
    data = request.get_json()

    # Basic validation
    if not data.get('amount') or not data.get('type') or not data.get('date'):
        return jsonify({"error": "Amount, type, and date are required"}), 400

    if data['type'] not in ['income', 'expense']:
        return jsonify({"error": "Type must be 'income' or 'expense'"}), 400

    try:
        transaction_date = datetime.strptime(data['date'], "%Y-%m-%d").date()
        amount = Decimal(data['amount'])
    except ValueError:
        return {"msg": "Invalid date format (use YYYY-MM-DD) or amount format."}, 400

    transaction = Transactions(
        user_id = user_id,
        amount = amount,
        type = data['type'],
        date = transaction_date
    )
    
    db.session.add(transaction)
    db.session.commit()
    # It's good practice to return the created object with a 201 status
    return jsonify(id=transaction.id, amount=str(transaction.amount), date=transaction.date.isoformat(), type=transaction.type), 201

# transaction route --- shows all transactions 
@app.route('/transactions', methods=['GET'])
@jwt_required()
def show_transactions():
    user_id = int(get_jwt_identity())  # Convert back to int
    transactions = Transactions.query.filter_by(user_id = user_id ).order_by(Transactions.date.desc()).all()
    
    result = [{
        "id": transaction.id,
        "amount": str(transaction.amount), # Convert Decimal to string for JSON
        "date": transaction.date.strftime("%Y-%m-%d"),  # Only date, no time
        "type": transaction.type,
    } for transaction in transactions]

    return jsonify(result)

# transaction route --- edit the transactions
@app.route('/transactions/<int:id>', methods = ["PUT"])
@jwt_required()
def edit_transaction(id):
    user_id = get_jwt_identity()
    # Ensure the user can only edit their own transactions
    transaction = Transactions.query.filter_by(id=id, user_id=user_id).first()
    if not transaction:
        return jsonify({"error": "Transaction not found"}), 404

    data = request.get_json()

    if 'amount' in data:
        try:
            transaction.amount = Decimal(data['amount'])
        except (ValueError, TypeError):
            return jsonify({"error": "Invalid amount format."}), 400
    if 'type' in data:
        if data['type'] not in ['income', 'expense']:
            return jsonify({"error": "Type must be 'income' or 'expense'"}), 400
        transaction.type = data['type']
    if 'date' in data:
        try:
            transaction.date = datetime.strptime(data['date'], "%Y-%m-%d").date()
        except (ValueError, TypeError):
            return jsonify({"error": "Invalid date format."}), 400

    db.session.commit()
    return jsonify({"message": "Transaction updated successfully"}), 200
# transaction route --- delete the transactions
@app.route('/transactions/<int:id>', methods = ["DELETE"])
@jwt_required()
def delete_transaction(id):
    user_id = get_jwt_identity()
    # Ensure the user can only delete their own transactions
    transaction = Transactions.query.filter_by(id=id, user_id=user_id).first()
    if not transaction:
        return jsonify({"error": "Note not found"}), 404

    db.session.delete(transaction)
    db.session.commit()
    return jsonify({"message": "Note deleted successfully"}), 200

@app.route('/notes', methods = ['GET'])
@jwt_required()
def notes():
    user_id = int(get_jwt_identity())
    notes = Notes.query.filter_by(user_id = user_id ).order_by(Notes.created_at.desc()).all()

    result = [
        {
            'id' : note.id,
            'content': note.content,
            'created_at' : note.created_at.strftime('%Y-%m-%d'),
            'created_for': note.created_for.strftime('%Y-%m-%d'),
        } for note in notes
    ]

    return jsonify(result)

@app.route('/notes', methods = ['POST'])
@jwt_required()
def add_note():
    user_id = int(get_jwt_identity())
    data = request.get_json()

    # if any basic validation

    notes = Notes(
        user_id = user_id,
        content =  str(data['content']),
        created_at =  datetime.now().date(),
        created_for = datetime.strptime(data['created_for'], "%Y-%m-%d").date(),
    )

    db.session.add(notes)
    db.session.commit()

    return jsonify(user_id = user_id,
        content = str(notes.content),
        created_at = notes.created_at.isoformat(),
        created_for = notes.created_for.isoformat(),
)


@app.route('/notes/<int:id>', methods = ["PUT"])
@jwt_required()
def edit_note(id):
    user_id = get_jwt_identity()
    # Ensure the user can only edit their own notes
    note = Notes.query.filter_by(id=id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "note not found"}), 404

    data = request.get_json()

    try:
        if 'content' in data:
            note.content = str(data['content'])
        if 'created_for' in data:
            note.created_for = datetime.strptime(data['created_for'], "%Y-%m-%d").date()
    except (ValueError, TypeError):
        return jsonify({"error": "Invalid data format provided."}), 400
    except Exception:
        return jsonify({"error": "An unexpected error occurred."}), 500

    db.session.commit()
    return jsonify({"message": "Note updated successfully"}), 200

# note route --- delete the notes
@app.route('/notes/<int:id>', methods = ["DELETE"])
@jwt_required()
def delete_note(id):
    user_id = get_jwt_identity()
    # Ensure the user can only delete their own notes
    note = Notes.query.filter_by(id=id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "note not found"}), 404

    db.session.delete(note)
    db.session.commit()
    return jsonify({"message": "note deleted successfully"}), 200



  


if __name__ == '__main__':
    with app.app_context():
        # ensures the database tables are created when you run app.py directlyase tables are created when you run app.py directly
        db.create_all() # Creates tables if they don't exist
        print("Database tables created/checked.")
    app.run(debug=True)
    