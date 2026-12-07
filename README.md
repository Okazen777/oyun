# Hüküm

Hâkimin gözünden bir mahkeme oyunu. Frigya Cumhuriyeti'nde, Boğazkent'te geçer. Kurgudur; gerçek kişi ve kurumlarla ilgisi yoktur.

## Oynamak

`index.html` tek başına oyunun kendisidir. Tarayıcıda açman yeterli; internet bağlantısı gerekmez.

## Vercel'de yayınlamak

1. vercel.com → **Add New → Project**
2. Bu depoyu (`Okazen777/oyun`) seç.
3. Framework Preset: **Other**. Build komutu ve çıktı klasörü boş kalsın.
4. **Deploy**. Bu depoya her gönderimde site kendiliğinden güncellenir.

## Klasörler

- `index.html`: Yayındaki oyun (derlenmiş, tek dosya).
- `kaynak/`: Oyunun kaynak kodu. `python3 kaynak/build.py` çalıştırınca `kaynak/dist/index.html` üretilir.
- `android/HukumAndroid/`: Android Studio projesi. Açıp **Build → Build APK(s)** ile APK alınır (adımlar içindeki BENIOKU.txt dosyasında).
