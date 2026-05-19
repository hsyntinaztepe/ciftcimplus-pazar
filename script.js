/* ============================================================
   PROJE PAZARI — Render & Filter
   ============================================================ */

function fmtNumber(n) {
  if (n == null) return '—';
  return n.toLocaleString('tr-TR');
}

function fmtMetric(v) {
  if (v == null) return '—';
  return v.toFixed(4);
}

function fmtPct(v) {
  if (v == null) return '—';
  // 0-1 ise yuzde'ye cevir, zaten >1 ise oldugu gibi
  const pct = v > 1 ? v : v * 100;
  return pct.toFixed(2) + '%';
}

/* ------------ Plant card render ------------ */
function renderCard(plant) {
  const d = plant.dataset;
  const m = plant.model;

  // perf badge text
  let perfText = '';
  if (m.perfLabel === 'Top-1' || m.perfLabel === 'Val F1') {
    perfText = fmtPct(m.perfValue);
  } else {
    perfText = m.perfValue.toFixed(3);
  }

  // class tags
  const classTagsHtml = d.classNames
    .slice(0, 8)
    .map(c => `<span class="class-tag">${escapeHtml(c)}</span>`)
    .join('');
  const moreClasses = d.classNames.length > 8
    ? `<span class="class-tag">+${d.classNames.length - 8}</span>`
    : '';

  // dataset link
  const datasetLinkHtml = d.sourceUrl
    ? `<a class="dataset-link" href="${d.sourceUrl}" target="_blank" rel="noopener">🔗 Roboflow'da Görüntüle →</a>`
    : '';

  // model metrics
  let metricsHtml = '';
  if (m.mAP50 != null) {
    metricsHtml = `
      <div class="metrics-grid">
        <div class="metric-box">
          <div class="metric-label">mAP@50</div>
          <div class="metric-value">${fmtMetric(m.mAP50)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">mAP@50-95</div>
          <div class="metric-value">${fmtMetric(m.mAP5095)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">Precision</div>
          <div class="metric-value">${fmtMetric(m.precision)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">Recall</div>
          <div class="metric-value">${fmtMetric(m.recall)}</div>
        </div>
      </div>
    `;
  } else if (m.f1 != null) {
    metricsHtml = `
      <div class="metrics-grid">
        <div class="metric-box">
          <div class="metric-label">F1 (macro)</div>
          <div class="metric-value">${m.f1.toFixed(3)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">Top-1</div>
          <div class="metric-value">${fmtPct(m.perfValue)}</div>
        </div>
      </div>
    `;
  } else {
    metricsHtml = `
      <div class="metrics-grid">
        <div class="metric-box">
          <div class="metric-label">Top-1</div>
          <div class="metric-value">${fmtPct(m.perfValue)}</div>
        </div>
        ${m.diceUnet ? `
          <div class="metric-box">
            <div class="metric-label">UNet Dice</div>
            <div class="metric-value">${m.diceUnet.toFixed(3)}</div>
          </div>` : ''}
      </div>
    `;
  }

  return `
    <article class="plant-card" data-category="${plant.category}">
      <div class="card-header">
        <span class="card-emoji">${plant.emoji}</span>
        <div class="card-title-block">
          <h3>${escapeHtml(plant.name)}</h3>
          <span class="latin">${escapeHtml(plant.latin)}</span>
        </div>
        <span class="perf-badge ${m.perfClass}">${perfText}</span>
      </div>

      <!-- DATASET SECTION -->
      <div class="card-section">
        <div class="section-title">
          <span class="section-icon">📊</span>
          <span>Veri Seti</span>
        </div>
        <div class="info-row">
          <span class="label">Ad</span>
          <span class="value">${escapeHtml(d.title)}</span>
        </div>
        <div class="info-row">
          <span class="label">Kaynak</span>
          <span class="value">${escapeHtml(d.source)}</span>
        </div>
        <div class="info-row">
          <span class="label">Lisans</span>
          <span class="value">${escapeHtml(d.license)}</span>
        </div>
        <div class="info-row">
          <span class="label">Format</span>
          <span class="value">${escapeHtml(d.format)}</span>
        </div>
        <div class="info-row">
          <span class="label">Görüntü</span>
          <span class="value highlight">${fmtNumber(d.total)} (T:${fmtNumber(d.train)} V:${fmtNumber(d.valid)} Ts:${fmtNumber(d.test)})</span>
        </div>
        <div class="info-row">
          <span class="label">Çözünürlük</span>
          <span class="value">${escapeHtml(d.imgsz)}</span>
        </div>
        <div class="info-row">
          <span class="label">Annotation</span>
          <span class="value">${escapeHtml(d.annotations)}</span>
        </div>
        <div class="info-row">
          <span class="label">Dengesizlik</span>
          <span class="value">${escapeHtml(d.imbalance)}</span>
        </div>
        <div class="info-row">
          <span class="label">Sınıflar (${d.classes})</span>
          <span class="value">
            <div class="class-tags">${classTagsHtml}${moreClasses}</div>
          </span>
        </div>
        ${datasetLinkHtml}
      </div>

      <!-- MODEL SECTION -->
      <div class="card-section">
        <div class="section-title">
          <span class="section-icon">🤖</span>
          <span>Model</span>
        </div>
        <div class="info-row">
          <span class="label">Mimari</span>
          <span class="value highlight">${escapeHtml(m.arch)}</span>
        </div>
        <div class="info-row">
          <span class="label">Görev</span>
          <span class="value">${escapeHtml(m.task)}</span>
        </div>
        <div class="info-row">
          <span class="label">Eğitim</span>
          <span class="value">${m.epochs} epoch · imgsz=${m.imgsz}</span>
        </div>
        <div class="info-row">
          <span class="label">best.pt</span>
          <span class="value">${m.bestPtMb} MB</span>
        </div>
        ${metricsHtml}
        ${m.note ? `
          <div class="info-row" style="margin-top: 12px;">
            <span class="label">💡 Not</span>
            <span class="value" style="font-style: italic; color: var(--text-medium);">${escapeHtml(m.note)}</span>
          </div>` : ''}
      </div>
    </article>
  `;
}

