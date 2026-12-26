'use strict';

class Animal {
  static alive = [];

  constructor(name) {
    this.name = name;
    this.health = 100;

    Animal.alive.push(this);
  }
}

class Herbivore extends Animal {
  // write your code here
}

class Carnivore extends Animal {
  // write your code here
}

module.exports = {
  Animal,
  Herbivore,
  Carnivore,
};
