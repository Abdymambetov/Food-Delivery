import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ordersAPI } from '../services/api';
import './OrderTracker.css';

const STEPS = [
  { status: 'new', label: 'Принят', icon: '📝' },
  { status: 'preparing', label: 'Готовится', icon: '🍳' },
  { status: 'delivering', label: 'В пути', icon: '🛵' },
  { status: 'completed', label: 'Доставлен', icon: '🎉' },
];

export default function OrderTracker() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  
  // Используем число (0-100) для прогресса
  const [courierProgress, setCourierProgress] = useState(0);

  useEffect(() => {
    loadOrder();
    const interval = setInterval(loadOrder, 5000); // Опрос сервера каждые 5 сек
    return () => clearInterval(interval);
  }, []);

  // Эффект для анимации движения
  useEffect(() => {
    if (!order) return;

    let animationId;

    if (order.status === 'delivering') {
      const startTime = Date.now();
      const duration = 60000; // 1 минута
      const startPos = 20;    // Выезжаем с кухни
      const endPos = 88;      // Подъезжаем к дому (оставляем место для иконки)

      const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1); // От 0 до 1
        
        // Вычисляем текущую позицию
        const currentPos = startPos + (endPos - startPos) * progress;
        setCourierProgress(currentPos);

        if (progress < 1) {
          animationId = requestAnimationFrame(animate);
        }
      };
      
      animate();
    } else {
      // Статические позиции для других статусов
      switch (order.status) {
        case 'new': setCourierProgress(5); break;
        case 'preparing': setCourierProgress(20); break;
        case 'completed': setCourierProgress(92); break; // Финиш
        default: setCourierProgress(0);
      }
    }

    return () => cancelAnimationFrame(animationId);
  }, [order?.status]);


  const loadOrder = async () => {
    try {
      const response = await ordersAPI.getById(orderId);
      setOrder(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getCurrentStepIndex = () => {
    if (!order) return 0;
    return STEPS.findIndex(step => step.status === order.status);
  };

  if (!order) return <div className="loading">Загрузка трекера...</div>;

  return (
    <div className="tracker-container">
      <header className="tracker-header">
        <button onClick={() => navigate('/orders')}>← Мои заказы</button>
        <h1>Отслеживание #{order.id}</h1>
      </header>

      <div className="status-timeline">
        {STEPS.map((step, index) => {
          const isActive = index <= getCurrentStepIndex();
          const isCurrent = index === getCurrentStepIndex();
          
          return (
            <div key={step.status} className={`step ${isActive ? 'active' : ''}`}>
              <div className="step-icon">
                <motion.span
                  animate={isCurrent ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {step.icon}
                </motion.span>
              </div>
              <div className="step-label">{step.label}</div>
              {index < STEPS.length - 1 && <div className="step-line" />}
            </div>
          );
        })}
      </div>

      <div className="map-container">
        <h3>📍 Карта курьера (Live)</h3>
        <div className="fake-map">
          <div className="route-line" />
          <div className="client-marker">🏠</div>
          <motion.div 
            className="courier-marker"
            animate={{ left: `${courierProgress}%` }}
            transition={order.status === 'delivering' ? { duration: 0, ease: "linear" } : { duration: 2, type: "spring" }}
          >
            🛵
            <div className="pulse-ring" />
          </motion.div>
        </div>
        <div className="eta">
          {order.status === 'delivering' ? 'Курьер будет через ~15 мин' : 
           order.status === 'preparing' ? 'Готовим ваш заказ...' :
           order.status === 'completed' ? 'Приятного аппетита!' : 'Ожидаем подтверждения'}
        </div>
      </div>

      <div className="order-details-card">
        <h3>Состав заказа</h3>
        {order.items.map((item) => (
          <div key={item.id} className="tracker-item">
            <span>{item.quantity}x {item.product_name}</span>
            <span>{item.subtotal} с</span>
          </div>
        ))}
        <div className="tracker-total">
          <span>Итого:</span>
          <span>{order.total_amount} с</span>
        </div>
      </div>
    </div>
  );
}
