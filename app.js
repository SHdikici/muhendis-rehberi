const STORAGE_KEY = "muhendis_rehberi_v1";

export const STAGES = {
  auth_kvkk: {
    step: "Adım 1 / 5 • Mimari & KVKK",
    title: "Hasta randevu kayıtları nasıl saklanmalı?",
    story:
      "Bölge hastanesinin yeni randevu sistemi 48 saat içinde yayına alınacak. Yönetim 'hemen çalışsın' diyor; ancak TC kimlik numarası ve randevu bilgileri sistemden geçiyor.",
    hint: "En hızlı çözümün denetim, yetkisiz erişim ve kişisel veri sorumluluğu açısından bedelini düşün. Acil teslimat uğruna hangi kapıyı açık bırakmak en tehlikelidir?",
    choices: [
      {
        title: "Rol tabanlı yetki + şifreli saklama + erişim günlüğü",
        detail: "Yarım gün daha sürer ama KVKK ve izlenebilirlik şartlarını karşılar.",
        delta: { security: 20, quality: 10, speed: -10, health: 10 },
        feedback: "Güvenlik ve denetlenebilirlik güçlendi; teslim süresi biraz esnedi.",
        next: "test_strategy",
      },
      {
        title: "Tüm personel için tek ortak yönetici hesabı aç",
        detail: "İlk gün çok hızlı kurulur, kim hangi kayda baktı belli olmaz.",
        delta: { security: -25, quality: -10, speed: 18, health: -15 },
        feedback: "Hız kazandın ama yetkisiz erişim ve KVKK ihlal riski ciddi büyüdü.",
        next: "test_strategy",
      },
      {
        title: "Şifreleme ekleyip yetki kontrolünü sonraki sürüme bırak",
        detail: "Orta yol gibi görünür; ancak giriş yapmış herkes diğer kayıtları görebilir.",
        delta: { security: -10, quality: 0, speed: 8, health: -8 },
        feedback: "Kısa vadede rahat ama yetkilendirme eksiği kritik açık oluşturdu.",
        next: "test_strategy",
      },
    ],
  },
  test_strategy: {
    step: "Adım 2 / 5 • Test Stratejisi",
    title: "Yayın öncesi kısıtlı zamanda neyi test edersin?",
    story:
      "Randevu iptali, çifte randevu engeli ve doktor takvimi senkronizasyonu modülleri hazır. Sadece 1 günlük test süren var.",
    hint: "Tüm ekranları tek tek tıklamak mı, yoksa hatanın en pahalı olduğu kritik iş kurallarını otomatik doğrulamak mı daha güvenilir bir ağ kurar?",
    choices: [
      {
        title: "Kritik akışlara birim + uçtan uca duman testi yaz",
        detail: "Çifte randevu ve iptal kurallarını otomatik kilitleyip sonraki değişiklikleri de korur.",
        delta: { security: 5, quality: 22, speed: -5, health: 15 },
        feedback: "En yüksek riskli kurallar otomatik testle koruma altına alındı.",
        next: "db_rollout",
      },
      {
        title: "Sadece geliştirici ekranında elle tıklayıp yayına al",
        detail: "Hızlı görünür ama bir sonraki küçük değişiklikte aynı hata geri dönebilir.",
        delta: { security: -5, quality: -22, speed: 15, health: -15 },
        feedback: "Zaman kazandın ama regresyon riski yüksek kaldı.",
        next: "db_rollout",
      },
      {
        title: "Yüzlerce düşük etkili arayüz detayı testi ekle",
        detail: "Renk ve boşluk testlerine odaklanır; iş kuralı hatalarını kaçırabilir.",
        delta: { security: 0, quality: 4, speed: -12, health: -4 },
        feedback: "Çaba yüksek ama kritik iş kuralları yeterince korunmadı.",
        next: "db_rollout",
      },
    ],
  },
  db_rollout: {
    step: "Adım 3 / 5 • Yayına Alma & Geri Dönüş",
    title: "Canlı veritabanında yeni randevu sütunu gerekiyor.",
    story:
      "Eski sistemde aktif hastalar randevu alıyor. Yeni sürüm ise veritabanı şema değişikliği istiyor.",
    hint: "Yeni sürümde beklenmedik bir hata çıkarsa, 5 dakika içinde eski sürüme dönebilmeni hangi geçiş deseni sağlar?",
    choices: [
      {
        title: "Geriye uyumlu (expand-contract) geçiş + yedek al",
        detail: "Önce yeni sütunu ekler, eski kodu bozmaz; sorun çıkarsa tek hamlede geri dönülür.",
        delta: { security: 5, quality: 12, speed: -6, health: 18 },
        feedback: "Kesintisiz geçiş ve güvenli geri dönüş (rollback) sağlandı.",
        next: "incident_spike",
      },
      {
        title: "Canlıda doğrudan eski sütunu silip yenisini oluştur",
        detail: "Tek adımda temiz görünür ama hata çıkarsa veri kaybı yaşanabilir.",
        delta: { security: -10, quality: -18, speed: 12, health: -24 },
        feedback: "Geri dönüşü zor ve yüksek veri kaybı riski taşıyan bir geçiş yaptın.",
        next: "incident_spike",
      },
      {
        title: "Sistemi hafta sonu 6 saat tamamen kapatıp güncelle",
        detail: "Riski azaltır ama hastaların acil randevu erişimini keser.",
        delta: { security: 4, quality: 6, speed: -14, health: 6 },
        feedback: "Veri korundu ancak hizmet sürekliliği etkilendi.",
        next: "incident_spike",
      },
    ],
  },
  incident_spike: {
    step: "Adım 4 / 5 • Olay Yönetimi",
    title: "Pazartesi sabahı trafik 6 katına çıktı, 503 hataları başladı.",
    story:
      "Hastalar aynı anda randevu yeniliyor. Loglarda veritabanı bağlantı havuzunun dolduğu görülüyor.",
    hint: "Belirtiyi gizlemek yerine kök nedeni izole etmeyi düşün: hangi önlem hem veritabanını korur hem de durumu ölçülebilir kılar?",
    choices: [
      {
        title: "İstek sınırlama + önbellek + metrik/alarm ekle",
        detail: "Sistemi boğan tekrarı keser, darboğazı gerçek verilerle izlemeni sağlar.",
        delta: { security: 10, quality: 14, speed: 4, health: 16 },
        feedback: "Trafik kontrol altına alındı ve gözlemlenebilirlik arttı.",
        next: "postmortem",
      },
      {
        title: "Sunucu sayısını ölçüm yapmadan 5 katına çıkar",
        detail: "Geçici rahatlama sağlayabilir ama maliyeti patlatır ve veritabanı darboğazını çözmez.",
        delta: { security: 0, quality: -8, speed: 8, health: -12 },
        feedback: "Kök neden çözülmediği için veritabanı baskısı sürdü.",
        next: "postmortem",
      },
      {
        title: "Hata mesajlarını kullanıcıdan gizleyip sessizce bekle",
        detail: "Kısa vadede sessiz görünür ama kullanıcılar aynı isteği daha çok tekrarlar.",
        delta: { security: -8, quality: -18, speed: -6, health: -18 },
        feedback: "Şeffaflık kayboldu ve tekrar deneme fırtınası krizi büyüttü.",
        next: "postmortem",
      },
    ],
  },
  postmortem: {
    step: "Adım 5 / 5 • Kriz Sonrası",
    title: "Sistem normale döndü. Ekip sonraki hafta ne yapmalı?",
    story:
      "Yönetim artık yeni özelliklere geçmek istiyor. Ekip ise aynı krizin tekrar etmesinden endişeli.",
    hint: "Suçlayıcı bir toplantı yerine, aynı hatayı bir daha imkânsız veya görünür kılacak kalıcı sistem değişikliği ne olurdu?",
    choices: [
      {
        title: "Suçlamasız postmortem + regresyon testi + CI kapısı",
        detail: "Kriz senaryosunu kalıcı teste dönüştürür ve otomatik kontrol ekler.",
        delta: { security: 8, quality: 18, speed: -4, health: 20 },
        feedback: "Kriz kalıcı mühendislik öğrenimine dönüştü.",
        next: null,
      },
      {
        title: "Hızlıca yeni özelliklere dön, konuyu kapat",
        detail: "Kısa vadede hızlı görünür ama aynı hata bir ay sonra geri dönebilir.",
        delta: { security: -5, quality: -15, speed: 12, health: -16 },
        feedback: "Teknik borç birikti ve aynı kriz riski açık kaldı.",
        next: null,
      },
      {
        title: "Sadece hata yapan kişiyi uyarıp rapor dosyala",
        detail: "Kişiye odaklanmak süreç ve test eksiklerini düzeltmez.",
        delta: { security: -4, quality: -10, speed: 0, health: -12 },
        feedback: "Süreç iyileşmediği için ekip aynı riske açık kaldı.",
        next: null,
      },
    ],
  },
};

