# Finansım — PWA / GitHub Pages paketi

Bu klasör, Finansım ilk sürümünü GitHub Pages üzerinden HTTPS ile yayınlamak için hazırlanmıştır.

## Dosyalar
- `index.html`: Uygulama arayüzü ve iş mantığı
- `manifest.webmanifest`: Ana ekrana ekleme / uygulama görünümü
- `sw.js`: Uygulama kabuğunu önbelleğe alır; ilk çevrimiçi açılıştan sonra çevrimdışı açılışı destekler
- `icons/`: PWA ve iPhone simgeleri
- `.nojekyll`: GitHub Pages'in dosyaları Jekyll işleminden geçirmesini engeller

## GitHub Pages'e yayınlama
1. GitHub'da yeni bir repository oluştur. Önerilen ad: `finansim`.
2. Repository görünürlüğünü **Public** seç (GitHub Free ile Pages için).
3. Bu klasörün içindeki tüm dosya ve klasörleri repository'nin kök dizinine yükle.
4. Repository > **Settings** > **Pages** bölümüne gir.
5. **Build and deployment** altında **Deploy from a branch** seç.
6. Branch: `main`, folder: `/(root)` seç ve Save'e bas.
7. GitHub Pages adresi yayınlandığında iPhone'da Safari ile aç.

## iPhone'a uygulama gibi ekleme
1. Yayınlanan adresi mutlaka Safari'de aç.
2. Paylaş düğmesine bas.
3. **Ana Ekrana Ekle** seçeneğini aç.
4. Varsa **Web Uygulaması Olarak Aç** seçeneğini etkinleştir.
5. Ekle'ye bas.

## Veri gizliliği — önemli
- GitHub Pages uygulama dosyalarını herkese açık yayınlar. Bu repository'ye kişisel finans verisi, yedek JSON, parola veya banka belgesi koyma.
- Uygulama kayıtları tarayıcıdaki `localStorage` alanında, cihazın kendi web kaynağı altında tutulur; uygulama bunları GitHub'a göndermez.
- Bu ilk PWA paketi, mevcut uygulamanın yerel depolama yöntemini korur. IndexedDB'ye geçiş ayrı bir sonraki geliştirmedir.
- Site verilerini / Safari geçmişini temizlemek yerel kayıtları silebilir. Uygulama içinden düzenli JSON yedeği indir ve güvenli bir yerde sakla.
- Aynı uygulamayı farklı cihazlarda kullanmak otomatik eşitleme sağlamaz.
- Gerçek para verilerini girmeden önce örnek kayıtlarla ekleme, düzenleme, ödeme, yedek alma ve geri yükleme testleri yap.

## Lisans ve dış kaynak
Bu paket mevcut Finansım uygulaması için hazırlanmış özgün bir dağıtım paketidir. Üçüncü taraf PWA örneklerinden fikir alınmıştır; onların kodu bu pakete kopyalanmamıştır.
