# PostDesk

A simple web app to create and delete posts.

- **Backend**: Django REST Framework (DRF)
- **Frontend**: React (Vite) + Tailwind CSS

*Note: Posts are stored in a Python list. If you restart the backend server, the posts will reset.*

---

## How to Run

### 1. Run the Backend
Open a terminal and run:
```
cd backend
pip install -r requirements.txt
python manage.py runserver
```
*The API runs on http://localhost:8000*

### 2. Run the Frontend
Open a new terminal and run:
```
cd frontend
npm install
npm run dev
```
*The website runs on http://localhost:5173*

---

## API Endpoints

- **GET `/posts`**: Get all posts.
- **POST `/posts`**: Create a new post (requires `title` and `body` parameters).
- **DELETE `/posts/<id>`**: Delete a post by its ID (e.g. `/posts/2`).

---


