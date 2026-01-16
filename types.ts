
export interface Device {
  id: string;
  name: string;
  type: 'phone' | 'laptop' | 'tv' | 'smart-home' | 'other';
  icon?: string; // User-selected icon identifier
  ip: string;
  mac: string;
  currentSpeed: number; // in Mbps
  totalData: number; // in GB
  status: 'online' | 'offline';
}

export interface RouterSettings {
  ssid: string;
  password: string;
  guestNetwork: boolean;
  guestSsid: string;
  channel: 'Auto' | '1' | '6' | '11';
  security: 'WPA2' | 'WPA3' | 'Open';
  txPower: 'Low' | 'Medium' | 'High';
  deviceNotifications: boolean; // New setting for connection alerts
}

export interface TrafficPoint {
  time: string;
  download: number;
  upload: number;
}

export interface AppNotification {
  id: string;
  type: 'connection' | 'security' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
}
