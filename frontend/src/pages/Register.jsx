import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { authAPI } from '../services/api';
import './Auth.css';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
    phone: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.password_confirm) {
      toast.error('Пароли не совпадают');
      return;
    }

    setLoading(true);
    try {
      await authAPI.register(formData);
      toast.success('Регистрация успешна! Войдите в аккаунт');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <motion.div className="auth-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="logo pulse">🍔</div>
        <h1>Регистрация</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Имя пользователя" value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })} required />
          <input type="email" placeholder="Email" value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          <input type="password" placeholder="Пароль" value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
          <input type="password" placeholder="Подтвердите пароль" value={formData.password_confirm}
            onChange={(e) => setFormData({ ...formData, password_confirm: e.target.value })} required />
          <input type="tel" placeholder="Телефон" value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          <input type="text" placeholder="Адрес" value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
          <button type="submit" disabled={loading}>
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>
        <p className="auth-link">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
      </motion.div>
    </div>
  );
}
