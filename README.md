# MühendisRehberi — SE Primer (YZM301 Ödev 6)

**MühendisRehberi**, yazılım mühendisliği kararlarını (KVKK/güvenlik, test stratejisi, veritabanı geçişi, olay yönetimi ve postmortem) 5 adımlı bir hastane randevu sistemi krizi üzerinden öğreten, **cevabı doğrudan söylemeyen (Sokratik) rehber destekli** mobil uyumlu web uygulamasıdır.

## Özellikler
- 5 aşamalı dallanan senaryo (`SPEC.md` ile uyumlu)
- 4 canlı mühendislik metriği: **Güvenlik/KVKK**, **Kalite/Test**, **Teslim Hızı**, **Teknik Sağlık**
- **Sokratik Rehber:** Cevabı sızdırmak yerine ödünleşim soruları ve en hassas metriğe göre yönlendirme sunar
- `localStorage` kalıcılığı ve karar günlüğü

## Test
```bash
node tests/smoke.mjs
```
