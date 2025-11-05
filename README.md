#  Fintech App - React Native/Expo

Modern fintech uygulaması - React Native, Expo Router ve NativeWind (TailwindCSS) ile geliştirildi.

##  Özellikler

-  Tab Navigation (Wallet, Analytics, Investing, More)
-  Merkez Floating Action Button
-  Horizontal scrollable kredi kartları
-  Döviz bilgileri
-  Quick Actions - yatay scroll menü
-  Component bazlı mimari
-  TypeScript desteği
-  Responsive tasarım

  ## 📁 Proje Yapısı
```
app/
  (tabs)/
    _layout.tsx       → Tab navigation
    index.tsx         → Home/Wallet
    analytics.tsx     → Analytics
    investing.tsx     → Investing
    scan.tsx          → Quick Actions (merkez buton)
    more.tsx          → More
components/
  Header.tsx          → Üst başlık
  CreditCardSection.tsx → Kredi kartları
  CreditCard.tsx      → Tekil kart
  AccountBalance.tsx  → Bakiye bölümü
  QuickActions.tsx    → Hızlı işlemler
```

##  Kurulum
```bash
# Bağımlılıkları yükle
pnpm i
```

##  Çalıştırma
```bash
# Expo Go ile başlat
pnpm run start

# Platform spesifik
pnpm run start --ios      # iOS
pnpm run start --android   # Android  
```
