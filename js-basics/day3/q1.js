const title = document.querySelector("#cafe-title");
const items = document.querySelectorAll(".menu");

console.log(title.textContent);
console.log(items.length);

// items.forEach((menu) => console.log(menu.textContent));

items.forEach((menu, index) => {
  console.log(`${index + 1}. ${menu.textContent}`);
});

title.textContent = "KANT 카페 메뉴판";
items[0].classList.add("active");
items[1].classList.toggle("active");

items[1].classList.add("best");
items[3].classList.toggle("soldout");

console.log("녹차라뗴 품절 여부:", items[3].classList.contains("soldout"));

const menu = document.querySelector(".menu-list"); // menu라하면 인식 잘못해서 아이스티가 두번쨰로이동함 주의
const li = document.createElement("li");
li.className = "menu";
li.textContent = "아이스티";
items[2].remove();
menu.append(li);

const box = document.querySelector("#box");
box.innerHTML = "<b>공지: </b> 아이스티 출시!";

const newItems = document.querySelectorAll(".menu");

console.log("최종 메뉴 수: ", newItems.length);
