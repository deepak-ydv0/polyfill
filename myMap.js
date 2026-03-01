if (!Array.prototype.myMap) {
  Array.prototype.myMap = function (cb) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
      result.push(cb(this[i], i, this));
    }

    return result;
  };
}

console.log([1, 2, 3, 4].myMap((ele) => ele * 2));
