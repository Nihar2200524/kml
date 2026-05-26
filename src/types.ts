export type RepairStatus =
  | 'Submitted'
  | 'Received'
  | 'Diagnosed'
  | 'In_Progress'
  | 'Awaiting_Parts'
  | 'Testing'
  | 'Ready_for_Pickup'
  | 'Completed';

export interface ServiceNotification {
  id: string;
  message: string;
  timestamp: string;
  type: 'info' | 'success' | 'alert';
  isRead: boolean;
}

export interface RepairBooking {
  id: string; // e.g., ORD-7392
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  tvBrandModel: string;
  serviceType: string;
  description: string;
  status: RepairStatus;
  scheduledDate: string;
  bookedAt: string;
  updates: Array<{
    status: RepairStatus;
    timestamp: string;
    note: string;
  }>;
  notifications: ServiceNotification[];
}

export interface TVService {
  id: string;
  title: string;
  description: string;
  priceEstimate: string;
  repairTime: string;
  iconName: string;
}

export const SUPPORTED_SERVICES: TVService[] = [
  {
    id: 'circuit-repairs',
    title: 'Circuit Level Repairs',
    description: 'Precision troubleshooting and custom microsoldering of power ICs, capacitors, resistors, and complex motherboard failures.',
    priceEstimate: '$80 - $180',
    repairTime: '2-3 Business Days',
    iconName: 'Cpu',
  },
  {
    id: 'parts-replacement',
    title: 'Broken Parts Replacement',
    description: 'Direct replacement of high-grade OEM parts, including HDMI ports, speakers, backlights, power cables, and internal sensors.',
    priceEstimate: '$45 - $120',
    repairTime: '1-2 Business Days',
    iconName: 'Settings',
  },
  {
    id: 'panel-replacement',
    title: 'Panel (Screen) Replacement',
    description: 'Expert, dust-free installation of brand-new OEM panels for OLED, QLED, NanoCell, LED, and high-frequency gaming displays.',
    priceEstimate: '$150 - $450',
    repairTime: '3-5 Business Days',
    iconName: 'Tv',
  },
  {
    id: 'board-repairs',
    title: 'Repair of Mother Boards',
    description: 'Specialized diagnostic services and component-level correction for mainboards, motherboard circuitry, T-CON panel logic controllers, and power supply units.',
    priceEstimate: '$90 - $210',
    repairTime: '2-4 Business Days',
    iconName: 'Layers',
  },
];
