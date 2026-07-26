class Collectible {
  constructor({ x, y, value = 1, id, spriteSrcIndex = 0 }) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.id = id;
    this.spriteSrcIndex = spriteSrcIndex;
  }

  setState({ x, y, value = 1, id, spriteSrcIndex }) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.id = id;
    this.spriteSrcIndex = spriteSrcIndex;
  }
}

module.exports = Collectible;