function escapeHtml(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ------------ Featured card (Plant ID) render ------------ */
function renderFeaturedCard(plant) {
  const d = plant.dataset;
  const m = plant.model;

  const sourcesHtml = (m.sources || [])
    .map(s => `<li>${escapeHtml(s)}</li>`)
    .join('');

  return `
    <article class="plant-card featured-card" data-category="${plant.category}">
      <div class="card-header featured-header">
        <span class="card-emoji" style="font-size: 5rem;">${plant.emoji}</span>
        <div class="card-title-block">
          <h3>${escapeHtml(plant.name)}</h3>
          <span class="latin">${escapeHtml(plant.latin)}</span>
        </div>
        <span class="perf-badge ${m.perfClass}">Top-1 ${m.perfValue.toFixed(1)}%</span>
      </div>

      <div class="featured-body">
        <!-- LEFT: Dataset -->
        <div class="featured-col">
          <div class="section-title">
            <span class="section-icon">📊</span>
            <span>Veri Seti — Merged Dataset</span>
          </div>
          <div class="info-row">
            <span class="label">Ad</span>
            <span class="value highlight">${escapeHtml(d.title)}</span>
          </div>
          <div class="info-row">
            <span class="label">Kaynaklar</span>
            <span class="value">
              <strong>${escapeHtml(d.source)}</strong>
              <ul class="source-list">${sourcesHtml || '<li>GBIF</li><li>Plantnet</li><li>iNetAg</li>'}</ul>
            </span>
          </div>
          <div class="info-row">
            <span class="label">Lisans</span>
            <span class="value">${escapeHtml(d.license)}</span>
          </div>
          <div class="info-row">
            <span class="label">Format</span>
            <span class="value">${escapeHtml(d.format)}</span>
          </div>
          <div class="info-row">
            <span class="label">Görüntü</span>
            <span class="value highlight">${escapeHtml(d.total)} (T:${escapeHtml(d.train)} V:${escapeHtml(d.valid)} Ts:${escapeHtml(d.test)})</span>
          </div>
          <div class="info-row">
            <span class="label">Çözünürlük</span>
            <span class="value">${escapeHtml(d.imgsz)}</span>
          </div>
          <div class="info-row">
            <span class="label">Sınıf Sayısı</span>
            <span class="value highlight" style="font-size: 1.2rem;">${d.classes.toLocaleString('tr-TR')} bitki türü</span>
          </div>
          <div class="info-row">
            <span class="label">Örnek Türler</span>
            <span class="value">
              <div class="class-tags">
                ${d.classNames.slice(0, 13).map(c => `<span class="class-tag">${escapeHtml(c.replace(/_/g, ' '))}</span>`).join('')}
              </div>
            </span>
          </div>
        </div>

        <!-- RIGHT: Model -->
        <div class="featured-col">
          <div class="section-title">
            <span class="section-icon">🤖</span>
            <span>Model</span>
          </div>
          <div class="info-row">
            <span class="label">Mimari</span>
            <span class="value highlight">${escapeHtml(m.arch)}</span>
          </div>
          <div class="info-row">
            <span class="label">Görev</span>
            <span class="value">${escapeHtml(m.task)}</span>
          </div>
          <div class="info-row">
            <span class="label">Eğitim</span>
            <span class="value">${m.epochs} epoch · imgsz=${m.imgsz}</span>
          </div>
          <div class="info-row">
            <span class="label">best.pt</span>
            <span class="value">${m.bestPtMb} MB</span>
          </div>
          <div class="info-row">
            <span class="label">API Endpoint</span>
            <span class="value highlight"><code>${escapeHtml(m.endpoint || '/predict')}</code></span>
          </div>

          <div class="metrics-grid" style="margin-top: 12px;">
            <div class="metric-box">
              <div class="metric-label">Val Top-1</div>
              <div class="metric-value">${m.perfValue.toFixed(2)}%</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Tür Sayısı</div>
              <div class="metric-value">${d.classes.toLocaleString('tr-TR')}</div>
            </div>
          </div>

          ${m.note ? `
            <div class="info-row" style="margin-top: 16px;">
              <span class="label">💡 Kullanım</span>
              <span class="value" style="font-style: italic; color: var(--text-medium); line-height: 1.6;">${escapeHtml(m.note)}</span>
            </div>` : ''}
        </div>
      </div>

      <!-- TUM TURLERI GOR butonu -->
      <div class="featured-footer">
        <button class="see-all-species-btn" id="open-species-modal">
          <span class="btn-icon">🌿</span>
          <span class="btn-text">Tüm <strong>1.706 türü</strong> görmek için tıklayın</span>
          <span class="btn-arrow">→</span>
        </button>
      </div>
    </article>
  `;
}

/* ------------ Initial render ------------ */
function renderAll() {
  const tanimaGrid = document.getElementById('grid-tanima');
  const meyveGrid = document.getElementById('grid-meyve');
  const sebzeGrid = document.getElementById('grid-sebze');
  if (tanimaGrid) tanimaGrid.innerHTML = '';
  meyveGrid.innerHTML = '';
  sebzeGrid.innerHTML = '';

  PLANTS.forEach(p => {
    if (p.category === 'tanima') {
      if (tanimaGrid) {
        tanimaGrid.insertAdjacentHTML('beforeend', renderFeaturedCard(p));
      }
    } else if (p.category === 'meyve') {
      meyveGrid.insertAdjacentHTML('beforeend', renderCard(p));
    } else {
      sebzeGrid.insertAdjacentHTML('beforeend', renderCard(p));
    }
  });
}

/* ------------ Filter logic ------------ */
function setFilter(filter) {
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filter);
  });

  document.querySelectorAll('.category-section').forEach(section => {
    const cat = section.dataset.category;
    if (filter === 'all' || cat === filter) {
      section.classList.remove('hidden');
    } else {
      section.classList.add('hidden');
    }
  });

  // Hastalik tespiti divider'ini sadece hastalik kategorileri gosterildiginde gor
  const divider = document.querySelector('[data-disease-divider]');
  if (divider) {
    const showDivider = filter === 'all' || filter === 'meyve' || filter === 'sebze';
    divider.style.display = showDivider ? '' : 'none';
  }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

