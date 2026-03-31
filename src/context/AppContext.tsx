import { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export interface User {
  email: string;
  name: string;
  isAuthenticated: boolean;
}

export interface Medication {
  id: string;
  name: string;
  category: string;
  dosage: string;
  frequency: string;
  times: string[];
  prescriber: string;
  instructions: string;
}

export interface Appointment {
  id: string;
  title: string;
  status: 'Upcoming' | 'Past' | 'Cancelled';
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  address: string;
  notes: string;
}

export interface HealthLog {
  id: string;
  date: string;
  time: string;
  mood: 'Great' | 'Good' | 'Fair' | 'Poor';
  energyLevel: number;
  tremorLevel: number;
  stiffnessLevel: number;
  symptoms: string[];
  notes: string;
  medicationsTaken: string;
}

export interface Message {
  id: string;
  subject: string;
  from: string;
  role: string;
  date: string;
  time: string;
  preview: string;
  isUrgent: boolean;
  isReceived: boolean;
  replyCount: number;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  medications: Medication[];
  addMedication: (medication: Omit<Medication, 'id'>) => void;
  updateMedication: (id: string, updates: Partial<Medication>) => void;
  deleteMedication: (id: string) => void;
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;
  healthLogs: HealthLog[];
  addHealthLog: (log: Omit<HealthLog, 'id'>) => void;
  messages: Message[];
  addMessage: (message: Omit<Message, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useLocalStorage<User | null>('user', null);
  const [medications, setMedications] = useLocalStorage<Medication[]>('medications', [
    {
      id: '1',
      name: 'Carbidopa-Levodopa',
      category: 'Parkinson\'s Medication',
      dosage: '25-100mg',
      frequency: 'Three times daily',
      times: ['8:00 AM', '2:00 PM', '8:00 PM'],
      prescriber: 'Dr. Sarah Mitchell',
      instructions: 'Take with food to reduce nausea'
    },
    {
      id: '2',
      name: 'Ropinirole',
      category: 'Dopamine Agonist',
      dosage: '2mg',
      frequency: 'Twice daily',
      times: ['9:00 AM', '9:00 PM'],
      prescriber: 'Dr. Sarah Mitchell',
      instructions: 'May cause drowsiness'
    }
  ]);

  const [appointments, setAppointments] = useLocalStorage<Appointment[]>('appointments', [
    {
      id: '1',
      title: 'Quarterly Neurologist Visit',
      status: 'Upcoming',
      doctor: 'Dr. Sarah Mitchell',
      specialty: 'Neurology',
      date: 'Apr 15, 2026',
      time: '10:00 AM',
      location: 'NeuroHealth Center',
      address: '456 Medical Plaza, Suite 200',
      notes: 'Bring medication list and symptom diary'
    },
    {
      id: '2',
      title: 'Physical Therapy Session',
      status: 'Upcoming',
      doctor: 'Mike Johnson, PT',
      specialty: 'Physical Therapy',
      date: 'Apr 8, 2026',
      time: '2:00 PM',
      location: 'Rehab Plus Center',
      address: '789 Wellness Ave',
      notes: 'Focus on balance and gait training'
    }
  ]);

  const [healthLogs, setHealthLogs] = useLocalStorage<HealthLog[]>('healthLogs', [
    {
      id: '1',
      date: 'Mar 24, 2026',
      time: '9:00 AM',
      mood: 'Good',
      energyLevel: 7,
      tremorLevel: 3,
      stiffnessLevel: 4,
      symptoms: ['Mild tremor in right hand', 'Some stiffness in legs'],
      notes: 'Slept well last night. Morning medication taken on time.',
      medicationsTaken: 'All scheduled medications'
    },
    {
      id: '2',
      date: 'Mar 23, 2026',
      time: '9:00 AM',
      mood: 'Fair',
      energyLevel: 6,
      tremorLevel: 4,
      stiffnessLevel: 5,
      symptoms: ['Increased tremor', 'Leg stiffness', 'Mild fatigue'],
      notes: 'Didn\'t sleep well. Took afternoon nap.',
      medicationsTaken: 'All scheduled medications'
    }
  ]);

  const [messages, setMessages] = useLocalStorage<Message[]>('messages', [
    {
      id: '1',
      subject: 'Lab Results Available',
      from: 'Dr. Sarah Mitchell',
      role: 'Neurologist',
      date: 'Mar 24, 2026',
      time: '11:30 AM',
      preview: 'Your recent lab work results are now available in your patient portal...',
      isUrgent: false,
      isReceived: true,
      replyCount: 0
    },
    {
      id: '2',
      subject: 'Appointment Reminder',
      from: 'NeuroHealth Center',
      role: 'Medical Office',
      date: 'Mar 23, 2026',
      time: '2:15 PM',
      preview: 'This is a reminder about your upcoming appointment on April 15th...',
      isUrgent: false,
      isReceived: true,
      replyCount: 1
    }
  ]);

  const login = async (email: string, password: string): Promise<boolean> => {
    if (email === 'demo@careconnect.com' && password === 'demo123') {
      const user = {
        email: 'demo@careconnect.com',
        name: 'John Doe',
        isAuthenticated: true
      };
      setUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
  setUser(null);
  };

  const addMedication = (medication: Omit<Medication, 'id'>) => {
    const newMed = { ...medication, id: Date.now().toString() };
    setMedications([...medications, newMed]);
  };

  const updateMedication = (id: string, updates: Partial<Medication>) => {
    setMedications(medications.map(med => med.id === id ? { ...med, ...updates } : med));
  };

  const deleteMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
    const newAppt = { ...appointment, id: Date.now().toString() };
    setAppointments([...appointments, newAppt]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(appointments.map(apt => apt.id === id ? { ...apt, ...updates } : apt));
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
  };

  const addHealthLog = (log: Omit<HealthLog, 'id'>) => {
    const newLog = { ...log, id: Date.now().toString() };
    setHealthLogs([...healthLogs, newLog]);
  };

  const addMessage = (message: Omit<Message, 'id'>) => {
    const newMsg = { ...message, id: Date.now().toString() };
    setMessages([...messages, newMsg]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        login,
        logout,
        medications,
        addMedication,
        updateMedication,
        deleteMedication,
        appointments,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        healthLogs,
        addHealthLog,
        messages,
        addMessage
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};