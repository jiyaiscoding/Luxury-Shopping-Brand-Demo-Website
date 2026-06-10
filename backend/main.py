from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import time
import re

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class ChatRequest(BaseModel):
    message: str

class PaymentRequest(BaseModel):
    cart: list
    total: float

class ContactRequest(BaseModel):
    name: str
    email: str
    message: str

# Sample products
products = [
    {
        "id": 1,
        "name": "Silk Evening Gown",
        "price": 200000.00,
        "imageURL": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 2,
        "name": "Cashmere Sweater",
        "price": 95000.00,
        "imageURL": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 3,
        "name": "Leather Handbag",
        "price": 150000.00,
        "imageURL": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 4,
        "name": "Diamond Ring",
        "price": 400000.00,
        "imageURL": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 5,
        "name": "Designer Sunglasses",
        "price": 75000.00,
        "imageURL": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 6,
        "name": "Velvet Blazer",
        "price": 120000.00,
        "imageURL": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 7,
        "name": "Gold Watch",
        "price": 250000.00,
        "imageURL": "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 8,
        "name": "Leather Heels",
        "price": 130000.00,
        "imageURL": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"
    },
    {
        "id": 9,
        "name": "Tweed Jacket",
        "price": 110000.00,
        "imageURL": "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80"
    }
]
@app.get("/products")
def get_products():
    return products

@app.post("/process-payment")
def process_payment(request: PaymentRequest):
    # Simulate payment processing delay
    time.sleep(2)
    return {"status": "Payment Successful", "message": "Thank you for your purchase!"}

@app.post("/chat")
def chat(request: ChatRequest):
    message = request.message.lower()
    response = "I'm here to assist you with your luxury fashion needs. How may I help you today?"

    if "material" in message:
        response = "Our pieces are crafted from the finest materials, including Italian silk and hand-sourced cashmere, ensuring unparalleled comfort and elegance."
    elif "price" in message or "cost" in message:
        response = "Our luxury items range from ₹45,000 to ₹4,00,000, reflecting the premium quality and craftsmanship."
    elif "size" in message:
        response = "We offer custom sizing to ensure a perfect fit. Please provide your measurements."
    elif "shipping" in message:
        response = "We provide complimentary worldwide shipping with insured delivery."
    elif "return" in message:
        response = "Our return policy allows for exchanges within 30 days of purchase."

    return {"response": response}

@app.post("/contact-submit")
def contact_submit(request: ContactRequest):
    # In a real app, you'd send an email or save to database
    print(f"Contact form submitted: {request.name}, {request.email}, {request.message}")
    return {"status": "Message sent successfully"}