
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Wifi, 
  ArrowUpRight, 
  ArrowDownRight, 
  Smartphone, 
  Laptop, 
  Tv, 
  Home, 
  MoreHorizontal,
  Info,
  ShieldAlert,
  Menu,
  X,
  Search,
  HelpCircle,
  Gamepad2,
  Camera,
  Cpu,
  Monitor,
  Speaker,
  Watch,
  Tablet,
  Pencil,
  Filter,
  Bell,
  UserPlus,
  ChevronRight,
  Trash2,
  CheckCheck,
  AlertTriangle,
  Lock,
  Radio
} from 'lucide-react';
import { TrafficChart } from './components/TrafficChart';
import { AiHelpModal } from './components/AiHelpModal';
import { askAiForHelp } from './services/geminiService';
import { NAV_ITEMS, INITIAL_DEVICES } from './constants';
import { Device, RouterSettings, TrafficPoint, AppNotification } from './types';

// Predefined icons for selection
const AVAILABLE_ICONS = [
  { id: 'phone', Icon: Smartphone, label: 'Смартфон' },
  { id: 'laptop', Icon: Laptop, label: 'Ноутбук' },
  { id: 'tv', Icon: Tv, label: 'Телевізор' },
  { id: 'camera', Icon: Camera, label: 'Камера' },
  { id: 'gamepad', Icon: Gamepad2, label: 'Консоль' },
  { id: 'monitor', Icon: Monitor, label: 'Комп’ютер' },
  { id: 'speaker', Icon: Speaker, label: 'Колонка' },
  { id: 'watch', Icon: Watch, label: 'Годинник' },
  { id: 'tablet', Icon: Tablet, label: 'Планшет' },
  { id: 'home', Icon: Home, label: 'Розумний дім' },
  { id: 'cpu', Icon: Cpu, label: 'Інше' },
];

const DEVICE_TYPE_LABELS: Record<string, string> = {
  'all': 'Всі',
  'phone': 'Телефони',
  'laptop': 'Ноутбуки',
  'tv': 'ТВ',
  'smart-home': 'Розумний дім',
  'other': 'Інше'
};

const DEVICE_TYPE_ICONS: Record<string, React.ReactNode> = {
  'phone': <Smartphone size={18} />,
  'laptop': <Laptop size={18} />,
  'tv': <Tv size={18} />,
  'smart-home': <Home size={18} />,
  'other': <Cpu size={18} />
};

// Toast Component
const Toast: React.FC<{ message: string, submessage: string, onClose: () => void }> = ({ message, submessage, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-[100] bg-white border border-blue-100 shadow-2xl rounded-2xl p-4 flex items-start gap-4 animate-in slide-in-from-right-10 duration-300 max-w-sm">
      <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-100">
        <UserPlus size={20} />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-slate-800 text-sm">{message}</h4>
        <p className="text-xs text-slate-500 mt-0.5">{submessage}</p>
      </div>
      <button onClick={onClose} className="p-1 hover:bg-slate-50 rounded-lg text-slate-400">
        <X size={16} />
      </button>
    </div>
  );
};

