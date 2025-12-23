"""
Скрипт для создания тестовых данных
Запуск: python manage.py shell < create_test_data.py
"""

import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'food_delivery.settings')
django.setup()

from api.models import User, Category, Product, Order, OrderItem
from django.contrib.auth import get_user_model

User = get_user_model()

print("Starting test data creation...")

# Удаляем старые данные (опционально)
# User.objects.all().delete()
Category.objects.all().delete()
Product.objects.all().delete()

# Создаем пользователей
print("\nCreating users...")

admin, created = User.objects.get_or_create(
    username='admin',
    defaults={
        'email': 'admin@test.com',
        'role': 'admin',
        'phone': '+996555123456',
        'address': 'Бишкек, ул. Чуй 123'
    }
)
if created:
    admin.set_password('admin123')
    admin.save()
    print("Admin created: admin / admin123")
else:
    print("Admin already exists")

client, created = User.objects.get_or_create(
    username='client',
    defaults={
        'email': 'client@test.com',
        'role': 'client',
        'phone': '+996555654321',
        'address': 'Бишкек, ул. Ибраимова 45'
    }
)
if created:
    client.set_password('client123')
    client.save()
    print("Client created: client / client123")
else:
    print("Client already exists")

# Создаем категории
print("\nCreating categories...")

categories_data = [
    {'name': 'Пицца', 'slug': 'pizza', 'icon': ''},
    {'name': 'Бургеры', 'slug': 'burger', 'icon': ''},
    {'name': 'Салаты', 'slug': 'salad', 'icon': ''},
    {'name': 'Суши', 'slug': 'sushi', 'icon': ''},
    {'name': 'Напитки', 'slug': 'drink', 'icon': ''},
]

categories = {}
for cat_data in categories_data:
    cat, created = Category.objects.get_or_create(
        slug=cat_data['slug'],
        defaults=cat_data
    )
    categories[cat_data['slug']] = cat
    if created:
        print(f"Category created: {cat.name}")
    else:
        print(f"Category already exists: {cat.name}")

# Создаем продукты
print("\nCreating products...")

products_data = [
    # Пиццы
    {
        'name': 'Пицца Маргарита',
        'description': 'Классический сыр моцарелла и томаты',
        'price': 1100,
        'category': 'pizza',
        'image': 'products/pizza_margherita.jpg'
    },
    {
        'name': 'Пицца Пепперони',
        'description': 'Острая пепперони с сыром',
        'price': 1300,
        'category': 'pizza',
        'image': 'products/pizza_pepperoni.jpg'
    },
    {
        'name': 'Пицца 4 Сыра',
        'description': 'Моцарелла, пармезан, горгонзола, чеддер',
        'price': 1400,
        'category': 'pizza',
        'image': 'products/pizza_4cheeses.jpg'
    },
    
    # Бургеры
    {
        'name': 'Чизбургер',
        'description': 'Сочная говяжья котлета с чеддером',
        'price': 850,
        'category': 'burger',
        'image': 'products/burger_cheese.jpg'
    },
    {
        'name': 'Чикенбургер',
        'description': 'Хрустящее куриное филе',
        'price': 750,
        'category': 'burger',
        'image': 'products/burger_chicken.jpg'
    },
    {
        'name': 'Двойной Бургер',
        'description': 'Две котлеты, двойной сыр',
        'price': 1200,
        'category': 'burger',
        'image': 'products/burger_double.jpg'
    },
    
    # Салаты
    {
        'name': 'Салат Цезарь',
        'description': 'Свежий ромэн с соусом цезарь',
        'price': 700,
        'category': 'salad',
        'image': 'products/salad_caesar.jpg'
    },
    {
        'name': 'Греческий Салат',
        'description': 'Сыр фета, оливки и овощи',
        'price': 750,
        'category': 'salad',
        'image': 'products/salad_greek.jpg'
    },
    
    # Суши
    {
        'name': 'Суши Сет А',
        'description': 'Роллы с лососем и тунцом (12 шт)',
        'price': 1600,
        'category': 'sushi',
        'image': 'products/sushi_set_a.jpg'
    },
    {
        'name': 'Суши Сет Б',
        'description': 'Микс роллов с угрем (16 шт)',
        'price': 1900,
        'category': 'sushi',
        'image': 'products/sushi_set_b.jpg'
    },
    
    # Напитки
    {
        'name': 'Кола',
        'description': 'Охлажденная бутылка 0.5л',
        'price': 200,
        'category': 'drink',
        'image': 'products/drink_cola.jpg'
    },
    {
        'name': 'Апельсиновый Сок',
        'description': 'Свежевыжатый сок',
        'price': 250,
        'category': 'drink',
        'image': 'products/drink_orange.jpg'
    },
]

for prod_data in products_data:
    category_slug = prod_data.pop('category')
    prod, created = Product.objects.get_or_create(
        name=prod_data['name'],
        defaults={
            **prod_data,
            'category': categories[category_slug]
        }
    )
    if created:
        print(f"Product created: {prod.name} - {prod.price}")
    else:
        print(f"Product already exists: {prod.name}")

print("\nTest data created successfully!")
print("\nTest accounts:")
print("   Admin: admin / admin123")
print("   Client: client / client123")
print("\nRun server: python manage.py runserver")
