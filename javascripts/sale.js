const priceElement = document.getElementById("product");
const numberElement = document.getElementById("number");
let purchases = [];

const products = {
  1: { name: "オリジナルブレンド200g", price: 500 },
  2: { name: "オリジナルブレンド500g", price: 900 },
  3: { name: "スペシャルブレンド200g", price: 700 },
  4: { name: "スペシャルブレンド500g", price: 1200 }
};

function add() {
  const productId = parseInt(priceElement.value, 10);
  const number = parseInt(numberElement.value, 10);
  const product = products[productId];

  let purchase = {
    name: product.name,
    price: product.price,
    number: number,
  };
  purchases.push(purchase);
  window.alert(`${display()}\n小計${subtotal()}円`);
}

function display() {
  let string = "";
  for (let i = 0; i < purchases.length; i++) {
    string += `${purchases[i].name} ${purchases[i].price}円が${purchases[i].number}点\n`;
  }
  return string;
}

function subtotal() {
  let sum = 0;
  for (let i = 0; i < purchases.length; i++) {
    sum += purchases[i].price * purchases[i].number;
  }
  return sum;
}

function calc() {
  const sum = subtotal();
  const postage = calcPostageFromPurchase(sum);
  window.alert(`${display()}\n小計は${sum}円、送料は${postage}円です。合計は${sum + postage}円です`); // ★修正
  purchases = [];
  priceElement.value = "";
  numberElement.value = "";
}

function calcPostageFromPurchase(sum) {
  if (sum === 0 || sum >= 3000) {
    return 0;
  } else if (sum < 2000) {
    return 500;
  } else {
    return 250;
  }
}