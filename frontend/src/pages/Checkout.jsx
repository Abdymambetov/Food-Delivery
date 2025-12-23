import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ordersAPI } from '../services/api';
import { useCartStore } from '../store';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getTotal, clearCart, updateQuantity, removeItem } = useCartStore();
  const [formData, setFormData] = useState({
    delivery_address: '',
    delivery_phone: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: items.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
        ...formData,
      };

      await ordersAPI.create(orderData);
      toast.success('Заказ оформлен!');
      clearCart();
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Ошибка оформления заказа');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="checkout-container">
        <div className="empty-cart">
          <h2>Корзина пуста</h2>
          <button onClick={() => navigate('/')}>Вернуться к меню</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <header className="checkout-header">
        <button onClick={() => navigate('/')}>← Назад</button>
        <h1>Корзина</h1>
      </header>

      <div className="checkout-content">
        <div className="cart-items">
          <h2>Ваш заказ</h2>
          {items.map((item) => (
            <motion.div key={item.id} className="cart-item" layout>
              <div className="item-info">
                <h3>{item.name}</h3>
                <p>{item.price} с</p>
              </div>
              <div className="item-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                <button className="remove" onClick={() => removeItem(item.id)}>🗑️</button>
              </div>
            </motion.div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <h2>Детали доставки</h2>
          <input
            type="text"
            placeholder="Адрес доставки"
            value={formData.delivery_address}
            onChange={(e) => setFormData({ ...formData, delivery_address: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Телефон"
            value={formData.delivery_phone}
            onChange={(e) => setFormData({ ...formData, delivery_phone: e.target.value })}
            required
          />
          <textarea
            placeholder="Комментарий к заказу"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />

          <div className="total">
            <span>Итого:</span>
            <span>{getTotal().toFixed(0)} с</span>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Оформление...' : 'Подтвердить заказ'}
          </button>
        </form>
      </div>
    </div>
  );
}
