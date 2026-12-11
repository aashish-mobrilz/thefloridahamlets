// Demonstration ARC (Architectural Change Request) records.
// Clearly marked as illustrative sample data for prototype review.

export const INITIAL_ARC_REQUESTS = [
  {
    id: 'arc-01',
    residentId: 'res-01',
    lotId: 'lot-01',
    title: 'Exterior Repaint — Neutral Coastal Palette (Demo)',
    submissionDate: '2026-11-12',
    approvalDate: '2026-11-24',
    status: 'Approved',
    boardNotes:
      'Approved by Architectural Review Committee. Paint swatches align with community guidelines.',
    pdfLabel: 'ARC-2026-011-Approved-Placeholder.pdf',
  },
  {
    id: 'arc-02',
    residentId: 'res-01',
    lotId: 'lot-01',
    title: 'Rear Patio Screen Enclosure Extension (Demo)',
    submissionDate: '2027-01-05',
    approvalDate: null,
    status: 'Pending',
    boardNotes: 'Under Board review; awaiting site setback confirmation.',
    pdfLabel: 'ARC-2027-002-Submission-Placeholder.pdf',
  },
  {
    id: 'arc-03',
    residentId: 'res-02',
    lotId: 'lot-02',
    title: 'Driveway Paver Replacement (Demo)',
    submissionDate: '2026-10-18',
    approvalDate: '2026-10-29',
    status: 'Approved',
    boardNotes: 'Approved. Drainage slope must remain away from neighboring lot.',
    pdfLabel: 'ARC-2026-009-Approved-Placeholder.pdf',
  },
  {
    id: 'arc-04',
    residentId: 'res-05',
    lotId: 'lot-05',
    title: 'Front Yard 6-Foot Privacy Fence Proposal (Demo)',
    submissionDate: '2026-09-14',
    approvalDate: null,
    status: 'Rejected',
    boardNotes:
      'Rejected per Declaration of Covenants front-setback restriction. Side/rear 6ft fence may be resubmitted.',
    pdfLabel: 'ARC-2026-007-Decision-Placeholder.pdf',
  },
  {
    id: 'arc-05',
    residentId: 'res-04',
    lotId: 'lot-04',
    title: 'Solar Roof Panel Installation (Demo)',
    submissionDate: '2027-01-09',
    approvalDate: null,
    status: 'Pending',
    boardNotes: 'Pending Florida Statute & HOA placement review.',
    pdfLabel: 'ARC-2027-004-Submission-Placeholder.pdf',
  },
];
