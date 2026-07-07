//emailValidation関数の始まり
function emailValidation() {
  const form = document.getElementById('form');//HTMLから"form"というidを持つ要素を取得して定数formに代入する
  const emailInput = form.email;//定数formの中にあるemail要素を取得して定数emailInputに代入する
  const emailConfirmInput = form.email_confirm;//定数formの中にあるemail_confirm要素を取得して定数emailConfirmInputに代入する

  //emailConfirmInputの親要素であるtdをparentElementで定数confirmCellに代入する
  const confirmCell = emailConfirmInput.parentElement;

  //定数errorMessageにHTMLのp要素を作成して代入する
  const errorMessage = document.createElement('p');
  //errorMessageに<p></p>の中に'Eメールが一致しません'というテキストノードを作成して追加する
  errorMessage.appendChild(document.createTextNode('Eメールが一致しません'));
  //errorMessageにclassList.addでcssのクラス名'email_error_message'を追加する
  errorMessage.classList.add('email_error_message');
  //errorMessageのcssのdisplayプロパティを'none'に設定して今は見えないように設定する
  errorMessage.style.display = 'none';
  //confirmCellにerrorMessageを追加する
  confirmCell.appendChild(errorMessage);

  //emailConfirmInputをaddEventListenerで常に見張って、inputで何か入力されたり消されたりしたら反応して、無名関数function()の中の処理を実行する
  emailConfirmInput.addEventListener('input', function() {
    //定数はただの箱なので.valueであたい同士を比較する
    if (emailInput.value !== emailConfirmInput.value) {
      errorMessage.style.display = 'block';
      //lassList.addでCSSのクラスを追加する
      emailConfirmInput.classList.add('email_input_error');
    } else {
      errorMessage.style.display = 'none';
      //一緒になったらcssを外して
      emailConfirmInput.classList.remove('email_input_error'); 
    }
  });

  //定数formに関してsubmitが起きた時にaddEventListenerで常に見張っておいてほしい
  //e=>はアロー関数
  form.addEventListener('submit', e => {
    if (emailInput.value !== emailConfirmInput.value) {
      //eという関数の動作をキャンセルして、submitを止める
      e.preventDefault();
    }
  });
};

window.onload = emailValidation;