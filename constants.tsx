
import React from 'react';
import { LayoutDashboard, Settings, Cpu, ShieldCheck, HelpCircle, Users, Bell } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Огляд', icon: <LayoutDashboard size={20} /> },
  { id: 'devices', label: 'Пристрої', icon: <Users size={20} /> },
  { id: 'notifications', label: 'Сповіщення', icon: <Bell size={20} /> },
  { id: 'settings', label: 'Налаштування', icon: <Settings size={20} /> },
  { id: 'advanced', label: 'Розширені', icon: <Cpu size={20} /> },
  { id: 'security', label: 'Безпека', icon: <ShieldCheck size={20} /> },
];

export const INITIAL_DEVICES = [
  { id: '1', name: 'iPhone 15 Pro', type: 'phone', ip: '192.168.1.12', mac: 'AA:BB:CC:11:22:33', currentSpeed: 12.5, totalData: 45.2, status: 'online' },
  { id: '2', name: 'MacBook M3', type: 'laptop', ip: '192.168.1.15', mac: 'DD:EE:FF:44:55:66', currentSpeed: 85.0, totalData: 128.4, status: 'online' },
  { id: '3', name: 'Samsung Smart TV', type: 'tv', ip: '192.168.1.20', mac: 'GG:HH:II:77:88:99', currentSpeed: 0.1, totalData: 12.1, status: 'online' },
  { id: '4', name: 'Xiaomi Camera', type: 'smart-home', ip: '192.168.1.44', mac: 'JJ:KK:LL:00:11:22', currentSpeed: 2.3, totalData: 2.5, status: 'online' },
  { id: '5', name: 'PlayStation 5', type: 'other', ip: '192.168.1.8', mac: 'MM:NN:OO:33:44:55', currentSpeed: 0, totalData: 250.0, status: 'offline' },
];
