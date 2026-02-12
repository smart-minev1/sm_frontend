export interface Mine {
  id: string;
  name: string;
  company: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  riskLevel: 'low' | 'medium' | 'high';
  activeAlerts: number;
  workers: number;
  sensorStatus: 'online' | 'offline' | 'warning';
  aiRiskScore: number;
}

export interface Sensor {
  id: string;
  mineId: string;
  type: 'gas' | 'vibration' | 'temperature' | 'humidity';
  value: number;
  unit: string;
  threshold: { min: number; max: number; warning: number };
  status: 'normal' | 'warning' | 'critical';
  lastUpdate: Date;
}

export interface Worker {
  id: string;
  name: string;
  mineId: string;
  position: string;
  location: { x: number; y: number; zone: string };
  status: 'safe' | 'at_risk' | 'offline';
  lastSeen: Date;
}

export interface Report {
  id: string;
  mineId: string;
  mineName: string;
  reportedBy: string;
  role: string;
  date: Date;
  type: 'incident' | 'inspection' | 'safety_check' | 'compliance';
  status: 'pending' | 'approved' | 'rejected' | 'needs_info';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  attachments?: string[];
  aiAnalysis?: string;
}

export interface Alert {
  id: string;
  mineId: string;
  mineName: string;
  type: 'gas' | 'vibration' | 'worker_safety' | 'equipment' | 'ai_prediction';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: Date;
  resolved: boolean;
}

export const mockMines: Mine[] = [
  {
    id: 'mine-001',
    name: 'Rutongo Tin Mine',
    company: 'Rwanda Mining Corp',
    location: { lat: -1.9403, lng: 29.9611, address: 'Rulindo District, Northern Province' },
    riskLevel: 'low',
    activeAlerts: 2,
    workers: 45,
    sensorStatus: 'online',
    aiRiskScore: 23
  },
  {
    id: 'mine-002',
    name: 'Gifurwe Wolfram Mine',
    company: 'Rwanda Mining Corp',
    location: { lat: -1.6833, lng: 29.4667, address: 'Burera District, Northern Province' },
    riskLevel: 'medium',
    activeAlerts: 5,
    workers: 67,
    sensorStatus: 'warning',
    aiRiskScore: 58
  },
  {
    id: 'mine-003',
    name: 'Nemba Cassiterite Mine',
    company: 'EastAfrica Minerals',
    location: { lat: -1.8167, lng: 29.6333, address: 'Gakenke District, Northern Province' },
    riskLevel: 'high',
    activeAlerts: 8,
    workers: 82,
    sensorStatus: 'warning',
    aiRiskScore: 76
  },
  {
    id: 'mine-004',
    name: 'Nyakabingo Coltan Mine',
    company: 'EastAfrica Minerals',
    location: { lat: -1.5333, lng: 29.5167, address: 'Burera District, Northern Province' },
    riskLevel: 'low',
    activeAlerts: 1,
    workers: 38,
    sensorStatus: 'online',
    aiRiskScore: 19
  },
  {
    id: 'mine-005',
    name: 'Gatumba Tin Mine',
    company: 'Rwanda Metals Ltd',
    location: { lat: -2.0167, lng: 29.2333, address: 'Ngororero District, Western Province' },
    riskLevel: 'medium',
    activeAlerts: 4,
    workers: 53,
    sensorStatus: 'online',
    aiRiskScore: 47
  }
];

export const mockSensors: Sensor[] = [
  {
    id: 'sensor-001',
    mineId: 'mine-001',
    type: 'gas',
    value: 45,
    unit: 'ppm',
    threshold: { min: 0, max: 100, warning: 75 },
    status: 'normal',
    lastUpdate: new Date()
  },
  {
    id: 'sensor-002',
    mineId: 'mine-001',
    type: 'vibration',
    value: 3.2,
    unit: 'mm/s',
    threshold: { min: 0, max: 10, warning: 7 },
    status: 'normal',
    lastUpdate: new Date()
  },
  {
    id: 'sensor-003',
    mineId: 'mine-001',
    type: 'temperature',
    value: 28,
    unit: '°C',
    threshold: { min: 10, max: 40, warning: 35 },
    status: 'normal',
    lastUpdate: new Date()
  }
];

