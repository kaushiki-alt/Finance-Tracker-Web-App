from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy.orm import Mapped, mapped_column
from decimal import Decimal
from datetime import datetime

db = SQLAlchemy()


class User(db.Model):
    __tablename__ = 'users'
    id: Mapped[int] = db.Column(db.Integer, primary_key=True)
    username: Mapped[str] = db.Column(db.String(80), unique=True)
    email: Mapped[str] = db.Column(db.String(80), unique=True, nullable=False)
    password_hash:Mapped[str] = db.Column(db.String(128), nullable=False)
    initial_balance: Mapped[Decimal] = db.Column(db.Numeric(10, 2), nullable=False, default=Decimal('0.00'))


    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def __repr__(self):
        return f'<Username {self.username}\nEmail {self.email}>'
    

class Transactions(db.Model):
    __tablename__ = 'transactions'
    id: Mapped[int] = db.Column(db.Integer, primary_key=True)
    user_id: Mapped[int] = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    amount: Mapped[Decimal] = db.Column(db.Numeric(10, 2), nullable=False)
    type: Mapped[str] = db.Column(db.String(10), nullable=False)  # 'income' or 'expense'
    date: Mapped[datetime] = db.Column(db.DateTime, nullable=False)


class Notes(db.Model):
    __tablename__ = 'notes'
    id: Mapped[int] = db.Column(db.Integer, primary_key=True)
    user_id: Mapped[int] = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    content: Mapped[str] = db.Column(db.Text, nullable = False)
    created_at:Mapped[datetime] = db.Column(db.DateTime, nullable=False)
    created_for:Mapped[datetime] = db.Column(db.DateTime, nullable=False)



