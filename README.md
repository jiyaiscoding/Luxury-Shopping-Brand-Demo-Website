# à la mode - Luxury Fashion E-commerce Website

A cohesive, multi-page luxury fashion website featuring a storefront, editorial "About" page, "Contact" page, and a Python-powered AI Concierge.

## Features

### Frontend
- Elite sophisticated design with black and gold color palette
- Persistent glassmorphism header with logo
- Product storefront with 20 luxury items in INR
- Slide-out cart drawer with localStorage persistence
- Fade-in scroll animations using Intersection Observer
- Floating AI Concierge chat widget
- Contact form
- Checkout page with simulated payment

### Backend
- FastAPI server with CORS enabled
- Product API endpoint returning 20 luxury fashion items in INR
- AI Concierge with keyword-based responses
- Contact form submission
- Simulated payment processing with delay

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Python, FastAPI, Pydantic
- **Styling**: Custom CSS with black/gold theme
- **Interactivity**: Vanilla JavaScript with Fetch API

## Setup Instructions

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

The server will start on `http://127.0.0.1:8000`.

### Frontend
1. Open `frontend/index.html` in a web browser.

Since the frontend uses file:// protocol and fetches from localhost, ensure CORS is enabled (which it is in the backend).

## API Endpoints

- `GET /products`: Returns list of 20 luxury fashion products in INR
- `POST /chat`: AI concierge chat with keyword matching
- `POST /contact-submit`: Handles contact form submissions
- `POST /process-payment`: Simulates payment processing

## Deployment on Google Cloud Run

1. Authenticate with Google Cloud:
   ```bash
   gcloud auth login
   ```

2. Set the project:
   ```bash
   gcloud config set project root-arcanum-495106-u6
   ```

3. Build and push the Docker image:
   ```bash
   gcloud builds submit --tag gcr.io/root-arcanum-495106-u6/alamode-backend
   ```

4. Deploy to Cloud Run:
   ```bash
   gcloud run deploy alamode-backend --image gcr.io/root-arcanum-495106-u6/alamode-backend --platform managed --region us-central1 --allow-unauthenticated
   ```

Note: Ensure billing is enabled on the project and you have necessary permissions.

## Project Structure
```
project/
├── frontend/
│   ├── index.html      # Home/Shop page
│   ├── about.html      # Brand story page
│   ├── contact.html    # Contact page
│   ├── checkout.html   # Checkout page
│   ├── style.css       # Global styles
│   └── script.js       # JavaScript functionality
├── backend/
│   ├── main.py         # FastAPI application
│   └── requirements.txt # Python dependencies
├── Dockerfile          # Container configuration
├── .dockerignore       # Docker ignore file
└── README.md           # This file
```

## AI Concierge Logic
The AI concierge responds based on keywords:
- "material": Talks about Italian silk and hand-sourced cashmere
- "price"/"cost": Mentions price range
- "size": Offers custom sizing
- "shipping": Complimentary worldwide shipping
- "return": 30-day return policy
- Default: General assistance message

## Notes
- Cart data persists in localStorage
- Payment simulation includes a 2-second delay
- All requests use Pydantic models for validation
- Prices are in Indian Rupees (INR)
- Images sourced from Unsplash for high-quality fashion photos
- CORS is configured to allow frontend-backend communication