import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ordersAPI } from '../services/api';
import './Orders.css';

const STATUS_LABELS = {
  new: 'Создан',
  preparing: 'Готовится',
  delivering: 'В пути',
  completed: 'Доставлен',
  cancelled: 'Отменен',
};

const STATUS_COLORS = {
  new: '#ff4444',
  preparing: '#ff9800',
  delivering: '#2196f3',
  completed: '#4caf50',
  cancelled: '#757575',
};

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data);
    } catch (error) {
      toast.error('Ошибка загрузки заказов');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="orders-container">
      <header className="orders-header">
        <button className="back-btn" onClick={() => navigate('/')}>← Назад</button>
        <h1>Мои заказы</h1>
      </header>

      <div className="orders-list">
        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : orders.length === 0 ? (
          <div className="empty">У вас пока нет заказов</div>
        ) : (
          orders.map((order) => (
            <motion.div
              key={order.id}
              className="order-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => navigate(`/track/${order.id}`)}
              whileHover={{ scale: 1.02 }}
            >
              <div className="order-top">
                <h3>Заказ #{order.id}</h3>
                <span
                  className="status-badge"
                  style={{ background: STATUS_COLORS[order.status] }}
                >
                  {STATUS_LABELS[order.status]}
                </span>
              </div>
              
              <div className="order-summary">
                <p>{order.items.length} товаров на сумму <strong>{order.total_amount} с</strong></p>
                <p className="date">{new Date(order.created_at).toLocaleDateString()}</p>
              </div>

              <div className="order-preview">
                {order.items.slice(0, 3).map((item, index) => (
                  <span key={index} className="preview-item">{item.product_name}</span>
                ))}
                {order.items.length > 3 && <span>...</span>}
              </div>

              <button className="track-btn">Отследить заказ →</button>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
