function add(a, b) {
  return a + b;
}

// Only run this in browser
if (typeof document !== "undefined") {
  document.getElementById("result").innerText =
    "2 + 3 = " + add(2, 3);
}

module.exports = add;