const clamp = (n) => Math.max(0, Math.min(100, n));

const initialState = () => ({
  currentId: "auth_kvkk",
  metrics: { security: 60, quality: 55, speed: 60, health: 60 },
  log: [],
  finished: false,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    const p = JSON.parse(raw);
    if (!p || !p.metrics) return initialState();
    return p;
  } catch {
    return initialState();
  }
}

function saveState(s) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {}
}

let state = loadState();

function renderMetrics() {
  const { security, quality, speed, health } = state.metrics;
  const pairs = [
    ["mSecurity", "barSecurity", security],
    ["mQuality", "barQuality", quality],
    ["mSpeed", "barSpeed", speed],
    ["mHealth", "barHealth", health],
  ];
  for (const [txt, bar, val] of pairs) {
    document.getElementById(txt).textContent = String(val);
    document.getElementById(bar).style.width = `${val}%`;
  }
}

function renderLog() {
  const el = document.getElementById("logList");
  if (state.log.length === 0) {
    el.innerHTML = `<p class="muted">Henüz karar verilmedi.</p>`;
    return;
  }
  el.innerHTML = state.log
    .map(
      (item) => `
    <div class="log-item">
      <strong>${item.step} — ${item.choiceTitle}</strong>
      <span class="muted">${item.feedback}</span>
    </div>`
    )
    .join("");
}

