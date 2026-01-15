# Как запустить проект?

### 1. Создаем виртуальное окружение:
```bash
  python -m venv venv
```

### 2. Активируем его:
```bash
  venv\Scripts\activate
```

### 3. Устанавливаем зависимости: 
```bash
  pip install -r requirements.txt
```

### 4. Переходим в папку сервера:
```bash
  cd backend
```

### 5. Создаем файл .env в backend:
```
SECRET_KEY=
DEBUG=
ALLOWED_HOSTS=
CORS_ALLOWED_ORIGINS=
DB_NAME=
DB_USER=
DB_PASSWORD=
DB_HOST=
DB_PORT=
```

### 6. Мигрируем:
```bash
  python manage.py migrate
```

### 7. Запускаем сервер:
```bash
  python manage.py runserver
```

### 8. Переход в папку frontend:
```bash
  cd ../frontend
```

### 9. Устанавливаем зависимости:
```bash
  npm install
```

### 10. Запускаем клиентскую часть:
```bash
  npm run dev
```