/* ============================================================
   SPECIES MODAL — 1.706 turun tamami
   ============================================================ */
let speciesRendered = false;

function renderSpeciesTable(filterText = '') {
  const tbody = document.getElementById('species-tbody');
  const stats = document.getElementById('search-stats');
  const noResults = document.getElementById('no-results');
  if (!tbody) return;

  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? SPECIES_LIST.filter(s =>
        s.latin.toLowerCase().includes(q) ||
        (s.tr && s.tr.toLowerCase().includes(q))
      )
    : SPECIES_LIST;

  // Performans: 100K karakter altinda kalmak icin innerHTML batch
  const rows = filtered.map(s => {
    const trName = (s.tr && s.tr !== '-') ? escapeHtml(s.tr) : '<em class="no-tr">—</em>';
    return `
      <tr>
        <td class="col-id">${s.id}</td>
        <td class="col-latin"><em>${escapeHtml(s.latin)}</em></td>
        <td class="col-tr">${trName}</td>
      </tr>
    `;
  }).join('');

  tbody.innerHTML = rows;
  stats.textContent = `${filtered.length.toLocaleString('tr-TR')} / ${SPECIES_TOTAL.toLocaleString('tr-TR')}`;

  if (filtered.length === 0) {
    noResults.hidden = false;
    document.querySelector('.species-table').style.display = 'none';
  } else {
    noResults.hidden = true;
    document.querySelector('.species-table').style.display = '';
  }
}

function openSpeciesModal() {
  const modal = document.getElementById('species-modal');
  if (!modal) return;
  if (!speciesRendered) {
    document.getElementById('species-count').textContent = SPECIES_TOTAL.toLocaleString('tr-TR');
    renderSpeciesTable('');
    speciesRendered = true;
  }
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('species-search')?.focus(), 100);
}

function closeSpeciesModal() {
  const modal = document.getElementById('species-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function bindSpeciesEvents() {
  // Buton: featured card icinde dinamik olusturuluyor
  document.addEventListener('click', (e) => {
    if (e.target.closest('#open-species-modal')) {
      openSpeciesModal();
    }
    if (e.target.matches('[data-close]')) {
      closeSpeciesModal();
    }
  });

  // ESC ile kapat
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('species-modal');
      if (modal && !modal.hidden) closeSpeciesModal();
    }
  });

  // Arama (debounced)
  let searchTimer;
  document.getElementById('species-search')?.addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderSpeciesTable(e.target.value), 150);
  });
}

/* ------------ Boot ------------ */
document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  bindSpeciesEvents();
  console.log('Proje Pazarı renderlendi:', PLANTS.length, 'bitki');
  console.log('Species DB:', SPECIES_TOTAL, 'tur');
});

// DOMContentLoaded zaten olmuşsa hemen calistir
if (document.readyState === 'loading') {
  // wait
} else {
  renderAll();
}
