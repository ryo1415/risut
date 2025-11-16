/**
 * Google Apps Script コード
 * 
 * このコードをGoogle Apps Scriptにコピーして、Webアプリとして公開してください。
 * 
 * 手順：
 * 1. https://script.google.com/ にアクセス
 * 2. 新しいプロジェクトを作成
 * 3. このコードをコピー＆ペースト
 * 4. 「公開」→「ウェブアプリとして導入」を選択
 * 5. 実行ユーザーを「自分」に設定
 * 6. アクセス権限を「全員（匿名ユーザーを含む）」に設定
 * 7. 「導入」をクリック
 * 8. 表示されたWebアプリのURLをコピー
 * 9. popup.jsのSCRIPT_URLにそのURLを設定
 */

function doPost(e) {
  try {
    const spreadsheetId = '1lrauuIdcRKUWbfXkz65fRDI9S4HyAvsJbf_OiAITeoU';
    const sheet = SpreadsheetApp.openById(spreadsheetId).getActiveSheet();
    
    // POSTデータから配列を取得
    const data = JSON.parse(e.postData.contents);
    
    // A2セルから始まる行にデータを追加
    const lastRow = sheet.getLastRow();
    const targetRow = lastRow + 1;
    
    // データをA2からAG2の範囲に書き込む
    const range = sheet.getRange(targetRow, 1, 1, data.length);
    range.setValues([data]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'データが正常に追加されました',
      row: targetRow
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('このエンドポイントはPOSTリクエストのみを受け付けます。')
    .setMimeType(ContentService.MimeType.TEXT);
}


