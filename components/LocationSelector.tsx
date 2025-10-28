
import React from 'react';
import { US_STATES } from '../constants';

interface LocationSelectorProps {
  selectedState: string;
  onStateChange: (state: string) => void;
  county: string;
  onCountyChange: (county: string) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({
  selectedState,
  onStateChange,
  county,
  onCountyChange,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="state" className="block text-sm font-medium text-brand-gray-100 mb-2">
          2. Select State
        </label>
        <select
          id="state"
          name="state"
          value={selectedState}
          onChange={(e) => onStateChange(e.target.value)}
          className="block w-full rounded-md border-0 bg-white/5 py-2 pl-3 pr-10 text-white shadow-sm ring-1 ring-inset ring-brand-gray-700 focus:ring-2 focus:ring-inset focus:ring-brand-blue sm:text-sm sm:leading-6"
        >
          {US_STATES.map((state) => (
            <option key={state.abbreviation} value={state.abbreviation}>
              {state.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="county" className="block text-sm font-medium text-brand-gray-100 mb-2">
          3. Enter County
        </label>
        <input
          type="text"
          name="county"
          id="county"
          value={county}
          onChange={(e) => onCountyChange(e.target.value)}
          placeholder="e.g., Los Angeles"
          className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-brand-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-brand-blue sm:text-sm sm:leading-6"
        />
      </div>
    </div>
  );
};

export default LocationSelector;
