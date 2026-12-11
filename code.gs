function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('대한민국 파스텔 부루마블 확장판')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
