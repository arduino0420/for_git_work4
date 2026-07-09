const priceElement = document.getElementById("product");//定数priceElementにHTMLのproductというidを持つ要素を取得して代入する
const numberElement = document.getElementById("number");//定数numberElementにHTMLのnumberというidを持つ要素を取得して代入する
let purchases = [];//空のpurchase配列の宣言

const products = {//定数productsにオブジェクトを代入する
  1: { name: "オリジナルブレンド200g", price: 500 },
  2: { name: "オリジナルブレンド500g", price: 900 },
  3: { name: "スペシャルブレンド200g", price: 700 },
  4: { name: "スペシャルブレンド500g", price: 1200 }
};

function add() {//add関数の宣言
  const productId = parseInt(priceElement.value, 10);//商品の何番を選択したのかvalueで0〜1を取り出し、parseIntで数値に変換して代入する
  const number = parseInt(numberElement.value, 10);//何個買うのか数字に変換して代入する
  const product = products[productId];定数productに何を注文したのかオブジェクトを代入する

  let purchase = {//purchaseに商品の情報を代入する
    name: product.name,
    price: product.price,
    number: number,
  };
  purchases.push(purchase);//購入する商品を追加する
  window.alert(`${display()}\n小計${subtotal()}円`);//アラートで金額を表示する
}

function display() {
  let string = "";
  for (let i = 0; i < purchases.length; i++) {//purchasesの要素の個数分回す
    string += `${purchases[i].name} ${purchases[i].price}円が${purchases[i].number}点\n`;//アラートで表示する文字列を追加する
  }
  return string;//display()にstringをreturnする
}

function subtotal() {//小計算のsubtotal関数
  let sum = 0;
  for (let i = 0; i < purchases.length; i++) {
    sum += purchases[i].price * purchases[i].number;//purchaseの要素分金額を追加する
  }
  return sum;//subtotal関数にsumをreturnする
}

function calc() {//calc関数の宣言
  const sum = subtotal();//subtotal関数で計算された小計算の値をsumに代入する
  const postage = calcPostageFromPurchase(sum);//送料の金額を代入する
  window.alert(`${display()}\n小計は${sum}円、送料は${postage}円です。合計は${sum + postage}円です`); // ★修正
  purchases = [];//purchase配列を空にしておく
  priceElement.value = "";//初期化する
  numberElement.value = "";//初期化する
}

function calcPostageFromPurchase(sum) {//calc関数のsumが飛んできてsumで受け取る
  if (sum === 0 || sum >= 3000) {//0円または3000円以上なら無料です
    return 0;
  } else if (sum < 2000) {//2000円未満なら500円です
    return 500;
  } else {//2000〜3000円なら250円です
    return 250;
  }
}