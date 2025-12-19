require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'eezy_secret_key_123';

// Middleware
app.use(cors());
app.use(express.json());

// --- DATABASE SETUP (SQLite per dev, facile switch a Postgres) ---
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // Crea un file db locale
  logging: false
});

// --- MODELS ---
const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('client', 'carrier'), defaultValue: 'client' },
  companyVat: { type: DataTypes.STRING }, // P.IVA
  isVerified: { type: DataTypes.BOOLEAN, defaultValue: false }
});

const Trip = sequelize.define('Trip', {
  from: { type: DataTypes.STRING, allowNull: false },
  to: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.STRING, allowNull: false }, // Format: DD/MM/YYYY
  time: { type: DataTypes.STRING, allowNull: false },
  spaceAvailable: { type: DataTypes.STRING },
  capacityUnit: { type: DataTypes.STRING },
  maxQuantity: { type: DataTypes.INTEGER },
  price: { type: DataTypes.FLOAT },
  vehicleType: { type: DataTypes.STRING },
  plate: { type: DataTypes.STRING }
});

const Reservation = sequelize.define('Reservation', {
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  totalPrice: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.ENUM('confirmed', 'pending', 'completed'), defaultValue: 'pending' },
  extras: { type: DataTypes.JSON } // Stores insurance/delivery info
});

// Relationships
User.hasMany(Trip, { foreignKey: 'carrierId' }); // Un trasportatore ha tanti viaggi
Trip.belongsTo(User, { as: 'carrier', foreignKey: 'carrierId' });

User.hasMany(Reservation, { foreignKey: 'clientId' }); // Un cliente fa tante prenotazioni
Reservation.belongsTo(User, { as: 'client', foreignKey: 'clientId' });

Trip.hasMany(Reservation, { foreignKey: 'tripId' });
Reservation.belongsTo(Trip, { foreignKey: 'tripId' });

// --- AUTH MIDDLEWARE ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// --- ROUTES ---

// 1. Auth
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, companyVat } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, role, companyVat });
    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, SECRET_KEY);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) {
    res.status(400).json({ error: 'Email already exists or invalid data' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ error: 'User not found' });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, SECRET_KEY);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 2. Trips (Public)
app.get('/api/trips', async (req, res) => {
  try {
    const trips = await Trip.findAll({
      include: [{ model: User, as: 'carrier', attributes: ['name', 'companyVat'] }]
    });
    // Transform data to match frontend expectations
    const formattedTrips = trips.map(t => ({
      id: t.id,
      from: t.from,
      to: t.to,
      date: t.date,
      time: t.time,
      spaceAvailable: t.spaceAvailable,
      capacityUnit: t.capacityUnit,
      maxQuantity: t.maxQuantity,
      price: t.price,
      vehicleType: t.vehicleType,
      plate: t.plate,
      carrierName: t.carrier?.name || 'Sconosciuto',
      carrierPhone: 'N/A' // Privacy
    }));
    res.json(formattedTrips);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/trips/:id', async (req, res) => {
  try {
    const t = await Trip.findByPk(req.params.id, {
        include: [{ model: User, as: 'carrier', attributes: ['name'] }]
    });
    if(!t) return res.status(404).json({error: "Trip not found"});
    
    res.json({
      id: t.id,
      from: t.from,
      to: t.to,
      date: t.date,
      time: t.time,
      spaceAvailable: t.spaceAvailable,
      capacityUnit: t.capacityUnit,
      maxQuantity: t.maxQuantity,
      price: t.price,
      vehicleType: t.vehicleType,
      plate: t.plate,
      carrierName: t.carrier?.name || 'Sconosciuto',
      carrierPhone: '000000000'
    });
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

// 3. Create Trip (Carrier Only)
app.post('/api/trips', authenticateToken, async (req, res) => {
  if (req.user.role !== 'carrier') return res.status(403).json({ error: 'Only carriers can create trips' });
  try {
    const trip = await Trip.create({ ...req.body, carrierId: req.user.id });
    res.json(trip);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// 4. Reservations
app.post('/api/reservations', authenticateToken, async (req, res) => {
  try {
    const { tripId, quantity, totalPrice, extras } = req.body;
    const reservation = await Reservation.create({
      tripId,
      clientId: req.user.id,
      quantity,
      totalPrice,
      extras,
      status: 'confirmed'
    });
    res.json(reservation);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Sync DB and Start
sequelize.sync({ force: false }).then(() => {
  console.log("Database connected.");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});