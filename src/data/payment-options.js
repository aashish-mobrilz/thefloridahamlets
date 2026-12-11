// Confirmed project facts & payment options from SOW / implementationplan.md
// Note: Amounts are preserved exactly as specified in implementationplan.md §6.1.E & §7.2.

export const COMMUNITY_INFO = {
  name: 'The Florida Hamlets Homeowners Association',
  shortName: 'The Florida Hamlets',
  established: 2001,
  homeCount: 51,
  email: 'hoa@thefloridahamlets.com',
  dropBoxAddress: '2539 Hamlets Lane',
  cityStateZip: 'Kissimmee, FL 34746',
  amenitiesDisclosure:
    'The Florida Hamlets is a 51-home single-family community established in 2001. Unlike larger HOAs, the community does not have a shared pool, clubhouse, or shared green spaces, and is surrounded by protected conservation wetland.',
  amenityPoints: [
    {
      title: 'No Community Pool',
      description: 'Most homes in the community have their own private pools.',
    },
    {
      title: 'No Clubhouse',
      description:
        'Without a shared clubhouse, residents avoid higher ongoing facility maintenance assessments.',
    },
    {
      title: 'No Shared Green Spaces',
      description:
        'The neighborhood is bordered by protected conservation wetland, helping preserve natural surroundings without nearby over-development.',
    },
  ],
};

export const DUES_OPTIONS = [
  {
    id: 'monthly',
    label: 'Monthly',
    cycle: 'Monthly',
    amount: null,
    amountDisplay: 'Pending Client Input',
    scheduleNote: 'Monthly amount and Square link to be supplied by the client.',
    squareUrl: null,
    status: 'pending-input',
  },
  {
    id: 'quarterly-onetime',
    label: 'Quarterly — One-Time',
    cycle: 'Quarterly',
    amount: 310.55,
    amountDisplay: '$310.55',
    scheduleNote: 'Due January 1, April 1, July 1, and October 1.',
    squareUrl: 'https://square.link/u/z8eY0ElG',
    status: 'available',
  },
  {
    id: 'quarterly-recurring',
    label: 'Quarterly — Recurring',
    cycle: 'Quarterly',
    amount: 310.55,
    amountDisplay: '$310.55',
    scheduleNote: 'Recurring dates: January 1, April 1, July 1, and October 1.',
    squareUrl: null,
    status: 'pending-link',
  },
  {
    id: 'semi-annual',
    label: 'Semi-Annual',
    cycle: 'Semi-Annual',
    amount: 620.7,
    amountDisplay: '$620.70',
    scheduleNote: 'Covers two quarters. (Figure preserved per SOW for Board confirmation.)',
    squareUrl: 'https://square.link/u/wItri5CY',
    status: 'available',
  },
  {
    id: 'annual',
    label: 'Annual',
    cycle: 'Annual',
    amount: 1241.26,
    amountDisplay: '$1,241.26',
    scheduleNote:
      'Covers full year. (Preserved per SOW; live placeholder site displayed $1,241.40 — flagged for Board confirmation.)',
    squareUrl: null,
    status: 'pending-link',
  },
  {
    id: 'custom-fine',
    label: 'Custom Fine / Other Assessment',
    cycle: 'One-Time',
    amount: null,
    amountDisplay: 'Variable (Client Square Link)',
    scheduleNote: 'Used for custom fines or specific Board-approved assessments.',
    squareUrl: null,
    status: 'pending-input',
  },
];

export const ALTERNATIVE_PAYMENT_METHODS = {
  zelle: {
    payee: 'hoa@thefloridahamlets.com',
    qrAssetAvailable: false,
    instructions: [
      'Open your bank’s Zelle transfer feature.',
      'Send payment to payee email: hoa@thefloridahamlets.com.',
      'Include your Lot number and street address in the Zelle memo.',
      'Note: Zelle payments are manually verified by the Board and posted to your resident ledger.',
    ],
  },
  checkDropBox: {
    address: '2539 Hamlets Lane',
    cityStateZip: 'Kissimmee, FL 34746',
    payableTo: 'The Florida Hamlets Homeowners Association',
    instructions: [
      'Make checks or money orders payable to "The Florida Hamlets Homeowners Association".',
      'Write your Lot number and property address on the memo line.',
      'Deliver or mail to the HOA drop-box at 2539 Hamlets Lane, Kissimmee, FL 34746.',
      'Note: Check payments are manually recorded on your ledger after Board verification.',
    ],
  },
};

export const LATE_FEE_FAQ = [
  {
    id: 'when-dues-due',
    question: 'When are quarterly HOA dues due?',
    answer:
      'Quarterly dues are due on January 1, April 1, July 1, and October 1 of each year.',
  },
  {
    id: 'when-late-fees-begin',
    question: 'When do late fees begin under the By-Laws?',
    answer:
      'Per By-Laws Section 6, late fees begin on the 15th of the due quarter and continue every two weeks thereafter until the balance is paid.',
  },
  {
    id: 'payment-verification',
    question: 'How are Square, Zelle, and check payments reflected in my Resident Portal?',
    answer:
      'In the production WordPress workflow, Square, Zelle, and check payments are manually verified by the Board before being posted as paid entries in your resident ledger. This prototype demonstrates that workflow with sample data.',
  },
];

export const HOME_FAQ = [
  ...LATE_FEE_FAQ,
  {
    id: 'community-amenities',
    question: 'Does The Florida Hamlets have a community pool, clubhouse, or green spaces?',
    answer:
      'No. The Florida Hamlets consists of 51 single-family homes established in 2001, and does not have a shared pool, clubhouse, or shared green spaces. The neighborhood is bordered by protected conservation wetland.',
  },
  {
    id: 'resident-portal-access',
    question: 'How do I get access to the Resident Portal and Private Financial Postings?',
    answer:
      'Resident Portal access is invite-only—there is no public registration. Contact the Board at hoa@thefloridahamlets.com to request an invitation for your lot.',
  },
];
