import { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  Layers, 
  Globe, 
  Database, 
  Box, 
  Activity, 
  Terminal, 
  Settings, 
  Bell,
  Search,
  ChevronRight,
  Cpu,
  HardDrive,
  Network,
  Cloud,
  Zap,
  Plus,
  ExternalLink,
  Shield,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

// Mock data for the dashboard
const LAYERS = [
  { id: 'infra', name: 'Infrastructure', icon: Box, description: 'Docker & Resource Management' },
  { id: 'network', name: 'Networking', icon: Globe, description: 'Traefik & Domain Routing' },
  { id: 'data', name: 'Data Layer', icon: Database, description: 'PostgreSQL & Redis' },
  { id: 'apps', name: 'Applications', icon: Layers, description: 'SaaS Instances' },
  { id: 'cicd', name: 'CI/CD', icon: Terminal, description: 'Automation Pipeline' },
  { id: 'monitor', name: 'Monitoring', icon: Activity, description: 'Performance & Alerts' },
];

export default function Dashboard() {
  const [activeLayer, setActiveLayer] = useState('infra');
  const [selectedTenant, setSelectedTenant] = useState<any>(null);

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-slate-200 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-[#0f0f0f] flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Cloud className="text-primary-foreground w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">CloudFactory</h1>
        </div>

        <ScrollArea className="flex-1 px-4">
          <div className="space-y-1 py-2">
            <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Platform Layers</p>
            {LAYERS.map((layer) => (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeLayer === layer.id 
                    ? 'bg-slate-800 text-white' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <layer.icon className={`w-4 h-4 ${activeLayer === layer.id ? 'text-primary' : ''}`} />
                {layer.name}
              </button>
            ))}
          </div>

          <Separator className="my-4 bg-slate-800" />

          <div className="space-y-1 py-2">
            <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">System</p>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-slate-400 hover:bg-slate-900 hover:text-slate-200">
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-slate-400 hover:bg-slate-900 hover:text-slate-200">
              <Bell className="w-4 h-4" />
              Notifications
              <Badge className="ml-auto bg-primary text-[10px] h-4 px-1">3</Badge>
            </button>
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-900/50">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">JD</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">John Doe</p>
              <p className="text-xs text-slate-500 truncate">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0a0a0a]">
        {/* Header */}
        <header className="h-16 border-bottom border-slate-800 bg-[#0f0f0f]/50 backdrop-blur-sm flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search resources, apps, logs..." 
                className="w-full bg-slate-900/50 border border-slate-800 rounded-md py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              System Online
            </div>
            <Button size="sm" className="gap-2">
              <Zap className="w-4 h-4" />
              Deploy App
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <ScrollArea className="flex-1 p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Page Title */}
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">
                  {LAYERS.find(l => l.id === activeLayer)?.name}
                </h2>
                <p className="text-slate-400 mt-1">
                  {LAYERS.find(l => l.id === activeLayer)?.description}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono text-slate-500">UPTIME: 99.99%</p>
                <p className="text-xs font-mono text-slate-500">REGION: US-EAST-1</p>
              </div>
            </div>

            {/* Layer Content */}
            {activeLayer === 'infra' && <InfrastructureView />}
            {activeLayer === 'network' && <NetworkingView />}
            {activeLayer === 'data' && <DataView />}
            {activeLayer === 'apps' && (
              <ApplicationsView 
                selectedTenant={selectedTenant} 
                onSelectTenant={setSelectedTenant} 
              />
            )}
            {activeLayer === 'cicd' && <CICDView />}
            {activeLayer === 'monitor' && <MonitoringView />}
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}

function InfrastructureView() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Cpu className="w-4 h-4 text-blue-400" />
            CPU Usage
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">42%</div>
          <Progress value={42} className="h-1.5 mt-3 bg-slate-800" />
          <p className="text-xs text-slate-500 mt-2">8 Cores Active / 16 Total</p>
        </CardContent>
      </Card>
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-purple-400" />
            Memory Usage
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">12.4 GB</div>
          <Progress value={78} className="h-1.5 mt-3 bg-slate-800" />
          <p className="text-xs text-slate-500 mt-2">78% of 16 GB Allocated</p>
        </CardContent>
      </Card>
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Box className="w-4 h-4 text-green-400" />
            Containers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">24 Running</div>
          <div className="flex gap-2 mt-3">
            <Badge variant="outline" className="text-[10px] border-green-500/50 text-green-500">22 Healthy</Badge>
            <Badge variant="outline" className="text-[10px] border-yellow-500/50 text-yellow-500">2 Warning</Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-3 bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle>Active Containers</CardTitle>
          <CardDescription>Real-time status of your Docker infrastructure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'traefik-proxy', status: 'running', cpu: '1.2%', mem: '124MB', uptime: '12d 4h' },
              { name: 'postgres-db', status: 'running', cpu: '4.5%', mem: '842MB', uptime: '12d 4h' },
              { name: 'redis-cache', status: 'running', cpu: '0.8%', mem: '64MB', uptime: '12d 4h' },
              { name: 'api-gateway', status: 'warning', cpu: '12.4%', mem: '1.2GB', uptime: '2h 15m' },
            ].map((container) => (
              <div key={container.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-950/50 border border-slate-800/50">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${container.status === 'running' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                  <div>
                    <p className="text-sm font-medium text-white">{container.name}</p>
                    <p className="text-xs text-slate-500 font-mono">{container.uptime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 text-xs font-mono">
                  <div className="text-right">
                    <p className="text-slate-500">CPU</p>
                    <p className="text-slate-300">{container.cpu}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-500">MEM</p>
                    <p className="text-slate-300">{container.mem}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-white">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function NetworkingView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-400" />
              Domain Routing
            </CardTitle>
            <CardDescription>Traefik dynamic configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { domain: 'app.cloudfactory.io', target: 'frontend-service', ssl: true },
              { domain: 'api.cloudfactory.io', target: 'api-service', ssl: true },
              { domain: 'admin.cloudfactory.io', target: 'admin-panel', ssl: true },
            ].map((route) => (
              <div key={route.domain} className="flex items-center justify-between p-3 rounded-lg bg-slate-950/50 border border-slate-800/50">
                <div>
                  <p className="text-sm font-medium text-white">{route.domain}</p>
                  <p className="text-xs text-slate-500">→ {route.target}</p>
                </div>
                {route.ssl && <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">SSL Active</Badge>}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="w-5 h-5 text-purple-400" />
              Traffic Overview
            </CardTitle>
            <CardDescription>Requests per second</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-full flex items-end gap-1">
              {Array.from({ length: 24 }).map((_, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-primary/40 rounded-t-sm hover:bg-primary transition-colors cursor-pointer"
                  style={{ height: `${Math.random() * 100}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-slate-500 font-mono">
              <span>24h ago</span>
              <span>Now</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DataView() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" />
              PostgreSQL Cluster
            </CardTitle>
            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Primary</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/50">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Connections</p>
              <p className="text-xl font-bold text-white">142 / 500</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/50">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Storage</p>
              <p className="text-xl font-bold text-white">42.8 GB</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-400">Database Health</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[98%]" />
              </div>
              <span className="text-xs font-mono text-slate-400">98%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-400" />
              Redis Cache
            </CardTitle>
            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Active</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/50">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Hit Rate</p>
              <p className="text-xl font-bold text-white">94.2%</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/50">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Keys</p>
              <p className="text-xl font-bold text-white">12.5k</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-400">Memory Fragmentation</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[12%]" />
              </div>
              <span className="text-xs font-mono text-slate-400">1.12</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ApplicationsView({ selectedTenant, onSelectTenant }: { selectedTenant: any, onSelectTenant: (t: any) => void }) {
  const tenants = [
    { id: 1, name: 'Acme Corp Portal', type: 'Enterprise', users: '1.2k', status: 'healthy', url: 'acme.saas.io', region: 'US-East', plan: 'Gold', dbSize: '12.4GB' },
    { id: 2, name: 'Global Logistics', type: 'Pro', users: '450', status: 'healthy', url: 'logistics.saas.io', region: 'EU-West', plan: 'Silver', dbSize: '4.2GB' },
    { id: 3, name: 'FinTech Dashboard', type: 'Enterprise', users: '8.4k', status: 'warning', url: 'fin.saas.io', region: 'US-West', plan: 'Platinum', dbSize: '84.1GB' },
    { id: 4, name: 'HealthSync', type: 'Basic', users: '120', status: 'healthy', url: 'health.saas.io', region: 'US-East', plan: 'Bronze', dbSize: '1.1GB' },
    { id: 5, name: 'EduTrack', type: 'Pro', users: '2.1k', status: 'healthy', url: 'edu.saas.io', region: 'AP-South', plan: 'Silver', dbSize: '8.7GB' },
  ];

  if (selectedTenant) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => onSelectTenant(null)} className="text-slate-400">
            <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
            Back to List
          </Button>
          <Separator orientation="vertical" className="h-4 bg-slate-800" />
          <h3 className="text-xl font-bold text-white">{selectedTenant.name}</h3>
          <Badge className="bg-primary/10 text-primary border-primary/20">{selectedTenant.type}</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase">Tenant Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Domain</span>
                <span className="text-white font-mono">{selectedTenant.url}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Region</span>
                <span className="text-white">{selectedTenant.region}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Plan</span>
                <span className="text-white">{selectedTenant.plan}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase">Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Active Users</span>
                <span className="text-white">{selectedTenant.users}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Database Size</span>
                <span className="text-white">{selectedTenant.dbSize}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Requests (24h)</span>
                <span className="text-white">42.1k</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase">Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-green-500">
                <Shield className="w-4 h-4" />
                WAF Protection Active
              </div>
              <div className="flex items-center gap-2 text-sm text-blue-400">
                <Globe className="w-4 h-4" />
                SSL/TLS v1.3
              </div>
              <Button size="sm" variant="outline" className="w-full mt-2 border-slate-800 text-xs">Manage Keys</Button>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { event: 'Configuration updated', time: '2h ago', user: 'Admin' },
                { event: 'Backup completed', time: '5h ago', user: 'System' },
                { event: 'New user invited', time: '1d ago', user: 'Manager' },
              ].map((log, i) => (
                <div key={i} className="flex items-center justify-between text-sm border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-slate-700" />
                    <span className="text-slate-300">{log.event}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-500 text-xs">{log.user}</span>
                    <span className="text-slate-500 text-xs font-mono">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button className="flex-1 gap-2">
            <ExternalLink className="w-4 h-4" />
            Open Application
          </Button>
          <Button variant="outline" className="flex-1 border-slate-800 text-slate-400">
            Scale Resources
          </Button>
          <Button variant="destructive" className="flex-1">
            Suspend Tenant
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Deployed SaaS Instances</h3>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="border-slate-800 text-slate-400">
            <Users className="w-4 h-4 mr-2" />
            Manage Groups
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            New Tenant
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tenants.map((app) => (
          <Card 
            key={app.name} 
            onClick={() => onSelectTenant(app)}
            className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all cursor-pointer group hover:-translate-y-1"
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Cloud className="w-5 h-5 text-slate-400 group-hover:text-white" />
                </div>
                <Badge variant="secondary" className="bg-slate-800 text-[10px]">{app.type}</Badge>
              </div>
              <CardTitle className="text-base mt-4">{app.name}</CardTitle>
              <CardDescription className="text-xs font-mono">{app.url}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${app.status === 'healthy' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                  <span className="text-xs text-slate-400 capitalize">{app.status}</span>
                </div>
                <span className="text-xs text-slate-500">{app.users} Users</span>
              </div>
            </CardContent>
          </Card>
        ))}
        <button className="border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center p-6 hover:bg-slate-900/50 hover:border-slate-700 transition-all group min-h-[180px]">
          <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-6 h-6 text-slate-500 group-hover:text-primary" />
          </div>
          <p className="text-sm font-medium text-slate-400 group-hover:text-white">Provision New Instance</p>
        </button>
      </div>
    </div>
  );
}

function CICDView() {
  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardHeader>
        <CardTitle>Deployment Pipeline</CardTitle>
        <CardDescription>GitHub Actions & GHCR Registry Integration</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {[
            { id: '#842', app: 'Core API', branch: 'main', status: 'success', time: '12m ago', author: 'youngslim' },
            { id: '#841', app: 'Frontend', branch: 'main', status: 'success', time: '45m ago', author: 'youngslim' },
            { id: '#840', app: 'Auth Service', branch: 'feat/oauth', status: 'failed', time: '2h ago', author: 'dev-team' },
            { id: '#839', app: 'Core API', branch: 'hotfix/db', status: 'success', time: '5h ago', author: 'youngslim' },
          ].map((job) => (
            <div key={job.id} className="flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  job.status === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                }`}>
                  {job.status === 'success' ? <ChevronRight className="w-5 h-5" /> : <Terminal className="w-5 h-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{job.app}</p>
                    <Badge variant="outline" className="text-[10px] py-0 h-4 border-slate-800 text-slate-500">{job.branch}</Badge>
                  </div>
                  <p className="text-xs text-slate-500">Build {job.id} by {job.author}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono text-slate-400">{job.time}</p>
                <p className={`text-[10px] uppercase font-bold tracking-widest ${
                  job.status === 'success' ? 'text-green-500' : 'text-red-500'
                }`}>{job.status}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-8 border-slate-800 text-slate-400 hover:text-white">
          Open GitHub Actions
        </Button>
      </CardContent>
    </Card>
  );
}

function MonitoringView() {
  const chartData = [
    { name: '00:00', load: 400, io: 240 },
    { name: '04:00', load: 300, io: 139 },
    { name: '08:00', load: 200, io: 980 },
    { name: '12:00', load: 278, io: 390 },
    { name: '16:00', load: 189, io: 480 },
    { name: '20:00', load: 239, io: 380 },
    { name: '23:59', load: 349, io: 430 },
  ];

  const barData = [
    { name: 'Acme', reqs: 4000 },
    { name: 'Global', reqs: 3000 },
    { name: 'FinTech', reqs: 2000 },
    { name: 'Health', reqs: 2780 },
    { name: 'Edu', reqs: 1890 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Requests', value: '1.2M', change: '+12%', color: 'text-blue-400' },
          { label: 'Avg Latency', value: '42ms', change: '-5%', color: 'text-green-400' },
          { label: 'Error Rate', value: '0.02%', change: '0%', color: 'text-slate-400' },
          { label: 'Active Users', value: '12.4k', change: '+18%', color: 'text-purple-400' },
        ].map((stat) => (
          <Card key={stat.label} className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <p className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <div className="flex items-end justify-between mt-1">
                <h4 className={`text-xl font-bold ${stat.color}`}>{stat.value}</h4>
                <span className="text-[10px] text-green-500 font-mono">{stat.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle>System Load (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorIO" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#64748b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLoad)" />
                  <Area type="monotone" dataKey="io" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorIO)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle>Requests by Tenant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#64748b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    cursor={{fill: '#1e293b'}}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  />
                  <Bar dataKey="reqs" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#6366f1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
