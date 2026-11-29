// QR Sınıf – akıllı tahta sayfası ayarları.
// Değerleri telefondan alın: Ayarlar → Google Drive → "Ayarları paylaş".
// (Adres çubuğundan da verilebilir: ?key=…&folder=…#TAHTAKODU)
window.QR_TAHTA = {
  apiKey: "",                              // Google Cloud API anahtarı (yalnızca Drive API'ye izinli)
  folderId: "",                            // Telefonun oluşturduğu "QR Sınıf Tahta" klasörünün kimliği
  pollMs: 1500,                            // Drive'daki tahta dosyası kaç ms'de bir okunsun
  apiBase: "https://www.googleapis.com",   // test için: http://localhost:8790
};
