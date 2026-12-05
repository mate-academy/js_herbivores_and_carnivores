'use strict';

class Animal {
  static alive = [];

  constructor (name, health = 100) {
    this.name = name;
    this.health = health;
    Animal.alive.push(this);
  }
}

class Herbivore extends Animal {
  constructor(name, health) {
    super(name, health);
    this.hidden = false;
  }

  hide () {
    this.hidden = true;
  }
}

class Carnivore extends Animal {
  constructor(name, health, hidden) {
    super(name, health, hidden);
  }

  bite (herbivore) {
    if (!(herbivore instanceof Herbivore) || herbivore.hidden) {
      return;
    }

    herbivore.health -= 50;

    Animal.alive = Animal.alive.filter(animal => animal !== herbivore);
  }
}

module.exports = {
  Animal,
  Herbivore,
  Carnivore,
};
