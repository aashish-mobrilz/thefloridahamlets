// 51 demonstration lot/home records representing The Florida Hamlets (established 2001).
// Non-identifying demonstration addresses are used because exact lot street numbers were not supplied.

const demoResidentLinks = {
  1: ['res-01', 'res-07'], // Demonstrates one home linked to multiple resident accounts
  2: ['res-02'],
  3: ['res-03'],
  4: ['res-04'],
  5: ['res-05'],
  6: ['res-06'],
};

export const INITIAL_HOMES = Array.from({ length: 51 }, (_, index) => {
  const lotNumber = index + 1;
  const padded = String(lotNumber).padStart(2, '0');
  const linkedResidentIds = demoResidentLinks[lotNumber] || [];
  const isInactiveDemo = lotNumber === 6;

  return {
    id: `lot-${padded}`,
    lotNumber: `Lot ${padded}`,
    address: `${2500 + lotNumber} Hamlets Lane (Demo)`,
    occupancyStatus: isInactiveDemo ? 'Inactive / Transition' : 'Owner-Occupied (Demo)',
    accountStatus: isInactiveDemo ? 'Inactive' : 'Active',
    linkedResidentIds,
    notes:
      lotNumber === 1
        ? 'Shared household example: two resident accounts linked to one lot.'
        : 'Demonstration lot record for prototype review.',
  };
});
