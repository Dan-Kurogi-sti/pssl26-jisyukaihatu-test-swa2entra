// Entra ID (MSAL) 疎通検証用の設定テンプレート。
// このファイルをコピーして `msal-config.js` を作成し、実際の値を設定してください。
// `msal-config.js` は .gitignore 対象なのでコミットされません。
//
//   Windows: Copy-Item msal-config.example.js msal-config.js
//
// 秘密情報（クライアントID・テナントID・関数キー）は、この設定ファイル以外
// （コード・ログ・PR・スクリーンショット等）に書かないでください。
window.MSAL_TEST_CONFIG = {
    // BEと同じApp Registration（AAD_CLIENT_IDが指すもの）のクライアントID
    clientId: "<AAD_CLIENT_ID と同じ値>",

    // Entra IDのテナントID
    tenantId: "<テナントID>",

    // MSALアプリ登録のリダイレクトURI（このFEテスト環境のURL）
    redirectUri: window.location.origin,

    // BE側で公開しているスコープ（api://<clientId>/access_as_user）
    apiScope: "api://<AAD_CLIENT_ID と同じ値>/access_as_user",

    // 検証用エンドポイントを公開しているFunction AppのベースURL
    functionAppBaseUrl: "https://<Function App名>.azurewebsites.net",

    // /api/content_entra を呼び出すための関数キー
    functionKey: "<関数キー>",
};
