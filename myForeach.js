if (!Array.prototype.myForeach) {
  Array.prototype.myForeach = function (cb) {
    for (let i = 0; i < this.length; i++) {
      cb(this[i], i, this);
    }
  };
}

console.log([1, 2, 3, 4].myForeach((ele) => console.log(ele * 2)));
