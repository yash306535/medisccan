import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  Bell,
  Brain,
  Check,
  ChevronDown,
  CloudUpload,
  Cpu,
  Database,
  Download,
  Eye,
  FileText,
  Filter,
  HeartPulse,
  KeyRound,
  LayoutDashboard,
  LineChart,
  Search,
  Settings,
  Share2,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Star,
  Upload,
  Zap
} from 'lucide-react';
import './styles.css';

const scanImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Chest_Xray_PA_3-8-2010.png/800px-Chest_Xray_PA_3-8-2010.png';

const cx = (...classes) => classes.filter(Boolean).join(' ');

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const jitter = (amount) => (Math.random() - 0.5) * amount;
const pad = (value) => String(value).padStart(2, '0');
const timeStamp = (date = new Date()) => `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

function useLiveDashboard() {
  const initialSparks = {
    scans: [8, 12, 10, 16, 18, 14, 20, 23, 18, 25, 22, 27, 24, 29, 26, 31, 28, 32, 30, 34],
    inference: [25, 22, 24, 20, 18, 21, 16, 14, 18, 13, 12, 15, 10, 12, 8, 11, 7, 9, 6, 8],
    alerts: [5, 8, 7, 10, 9, 11, 8, 14, 12, 16, 10, 13, 11, 18, 15, 20, 14, 17, 13, 16],
    uptime: [28, 29, 28, 30, 29, 31, 30, 31, 30, 32, 31, 32, 31, 33, 32, 33, 32, 34, 33, 34]
  };
  const findings = [
    ['#06b6d4', 'Pleural Effusion', 'High', 'rose'],
    ['#10b981', 'Normal Chest Study', 'Low', 'emerald'],
    ['#f59e0b', 'Early Pneumonia', 'Medium', 'amber'],
    ['#f43f5e', 'Pneumothorax', 'High', 'rose'],
    ['#8b5cf6', 'Mass Segmentation', 'Medium', 'amber'],
    ['#10b981', 'No Acute Finding', 'Low', 'emerald'],
    ['#f59e0b', 'Cardiomegaly', 'Medium', 'amber'],
    ['#06b6d4', 'Follow-up CT Ready', 'Low', 'emerald']
  ];
  const [metrics, setMetrics] = React.useState({
    scans: 1247,
    inference: 423,
    alerts: 3,
    uptime: 99.8,
    temp: 67,
    vram: 18.4,
    compute: 94,
    power: 380,
    high: 18,
    medium: 34
  });
  const [sparks, setSparks] = React.useState(initialSparks);
  const [events, setEvents] = React.useState(() => findings.map((item, index) => ({
    id: `event-${index}`,
    color: item[0],
    patient: `PT-${[4821, 9134, 7742, 2388, 6540, 1185, 5207, 8462][index]}`,
    finding: item[1],
    risk: item[2],
    riskColor: item[3],
    createdAt: Date.now() - index * 142000
  })));

  React.useEffect(() => {
    const timer = setInterval(() => {
      setMetrics((current) => {
        const nextScans = current.scans + (Math.random() > 0.36 ? 1 : 0);
        const inference = Math.round(clamp(current.inference + jitter(28), 392, 458));
        const compute = Math.round(clamp(current.compute + jitter(8), 84, 99));
        const temp = Math.round(clamp(current.temp + jitter(3.2) + (compute > 95 ? 0.4 : -0.1), 62, 73));
        const vram = Number(clamp(current.vram + jitter(0.55), 17.4, 20.2).toFixed(1));
        const power = Math.round(clamp(current.power + jitter(26), 348, 414));
        const high = Math.round(clamp(current.high + jitter(1.8), 16, 21));
        const medium = Math.round(clamp(current.medium + jitter(2), 31, 37));
        return {
          ...current,
          scans: nextScans,
          inference,
          alerts: Math.random() > 0.92 ? clamp(current.alerts + 1, 3, 6) : current.alerts,
          uptime: Number(clamp(current.uptime + jitter(0.04), 99.72, 99.92).toFixed(2)),
          temp,
          vram,
          compute,
          power,
          high,
          medium
        };
      });
      setSparks((current) => ({
        scans: [...current.scans.slice(1), Math.round(clamp(current.scans.at(-1) + jitter(7), 10, 34))],
        inference: [...current.inference.slice(1), Math.round(clamp(current.inference.at(-1) + jitter(5), 6, 31))],
        alerts: [...current.alerts.slice(1), Math.round(clamp(current.alerts.at(-1) + jitter(5), 4, 22))],
        uptime: [...current.uptime.slice(1), Math.round(clamp(31 + jitter(4), 27, 34))]
      }));
      if (Math.random() > 0.54) {
        const item = findings[Math.floor(Math.random() * findings.length)];
        setEvents((current) => [{
          id: crypto.randomUUID(),
          color: item[0],
          patient: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
          finding: item[1],
          risk: item[2],
          riskColor: item[3],
          createdAt: Date.now()
        }, ...current].slice(0, 8));
      }
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const ageLabel = (createdAt) => {
    const seconds = Math.max(0, Math.round((Date.now() - createdAt) / 1000));
    if (seconds < 60) return `${seconds}s ago`;
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s ago`;
  };

  return {
    metrics,
    sparks,
    events: events.map((event) => {
      const age = ageLabel(event.createdAt);
      return { ...event, 1: event.patient, 2: event.finding, 3: age, 4: event.risk, 5: event.riskColor, age };
    }),
    risk: {
      high: metrics.high,
      medium: metrics.medium,
      low: 100 - metrics.high - metrics.medium
    }
  };
}

