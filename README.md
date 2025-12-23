# 🍕 Food Delivery Web App

Полноценное веб-приложение доставки еды на стеке **React + Django**.
Включает клиентскую часть, админ-панель, JWT-авторизацию и трекер заказов.

---

## 🚀 Как запустить

### Вариант 1: Docker (Рекомендуемый)

Самый простой способ. Запускает всё: бэкенд, фронтенд и базу данных.

```bash
docker-compose up --build
```

- **Сайт:** http://localhost:3000
- **API:** http://localhost:8000
- **Документация API:** http://localhost:8000/swagger/

### Вариант 2: Ручной запуск

Если не хотите использовать Docker.

**Backend:**

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate      # или .\venv\Scripts\python.exe, если есть проблемы в PowerShell
pip install -r requirements.txt
python manage.py migrate
python create_test_data.py   # Создать тестовые данные
python manage.py runserver
```

**Frontend:**

```powershell
cd frontend
npm install
cmd /c "npm run dev"         # Используйте cmd /c, если PowerShell блокирует скрипты
```

- **Сайт:** http://localhost:5173

---

## 🔐 Доступы

- **Администратор:** `admin` / `admin123`
- **Клиент:** `client` / `client123`

---

## ✨ Функциональность

### Для Клиента

- **Просмотр меню**: Фильтрация по категориям (Пицца, Бургеры, Суши).
- **Поиск**: Живой поиск товаров.
- **Корзина**: Добавление/удаление, подсчет суммы.
- **Заказ**: Оформление с адресом и комментариями.
- **История**: Просмотр списка своих заказов.
- **Трекер**: Отслеживание статуса заказа в реальном времени с анимацией курьера 🛵.

### Для Админа

- **Дашборд**: Просмотр всех заказов.
- **Управление**: Смена статусов (Принят -> Готовится -> В пути -> Доставлен).
- **Статистика**: Общая сумма продаж.

---

## 📸 Картинки товаров

Чтобы товары были красивыми, добавьте картинки в папку `backend/media/products`.
Список файлов (jpg):

- `pizza_margherita.jpg`, `pizza_pepperoni.jpg`, `pizza_4cheeses.jpg`
- `burger_cheese.jpg`, `burger_chicken.jpg`, `burger_double.jpg`
- `salad_caesar.jpg`, `salad_greek.jpg`
- `sushi_set_a.jpg`, `sushi_set_b.jpg`
- `drink_cola.jpg`, `drink_orange.jpg`

---

## 🛠 Технологический стек

### Backend (Django 4.2)

- **Django REST Framework**: RESTful API.
- **SimpleJWT**: Авторизация по токенам.
- **drf-yasg**: Swagger документация.
- **SQLite**: База данных (легко сменить на PostgreSQL).

### Frontend (React 18 + Vite)

- **Zustand**: Управление стейтом (корзина, юзер).
- **Framer Motion**: Красивые анимации.
- **Axios**: Сетевые запросы с авто-обновлением токенов.
- **React Router**: Навигация.

---

## 📁 Структура проекта

- `backend/` - Серверная часть (Django)
- `frontend/` - Клиентская часть (React)
- `docker-compose.yml` - Конфигурация запуска в Docker
