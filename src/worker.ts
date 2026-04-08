interface AnalyticsData {
  timestamp: string;
  vesselId: string;
  fuelConsumption: number;
  distanceTraveled: number;
  operationalHours: number;
  cost: number;
  performanceScore: number;
}

interface DashboardResponse {
  totalVessels: number;
  totalDistance: number;
  totalCost: number;
  avgPerformance: number;
  alerts: number;
  recentActivity: AnalyticsData[];
}

interface CostResponse {
  period: string;
  totalCost: number;
  costPerVessel: Record<string, number>;
  trend: number;
  breakdown: {
    fuel: number;
    maintenance: number;
    crew: number;
    other: number;
  };
}

interface PerformanceResponse {
  period: string;
  benchmarks: {
    fuelEfficiency: number;
    utilization: number;
    reliability: number;
  };
  vesselPerformance: Array<{
    vesselId: string;
    score: number;
    status: 'excellent' | 'good' | 'fair' | 'poor';
  }>;
  anomalies: Array<{
    vesselId: string;
    metric: string;
    deviation: number;
    timestamp: string;
  }>;
}

const STYLE = `
  :root {
    --dark: #0a0a0f;
    --accent: #4f46e5;
    --light: #f8fafc;
    --gray: #64748b;
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
  }
  
  body {
    background: var(--dark);
    color: var(--light);
    min-height: 100vh;
    padding: 2rem;
    line-height: 1.6;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  header {
    margin-bottom: 3rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #1e293b;
  }
  
  h1 {
    font-size: 2.5rem;
    background: linear-gradient(135deg, var(--accent), #7c3aed);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 0.5rem;
  }
  
  .subtitle {
    color: var(--gray);
    font-size: 1.1rem;
  }
  
  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
  }
  
  .feature-card {
    background: rgba(30, 41, 59, 0.4);
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 1.5rem;
    transition: transform 0.2s, border-color 0.2s;
  }
  
  .feature-card:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
  }
  
  .feature-card h3 {
    color: var(--accent);
    margin-bottom: 0.5rem;
    font-size: 1.2rem;
  }
  
  .endpoints {
    background: rgba(30, 41, 59, 0.6);
    border-radius: 12px;
    padding: 2rem;
    margin: 2rem 0;
  }
  
  .endpoint {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: rgba(15, 23, 42, 0.5);
    border-radius: 8px;
    margin-bottom: 1rem;
  }
  
  .method {
    background: var(--accent);
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 6px;
    font-weight: 600;
    font-size: 0.9rem;
  }
  
  .path {
    font-family: 'Monaco', 'Consolas', monospace;
    color: #cbd5e1;
  }
  
  footer {
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid #1e293b;
    text-align: center;
    color: var(--gray);
    font-size: 0.9rem;
  }
  
  .footer-links {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-top: 1rem;
  }
  
  .footer-links a {
    color: var(--accent);
    text-decoration: none;
    transition: opacity 0.2s;
  }
  
  .footer-links a:hover {
    opacity: 0.8;
  }
  
  @media (max-width: 768px) {
    body {
      padding: 1rem;
    }
    
    .features {
      grid-template-columns: 1fr;
    }
    
    .footer-links {
      flex-direction: column;
      gap: 0.5rem;
    }
  }
`;

const HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fleet Analytics Dashboard</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>${STYLE}</style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Fleet Analytics</h1>
            <p class="subtitle">Understand your fleet. Monitor usage patterns, track cost trends, optimize vessel performance, and measure growth metrics.</p>
        </header>
        
        <section class="features">
            <div class="feature-card">
                <h3>Usage Dashboards</h3>
                <p>Real-time monitoring of fleet utilization and operational patterns across all vessels.</p>
            </div>
            <div class="feature-card">
                <h3>Cost Trends</h3>
                <p>Track expenses per vessel with detailed breakdowns and predictive cost analysis.</p>
            </div>
            <div class="feature-card">
                <h3>Performance Benchmarks</h3>
                <p>Compare vessel efficiency against industry standards and historical data.</p>
            </div>
            <div class="feature-card">
                <h3>Growth Tracking</h3>
                <p>Monitor fleet expansion, utilization rates, and operational scaling metrics.</p>
            </div>
            <div class="feature-card">
                <h3>Anomaly Alerts</h3>
                <p>Automated detection of unusual patterns in fuel consumption, costs, and performance.</p>
            </div>
            <div class="feature-card">
                <h3>Exportable Reports</h3>
                <p>Generate comprehensive reports in multiple formats for stakeholders and regulators.</p>
            </div>
        </section>
        
        <section class="endpoints">
            <h2>API Endpoints</h2>
            <div class="endpoint">
                <span class="method">GET</span>
                <span class="path">/api/dashboard</span>
                <span>Fleet-wide overview and recent activity</span>
            </div>
            <div class="endpoint">
                <span class="method">GET</span>
                <span class="path">/api/costs</span>
                <span>Cost analysis and trends per vessel</span>
            </div>
            <div class="endpoint">
                <span class="method">GET</span>
                <span class="path">/api/performance</span>
                <span>Vessel performance metrics and benchmarks</span>
            </div>
            <div class="endpoint">
                <span class="method">GET</span>
                <span class="path">/health</span>
                <span>Service health check</span>
            </div>
        </section>
        
        <footer>
            <p>Fleet Analytics Platform v2.1</p>
            <div class="footer-links">
                <a href="/api/dashboard">Dashboard API</a>
                <a href="/api/costs">Costs API</a>
                <a href="/api/performance">Performance API</a>
                <a href="/health">Health Check</a>
            </div>
            <p style="margin-top: 1rem;">© ${new Date().getFullYear()} Fleet Analytics. All vessel data is encrypted and secure.</p>
        </footer>
    </div>
</body>
</html>
`;

const generateMockDashboard = (): DashboardResponse => ({
  totalVessels: 24,
  totalDistance: 125430,
  totalCost: 1850000,
  avgPerformance: 87.5,
  alerts: 3,
  recentActivity: [
    {
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      vesselId: "VSL-0421",
      fuelConsumption: 420,
      distanceTraveled: 85,
      operationalHours: 8,
      cost: 12500,
      performanceScore: 92
    },
    {
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      vesselId: "VSL-0815",
      fuelConsumption: 380,
      distanceTraveled: 72,
      operationalHours: 7.5,
      cost: 11800,
      performanceScore: 88
    }
  ]
});

const generateMockCosts = (): CostResponse => ({
  period: "current_month",
  totalCost: 1850000,
  costPerVessel: {
    "VSL-0421": 125000,
    "VSL-0815": 118000,
    "VSL-1567": 98000,
    "VSL-2042": 142000
  },
  trend: -2.4,
  breakdown: {
    fuel: 58,
    maintenance: 22,
    crew: 15,
    other: 5
  }
});

const generateMockPerformance = (): PerformanceResponse => ({
  period: "current_quarter",
  benchmarks: {
    fuelEfficiency: 85,
    utilization: 78,
    reliability: 92
  },
  vesselPerformance: [
    { vesselId: "VSL-0421", score: 92, status: "excellent" },
    { vesselId: "VSL-0815", score: 88, status: "good" },
    { vesselId: "VSL-1567", score: 76, status: "fair" },
    { vesselId: "VSL-2042", score: 94, status: "excellent" }
  ],
  anomalies: [
    {
      vesselId: "VSL-1567",
      metric: "fuel_consumption",
      deviation: 18.2,
      timestamp: new Date(Date.now() - 86400000).toISOString()
    }
  ]
});

const handleRequest = async (request: Request): Promise<Response> => {
  const url = new URL(request.url);
  const path = url.pathname;

  const headers = new Headers({
    "Content-Type": "application/json",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:;"
  });

  if (path === "/" || path === "/index.html") {
    return new Response(HTML, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "X-Frame-Options": "DENY",
        "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:;"
      }
    });
  }

  if (path === "/health") {
    return new Response(JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }), {
      headers,
      status: 200
    });
  }

  if (path === "/api/dashboard") {
    const data = generateMockDashboard();
    return new Response(JSON.stringify(data), { headers });
  }

  if (path === "/api/costs") {
    const data = generateMockCosts();
    return new Response(JSON.stringify(data), { headers });
  }

  if (path === "/api/performance") {
    const data = generateMockPerformance();
    return new Response(JSON.stringify(data), { headers });
  }

  return new Response(JSON.stringify({ error: "Not found" }), {
    headers,
    status: 404
  });
};

export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise<Response> {
    return handleRequest(request);
  }
};