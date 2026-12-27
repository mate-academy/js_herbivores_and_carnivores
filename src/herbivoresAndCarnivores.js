'use strict';

const FULL_HEALTH = 100;
const BITE_DAMAGE = 50;

class Animal {
  static alive = [];

  constructor(name) {
    this.name = name;
    this.health = FULL_HEALTH;

    Animal.alive.push(this);
  }
}

class Herbivore extends Animal {
  constructor(name) {
    super(name);

    this.hidden = false;
  }

  hide() {
    this.hidden = true;
  }
}

class Carnivore extends Animal {
  bite(animal) {
    if (!(animal instanceof Herbivore) || animal.hidden) {
      return;
    }

    animal.health -= BITE_DAMAGE;

    if (animal.health <= 0) {
      Animal.alive = Animal.alive.filter(
        (livingAnimal) => livingAnimal !== animal,
      );
    }
  }
}

module.exports = {
  Animal,
  Herbivore,
  Carnivore,
};
