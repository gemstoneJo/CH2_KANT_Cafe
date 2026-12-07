// 1. 가격과 수량 선언
const PRICE = 4500;
let qty = 0;

// 2. DOM 요소 선택
const qtyEl = document.querySelector("#qty");
const totalEl = document.querySelector("#total");
const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");
const request = document.querySelector("#request");
const reqLen = document.querySelector("#req-len");

// 3. 화면 갱신 함수
function render() {
  qtyEl.textContent = qty;
  totalEl.textContent = `${(PRICE * qty).toLocaleString("ko-KR")}원`;
}

// 4. 수량 증가
plus.addEventListener("click", (event) => {
  qty++;
  render();
  console.log(event.target.id, qty);
});

// 5. 수량 감소
minus.addEventListener("click", (event) => {
  if (qty === 0) {
    return;
  }

  qty--;
  render();
  console.log(event.target.id, qty);
});

// 6. 요청사항 글자 수 확인
request.addEventListener("input", (event) => {
  const length = event.target.value.length;

  reqLen.textContent = `${length}/30`;
  reqLen.classList.toggle("warn", length >= 25);
});
