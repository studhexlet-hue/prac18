import { useState } from 'react';

// ========== Задание 1. Счётчик с кнопкой «Сброс» ==========
function SimpleCounter() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.taskBlock}>
      <h3>🔢 Задание 1: Счётчик</h3>
      <p>Текущее значение: <strong>{count}</strong></p>
      <button style={styles.button} onClick={() => setCount(count + 1)}>+1</button>
      <button style={styles.button} onClick={() => setCount(count - 1)}>-1</button>
      <button style={styles.button} onClick={() => setCount(0)}>Сброс</button>
    </div>
  );
}

// ========== Задание 2. Переключатель цвета фона ==========
function ColorChanger() {
  const [color, setColor] = useState('white');

  return (
    <div style={{ ...styles.taskBlock, backgroundColor: color }}>
      <h3>🎨 Задание 2: Цвет фона</h3>
      <p>Текущий цвет: <strong>{color}</strong></p>
      <button style={styles.button} onClick={() => setColor('red')}>🔴 Красный</button>
      <button style={styles.button} onClick={() => setColor('blue')}>🔵 Синий</button>
    </div>
  );
}

// ========== Задание 3. Поле ввода с отображением текста ==========
function TextDisplay() {
  const [text, setText] = useState('');

  return (
    <div style={styles.taskBlock}>
      <h3>📝 Задание 3: Отображение текста</h3>
      <input
        type="text"
        placeholder="Введите текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={styles.input}
      />
      <p>Вы ввели: <strong>{text || 'пока ничего'}</strong></p>
    </div>
  );
}

// ========== Задание 4. Показ/скрытие пароля ==========
function PasswordToggle() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');

  const toggleVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div style={styles.taskBlock}>
      <h3>👁️ Задание 4: Показ/скрытие пароля</h3>
      <input
        type={showPassword ? 'text' : 'password'}
        placeholder="Введите пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />
      <button style={styles.button} onClick={toggleVisibility}>
        {showPassword ? '🙈 Скрыть пароль' : '👀 Показать пароль'}
      </button>
      <p><small>Текущий пароль: {password}</small></p>
    </div>
  );
}

// ========== Задание 5. Переключатель статуса пользователя ==========
function UserStatus() {
  const [status, setStatus] = useState('Онлайн');

  const toggleStatus = () => {
    setStatus(status === 'Онлайн' ? 'Офлайн' : 'Онлайн');
  };

  return (
    <div style={styles.taskBlock}>
      <h3>👤 Задание 5: Статус пользователя</h3>
      <p>Пользователь: <strong>Анна</strong> — статус: 
        <span style={{ color: status === 'Онлайн' ? 'green' : 'red', fontWeight: 'bold' }}>
          {' '}{status}
        </span>
      </p>
      <button style={styles.button} onClick={toggleStatus}>
        Переключить статус
      </button>
    </div>
  );
}

// ========== ГЛАВНЫЙ КОМПОНЕНТ ==========
function App() {
  return (
    <div style={styles.app}>
      <h1 style={styles.header}>🎯 Практическая работа: React useState</h1>
      <SimpleCounter />
      <ColorChanger />
      <TextDisplay />
      <PasswordToggle />
      <UserStatus />
    </div>
  );
}

// ========== Стили ==========
const styles = {
  app: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    textAlign: 'center',
    color: '#333',
    borderBottom: '2px solid #ddd',
    paddingBottom: '10px',
    marginBottom: '20px'
  },
  taskBlock: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  button: {
    margin: '0 5px',
    padding: '8px 16px',
    fontSize: '14px',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    transition: 'background-color 0.2s'
  },
  input: {
    padding: '8px',
    fontSize: '14px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginRight: '10px',
    width: '200px'
  }
};

export default App;