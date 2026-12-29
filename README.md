# 濠江故事盒｜澳門文化拼圖

一個以澳門文化記憶與非物質文化遺產入門為主題的互動網站。作品以「博物館刊物 × 城市收藏卡」為視覺方向，使用原生 HTML、CSS 和 JavaScript 製作，無需框架、後端或建置程序。

## 主要互動

1. **文化收藏櫃**：六張文化故事卡，可按表演語言、味道手藝、節慶信俗分類，翻開故事並收藏至本機。
2. **路線印刷所**：選擇時間、興趣和節奏，自動產生一張含三至四個探索站的主題路線票。
3. **圖騰翻翻樂**：十二張文化圖騰牌，進行六對配對記憶遊戲，記錄步數、計時及本機最佳成績。
4. **操作細節**：響應式導覽、分類篩選、鍵盤焦點、模態視窗、減少動態效果與本機收藏保存。

## 檔案結構

```text
macau-heritage-puzzle/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── favicon.svg
    └── hero-collage.svg
```

所有圖像均為本專案原創 SVG，沒有使用外部圖片、框架或字體檔案。

## 本機預覽

直接開啟 `index.html` 即可使用。亦可在此資料夾執行：

```powershell
python -m http.server 8000
```

然後瀏覽 `http://localhost:8000/`。

## GitHub Pages 發佈

建立公開 Repository 後，把根目錄檔案和 `assets` 資料夾上載。到 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)` 並儲存。部署完成後，網址一般為：

`https://你的GitHub用戶名.github.io/Repository名稱/`

## 內容說明

網站內容是供中學生入門的簡化文化介紹，不是官方非物質文化遺產名錄全文，也不構成醫療、旅遊或文化政策建議。路線票是創作性的探索靈感，並非官方參觀路線；出發前應自行查閱場地開放時間、活動安排及最新資料。