function computeProfile(m) {
  const avg = Math.round((m.security + m.quality + m.speed + m.health) / 4);
  if (avg >= 78 && m.security >= 70 && m.quality >= 70) {
    return { label: "Dengeli ve Güvenilir Mühendis", avg, note: "Güvenlik, kalite ve sürdürülebilirlik dengesini koruyarak krizi yönettin." };
  }
  if (m.speed >= 75 && (m.security < 55 || m.quality < 55)) {
    return { label: "Hız Odaklı (Yüksek Risk)", avg, note: "Teslim hızı yüksek ancak güvenlik veya test eksikliği teknik borç üretti." };
  }
  return { label: "Gelişim Odaklı Mühendis", avg, note: "Bazı ödünleşimler dengeli geçti; düşük kalan metrikleri yeniden deneyerek iyileştirebilirsin." };
}

function renderStage() {
  const card = document.getElementById("stageCard");
  if (state.finished) {
    const prof = computeProfile(state.metrics);
    card.innerHTML = `
      <span class="badge">Simülasyon Tamamlandı</span>
      <h1>${prof.label}</h1>
      <p>${prof.note}</p>
      <div class="summary-grid">
        <div class="summary-box">Genel Denge Skoru<strong>${prof.avg} / 100</strong></div>
        <div class="summary-box">Toplam Karar<strong>${state.log.length}</strong></div>
      </div>
      <button id="replayBtn" class="btn btn-primary">Farklı kararlarla yeniden dene</button>
    `;
    card.querySelector("#replayBtn").addEventListener("click", restart);
    return;
  }

  const stage = STAGES[state.currentId];
  card.innerHTML = `
    <span class="badge">${stage.step}</span>
    <h1>${stage.title}</h1>
    <p>${stage.story}</p>
    <div class="choices">
      ${stage.choices
        .map(
          (c, i) => `
        <button class="choice-btn" data-idx="${i}">
          <strong>${c.title}</strong>
          <span>${c.detail}</span>
        </button>`
        )
        .join("")}
    </div>
  `;
  card.querySelectorAll("[data-idx]").forEach((btn) => {
    btn.addEventListener("click", () => choose(Number(btn.dataset.idx)));
  });
}

function choose(idx) {
  const stage = STAGES[state.currentId];
  const choice = stage?.choices[idx];
  if (!choice) return;
  state.metrics = {
    security: clamp(state.metrics.security + choice.delta.security),
    quality: clamp(state.metrics.quality + choice.delta.quality),
    speed: clamp(state.metrics.speed + choice.delta.speed),
    health: clamp(state.metrics.health + choice.delta.health),
  };
  state.log.push({
    step: stage.step.split("•")[0].trim(),
    choiceTitle: choice.title,
    feedback: choice.feedback,
  });
  if (choice.next) {
    state.currentId = choice.next;
  } else {
    state.finished = true;
  }
  document.getElementById("tutorBox").textContent =
    choice.feedback + " Bir sonraki adımda takılırsan tekrar ipucu isteyebilirsin.";
  saveState(state);
  renderAll();
}

function restart() {
  state = initialState();
  saveState(state);
  document.getElementById("tutorBox").textContent =
    'Takıldığında "İpucu iste" düğmesine bas; hangi ödünleşimi düşünmen gerektiğini sorayım.';
  renderAll();
}

function renderAll() {
  renderMetrics();
  renderStage();
  renderLog();
}

document.getElementById("hintBtn").addEventListener("click", () => {
  if (state.finished) {
    document.getElementById("tutorBox").textContent =
      "Simülasyon bitti. En düşük kalan metriği yükseltmek için hangi kararları değiştirirdin?";
    return;
  }
  const stage = STAGES[state.currentId];
  const lowest = Object.entries(state.metrics).sort((a, b) => a[1] - b[1])[0];
  const labelMap = { security: "Güvenlik/KVKK", quality: "Kalite/Test", speed: "Teslim Hızı", health: "Teknik Sağlık" };
  document.getElementById("tutorBox").textContent =
    `${stage.hint} (Not: Şu an en hassas metriğin "${labelMap[lowest[0]]}" = ${lowest[1]}.)`;
});

document.getElementById("restartTopBtn").addEventListener("click", restart);

renderAll();
