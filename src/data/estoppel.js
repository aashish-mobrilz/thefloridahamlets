// Demonstration Estoppel Certificate records per resident/lot (for property purchase/closing).

export const INITIAL_ESTOPPEL_RECORDS = [
  {
    id: 'est-101',
    residentId: 'res-01',
    lotId: 'lot-01',
    title: 'HOA Estoppel Certificate - Property Closing',
    issuedDate: '2026-08-15',
    status: 'Issued',
    notes: 'Confirms $0.00 past-due balance at property closing.',
    pdfLabel: 'Lot-01-Estoppel-Certificate-Demo.pdf',
  },
  {
    id: 'est-102',
    residentId: 'res-02',
    lotId: 'lot-02',
    title: 'HOA Estoppel Certificate - Refinance / Sale',
    issuedDate: '2026-11-04',
    status: 'Pending',
    notes: 'Awaiting final Board signature for closing package.',
    pdfLabel: 'Lot-02-Estoppel-Draft-Demo.pdf',
  },
];
