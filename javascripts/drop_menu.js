function dropMenu() {
  const button = $("#drop_menu_btn"); // メニューボタンを取得
  const menu = $("#drop_menu");        // 隠れているメニューを取得
  button.on("click", function(){
    menu.toggle(500, "swing")          // クリックで表示/非表示を切り替え!
  });
};

$(function() {
  dropMenu();
})