const PRICE = 4500;
let qty = 0;

function render() {
  document.querySelector("#qty").textContent = qty;
  document.querySelector("#total").textContent =
    (PRICE * qty).toLocaleString("ko-KR") + "원";
}

const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");

plus.addEventListener("click", (event) => {
  qty += 1;
  render();
  console.log(event.target.id, qty);
});

minus.addEventListener("click", (event) => {
  if (qty > 0) {
    qty -= 1;
  }
  render();
  console.log(event.target.id, qty);
});

const memo = document.querySelector("#request");
const len = document.querySelector("#req-len");

memo.addEventListener("input", (e) => {
  const count = e.target.value.length;

  len.textContent = `${count}/30`;

  if (count >= 25) {
    len.classList.add("warn");
  } else {
    len.classList.remove("warn");
  }
});