function Sparkline({ color, points }) {
  const polyline = points.map((value, index) => `${index * 8},${34 - value}`).join(' ');
  return (
    <svg viewBox="0 0 152 42" className="h-12 w-full overflow-visible">
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" x2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.1" />
          <stop offset="100%" stopColor={color} stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <polyline points={polyline} fill="none" stroke={`url(#spark-${color.replace('#', '')})`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((value, index) => <circle key={index} cx={index * 8} cy={34 - value} r="1.5" fill={color} opacity={index % 3 === 0 ? 0.6 : 0} />)}
    </svg>
  );
}

function DonutChart({ total = 1247, risk = { high: 18, medium: 34, low: 48 } }) {
  const segments = [
    { label: 'High', value: risk.high, color: '#f43f5e', offset: 0 },
    { label: 'Medium', value: risk.medium, color: '#f59e0b', offset: -risk.high },
    { label: 'Low', value: risk.low, color: '#10b981', offset: -(risk.high + risk.medium) }
  ];
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 220 220" className="h-64 w-64">
        <circle cx="110" cy="110" r="78" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="28" />
        {segments.map((segment) => (
          <circle key={segment.label} cx="110" cy="110" r="78" fill="none" stroke={segment.color} strokeWidth="28" strokeDasharray={`${segment.value} ${100 - segment.value}`} strokeDashoffset={segment.offset} pathLength="100" strokeLinecap="round" transform="rotate(-90 110 110)" />
        ))}
        <text x="110" y="104" textAnchor="middle" className="fill-white text-[24px] font-bold">{total.toLocaleString()}</text>
        <text x="110" y="128" textAnchor="middle" className="fill-slate-400 text-[13px]">scans</text>
      </svg>
      <div className="grid w-full gap-3">
        {segments.map((segment) => (
          <div key={segment.label} className="flex items-center justify-between rounded-md border border-white/5 bg-white/[0.03] px-3 py-2">
            <span className="flex items-center gap-2 text-sm text-slate-300"><span className="h-3 w-3 rounded-sm" style={{ background: segment.color }} />{segment.label}</span>
            <span className="font-semibold text-white">{segment.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Gauge({ label, value, unit, color, rotation }) {
  return (
    <div className="relative rounded-lg border border-white/5 bg-[#020817]/60 p-4">
      <svg viewBox="0 0 180 112" className="mx-auto h-28 w-full">
        <path d="M 28 92 A 62 62 0 0 1 152 92" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round" />
        <path d="M 28 92 A 62 62 0 0 1 152 92" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${rotation} 100`} pathLength="100" style={{ transition: 'stroke-dasharray 700ms ease' }} />
        <line x1="90" y1="92" x2="90" y2="43" stroke="white" strokeWidth="3" strokeLinecap="round" transform={`rotate(${rotation * 1.8 - 90} 90 92)`} style={{ transition: 'transform 700ms ease' }} />
        <circle cx="90" cy="92" r="6" fill={color} />
        <path d="M32 92H148M43 70H137M65 48H115" stroke="rgba(255,255,255,0.04)" />
      </svg>
      <div className="text-center">
        <div className="text-2xl font-bold text-white">{value}<span className="text-base text-slate-400">{unit}</span></div>
        <div className="text-sm text-slate-400">{label}</div>
      </div>
    </div>
  );
}

function Card({ children, className }) {
  return <div className={cx('glass-card rounded-lg border p-5', className)}>{children}</div>;
}

function Badge({ children, color = 'cyan' }) {
  const colors = {
    cyan: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-200',
    emerald: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
    rose: 'border-rose-400/30 bg-rose-400/10 text-rose-200',
    amber: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
    violet: 'border-violet-400/30 bg-violet-400/10 text-violet-200',
    slate: 'border-slate-500/30 bg-slate-500/10 text-slate-300'
  };
  return <span className={cx('rounded-full border px-2.5 py-1 text-xs font-semibold', colors[color])}>{children}</span>;
}

function Dashboard() {
  const { metrics, sparks, events: liveEvents, risk } = useLiveDashboard();
  const liveStats = [
    ['Scans Today', metrics.scans.toLocaleString(), `+${Math.max(8, Math.round((metrics.scans - 1134) / 9))}%`, '#06b6d4', sparks.scans],
    ['Avg Inference', `${metrics.inference}ms`, metrics.inference < 420 ? 'faster' : 'stable', '#10b981', sparks.inference],
    ['Critical Alerts', String(metrics.alerts), metrics.alerts > 3 ? 'active triage' : 'triaged', '#f43f5e', sparks.alerts],
    ['GPU Uptime', `${metrics.uptime}%`, 'live', '#8b5cf6', sparks.uptime]
  ];
  const stats = [
    ['Scans Today', '1,247', '↑12%', '#06b6d4', [8, 12, 10, 16, 18, 14, 20, 23, 18, 25, 22, 27, 24, 29, 26, 31, 28, 32, 30, 34]],
    ['Avg Inference', '423ms', '↑faster', '#10b981', [25, 22, 24, 20, 18, 21, 16, 14, 18, 13, 12, 15, 10, 12, 8, 11, 7, 9, 6, 8]],
    ['Critical Alerts', '3', 'triaged', '#f43f5e', [5, 8, 7, 10, 9, 11, 8, 14, 12, 16, 10, 13, 11, 18, 15, 20, 14, 17, 13, 16]],
    ['GPU Uptime', '99.8%', 'stable', '#8b5cf6', [28, 29, 28, 30, 29, 31, 30, 31, 30, 32, 31, 32, 31, 33, 32, 33, 32, 34, 33, 34]]
  ];
  const events = [
    ['#06b6d4', 'PT-4821', 'Pleural Effusion', '14:22:11', 'High', 'rose'],
    ['#10b981', 'PT-9134', 'Normal Chest Study', '14:20:48', 'Low', 'emerald'],
    ['#f59e0b', 'PT-7742', 'Early Pneumonia', '14:17:09', 'Medium', 'amber'],
    ['#f43f5e', 'PT-2388', 'Pneumothorax', '14:15:31', 'High', 'rose'],
    ['#8b5cf6', 'PT-6540', 'Mass Segmentation', '14:12:06', 'Medium', 'amber'],
    ['#10b981', 'PT-1185', 'No Acute Finding', '14:09:44', 'Low', 'emerald'],
    ['#f59e0b', 'PT-5207', 'Cardiomegaly', '14:05:28', 'Medium', 'amber'],
    ['#06b6d4', 'PT-8462', 'Follow-up CT Ready', '14:01:12', 'Low', 'emerald']
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-4">
        {liveStats.map(([label, value, change, color, points]) => (
          <Card key={label} className="overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400">{label}</p>
                <h2 className="mt-2 text-3xl font-bold text-white">{value}</h2>
              </div>
              <span className="text-sm font-semibold" style={{ color }}>{change}</span>
            </div>
            <div className="mt-3"><Sparkline color={color} points={points} /></div>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card className="min-h-[420px]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Live Activity Feed</h2>
            <Badge color="rose"><span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-rose-400" />Live</Badge>
          </div>
          <div className="max-h-[340px] overflow-y-auto pr-2">
            {liveEvents.map((event, index) => (
              <div key={event.id} className={cx('grid grid-cols-[16px_1fr_auto] items-center gap-3 rounded-md px-3 py-3 transition hover:bg-cyan-400/5', index % 2 ? 'bg-white/[0.025]' : '')}>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: event.color, boxShadow: `0 0 16px ${event.color}` }} />
                <div>
                  <p className="font-semibold text-white">{event[1]} <span className="font-normal text-slate-400">· {event[2]}</span></p>
                  <p className="text-xs text-slate-500">{event[3]}</p>
                </div>
                <Badge color={event[5]}>{event[4]}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-2 text-xl font-bold text-white">Risk Distribution</h2>
          <DonutChart total={metrics.scans} risk={risk} />
        </Card>
      </div>
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative">
          <div className="mb-5 flex items-center gap-3">
            <Cpu className="text-orange-300" />
            <h2 className="text-xl font-bold text-white">AMD MI300X Performance Monitor</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <Gauge label="GPU Temp" value={metrics.temp} unit="°C" color="#06b6d4" rotation={metrics.temp} />
            <Gauge label="VRAM Used" value={`${metrics.vram}/32`} unit="GB" color="#8b5cf6" rotation={Math.round((metrics.vram / 32) * 100)} />
            <Gauge label="Compute" value={metrics.compute} unit="%" color="#10b981" rotation={metrics.compute} />
            <Gauge label="Power Draw" value={metrics.power} unit="W" color="#f59e0b" rotation={Math.round((metrics.power / 500) * 100)} />
          </div>
        </div>
      </Card>
    </div>
  );
}

function AgentCard({ number, name, desc, status, detail, color, filled, active }) {
  return (
    <Card className={cx('relative overflow-hidden', active && 'agent-active')}>
      <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300">{number}</div>
      <h3 className="pr-20 text-xl font-bold text-white">{name}</h3>
      <p className="mt-1 text-sm text-slate-400">{desc}</p>
      <div className="mt-5 flex items-center gap-3">
        <span className={cx('flex h-9 w-9 items-center justify-center rounded-full', active ? 'animate-pulse bg-cyan-400/15 text-cyan-200' : 'bg-white/5 text-slate-300')}>
          {status === 'completed' ? <Check size={18} /> : status === 'queued' ? <Database size={18} /> : <Brain size={18} />}
        </span>
        <div>
          <p className="font-semibold capitalize" style={{ color }}>{status}</p>
          <p className="text-sm text-slate-400">{detail}</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-5 gap-2">
        {[0, 1, 2, 3, 4].map((segment) => <span key={segment} className={cx('h-2 rounded-full bg-slate-700', segment < filled && 'progress-on')} style={segment < filled ? { background: color, boxShadow: `0 0 14px ${color}` } : {}} />)}
      </div>
      <div className="mt-5 flex gap-2">
        <Badge color={color === '#10b981' ? 'emerald' : color === '#06b6d4' ? 'cyan' : 'slate'}>{name.includes('Report') ? 'LLaMA 3' : 'BiomedCLIP'}</Badge>
        <Badge color="violet">AMD ROCm</Badge>
      </div>
    </Card>
  );
}

function Scan() {
  const [sequence, setSequence] = React.useState(1);
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => setTick((value) => value + 1), 420);
    return () => clearInterval(timer);
  }, []);
  const analyze = () => {
    setSequence(0);
    setTimeout(() => setSequence(1), 600);
    setTimeout(() => setSequence(2), 1700);
    setTimeout(() => setSequence(3), 3200);
  };
  const activeSegments = (tick % 5) + 1;
  const intakeMs = 8 + (tick % 5);
  const detectorMs = 286 + ((tick * 17) % 96);
  const reportMs = 560 + ((tick * 29) % 190);
  const confidence = (93.6 + (tick % 7) / 10).toFixed(1);
  const clock = timeStamp();
  const agents = [
    { number: '01', name: 'Intake & Preprocessing', desc: 'DICOM ingestion, normalization, artifact cleanup', status: sequence >= 1 ? 'completed' : 'active', detail: sequence >= 1 ? 'Normalized 512x512 · DICOM parsed · 11ms' : 'Parsing metadata · 8ms', color: sequence >= 1 ? '#10b981' : '#06b6d4', filled: sequence >= 1 ? 5 : 3, active: sequence === 0 },
    { number: '02', name: 'Pathology Detector', desc: 'Multi-label pathology detection and saliency mapping', status: sequence >= 2 ? 'completed' : sequence === 1 ? 'active' : 'queued', detail: sequence >= 2 ? 'Inference complete · 389ms · 94.2% confidence' : sequence === 1 ? 'Running BiomedCLIP inference on MI300X · 312ms' : 'Awaiting preprocessed tensor', color: sequence === 1 ? '#06b6d4' : sequence >= 2 ? '#10b981' : '#64748b', filled: sequence >= 2 ? 5 : sequence === 1 ? 4 : 0, active: sequence === 1 },
    { number: '03', name: 'Clinical Report Generator', desc: 'Structured impression, recommendation, handoff summary', status: sequence >= 3 ? 'completed' : sequence === 2 ? 'active' : 'queued', detail: sequence >= 3 ? 'Report drafted · radiologist review queued' : sequence === 2 ? 'Synthesizing LLaMA 3 clinical report · 642ms' : 'LLaMA 3 · Awaiting upstream', color: sequence === 2 ? '#06b6d4' : sequence >= 3 ? '#10b981' : '#64748b', filled: sequence >= 3 ? 5 : sequence === 2 ? 3 : 0, active: sequence === 2 }
  ];
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <div className="dropzone flex min-h-[260px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-cyan-400/50 bg-cyan-400/[0.03] p-8 text-center">
          <CloudUpload className="mb-4 h-12 w-12 text-cyan-300" />
          <h2 className="text-2xl font-bold text-white">Drop medical scan</h2>
          <p className="mt-2 text-slate-400">X-Ray · MRI · CT Scan · Ultrasound</p>
        </div>
        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-slate-300">Last uploaded</p>
          <img src={scanImage} className="h-72 w-full rounded-lg border border-cyan-400/40 object-cover shadow-[0_0_34px_rgba(6,182,212,0.22)]" />
        </div>
        <div className="mt-5 grid grid-cols-4 gap-2">
          {['X-Ray', 'MRI', 'CT', 'US'].map((type, index) => <button key={type} className={cx('rounded-full border px-4 py-2 text-sm font-semibold transition', index === 0 ? 'border-cyan-300 bg-cyan-400 text-[#020817]' : 'border-cyan-400/30 text-cyan-200 hover:bg-cyan-400/10')}>{type}</button>)}
        </div>
        <button onClick={analyze} className="shimmer mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-4 font-bold uppercase tracking-wide text-white transition hover:scale-[1.01]">
          <Zap size={20} /> Analyze on AMD MI300X
        </button>
      </Card>
      <div className="space-y-4">
        {agents.map((agent, index) => {
          const liveAgent = [
            { detail: sequence >= 1 ? `Normalized 512x512 · DICOM parsed · ${intakeMs + 3}ms` : `Parsing metadata · ${intakeMs}ms`, filled: sequence >= 1 ? 5 : activeSegments },
            { detail: sequence >= 2 ? `Inference complete · ${detectorMs + 34}ms · ${confidence}% confidence` : sequence === 1 ? `Running BiomedCLIP inference on MI300X · ${detectorMs}ms` : 'Awaiting preprocessed tensor', filled: sequence >= 2 ? 5 : sequence === 1 ? activeSegments : 0 },
            { detail: sequence >= 3 ? 'Report drafted · radiologist review queued' : sequence === 2 ? `Synthesizing LLaMA 3 clinical report · ${reportMs}ms` : 'LLaMA 3 · Awaiting upstream', filled: sequence >= 3 ? 5 : sequence === 2 ? activeSegments : 0 }
          ][index];
          return <AgentCard key={agent.number} {...agent} {...liveAgent} />;
        })}
        <div className="rounded-lg border border-emerald-400/15 bg-black/50 p-4 font-mono text-sm text-emerald-300 shadow-inner">
          {[`[${clock}] ROCm device detected: AMD Instinct MI300X`, `[${clock}] Allocated tensor cache: ${(18.2 + (tick % 9) / 10).toFixed(1)}GB HBM3`, `[${clock}] DICOM tags parsed and PHI scrubbed`, `[${clock}] BiomedCLIP encoder warmed on HIP stream ${tick % 4}`, `[${clock}] Saliency heatmap generated at 512x512`, `[${clock}] Clinical summary ${sequence >= 3 ? 'ready for review' : 'queued for review'}`].map((line) => <p key={line}>{line}</p>)}
        </div>
      </div>
    </div>
  );
}

function Reports() {
  const rows = [
    ['PT-4821', 'Chest X-Ray', 'Pleural Effusion', '94%', 'High', 'May 10, 2026', 'rose'],
    ['PT-9134', 'Brain MRI', 'Normal', '97%', 'Low', 'May 10, 2026', 'emerald'],
    ['PT-7742', 'Chest CT', 'Pneumonia Pattern', '86%', 'Medium', 'May 10, 2026', 'amber'],
    ['PT-2388', 'Chest X-Ray', 'Pneumothorax', '91%', 'High', 'May 09, 2026', 'rose'],
    ['PT-6540', 'Brain MRI', 'Glioblastoma', '89%', 'Critical', 'May 09, 2026', 'rose'],
    ['PT-1185', 'Ultrasound', 'Benign Cyst', '78%', 'Low', 'May 08, 2026', 'emerald'],
    ['PT-5207', 'Cardiac CT', 'Cardiomegaly', '82%', 'Medium', 'May 08, 2026', 'amber'],
    ['PT-8462', 'Spine MRI', 'Disc Herniation', '71%', 'Medium', 'May 07, 2026', 'amber']
  ];
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
      <div className="space-y-5">
        <div className="flex flex-wrap gap-3">
          <div className="flex min-w-[280px] flex-1 items-center gap-3 rounded-lg border border-cyan-400/15 bg-[#0d1526]/80 px-4 py-3"><Search size={18} className="text-cyan-300" /><input className="w-full bg-transparent text-white outline-none placeholder:text-slate-500" placeholder="Search patient, finding, scan type..." /></div>
          {['All', 'Critical', 'High', 'Medium', 'Low', 'Today'].map((filter, index) => <button key={filter} className={cx('rounded-full border px-4 py-2 text-sm font-semibold transition', index === 0 ? 'border-cyan-300 bg-cyan-400 text-[#020817]' : 'border-cyan-400/20 text-slate-300 hover:text-cyan-200')}>{filter}</button>)}
        </div>
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[880px] text-left">
            <thead className="border-b border-cyan-400/10 text-xs uppercase text-slate-400">
              <tr>{['Patient ID', 'Scan Type', 'Finding', 'Confidence', 'Risk', 'Date', 'Action'].map((head) => <th key={head} className="px-4 py-4">{head} <ChevronDown className="inline h-3 w-3" /></th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row[0]} className={cx('border-b border-white/5 transition hover:bg-cyan-400/5', index % 2 ? 'bg-white/[0.02]' : '')}>
                  {row.slice(0, 4).map((cell) => <td key={cell} className="px-4 py-4 text-sm text-slate-200">{cell}</td>)}
                  <td className="px-4 py-4"><Badge color={row[6]}>{row[4]}</Badge></td>
                  <td className="px-4 py-4 text-sm text-slate-300">{row[5]}</td>
                  <td className="px-4 py-4"><button className="rounded-md border border-cyan-400/40 px-3 py-1.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/10">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <div className="text-center text-sm text-slate-400">Page 1 of 12 · 142 reports</div>
      </div>
      <Card>
        <img src={scanImage} className="h-40 w-full rounded-md border border-cyan-400/20 object-cover" />
        <div className="mt-4 border-b border-white/10 pb-4">
          <h3 className="font-bold text-white">Selected Report</h3>
          <p className="text-sm text-slate-400">PT-4821 · Female · 54 · Chest X-Ray</p>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
            <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <circle cx="40" cy="40" r="30" fill="none" stroke="#f43f5e" strokeWidth="8" strokeDasharray="177 188" strokeLinecap="round" />
          </svg>
          <div><p className="text-lg font-bold text-white">Pleural Effusion</p><p className="text-rose-200">94% confidence</p></div>
        </div>
        <pre className="mt-4 whitespace-pre-wrap rounded-md border border-white/10 bg-black/30 p-3 text-xs leading-5 text-slate-300">Impression: Moderate left pleural effusion with basal opacity. No pneumothorax. Recommend clinical correlation and follow-up imaging after intervention.</pre>
        <div className="mt-4 grid gap-2">
          <button className="flex items-center justify-center gap-2 rounded-md bg-cyan-400 px-3 py-2 font-semibold text-[#020817]"><Download size={16} /> Download PDF</button>
          <button className="flex items-center justify-center gap-2 rounded-md border border-cyan-400/35 px-3 py-2 font-semibold text-cyan-200"><Share2 size={16} /> Share with Doctor</button>
        </div>
      </Card>
    </div>
  );
}

function Analytics() {
  const path1 = 'M40 220 C90 180 110 210 150 165 C190 120 220 150 260 110 C310 60 350 120 395 88 C450 50 500 95 548 70 C590 48 625 62 660 44';
  const path2 = 'M40 245 C100 230 130 250 170 220 C210 190 240 225 290 205 C345 175 380 210 430 188 C480 160 520 185 570 150 C610 130 635 144 660 118';
  const path3 = 'M40 145 C90 130 120 155 165 120 C205 92 245 135 285 98 C330 65 380 110 420 76 C465 55 500 84 548 58 C590 38 625 48 660 34';
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <div className="flex gap-2">{['Today', '7D', '30D', '90D'].map((p) => <button key={p} className={cx('rounded-full border px-4 py-2 text-sm font-bold', p === '30D' ? 'border-cyan-300 bg-cyan-400 text-[#020817]' : 'border-white/10 text-slate-300')}>{p}</button>)}</div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {['Scan Volume +18.4%', 'Critical Triage -7.2%', 'Confidence +4.9%'].map((metric, index) => <Card key={metric}><p className="text-sm text-slate-400">30 day comparison</p><h2 className="mt-2 text-2xl font-bold text-white">{metric}</h2><p className={cx('mt-2 text-sm font-semibold', index === 1 ? 'text-emerald-300' : 'text-cyan-300')}>{index === 1 ? '↓ fewer escalations' : '↑ positive trend'}</p></Card>)}
      </div>
      <Card>
        <svg viewBox="0 0 720 330" className="h-[330px] w-full">
          {[60, 105, 150, 195, 240].map((y) => <line key={y} x1="40" y1={y} x2="680" y2={y} stroke="rgba(255,255,255,0.05)" strokeDasharray="6 8" />)}
          {[40, 145, 250, 355, 460, 565, 670].map((x, i) => <text key={x} x={x} y="300" fill="#64748b" fontSize="12">D{i * 5 + 1}</text>)}
          {[50, 100, 150, 200, 250].map((v, i) => <text key={v} x="8" y={260 - i * 45} fill="#64748b" fontSize="12">{v}</text>)}
          <path d={path1} fill="none" stroke="#06b6d4" strokeWidth="4" />
          <path d={path2} fill="none" stroke="#f43f5e" strokeWidth="3" />
          <path d={path3} fill="none" stroke="#8b5cf6" strokeWidth="3" />
          <g transform="translate(505 70)"><rect width="130" height="62" rx="6" fill="#0d1526" stroke="rgba(6,182,212,.25)" /><text x="12" y="24" fill="#fff" fontSize="13">Day 22</text><text x="12" y="46" fill="#06b6d4" fontSize="12">1,438 scans</text></g>
        </svg>
        <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-300">{[['#06b6d4', 'Total Scans'], ['#f43f5e', 'Critical Cases'], ['#8b5cf6', 'Avg Confidence']].map(([c, l]) => <span key={l} className="flex items-center gap-2"><span className="h-3 w-3" style={{ background: c }} />{l}</span>)}</div>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card><h2 className="mb-4 text-xl font-bold text-white">Top Findings This Month</h2><svg viewBox="0 0 520 290" className="h-72 w-full">{['Pleural Effusion', 'Pneumonia', 'Normal', 'Cardiomegaly', 'Pneumothorax', 'Nodule', 'Fracture', 'Edema'].map((name, i) => <g key={name} transform={`translate(0 ${i * 34})`}><text x="0" y="20" fill="#cbd5e1" fontSize="12">{name}</text><rect x="140" y="7" width={(8 - i) * 38} height="16" rx="4" fill="url(#barGrad)" /><text x="465" y="20" fill="#fff" fontSize="12">{32 - i * 3}%</text></g>)}<defs><linearGradient id="barGrad"><stop stopColor="#06b6d4" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs></svg></Card>
        <Card><h2 className="mb-4 text-xl font-bold text-white">Model Performance</h2><div className="space-y-3">{[['BiomedCLIP', '94.2%', '423ms', 5], ['LLaMA-3', '91.8%', '812ms', 4], ['DINO-v2', '89.6%', '366ms', 4], ['Segment Anything', '92.4%', '588ms', 5]].map(([m, a, s, stars]) => <div key={m} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 rounded-md bg-white/[0.03] p-3"><span className="font-semibold text-white">{m}</span><span className="text-slate-300">{a} · {s}</span><span>{[0,1,2,3,4].map(i => <Star key={i} className={cx('inline h-4 w-4', i < stars ? 'fill-amber-300 text-amber-300' : 'text-slate-600')} />)}</span></div>)}</div></Card>
      </div>
      <Card><h2 className="mb-4 text-xl font-bold text-white">AMD Hardware Utilization Over Time</h2><svg viewBox="0 0 760 170" className="h-44 w-full"><path d="M20 130 C80 70 110 105 160 62 C220 18 260 82 315 42 C370 6 420 76 480 34 C540 12 580 68 640 38 C695 18 720 44 740 26 L740 150 L20 150 Z" fill="rgba(6,182,212,.2)" /><path d="M20 130 C80 70 110 105 160 62 C220 18 260 82 315 42 C370 6 420 76 480 34 C540 12 580 68 640 38 C695 18 720 44 740 26" fill="none" stroke="#06b6d4" strokeWidth="4" /></svg></Card>
    </div>
  );
}

function Toggle({ on = true }) {
  return <button className={cx('h-6 w-11 rounded-full p-1 transition', on ? 'bg-cyan-400' : 'bg-slate-700')}><span className={cx('block h-4 w-4 rounded-full bg-white transition', on && 'translate-x-5')} /></button>;
}

function SettingsScreen() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
      <div className="space-y-6">
        <Card><h2 className="mb-4 text-xl font-bold text-white">Model Configuration</h2><div className="grid gap-4 md:grid-cols-2"><label className="text-sm text-slate-300">Vision Model<select className="mt-2 w-full rounded-md border border-cyan-400/20 bg-[#020817] p-3 text-white"><option>BiomedCLIP</option></select></label><label className="text-sm text-slate-300">Language Model<select className="mt-2 w-full rounded-md border border-cyan-400/20 bg-[#020817] p-3 text-white"><option>LLaMA-3-8B</option></select></label></div><div className="mt-5"><div className="mb-2 flex justify-between text-sm text-slate-300"><span>Confidence Threshold</span><span>75%</span></div><input type="range" defaultValue="75" className="accent-cyan-400 w-full" /></div>{['Auto-Report Generation', 'Critical Alerts', 'DICOM Support'].map(t => <div key={t} className="mt-4 flex items-center justify-between rounded-md bg-white/[0.03] p-3 text-white">{t}<Toggle /></div>)}</Card>
        <Card><h2 className="mb-4 text-xl font-bold text-white">AMD Hardware Settings</h2><div className="flex items-center gap-3 rounded-md border border-orange-400/20 bg-orange-400/5 p-4"><Cpu className="text-orange-300" /><div><p className="font-bold text-white">AMD Instinct MI300X</p><Badge color="amber">ROCm 6.1</Badge></div></div>{['GPU Acceleration', 'Mixed Precision (FP16)', 'Multi-GPU'].map((t, i) => <div key={t} className="mt-4 flex items-center justify-between rounded-md bg-white/[0.03] p-3 text-white">{t}<Toggle on={i < 2} /></div>)}<button className="mt-5 rounded-md border border-cyan-400/40 px-4 py-2 font-semibold text-cyan-200">Run Benchmark</button></Card>
        <Card><h2 className="mb-4 text-xl font-bold text-white">Notifications</h2>{['Email alerts', 'Slack integration', 'Critical-only mode', 'Weekly digest'].map((t, i) => <div key={t} className="mb-3 flex items-center justify-between rounded-md bg-white/[0.03] p-3 text-white">{t}<Toggle on={i !== 1} /></div>)}</Card>
      </div>
      <div className="space-y-6">
        <Card><h2 className="mb-4 text-xl font-bold text-white">System Status</h2>{['ROCm Initialized', 'MI300X Online', 'Models Loaded (2/2)', 'API Connected', 'Storage 42% used', 'Last backup 2h ago'].map((s) => <div key={s} className="mb-3 flex items-center gap-3 rounded-md bg-emerald-400/[0.04] p-3 text-slate-200"><Check className="h-5 w-5 text-emerald-300" />{s}</div>)}</Card>
        <Card><h2 className="mb-4 text-xl font-bold text-white">API Keys</h2>{[['Groq', 'gsk_••••••••••••8f2a'], ['HuggingFace', 'hf_••••••••••••91bd'], ['AMD Cloud', 'amd_••••••••••••44ac']].map(([n, k]) => <div key={n} className="mb-3 grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border border-white/10 p-3"><KeyRound className="text-cyan-300" /><div><p className="font-semibold text-white">{n}</p><p className="text-sm text-slate-400">{k}</p></div><button className="rounded-md border border-cyan-400/30 px-3 py-1 text-sm text-cyan-200">Copy</button></div>)}<button className="mt-2 w-full rounded-md bg-cyan-400 px-4 py-3 font-bold text-[#020817]">+ Add New Key</button></Card>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = React.useState('Dashboard');
  const screens = { Dashboard: <Dashboard />, Scan: <Scan />, Reports: <Reports />, Analytics: <Analytics />, Settings: <SettingsScreen /> };
  const icons = { Dashboard: LayoutDashboard, Scan: Upload, Reports: FileText, Analytics: LineChart, Settings };
  return (
    <main className="mesh min-h-screen bg-[#020817] font-sans text-slate-100">
      <style>{`
        @keyframes meshDrift { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(2.5%, -2%, 0) scale(1.04); } }
        @keyframes dash { to { stroke-dashoffset: -100; } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .mesh:before { content:""; position:fixed; inset:-20%; pointer-events:none; background: radial-gradient(circle at 20% 20%, rgba(6,182,212,.05), transparent 32%), radial-gradient(circle at 80% 10%, rgba(139,92,246,.05), transparent 34%); animation: meshDrift 20s ease-in-out infinite; }
        .glass-card { border-color: rgba(6,182,212,.15); background: rgba(13,21,38,.8); backdrop-filter: blur(12px); box-shadow: 0 24px 80px rgba(0,0,0,.28); }
        .dropzone { background-image: linear-gradient(90deg, rgba(6,182,212,.8) 50%, transparent 50%), linear-gradient(90deg, rgba(6,182,212,.8) 50%, transparent 50%), linear-gradient(0deg, rgba(6,182,212,.8) 50%, transparent 50%), linear-gradient(0deg, rgba(6,182,212,.8) 50%, transparent 50%); background-size: 22px 2px, 22px 2px, 2px 22px, 2px 22px; background-position: 0 0, 0 100%, 0 0, 100% 0; background-repeat: repeat-x, repeat-x, repeat-y, repeat-y; animation: borderMove 8s linear infinite; }
        @keyframes borderMove { to { background-position: 88px 0, -88px 100%, 0 -88px, 100% 88px; } }
        .shimmer:hover { background-size: 200% auto; animation: shimmer 1.4s linear infinite; }
        .progress-on { animation: pulseGlow 1.2s ease-in-out infinite alternate; }
        @keyframes pulseGlow { from { opacity:.65 } to { opacity:1 } }
        .bg-grid { background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px); background-size: 28px 28px; }
        button, a, input, select { transition: all 200ms ease; }
      `}</style>
      <div className="relative z-10">
        <nav className="sticky top-0 z-20 border-b border-cyan-400/10 bg-[#020817]/85 px-5 py-4 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
            <button onClick={() => setActive('Dashboard')} className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10 shadow-[0_0_24px_rgba(6,182,212,.35)]"><HeartPulse className="text-cyan-300" /></span>
              <span className="text-xl font-bold text-white">MediScan <span className="text-cyan-300">AI</span></span>
            </button>
            <div className="hidden items-center gap-2 lg:flex">
              {Object.keys(screens).map((name) => {
                const Icon = icons[name];
                return <button key={name} onClick={() => setActive(name)} className={cx('relative flex items-center gap-2 px-4 py-3 text-sm font-semibold', active === name ? 'text-cyan-300' : 'text-slate-400 hover:text-white')}><Icon size={17} />{name}{active === name && <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-cyan-300" />}</button>;
              })}
            </div>
            <div className="flex items-center gap-3">
              <button className="relative rounded-lg border border-white/10 p-2 text-slate-300"><Bell size={18} /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" /></button>
              <span className="hidden rounded-full border border-orange-400/25 bg-orange-950/50 px-3 py-1.5 text-xs font-bold text-orange-200 sm:inline-flex">AMD MI300X</span>
              <span className="h-9 w-9 rounded-full bg-gradient-to-br from-cyan-300 to-violet-500" />
            </div>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto lg:hidden">{Object.keys(screens).map((name) => <button key={name} onClick={() => setActive(name)} className={cx('rounded-full border px-3 py-2 text-sm', active === name ? 'border-cyan-300 text-cyan-200' : 'border-white/10 text-slate-400')}>{name}</button>)}</div>
        </nav>
        <section className="mx-auto max-w-7xl px-5 py-6">{screens[active]}</section>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