// Page Components
const Dashboard: React.FC<{ traffic: TrafficPoint[], devices: Device[] }> = ({ traffic, devices }) => {
  const currentDown = traffic[traffic.length - 1]?.download || 0;
  const currentUp = traffic[traffic.length - 1]?.upload || 0;
  const onlineCount = devices.filter(d => d.status === 'online').length;

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Мій Роутер</h1>
          <p className="text-slate-500 text-sm">В мережі вже 12 днів • Статус: Стабільний</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-blue-50 px-4 py-2 rounded-2xl flex items-center gap-2 border border-blue-100 shadow-sm">
            <Wifi className="text-blue-600" size={18} />
            <span className="font-semibold text-blue-700">HomeWiFi_5G</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4 text-slate-400">
            <ArrowDownRight size={20} className="text-blue-500" />
            <span className="text-sm font-medium uppercase tracking-wider">Завантаження</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-slate-800">{currentDown.toFixed(1)}</span>
            <span className="text-slate-400 font-medium">Mbps</span>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4 text-slate-400">
            <ArrowUpRight size={20} className="text-emerald-500" />
            <span className="text-sm font-medium uppercase tracking-wider">Віддача</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-slate-800">{currentUp.toFixed(1)}</span>
            <span className="text-slate-400 font-medium">Mbps</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4 text-slate-400">
            <Smartphone size={20} className="text-purple-500" />
            <span className="text-sm font-medium uppercase tracking-wider">Пристрої</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-slate-800">{onlineCount}</span>
            <span className="text-slate-400 font-medium">в мережі</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold text-slate-800">Трафік в реальному часі</h2>
          <div className="flex gap-2 text-xs">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Down</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Up</span>
          </div>
        </div>
        <TrafficChart data={traffic} />
      </div>

      <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-start gap-3">
        <ShieldAlert className="text-amber-600 mt-1 shrink-0" size={20} />
        <div>
          <h4 className="font-bold text-amber-900 text-sm">Рекомендація з безпеки</h4>
          <p className="text-amber-800/80 text-sm">Ваш пароль не змінювався 6 місяців. Ми радимо оновити його для кращого захисту.</p>
        </div>
      </div>
    </div>
  );
};

