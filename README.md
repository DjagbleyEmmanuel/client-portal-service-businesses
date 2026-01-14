# Client Portal for Service Businesses

A complete SaaS solution for freelancers and small businesses to manage client interactions, share files, and handle invoices.

## Features

- **Multi-Tenant Portals**: Admins can create and customize portals for their brands.
- **Secure File Sharing**: Role-based access to files with expiration options.
- **Invoice Management**: Generate PDF invoices and accept payments via Stripe.
- **JWT Authentication**: Secure login and session management.
- **Mobile Friendly**: Fully responsive UI built with React and Tailwind CSS.
- **SaaS Ready**: Designed for scale with PostgreSQL and AWS S3 integration.

## Tech Stack

- **Backend**: Django, Django REST Framework, PostgreSQL, Redis, Celery.
- **Frontend**: React, Tailwind CSS, Vite, Lucide-React.
- **Payments**: Stripe Checkout.
- **Storage**: AWS S3 (via django-storages).
- **Invoicing**: ReportLab (PDF Generation).

## Setup Instructions

### Backend

1. Navigate to `backend/`
2. Create a virtual environment: `python3 -m venv venv`
3. Activate: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Configure `.env` with your Stripe and AWS keys.
6. Run migrations: `python manage.py migrate`
7. Start server: `python manage.py runserver`

### Frontend

1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

## Deployment

Provide a `docker-compose.yml` is included for containerized development and deployment.

## Localization

Default currency: **GHS (Ghanaian Cedi)**.
Default timezone: **GMT (Ghana)**.
