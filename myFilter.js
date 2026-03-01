if (!Array.prototype.myFilter) {
  Array.prototype.myFilter = function (cb) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      if (cb(this[i], i, this)) {
        result.push(this[i]);
      }
    }
    return result;
  };
}

console.log([1, 2, 3, 4, 5].myFilter((ele) => ele > 3));
