/**
 * StartupMentor AI — Main Application
 * Handles navigation, form submissions, and result rendering
 */

(function() {
    'use strict';

    // ========================================
    // State
    // ========================================
    let currentSection = 'home';
    const sections = ['home', 'validator', 'financial', 'painpoint', 'mvp', 'revenue', 'competitive'];

    // ========================================
    // DOM Ready
    // ========================================
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        setupNavigation();
        setupHeroActions();
        setupFeatureCards();
        setupFormSubmissions();
        animateCounters();
        setupScrollEffects();
        setupMobileTooltips();
    }

    // ========================================
    // Tooltip Helper
    // ========================================
    function tip(term, desc) {
        return `<span class="metric-tooltip" tabindex="0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg><span class="tooltip-content"><span class="tooltip-title">${term}</span><span class="tooltip-desc">${desc}</span></span></span>`;
    }

    // Glossary of business terms
    const GLOSSARY = {
        bep: { term: '⚖️ Break-Even Point (BEP)', desc: 'Titik impas — jumlah penjualan minimum agar total pendapatan sama dengan total biaya. Di bawah BEP = rugi, di atas BEP = untung.' },
        roi: { term: '💹 Return on Investment (ROI)', desc: 'Persentase keuntungan dibanding modal yang diinvestasikan. ROI 100% artinya Anda mendapat keuntungan sebesar modal awal.' },
        payback: { term: '⏳ Payback Period', desc: 'Waktu yang dibutuhkan untuk mendapatkan kembali seluruh modal awal dari keuntungan bisnis. Semakin pendek semakin baik.' },
        profitMargin: { term: '📊 Profit Margin', desc: 'Persentase keuntungan bersih dari total pendapatan. Margin 20% artinya dari setiap Rp 100 pendapatan, Rp 20 adalah keuntungan.' },
        contributionMargin: { term: '🔄 Contribution Margin', desc: 'Selisih antara harga jual dan biaya variabel per unit. Menunjukkan berapa banyak setiap penjualan "berkontribusi" untuk menutup biaya tetap.' },
        runway: { term: '🏃 Runway', desc: 'Berapa lama bisnis bisa bertahan dengan uang yang tersisa jika terus merugi. Dihitung dari sisa modal dibagi burn rate per bulan.' },
        cac: { term: '🎯 Customer Acquisition Cost (CAC)', desc: 'Rata-rata biaya yang dikeluarkan untuk mendapatkan 1 customer baru. Termasuk biaya marketing, sales, dan promosi.' },
        ltv: { term: '💎 Lifetime Value (LTV)', desc: 'Total pendapatan yang dihasilkan dari 1 customer selama mereka menggunakan produk Anda. LTV harus lebih besar dari CAC agar bisnis sehat.' },
        ltvCac: { term: '📐 LTV:CAC Ratio', desc: 'Perbandingan nilai customer (LTV) dengan biaya mendapatkannya (CAC). Idealnya ≥ 3x — artinya setiap Rp 1 biaya akuisisi menghasilkan Rp 3+ pendapatan.' },
        swot: { term: '🔄 Analisis SWOT', desc: 'Framework untuk menganalisis Strengths (Kekuatan), Weaknesses (Kelemahan), Opportunities (Peluang), dan Threats (Ancaman) dari sebuah bisnis.' },
        burnRate: { term: '🔥 Burn Rate', desc: 'Jumlah uang yang "terbakar" (dikeluarkan lebih dari pendapatan) per bulan. Semakin tinggi burn rate, semakin cepat uang habis.' },
        unitEconomics: { term: '🧮 Unit Economics', desc: 'Analisis pendapatan dan biaya per unit/customer. Membantu memahami apakah bisnis bisa profitable saat scale up.' },
        revenue: { term: '📈 Revenue', desc: 'Total pendapatan kotor dari penjualan sebelum dikurangi biaya apapun. Revenue ≠ Profit (keuntungan bersih).' },
        usp: { term: '⭐ Unique Selling Point', desc: 'Keunggulan unik yang membedakan produk Anda dari kompetitor dan menjadi alasan utama customer memilih Anda.' },
        moat: { term: '🏰 Competitive Moat', desc: 'Keunggulan kompetitif yang sulit ditiru pesaing — seperti parit pertahanan kastil. Contoh: network effect, brand trust, teknologi paten.' },
        mvp: { term: '🚀 Minimum Viable Product', desc: 'Versi paling sederhana dari produk yang sudah cukup untuk diuji ke customer. Tujuannya: validasi ide dengan usaha dan biaya minimum.' },
        painPoint: { term: '😤 Pain Point', desc: 'Masalah, frustrasi, atau kebutuhan yang belum terpenuhi dari customer. Pain point yang kuat = peluang bisnis yang besar.' },
        conversionRate: { term: '🔄 Conversion Rate', desc: 'Persentase orang yang melakukan aksi yang diinginkan (misalnya: dari pengunjung website menjadi pembeli).' },
        freemium: { term: '🆓 Freemium', desc: 'Model bisnis di mana fitur dasar gratis, tapi fitur premium/lanjutan berbayar. Tujuannya: menarik banyak user lalu konversi ke berbayar.' },
        nps: { term: '📋 Net Promoter Score', desc: 'Skor (skala -100 sampai 100) yang mengukur seberapa besar kemungkinan customer merekomendasikan produk Anda. Di atas 40 = sangat baik.' }
    };

    function setupMobileTooltips() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.tooltip-trigger, .metric-tooltip');
            if (trigger) {
                e.preventDefault();
                e.stopPropagation();
                // Close all other tooltips
                document.querySelectorAll('.tooltip-trigger.active, .metric-tooltip.active').forEach(t => {
                    if (t !== trigger) t.classList.remove('active');
                });
                trigger.classList.toggle('active');
            } else {
                // Close all tooltips when clicking elsewhere
                document.querySelectorAll('.tooltip-trigger.active, .metric-tooltip.active').forEach(t => {
                    t.classList.remove('active');
                });
            }
        });
    }

    // ========================================
    // Navigation
    // ========================================
    function setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const navToggle = document.getElementById('navToggle');
        const navLinksContainer = document.getElementById('navLinks');
        const brand = document.querySelector('.nav-brand');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                navigateTo(section);
                // Close mobile nav
                navLinksContainer.classList.remove('open');
                navToggle.classList.remove('active');
            });
        });

        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navToggle.classList.toggle('active');
                navLinksContainer.classList.toggle('open');
            });
        }

        if (brand) {
            brand.addEventListener('click', () => navigateTo('home'));
        }

        // Setup scroll spy
        setupScrollSpy();
    }

    function navigateTo(sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
            currentSection = sectionId;
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Update nav links immediately
        updateActiveNav(sectionId);

        // Update URL hash
        history.pushState(null, '', `#${sectionId}`);
    }

    function updateActiveNav(sectionId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.section === sectionId);
        });
    }

    function setupScrollSpy() {
        const sectionElements = sections.map(id => document.getElementById(id)).filter(Boolean);
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    currentSection = id;
                    updateActiveNav(id);
                }
            });
        }, {
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        });

        sectionElements.forEach(section => observer.observe(section));
    }

    // ========================================
    // Hero Actions
    // ========================================
    function setupHeroActions() {
        const startBtn = document.getElementById('startAnalysisBtn');
        const learnBtn = document.getElementById('learnMoreBtn');

        if (startBtn) {
            startBtn.addEventListener('click', () => navigateTo('validator'));
        }
        if (learnBtn) {
            learnBtn.addEventListener('click', () => {
                document.getElementById('featuresGrid')?.scrollIntoView({ behavior: 'smooth' });
            });
        }
    }

    // ========================================
    // Feature Cards
    // ========================================
    function setupFeatureCards() {
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', () => {
                const section = card.dataset.section;
                if (section) navigateTo(section);
            });
        });
    }

    // ========================================
    // Form Submissions
    // ========================================
    function setupFormSubmissions() {
        // Module 1: Validator
        document.getElementById('validatorForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            handleValidation();
        });

        // Module 2: Financial
        document.getElementById('financialForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFinancialAnalysis();
        });

        // Module 3: Pain Point
        document.getElementById('painpointForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            handlePainPointAnalysis();
        });

        // Module 4: MVP
        document.getElementById('mvpForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            handleMVPBuilder();
        });

        // Module 5: Revenue
        document.getElementById('revenueForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            handleRevenueStrategy();
        });

        // Module 6: Competitive
        document.getElementById('competitiveForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            handleCompetitiveAnalysis();
        });
    }

    // ========================================
    // Module 1: Idea Validation Handler
    // ========================================
    function handleValidation() {
        const data = {
            idea: document.getElementById('v-idea').value,
            industry: document.getElementById('v-industry').value,
            target: document.getElementById('v-target').value,
            competitors: document.getElementById('v-competitors').value,
            uniqueness: document.getElementById('v-uniqueness').value
        };

        if (!data.idea) { showAlert('Mohon isi deskripsi ide startup Anda'); return; }

        showLoading('validateBtn', 'validatorResult', 'Menganalisis ide startup Anda...');

        setTimeout(() => {
            const result = AnalysisEngine.validateIdea(data);
            renderValidationResult(result, data);
            hideLoading('validateBtn');
        }, 2000);
    }

    function renderValidationResult(result, inputData) {
        const container = document.getElementById('validatorResult');
        const scoreColor = result.verdict.color === 'green' ? 'url(#scoreGradGreen)' : result.verdict.color === 'amber' ? 'url(#scoreGradAmber)' : 'url(#scoreGradRed)';

        let html = `
            <button class="back-btn" onclick="document.getElementById('validatorResult').classList.remove('show')">← Kembali ke Form</button>
            
            <!-- Overall Score -->
            <div class="result-card result-animate">
                <div class="score-section">
                    ${ChartRenderer.renderScoreCircle(result.overallScore)}
                    <div class="score-label">${result.verdict.label}</div>
                    <p style="font-size:0.85rem;color:var(--text-secondary);margin-top:8px;max-width:400px;margin-left:auto;margin-right:auto;">${result.verdict.desc}</p>
                </div>
                <div class="result-body">
                    <div class="metrics-grid">
                        ${Object.entries(result.scores).map(([key, val]) => `
                            <div class="metric-card">
                                <div class="metric-value ${val >= 65 ? 'positive' : val >= 45 ? 'warning' : 'negative'}">${val}</div>
                                <div class="metric-label">${formatScoreLabel(key)} ${tip(formatScoreLabel(key), getScoreTooltip(key))}</div>
                                <div class="progress-bar" style="margin-top:8px;">
                                    <div class="progress-fill ${val >= 65 ? 'green' : val >= 45 ? 'amber' : 'red'}" style="width:${val}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Market Analysis -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(6,182,212,0.1);">📈</div>
                    <div>
                        <h3>Analisis Pasar</h3>
                        <p>Estimasi ukuran dan pertumbuhan pasar</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-icon">🌍</div>
                            <div class="metric-value neutral">${result.marketAnalysis.marketSize}</div>
                            <div class="metric-label">Ukuran Pasar</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">📊</div>
                            <div class="metric-value positive">${result.marketAnalysis.growthRate}</div>
                            <div class="metric-label">Pertumbuhan /Tahun</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">📱</div>
                            <div class="metric-value neutral">${result.marketAnalysis.digitalPenetration}</div>
                            <div class="metric-label">Penetrasi Digital</div>
                        </div>
                    </div>
                    <p class="analysis-text" style="margin-top:16px;">${result.marketAnalysis.summary}</p>
                </div>
            </div>

            <!-- SWOT Analysis -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(99,102,241,0.1);">🔄</div>
                    <div>
                        <h3>Analisis SWOT ${tip(GLOSSARY.swot.term, GLOSSARY.swot.desc)}</h3>
                        <p>Kekuatan, Kelemahan, Peluang, dan Ancaman</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="swot-grid">
                        <div class="swot-card strength">
                            <h4>💪 Kekuatan</h4>
                            <ul>${result.swot.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
                        </div>
                        <div class="swot-card weakness">
                            <h4>⚡ Kelemahan</h4>
                            <ul>${result.swot.weaknesses.map(w => `<li>${w}</li>`).join('')}</ul>
                        </div>
                        <div class="swot-card opportunity">
                            <h4>🎯 Peluang</h4>
                            <ul>${result.swot.opportunities.map(o => `<li>${o}</li>`).join('')}</ul>
                        </div>
                        <div class="swot-card threat">
                            <h4>⚠️ Ancaman</h4>
                            <ul>${result.swot.threats.map(t => `<li>${t}</li>`).join('')}</ul>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Risks -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(244,63,94,0.1);">🚨</div>
                    <div>
                        <h3>Risiko Terbesar</h3>
                        <p>Identifikasi risiko yang perlu dimitigasi</p>
                    </div>
                </div>
                <div class="result-body">
                    <ul class="analysis-list rose">
                        ${result.risks.map(r => `
                            <li><span class="tag ${r.level === 'tinggi' ? 'rose' : r.level === 'sedang' ? 'amber' : 'green'}" style="margin-right:8px;">${r.level.toUpperCase()}</span>${r.text}</li>
                        `).join('')}
                    </ul>
                </div>
            </div>

            <!-- Improvements -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(16,185,129,0.1);">🛠️</div>
                    <div>
                        <h3>Cara Praktis Memperbaiki Ide</h3>
                        <p>Action items sebelum launch</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.improvements.map((imp, i) => `
                        <div class="step-card">
                            <div class="step-number">${i + 1}</div>
                            <div class="step-content">
                                <h4>${imp.area} <span class="tag ${imp.priority === 'Tinggi' ? 'rose' : 'amber'}">${imp.priority}</span></h4>
                                <p>${imp.action}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Opportunities -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(6,182,212,0.1);">💡</div>
                    <div>
                        <h3>Peluang yang Bisa Dimanfaatkan</h3>
                    </div>
                </div>
                <div class="result-body">
                    <ul class="analysis-list cyan">
                        ${result.opportunities.map(o => `<li>${o}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <div class="recommendation-box">
                <h4>🎯 Rekomendasi Utama</h4>
                <p>Sebelum invest waktu dan uang lebih lanjut, lakukan <strong>validasi cepat dalam 2 minggu</strong>: (1) Buat landing page sederhana, (2) Jalankan iklan kecil Rp 300-500rb, (3) Ukur berapa orang yang sign-up/tertarik. Jika conversion rate > 5%, ide Anda layak dilanjutkan. Jika tidak, pivot berdasarkan feedback yang didapat.</p>
            </div>
        `;

        container.innerHTML = html;
        container.classList.add('show');
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ========================================
    // Module 2: Financial Analysis Handler
    // ========================================
    function handleFinancialAnalysis() {
        const data = {
            business: document.getElementById('f-business').value,
            capital: document.getElementById('f-capital').value,
            fixedCost: document.getElementById('f-fixedcost').value,
            varCost: document.getElementById('f-varcost').value,
            price: document.getElementById('f-price').value,
            units: document.getElementById('f-units').value,
            growth: document.getElementById('f-growth').value
        };

        if (!data.capital && !data.price) { showAlert('Mohon isi minimal modal awal dan harga jual'); return; }

        showLoading('financialBtn', 'financialResult', 'Menghitung analisis finansial...');

        setTimeout(() => {
            const result = FinancialCalculator.analyze(data);
            renderFinancialResult(result, data);
            hideLoading('financialBtn');
        }, 2000);
    }

    function renderFinancialResult(result, inputData) {
        const container = document.getElementById('financialResult');
        const fmt = FinancialCalculator.formatNumber;

        let html = `
            <button class="back-btn" onclick="document.getElementById('financialResult').classList.remove('show')">← Kembali ke Form</button>

            <!-- Summary -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(99,102,241,0.1);">📋</div>
                    <div>
                        <h3>Ringkasan Finansial — ${result.summary.business}</h3>
                        <p>Analisis berdasarkan data yang Anda masukkan</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-icon">💰</div>
                            <div class="metric-value neutral">Rp ${fmt(result.summary.capital)}</div>
                            <div class="metric-label">Modal Awal</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">📈</div>
                            <div class="metric-value positive">Rp ${fmt(result.summary.monthlyRevenue)}</div>
                            <div class="metric-label">Revenue/Bulan</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">📉</div>
                            <div class="metric-value negative">Rp ${fmt(result.summary.monthlyTotalCost)}</div>
                            <div class="metric-label">Total Biaya/Bulan</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">${result.summary.monthlyProfit >= 0 ? '✅' : '❌'}</div>
                            <div class="metric-value ${result.summary.monthlyProfit >= 0 ? 'positive' : 'negative'}">Rp ${fmt(result.summary.monthlyProfit)}</div>
                            <div class="metric-label">Profit/Bulan</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Key Metrics -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(16,185,129,0.1);">🎯</div>
                    <div>
                        <h3>Metrik Kunci</h3>
                        <p>BEP, ROI, Payback Period, dan Margin</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-icon">⚖️</div>
                            <div class="metric-value ${result.bep.isBeyondBEP ? 'positive' : 'warning'}">${result.bep.units.toLocaleString('id-ID')}</div>
                            <div class="metric-label">BEP (unit/bulan) ${tip(GLOSSARY.bep.term, GLOSSARY.bep.desc)}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">💹</div>
                            <div class="metric-value ${result.roi.isPositive ? 'positive' : 'negative'}">${result.roi.annual}%</div>
                            <div class="metric-label">ROI Tahunan ${tip(GLOSSARY.roi.term, GLOSSARY.roi.desc)}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">⏳</div>
                            <div class="metric-value ${result.payback.isReasonable ? 'positive' : 'warning'}">${result.payback.months}</div>
                            <div class="metric-label">Payback (bulan) ${tip(GLOSSARY.payback.term, GLOSSARY.payback.desc)}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">📊</div>
                            <div class="metric-value ${parseFloat(result.margins.profit) >= 20 ? 'positive' : parseFloat(result.margins.profit) >= 0 ? 'warning' : 'negative'}">${result.margins.profit}%</div>
                            <div class="metric-label">Profit Margin ${tip(GLOSSARY.profitMargin.term, GLOSSARY.profitMargin.desc)}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">🔄</div>
                            <div class="metric-value neutral">${result.margins.contributionRatio}%</div>
                            <div class="metric-label">Contribution Margin ${tip(GLOSSARY.contributionMargin.term, GLOSSARY.contributionMargin.desc)}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">🏃</div>
                            <div class="metric-value ${result.cashflow.isHealthy ? 'positive' : 'negative'}">${typeof result.cashflow.runway === 'number' ? result.cashflow.runway + ' bln' : result.cashflow.runway}</div>
                            <div class="metric-label">Runway ${tip(GLOSSARY.runway.term, GLOSSARY.runway.desc)}</div>
                        </div>
                    </div>
                    
                    <div class="info-alert ${result.payback.isReasonable ? 'tip' : 'warning'}" style="margin-top:16px;">
                        <span class="alert-icon">${result.payback.isReasonable ? '💡' : '⚠️'}</span>
                        <span><strong>Payback Period:</strong> ${result.payback.label}</span>
                    </div>
                </div>
            </div>

            <!-- BEP Chart -->
            <div class="result-card result-animate">
                <div class="result-body">
                    <div id="bepChart" class="chart-container"></div>
                </div>
            </div>

            <!-- Projection Chart -->
            <div class="result-card result-animate">
                <div class="result-body">
                    <div id="projectionChart" class="chart-container"></div>
                </div>
            </div>

            <!-- Cumulative Chart -->
            <div class="result-card result-animate">
                <div class="result-body">
                    <div id="cumulativeChart" class="chart-container"></div>
                </div>
            </div>

            <!-- Financial Health -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(168,85,247,0.1);">🏥</div>
                    <div>
                        <h3>Kesehatan Finansial</h3>
                        <p>Skor kesehatan: ${result.health.overallScore}/100</p>
                    </div>
                </div>
                <div class="result-body">
                    <div style="text-align:center;margin-bottom:24px;">
                        ${ChartRenderer.renderScoreCircle(result.health.overallScore)}
                        <div class="score-label">Skor Kesehatan Finansial</div>
                    </div>
                    <div id="healthBars"></div>
                </div>
            </div>

            <!-- Unit Economics -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(6,182,212,0.1);">🧮</div>
                    <div>
                        <h3>Unit Economics ${tip(GLOSSARY.unitEconomics.term, GLOSSARY.unitEconomics.desc)}</h3>
                        <p>CAC, LTV, dan rasio kunci</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-icon">🎯</div>
                            <div class="metric-value warning">Rp ${fmt(result.unitEconomics.cac)}</div>
                            <div class="metric-label">Est. CAC ${tip(GLOSSARY.cac.term, GLOSSARY.cac.desc)}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">💎</div>
                            <div class="metric-value positive">Rp ${fmt(result.unitEconomics.ltv)}</div>
                            <div class="metric-label">Est. LTV ${tip(GLOSSARY.ltv.term, GLOSSARY.ltv.desc)}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon">📐</div>
                            <div class="metric-value ${result.unitEconomics.isHealthy ? 'positive' : 'negative'}">${result.unitEconomics.ltvCacRatio}x</div>
                            <div class="metric-label">LTV:CAC Ratio ${tip(GLOSSARY.ltvCac.term, GLOSSARY.ltvCac.desc)}</div>
                        </div>
                    </div>
                    <div class="info-alert ${result.unitEconomics.isHealthy ? 'tip' : 'warning'}">
                        <span class="alert-icon">${result.unitEconomics.isHealthy ? '✅' : '⚠️'}</span>
                        <span>${result.unitEconomics.isHealthy 
                            ? 'LTV:CAC ratio ≥ 3x — unit economics sehat. Bisnis bisa tumbuh secara profitable.'
                            : 'LTV:CAC ratio < 3x — perlu optimasi. Naikkan harga, tingkatkan retensi, atau turunkan biaya akuisisi.'
                        }</span>
                    </div>
                </div>
            </div>

            <!-- Recommendations -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(245,158,11,0.1);">💡</div>
                    <div>
                        <h3>Rekomendasi</h3>
                        <p>Action items untuk meningkatkan performa finansial</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.recommendations.map((rec, i) => `
                        <div class="step-card">
                            <div class="step-number" style="background:${rec.priority === 'Kritis' ? 'linear-gradient(135deg,#f43f5e,#e11d48)' : rec.priority === 'Tinggi' ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'var(--gradient-primary)'}">${rec.icon}</div>
                            <div class="step-content">
                                <h4>${rec.area} <span class="tag ${rec.priority === 'Kritis' ? 'rose' : rec.priority === 'Tinggi' ? 'amber' : 'purple'}">${rec.priority}</span></h4>
                                <p>${rec.text}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = html;
        container.classList.add('show');

        // Render charts after DOM update
        setTimeout(() => {
            ChartRenderer.renderBEPChart('bepChart', result.bep, parseInt(inputData.units) || 0);
            ChartRenderer.renderProjectionChart('projectionChart', result.projections, fmt);
            ChartRenderer.renderCumulativeChart('cumulativeChart', result.projections, inputData.capital, fmt);
            ChartRenderer.renderHealthBars('healthBars', result.health);
        }, 100);

        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ========================================
    // Module 3: Pain Point Handler
    // ========================================
    function handlePainPointAnalysis() {
        const data = {
            segment: document.getElementById('p-segment').value,
            domain: document.getElementById('p-domain').value,
            existing: document.getElementById('p-existing').value,
            hypothesis: document.getElementById('p-hypothesis').value
        };

        if (!data.segment) { showAlert('Mohon isi segmen target customer Anda'); return; }

        showLoading('painpointBtn', 'painpointResult', 'Menganalisis pain point customer...');

        setTimeout(() => {
            const result = AnalysisEngine.analyzePainPoints(data);
            renderPainPointResult(result);
            hideLoading('painpointBtn');
        }, 2200);
    }

    function renderPainPointResult(result) {
        const container = document.getElementById('painpointResult');

        let html = `
            <button class="back-btn" onclick="document.getElementById('painpointResult').classList.remove('show')">← Kembali ke Form</button>

            <!-- Summary -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(236,72,153,0.1);">🎯</div>
                    <div>
                        <h3>Ringkasan Riset Pain Point</h3>
                    </div>
                </div>
                <div class="result-body">
                    <p class="analysis-text">${result.summary}</p>
                </div>
            </div>

            <!-- Pain Points -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(244,63,94,0.1);">😤</div>
                    <div>
                        <h3>Pain Points Teridentifikasi ${tip(GLOSSARY.painPoint.term, GLOSSARY.painPoint.desc)}</h3>
                        <p>Masalah dan frustrasi terbesar target customer</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.painPoints.map((pp, i) => `
                        <div style="margin-bottom:20px;padding:20px;background:rgba(244,63,94,0.03);border:1px solid rgba(244,63,94,0.1);border-radius:var(--radius-md);">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                                <h4 style="font-size:0.95rem;font-weight:700;">Pain Point #${i + 1}</h4>
                                <span class="tag ${pp.severity === 'Tinggi' ? 'rose' : 'amber'}">Severity: ${pp.severity}</span>
                            </div>
                            <p style="font-size:0.95rem;font-weight:600;color:var(--text-primary);margin-bottom:8px;">${pp.pain}</p>
                            <p class="analysis-text" style="margin-bottom:12px;">${pp.description}</p>
                            <div style="display:flex;gap:12px;flex-wrap:wrap;">
                                <div class="tag cyan">📅 ${pp.frequency}</div>
                                <div class="tag amber">💥 ${pp.impact}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Root Causes -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(245,158,11,0.1);">🔍</div>
                    <div>
                        <h3>Akar Penyebab Masalah</h3>
                        <p>Mengapa masalah ini terjadi</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.rootCauses.map((rc, i) => `
                        <div class="step-card">
                            <div class="step-number">${i + 1}</div>
                            <div class="step-content">
                                <h4>${rc.cause} ${rc.solvable ? '<span class="tag green">Bisa Diselesaikan</span>' : ''}</h4>
                                <p>${rc.explanation}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Current Solutions Analysis -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(99,102,241,0.1);">🔄</div>
                    <div>
                        <h3>Analisis Solusi yang Sudah Ada</h3>
                        <p>Bagaimana customer saat ini menyelesaikan masalah</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.currentSolutions.map(sol => `
                        <div style="margin-bottom:16px;padding:20px;background:rgba(99,102,241,0.03);border:1px solid var(--border-color);border-radius:var(--radius-md);">
                            <h4 style="font-size:0.95rem;font-weight:700;margin-bottom:12px;">${sol.solution}</h4>
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                                <div>
                                    <div style="font-size:0.75rem;font-weight:600;color:var(--accent-emerald);margin-bottom:6px;text-transform:uppercase;">✅ Kelebihan</div>
                                    <ul style="list-style:none;display:flex;flex-direction:column;gap:4px;">
                                        ${sol.pros.map(p => `<li style="font-size:0.825rem;color:var(--text-secondary);">• ${p}</li>`).join('')}
                                    </ul>
                                </div>
                                <div>
                                    <div style="font-size:0.75rem;font-weight:600;color:var(--accent-rose);margin-bottom:6px;text-transform:uppercase;">❌ Kekurangan</div>
                                    <ul style="list-style:none;display:flex;flex-direction:column;gap:4px;">
                                        ${sol.cons.map(c => `<li style="font-size:0.825rem;color:var(--text-secondary);">• ${c}</li>`).join('')}
                                    </ul>
                                </div>
                            </div>
                            <div class="info-alert tip" style="margin-top:12px;">
                                <span class="alert-icon">💡</span>
                                <span><strong>Gap/Peluang:</strong> ${sol.gap}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Willingness to Pay -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(16,185,129,0.1);">💰</div>
                    <div>
                        <h3>Willingness to Pay</h3>
                        <p>Seberapa besar customer bersedia membayar</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="usp-card" style="margin-bottom:16px;">
                        <div class="usp-label">Level Willingness</div>
                        <div class="usp-text">${result.willingness.level}</div>
                    </div>
                    <ul class="analysis-list green">
                        ${result.willingness.factors.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                    <div class="analysis-section" style="margin-top:16px;">
                        <p class="analysis-text"><strong>Sensitivitas Harga:</strong> ${result.willingness.priceSensitivity}</p>
                    </div>
                    <div class="recommendation-box">
                        <h4>💡 Rekomendasi Pricing</h4>
                        <p>${result.willingness.recommendation}</p>
                    </div>
                </div>
            </div>

            <!-- Research Plan -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(6,182,212,0.1);">📋</div>
                    <div>
                        <h3>Rencana Riset Lanjutan</h3>
                        <p>Langkah-langkah validasi pain point</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="timeline">
                        ${result.researchPlan.map(step => `
                            <div class="timeline-item">
                                <div class="timeline-time">${step.phase || 'Step ' + step.step}</div>
                                <h4>${step.title}</h4>
                                <p>${step.description}</p>
                                <div class="tags-container" style="margin-top:8px;">
                                    <span class="tag purple">🔧 ${step.tools}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        container.classList.add('show');
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ========================================
    // Module 4: MVP Builder Handler
    // ========================================
    function handleMVPBuilder() {
        const data = {
            product: document.getElementById('m-product').value,
            type: document.getElementById('m-type').value,
            budget: document.getElementById('m-budget').value,
            timeline: document.getElementById('m-timeline').value,
            skills: document.getElementById('m-skills').value
        };

        if (!data.product) { showAlert('Mohon isi deskripsi produk/layanan Anda'); return; }

        showLoading('mvpBtn', 'mvpResult', 'Merancang MVP Anda...');

        setTimeout(() => {
            const result = AnalysisEngine.buildMVP(data);
            renderMVPResult(result);
            hideLoading('mvpBtn');
        }, 2200);
    }

    function renderMVPResult(result) {
        const container = document.getElementById('mvpResult');
        const fmt = FinancialCalculator.formatNumber;

        let html = `
            <button class="back-btn" onclick="document.getElementById('mvpResult').classList.remove('show')">← Kembali ke Form</button>

            <!-- Summary -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(6,182,212,0.1);">🚀</div>
                    <div>
                        <h3>Rancangan MVP Anda</h3>
                    </div>
                </div>
                <div class="result-body">
                    <p class="analysis-text">${result.summary}</p>
                </div>
            </div>

            <!-- Core Features -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(244,63,94,0.1);">✅</div>
                    <div>
                        <h3>Fitur MVP — Prioritas</h3>
                        <p>Apa saja yang perlu ada di versi basic</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="analysis-section">
                        <h4 style="color:var(--accent-rose);margin-bottom:12px;">🔴 MUST HAVE — Wajib ada di MVP</h4>
                        <div class="feature-priority">
                            ${result.coreFeatures.must.map(f => `
                                <div class="priority-item">
                                    <span class="priority-badge must">Must</span>
                                    <span class="priority-text">${f}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="analysis-section" style="margin-top:20px;">
                        <h4 style="color:var(--accent-amber);margin-bottom:12px;">🟡 SHOULD HAVE — Penting tapi bisa ditunda</h4>
                        <div class="feature-priority">
                            ${result.coreFeatures.should.map(f => `
                                <div class="priority-item">
                                    <span class="priority-badge should">Should</span>
                                    <span class="priority-text">${f}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="analysis-section" style="margin-top:20px;">
                        <h4 style="color:var(--accent-cyan);margin-bottom:12px;">🔵 NICE TO HAVE — Bonus jika sempat</h4>
                        <div class="feature-priority">
                            ${result.coreFeatures.nice.map(f => `
                                <div class="priority-item">
                                    <span class="priority-badge nice">Nice</span>
                                    <span class="priority-text">${f}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tech Stack -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(99,102,241,0.1);">🔧</div>
                    <div>
                        <h3>Tools Gratis untuk Membangun MVP</h3>
                        <p>Tech stack yang direkomendasikan</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="strategy-cards">
                        ${result.techStack.free.map(tool => `
                            <div class="strategy-card">
                                <h4>🛠️ ${tool.tool}</h4>
                                <p>${tool.desc}</p>
                            </div>
                        `).join('')}
                    </div>
                    <div class="info-alert tip" style="margin-top:16px;">
                        <span class="alert-icon">💡</span>
                        <span><strong>Alternatif No-Code:</strong> ${result.techStack.alternative}</span>
                    </div>
                </div>
            </div>

            <!-- Build Plan -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(168,85,247,0.1);">📅</div>
                    <div>
                        <h3>Rencana Pengembangan</h3>
                        <p>Step-by-step membangun MVP</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="timeline">
                        ${result.buildPlan.map(phase => `
                            <div class="timeline-item">
                                <div class="timeline-time">${phase.phase}</div>
                                <h4>${phase.title}</h4>
                                <ul style="list-style:none;margin-top:8px;display:flex;flex-direction:column;gap:4px;">
                                    ${phase.tasks.map(t => `<li style="font-size:0.825rem;color:var(--text-secondary);padding-left:16px;position:relative;"><span style="position:absolute;left:0;">✓</span> ${t}</li>`).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Budget Breakdown -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(16,185,129,0.1);">💰</div>
                    <div>
                        <h3>Breakdown Budget</h3>
                    </div>
                </div>
                <div class="result-body">
                    <table class="price-table">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Alokasi</th>
                                <th>Catatan</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${result.budgetBreakdown.map(item => `
                                <tr>
                                    <td style="font-weight:600;">${item.item}</td>
                                    <td style="font-family:var(--font-mono);">Rp ${fmt(item.amount)}</td>
                                    <td style="font-size:0.8rem;color:var(--text-tertiary);">${item.note}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Launch Strategy -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(245,158,11,0.1);">🚀</div>
                    <div>
                        <h3>Strategi Launch Cepat</h3>
                        <p>Cara launch untuk mengetes apakah customer mau bayar</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="analysis-section">
                        <div class="analysis-section-title"><span class="icon">📢</span> Pre-Launch</div>
                        <ul class="analysis-list cyan">${result.launchStrategy.prelaunch.map(l => `<li>${l}</li>`).join('')}</ul>
                    </div>
                    <div class="analysis-section">
                        <div class="analysis-section-title"><span class="icon">🎯</span> Launch Day</div>
                        <ul class="analysis-list green">${result.launchStrategy.launch.map(l => `<li>${l}</li>`).join('')}</ul>
                    </div>
                    <div class="analysis-section">
                        <div class="analysis-section-title"><span class="icon">📈</span> Post-Launch</div>
                        <ul class="analysis-list amber">${result.launchStrategy.postlaunch.map(l => `<li>${l}</li>`).join('')}</ul>
                    </div>
                </div>
            </div>

            <!-- Validation Metrics -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(99,102,241,0.1);">📊</div>
                    <div>
                        <h3>Metrik Validasi</h3>
                        <p>KPI untuk menentukan apakah MVP berhasil</p>
                    </div>
                </div>
                <div class="result-body">
                    <table class="price-table">
                        <thead>
                            <tr>
                                <th>Metrik</th>
                                <th>Target</th>
                                <th>Alasan</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${result.validationPlan.metrics.map(m => `
                                <tr>
                                    <td style="font-weight:600;">${m.metric}</td>
                                    <td style="color:var(--accent-emerald);font-weight:600;">${m.target}</td>
                                    <td style="font-size:0.8rem;color:var(--text-tertiary);">${m.why}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <div class="recommendation-box" style="margin-top:16px;">
                        <h4>📋 Keputusan Go/No-Go</h4>
                        <p>${result.validationPlan.decision}</p>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        container.classList.add('show');
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ========================================
    // Module 5: Revenue Strategy Handler
    // ========================================
    function handleRevenueStrategy() {
        const data = {
            business: document.getElementById('r-business').value,
            current: document.getElementById('r-current').value,
            users: document.getElementById('r-users').value,
            targetRevenue: document.getElementById('r-target-revenue').value,
            model: document.getElementById('r-model').value
        };

        if (!data.business) { showAlert('Mohon isi deskripsi bisnis Anda'); return; }

        showLoading('revenueBtn', 'revenueResult', 'Membuat strategi revenue...');

        setTimeout(() => {
            const result = AnalysisEngine.createRevenueStrategy(data);
            renderRevenueResult(result);
            hideLoading('revenueBtn');
        }, 2200);
    }

    function renderRevenueResult(result) {
        const container = document.getElementById('revenueResult');
        const fmt = FinancialCalculator.formatNumber;

        let html = `
            <button class="back-btn" onclick="document.getElementById('revenueResult').classList.remove('show')">← Kembali ke Form</button>

            <!-- Summary -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(245,158,11,0.1);">💰</div>
                    <div><h3>Strategi Revenue</h3></div>
                </div>
                <div class="result-body">
                    <p class="analysis-text">${result.summary}</p>
                </div>
            </div>

            <!-- Quick Wins -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(16,185,129,0.1);">⚡</div>
                    <div>
                        <h3>Quick Wins — Revenue dalam 1-4 Minggu</h3>
                        <p>Cara paling cepat menghasilkan revenue pertama</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.quickWins.map((qw, i) => `
                        <div class="step-card">
                            <div class="step-number" style="background:linear-gradient(135deg,#10b981,#059669);">${i + 1}</div>
                            <div class="step-content">
                                <h4>${qw.win} <span class="tag green">${qw.timeframe}</span></h4>
                                <p>${qw.description}</p>
                                <div style="margin-top:8px;font-family:var(--font-mono);font-size:0.85rem;color:var(--accent-emerald);font-weight:600;">💰 Est. ${qw.estimatedRevenue}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Revenue Strategies -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(99,102,241,0.1);">📊</div>
                    <div>
                        <h3>Model Monetisasi</h3>
                        <p>Opsi strategi monetisasi untuk bisnis Anda</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="strategy-cards">
                        ${result.strategies.map(s => `
                            <div class="strategy-card">
                                <h4>${s.icon} ${s.name}</h4>
                                <p>${s.description}</p>
                                <div style="margin-top:12px;">
                                    <div style="font-size:0.75rem;color:var(--accent-emerald);margin-bottom:4px;">✅ Pros</div>
                                    <ul style="list-style:none;margin-bottom:8px;">
                                        ${s.pros.map(p => `<li style="font-size:0.75rem;color:var(--text-tertiary);">• ${p}</li>`).join('')}
                                    </ul>
                                    <div style="font-size:0.75rem;color:var(--accent-rose);margin-bottom:4px;">⚠️ Cons</div>
                                    <ul style="list-style:none;">
                                        ${s.cons.map(c => `<li style="font-size:0.75rem;color:var(--text-tertiary);">• ${c}</li>`).join('')}
                                    </ul>
                                </div>
                                <div class="revenue-est">${s.estimatedRevenue}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Pricing Options -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(168,85,247,0.1);">🏷️</div>
                    <div>
                        <h3>Opsi Pricing</h3>
                        <p>Rekomendasi tier harga</p>
                    </div>
                </div>
                <div class="result-body">
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;">
                        ${result.pricingOptions.map(tier => `
                            <div style="padding:24px;border-radius:var(--radius-md);border:1px solid ${tier.recommended ? 'rgba(99,102,241,0.4)' : 'var(--border-color)'};background:${tier.recommended ? 'rgba(99,102,241,0.06)' : 'rgba(99,102,241,0.02)'};position:relative;">
                                ${tier.recommended ? '<div style="position:absolute;top:-10px;right:16px;padding:2px 10px;border-radius:var(--radius-full);background:var(--gradient-primary);color:white;font-size:0.7rem;font-weight:600;">RECOMMENDED</div>' : ''}
                                <div style="font-size:0.75rem;font-weight:600;color:var(--text-tertiary);text-transform:uppercase;margin-bottom:8px;">${tier.tier}</div>
                                <div style="font-size:1.5rem;font-weight:800;color:var(--text-primary);margin-bottom:12px;">${tier.price}</div>
                                <ul style="list-style:none;margin-bottom:12px;">
                                    ${tier.features.map(f => `<li style="font-size:0.8rem;color:var(--text-secondary);padding:4px 0;">✓ ${f}</li>`).join('')}
                                </ul>
                                <div style="font-size:0.75rem;color:var(--text-tertiary);">Target: ${tier.target}</div>
                                <div style="font-size:0.75rem;color:var(--accent-primary);margin-top:4px;">${tier.conversion}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Early Offers -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(245,158,11,0.1);">🎁</div>
                    <div>
                        <h3>Penawaran Awal</h3>
                        <p>Strategi menarik early customers</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.earlyOffers.map((offer, i) => `
                        <div class="step-card">
                            <div class="step-number">${i + 1}</div>
                            <div class="step-content">
                                <h4>${offer.offer} <span class="tag amber">${offer.duration}</span></h4>
                                <p>${offer.description}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Conversion Funnel -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(6,182,212,0.1);">🔄</div>
                    <div>
                        <h3>Conversion Funnel</h3>
                        <p>Cara mengubah users menjadi paying customers</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.conversionPlan.stages.map((stage, i) => `
                        <div style="margin-bottom:16px;padding:20px;background:rgba(6,182,212,0.03);border:1px solid rgba(6,182,212,0.1);border-radius:var(--radius-md);">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                                <h4 style="font-size:0.9rem;">${stage.stage}</h4>
                                <span class="tag cyan">Target: ${stage.targetConversion}</span>
                            </div>
                            <p style="font-size:0.825rem;color:var(--accent-cyan);margin-bottom:8px;font-weight:600;">${stage.tactic}</p>
                            <ul style="list-style:none;display:flex;flex-direction:column;gap:4px;">
                                ${stage.actions.map(a => `<li style="font-size:0.825rem;color:var(--text-secondary);">→ ${a}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                    <div class="info-alert tip">
                        <span class="alert-icon">📊</span>
                        <span>Estimasi: dari <strong>${result.conversionPlan.estimatedTotal}</strong> total users, diperkirakan <strong>${result.conversionPlan.estimatedPaying}</strong> akan menjadi paying customers (conversion rate ~5%)</span>
                    </div>
                </div>
            </div>

            <!-- Revenue Projection -->
            <div class="result-card result-animate">
                <div class="result-body">
                    <div id="revenueProjectionChart" class="chart-container"></div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        container.classList.add('show');

        setTimeout(() => {
            ChartRenderer.renderRevenueProjectionMini('revenueProjectionChart', result.projections, fmt);
        }, 100);

        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ========================================
    // Module 6: Competitive Analysis Handler
    // ========================================
    function handleCompetitiveAnalysis() {
        const data = {
            business: document.getElementById('c-business').value,
            competitors: document.getElementById('c-competitors').value,
            strengths: document.getElementById('c-strengths').value,
            price: document.getElementById('c-price').value,
            tech: document.getElementById('c-tech').value,
            cx: document.getElementById('c-cx').value
        };

        if (!data.business) { showAlert('Mohon isi deskripsi bisnis Anda'); return; }

        showLoading('competitiveBtn', 'competitiveResult', 'Menganalisis keunggulan kompetitif...');

        setTimeout(() => {
            const result = AnalysisEngine.analyzeCompetitiveAdvantage(data);
            renderCompetitiveResult(result);
            hideLoading('competitiveBtn');
        }, 2200);
    }

    function renderCompetitiveResult(result) {
        const container = document.getElementById('competitiveResult');

        let html = `
            <button class="back-btn" onclick="document.getElementById('competitiveResult').classList.remove('show')">← Kembali ke Form</button>

            <!-- Overall Strength -->
            <div class="result-card result-animate">
                <div class="score-section">
                    ${ChartRenderer.renderScoreCircle(result.overallStrength)}
                    <div class="score-label">Kekuatan Kompetitif</div>
                    <p style="font-size:0.85rem;color:var(--text-secondary);margin-top:8px;">${result.summary}</p>
                </div>
            </div>

            <!-- USP -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(168,85,247,0.1);">⭐</div>
                    <div>
                        <h3>Unique Selling Points (USP) ${tip(GLOSSARY.usp.term, GLOSSARY.usp.desc)}</h3>
                        <p>Apa yang membuat Anda berbeda</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.usp.map(usp => `
                        <div class="usp-card" style="margin-bottom:16px;">
                            <div class="usp-label">${usp.type}</div>
                            <div class="usp-text">${usp.statement}</div>
                            <div style="display:flex;gap:8px;justify-content:center;margin-top:12px;">
                                <span class="tag ${usp.strength === 'Tinggi' ? 'green' : usp.strength === 'Sedang-Tinggi' ? 'cyan' : 'amber'}">Kekuatan: ${usp.strength}</span>
                                <span class="tag purple">Sustainability: ${usp.sustainability}</span>
                            </div>
                            <p style="font-size:0.825rem;color:var(--text-secondary);margin-top:12px;text-align:left;">${usp.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Comparison Matrix -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(99,102,241,0.1);">📊</div>
                    <div>
                        <h3>Perbandingan Kompetitif</h3>
                        <p>Anda vs ${result.comparisonMatrix.competitorName}</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="comparison-grid">
                        <div class="comparison-row header">
                            <div>Faktor</div>
                            <div>Anda</div>
                            <div>${result.comparisonMatrix.competitorName}</div>
                        </div>
                        ${result.comparisonMatrix.factors.map(f => `
                            <div class="comparison-row">
                                <div class="factor">${f.factor}</div>
                                <div class="you">${f.you}</div>
                                <div class="competitor">${f.competitor}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Branding Angles -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(236,72,153,0.1);">🎨</div>
                    <div>
                        <h3>Angle Branding</h3>
                        <p>Opsi positioning untuk brand Anda</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="strategy-cards">
                        ${result.brandingAngles.map(angle => `
                            <div class="strategy-card">
                                <h4>🎯 ${angle.angle}</h4>
                                <p>${angle.description}</p>
                                <div style="margin-top:10px;font-size:0.75rem;color:var(--accent-primary);font-weight:500;">${angle.suitability}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Moat Analysis -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(16,185,129,0.1);">🏰</div>
                    <div>
                        <h3>Analisis Moat (Pertahanan Kompetitif) ${tip(GLOSSARY.moat.term, GLOSSARY.moat.desc)}</h3>
                        <p>Keunggulan yang sulit ditiru kompetitor</p>
                    </div>
                </div>
                <div class="result-body">
                    ${result.moatAnalysis.types.map((moat, i) => `
                        <div class="step-card">
                            <div class="step-number">${i + 1}</div>
                            <div class="step-content">
                                <h4>${moat.moat}</h4>
                                <p>${moat.description}</p>
                                <div style="margin-top:8px;padding:8px 12px;background:rgba(16,185,129,0.05);border-radius:var(--radius-sm);border-left:3px solid var(--accent-emerald);">
                                    <div style="font-size:0.75rem;color:var(--accent-emerald);font-weight:600;margin-bottom:4px;">Cara Membangun:</div>
                                    <div style="font-size:0.825rem;color:var(--text-secondary);">${moat.howToBuild}</div>
                                </div>
                                <div class="tags-container" style="margin-top:8px;">
                                    <span class="tag purple">Applicability: ${moat.applicability}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Positioning -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(245,158,11,0.1);">📝</div>
                    <div>
                        <h3>Positioning Statement</h3>
                    </div>
                </div>
                <div class="result-body">
                    <div class="usp-card">
                        <div class="usp-label">Positioning Statement</div>
                        <div class="usp-text" style="font-size:1rem;">"${result.positioningStrategy.statement}"</div>
                    </div>
                    <div class="analysis-section" style="margin-top:16px;">
                        <div class="analysis-section-title"><span class="icon">💬</span> Opsi Tagline</div>
                        <div class="tags-container">
                            ${result.positioningStrategy.taglineOptions.map(t => `
                                <span class="tag purple" style="font-size:0.85rem;padding:8px 14px;">"${t}"</span>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Action Plan -->
            <div class="result-card result-animate">
                <div class="result-header">
                    <div class="result-header-icon" style="background:rgba(6,182,212,0.1);">🗺️</div>
                    <div>
                        <h3>Action Plan Kompetitif</h3>
                        <p>Langkah-langkah membangun keunggulan</p>
                    </div>
                </div>
                <div class="result-body">
                    <div class="timeline">
                        ${result.actionPlan.map(item => `
                            <div class="timeline-item">
                                <div class="timeline-time">${item.priority}</div>
                                <h4>${item.action}</h4>
                                <p>${item.detail}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="recommendation-box">
                <h4>🎯 Strategi Utama</h4>
                <p>Jangan coba bersaing di semua front sekaligus. Pilih <strong>1-2 keunggulan utama</strong> yang paling resonan dengan target customer Anda, dan fokus 100% di situ. Ingat: startup menang bukan karena lebih besar, tapi karena <strong>lebih fokus dan lebih cepat</strong> dari incumbents.</p>
            </div>
        `;

        container.innerHTML = html;
        container.classList.add('show');
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ========================================
    // Utilities
    // ========================================
    function showLoading(btnId, resultId, message) {
        const btn = document.getElementById(btnId);
        const result = document.getElementById(resultId);

        if (btn) {
            btn.classList.add('loading');
            btn.disabled = true;
        }

        if (result) {
            result.innerHTML = `
                <div class="analyzing-container">
                    <div class="analyzing-dots">
                        <span></span><span></span><span></span>
                    </div>
                    <div class="analyzing-text">${message}</div>
                    <div class="analyzing-sub">Mohon tunggu, AI sedang bekerja...</div>
                </div>
            `;
            result.classList.add('show');
        }
    }

    function hideLoading(btnId) {
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.classList.remove('loading');
            btn.disabled = false;
        }
    }

    function showAlert(message) {
        // Create a custom alert
        const alert = document.createElement('div');
        alert.style.cssText = `
            position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
            background: rgba(244, 63, 94, 0.95); color: white;
            padding: 14px 24px; border-radius: 12px; font-size: 0.875rem;
            font-weight: 500; z-index: 9999; animation: fadeInDown 0.3s ease;
            backdrop-filter: blur(10px); box-shadow: 0 4px 20px rgba(244,63,94,0.3);
            font-family: 'Inter', sans-serif;
        `;
        alert.textContent = message;
        document.body.appendChild(alert);
        setTimeout(() => {
            alert.style.opacity = '0';
            alert.style.transform = 'translateX(-50%) translateY(-10px)';
            alert.style.transition = '0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }, 3000);
    }

    function formatScoreLabel(key) {
        const labels = {
            marketDemand: 'Demand Pasar',
            uniqueness: 'Keunikan',
            targetClarity: 'Kejelasan Target',
            competitiveGap: 'Gap Kompetitif',
            feasibility: 'Kelayakan'
        };
        return labels[key] || key;
    }

    function getScoreTooltip(key) {
        const tooltips = {
            marketDemand: 'Seberapa besar permintaan pasar untuk solusi yang Anda tawarkan. Skor tinggi = industri hot dan target jelas.',
            uniqueness: 'Seberapa unik ide Anda dibandingkan solusi yang sudah ada. Diferensiasi yang kuat = skor tinggi.',
            targetClarity: 'Seberapa jelas dan spesifik definisi target audiens Anda. Detail yang lengkap (usia, lokasi, perilaku) meningkatkan skor.',
            competitiveGap: 'Seberapa besar celah di pasar yang bisa Anda isi. Semakin sedikit kompetitor langsung, semakin tinggi skor.',
            feasibility: 'Seberapa realistis ide ini bisa diwujudkan. Dipengaruhi oleh kejelasan konsep dan kemudahan industri.'
        };
        return tooltips[key] || '';
    }

    function animateCounters() {
        document.querySelectorAll('.stat-number[data-count]').forEach(el => {
            const target = parseInt(el.dataset.count);
            let current = 0;
            const increment = target / 40;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = Math.round(current);
            }, 40);
        });
    }

    function setupScrollEffects() {
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (navbar) {
                navbar.classList.toggle('scrolled', window.scrollY > 50);
            }
        });

        // Handle hash navigation
        const hash = window.location.hash.replace('#', '');
        if (hash && sections.includes(hash)) {
            navigateTo(hash);
        }

        // Handle back/forward
        window.addEventListener('popstate', () => {
            const hash = window.location.hash.replace('#', '') || 'home';
            if (sections.includes(hash)) {
                navigateTo(hash);
            }
        });
    }

})();
