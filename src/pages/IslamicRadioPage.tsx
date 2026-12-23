import React from 'react';
import { VintageIslamicRadioSanctuary } from '../components/radio/VintageIslamicRadioSanctuary';

interface IslamicRadioPageProps {
  initialStationId?: string;
}

export const IslamicRadioPage: React.FC<IslamicRadioPageProps> = ({ initialStationId }) => {
  return (
    <VintageIslamicRadioSanctuary
      initialTab="radio"
      initialStationId={initialStationId}
    />
  );
};
