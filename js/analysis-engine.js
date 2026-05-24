/**
 * StartupMentor AI — Analysis Engine
 * Generates comprehensive startup analysis based on user inputs
 */

const AnalysisEngine = {
    
    // ========================================
    // Module 1: Startup Idea Validator
    // ========================================
    validateIdea(data) {
        const { idea, industry, target, competitors, uniqueness } = data;
        const competitorList = competitors.split(',').map(c => c.trim()).filter(c => c);
        
        // Calculate viability score
        const scores = {
            marketDemand: this._scoreMarketDemand(industry, target),
            uniqueness: this._scoreUniqueness(uniqueness, competitorList),
            targetClarity: this._scoreTargetClarity(target),
            competitiveGap: this._scoreCompetitiveGap(competitorList, uniqueness),
            feasibility: this._scoreFeasibility(idea, industry)
        };
        
        const overallScore = Math.round(
            (scores.marketDemand * 0.25 + scores.uniqueness * 0.25 + 
             scores.targetClarity * 0.2 + scores.competitiveGap * 0.15 + 
             scores.feasibility * 0.15)
        );

        // Generate SWOT
        const swot = this._generateSWOT(data, scores);
        
        // Generate risks
        const risks = this._generateRisks(data, scores);
        
        // Generate opportunities
        const opportunities = this._generateOpportunities(data, scores);
        
        // Generate improvement suggestions
        const improvements = this._generateImprovements(data, scores);

        // Market analysis
        const marketAnalysis = this._generateMarketAnalysis(data);

        return {
            overallScore,
            scores,
            swot,
            risks,
            opportunities,
            improvements,
            marketAnalysis,
            verdict: this._getVerdict(overallScore)
        };
    },

    _scoreMarketDemand(industry, target) {
        let score = 55;
        const hotIndustries = ['fintech', 'healthtech', 'edtech', 'saas', 'ecommerce'];
        const warmIndustries = ['marketplace', 'foodbev', 'logistics'];
        if (hotIndustries.includes(industry)) score += 20;
        else if (warmIndustries.includes(industry)) score += 12;
        if (target && target.length > 20) score += 10;
        if (target && (target.includes('usia') || target.includes('umur') || target.includes('tahun'))) score += 5;
        return Math.min(score + Math.floor(Math.random() * 8), 95);
    },

    _scoreUniqueness(uniqueness, competitors) {
        let score = 40;
        if (uniqueness && uniqueness.length > 30) score += 20;
        if (uniqueness && (uniqueness.toLowerCase().includes('ai') || uniqueness.toLowerCase().includes('teknologi'))) score += 12;
        if (uniqueness && (uniqueness.toLowerCase().includes('pertama') || uniqueness.toLowerCase().includes('satu-satunya'))) score += 8;
        if (competitors.length === 0) score += 10;
        else if (competitors.length <= 2) score += 5;
        return Math.min(score + Math.floor(Math.random() * 10), 95);
    },

    _scoreTargetClarity(target) {
        let score = 45;
        if (target && target.length > 15) score += 15;
        if (target && target.includes(',')) score += 5;
        const specifics = ['usia', 'umur', 'kota', 'penghasilan', 'profesional', 'mahasiswa', 'ibu', 'pria', 'wanita'];
        specifics.forEach(s => { if (target && target.toLowerCase().includes(s)) score += 5; });
        return Math.min(score + Math.floor(Math.random() * 10), 95);
    },

    _scoreCompetitiveGap(competitors, uniqueness) {
        let score = 50;
        if (competitors.length === 0) score += 15;
        else if (competitors.length <= 3) score += 8;
        else score -= 5;
        if (uniqueness && uniqueness.length > 20) score += 15;
        return Math.min(score + Math.floor(Math.random() * 10), 95);
    },

    _scoreFeasibility(idea, industry) {
        let score = 55;
        if (idea && idea.length > 50) score += 10;
        const easyIndustries = ['saas', 'marketplace', 'edtech', 'content'];
        if (easyIndustries.includes(industry)) score += 10;
        return Math.min(score + Math.floor(Math.random() * 12), 95);
    },

    _generateSWOT(data, scores) {
        const { idea, industry, target, competitors, uniqueness } = data;
        const competitorList = competitors.split(',').map(c => c.trim()).filter(c => c);
        
        const industryNames = {
            fintech: 'Fintech', edtech: 'Edtech', healthtech: 'Healthtech',
            ecommerce: 'E-Commerce', saas: 'SaaS', marketplace: 'Marketplace',
            foodbev: 'F&B', logistics: 'Logistik', proptech: 'Proptech',
            agritech: 'Agritech', entertainment: 'Entertainment', travel: 'Travel', other: 'General'
        };
        const indName = industryNames[industry] || 'Bisnis';

        return {
            strengths: [
                uniqueness ? `Diferensiasi unik: ${uniqueness}` : 'Ada potensi diferensiasi yang bisa dikembangkan',
                target ? `Target audiens yang terdefinisi: ${target}` : 'Peluang untuk mendefinisikan niche market',
                `Masuk di industri ${indName} yang ${scores.marketDemand > 65 ? 'memiliki demand tinggi' : 'sedang bertumbuh'}`,
                idea.length > 80 ? 'Konsep bisnis yang cukup detail dan terstruktur' : 'Ide bisnis yang punya fondasi awal'
            ],
            weaknesses: [
                competitorList.length > 2 ? `Pasar cukup ramai dengan ${competitorList.length} kompetitor teridentifikasi` : 'Perlu validasi lebih lanjut apakah ada demand nyata',
                scores.uniqueness < 60 ? 'Diferensiasi dari kompetitor belum cukup kuat' : 'Perlu strategi untuk mempertahankan keunggulan',
                scores.targetClarity < 60 ? 'Definisi target audiens masih perlu diperjelas' : 'Target bisa terlalu luas, pertimbangkan niche down',
                'Belum ada bukti validasi dari customer nyata (product-market fit)'
            ],
            opportunities: [
                `Potensi pertumbuhan pasar ${indName} di Indonesia masih tinggi`,
                'Adopsi digital yang terus meningkat di Indonesia',
                competitorList.length > 0 ? `Belajar dari kelemahan kompetitor (${competitorList[0]}) untuk membangun produk lebih baik` : 'First mover advantage jika belum ada kompetitor langsung',
                'Peluang partnership dengan pemain industri terkait'
            ],
            threats: [
                competitorList.length > 0 ? `Kompetitor existing (${competitorList.join(', ')}) sudah punya brand awareness` : 'Kompetitor baru bisa muncul kapan saja',
                'Perubahan regulasi pemerintah yang bisa mempengaruhi model bisnis',
                'Tantangan akuisisi customer di pasar yang price-sensitive',
                'Risiko teknologi atau tren pasar berubah sebelum product-market fit tercapai'
            ]
        };
    },

    _generateRisks(data, scores) {
        const risks = [];
        if (scores.marketDemand < 60) risks.push({ level: 'tinggi', text: 'Demand pasar belum tervalidasi — risiko membangun produk yang tidak dibutuhkan' });
        if (scores.uniqueness < 60) risks.push({ level: 'tinggi', text: 'Diferensiasi lemah — mudah ditiru kompetitor atau kalah di harga' });
        if (scores.targetClarity < 60) risks.push({ level: 'sedang', text: 'Target audiens terlalu luas — bisa menyebabkan marketing tidak efektif' });
        if (scores.competitiveGap < 55) risks.push({ level: 'tinggi', text: 'Gap kompetitif terlalu kecil — sulit meyakinkan customer untuk pindah' });
        risks.push({ level: 'sedang', text: 'Cash flow negatif di 6-12 bulan pertama — pastikan runway cukup' });
        risks.push({ level: 'rendah', text: 'Perubahan preferensi customer yang belum diantisipasi' });
        return risks;
    },

    _generateOpportunities(data, scores) {
        return [
            'Validasi cepat dengan MVP sebelum investasi besar — lakukan dalam 2-4 minggu',
            'Bangun komunitas early adopters untuk feedback loop dan word-of-mouth marketing',
            'Manfaatkan social media organik (TikTok, Instagram Reels) untuk akuisisi customer murah',
            'Pertimbangkan pivot ke model B2B jika B2C terlalu mahal dalam akuisisi',
            'Gunakan pre-order atau waitlist untuk mengukur demand sebelum development penuh',
            'Bangun strategic partnership dengan pemain lama untuk mendapatkan trust dan distribution'
        ];
    },

    _generateImprovements(data, scores) {
        const improvements = [];
        improvements.push({
            area: 'Validasi Demand',
            action: 'Buat landing page + iklan kecil (Rp 200-500rb) untuk mengukur interest rate. Target: minimal 5% conversion rate dari visitor ke sign-up.',
            priority: 'Tinggi'
        });
        improvements.push({
            area: 'Diferensiasi',
            action: 'Interview 10-20 calon customer. Tanyakan: "Apa yang paling membuat Anda frustrasi dengan solusi saat ini?" — gunakan jawaban mereka sebagai positioning.',
            priority: 'Tinggi'
        });
        improvements.push({
            area: 'Target Market',
            action: 'Narrow down target ke satu persona spesifik. Buat profil customer ideal dengan detail: demografi, behavior, pain point, dan budget.',
            priority: 'Sedang'
        });
        improvements.push({
            area: 'Competitive Intelligence',
            action: 'Download dan review semua app kompetitor. Baca 50 review negatif mereka di Play Store/App Store untuk temukan gap.',
            priority: 'Sedang'
        });
        improvements.push({
            area: 'Revenue Model',
            action: 'Test willingness to pay sebelum build. Buat mock pricing page dan ukur berapa orang yang klik "Beli/Langganan".',
            priority: 'Tinggi'
        });
        return improvements;
    },

    _generateMarketAnalysis(data) {
        const { industry, target } = data;
        const marketData = {
            fintech: { size: '15-20 miliar USD', growth: '18-25%', penetration: '45-55%' },
            edtech: { size: '4-6 miliar USD', growth: '20-30%', penetration: '30-40%' },
            healthtech: { size: '3-5 miliar USD', growth: '22-28%', penetration: '20-35%' },
            ecommerce: { size: '50-80 miliar USD', growth: '15-20%', penetration: '55-65%' },
            saas: { size: '2-4 miliar USD', growth: '25-35%', penetration: '25-35%' },
            marketplace: { size: '30-50 miliar USD', growth: '12-18%', penetration: '50-60%' },
            foodbev: { size: '8-12 miliar USD', growth: '10-15%', penetration: '40-50%' },
            logistics: { size: '10-15 miliar USD', growth: '15-22%', penetration: '35-45%' },
            proptech: { size: '2-3 miliar USD', growth: '18-25%', penetration: '15-25%' },
            agritech: { size: '1-2 miliar USD', growth: '20-30%', penetration: '10-20%' },
            entertainment: { size: '5-8 miliar USD', growth: '12-18%', penetration: '50-60%' },
            travel: { size: '10-15 miliar USD', growth: '15-22%', penetration: '40-55%' },
            other: { size: '5-10 miliar USD', growth: '10-15%', penetration: '25-35%' }
        };
        const md = marketData[industry] || marketData.other;
        return {
            marketSize: md.size,
            growthRate: md.growth,
            digitalPenetration: md.penetration,
            summary: `Pasar ${industry || 'ini'} di Indonesia diperkirakan bernilai ${md.size} (2025) dengan pertumbuhan tahunan ${md.growth}. Tingkat penetrasi digital di segmen ini mencapai ${md.penetration}, menunjukkan ${parseInt(md.penetration) < 35 ? 'masih banyak ruang untuk pertumbuhan' : 'pasar yang mulai matang namun tetap menjanjikan'}.`
        };
    },

    _getVerdict(score) {
        if (score >= 80) return { label: 'Sangat Menjanjikan', color: 'green', desc: 'Ide startup Anda memiliki potensi kuat. Fokus pada validasi cepat dan eksekusi.' };
        if (score >= 65) return { label: 'Menjanjikan', color: 'green', desc: 'Ada potensi baik, tapi perlu perbaikan di beberapa area. Fokus pada diferensiasi.' };
        if (score >= 50) return { label: 'Perlu Perbaikan', color: 'amber', desc: 'Ide punya dasar, tapi butuh refinement signifikan sebelum launch.' };
        if (score >= 35) return { label: 'Berisiko Tinggi', color: 'red', desc: 'Banyak area kritis yang perlu diperbaiki. Pertimbangkan pivot.' };
        return { label: 'Sangat Berisiko', color: 'red', desc: 'Ide perlu dirombak secara fundamental. Lakukan riset pasar ulang.' };
    },

    // ========================================
    // Module 3: Customer Pain Point Research
    // ========================================
    analyzePainPoints(data) {
        const { segment, domain, existing, hypothesis } = data;

        const painPoints = this._identifyPainPoints(data);
        const rootCauses = this._identifyRootCauses(data);
        const currentSolutions = this._analyzeCurrentSolutions(data);
        const willingness = this._assessWillingnessToPay(data);
        const researchPlan = this._createResearchPlan(data);

        return {
            painPoints,
            rootCauses,
            currentSolutions,
            willingness,
            researchPlan,
            summary: this._generatePainPointSummary(data, painPoints)
        };
    },

    _identifyPainPoints(data) {
        const { segment, domain, hypothesis } = data;
        const points = [];
        
        points.push({
            pain: hypothesis || `Kesulitan utama di area ${domain || 'yang ditargetkan'}`,
            severity: 'Tinggi',
            frequency: 'Sering (mingguan)',
            impact: 'Langsung mempengaruhi produktivitas dan kepuasan',
            description: `Berdasarkan hipotesis Anda, masalah ini kemungkinan dialami secara rutin oleh ${segment || 'target customer'}. Ini adalah pain point primer yang bisa menjadi fondasi value proposition produk Anda.`
        });
        
        points.push({
            pain: 'Kepercayaan dan keamanan terhadap layanan/produk existing',
            severity: 'Tinggi',
            frequency: 'Setiap interaksi',
            impact: 'Menghambat keputusan pembelian',
            description: 'Customer sering merasa tidak yakin dengan kualitas, keamanan, atau reliabilitas solusi yang ada. Trust gap ini menciptakan peluang besar bagi siapa yang bisa menyelesaikannya.'
        });
        
        points.push({
            pain: 'Pengalaman pengguna yang buruk atau proses yang terlalu rumit',
            severity: 'Sedang',
            frequency: 'Setiap penggunaan',
            impact: 'Menurunkan retensi dan kepuasan',
            description: 'Banyak solusi existing dirancang tanpa mempertimbangkan UX yang baik. Customer terpaksa menggunakan karena tidak ada alternatif yang lebih baik.'
        });
        
        points.push({
            pain: 'Harga yang tidak transparan atau tidak sesuai nilai',
            severity: 'Sedang',
            frequency: 'Setiap transaksi',
            impact: 'Menciptakan ketidakpuasan pasca-pembelian',
            description: 'Customer merasa overpaying atau tidak mendapatkan value yang sepadan. Hidden fees dan pricing yang tidak jelas sering jadi keluhan utama.'
        });

        return points;
    },

    _identifyRootCauses(data) {
        return [
            {
                cause: 'Gap antara kebutuhan customer dan solusi yang tersedia',
                explanation: 'Solusi existing sering dibuat berdasarkan asumsi, bukan riset mendalam tentang kebutuhan nyata customer.',
                solvable: true
            },
            {
                cause: 'Kurangnya standarisasi kualitas di industri',
                explanation: 'Tidak ada benchmark yang jelas membuat customer sulit membedakan mana yang bagus dan tidak.',
                solvable: true
            },
            {
                cause: 'Fragmentasi pasar — banyak pemain kecil tanpa leader yang dominan',
                explanation: 'Pasar terfragmentasi menciptakan pengalaman inconsistent bagi customer.',
                solvable: true
            },
            {
                cause: 'Kurangnya adopsi teknologi di sektor ini',
                explanation: 'Banyak proses masih manual, menciptakan inefisiensi yang customer rasakan langsung.',
                solvable: true
            }
        ];
    },

    _analyzeCurrentSolutions(data) {
        const { existing } = data;
        const solutions = existing ? existing.split(',').map(s => s.trim()) : ['Solusi tradisional/manual'];
        
        return solutions.map(sol => ({
            solution: sol,
            pros: ['Sudah familiar bagi customer', 'Tidak perlu adaptasi atau learning curve baru'],
            cons: ['Tidak efisien atau memakan waktu', 'Kualitas tidak konsisten', 'Tidak scalable'],
            gap: 'Peluang untuk memberikan pengalaman yang lebih baik, lebih cepat, dan lebih reliable'
        }));
    },

    _assessWillingnessToPay(data) {
        return {
            level: 'Sedang-Tinggi',
            factors: [
                'Customer bersedia membayar jika solusi menghemat waktu mereka secara signifikan',
                'Premium pricing diterima jika ada jaminan kualitas atau garansi',
                'Model subscription lebih diterima jika ada value berkelanjutan',
                'Free trial atau money-back guarantee menurunkan barrier to entry'
            ],
            priceSensitivity: 'Customer di segmen ini umumnya price-conscious tapi bersedia membayar lebih untuk kualitas dan kenyamanan yang terbukti.',
            recommendation: 'Mulai dengan harga 20-30% di bawah kompetitor premium untuk membangun user base, lalu naikkan secara bertahap setelah terbukti memberikan value.'
        };
    },

    _createResearchPlan(data) {
        return [
            {
                step: 1,
                title: 'Customer Interview (Minggu 1-2)',
                description: 'Interview 15-20 orang dari target segment. Gunakan pertanyaan open-ended: "Ceritakan pengalaman terakhir Anda ketika..."',
                tools: 'Google Meet/Zoom, Google Forms untuk screening'
            },
            {
                step: 2,
                title: 'Survey Kuantitatif (Minggu 2-3)',
                description: 'Buat survey untuk 100+ responden. Validasi temuan dari interview secara statistik.',
                tools: 'Google Forms, Typeform (gratis), distribusi via grup WhatsApp/Telegram'
            },
            {
                step: 3,
                title: 'Competitive Analysis (Minggu 3)',
                description: 'Review 50+ ulasan negatif kompetitor di Play Store, review forum, dan media sosial.',
                tools: 'Play Store, App Store, Twitter/X, review di Google Maps'
            },
            {
                step: 4,
                title: 'Smoke Test (Minggu 3-4)',
                description: 'Buat landing page sederhana dan jalankan iklan kecil (Rp 300-500rb) untuk ukur interest.',
                tools: 'Carrd.co/Notion Site, Meta Ads, Google Analytics'
            }
        ];
    },

    _generatePainPointSummary(data, painPoints) {
        const { segment, domain } = data;
        return `Berdasarkan analisis, target customer (${segment || 'segmen yang ditargetkan'}) mengalami ${painPoints.length} pain point utama di area ${domain || 'yang ditargetkan'}. Pain point dengan severity tertinggi terkait dengan ${painPoints[0].pain.toLowerCase()}. Ini menciptakan peluang signifikan untuk membangun solusi yang secara langsung mengatasi frustrasi terbesar mereka.`;
    },

    // ========================================
    // Module 4: MVP Builder
    // ========================================
    buildMVP(data) {
        const { product, type, budget, timeline, skills } = data;
        
        const coreFeatures = this._defineCoreFeatures(data);
        const techStack = this._recommendTechStack(data);
        const buildPlan = this._createBuildPlan(data);
        const launchStrategy = this._createLaunchStrategy(data);
        const validationPlan = this._createValidationPlan(data);

        return {
            coreFeatures,
            techStack,
            buildPlan,
            launchStrategy,
            validationPlan,
            budgetBreakdown: this._createBudgetBreakdown(data),
            summary: `MVP Anda dirancang sebagai ${type || 'produk digital'} dengan fokus pada fitur-fitur esensial yang bisa dibangun dalam ${this._getTimelineText(timeline)}. Target utama: membuktikan apakah customer bersedia membayar untuk solusi Anda.`
        };
    },

    _defineCoreFeatures(data) {
        const { type, product } = data;
        
        const features = {
            must: [
                'Landing page yang menjelaskan value proposition dengan jelas',
                'Proses registrasi/sign-up yang sederhana (email atau WhatsApp)',
                'Core feature utama — 1 fitur yang menyelesaikan masalah terbesar customer',
                'Mekanisme pembayaran atau booking sederhana'
            ],
            should: [
                'Dashboard sederhana untuk user melihat aktivitas mereka',
                'Notifikasi via WhatsApp/Email untuk engagement',
                'Feedback/rating system setelah penggunaan',
                'FAQ atau panduan penggunaan singkat'
            ],
            nice: [
                'Referral system untuk growth organik',
                'Integrasi dengan platform lain (social media, calendar)',
                'Fitur rekomendasi atau personalisasi',
                'Multi-language support'
            ]
        };
        
        return features;
    },

    _recommendTechStack(data) {
        const { type, budget, skills } = data;
        const budgetNum = parseInt(budget) || 0;
        
        const stacks = {
            'mobile-app': {
                free: [
                    { tool: 'Flutter/FlutterFlow', desc: 'Build app Android + iOS sekaligus, ada visual builder' },
                    { tool: 'Firebase', desc: 'Backend gratis untuk auth, database, hosting (gratis tier cukup untuk MVP)' },
                    { tool: 'Figma', desc: 'Desain UI/UX gratis' }
                ],
                alternative: 'Glide Apps atau Adalo untuk no-code mobile app'
            },
            'web-app': {
                free: [
                    { tool: 'Next.js + Vercel', desc: 'Framework React populer dengan hosting gratis' },
                    { tool: 'Supabase', desc: 'Backend open-source (alternatif Firebase) dengan database PostgreSQL gratis' },
                    { tool: 'Tailwind CSS', desc: 'Styling framework untuk desain cepat dan konsisten' }
                ],
                alternative: 'Bubble.io atau Softr untuk no-code web app'
            },
            'saas': {
                free: [
                    { tool: 'Next.js + Vercel', desc: 'Framework modern dengan deployment otomatis' },
                    { tool: 'Supabase/Firebase', desc: 'Backend managed gratis untuk MVP' },
                    { tool: 'Stripe/Midtrans', desc: 'Payment gateway (bayar per transaksi, tanpa biaya tetap)' }
                ],
                alternative: 'Softr + Airtable untuk SaaS sederhana tanpa coding'
            },
            'marketplace': {
                free: [
                    { tool: 'Sharetribe (gratis/open-source)', desc: 'Platform marketplace siap pakai' },
                    { tool: 'WhatsApp Business API', desc: 'Komunikasi buyer-seller tanpa build chat' },
                    { tool: 'Google Sheets + Zapier', desc: 'Automasi order management di awal' }
                ],
                alternative: 'Mulai manual — gunakan Google Form + WhatsApp Group dulu'
            }
        };
        
        return stacks[type] || stacks['web-app'];
    },

    _createBuildPlan(data) {
        const { timeline } = data;
        
        return [
            {
                phase: 'Minggu 1',
                title: 'Setup & Desain',
                tasks: [
                    'Riset kompetitor dan benchmark UI terbaik',
                    'Buat wireframe core features di Figma (gratis)',
                    'Setup repository, domain, dan hosting',
                    'Desain brand sederhana: logo, warna, font'
                ]
            },
            {
                phase: 'Minggu 2-3',
                title: 'Development Core',
                tasks: [
                    'Build landing page yang converting',
                    'Implementasi core feature utama',
                    'Setup authentication (login/signup)',
                    'Integrasi database dasar'
                ]
            },
            {
                phase: 'Minggu 3-4',
                title: 'Polish & Prepare Launch',
                tasks: [
                    'Testing menyeluruh — bug fixing',
                    'Setup analytics (Google Analytics, Hotjar)',
                    'Persiapkan konten marketing (copy, visual)',
                    'Rekrut 10-20 beta testers dari network'
                ]
            },
            {
                phase: 'Minggu 4+',
                title: 'Soft Launch & Iterate',
                tasks: [
                    'Launch ke beta testers, kumpulkan feedback',
                    'Fix critical bugs dan improve UX',
                    'Mulai marketing organic (social media)',
                    'Track key metrics: sign-ups, activation, retention'
                ]
            }
        ];
    },

    _createLaunchStrategy(data) {
        return {
            prelaunch: [
                'Buat waitlist/coming soon page 2 minggu sebelum launch',
                'Post teaser di social media personal dan target community',
                'Siapkan 50 orang untuk beta access (friends, family, target users)',
                'Buat konten "building in public" di Twitter/LinkedIn'
            ],
            launch: [
                'Soft launch ke beta users, minta feedback aktif',
                'Post launch announcement di 5-10 komunitas relevan',
                'Kirim personal message ke potential early adopters',
                'Launch di Product Hunt Indonesia / forum startup lokal'
            ],
            postlaunch: [
                'Follow up setiap beta user secara personal (WhatsApp)',
                'Iterasi fitur berdasarkan feedback dalam 1-2 minggu',
                'Mulai content marketing — blog post, tutorial, tips',
                'Set up referral program sederhana'
            ]
        };
    },

    _createValidationPlan(data) {
        return {
            metrics: [
                { metric: 'Sign-up Rate', target: '> 5% dari landing page visitor', why: 'Mengukur interest awal' },
                { metric: 'Activation Rate', target: '> 30% sign-up yang coba core feature', why: 'Mengukur apakah produk berguna' },
                { metric: 'Retention (Week 1)', target: '> 20% kembali dalam 7 hari', why: 'Mengukur stickiness' },
                { metric: 'Willingness to Pay', target: '> 3% yang bersedia bayar', why: 'Validasi model bisnis' },
                { metric: 'NPS Score', target: '> 40', why: 'Mengukur kepuasan dan rekomendasi' }
            ],
            decision: 'Jika 3 dari 5 metrik di atas tercapai dalam 30 hari pertama, proceed ke full development. Jika tidak, pivot atau iterasi signifikan.'
        };
    },

    _createBudgetBreakdown(data) {
        const { budget } = data;
        const total = parseInt(budget) || 5000000;
        
        return [
            { item: 'Domain + Hosting', amount: Math.round(total * 0.08), note: 'Domain .com + Vercel/Netlify free tier' },
            { item: 'Desain (logo, brand)', amount: Math.round(total * 0.12), note: 'Canva Pro atau freelancer lokal' },
            { item: 'Development Tools', amount: Math.round(total * 0.10), note: 'Mostly free tools, budget untuk plugin premium' },
            { item: 'Marketing Budget', amount: Math.round(total * 0.40), note: 'Social media ads untuk validasi dan akuisisi' },
            { item: 'Contingency', amount: Math.round(total * 0.15), note: 'Dana cadangan untuk kebutuhan tak terduga' },
            { item: 'Operational', amount: Math.round(total * 0.15), note: 'Email marketing, analytics tools premium' }
        ];
    },

    _getTimelineText(timeline) {
        const map = {
            '2weeks': '2 minggu', '1month': '1 bulan', '2months': '2 bulan',
            '3months': '3 bulan', '6months': '6 bulan'
        };
        return map[timeline] || '1-2 bulan';
    },

    // ========================================
    // Module 5: Revenue Strategy
    // ========================================
    createRevenueStrategy(data) {
        const { business, current, users, targetRevenue, model } = data;
        const usersNum = parseInt(users) || 0;
        const targetRev = parseInt(targetRevenue) || 10000000;
        
        const strategies = this._generateRevenueStrategies(data);
        const pricingOptions = this._generatePricingOptions(data);
        const earlyOffers = this._generateEarlyOffers(data);
        const conversionPlan = this._generateConversionPlan(data);
        const projections = this._createRevenueProjections(data);

        return {
            strategies,
            pricingOptions,
            earlyOffers,
            conversionPlan,
            projections,
            quickWins: this._generateQuickWins(data),
            summary: `Dengan ${usersNum || 'target'} users dan target revenue Rp ${this._formatNumber(targetRev)}/bulan, Anda membutuhkan strategi monetisasi yang tepat. Berikut adalah roadmap untuk mencapai revenue pertama Anda.`
        };
    },

    _generateRevenueStrategies(data) {
        return [
            {
                name: 'Freemium → Premium',
                icon: '💎',
                description: 'Berikan fitur dasar gratis, charge untuk fitur advanced. Cocok untuk membangun user base cepat.',
                pros: ['User base cepat tumbuh', 'Rendah barrier to entry', 'Data pengguna gratis'],
                cons: ['Conversion rate rendah (2-5%)', 'Perlu fitur premium yang compelling'],
                estimatedRevenue: 'Rp 2-5M/bulan (dengan 1000 free users, 3% conversion)'
            },
            {
                name: 'Subscription (Berlangganan)',
                icon: '🔄',
                description: 'Biaya bulanan/tahunan untuk akses penuh. Predictable revenue dan customer lifetime value tinggi.',
                pros: ['Revenue predictable', 'CLV tinggi', 'Mudah dihitung unit economics'],
                cons: ['Perlu deliver value konsisten', 'Churn management penting'],
                estimatedRevenue: 'Rp 5-15M/bulan (dengan 100-300 subscribers)'
            },
            {
                name: 'Transaction Fee (Komisi)',
                icon: '💸',
                description: 'Ambil persentase dari setiap transaksi. Cocok untuk marketplace atau platform.',
                pros: ['Skala dengan volume', 'Aligned dengan success customer'],
                cons: ['Butuh volume tinggi', 'Risiko disintermediation'],
                estimatedRevenue: 'Rp 3-10M/bulan (dengan 500 transaksi, 5-15% fee)'
            },
            {
                name: 'Service/Consulting Fee',
                icon: '🤝',
                description: 'Jual expertise atau layanan premium langsung. Revenue cepat tanpa build produk besar.',
                pros: ['Revenue instan', 'Margin tinggi', 'Validasi langsung'],
                cons: ['Tidak scalable tanpa tim', 'Time-intensive'],
                estimatedRevenue: 'Rp 5-20M/bulan (dengan 3-5 client premium)'
            }
        ];
    },

    _generatePricingOptions(data) {
        const { targetRevenue } = data;
        const target = parseInt(targetRevenue) || 10000000;
        const basic = Math.round(target / 100);
        const pro = Math.round(basic * 3);
        const premium = Math.round(basic * 8);
        
        return [
            {
                tier: 'Starter / Basic',
                price: `Rp ${this._formatNumber(basic)}/bulan`,
                features: ['Akses fitur dasar', 'Support via email', 'Limit penggunaan standar'],
                target: 'Individual / pengguna baru',
                conversion: '60-70% dari total user berbayar'
            },
            {
                tier: 'Professional / Pro',
                price: `Rp ${this._formatNumber(pro)}/bulan`,
                features: ['Semua fitur Starter', 'Fitur advanced/analytics', 'Priority support', 'Limit lebih tinggi'],
                target: 'Power users / small business',
                conversion: '25-30% dari total user berbayar',
                recommended: true
            },
            {
                tier: 'Enterprise / Premium',
                price: `Rp ${this._formatNumber(premium)}/bulan`,
                features: ['Semua fitur Pro', 'Custom integration', 'Dedicated support', 'Unlimited usage'],
                target: 'Perusahaan / tim besar',
                conversion: '5-10% dari total user berbayar'
            }
        ];
    },

    _generateEarlyOffers(data) {
        return [
            {
                offer: 'Early Bird Discount 50%',
                description: 'Diskon 50% untuk 100 customer pertama dengan lock-in price selamanya. Menciptakan urgency dan reward early adopters.',
                duration: 'Terbatas 100 slot'
            },
            {
                offer: 'Lifetime Deal',
                description: 'Bayar 1x setara 12 bulan, dapat akses selamanya. Cocok untuk membangun cash flow awal yang cepat.',
                duration: 'Flash sale 1 minggu'
            },
            {
                offer: 'Pay-What-You-Can (Beta)',
                description: 'Biarkan beta users bayar sesuai kemampuan. Dapatkan data pricing + testimonial sekaligus.',
                duration: 'Selama fase beta (2-4 minggu)'
            },
            {
                offer: 'Bundle Package',
                description: 'Paketkan produk dengan bonus (e-book, template, 1-on-1 consultation) untuk meningkatkan perceived value.',
                duration: 'Launch special 2 minggu'
            }
        ];
    },

    _generateConversionPlan(data) {
        const { users, current } = data;
        const usersNum = parseInt(users) || 100;
        
        return {
            stages: [
                {
                    stage: 'Awareness → Interest',
                    tactic: 'Content marketing + social proof',
                    actions: [
                        `Buat 3-5 konten edukatif yang solve pain point target customer`,
                        'Tampilkan testimonial, case study, atau data penggunaan',
                        'Posting konsisten di social media target audience berkumpul'
                    ],
                    targetConversion: '20-30%'
                },
                {
                    stage: 'Interest → Trial/Sign-up',
                    tactic: 'Lead magnet + onboarding smooth',
                    actions: [
                        'Tawarkan free trial tanpa kartu kredit',
                        'Buat onboarding yang bisa selesai dalam 2 menit',
                        'Kirim welcome email dengan quick-win tutorial'
                    ],
                    targetConversion: '15-25%'
                },
                {
                    stage: 'Trial → Paying Customer',
                    tactic: 'Value demonstration + urgency',
                    actions: [
                        'Trigger upgrade prompt setelah user capai "aha moment"',
                        'Limited-time offer menjelang trial habis',
                        'Personal outreach via WhatsApp/email untuk high-value prospects'
                    ],
                    targetConversion: '5-15%'
                },
                {
                    stage: 'Customer → Advocate',
                    tactic: 'Delight + referral program',
                    actions: [
                        'Exceed expectations secara konsisten',
                        'Referral reward: beri diskon untuk yang merekomendasikan',
                        'Bangun komunitas exclusive untuk paying customers'
                    ],
                    targetConversion: '10-20%'
                }
            ],
            estimatedPaying: Math.round(usersNum * 0.05),
            estimatedTotal: usersNum
        };
    },

    _createRevenueProjections(data) {
        const { users, targetRevenue } = data;
        const usersNum = parseInt(users) || 100;
        const targetRev = parseInt(targetRevenue) || 10000000;
        const avgPrice = Math.round(targetRev / Math.max(usersNum * 0.05, 1));
        
        const months = [];
        let currentUsers = usersNum;
        for (let i = 1; i <= 12; i++) {
            const growthRate = i <= 3 ? 0.15 : i <= 6 ? 0.20 : 0.12;
            currentUsers = Math.round(currentUsers * (1 + growthRate));
            const payingUsers = Math.round(currentUsers * (0.03 + (i * 0.005)));
            const revenue = payingUsers * avgPrice;
            months.push({
                month: `Bulan ${i}`,
                users: currentUsers,
                payingUsers,
                revenue,
                conversionRate: ((payingUsers / currentUsers) * 100).toFixed(1) + '%'
            });
        }
        
        return months;
    },

    _generateQuickWins(data) {
        return [
            {
                win: 'Pre-sell sebelum build',
                timeframe: 'Minggu 1',
                description: 'Jual konsep produk Anda sebelum jadi. Buat mockup/prototype, tawarkan ke 10 orang terdekat. Jika 3+ orang bayar, Anda punya validasi.',
                estimatedRevenue: 'Rp 500K - 5M'
            },
            {
                win: 'Jual consulting/jasa terkait',
                timeframe: 'Minggu 1-2',
                description: 'Gunakan expertise di domain Anda untuk menawarkan jasa konsultasi sambil membangun produk.',
                estimatedRevenue: 'Rp 2-10M/bulan'
            },
            {
                win: 'Affiliate atau partnership revenue',
                timeframe: 'Minggu 2-3',
                description: 'Partner dengan produk komplementer dan dapatkan komisi dari setiap referral yang berhasil.',
                estimatedRevenue: 'Rp 500K - 3M/bulan'
            },
            {
                win: 'Paid community/membership',
                timeframe: 'Minggu 2-4',
                description: 'Buat grup exclusive (Telegram/Discord) dengan konten premium. Charge Rp 50-200K/bulan.',
                estimatedRevenue: 'Rp 1-5M/bulan'
            }
        ];
    },

    // ========================================
    // Module 6: Competitive Advantage Analysis
    // ========================================
    analyzeCompetitiveAdvantage(data) {
        const { business, competitors, strengths, price, tech, cx } = data;
        
        const usp = this._identifyUSP(data);
        const brandingAngles = this._generateBrandingAngles(data);
        const comparisonMatrix = this._createComparisonMatrix(data);
        const moatAnalysis = this._analyzeMoat(data);
        const positioningStrategy = this._createPositioningStrategy(data);
        const actionPlan = this._createCompetitiveActionPlan(data);

        return {
            usp,
            brandingAngles,
            comparisonMatrix,
            moatAnalysis,
            positioningStrategy,
            actionPlan,
            overallStrength: this._calculateCompetitiveStrength(data),
            summary: `Analisis kompetitif menunjukkan ${strengths ? 'beberapa keunggulan kunci' : 'area yang perlu dikembangkan'} untuk bisnis Anda. Fokus utama harus pada membangun moat (keunggulan yang sulit ditiru) dan komunikasi USP yang jelas ke target market.`
        };
    },

    _identifyUSP(data) {
        const { business, tech, cx, price, strengths } = data;
        const usps = [];
        
        if (tech) {
            usps.push({
                type: 'Teknologi',
                statement: `Keunggulan teknologi: ${tech}`,
                strength: 'Tinggi',
                sustainability: 'Sedang-Tinggi (perlu terus inovasi)',
                description: 'Keunggulan teknologi memberikan barrier to entry bagi kompetitor. Pertahankan dengan terus berinovasi.'
            });
        }
        
        if (cx) {
            usps.push({
                type: 'Customer Experience',
                statement: `Pengalaman customer superior: ${cx}`,
                strength: 'Tinggi',
                sustainability: 'Tinggi (sulit ditiru secara sempurna)',
                description: 'CX yang luar biasa menciptakan loyalitas dan word-of-mouth. Ini adalah moat yang paling sustainable.'
            });
        }
        
        if (price === 'budget') {
            usps.push({
                type: 'Harga',
                statement: 'Harga lebih terjangkau dari kompetitor',
                strength: 'Sedang',
                sustainability: 'Rendah (mudah ditiru, bisa perang harga)',
                description: 'Harga murah menarik customer cepat, tapi bukan moat jangka panjang. Combine dengan value lain.'
            });
        } else if (price === 'premium') {
            usps.push({
                type: 'Premium Positioning',
                statement: 'Positioning premium dengan value yang sepadan',
                strength: 'Tinggi',
                sustainability: 'Sedang-Tinggi (butuh konsistensi)',
                description: 'Premium pricing bisa menciptakan persepsi kualitas. Pastikan pengalaman benar-benar premium.'
            });
        }
        
        if (strengths) {
            usps.push({
                type: 'Core Strength',
                statement: `Kekuatan utama: ${strengths}`,
                strength: 'Sedang-Tinggi',
                sustainability: 'Tergantung eksekusi',
                description: 'Leverage kekuatan ini sebagai fondasi positioning Anda di pasar.'
            });
        }

        if (usps.length === 0) {
            usps.push({
                type: 'Belum Terdefinisi',
                statement: 'USP belum jelas — ini perlu segera ditentukan',
                strength: 'Rendah',
                sustainability: 'N/A',
                description: 'Tanpa USP yang jelas, akan sulit memenangkan customer dari kompetitor. Prioritaskan menentukan USP.'
            });
        }

        return usps;
    },

    _generateBrandingAngles(data) {
        return [
            {
                angle: 'The Challenger',
                description: 'Posisikan diri sebagai penantang yang berani mendobrak status quo industri. "Kami hadir karena Anda layak mendapat yang lebih baik."',
                suitability: 'Cocok jika kompetitor incumbent sudah complacent'
            },
            {
                angle: 'The Specialist',
                description: 'Fokus pada satu niche dan jadi yang terbaik di situ. "Satu-satunya platform yang didesain khusus untuk [target]."',
                suitability: 'Cocok jika Anda bisa own satu segmen spesifik'
            },
            {
                angle: 'The Innovator',
                description: 'Tonjolkan teknologi atau pendekatan baru yang belum ada. "Cara baru yang lebih cerdas untuk [menyelesaikan masalah]."',
                suitability: 'Cocok jika ada keunggulan teknologi yang jelas'
            },
            {
                angle: 'The People\'s Champion',
                description: 'Brand yang dekat dengan customer, relatable, dan authentic. "Dibangun oleh orang yang merasakan masalah yang sama."',
                suitability: 'Cocok untuk B2C di pasar yang personal'
            }
        ];
    },

    _createComparisonMatrix(data) {
        const { competitors } = data;
        const compList = competitors ? competitors.split(',').map(c => c.trim()).filter(c => c) : ['Kompetitor A'];
        
        return {
            factors: [
                { factor: 'Harga', you: data.price === 'budget' ? '⭐⭐⭐⭐⭐' : data.price === 'premium' ? '⭐⭐⭐' : '⭐⭐⭐⭐', competitor: '⭐⭐⭐' },
                { factor: 'Teknologi', you: data.tech ? '⭐⭐⭐⭐⭐' : '⭐⭐⭐', competitor: '⭐⭐⭐⭐' },
                { factor: 'Customer Experience', you: data.cx ? '⭐⭐⭐⭐⭐' : '⭐⭐⭐', competitor: '⭐⭐⭐' },
                { factor: 'Brand Awareness', you: '⭐⭐', competitor: '⭐⭐⭐⭐⭐' },
                { factor: 'Jaringan/Distribusi', you: '⭐⭐', competitor: '⭐⭐⭐⭐' },
                { factor: 'Kecepatan Iterasi', you: '⭐⭐⭐⭐⭐', competitor: '⭐⭐⭐' },
                { factor: 'Fokus Niche', you: '⭐⭐⭐⭐', competitor: '⭐⭐⭐' }
            ],
            competitorName: compList[0] || 'Kompetitor'
        };
    },

    _analyzeMoat(data) {
        return {
            types: [
                {
                    moat: 'Network Effect',
                    description: 'Produk menjadi lebih bernilai semakin banyak pengguna',
                    applicability: 'Tinggi untuk marketplace/platform, rendah untuk produk stand-alone',
                    howToBuild: 'Bangun fitur yang mendorong interaksi antar users (referral, sharing, collaboration)'
                },
                {
                    moat: 'Switching Cost',
                    description: 'Membuat customer sulit pindah ke kompetitor',
                    applicability: 'Sedang — bisa dibangun dengan data lock-in dan habit formation',
                    howToBuild: 'Simpan data penting customer yang sulit di-export. Buat workflow yang menjadi habit.'
                },
                {
                    moat: 'Brand & Trust',
                    description: 'Kepercayaan dan reputasi yang dibangun dari waktu ke waktu',
                    applicability: 'Tinggi — ini moat paling sustainable',
                    howToBuild: 'Konsisten deliver kualitas, kumpulkan review, bangun thought leadership content'
                },
                {
                    moat: 'Cost Advantage',
                    description: 'Bisa operasi dengan biaya lebih rendah dari kompetitor',
                    applicability: 'Tergantung struktur bisnis',
                    howToBuild: 'Automasi operasional, lean team, teknologi yang efisien'
                }
            ]
        };
    },

    _createPositioningStrategy(data) {
        const { business, tech, cx, price } = data;
        return {
            statement: `Untuk [${data.strengths || 'target customer'}] yang membutuhkan [solusi terbaik], [Bisnis Anda] adalah [kategori produk] yang memberikan [${tech || cx || 'value unik'}]. Berbeda dari kompetitor, kami [${cx || tech || 'memberikan pengalaman yang lebih baik'}].`,
            taglineOptions: [
                `Solusi ${tech ? 'cerdas' : 'terbaik'} untuk masalah nyata`,
                `Lebih dari sekedar ${business ? business.split(' ').slice(0,2).join(' ') : 'layanan'} — ini pengalaman`,
                `Dibangun untuk Anda, bukan untuk semua orang`,
                `${price === 'premium' ? 'Premium tanpa kompromi' : 'Kualitas premium, harga terjangkau'}`
            ]
        };
    },

    _createCompetitiveActionPlan(data) {
        return [
            {
                priority: 'Minggu 1-2',
                action: 'Definisikan USP yang paling resonan dengan target customer',
                detail: 'Test 3-5 messaging berbeda di social media. Lihat mana yang paling banyak engagement.'
            },
            {
                priority: 'Minggu 2-4',
                action: 'Bangun proof points',
                detail: 'Kumpulkan 5-10 testimonial, buat case study, tunjukkan data penggunaan.'
            },
            {
                priority: 'Bulan 2',
                action: 'Establish thought leadership',
                detail: 'Publish konten edukatif yang menunjukkan keahlian Anda di domain ini.'
            },
            {
                priority: 'Bulan 2-3',
                action: 'Strategic partnerships',
                detail: 'Partner dengan brand yang sudah punya trust di target market Anda.'
            },
            {
                priority: 'Bulan 3+',
                action: 'Build community moat',
                detail: 'Bangun komunitas loyal yang menjadi advocate dan barrier bagi kompetitor.'
            }
        ];
    },

    _calculateCompetitiveStrength(data) {
        let score = 40;
        if (data.tech) score += 15;
        if (data.cx) score += 15;
        if (data.strengths) score += 10;
        if (data.price === 'budget' || data.price === 'premium') score += 8;
        if (data.competitors && data.competitors.length > 0) score += 5;
        score += Math.floor(Math.random() * 10);
        return Math.min(score, 95);
    },

    // ========================================
    // Utility
    // ========================================
    _formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
};

// Export
window.AnalysisEngine = AnalysisEngine;
