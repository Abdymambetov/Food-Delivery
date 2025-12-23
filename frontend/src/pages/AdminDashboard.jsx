import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ordersAPI } from '../services/api';
import { useAuthStore } from '../store';
import './AdminDashboard.css';

const STATUS_COLORS = {
  new: '#ff4444',
  preparing: '#ff9800',
  delivering: '#2196f3',
  completed: '#4caf50',
  cancelled: '#757575',
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 10000); // Auto-refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const loadOrders = async () => {
    try {
      const response = await ordersAPI.getAll();
      setOrders(response.data);
    } catch (error) {
      toast.error('Ошибка загрузки заказов');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus);
      toast.success('Статус обновлен');
      loadOrders();
    } catch (error) {
      toast.error('Ошибка обновления статуса');
    }
  };

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      new: 'preparing',
      preparing: 'delivering',
      delivering: 'completed',
    };
    return statusFlow[currentStatus];
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>🛡️ Панель администратора</h1>
        <button onClick={logout}>Выход</button>
      </header>

      <div className="admin-content">
        <div className="stats">
          <div className="stat-card">
            <h3>Всего заказов</h3>
            <p>{orders.length}</p>
          </div>
          <div className="stat-card">
            <h3>Новые</h3>
            <p>{orders.filter((o) => o.status === 'new').length}</p>
          </div>
          <div className="stat-card">
            <h3>В работе</h3>
            <p>{orders.filter((o) => ['preparing', 'delivering'].includes(o.status)).length}</p>
          </div>
          <div className="stat-card">
            <h3>Завершено</h3>
            <p>{orders.filter((o) => o.status === 'completed').length}</p>
          </div>
        </div>

        <div className="orders-list">
          {loading ? (
            <div className="loading">Загрузка...</div>
          ) : orders.length === 0 ? (
            <div className="empty">Заказов пока нет</div>
          ) : (
            orders.map((order) => (
              <motion.div
                key={order.id}
                className="order-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="order-header">
                  <h3>Заказ #{order.id}</h3>
                  <span
                    className="status-badge"
                    style={{ background: STATUS_COLORS[order.status] }}
                  >
                    {order.status_display}
                  </span>
                </div>

                <div className="order-details">
                  <p><strong>Клиент:</strong> {order.user_name}</p>
                  <p><strong>Адрес:</strong> {order.delivery_address}</p>
                  <p><strong>Телефон:</strong> {order.delivery_phone}</p>
                  <p><strong>Сумма:</strong> {order.total_amount} с</p>
                  {order.notes && <p><strong>Комментарий:</strong> {order.notes}</p>}
                </div>

                <div className="order-items">
                  <h4>Состав заказа:</h4>
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item">
                      <span>{item.product_name}</span>
                      <span>x{item.quantity}</span>
                      <span>{item.subtotal} с</span>
                    </div>
                  ))}
                </div>

                {getNextStatus(order.status) && (
                  <button
                    className="status-btn"
                    onClick={() => handleStatusChange(order.id, getNextStatus(order.status))}
                  >
                    {order.status === 'new' && 'Принять заказ'}
                    {order.status === 'preparing' && 'Отправить в доставку'}
                    {order.status === 'delivering' && 'Завершить заказ'}
                  </button>
                )}
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
