// models/Character.js

class Character {
  constructor(id, name, charm, img) {
    this.id = id
    this.name = name
    this.charm = charm
    this.img = img
  }

  // method async (Promise)
  async getScore() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const score = Math.random() * this.charm
        resolve(score)
      }, 300) // simulasi proses async
    })
  }
}

class Girl extends Character {
  constructor(id, name, charm, img) {
    super(id, name, charm, img)
    this.type = 'Girl'
  }
}

class Boy extends Character {
  constructor(id, name, charm, img) {
    super(id, name, charm, img)
    this.type = 'Boy'
  }
}

module.exports = { Girl, Boy }
