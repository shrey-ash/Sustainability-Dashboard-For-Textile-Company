/**
 * Sustainability Dashboard JavaScript
 * Handles data visualization, interactions, and dashboard functionality
 */

class SustainabilityDashboard {
    constructor() {
        this.data = null;
        this.filteredData = null;
        this.currentView = 'dashboard';
        this.currentMetric = null;
        this.charts = {};
        this.alertsExpanded = false;
        
        this.init();
    }

    async init() {
        await this.loadData();
        this.setupEventListeners();
        this.updateDateTime();
        this.renderDashboard();
        this.renderAlerts();
        this.startDateTimeUpdates();
    }

    async loadData() {
        try {
            // Simulated data - in production, this would come from API calls
            this.data = {
                kpi_status: {
                    energy: {
                        value: 93910.75,
                        status: "Good",
                        trend: "decreasing",
                        vs_target: 3.9,
                        unit: "kWh"
                    },
                    water: {
                        value: 260852.0,
                        status: "Warning", 
                        trend: "increasing",
                        vs_target: 4.9,
                        unit: "L"
                    },
                    waste: {
                        value: 6357.39,
                        status: "Good",
                        trend: "stable",
                        vs_target: 5.4,
                        unit: "kg"
                    },
                    emissions: {
                        value: 50622.92,
                        status: "Good",
                        trend: "decreasing",
                        vs_target: 3.9,
                        unit: "kg CO₂"
                    }
                },
                overall_performance: {
                    score: 91.2,
                    status: "Good",
                    individual_scores: {
                        energy: 87,
                        water: 78,
                        waste: 95,
                        emissions: 85
                    }
                },
                alerts: [
                    {
                        id: "ALERT_001",
                        timestamp: "2025-08-24 14:30:00",
                        type: "High Energy Consumption",
                        severity: "Critical",
                        unit: "Unit B",
                        department: "Dyeing",
                        description: "Energy consumption 25% above normal threshold"
                    },
                    {
                        id: "ALERT_002", 
                        timestamp: "2025-08-24 13:15:00",
                        type: "Water Usage Anomaly",
                        severity: "High",
                        unit: "Unit A",
                        department: "Finishing",
                        description: "Water usage spike detected in finishing process"
                    },
                    {
                        id: "ALERT_003",
                        timestamp: "2025-08-24 12:45:00", 
                        type: "Waste Threshold Exceeded",
                        severity: "Medium",
                        unit: "Unit C",
                        department: "Spinning",
                        description: "Daily waste generation exceeded target by 15%"
                    }
                ],
                historical_data: this.generateHistoricalData()
            };
            
            this.filteredData = this.data;
        } catch (error) {
            console.error('Error loading data:', error);
            this.showError('Failed to load dashboard data');
        }
    }

    generateHistoricalData() {
        // Generate sample historical data for charts
        const days = 30;
        const data = {
            energy: [],
            water: [],
            waste: [],
            emissions: []
        };

        for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            
            data.energy.push({
                date: date.toISOString().split('T')[0],
                value: 85000 + Math.random() * 20000
            });
            
            data.water.push({
                date: date.toISOString().split('T')[0],
                value: 240000 + Math.random() * 40000
            });
            
            data.waste.push({
                date: date.toISOString().split('T')[0],
                value: 5500 + Math.random() * 2000
            });
            
            data.emissions.push({
                date: date.toISOString().split('T')[0],
                value: 45000 + Math.random() * 15000
            });
        }

