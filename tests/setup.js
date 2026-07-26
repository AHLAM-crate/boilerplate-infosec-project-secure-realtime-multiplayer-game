// Polyfill setup for JSDOM compatibility
if (!Array.prototype.some) {
  Array.prototype.some = function(predicate) {
    for (let i = 0; i < this.length; i++) {
      if (predicate(this[i], i, this)) return true;
    }
    return false;
  };
}

// Also ensure Array.prototype.findIndex exists
if (!Array.prototype.findIndex) {
  Array.prototype.findIndex = function(predicate) {
    for (let i = 0; i < this.length; i++) {
      if (predicate(this[i], i, this)) return i;
    }
    return -1;
  };
}

// Ensure Object.assign exists
if (!Object.assign) {
  Object.defineProperty(Object, 'assign', {
    enumerable: false,
    configurable: true,
    writable: true,
    value: function(target, ...sources) {
      for (const source of sources) {
        if (source !== null && source !== undefined) {
          for (const key in source) {
            if (Object.prototype.hasOwnProperty.call(source, key)) {
              target[key] = source[key];
            }
          }
        }
      }
      return target;
    }
  });
}
