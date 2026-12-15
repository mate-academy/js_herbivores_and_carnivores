'use strict';

const DEFAULT_HEALTH = 100;
const BITE_DAMAGE = 50;

class Animal {
  // write your code here
  // Wrong branch name
  static alive = [];

  /**
   * @param {string} name
   * @param {number} [health]
   */
  constructor(name, health = DEFAULT_HEALTH) {
    this.name = name;
    this.health = health;

    Animal.alive.push(this);
  }
}

class Herbivore extends Animal {
  // write your code here
  constructor(name, health) {
    super(name, health);

    this.hidden = false;
  }

  hide() {
    this.hidden = !this.hidden;
  }
}

class Carnivore extends Animal {
  // write your code here
  /**
   * @param {Animal} animal
   */
  bite(animal) {
    if (!(animal instanceof Herbivore) || animal.hidden) {
      return;
    }

    animal.health -= BITE_DAMAGE;

    if (animal.health <= 0) {
      Animal.alive = Animal.alive.filter((creature) => creature !== animal);
    }
  }
}

module.exports = {
  Animal,
  Herbivore,
  Carnivore,
};
