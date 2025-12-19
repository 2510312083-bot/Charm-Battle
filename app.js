const express = require('express')
const app = express()
const expressLayouts = require('express-ejs-layouts')
const battleController = require('./controllers/battleController')
const { sequelize } = require('./models') 

app.set('view engine', 'ejs')
app.use(expressLayouts)     
app.set('layout', 'layout') 

app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

app.get('/', (req, res) => res.render('home'))
app.get('/select', battleController.selectPage)
app.post('/battle', battleController.startBattle)
app.get('/history', battleController.historyPage)
sequelize.sync()
  .then(() => {
    console.log('Database connected (SQLite)')
    app.listen(3004, () => {
      console.log('RUNNING → http://localhost:3004')
    })
  })
  .catch(err => console.error(err))
