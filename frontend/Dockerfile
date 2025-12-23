# Stage 1: Сборка (Build)
FROM node:18-alpine as build

WORKDIR /app

# Копируем package.json и устанавливаем зависимости
COPY package.json package-lock.json ./
RUN npm install

# Копируем исходный код
COPY . .

# Переменная окружения для API (важно! указываем адрес бэкенда)
# Для локального докера бэкенд будет доступен по localhost:8000 с точки зрения БРАУЗЕРА
ENV VITE_API_URL=http://localhost:8000/api

# Собираем проект
RUN npm run build

# Stage 2: Запуск (Production Run)
FROM nginx:alpine

# Копируем собранные файлы из Stage 1 в папку Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Копируем конфиг Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Открываем порт 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
