// Home.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { productsAPI, categoriesAPI } from '../services/api';
import { useAuthStore, useCartStore } from '../store';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { items, addItem, getTotal, getItemCount } = useCartStore();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, [selectedCategory]);

  const loadCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await productsAPI.getAll(selectedCategory);
      setProducts(response.data);
    } catch (error) {
      toast.error('Ошибка загрузки продуктов');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query) {
      loadProducts();
      return;
    }
    try {
      const response = await productsAPI.search(query);
      setProducts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddToCart = (product) => {
    addItem(product);
    toast.success(`${product.name} добавлен в корзину`);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-container">
      <header className="header">
        <div className="header-top">
          <div>
            <h2>📍 Доставка</h2>
            <h1>Главная</h1>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="profile-btn" onClick={() => navigate('/orders')}>📦 Заказы</button>
            <button className="profile-btn" onClick={logout}>Выход</button>
          </div>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Найти еду..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <div className="categories">
          <button
            className={!selectedCategory ? 'active' : ''}
            onClick={() => setSelectedCategory(null)}
          >
            Все
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={selectedCategory === cat.slug ? 'active' : ''}
              onClick={() => setSelectedCategory(cat.slug)}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </header>

      <main className="products-grid">
        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : (
          filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="product-image">
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  <div className="placeholder">🍽️</div>
                )}
                <div className="price-tag">{product.price} с</div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <button onClick={() => handleAddToCart(product)}>В корзину</button>
              </div>
            </motion.div>
          ))
        )}
      </main>

      {getItemCount() > 0 && (
        <motion.div
          className="cart-bar"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          onClick={() => navigate('/checkout')}
        >
          <span>{getItemCount()} товаров</span>
          <span>{getTotal().toFixed(0)} с</span>
        </motion.div>
      )}
    </div>
  );
}