const SettingsPage: React.FC<{ 
  settings: RouterSettings, 
  onSettingsChange: (s: RouterSettings) => void,
  onAiHelp: (title: string, context: string) => void 
}> = ({ settings, onSettingsChange, onAiHelp }) => {

  const toggleNotifications = () => {
    onSettingsChange({ ...settings, deviceNotifications: !settings.deviceNotifications });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Налаштування системи</h1>
        <p className="text-slate-500">Налаштуйте ваш роутер та сповіщення. Натискайте на <Info className="inline mb-1" size={14} /> для підказки.</p>
      </div>

      {/* Main WiFi Settings */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50">
          <h3 className="font-bold text-slate-800">Основна мережа Wi-Fi</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <label className="block text-sm font-bold text-slate-600">Назва мережі (SSID)</label>
              <button 
                onClick={() => onAiHelp('Назва мережі (SSID)', 'Поясніть, що таке SSID, чому це "ім’я" Wi-Fi, і надайте поради щодо унікального іменування.')}
                className="text-blue-500 hover:text-blue-600 p-0.5 rounded-full hover:bg-blue-50 transition-colors"
                title="Отримати пояснення від ШІ"
              >
                <Info size={16} />
              </button>
            </div>
            <input 
              type="text" 
              value={settings.ssid}
              onChange={(e) => onSettingsChange({...settings, ssid: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <label className="block text-sm font-bold text-slate-600">Пароль Wi-Fi</label>
              <button 
                onClick={() => onAiHelp('Пароль Wi-Fi', 'Поясніть важливість надійного пароля Wi-Fi (WPA2/WPA3), чому ділитися ним може бути ризиковано.')}
                className="text-blue-500 hover:text-blue-600 p-0.5 rounded-full hover:bg-blue-50 transition-colors"
                title="Отримати пояснення від ШІ"
              >
                <Info size={16} />
              </button>
            </div>
            <input 
              type="password" 
              value={settings.password}
              onChange={(e) => onSettingsChange({...settings, password: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
            />
          </div>
        </div>
      </section>

      {/* Security Protocol Settings */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center gap-2">
          <Lock className="text-blue-600" size={18} />
          <h3 className="font-bold text-slate-800">Протокол захисту</h3>
          <button 
            onClick={() => onAiHelp('Протокол захисту', 'Поясніть різницю між WPA2 та WPA3. Порівняйте їх з різними типами замків на дверях: WPA2 — стандартний надійний замок, WPA3 — найсучасніший та найбезпечніший. Поясніть, що "Open" означає відсутність пароля (це як відкриті двері).')}
            className="text-blue-500 hover:text-blue-600 p-0.5 rounded-full hover:bg-blue-50 transition-colors"
            title="Отримати пояснення від ШІ"
          >
            <Info size={16} />
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-3 gap-3">
            {['WPA2', 'WPA3', 'Open'].map((proto) => (
              <button
                key={proto}
                onClick={() => onSettingsChange({...settings, security: proto as any})}
                className={`py-3 rounded-2xl border font-bold transition-all text-sm ${
                  settings.security === proto 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100 scale-[1.02]' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {proto}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WiFi Channel Settings */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center gap-2">
          <Radio className="text-blue-600" size={18} />
          <h3 className="font-bold text-slate-800">Канал Wi-Fi</h3>
          <button 
            onClick={() => onAiHelp('Канал Wi-Fi', 'Поясніть поняття "канал" як смугу на шосе. Коли багато сусідів на одній смузі — виникають затори. Поясніть, що "Auto" дозволяє роутеру самому шукати вільну смугу, а канали 1, 6 та 11 — це основні вільні смуги, які не заважають одна одній.')}
            className="text-blue-500 hover:text-blue-600 p-0.5 rounded-full hover:bg-blue-50 transition-colors"
            title="Отримати пояснення від ШІ"
          >
            <Info size={16} />
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-4 gap-3">
            {['Auto', '1', '6', '11'].map((chan) => (
              <button
                key={chan}
                onClick={() => onSettingsChange({...settings, channel: chan as any})}
                className={`py-3 rounded-2xl border font-bold transition-all text-sm ${
                  settings.channel === chan 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100 scale-[1.02]' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {chan}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Notifications section */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center gap-2">
          <Bell className="text-blue-600" size={18} />
          <h3 className="font-bold text-slate-800">Сповіщення</h3>
        </div>
        <div className="p-6 flex items-center justify-between">
          <div className="pr-4">
            <p className="font-medium text-slate-700">Нові пристрої</p>
            <p className="text-sm text-slate-500 leading-relaxed">Отримувати сповіщення, коли новий гаджет підключається до мережі.</p>
          </div>
          <button 
            onClick={toggleNotifications}
            className={`w-14 h-8 rounded-full transition-colors relative shrink-0 ${settings.deviceNotifications ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 bg-white w-6 h-6 rounded-full transition-all ${settings.deviceNotifications ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </section>

      {/* Guest Network Settings */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center gap-2">
          <h3 className="font-bold text-slate-800">Гостьова мережа</h3>
          <button 
            onClick={() => onAiHelp('Гостьова мережа', 'Поясніть перевагу ізольованої мережі: вона створює "окрему кімнату" для гостей, щоб вони могли користуватися інтернетом, але не мали доступу до ваших папок, принтерів чи розумних пристроїв.')}
            className="text-blue-500 hover:text-blue-600 p-0.5 rounded-full hover:bg-blue-50 transition-colors"
            title="Отримати пояснення від ШІ"
          >
            <Info size={16} />
          </button>
        </div>
        <div className="p-6 flex items-center justify-between">
          <div className="pr-4">
            <p className="font-medium text-slate-700">Увімкнути ізольовану мережу</p>
            <p className="text-sm text-slate-500 leading-relaxed">Ідеально для відвідувачів, щоб захистити ваші приватні дані.</p>
          </div>
          <button 
            onClick={() => onSettingsChange({...settings, guestNetwork: !settings.guestNetwork})}
            className={`w-14 h-8 rounded-full transition-colors relative shrink-0 ${settings.guestNetwork ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 bg-white w-6 h-6 rounded-full transition-all ${settings.guestNetwork ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </section>

      {/* Signal Power Settings */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center gap-2">
          <h3 className="font-bold text-slate-800">Потужність сигналу</h3>
          <button 
            onClick={() => onAiHelp('Потужність сигналу', 'Поясніть, що висока потужність охоплює більшу площу, але може створювати "шум" для сусідів. Порадьте, коли краще Low (наприклад, студія), а коли High (великий будинок).')}
            className="text-blue-500 hover:text-blue-600 p-0.5 rounded-full hover:bg-blue-50 transition-colors"
            title="Отримати пояснення від ШІ"
          >
            <Info size={16} />
          </button>
        </div>
        <div className="p-6">
          <p className="text-sm text-slate-500 mb-4 font-medium">Оберіть радіус покриття вашої мережі:</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'Low', label: 'Низька' },
              { id: 'Medium', label: 'Середня' },
              { id: 'High', label: 'Висока' }
            ].map((power) => (
              <button
                key={power.id}
                onClick={() => onSettingsChange({...settings, txPower: power.id as any})}
                className={`py-3 rounded-2xl border font-bold transition-all text-sm ${
                  settings.txPower === power.id 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100 scale-[1.02]' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {power.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
        <button className="px-8 py-3 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-colors border border-transparent">
          Скасувати
        </button>
        <button className="px-8 py-3 rounded-2xl font-bold bg-blue-600 text-white shadow-xl shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all">
          Застосувати налаштування
        </button>
      </div>
    </div>
  );
};

const DeviceIconRenderer: React.FC<{ device: Device, size?: number }> = ({ device, size = 24 }) => {
  if (device.icon) {
    const selected = AVAILABLE_ICONS.find(i => i.id === device.icon);
    if (selected) return <selected.Icon size={size} />;
  }

  const nameLower = device.name.toLowerCase();
  if (device.type === 'phone') return <Smartphone size={size} />;
  if (device.type === 'laptop') return <Laptop size={size} />;
  if (device.type === 'tv') return <Tv size={size} />;
  if (device.type === 'smart-home') {
    if (nameLower.includes('camera')) return <Camera size={size} />;
    return <Home size={size} />;
  }
  if (device.type === 'other') {
    if (nameLower.includes('playstation') || nameLower.includes('xbox') || nameLower.includes('game') || nameLower.includes('ps5')) {
      return <Gamepad2 size={size} />;
    }
    if (nameLower.includes('pc') || nameLower.includes('desktop')) {
      return <Monitor size={size} />;
    }
    return <Cpu size={size} />;
  }
  return <MoreHorizontal size={size} />;
};

const IconPickerModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  onSelect: (iconId: string) => void; 
  deviceName: string;
  currentIconId?: string;
}> = ({ isOpen, onClose, onSelect, deviceName, currentIconId }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Змінити іконку</h3>
            <p className="text-sm text-slate-500 truncate max-w-[200px]">{deviceName}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} className="text-slate-400" />
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-4 gap-4">
            {AVAILABLE_ICONS.map(({ id, Icon, label }) => (
              <button
                key={id}
                onClick={() => {
                  onSelect(id);
                  onClose();
                }}
                className={`
                  flex flex-col items-center gap-2 p-3 rounded-2xl transition-all
                  ${currentIconId === id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}
                `}
                title={label}
              >
                <Icon size={28} />
                <span className="text-[10px] font-bold uppercase tracking-tighter opacity-70">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const RemoveConfirmationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  deviceName: string;
}> = ({ isOpen, onClose, onConfirm, deviceName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-8 flex flex-col items-center text-center">
          <div className="bg-red-50 p-4 rounded-3xl text-red-600 mb-6">
            <AlertTriangle size={48} />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Видалити пристрій?</h3>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Ви впевнені, що хочете видалити <span className="font-bold text-slate-700">{deviceName}</span> з мережі? 
            Йому доведеться підключатися заново.
          </p>
          <div className="flex gap-3 w-full">
            <button 
              onClick={onClose}
              className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all"
            >
              Скасувати
            </button>
            <button 
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold shadow-lg shadow-red-100 transition-all active:scale-95"
            >
              Видалити
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DevicesPage: React.FC<{ 
  devices: Device[], 
  onUpdateIcon: (deviceId: string, iconId: string) => void,
  onRemoveDevice: (deviceId: string) => void
}> = ({ devices, onUpdateIcon, onRemoveDevice }) => {
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);
  const [deviceToRemove, setDeviceToRemove] = useState<Device | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredDevices = useMemo(() => {
    return devices.filter(device => {
      const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            device.ip.includes(searchQuery) || 
                            device.mac.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = activeFilter === 'all' || device.type === activeFilter;
      return matchesSearch && matchesType;
    });
  }, [devices, searchQuery, activeFilter]);

  const groupedDevices = useMemo(() => {
    const groups: Record<string, Device[]> = {
      'phone': [],
      'laptop': [],
      'tv': [],
      'smart-home': [],
      'other': []
    };
    filteredDevices.forEach(device => {
      if (groups[device.type]) {
        groups[device.type].push(device);
      } else {
        groups['other'].push(device);
      }
    });
    return groups;
  }, [filteredDevices]);

  const filterTypes = ['all', 'phone', 'laptop', 'tv', 'smart-home', 'other'];

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Підключені пристрої</h1>
          <p className="text-slate-500">Перегляд та керування доступом для кожного гаджета.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Пошук за назвою, IP або MAC..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-80 shadow-sm"
          />
        </div>
      </header>

      {/* Category Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <div className="bg-slate-200/50 p-1 rounded-2xl flex items-center gap-1">
          {filterTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`
                px-4 py-1.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap
                ${activeFilter === type 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-white/40'}
              `}
            >
              {DEVICE_TYPE_LABELS[type]}
            </button>
          ))}
        </div>
      </div>

      {filteredDevices.length > 0 ? (
        <div className="space-y-10">
          {Object.entries(groupedDevices).map(([type, typeDevices]) => {
            if (typeDevices.length === 0) return null;
            return (
              <section key={type} className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center gap-3 px-2">
                  <div className="bg-white p-2 rounded-xl text-slate-400 border border-slate-100 shadow-sm">
                    {DEVICE_TYPE_ICONS[type]}
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                    {DEVICE_TYPE_LABELS[type]}
                    <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-black">
                      {typeDevices.length}
                    </span>
                  </h3>
                  <div className="h-px bg-slate-100 flex-1 ml-4" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {typeDevices.map((device) => {
                    const isOnline = device.status === 'online';
                    const isSmartHome = device.type === 'smart-home';
                    
                    return (
                      <div key={device.id} className={`bg-white p-5 rounded-3xl border shadow-sm flex items-center gap-5 hover:border-blue-200 transition-all group ${isSmartHome ? 'border-indigo-100' : 'border-slate-100'}`}>
                        <button 
                          onClick={() => setEditingDevice(device)}
                          className={`
                            w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all relative group/icon
                            ${isOnline 
                              ? (isSmartHome ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600') 
                              : 'bg-slate-100 text-slate-400'}
                            hover:scale-105 active:scale-95
                          `}
                          title="Змінити іконку"
                        >
                          <DeviceIconRenderer device={device} />
                          <div className="absolute inset-0 bg-blue-600/10 rounded-2xl opacity-0 group-hover/icon:opacity-100 flex items-center justify-center transition-opacity">
                            <Pencil size={12} className="text-blue-600 bg-white p-0.5 rounded-full shadow-sm translate-y-4 group-hover/icon:translate-y-0 transition-transform" />
                          </div>
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-800 truncate">{device.name}</h4>
                            {isSmartHome && (
                              <span className="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-wider">IoT</span>
                            )}
                            <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <span className="opacity-60">IP:</span> {device.ip}
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="opacity-60">MAC:</span> {device.mac}
                            </span>
                          </div>
                        </div>
                        <div className="text-right hidden sm:block">
                          <div className={`text-sm font-bold ${isOnline ? (isSmartHome ? 'text-indigo-600' : 'text-blue-600') : 'text-slate-400'}`}>
                            {isOnline ? `${device.currentSpeed.toFixed(1)} Mbps` : 'Offline'}
                          </div>
                          <p className="text-xs text-slate-400">Всього: {device.totalData} GB</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button 
                            onClick={() => setDeviceToRemove(device)}
                            className="p-2 hover:bg-red-50 rounded-xl text-slate-300 hover:text-red-500 transition-colors"
                            title="Видалити пристрій"
                          >
                            <Trash2 size={20} />
                          </button>
                          <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors">
                            <MoreHorizontal size={20} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4">
          <Filter size={48} className="opacity-20" />
          <p className="font-medium text-lg text-slate-500">Пристроїв не знайдено</p>
          <button 
            onClick={() => {setSearchQuery(''); setActiveFilter('all');}}
            className="text-blue-600 font-bold hover:underline"
          >
            Скинути фільтри
          </button>
        </div>
      )}

      <IconPickerModal 
        isOpen={!!editingDevice}
        onClose={() => setEditingDevice(null)}
        onSelect={(iconId) => editingDevice && onUpdateIcon(editingDevice.id, iconId)}
        deviceName={editingDevice?.name || ''}
        currentIconId={editingDevice?.icon}
      />

      <RemoveConfirmationModal 
        isOpen={!!deviceToRemove}
        onClose={() => setDeviceToRemove(null)}
        onConfirm={() => deviceToRemove && onRemoveDevice(deviceToRemove.id)}
        deviceName={deviceToRemove?.name || ''}
      />
    </div>
  );
};

const NotificationsPage: React.FC<{ 
  notifications: AppNotification[], 
  onClear: () => void,
  onMarkRead: (id?: string) => void 
}> = ({ notifications, onClear, onMarkRead }) => {
  const sortedNotifications = [...notifications].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Історія сповіщень</h1>
          <p className="text-slate-500">Тут зберігаються всі системні події та важливі підказки.</p>
        </div>
        <div className="flex gap-2">
          {notifications.some(n => !n.isRead) && (
            <button 
              onClick={() => onMarkRead()}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-sm font-bold hover:bg-blue-100 transition-colors"
            >
              <CheckCheck size={16} /> Прочитати всі
            </button>
          )}
          {notifications.length > 0 && (
            <button 
              onClick={onClear}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors"
            >
              <Trash2 size={16} /> Очистити
            </button>
          )}
        </div>
      </header>

      {notifications.length > 0 ? (
        <div className="space-y-3">
          {sortedNotifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`bg-white p-5 rounded-3xl border transition-all flex gap-4 ${notif.isRead ? 'border-slate-100 opacity-80' : 'border-blue-100 shadow-sm'}`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                notif.type === 'security' ? 'bg-amber-50 text-amber-600' : 
                notif.type === 'connection' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-500'
              }`}>
                {notif.type === 'security' ? <ShieldAlert size={24} /> : 
                 notif.type === 'connection' ? <UserPlus size={24} /> : <Info size={24} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-800">{notif.title}</h4>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {notif.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{notif.message}</p>
              </div>
              {!notif.isRead && (
                <button 
                  onClick={() => onMarkRead(notif.id)}
                  className="p-2 text-blue-400 hover:text-blue-600 self-center"
                  title="Позначити як прочитане"
                >
                  <div className="w-2 h-2 rounded-full bg-blue-600" />
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-slate-300">
          <Bell size={64} className="mb-4 opacity-10" />
          <p className="text-slate-400 font-medium italic">Нових сповіщень немає.</p>
        </div>
      )}
    </div>
  );
};

const Layout: React.FC<{ children: React.ReactNode, unreadCount: number }> = ({ children, unreadCount }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-white border-b p-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-2 text-blue-600 font-black text-xl tracking-tight">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <Wifi size={24} />
          </div>
          SmartRouter
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8 hidden md:block">
          <div className="flex items-center gap-3 text-blue-600 font-black text-2xl tracking-tight">
            <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200">
              <Wifi size={28} />
            </div>
            SmartRouter
          </div>
        </div>

        <nav className="px-4 space-y-1 mt-4 md:mt-0">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === (item.id === 'dashboard' ? '/' : `/${item.id}`);
            return (
              <Link
                key={item.id}
                to={item.id === 'dashboard' ? '/' : `/${item.id}`}
                onClick={() => setIsSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold transition-all group relative
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'} transition-colors`}>
                  {item.icon}
                </span>
                {item.label}
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span className="absolute right-4 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-black animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-8 left-4 right-4 p-6 bg-slate-900 rounded-3xl text-white overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
            <HelpCircle size={80} />
          </div>
          <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Потрібна допомога?</p>
          <p className="text-sm text-slate-300 mb-4 font-medium">Штучний інтелект допоможе налаштувати все правильно.</p>
          <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-colors">
            Відкрити Помічника
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50/50 p-4 md:p-10 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [traffic, setTraffic] = useState<TrafficPoint[]>([]);
  // Use explicit type cast to ensure consistency
  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES as Device[]);
  const [aiModal, setAiModal] = useState({ isOpen: false, title: '', content: '', isLoading: false });
  const [toast, setToast] = useState<{ message: string, submessage: string } | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  
  const [settings, setSettings] = useState<RouterSettings>({
    ssid: 'SmartHome_WiFi',
    password: 'password123',
    guestNetwork: false,
    guestSsid: 'Guest_WiFi',
    channel: 'Auto',
    security: 'WPA2',
    txPower: 'Medium',
    deviceNotifications: true
  });

  // Initial Notifications
  useEffect(() => {
    setNotifications([
      {
        id: 'initial-security',
        type: 'security',
        title: 'Рекомендація з безпеки',
        message: 'Ваш пароль не змінювався 6 місяців. Ми радимо оновити його для кращого захисту.',
        timestamp: new Date(),
        isRead: false
      }
    ]);
  }, []);

  // Simulate real-time traffic
  useEffect(() => {
    const generateInitialData = () => {
      const data: TrafficPoint[] = [];
      const now = new Date();
      for (let i = 20; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 5000);
        data.push({
          time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          download: Math.random() * 100,
          upload: Math.random() * 20
        });
      }
      return data;
    };

    setTraffic(generateInitialData());

    const trafficInterval = setInterval(() => {
      // Fix: Use explicit cast and validation to avoid "unknown" inference error (Line 598 fix)
      setTraffic((prev: any) => {
        const currentPrev = (prev || []) as TrafficPoint[];
        const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const lastPoint = currentPrev.length > 0 ? currentPrev[currentPrev.length - 1] : { download: 50, upload: 10 };
        const newPoint = {
          time: nextTime,
          download: Math.max(2, Math.min(100, (lastPoint?.download || 50) + (Math.random() * 20 - 10))),
          upload: Math.max(1, Math.min(20, (lastPoint?.upload || 10) + (Math.random() * 4 - 2)))
        };
        const newData = [...currentPrev.slice(currentPrev.length > 20 ? 1 : 0), newPoint];
        return newData;
      });
    }, 5000);

    // Simulate new device connection every 45 seconds
    const deviceInterval = setInterval(() => {
      // Fix: Use explicit type for local array to ensure 'length' is available (Line 608 fix)
      const names: string[] = ['Google Pixel 8', 'iPad Air', 'Smart Bulb Kitchen', 'Guest Phone', 'Work Laptop'];
      const randomName = names[Math.floor(Math.random() * names.length)];
      
      const newDevice: Device = {
        id: Math.random().toString(36).substring(2, 11),
        name: randomName,
        type: (randomName.includes('iPad') || randomName.includes('Pixel')) ? 'phone' : (randomName.includes('Bulb') ? 'smart-home' : 'other'),
        ip: `192.168.1.${Math.floor(Math.random() * 254) + 1}`,
        mac: Array.from({length: 6}, () => Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0')).join(':'),
        currentSpeed: Math.random() * 5,
        totalData: 0.1,
        status: 'online'
      };

      // Fix: Use explicit cast to avoid "unknown" inference error
      setDevices((prev: any) => [...(prev || []) as Device[], newDevice]);

      if (settings.deviceNotifications) {
        const title = 'Новий пристрій підключено!';
        const message = `${newDevice.name} тепер в мережі.`;
        
        setToast({ message: title, submessage: message });
        
        // Fix: Use explicit cast to avoid "unknown" inference error
        setNotifications((prev: any) => {
          const currentPrev = (prev || []) as AppNotification[];
          return [
            {
              id: Math.random().toString(36).substring(2, 11),
              type: 'connection',
              title,
              message,
              timestamp: new Date(),
              isRead: false
            },
            ...currentPrev
          ];
        });
      }
    }, 45000);

    return () => {
      clearInterval(trafficInterval);
      clearInterval(deviceInterval);
    };
  }, [settings.deviceNotifications]);

  const handleAiHelp = async (title: string, context: string) => {
    setAiModal({ isOpen: true, title, content: '', isLoading: true });
    const result = await askAiForHelp(context);
    setAiModal(prev => ({ ...prev, content: result || 'Не вдалося отримати відповідь.', isLoading: false }));
  };

  const handleUpdateDeviceIcon = (deviceId: string, iconId: string) => {
    // Fix: Use explicit cast to avoid "unknown" inference error and ensure 'map' is available (Line 615 fix)
    setDevices((prev: any) => ((prev || []) as Device[]).map(d => d.id === deviceId ? { ...d, icon: iconId } : d));
  };

  const handleRemoveDevice = (deviceId: string) => {
    // Fix: Use explicit cast to avoid "unknown" inference error
    setDevices((prev: any) => ((prev || []) as Device[]).filter(d => d.id !== deviceId));
    
    // Add a notification about device removal
    setNotifications((prev: any) => [
      {
        id: Math.random().toString(36).substring(2, 11),
        type: 'system',
        title: 'Пристрій видалено',
        message: 'Пристрій було успішно видалено з вашої мережі.',
        timestamp: new Date(),
        isRead: false
      },
      ...((prev || []) as AppNotification[])
    ]);
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleMarkNotificationsRead = (id?: string) => {
    // Fix: Use explicit cast to avoid "unknown" inference error
    setNotifications((prev: any) => ((prev || []) as AppNotification[]).map(n => 
      (!id || n.id === id) ? { ...n, isRead: true } : n
    ));
  };

  const unreadCount = (notifications as AppNotification[]).filter(n => !n.isRead).length;

  return (
    <Router>
      <Layout unreadCount={unreadCount}>
        <Routes>
          <Route path="/" element={<Dashboard traffic={traffic} devices={devices} />} />
          <Route path="/devices" element={<DevicesPage devices={devices} onUpdateIcon={handleUpdateDeviceIcon} onRemoveDevice={handleRemoveDevice} />} />
          <Route path="/notifications" element={<NotificationsPage notifications={notifications} onClear={handleClearNotifications} onMarkRead={handleMarkNotificationsRead} />} />
          <Route path="/settings" element={<SettingsPage settings={settings} onSettingsChange={setSettings} onAiHelp={handleAiHelp} />} />
          <Route path="/advanced" element={<div className="text-center py-20 text-slate-400 font-medium">Розширені функції будуть доступні в наступному оновленні прошивки.</div>} />
          <Route path="/security" element={<div className="text-center py-20 text-slate-400 font-medium">Модуль фаєрволу активний та захищає вашу мережу.</div>} />
        </Routes>
      </Layout>
      
      <AiHelpModal 
        isOpen={aiModal.isOpen} 
        onClose={() => setAiModal(prev => ({ ...prev, isOpen: false }))}
        title={aiModal.title}
        content={aiModal.content}
        isLoading={aiModal.isLoading}
      />

      {toast && (
        <Toast 
          message={toast.message} 
          submessage={toast.submessage} 
          onClose={() => setToast(null)} 
        />
      )}
    </Router>
  );
};

export default App;
