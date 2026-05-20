"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---

// 1. Baby / Child
export type Child = {
    id: string;
    firstName: string;
    lastName: string;
    dob: string; // ISO Date
    group: string;
    photoUrl?: string;
    isPresent: boolean;
    allergies?: string[];
    medicalNotes?: string;
    authorizedPickups?: string[];
    parentId: string;
    startDate?: string;
};

// 2. Employee / Staff
export type Role = 'admin' | 'nurse' | 'employee';
export type ContractType = 'CDI' | 'CDD' | 'Interim' | 'Stage';

export type Employee = {
    id: string;
    name: string;
    role: Role;
    qualifications?: string[]; // "CAP Petite Enfance", "Infirmière"
    contractType?: ContractType;
    assignedGroup?: string; // Default group
    email?: string;
    phone?: string;
    photoUrl?: string;
    isPresent: boolean;
};

// 3. Scheduling
export type Shift = {
    id: string;
    employeeId: string;
    roomId: string; // "Les Petits Loups"
    dayOfWeek: number; // 0=Sunday, 1=Monday...
    startTime: string; // "08:00"
    endTime: string; // "16:00"
};

// 3.5 Absences (NEW)
export type AbsenceType = 'sick' | 'vacation' | 'other';
export type Absence = {
    id: string;
    employeeId: string;
    startDate: string; // ISO Date "YYYY-MM-DD"
    endDate: string;   // ISO Date "YYYY-MM-DD"
    type: AbsenceType;
    reason?: string;
};

// 4. Activity
export type Activity = {
    id: string;
    title: string;
    description: string;
    date: string; // ISO DateTime
    roomId: string;
    targetAgeGroup?: string;
    maxParticipants?: number;
    assignedEmployeeIds: string[];
    participantChildIds?: string[];
    photos?: string[]; // URLs
};

// 5. Documents
export type DocumentStatus = 'pending' | 'signed' | 'approved';
export type Document = {
    id: string;
    title: string;
    type: 'contract' | 'policy' | 'medical';
    url: string;
    assignedToChildId: string;
    status: DocumentStatus;
    signedAt?: string;
};

// 6. Logs
export type LogType = 'bottle' | 'nap' | 'diaper' | 'activity' | 'arrival' | 'departure';
export type Log = {
    id: string;
    childId: string;
    type: LogType;
    label: string;
    timestamp: string;
    description?: string;
    author: string;
};

// 7. Notifications (NEW)
export type NotificationType = 'alert' | 'info' | 'success';
export type AppNotification = {
    id: string;
    message: string;
    type: NotificationType;
    read: boolean;
    createdAt: string;
};

// 8. Messages (NEW)
export type Message = {
    id: string;
    content: string;
    target: 'all' | 'parents' | 'staff';
    sentAt: string;
    author: string;
};

type AppState = {
    children: Child[];
    employees: Employee[];
    shifts: Shift[];
    absences: Absence[]; // NEW
    activities: Activity[];
    documents: Document[];
    logs: Log[];
    notifications: AppNotification[]; // NEW
    messages: Message[]; // NEW
};

type AppContextType = {
    state: AppState;

    // Actions
    addChild: (child: Omit<Child, 'id'>) => void;
    updateChild: (id: string, updates: Partial<Child>) => void;
    archiveChild: (id: string) => void;
    togglePresence: (childId: string) => void;

    addEmployee: (emp: Omit<Employee, 'id'>) => void;
    updateEmployee: (id: string, updates: Partial<Employee>) => void;
    removeEmployee: (id: string) => void;

    addShift: (shift: Omit<Shift, 'id'>) => void;
    deleteShift: (id: string) => void;

    addAbsence: (abs: Omit<Absence, 'id'>) => void; // NEW
    deleteAbsence: (id: string) => void; // NEW

    addActivity: (act: Omit<Activity, 'id'>) => void;

    addLog: (log: Omit<Log, 'id' | 'timestamp'>) => void;
    addDocument: (doc: Omit<Document, 'id' | 'status'>) => void;
    signDocument: (docId: string) => void;

    addNotification: (msg: string, type?: NotificationType) => void; // NEW
    markNotificationRead: (id: string) => void; // NEW

    addMessage: (msg: Omit<Message, 'id' | 'sentAt'>) => void; // NEW

    resetDemo: () => void;
};

// --- Mock Data ---
const MOCK_CHILDREN: Child[] = [
    { id: '1', firstName: 'Léo', lastName: 'Dupont', dob: '2022-05-15', group: 'Les Petits Loups', isPresent: true, allergies: [], parentId: 'p1' },
];

const MOCK_EMPLOYEES: Employee[] = [
    { id: 'e1', name: 'Sophie Dubreuil', role: 'nurse', contractType: 'CDI', qualifications: ['Infirmière'], assignedGroup: 'Les Petits Loups', isPresent: true },
    { id: 'e2', name: 'Marie Curie', role: 'admin', contractType: 'CDI', isPresent: true },
];

const MOCK_SHIFTS: Shift[] = [
    { id: 's1', employeeId: 'e1', roomId: 'Les Petits Loups', dayOfWeek: 1, startTime: '08:00', endTime: '16:00' }, // Monday
];

