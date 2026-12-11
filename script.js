// ボタンを押したら数字を 1 増やすだけの、小さな JavaScript です。
// この動きはブラウザの中だけで完結し、サーバーやデータベースは使いません。
let count = 0;

document.getElementById("plus").addEventListener("click", () => {
  count = count + 1;
  document.getElementById("count").textContent = count;
});
