import { createContext, useContext, useState } from 'react';
import { INITIAL_HOMES } from '../data/homes';
import { INITIAL_RESIDENTS, DEMO_ADMIN_USER } from '../data/residents';
import { INITIAL_LEDGER_ENTRIES } from '../data/ledger';
import { INITIAL_ARC_REQUESTS } from '../data/arc';
import { INITIAL_ESTOPPEL_RECORDS } from '../data/estoppel';
import { INITIAL_FINANCIAL_DOCUMENTS, INITIAL_RESOURCES } from '../data/documents';
import { INITIAL_ANNOUNCEMENTS } from '../data/announcements';
import { DUES_OPTIONS } from '../data/payment-options';

const PrototypeContext = createContext(null);

// Client-selected Version C layout mix from 2026-12-15 feedback
const VERSION_C_SECTIONS = {
  home: 'B',
  news: 'B',
  resources: 'A',
  finances: 'B',
  dues: 'A',
  contact: 'B',
  about: 'B',
  chrome: 'B',
};

export function PrototypeProvider({ children }) {
  const designVersion = 'C';
  const [authRole, setAuthRole] = useState('visitor'); // 'visitor' | 'resident' | 'admin'
  const [activeResidentId, setActiveResidentId] = useState('res-01');

  const [homes, setHomes] = useState(INITIAL_HOMES);
  const [residents, setResidents] = useState(INITIAL_RESIDENTS);
  const [ledgerEntries, setLedgerEntries] = useState(INITIAL_LEDGER_ENTRIES);
  const [arcRequests, setArcRequests] = useState(INITIAL_ARC_REQUESTS);
  const [estoppelRecords, setEstoppelRecords] = useState(INITIAL_ESTOPPEL_RECORDS);
  const [financialDocuments, setFinancialDocuments] = useState(INITIAL_FINANCIAL_DOCUMENTS);
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [duesOptions, setDuesOptions] = useState(DUES_OPTIONS);

  const [pdfPreview, setPdfPreview] = useState(null);

  const activeResident =
    residents.find((r) => r.id === activeResidentId) || residents[0];

  const currentUser =
    authRole === 'admin'
      ? DEMO_ADMIN_USER
      : authRole === 'resident'
      ? activeResident
      : null;

  const signInAs = (role, residentId) => {
    setAuthRole(role);
    if (residentId) {
      setActiveResidentId(residentId);
    }
  };

  const signOut = () => {
    setAuthRole('visitor');
  };

  const isSectionVersionB = (section) => {
    return (VERSION_C_SECTIONS[section] || 'B') === 'B';
  };

  const value = {
    designVersion,
    isSectionVersionB,
    authRole,
    setAuthRole,
    activeResidentId,
    setActiveResidentId,
    activeResident,
    currentUser,
    signInAs,
    signOut,
    homes,
    setHomes,
    residents,
    setResidents,
    ledgerEntries,
    setLedgerEntries,
    arcRequests,
    setArcRequests,
    estoppelRecords,
    setEstoppelRecords,
    financialDocuments,
    setFinancialDocuments,
    resources,
    setResources,
    announcements,
    setAnnouncements,
    duesOptions,
    setDuesOptions,
    pdfPreview,
    setPdfPreview,
  };

  return (
    <PrototypeContext.Provider value={value}>
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const ctx = useContext(PrototypeContext);
  if (!ctx) {
    throw new Error('usePrototype must be used inside PrototypeProvider');
  }
  return ctx;
}
