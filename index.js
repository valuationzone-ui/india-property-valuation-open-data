'use strict';
const fs = require('fs');
const path = require('path');

function load(file) {
  return JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8'));
}

module.exports = {
  stampDuty2026: () => load('india-stamp-duty-rates-2026.json'),
  stampDutyOfficialCheck: () => load('india-stamp-duty-official-check-2026.json'),
  ciiTable: () => load('india-cii-indexation-table-2001-2027.json'),
  landUnits: () => load('india-land-units-by-state-2026.json'),
  circleRateTerms: () => load('india-circle-rate-terms-2026.json'),
  landRecordsPortals: () => load('india-land-records-portals-2026.json'),
  hallmarkingDistricts: () => load('india-mandatory-hallmarking-districts-2026.json'),
  cities: () => load('india-city-valuation-directory-2026.json'),
  homepage: 'https://valuationzone.in/open-data/',
};
