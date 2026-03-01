function throttle(fn, delay) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime > delay) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}

const handler = throttle(() => {
  console.log("scrolling...");
}, 2000);

window.addEventListener("scroll", handler);
