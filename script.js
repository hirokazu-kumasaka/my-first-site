// ボタンを押したら数字を 1 増やすだけの、小さな JavaScript です。
// この動きはブラウザの中だけで完結し、サーバーやデータベースは使いません。
let count = 0;

document.getElementById("plus").addEventListener("click", () => {
  count = count + 1;
  if (count >= 5) {
    document.getElementById("count").textContent = 0;
    count = 0;
    alert("5 以上になったので、0 に戻しました。");
  }
  document.getElementById("count").textContent = count;
});
