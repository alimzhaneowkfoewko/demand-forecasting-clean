# Платформа прогнозирования спроса

Современное веб-приложение для эффективного прогнозирования спроса, созданное с использованием React и Django.

## Project Structure

```
.
├── frontend/           # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
├── backend/           # Django application
│   ├── api/
│   │   ├── forecast/
│   │   ├── cases/
│   │   ├── blog/
│   │   └── auth/
│   └── requirements.txt
└── README.md
```

## Setup Instructions

### Frontend Setup
1. Navigate to frontend directory
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

### Backend Setup
1. Navigate to backend directory
2. Create virtual environment: `python -m venv venv`
3. Activate virtual environment: `source venv/bin/activate` (Linux/Mac) or `venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Run migrations: `python manage.py migrate`
6. Start development server: `python manage.py runserver`

## Features
- Interactive demand forecasting dashboard
- Case studies showcase
- Blog section
- User authentication
- API integration
- Responsive design with Tailwind CSS 