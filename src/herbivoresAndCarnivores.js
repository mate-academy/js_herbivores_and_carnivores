'use strict';

class Animal {
  static alive = [];

  constructor(name, health = 100) {
    this.name = name;
    this.health = health;

    Animal.alive.push(this);
  }
}

class Herbivore extends Animal {
  hidden = false;

  hide() {
    this.hidden = true;
  }
}

class Carnivore extends Animal {
  bite(animal) {
    const DAMAGE = 50;

    if (!(animal instanceof Herbivore) || animal.hidden) {
      return;
    }

    animal.health -= DAMAGE;

    if (animal.health <= 0) {
      Animal.alive = Animal.alive.filter(
        livingAnimal => livingAnimal !== animal
      );
    }
  }
}

module.exports = {
  Animal,
  Herbivore,
  Carnivore,
};
