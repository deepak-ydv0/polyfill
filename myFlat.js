if (!Array.prototype.myFlat) {
  Array.prototype.myFlat = function (depth = 1) {
    let result = [];

    for (let i = 0; i < this.length; i++) {
      if (Array.isArray(this[i]) && depth > 0) {
        result.push(...this[i].myFlat(depth - 1));
      } else {
        result.push(this[i]);
      }
    }
    return result;
  };
}

console.log([1, 2, [2, 2, [3, 43, 34]]].myFlat(Infinity));