// --- Context ---
const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = useState<AppState>({
        children: MOCK_CHILDREN,
        employees: MOCK_EMPLOYEES,
        shifts: MOCK_SHIFTS,
        absences: [],
        activities: [],
        documents: [],
        logs: [],
        notifications: [],
        messages: [],
    });

    // Persistence
    useEffect(() => {
        const saved = localStorage.getItem('pause-calin-os-v4'); // Bump version to v4
        if (saved) {
            try {
                const loaded = JSON.parse(saved);
                // Schema Migration (Simple check)
                if (!loaded.absences) loaded.absences = [];
                if (!loaded.notifications) loaded.notifications = [];
                if (!loaded.messages) loaded.messages = [];
                setState(loaded);
            } catch (e) {
                console.error("Failed to load state", e);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('pause-calin-os-v4', JSON.stringify(state));
    }, [state]);

    // Actions
    const togglePresence = (childId: string) => {
        setState(prev => ({
            ...prev,
            children: prev.children.map(c => c.id === childId ? { ...c, isPresent: !c.isPresent } : c)
        }));
    };

    const addLog = (logData: Omit<Log, 'id' | 'timestamp'>) => {
        const newLog: Log = {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString(),
            ...logData,
        };
        setState(prev => ({ ...prev, logs: [newLog, ...prev.logs] }));
    };

    const addChild = (childData: Omit<Child, 'id'>) => {
        const newChild: Child = { ...childData, id: Math.random().toString(36).substr(2, 9) };
        setState(prev => ({ ...prev, children: [...prev.children, newChild] }));
    };

    const updateChild = (id: string, updates: Partial<Child>) => {
        setState(prev => ({
            ...prev,
            children: prev.children.map(c => c.id === id ? { ...c, ...updates } : c)
        }));
    };

    const archiveChild = (id: string) => {
        setState(prev => ({ ...prev, children: prev.children.filter(c => c.id !== id) }));
    };

    const addEmployee = (emp: Omit<Employee, 'id'>) => {
        const newEmp: Employee = { ...emp, id: Math.random().toString(36).substr(2, 9) };
        setState(prev => ({ ...prev, employees: [...prev.employees, newEmp] }));
    };

    const updateEmployee = (id: string, updates: Partial<Employee>) => {
        setState(prev => ({
            ...prev,
            employees: prev.employees.map(e => e.id === id ? { ...e, ...updates } : e)
        }));
    };

    const removeEmployee = (id: string) => {
        setState(prev => ({ ...prev, employees: prev.employees.filter(e => e.id !== id) }));
    };

    const addShift = (shift: Omit<Shift, 'id'>) => {
        const newShift: Shift = { ...shift, id: Math.random().toString(36).substr(2, 9) };
        setState(prev => ({ ...prev, shifts: [...prev.shifts, newShift] }));
    };

    const deleteShift = (id: string) => {
        setState(prev => ({ ...prev, shifts: prev.shifts.filter(s => s.id !== id) }));
    };

    // --- NEW ACTIONS ---
    const addAbsence = (abs: Omit<Absence, 'id'>) => {
        const newAbs: Absence = { ...abs, id: Math.random().toString(36).substr(2, 9) };
        setState(prev => ({ ...prev, absences: [...prev.absences, newAbs] }));
    };

    const deleteAbsence = (id: string) => {
        setState(prev => ({ ...prev, absences: prev.absences.filter(a => a.id !== id) }));
    };

    const addNotification = (message: string, type: NotificationType = 'info') => {
        const newNotif: AppNotification = {
            id: Math.random().toString(36).substr(2, 9),
            message,
            type,
            read: false,
            createdAt: new Date().toISOString()
        };
        setState(prev => ({ ...prev, notifications: [newNotif, ...prev.notifications] }));
    };

    const markNotificationRead = (id: string) => {
        setState(prev => ({
            ...prev,
            notifications: prev.notifications.map(n => n.id === id ? { ...n, read: true } : n)
        }));
    };

    const addMessage = (msg: Omit<Message, 'id' | 'sentAt'>) => {
        const newMsg: Message = {
            ...msg,
            id: Math.random().toString(36).substr(2, 9),
            sentAt: new Date().toISOString()
        };
        setState(prev => ({ ...prev, messages: [newMsg, ...prev.messages] }));
    };
    // -------------------

    const addActivity = (act: Omit<Activity, 'id'>) => {
        const newAct: Activity = { ...act, id: Math.random().toString(36).substr(2, 9) };
        setState(prev => ({ ...prev, activities: [...prev.activities, newAct] }));
    };

    const addDocument = (doc: Omit<Document, 'id' | 'status'>) => {
        const newDoc: Document = { ...doc, id: Math.random().toString(36).substr(2, 9), status: 'pending' };
        setState(prev => ({ ...prev, documents: [...prev.documents, newDoc] }));
    };

    const signDocument = (docId: string) => {
        setState(prev => ({
            ...prev,
            documents: prev.documents.map(d => d.id === docId ? { ...d, status: 'signed', signedAt: new Date().toISOString() } : d)
        }));
    };

    const resetDemo = () => {
        setState({
            children: MOCK_CHILDREN,
            employees: MOCK_EMPLOYEES,
            shifts: MOCK_SHIFTS,
            absences: [],
            activities: [],
            documents: [],
            logs: [],
            notifications: [],
            messages: []
        });
        window.location.reload();
    };

    return (
        <AppContext.Provider value={{
            state,
            togglePresence, addLog,
            addChild, updateChild, archiveChild,
            addEmployee, updateEmployee, removeEmployee,
            addShift, deleteShift,
            addAbsence, deleteAbsence,
            addActivity,
            addDocument, signDocument,
            addNotification, markNotificationRead,
            addMessage,
            resetDemo
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