export const mockWorkers: Worker[] = [
  {
    id: 'worker-001',
    name: 'Jean Paul Nkusi',
    mineId: 'mine-001',
    position: 'Drill Operator',
    location: { x: 125, y: 87, zone: 'Section A' },
    status: 'safe',
    lastSeen: new Date()
  },
  {
    id: 'worker-002',
    name: 'Marie Uwase',
    mineId: 'mine-001',
    position: 'Safety Inspector',
    location: { x: 205, y: 143, zone: 'Section B' },
    status: 'safe',
    lastSeen: new Date()
  },
  {
    id: 'worker-003',
    name: 'Patrick Habimana',
    mineId: 'mine-001',
    position: 'Equipment Operator',
    location: { x: 78, y: 192, zone: 'Section A' },
    status: 'at_risk',
    lastSeen: new Date(Date.now() - 300000)
  }
];

export const mockReports: Report[] = [
  {
    id: 'report-001',
    mineId: 'mine-001',
    mineName: 'Rutongo Tin Mine',
    reportedBy: 'John Mugisha',
    role: 'Site Manager',
    date: new Date('2025-11-28'),
    type: 'safety_check',
    status: 'pending',
    title: 'Weekly Safety Inspection - Week 48',
    description: 'Routine safety inspection completed. Minor gas level fluctuations detected in Section B.',
    severity: 'low',
    attachments: ['inspection_report.pdf', 'photo_1.jpg'],
    aiAnalysis: 'No critical issues detected. Gas levels within acceptable range.'
  },
  {
    id: 'report-002',
    mineId: 'mine-003',
    mineName: 'Nemba Cassiterite Mine',
    reportedBy: 'Alice Mutesi',
    role: 'Site Manager',
    date: new Date('2025-11-27'),
    type: 'incident',
    status: 'needs_info',
    title: 'Equipment Malfunction - Drill #3',
    description: 'Drill equipment experienced unusual vibrations. Operations suspended pending investigation.',
    severity: 'high',
    attachments: ['incident_photo.jpg'],
    aiAnalysis: 'Vibration patterns suggest mechanical wear. Recommend immediate maintenance.'
  },
  {
    id: 'report-003',
    mineId: 'mine-002',
    mineName: 'Gifurwe Wolfram Mine',
    reportedBy: 'Emmanuel Niyonshuti',
    role: 'Site Manager',
    date: new Date('2025-11-26'),
    type: 'compliance',
    status: 'approved',
    title: 'Monthly Compliance Report - November',
    description: 'All safety protocols followed. Worker training sessions completed.',
    severity: 'low',
    aiAnalysis: 'Full compliance with RMB regulations.'
  }
];

export const mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    mineId: 'mine-003',
    mineName: 'Nemba Cassiterite Mine',
    type: 'gas',
    severity: 'high',
    message: 'Gas levels exceeding warning threshold in Section C',
    timestamp: new Date(Date.now() - 1800000),
    resolved: false
  },
  {
    id: 'alert-002',
    mineId: 'mine-002',
    mineName: 'Gifurwe Wolfram Mine',
    type: 'vibration',
    severity: 'medium',
    message: 'Unusual vibration patterns detected',
    timestamp: new Date(Date.now() - 3600000),
    resolved: false
  },
  {
    id: 'alert-003',
    mineId: 'mine-003',
    mineName: 'Nemba Cassiterite Mine',
    type: 'worker_safety',
    severity: 'critical',
    message: 'Worker in restricted zone - immediate action required',
    timestamp: new Date(Date.now() - 900000),
    resolved: false
  },
  {
    id: 'alert-004',
    mineId: 'mine-001',
    mineName: 'Rutongo Tin Mine',
    type: 'ai_prediction',
    severity: 'low',
    message: 'AI predicts potential equipment maintenance needed within 48 hours',
    timestamp: new Date(Date.now() - 7200000),
    resolved: true
  }
];

// Mock users for authentication
export const mockUsers = [
  {
    id: 'user-001',
    email: 'manager@rutongo.rw',
    password: 'demo123',
    name: 'John Mugisha',
    role: 'site_manager' as const,
    assignedMineId: 'mine-001',
    company: 'Rwanda Mining Corp'
  },
  {
    id: 'user-002',
    email: 'director@rmcorp.rw',
    password: 'demo123',
    name: 'Sarah Kamikazi',
    role: 'managing_director' as const,
    company: 'Rwanda Mining Corp'
  },
  {
    id: 'user-003',
    email: 'inspector@rmb.gov.rw',
    password: 'demo123',
    name: 'David Nsengimana',
    role: 'rmb_inspector' as const,
    company: 'Rwanda Mines Board'
  },
  {
    id: 'user-004',
    email: 'admin@smartmine.rw',
    password: 'demo123',
    name: 'Admin User',
    role: 'admin' as const,
    company: 'SmartMine System'
  }
];