        return data;
    }

    setupEventListeners() {
        // KPI Tile clicks
        document.querySelectorAll('.kpi-tile').forEach(tile => {
            tile.addEventListener('click', (e) => {
                const metric = tile.dataset.metric;
                this.openInsights(metric);
            });
        });

        // Filter changes
        document.getElementById('apply-filters').addEventListener('click', () => {
            this.applyFilters();
        });

        // Refresh button
        document.getElementById('refresh-btn').addEventListener('click', () => {
            this.refreshData();
        });

        // Alerts toggle
        document.getElementById('alerts-toggle').addEventListener('click', () => {
            this.toggleAlerts();
        });

        // Modal controls
        document.getElementById('close-insights').addEventListener('click', () => {
            this.closeInsights();
        });

        document.getElementById('back-dashboard').addEventListener('click', () => {
            this.closeInsights();
        });

        document.getElementById('back-to-dashboard').addEventListener('click', () => {
            this.closeInsights();
        });

        document.getElementById('export-data').addEventListener('click', () => {
            this.exportData();
        });

        // Close modal on outside click
        document.getElementById('insights-modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('insights-modal')) {
                this.closeInsights();
            }
        });

        // Close alerts on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.alerts-panel')) {
                this.closeAlerts();
            }
        });
    }

    updateDateTime() {
        const now = new Date();
        const dateOptions = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const timeOptions = { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        };

        document.getElementById('current-date').textContent = 
            now.toLocaleDateString('en-US', dateOptions);
        document.getElementById('current-time').textContent = 
            now.toLocaleTimeString('en-US', timeOptions);
    }

    startDateTimeUpdates() {
        setInterval(() => {
            this.updateDateTime();
        }, 1000);
    }

    renderDashboard() {
        this.updateKPITiles();
        this.createMiniCharts();
        this.createRadarChart();
    }

    updateKPITiles() {
        const kpiData = this.filteredData.kpi_status;
        
        Object.keys(kpiData).forEach(metric => {
            const data = kpiData[metric];
            const valueElement = document.getElementById(`${metric}-value`);
            const statusElement = document.querySelector(`#${metric}-tile .status-indicator`);
            const statusTextElement = document.querySelector(`#${metric}-tile .status-text`);
            const trendElement = document.querySelector(`#${metric}-tile .trend-arrow`);

            if (valueElement) {
                valueElement.textContent = this.formatNumber(data.value);
            }

            if (statusElement) {
                statusElement.className = `status-indicator status-${data.status.toLowerCase()}`;
            }

            if (statusTextElement) {
                statusTextElement.textContent = this.getStatusText(data);
            }

            if (trendElement) {
                trendElement.textContent = this.getTrendArrow(data.trend);
            }
        });

        // Update overall performance
        const overallScore = document.getElementById('overall-score');
        if (overallScore) {
            overallScore.textContent = this.filteredData.overall_performance.score;
        }
    }

    createMiniCharts() {
        const metrics = ['energy', 'water', 'waste', 'emissions'];
        
        metrics.forEach(metric => {
            const canvas = document.getElementById(`${metric}-mini-chart`);
            if (canvas) {
                const ctx = canvas.getContext('2d');
                const data = this.data.historical_data[metric].slice(-7); // Last 7 days

                if (this.charts[`${metric}-mini`]) {
                    this.charts[`${metric}-mini`].destroy();
                }

                this.charts[`${metric}-mini`] = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: data.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
                        datasets: [{
                            data: data.map(d => d.value),
                            borderColor: this.getMetricColor(metric),
                            backgroundColor: this.getMetricColor(metric, 0.1),
                            borderWidth: 2,
                            fill: true,
                            tension: 0.4,
                            pointRadius: 0,
                            pointHoverRadius: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: { enabled: false }
                        },
                        scales: {
                            x: { display: false },
                            y: { display: false }
                        },
                        elements: {
                            line: { borderJoinStyle: 'round' }
                        }
                    }
                });
            }
        });
    }

    createRadarChart() {
        const canvas = document.getElementById('overall-radar-chart');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            const scores = this.filteredData.overall_performance.individual_scores;

            if (this.charts['radar']) {
                this.charts['radar'].destroy();
            }

            this.charts['radar'] = new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: ['Energy', 'Water', 'Waste', 'Emissions'],
                    datasets: [{
                        data: [scores.energy, scores.water, scores.waste, scores.emissions],
                        backgroundColor: 'rgba(39, 174, 96, 0.2)',
                        borderColor: 'rgba(39, 174, 96, 0.8)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgba(39, 174, 96, 1)',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        r: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { display: false },
                            grid: { color: 'rgba(0, 0, 0, 0.1)' },
                            angleLines: { color: 'rgba(0, 0, 0, 0.1)' }
                        }
                    }
                }
            });
        }
    }

    renderAlerts() {
        const alertsList = document.getElementById('alerts-list');
        const alertCount = document.getElementById('alert-count');
        
        if (alertsList && this.data.alerts) {
            alertsList.innerHTML = '';
            
            this.data.alerts.forEach(alert => {
                const alertElement = this.createAlertElement(alert);
                alertsList.appendChild(alertElement);
            });

            // Update alert count
            const activeAlerts = this.data.alerts.filter(alert => 
                alert.severity === 'Critical' || alert.severity === 'High'
            ).length;
            
            if (alertCount) {
                alertCount.textContent = activeAlerts;
                alertCount.style.display = activeAlerts > 0 ? 'flex' : 'none';
            }
        }
    }

    createAlertElement(alert) {
        const div = document.createElement('div');
        div.className = 'alert-item';
        
        const timestamp = new Date(alert.timestamp).toLocaleString();
        
        div.innerHTML = `
            <div class="alert-header">
                <span class="alert-type">${alert.type}</span>
                <span class="alert-severity ${alert.severity.toLowerCase()}">${alert.severity}</span>
            </div>
            <div class="alert-description">${alert.description}</div>
            <div class="alert-meta">
                <span>${alert.unit} • ${alert.department}</span>
                <span>${timestamp}</span>
            </div>
        `;
        
        return div;
    }

    applyFilters() {
        this.showLoading(true);
        
        // Get filter values
        const timeFilter = document.getElementById('time-filter').value;
        const unitFilter = document.getElementById('unit-filter').value;
        const departmentFilter = document.getElementById('department-filter').value;
        const shiftFilter = document.getElementById('shift-filter').value;

        // Apply filters to data (simplified - in production, this would filter actual data)
        this.filteredData = { ...this.data };

        // Simulate filtering delay
        setTimeout(() => {
            this.renderDashboard();
            this.showLoading(false);
        }, 500);
    }

    refreshData() {
        this.showLoading(true);
        
        // Simulate data refresh
        setTimeout(async () => {
            await this.loadData();
            this.renderDashboard();
            this.renderAlerts();
            this.showLoading(false);
        }, 1000);
    }

    toggleAlerts() {
        const alertsContent = document.getElementById('alerts-content');
        this.alertsExpanded = !this.alertsExpanded;
        
        if (this.alertsExpanded) {
            alertsContent.classList.add('show');
        } else {
            alertsContent.classList.remove('show');
        }
    }

    closeAlerts() {
        const alertsContent = document.getElementById('alerts-content');
        alertsContent.classList.remove('show');
        this.alertsExpanded = false;
    }

    openInsights(metric) {
        this.currentMetric = metric;
        this.currentView = 'insights';
        
        const modal = document.getElementById('insights-modal');
        const breadcrumb = document.getElementById('insights-breadcrumb');
        const content = document.getElementById('insights-content');

        // Update breadcrumb
        if (metric === 'overall') {
            breadcrumb.textContent = 'Overall Performance Insights';
        } else {
            breadcrumb.textContent = `${metric.charAt(0).toUpperCase() + metric.slice(1)} Insights`;
        }

        // Render insights content
        content.innerHTML = this.generateInsightsContent(metric);

        // Show modal
        modal.classList.add('show');
        
        // Create detailed charts
        setTimeout(() => {
            this.createInsightsCharts(metric);
        }, 100);
    }

    closeInsights() {
        const modal = document.getElementById('insights-modal');
        modal.classList.remove('show');
        this.currentView = 'dashboard';
        this.currentMetric = null;
    }

    generateInsightsContent(metric) {
        if (metric === 'overall') {
            return this.generateOverallInsights();
        } else {
            return this.generateMetricInsights(metric);
        }
    }

    generateOverallInsights() {
        return `
            <div class="insights-header">
                <h2>Overall Performance Analysis</h2>
                <div class="performance-score">
                    <span class="score-value">${this.data.overall_performance.score}</span>
                    <span class="score-label">Overall Score</span>
                </div>
            </div>
            
            <div class="insights-grid">
                <div class="insight-section">
                    <h3>Performance Trends</h3>
                    <div class="chart-container">
                        <canvas id="overall-trend-chart"></canvas>
                    </div>
                </div>
                
                <div class="insight-section">
                    <h3>Goal Progress</h3>
                    <div class="goals-progress" id="goals-progress">
                        <!-- Goals will be populated by JavaScript -->
                    </div>
                </div>
                
                <div class="insight-section">
                    <h3>Key Insights</h3>
                    <div class="insights-list">
                        <div class="insight-item">
                            <span class="insight-icon">📈</span>
                            <div class="insight-text">
                                <strong>Energy Efficiency Improved</strong>
                                <p>15% reduction in energy consumption compared to last month</p>
                            </div>
                        </div>
                        <div class="insight-item">
                            <span class="insight-icon">⚠️</span>
                            <div class="insight-text">
                                <strong>Water Usage Alert</strong>
                                <p>Water consumption increased by 8% in dyeing department</p>
                            </div>
                        </div>
                        <div class="insight-item">
                            <span class="insight-icon">🎯</span>
                            <div class="insight-text">
                                <strong>Waste Reduction Target Met</strong>
                                <p>Successfully reduced waste generation by 12% this quarter</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    generateMetricInsights(metric) {
        const data = this.data.kpi_status[metric];
        const metricName = metric.charAt(0).toUpperCase() + metric.slice(1);
        
        return `
            <div class="insights-header">
                <h2>${metricName} Analysis</h2>
                <div class="metric-summary">
                    <div class="current-value">
                        <span class="value">${this.formatNumber(data.value)}</span>
                        <span class="unit">${data.unit}</span>
                    </div>
                    <div class="status-badge status-${data.status.toLowerCase()}">
                        ${data.status}
                    </div>
                </div>
            </div>
            
            <div class="insights-grid">
                <div class="insight-section">
                    <h3>30-Day Trend</h3>
                    <div class="chart-container">
                        <canvas id="${metric}-trend-chart"></canvas>
                    </div>
                </div>
                
                <div class="insight-section">
                    <h3>Department Comparison</h3>
                    <div class="chart-container">
                        <canvas id="${metric}-dept-chart"></canvas>
                    </div>
                </div>
                
                <div class="insight-section">
                    <h3>Unit Performance</h3>
                    <div class="chart-container">
                        <canvas id="${metric}-unit-chart"></canvas>
                    </div>
                </div>
                
                <div class="insight-section">
                    <h3>Goal Progress</h3>
                    <div class="goal-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${Math.min(100, (data.value / (data.value * 1.2)) * 100)}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>Current: ${this.formatNumber(data.value)} ${data.unit}</span>
                            <span>Target: ${this.formatNumber(data.value * 0.9)} ${data.unit}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="insights-summary">
                <h3>Key Findings</h3>
                <ul>
                    <li>Current ${metric} consumption is ${data.vs_target > 0 ? 'above' : 'below'} target by ${Math.abs(data.vs_target)}%</li>
                    <li>Trend shows ${data.trend} pattern over the past 30 days</li>
                    <li>Performance status: ${data.status}</li>
                </ul>
            </div>
        `;
    }

    createInsightsCharts(metric) {
        if (metric === 'overall') {
            this.createOverallTrendChart();
        } else {
            this.createMetricTrendChart(metric);
            this.createDepartmentChart(metric);
            this.createUnitChart(metric);
        }
    }

    createOverallTrendChart() {
        const canvas = document.getElementById('overall-trend-chart');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            const data = this.data.historical_data;

            if (this.charts['overall-trend']) {
                this.charts['overall-trend'].destroy();
            }

            this.charts['overall-trend'] = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.energy.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
                    datasets: [
                        {
                            label: 'Energy',
                            data: data.energy.map(d => d.value / 1000), // Convert to thousands
                            borderColor: this.getMetricColor('energy'),
                            backgroundColor: this.getMetricColor('energy', 0.1),
                            borderWidth: 2,
                            tension: 0.4
                        },
                        {
                            label: 'Water',
                            data: data.water.map(d => d.value / 1000),
                            borderColor: this.getMetricColor('water'),
                            backgroundColor: this.getMetricColor('water', 0.1),
                            borderWidth: 2,
                            tension: 0.4
                        },
                        {
                            label: 'Waste',
                            data: data.waste.map(d => d.value),
                            borderColor: this.getMetricColor('waste'),
                            backgroundColor: this.getMetricColor('waste', 0.1),
                            borderWidth: 2,
                            tension: 0.4
                        },
                        {
                            label: 'Emissions',
                            data: data.emissions.map(d => d.value / 1000),
                            borderColor: this.getMetricColor('emissions'),
                            backgroundColor: this.getMetricColor('emissions', 0.1),
                            borderWidth: 2,
                            tension: 0.4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                        }
                    },
                    scales: {
                        x: {
                            display: true,
                            grid: {
                                display: false
                            }
                        },
                        y: {
                            display: true,
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    createMetricTrendChart(metric) {
        const canvas = document.getElementById(`${metric}-trend-chart`);
        if (canvas) {
            const ctx = canvas.getContext('2d');
            const data = this.data.historical_data[metric];

            if (this.charts[`${metric}-trend`]) {
                this.charts[`${metric}-trend`].destroy();
            }

            this.charts[`${metric}-trend`] = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
                    datasets: [{
                        label: metric.charAt(0).toUpperCase() + metric.slice(1),
                        data: data.map(d => d.value),
                        borderColor: this.getMetricColor(metric),
                        backgroundColor: this.getMetricColor(metric, 0.1),
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        x: {
                            grid: { display: false }
                        },
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    createDepartmentChart(metric) {
        const canvas = document.getElementById(`${metric}-dept-chart`);
        if (canvas) {
            const ctx = canvas.getContext('2d');

            if (this.charts[`${metric}-dept`]) {
                this.charts[`${metric}-dept`].destroy();
            }

            // Sample department data
            const departments = ['Spinning', 'Weaving', 'Dyeing', 'Finishing', 'Quality Control'];
            const values = departments.map(() => Math.random() * 100 + 50);

            this.charts[`${metric}-dept`] = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: departments,
                    datasets: [{
                        data: values,
                        backgroundColor: this.getMetricColor(metric, 0.7),
                        borderColor: this.getMetricColor(metric),
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    createUnitChart(metric) {
        const canvas = document.getElementById(`${metric}-unit-chart`);
        if (canvas) {
            const ctx = canvas.getContext('2d');

            if (this.charts[`${metric}-unit`]) {
                this.charts[`${metric}-unit`].destroy();
            }

            // Sample unit data
            const units = ['Unit A', 'Unit B', 'Unit C'];
            const values = units.map(() => Math.random() * 100 + 50);

            this.charts[`${metric}-unit`] = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: units,
                    datasets: [{
                        data: values,
                        backgroundColor: [
                            this.getMetricColor(metric, 0.8),
                            this.getMetricColor(metric, 0.6),
                            this.getMetricColor(metric, 0.4)
                        ],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    }

    exportData() {
        // Create CSV data
        const csvData = this.generateCSVData();
        const blob = new Blob([csvData], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        
        // Create download link
        const a = document.createElement('a');
        a.href = url;
        a.download = `sustainability-data-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    generateCSVData() {
        let csv = 'Metric,Value,Unit,Status,Trend\n';
        
        Object.keys(this.data.kpi_status).forEach(metric => {
            const data = this.data.kpi_status[metric];
            csv += `${metric},${data.value},${data.unit},${data.status},${data.trend}\n`;
        });
        
        return csv;
    }

    showLoading(show) {
        const overlay = document.getElementById('loading-overlay');
        if (show) {
            overlay.classList.add('show');
        } else {
            overlay.classList.remove('show');
        }
    }

    showError(message) {
        // Simple error display - could be enhanced with toast notifications
        alert(`Error: ${message}`);
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K';
        }
        return Math.round(num).toLocaleString();
    }

    getStatusText(data) {
        const statusTexts = {
            'Good': ['Within target range', 'Performing well', 'On track'],
            'Warning': ['Above average usage', 'Needs attention', 'Monitor closely'],
            'Critical': ['Exceeds threshold', 'Immediate action required', 'Critical level']
        };
        
        const texts = statusTexts[data.status] || ['Status unknown'];
        return texts[Math.floor(Math.random() * texts.length)];
    }

    getTrendArrow(trend) {
        const arrows = {
            'increasing': '↑',
            'decreasing': '↓',
            'stable': '→'
        };
        return arrows[trend] || '→';
    }

    getMetricColor(metric, alpha = 1) {
        const colors = {
            energy: `rgba(255, 193, 7, ${alpha})`,    // Amber
            water: `rgba(54, 162, 235, ${alpha})`,    // Blue
            waste: `rgba(255, 99, 132, ${alpha})`,    // Red
            emissions: `rgba(75, 192, 192, ${alpha})` // Teal
        };
        return colors[metric] || `rgba(108, 117, 125, ${alpha})`;
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SustainabilityDashboard();
});

