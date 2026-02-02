# DDoS Guard - Web Protection Platform

Полнофункциональный аналог DDoS Guard с реал-тайм мониторингом, защитой доменов и аналитикой атак.

## 🚀 Технологический стек

### Frontend
- **React 18** + **TypeScript**
- **Vite** - быстрая сборка
- **Tailwind CSS** - стили
- **Recharts** - графики и визуализация
- **Socket.io-client** - реал-тайм обновления
- **Zustand** - управление состоянием
- **React Router** - навигация

### Backend
- **Node.js** + **Express.js**
- **TypeScript**
- **MongoDB** с **Mongoose**
- **Socket.io** - WebSocket сервер
- **JWT** - аутентификация
- **Zod** - валидация данных

## 📦 Быстрый старт

### Предварительные требования
- Docker & Docker Compose
- Node.js 18+ (для локальной разработки)

### Запуск через Docker Compose

```bash
# Клонировать репозиторий
git clone <repository-url>
cd ddos-guard

# Запустить все сервисы
docker-compose up -d

# Приложение будет доступно:
# Frontend: http://localhost:3000
# Backend API: http://localhost:3001
# MongoDB: localhost:27017
```

### Локальная разработка

#### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 📁 Структура проекта

```
ddos-guard/
├── frontend/           # React + TypeScript приложение
│   ├── src/
│   │   ├── components/ # Переиспользуемые компоненты
│   │   ├── pages/      # Страницы приложения
│   │   ├── store/      # Zustand stores
│   │   ├── services/   # API клиенты
│   │   ├── types/      # TypeScript типы
│   │   └── utils/      # Утилиты
│   ├── public/
│   └── package.json
├── backend/            # Node.js API сервер
│   ├── src/
│   │   ├── controllers/  # Обработчики запросов
│   │   ├── models/       # MongoDB модели
│   │   ├── routes/       # API маршруты
│   │   ├── services/     # Бизнес логика
│   │   ├── middleware/   # Express middleware
│   │   ├── utils/        # Утилиты
│   │   └── socket/       # WebSocket обработчики
│   └── package.json
├── docker-compose.yml  # Оркестрация контейнеров
└── README.md
```

## 🎯 Основные функции

### ✅ Реализованные возможности

1. **Dashboard (Главная страница)**
   - Статус защиты в реал-тайм
   - График активности атак
   - Таблица последних атак
   - KPI метрики

2. **Управление доменами**
   - Добавление/удаление доменов
   - Включение/выключение защиты
   - Мониторинг статуса

3. **Статистика и аналитика**
   - Графики трафика (день/неделя/месяц)
   - Распределение типов атак
   - Топ-10 источников атак
   - Экспорт в CSV

4. **Система уведомлений**
   - Реал-тайм уведомления о событиях
   - История уведомлений
   - Управление уведомлениями

5. **Настройки защиты**
   - Настройка порогов срабатывания
   - Методы защиты
   - Email уведомления

6. **Аутентификация**
   - JWT токены
   - Регистрация/вход
   - Защищенные маршруты

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `POST /api/auth/logout` - Выход
- `POST /api/auth/refresh` - Обновление токена

### Domains
- `GET /api/domains` - Список доменов
- `POST /api/domains` - Добавить домен
- `PUT /api/domains/:id` - Обновить домен
- `DELETE /api/domains/:id` - Удалить домен
- `PATCH /api/domains/:id/toggle` - Переключить защиту

### Attacks
- `GET /api/attacks` - Список атак (с фильтрацией)
- `GET /api/attacks/stats` - Статистика атак
- `POST /api/attacks/:id/block` - Заблокировать IP

### Statistics
- `GET /api/stats/dashboard` - Данные дашборда
- `GET /api/stats/traffic` - Статистика трафика
- `GET /api/stats/by-type` - По типам атак
- `GET /api/stats/top-ips` - Топ IP адресов

### Notifications
- `GET /api/notifications` - Список уведомлений
- `PATCH /api/notifications/:id/read` - Отметить прочитанным
- `DELETE /api/notifications/:id` - Удалить

### Settings
- `GET /api/settings` - Получить настройки
- `PUT /api/settings` - Обновить настройки

## 🌐 WebSocket Events

### Client → Server
- `join_room` - Присоединиться к комнате
- `get_stats` - Запросить статистику

### Server → Client
- `new_attack` - Новая атака обнаружена
- `attack_blocked` - IP заблокирован
- `stats_update` - Обновление статистики
- `notification` - Новое уведомление

## 🎨 Интерфейс

- **Темная тема** по умолчанию с возможностью переключения
- **Responsive дизайн** для мобильных устройств
- **Smooth анимации** и переходы
- Профессиональный дизайн в стиле DDoS Guard

## 🧪 Тестирование

```bash
# Backend тесты
cd backend
npm test

# Frontend тесты
cd frontend
npm test

# E2E тесты
npm run test:e2e
```

## 📝 Environment Variables

### Backend (.env)
```env
PORT=3001
MONGODB_URI=mongodb://mongodb:27017/ddosguard
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001
VITE_WS_URL=http://localhost:3001
```

## 🐳 Docker Commands

```bash
# Запустить все сервисы
docker-compose up -d

# Остановить все сервисы
docker-compose down

# Пересобрать образы
docker-compose build

# Посмотреть логи
docker-compose logs -f

# Очистить все (включая volumes)
docker-compose down -v
```

## 📊 Мониторинг и логи

Все события логируются в консоль и могут быть экспортированы через интерфейс.

Типы событий:
- Новые атаки
- Блокировки IP
- Изменения в доменах
- Системные уведомления

## 🛠️ Разработка

### Добавление новой функциональности

1. **Backend**: Создать модель → Контроллер → Маршрут
2. **Frontend**: Создать тип → Сервис → Компонент
3. Обновить документацию

### Code Style

- ESLint + Prettier для форматирования
- TypeScript strict mode
- Conventional commits

## 📄 Лицензия

MIT License

## 👥 Авторы

Created with ❤️ for educational purposes
