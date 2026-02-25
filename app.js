function add(a, b) {
  return a + b;
}

document.getElementById("result").innerText = 
  "2 + 3 = " + add(2, 3);

module.exports = add; // for testing
