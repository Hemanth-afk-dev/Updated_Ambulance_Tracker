import type { Ambulance, EmergencyRequest, EmergencyRequestInput, Hospital, TrackingPoint } from '../types';

export const emergencyTypeOptions = [
  'Heart Attack',
  'Stroke',
  'Cardiac Arrest',
  'Major Accident',
  'Severe Bleeding',
  'Fracture',
  'Pregnancy Emergency',
  'General Illness',
] as const;

export const ambulanceFleet: Ambulance[] = [
  { id: 'AMB-101', vehicleNumber: 'AP-16-EM-101', driverName: 'Ravi Kumar', driverPhone: '+91 98765 11011', status: 'Available', workload: 1, latitude: 16.5062, longitude: 80.648, lastUpdated: 'Now' },
  { id: 'AMB-102', vehicleNumber: 'AP-16-EM-205', driverName: 'Suresh Patel', driverPhone: '+91 98765 11022', status: 'Busy', workload: 2, latitude: 16.5049, longitude: 80.6459, lastUpdated: '2 min ago' },
  { id: 'AMB-103', vehicleNumber: 'AP-16-EM-334', driverName: 'Anita Sharma', driverPhone: '+91 98765 11033', status: 'Available', workload: 0, latitude: 16.5095, longitude: 80.6525, lastUpdated: 'Now' },
  { id: 'AMB-104', vehicleNumber: 'AP-16-EM-447', driverName: 'Mohan Das', driverPhone: '+91 98765 11044', status: 'Busy', workload: 3, latitude: 16.5028, longitude: 80.6415, lastUpdated: '5 min ago' },
  { id: 'AMB-105', vehicleNumber: 'AP-16-EM-501', driverName: 'Farah Khan', driverPhone: '+91 98765 11055', status: 'Available', workload: 1, latitude: 16.5118, longitude: 80.6398, lastUpdated: 'Now' },
];

export const hospitals: Hospital[] = [
  { id: 'HOS-1', hospitalName: 'Government Hospital', latitude: 16.5131, longitude: 80.6472 },
  { id: 'HOS-2', hospitalName: 'Andhra Hospitals', latitude: 16.5155, longitude: 80.6334 },
  { id: 'HOS-3', hospitalName: 'City Emergency Clinic', latitude: 16.5098, longitude: 80.6581 },
];

export const areaAnchors = [
  { name: 'Benz Circle', latitude: 16.5062, longitude: 80.648 },
  { name: 'Governorpet', latitude: 16.5098, longitude: 80.6512 },
  { name: 'Government Hospital', latitude: 16.5131, longitude: 80.6472 },
  { name: 'MG Road', latitude: 16.512, longitude: 80.6407 },
  { name: 'Eluru Road', latitude: 16.5077, longitude: 80.6419 },
];

export const liveRoute: TrackingPoint[] = [
  { latitude: 16.5062, longitude: 80.648, timestamp: '2026-06-19T10:00:00.000Z' },
  { latitude: 16.507, longitude: 80.6495, timestamp: '2026-06-19T10:00:03.000Z' },
  { latitude: 16.5082, longitude: 80.651, timestamp: '2026-06-19T10:00:06.000Z' },
  { latitude: 16.5095, longitude: 80.6525, timestamp: '2026-06-19T10:00:09.000Z' },
  { latitude: 16.5107, longitude: 80.6509, timestamp: '2026-06-19T10:00:12.000Z' },
  { latitude: 16.5121, longitude: 80.6491, timestamp: '2026-06-19T10:00:15.000Z' },
  { latitude: 16.5131, longitude: 80.6472, timestamp: '2026-06-19T10:00:18.000Z' },
];

export const patientPoint = { latitude: 16.5095, longitude: 80.6525 };
export const hospitalPoint = { latitude: 16.5131, longitude: 80.6472 };

export const dashboardSnapshot = {
  totalAmbulances: ambulanceFleet.length,
  availableAmbulances: ambulanceFleet.filter((ambulance) => ambulance.status === 'Available').length,
  busyAmbulances: ambulanceFleet.filter((ambulance) => ambulance.status === 'Busy').length,
  activeEmergencies: 3,
  completedTrips: 42,
  averageResponseTime: 6.8,
  averageArrivalTime: 13.9,
};

export const emergencyRequestSeed: EmergencyRequest[] = [
  {
    id: 'REQ-9001',
    patientName: 'Asha Reddy',
    phone: '+91 99000 45001',
    address: 'Benz Circle, Vijayawada',
    emergencyType: 'Cardiac Arrest',
    priority: 'CRITICAL',
    source: 'sos',
    latitude: 16.5095,
    longitude: 80.6525,
    requestTime: '2026-06-19T10:05:00.000Z',
    status: 'Assigned',
    ambulanceId: 'AMB-103',
    vehicleNumber: 'AP-16-EM-334',
    driverName: 'Anita Sharma',
    driverPhone: '+91 98765 11033',
    hospitalId: 'HOS-1',
    hospitalName: 'Government Hospital',
    estimatedDistanceKm: 1.9,
    estimatedEtaMinutes: 7,
    responseMinutes: 5,
    allocationScore: 2.6,
  },
  {
    id: 'REQ-9002',
    patientName: 'Rohit Shah',
    phone: '+91 99000 45002',
    address: 'Governorpet, Vijayawada',
    emergencyType: 'Major Accident',
    priority: 'HIGH',
    source: 'manual',
    latitude: 16.5112,
    longitude: 80.6498,
    requestTime: '2026-06-19T09:45:00.000Z',
    status: 'On The Way',
    ambulanceId: 'AMB-101',
    vehicleNumber: 'AP-16-EM-101',
    driverName: 'Ravi Kumar',
    driverPhone: '+91 98765 11011',
    hospitalId: 'HOS-1',
    hospitalName: 'Government Hospital',
    estimatedDistanceKm: 2.1,
    estimatedEtaMinutes: 9,
    responseMinutes: 6,
    allocationScore: 3.4,
  },
  {
    id: 'REQ-9003',
    patientName: 'Lakshmi Devi',
    phone: '+91 99000 45003',
    address: 'Eluru Road, Vijayawada',
    emergencyType: 'Stroke',
    priority: 'MEDIUM',
    source: 'manual',
    latitude: 16.5078,
    longitude: 80.6418,
    requestTime: '2026-06-19T09:20:00.000Z',
    status: 'Requested',
    ambulanceId: null,
    vehicleNumber: null,
    driverName: null,
    driverPhone: null,
    hospitalId: null,
    hospitalName: null,
    estimatedDistanceKm: 0,
    estimatedEtaMinutes: 0,
    responseMinutes: 0,
    allocationScore: 0,
  },
];

export const emergencyStatusOptions = [
  'Requested',
  'Assigned',
  'On The Way',
  'Near Patient',
  'Patient Picked Up',
  'Heading To Hospital',
  'Reached Hospital',
  'Completed',
] as const;

export const defaultRequestInput: EmergencyRequestInput = {
  patientName: 'Praveen Kumar',
  phone: '+91 98765 43210',
  address: 'Benz Circle, Vijayawada',
  emergencyType: emergencyTypeOptions[0],
  priority: 'CRITICAL',
  source: 'sos',
  latitude: patientPoint.latitude,
  longitude: patientPoint.longitude,
};
