if (!Array.prototype.myFlate) {
  Array.prototype.myFlate = function (depth = 1) {
    let result = [];

    for (let i = 0; i < this.length; i++) {
      if (Array.isArray(this[i]) && depth > 0) {
        result.push(...this[i].myFlate(depth - 1));
      } else {
        result.push(this[i]);
      }
    }
    return result;
  };
}

console.log([1, 2, [2, 2, [3, 43, 34]]].myFlate(Infinity));
