// controllers/battleController.js

const { Girl, Boy } = require('../models/Character')
const { BattleHistory } = require('../models')


// Data karakter 
const girls = [
  new Girl(1, 'Aria', 70, '/img/girl1.jpg'),
  new Girl(2, 'Luna', 90, '/img/girl2.jpg')
]

const boys = [
  new Boy(1, 'Kai', 65, '/img/boy1.jpg'),
  new Boy(2, 'Rex', 85, '/img/boy2.jpg')
]

// Halaman pilih karakter
exports.selectPage = (req, res) => {
  res.render('select', { girls, boys })
}

// Mulai battle 
exports.startBattle = async (req, res) => {
  try {
    const girl = girls.find(g => g.id == req.body.girl)
    const boy = boys.find(b => b.id == req.body.boy)

    if (!girl || !boy) {
      return res.status(400).send('Character not found')
    }

    // Hitung score
    const girlScore = await girl.getScore()
    const boyScore = await boy.getScore()

    const winner = girlScore > boyScore ? girl : boy

    
    await BattleHistory.create({
      girlName: girl.name,
      boyName: boy.name,
      winner: winner.name
    })

    res.render('result', { girl, boy, winner })
  } catch (error) {
    console.error(error)
    res.status(500).send('Battle error')
  }
}

// Halaman history battle
exports.historyPage = async (req, res) => {
  try {
    const histories = await BattleHistory.findAll({ order: [['createdAt', 'DESC']] })
    res.render('history', { histories })
  } catch (error) {
    console.error(error)
    res.status(500).send('Error loading battle history')
  }
}