// Add some CSS for insights content
const style = document.createElement('style');
style.textContent = `
    .insights-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--gray-200);
    }

    .performance-score, .metric-summary {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .score-value, .current-value .value {
        font-size: 2.5rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    .score-label, .current-value .unit {
        font-size: 0.875rem;
        color: var(--gray-500);
    }

    .status-badge {
        padding: 0.25rem 0.75rem;
        border-radius: 1rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
    }

    .status-badge.status-good {
        background: rgba(34, 197, 94, 0.1);
        color: #16a34a;
    }

    .status-badge.status-warning {
        background: rgba(245, 158, 11, 0.1);
        color: #d97706;
    }

    .status-badge.status-critical {
        background: rgba(239, 68, 68, 0.1);
        color: #dc2626;
    }

    .insights-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
        margin-bottom: 2rem;
    }

    .insight-section {
        background: var(--white);
        padding: 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .insight-section h3 {
        margin-bottom: 1rem;
        color: var(--gray-800);
        font-size: 1.125rem;
    }

    .chart-container {
        height: 200px;
        position: relative;
    }

    .insights-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .insight-item {
        display: flex;
        gap: 0.75rem;
        align-items: flex-start;
    }

    .insight-icon {
        font-size: 1.25rem;
        flex-shrink: 0;
    }

    .insight-text strong {
        display: block;
        margin-bottom: 0.25rem;
        color: var(--gray-800);
    }

    .insight-text p {
        font-size: 0.875rem;
        color: var(--gray-600);
        margin: 0;
    }

    .goal-progress {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .progress-bar {
        height: 8px;
        background: var(--gray-200);
        border-radius: 4px;
        overflow: hidden;
    }

    .progress-fill {
        height: 100%;
        background: var(--primary-color);
        transition: width 0.3s ease;
    }

    .progress-text {
        display: flex;
        justify-content: space-between;
        font-size: 0.75rem;
        color: var(--gray-500);
    }

    .insights-summary {
        background: var(--gray-50);
        padding: 1.5rem;
        border-radius: 0.75rem;
        margin-top: 1rem;
    }

    .insights-summary h3 {
        margin-bottom: 1rem;
        color: var(--gray-800);
    }

    .insights-summary ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .insights-summary li {
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--gray-200);
        color: var(--gray-700);
    }

    .insights-summary li:last-child {
        border-bottom: none;
    }

    .insights-summary li::before {
        content: '•';
        color: var(--primary-color);
        margin-right: 0.5rem;
        font-weight: bold;
    }
`;
document.head.appendChild(style);