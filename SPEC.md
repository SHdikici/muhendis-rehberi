# SPEC — MühendisRehberi (YZM301 Ödev 6: SE Primer)

## Amaç
Yazılım mühendisliği kararlarını (mimari, test stratejisi, KVKK/güvenlik, geri dönüş planı ve olay yönetimi) gerçekçi bir dallanan kriz senaryosu üzerinden öğreten, cevabı doğrudan söylemeyen (Sokratik) rehber destekli mobil uyumlu web uygulaması.

## Senaryo Akışı
- **Tema:** Bölge Hastanesi Randevu Sistemi (yayın öncesi ve canlı ortam krizi)
- **5 karar düğümü:**
  1. `auth_kvkk` — Hasta verilerinin yetkilendirilmesi ve KVKK uyumu
  2. `test_strategy` — Yayın öncesi test stratejisi
  3. `db_rollout` — Veritabanı şema değişikliği ve canlıya geçiş
  4. `incident_spike` — Canlıda ani trafik / hata artışı
  5. `postmortem` — Olay sonrası mühendislik iyileştirmesi
- Her düğümde 3 gerçekçi seçenek ve 4 canlı metrik vardır: **Güvenlik**, **Kalite**, **Hız**, **Borç** (`0–100`).

## Sokratik Rehber (AI Tutor İlkesi)
- Rehber kutusu asla doğrudan "A şıkkını seç" demez.
- Bunun yerine hangi riskin, hangi metriği ve hangi mühendislik ödünleşimini etkilediğini sorarak kullanıcıyı düşündürür.

## Test Kriterleri
- Tüm senaryo düğümleri erişilebilir olmalı, kırık `next` bağlantısı olmamalı.
- Her seçenekte en az bir metrik etkisi tanımlı olmalı.
- Rehber ipuçlarında doğrudan seçenek etiketi (`"A"`, `"B"`, `"C"`) sızdırılmamalı.
