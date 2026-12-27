'use strict';

const FULL_HEALTH = 100;
const BITE_DAMAGE = 50;

class Animal {
  constructor(name) {
    this.name = name;
    this.health = FULL_HEALTH;
    this.hidden = false;
  }

  hide() {
    this.hidden = true;
  }
}

class Herbivore extends Animal {}

class Carnivore extends Animal {
  bite(herbivore) {
    if (!herbivore.hidden) {
      herbivore.health -= BITE_DAMAGE;
    }
  }
}

module.exports = {
  Animal,
  Herbivore,
  Carnivore,
};
