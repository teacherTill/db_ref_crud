// app.js
import express from 'express'
import sequelize from './config/db.js'
import User from './models/User.js'

const app = express()
app.use(express.json())
const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hello, Sequelize with Express!')
})
app.get('/greet', (req, res) => {
  res.status(200).json({ message: 'greet my friend' })
})
app.post('/users', async (req, res) => {
  const { name, email } = req.body
  await User.create({ name, email })
  return res.status(201).json({ message: 'created' })
})

// Запуск сервера и подключение к базе данных
app.listen(PORT, async () => {
  try {
    await sequelize.authenticate() // Проверка подключения к БД
    console.log('Connection to the database has been established successfully.')
    console.log(`Server is running on http://localhost:${PORT}`)
  } catch (error) {
    console.error('Unable to connect to the database:', error)
  }
})
