const { Sequelize, DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

// Must match server.js config
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

// Redefine models briefly for seeding
const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('client', 'carrier'), defaultValue: 'client' },
});

const Trip = sequelize.define('Trip', {
  from: { type: DataTypes.STRING },
  to: { type: DataTypes.STRING },
  date: { type: DataTypes.STRING },
  time: { type: DataTypes.STRING },
  spaceAvailable: { type: DataTypes.STRING },
  capacityUnit: { type: DataTypes.STRING },
  maxQuantity: { type: DataTypes.INTEGER },
  price: { type: DataTypes.FLOAT },
  vehicleType: { type: DataTypes.STRING },
  plate: { type: DataTypes.STRING },
  carrierId: { type: DataTypes.INTEGER }
});

const seed = async () => {
  await sequelize.sync({ force: true }); // Reset DB

  const hashedPass = await bcrypt.hash('password123', 10);

  // Create Carriers
  const carrier1 = await User.create({ name: 'TransLog Italia', email: 'trasporti@demo.com', password: hashedPass, role: 'carrier' });
  const carrier2 = await User.create({ name: 'EuroTransport Solutions', email: 'euro@demo.com', password: hashedPass, role: 'carrier' });
  
  // Create Client
  await User.create({ name: 'Azienda Demo SpA', email: 'azienda@demo.com', password: hashedPass, role: 'client' });

  // Create Trips
  await Trip.create({
    from: 'Milano Logistica', to: 'Interporto Padova', date: '24/01/2024', time: '08:30',
    spaceAvailable: '4 Pallet EPAL', capacityUnit: 'Pallet', maxQuantity: 4, price: 80,
    vehicleType: 'Furgone Centinato', plate: 'GJ882KL', carrierId: carrier1.id
  });

  await Trip.create({
    from: 'Bologna', to: 'Roma Tiburtina', date: '25/01/2024', time: '14:00',
    spaceAvailable: '15 m³', capacityUnit: 'm³', maxQuantity: 15, price: 45,
    vehicleType: 'Motrice 3 Assi', plate: 'FF123XX', carrierId: carrier1.id
  });

  await Trip.create({
    from: 'Verona', to: 'Monaco (DE)', date: '26/01/2024', time: '06:00',
    spaceAvailable: 'Full Truck', capacityUnit: 'Full', maxQuantity: 1, price: 850,
    vehicleType: 'TIR', plate: 'DE-MN456', carrierId: carrier2.id
  });

  console.log('Database seeded!');
  process.exit();
};

seed();