/**
 * StartupMentor AI — Financial Calculator
 * BEP, ROI, and comprehensive financial analysis
 */

const FinancialCalculator = {

    analyze(data) {
        const { business, capital, fixedCost, varCost, price, units, growth } = data;

        const capitalNum = parseFloat(capital) || 0;
        const fixedNum = parseFloat(fixedCost) || 0;
        const varNum = parseFloat(varCost) || 0;
        const priceNum = parseFloat(price) || 0;
        const unitsNum = parseInt(units) || 0;
        const growthNum = parseFloat(growth) || 0;

        // Contribution Margin
        const contributionMargin = priceNum - varNum;
        const contributionMarginRatio = priceNum > 0 ? (contributionMargin / priceNum) * 100 : 0;

        // BEP (Break-Even Point)
        const bepUnits = contributionMargin > 0 ? Math.ceil(fixedNum / contributionMargin) : 0;
        const bepRevenue = bepUnits * priceNum;

        // Monthly Financials
        const monthlyRevenue = unitsNum * priceNum;
        const monthlyVarCost = unitsNum * varNum;
        const monthlyTotalCost = fixedNum + monthlyVarCost;
        const monthlyProfit = monthlyRevenue - monthlyTotalCost;
        const profitMargin = monthlyRevenue > 0 ? (monthlyProfit / monthlyRevenue) * 100 : 0;

        // ROI
        const annualProfit = monthlyProfit * 12;
        const roi = capitalNum > 0 ? (annualProfit / capitalNum) * 100 : 0;

        // Payback Period (months)
        const paybackPeriod = monthlyProfit > 0 ? capitalNum / monthlyProfit : Infinity;

        // 12-month projection
        const projections = this._createProjections(data);

        // Additional metrics
        const burnRate = monthlyProfit < 0 ? Math.abs(monthlyProfit) : 0;
        const runway = burnRate > 0 ? Math.floor(capitalNum / burnRate) : Infinity;

        // CAC and LTV estimates
        const estimatedCAC = monthlyRevenue > 0 ? Math.round(fixedNum * 0.3 / Math.max(unitsNum, 1)) : 0;
        const estimatedLTV = priceNum * 6; // Assume 6 months retention

        // Health assessment
        const health = this._assessHealth({
            profitMargin, roi, paybackPeriod, contributionMarginRatio,
            burnRate, runway, monthlyProfit, bepUnits, unitsNum
        });

        // Recommendations
        const recommendations = this._generateRecommendations({
            profitMargin, roi, paybackPeriod, contributionMarginRatio,
            bepUnits, unitsNum, burnRate, runway, monthlyProfit,
            capitalNum, fixedNum, varNum, priceNum
        });

        return {
            summary: {
                business: business || 'Bisnis Anda',
                capital: capitalNum,
                monthlyRevenue,
                monthlyTotalCost,
                monthlyProfit,
                profitMargin: profitMargin.toFixed(1)
            },
            bep: {
                units: bepUnits,
                revenue: bepRevenue,
                isBeyondBEP: unitsNum >= bepUnits,
                gapUnits: Math.max(bepUnits - unitsNum, 0),
                gapPercentage: bepUnits > 0 ? ((unitsNum / bepUnits) * 100).toFixed(1) : 0
            },
            roi: {
                annual: roi.toFixed(1),
                monthly: (roi / 12).toFixed(1),
                isPositive: roi > 0
            },
            payback: {
                months: paybackPeriod === Infinity ? '∞' : paybackPeriod.toFixed(1),
                isReasonable: paybackPeriod <= 24,
                label: this._getPaybackLabel(paybackPeriod)
            },
            margins: {
                contribution: contributionMargin,
                contributionRatio: contributionMarginRatio.toFixed(1),
                profit: profitMargin.toFixed(1),
                gross: ((monthlyRevenue - monthlyVarCost) / Math.max(monthlyRevenue, 1) * 100).toFixed(1)
            },
            cashflow: {
                burnRate,
                runway: runway === Infinity ? '∞' : runway,
                monthlyNet: monthlyProfit,
                isHealthy: monthlyProfit >= 0
            },
            unitEconomics: {
                cac: estimatedCAC,
                ltv: estimatedLTV,
                ltvCacRatio: estimatedCAC > 0 ? (estimatedLTV / estimatedCAC).toFixed(1) : '∞',
                isHealthy: estimatedCAC > 0 ? (estimatedLTV / estimatedCAC) >= 3 : true
            },
            projections,
            health,
            recommendations,
            formatNumber: this.formatNumber
        };
    },

    _createProjections(data) {
        const fixedNum = parseFloat(data.fixedCost) || 0;
        const varNum = parseFloat(data.varCost) || 0;
        const priceNum = parseFloat(data.price) || 0;
        const unitsNum = parseInt(data.units) || 0;
        const growthNum = parseFloat(data.growth) || 5;

        const months = [];
        let currentUnits = unitsNum;

        for (let i = 1; i <= 12; i++) {
            if (i > 1) currentUnits = Math.round(currentUnits * (1 + growthNum / 100));
            const revenue = currentUnits * priceNum;
            const varCostTotal = currentUnits * varNum;
            const totalCost = fixedNum + varCostTotal;
            const profit = revenue - totalCost;

            months.push({
                month: i,
                label: `Bulan ${i}`,
                units: currentUnits,
                revenue,
                totalCost,
                profit,
                cumulative: i === 1 ? profit : (months[i - 2]?.cumulative || 0) + profit
            });
        }

        return months;
    },

    _assessHealth(metrics) {
        const scores = [];
        
        // Profit margin health
        if (metrics.profitMargin >= 20) scores.push({ area: 'Profit Margin', status: 'sehat', color: 'green', score: 90 });
        else if (metrics.profitMargin >= 10) scores.push({ area: 'Profit Margin', status: 'cukup', color: 'amber', score: 65 });
        else if (metrics.profitMargin >= 0) scores.push({ area: 'Profit Margin', status: 'tipis', color: 'amber', score: 40 });
        else scores.push({ area: 'Profit Margin', status: 'negatif', color: 'red', score: 15 });

        // ROI health
        if (metrics.roi >= 50) scores.push({ area: 'ROI', status: 'sangat baik', color: 'green', score: 90 });
        else if (metrics.roi >= 20) scores.push({ area: 'ROI', status: 'baik', color: 'green', score: 70 });
        else if (metrics.roi >= 0) scores.push({ area: 'ROI', status: 'rendah', color: 'amber', score: 45 });
        else scores.push({ area: 'ROI', status: 'negatif', color: 'red', score: 15 });

        // BEP health
        if (metrics.unitsNum >= metrics.bepUnits) scores.push({ area: 'BEP', status: 'tercapai', color: 'green', score: 90 });
        else if (metrics.unitsNum >= metrics.bepUnits * 0.7) scores.push({ area: 'BEP', status: 'hampir', color: 'amber', score: 60 });
        else scores.push({ area: 'BEP', status: 'belum', color: 'red', score: 30 });

        // Runway health
        if (metrics.runway === Infinity || metrics.monthlyProfit >= 0) scores.push({ area: 'Runway', status: 'aman', color: 'green', score: 90 });
        else if (metrics.runway >= 12) scores.push({ area: 'Runway', status: 'cukup', color: 'amber', score: 60 });
        else if (metrics.runway >= 6) scores.push({ area: 'Runway', status: 'terbatas', color: 'amber', score: 40 });
        else scores.push({ area: 'Runway', status: 'kritis', color: 'red', score: 15 });

        // Contribution margin health
        if (metrics.contributionMarginRatio >= 60) scores.push({ area: 'Kontribusi Margin', status: 'tinggi', color: 'green', score: 90 });
        else if (metrics.contributionMarginRatio >= 30) scores.push({ area: 'Kontribusi Margin', status: 'cukup', color: 'amber', score: 60 });
        else scores.push({ area: 'Kontribusi Margin', status: 'rendah', color: 'red', score: 25 });

        const overallScore = Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length);

        return { scores, overallScore };
    },

    _generateRecommendations(metrics) {
        const recs = [];

        if (metrics.profitMargin < 10) {
            recs.push({
                area: 'Profitabilitas',
                icon: '⚠️',
                text: `Margin profit ${metrics.profitMargin.toFixed(1)}% terlalu tipis. Opsi: (1) Naikkan harga 10-20%, (2) Kurangi biaya variabel, (3) Cari cara mengurangi fixed cost.`,
                priority: 'Tinggi'
            });
        }

        if (metrics.paybackPeriod > 24) {
            recs.push({
                area: 'Payback Period',
                icon: '⏰',
                text: `Payback period terlalu lama (${metrics.paybackPeriod === Infinity ? '∞' : metrics.paybackPeriod.toFixed(1)} bulan). Pertimbangkan mengurangi modal awal atau meningkatkan profit per bulan secara agresif.`,
                priority: 'Tinggi'
            });
        }

        if (metrics.bepUnits > metrics.unitsNum * 1.5) {
            recs.push({
                area: 'Break-Even',
                icon: '📊',
                text: `Anda perlu menjual ${metrics.bepUnits} unit untuk BEP, tapi estimasi hanya ${metrics.unitsNum} unit. Gap terlalu besar — evaluasi ulang pricing atau kurangi fixed cost.`,
                priority: 'Tinggi'
            });
        }

        if (metrics.burnRate > 0 && metrics.runway < 12) {
            recs.push({
                area: 'Cash Flow',
                icon: '🔥',
                text: `Burn rate Rp ${this.formatNumber(metrics.burnRate)}/bulan dengan runway ${metrics.runway} bulan. Cari revenue lebih cepat atau pertimbangkan fundraising.`,
                priority: 'Kritis'
            });
        }

        if (metrics.contributionMarginRatio < 30) {
            recs.push({
                area: 'Unit Economics',
                icon: '💡',
                text: `Contribution margin ratio hanya ${metrics.contributionMarginRatio.toFixed(1)}%. Biaya variabel terlalu tinggi relatif terhadap harga. Negosiasi supplier atau naikkan harga.`,
                priority: 'Sedang'
            });
        }

        // General recommendations
        recs.push({
            area: 'Pertumbuhan',
            icon: '🚀',
            text: 'Fokus pada pertumbuhan organik di 3 bulan pertama untuk menjaga burn rate rendah. Manfaatkan referral dan content marketing.',
            priority: 'Sedang'
        });

        recs.push({
            area: 'Diversifikasi',
            icon: '🔀',
            text: 'Pertimbangkan 2-3 stream revenue berbeda untuk mengurangi risiko. Misalnya: kombinasi subscription + one-time fee + upselling.',
            priority: 'Rendah'
        });

        return recs;
    },

    _getPaybackLabel(period) {
        if (period === Infinity) return 'Tidak akan balik modal dengan proyeksi saat ini';
        if (period <= 6) return 'Sangat cepat — investasi sangat menarik';
        if (period <= 12) return 'Baik — standar untuk startup';
        if (period <= 24) return 'Cukup — perlu optimasi profit';
        if (period <= 36) return 'Lama — evaluasi ulang model bisnis';
        return 'Terlalu lama — perlu perubahan signifikan';
    },

    formatNumber(num) {
        if (num >= 1000000000) return (num / 1000000000).toFixed(1) + ' M';
        if (num >= 1000000) return (num / 1000000).toFixed(1) + ' Jt';
        if (num >= 1000) return (num / 1000).toFixed(1) + ' Rb';
        return num.toLocaleString('id-ID');
    }
};

window.FinancialCalculator = FinancialCalculator;
