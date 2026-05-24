/**
 * StartupMentor AI — Chart Renderer
 * Custom lightweight chart rendering using Canvas API
 */

const ChartRenderer = {

    /**
     * Render a bar chart showing monthly projections
     */
    renderProjectionChart(containerId, projections, formatNumber) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const maxVal = Math.max(...projections.map(p => Math.max(Math.abs(p.revenue), Math.abs(p.totalCost), Math.abs(p.profit))));

        let html = `
            <div class="chart-title">Proyeksi 12 Bulan — Revenue vs Biaya vs Profit</div>
            <div class="bar-chart">
        `;

        projections.forEach((p, i) => {
            const revHeight = maxVal > 0 ? (p.revenue / maxVal) * 100 : 0;
            const costHeight = maxVal > 0 ? (p.totalCost / maxVal) * 100 : 0;
            const profHeight = maxVal > 0 ? (Math.abs(p.profit) / maxVal) * 100 : 0;

            html += `
                <div class="bar-item">
                    <div class="bar-value">${formatNumber(p.revenue)}</div>
                    <div style="display:flex;gap:3px;align-items:flex-end;height:100%;width:100%;">
                        <div class="bar revenue" style="height:${Math.max(revHeight, 3)}%;flex:1;"></div>
                        <div class="bar cost" style="height:${Math.max(costHeight, 3)}%;flex:1;"></div>
                        <div class="bar profit" style="height:${Math.max(profHeight, 3)}%;flex:1;${p.profit < 0 ? 'background:linear-gradient(180deg,#f43f5e,#e11d48);' : ''}"></div>
                    </div>
                    <div class="bar-label">B${p.month}</div>
                </div>
            `;
        });

        html += `
            </div>
            <div class="chart-legend">
                <div class="legend-item"><div class="legend-dot revenue"></div>Revenue</div>
                <div class="legend-item"><div class="legend-dot cost"></div>Total Biaya</div>
                <div class="legend-item"><div class="legend-dot profit"></div>Profit</div>
            </div>
        `;

        container.innerHTML = html;
    },

    /**
     * Render cumulative profit/loss chart
     */
    renderCumulativeChart(containerId, projections, capital, formatNumber) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const capitalNum = parseFloat(capital) || 0;
        const dataPoints = projections.map(p => p.cumulative - capitalNum);
        const maxVal = Math.max(...dataPoints.map(d => Math.abs(d)), capitalNum);

        // Find break-even month
        let bepMonth = -1;
        for (let i = 0; i < dataPoints.length; i++) {
            if (dataPoints[i] >= 0) { bepMonth = i; break; }
        }

        let html = `
            <div class="chart-title">Kumulatif Profit/Loss (termasuk modal awal Rp ${formatNumber(capitalNum)})</div>
            <div class="bar-chart" style="height:180px;">
        `;

        dataPoints.forEach((val, i) => {
            const height = maxVal > 0 ? (Math.abs(val) / maxVal) * 100 : 0;
            const isPositive = val >= 0;
            const isBep = i === bepMonth;

            html += `
                <div class="bar-item">
                    <div class="bar-value" style="color:${isPositive ? '#10b981' : '#f43f5e'};font-size:0.65rem;">${formatNumber(val)}</div>
                    <div style="display:flex;align-items:flex-end;height:100%;width:100%;justify-content:center;">
                        <div class="bar" style="height:${Math.max(height, 3)}%;width:70%;max-width:40px;background:linear-gradient(180deg, ${isPositive ? '#10b981,#059669' : '#f43f5e,#e11d48'});${isBep ? 'box-shadow:0 0 12px rgba(16,185,129,0.5);' : ''}"></div>
                    </div>
                    <div class="bar-label" style="${isBep ? 'color:#10b981;font-weight:700;' : ''}">B${i + 1}${isBep ? ' ✓' : ''}</div>
                </div>
            `;
        });

        html += `</div>`;

        if (bepMonth >= 0) {
            html += `<div class="info-alert tip" style="margin-top:12px;"><span class="alert-icon">✅</span><span>Modal kembali diperkirakan di <strong>Bulan ${bepMonth + 1}</strong></span></div>`;
        } else {
            html += `<div class="info-alert warning" style="margin-top:12px;"><span class="alert-icon">⚠️</span><span>Modal belum akan kembali dalam 12 bulan pertama dengan proyeksi saat ini</span></div>`;
        }

        container.innerHTML = html;
    },

    /**
     * Render BEP visualization
     */
    renderBEPChart(containerId, bepData, currentUnits) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const progress = bepData.units > 0 ? Math.min((currentUnits / bepData.units) * 100, 150) : 100;
        const isBeyond = currentUnits >= bepData.units;

        let html = `
            <div class="chart-title">Break-Even Point Analysis</div>
            <div style="text-align:center;padding:20px 0;">
                <div style="font-size:2.5rem;font-weight:900;${isBeyond ? 'color:#10b981;' : 'color:#f59e0b;'}">${bepData.units.toLocaleString('id-ID')} unit</div>
                <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:4px;">Unit yang dibutuhkan untuk Break-Even per bulan</div>
            </div>
            <div style="padding:0 20px;">
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:var(--text-tertiary);margin-bottom:6px;">
                    <span>Penjualan saat ini: ${currentUnits} unit</span>
                    <span>${progress.toFixed(0)}% dari BEP</span>
                </div>
                <div class="progress-bar" style="height:12px;">
                    <div class="progress-fill ${isBeyond ? 'green' : progress > 70 ? 'amber' : 'red'}" style="width:${Math.min(progress, 100)}%"></div>
                </div>
                ${isBeyond 
                    ? `<div class="info-alert tip" style="margin-top:12px;"><span class="alert-icon">🎉</span><span>Selamat! Anda sudah melampaui BEP. Surplus <strong>${currentUnits - bepData.units}</strong> unit di atas break-even.</span></div>`
                    : `<div class="info-alert warning" style="margin-top:12px;"><span class="alert-icon">📈</span><span>Anda masih perlu <strong>${bepData.gapUnits}</strong> unit lagi untuk mencapai BEP. Fokus pada peningkatan penjualan atau efisiensi biaya.</span></div>`
                }
            </div>
        `;

        container.innerHTML = html;
    },

    /**
     * Render revenue projection mini chart for revenue strategy
     */
    renderRevenueProjectionMini(containerId, projections, formatNumber) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const display = projections.filter((_, i) => i % 2 === 0 || i === projections.length - 1);
        const maxRev = Math.max(...display.map(p => p.revenue));

        let html = `<div class="chart-title">Proyeksi Revenue 12 Bulan</div><div class="bar-chart" style="height:160px;">`;

        display.forEach(p => {
            const height = maxRev > 0 ? (p.revenue / maxRev) * 100 : 0;
            html += `
                <div class="bar-item">
                    <div class="bar-value" style="font-size:0.6rem;">${formatNumber(p.revenue)}</div>
                    <div style="display:flex;align-items:flex-end;height:100%;width:100%;justify-content:center;">
                        <div class="bar revenue" style="height:${Math.max(height, 3)}%;width:80%;max-width:42px;"></div>
                    </div>
                    <div class="bar-label">${p.month}</div>
                </div>
            `;
        });

        html += `</div>`;
        container.innerHTML = html;
    },

    /**
     * Render score circle (used in validator and competitive)
     */
    renderScoreCircle(score) {
        const circumference = 2 * Math.PI * 68;
        const offset = circumference - (score / 100) * circumference;
        const color = score >= 70 ? '#10b981' : score >= 50 ? '#f59e0b' : '#f43f5e';
        const gradId = 'scoreGrad_' + Math.random().toString(36).substr(2, 9);

        return `
            <div class="score-circle">
                <svg viewBox="0 0 160 160">
                    <circle class="score-circle-bg" cx="80" cy="80" r="68"/>
                    <circle class="score-circle-fill" cx="80" cy="80" r="68"
                        stroke="url(#${gradId})"
                        stroke-dasharray="${circumference}"
                        stroke-dashoffset="${offset}"/>
                    <defs>
                        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="${color}"/>
                            <stop offset="100%" stop-color="${score >= 70 ? '#06d6a0' : score >= 50 ? '#fbbf24' : '#ec4899'}"/>
                        </linearGradient>
                    </defs>
                </svg>
                <div class="score-value">${score}</div>
            </div>
        `;
    },

    /**
     * Render health score bars
     */
    renderHealthBars(containerId, healthData) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = `<div class="chart-title">Kesehatan Finansial Bisnis</div>`;
        
        healthData.scores.forEach(item => {
            const colorClass = item.color === 'green' ? 'green' : item.color === 'amber' ? 'amber' : 'red';
            html += `
                <div style="margin-bottom:16px;">
                    <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                        <span style="font-size:0.8rem;font-weight:600;color:var(--text-secondary);">${item.area}</span>
                        <span style="font-size:0.75rem;font-weight:600;" class="metric-value ${item.color === 'green' ? 'positive' : item.color === 'red' ? 'negative' : 'warning'}">${item.status.toUpperCase()}</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill ${colorClass}" style="width:${item.score}%"></div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }
};

window.ChartRenderer = ChartRenderer;
