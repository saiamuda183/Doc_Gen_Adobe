import { useState } from 'react';
import { withKnobs, text, boolean } from '@storybook/addon-knobs';
import type { Meta, StoryObj } from '@storybook/react';

import EsperoEsperoSoaTimeline from './index';

const meta: Meta<typeof EsperoEsperoSoaTimeline> = {
  title: 'EsperoEsperoSoaTimeline',
  component: EsperoEsperoSoaTimeline,
  excludeStories: /.*Data$/
};

export default meta;
type Story = StoryObj<typeof EsperoEsperoSoaTimeline>;

export const baseEsperoEsperoSoaTimeline : Story = (args: any) => {
  const [value] = useState(
    '[ { "visit": "Visit 1", "dayweek":"D1", "procedures": [ { "procedurecost": "$100", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" } ] }, { "visit": "Visit 2", "dayweek":"D2", "procedures": [ { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" }, { "procedurecost": "$5000", "procedurename": "Procedure  3 heading", "expectedtime": "6 Hrs" } ] }, { "visit": "Visit 3", "dayweek":"D3", "procedures": [ { "procedurecost": "$300", "procedurename": "Procedure 3", "expectedtime": "1Hr" } ] }, { "visit": "Visit 4", "dayweek":"D4", "procedures": [ { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" } ] }, { "visit": "Visit 5", "dayweek":"D1", "procedures": [ { "procedurecost": "$100", "procedurename": "Procedure  1 heading", "expectedtime": "1Hr" } ] }, { "visit": "Visit 6", "dayweek":"D1", "procedures": [ { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" }, { "procedurecost": "$10000", "procedurename": "Procedure  3 heading", "expectedtime": "6 Hrs" } ] }, { "visit": "Visit 7", "dayweek":"D1", "procedures": [ { "procedurecost": "$300", "procedurename": "Procedure 3", "expectedtime": "1Hr" } ] }, { "visit": "Visit 8", "dayweek":"D1", "procedures": [ { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" }, { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" } ] }, { "visit": "Visit 9", "dayweek":"D1", "procedures": [ { "procedurecost": "$100", "procedurename": "Procedure  1 heading", "expectedtime": "1Hr" } ] }, { "visit": "Visit 10", "dayweek":"D1", "procedures": [ { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" }, { "procedurecost": "$10000", "procedurename": "Procedure  3 heading", "expectedtime": "6 Hrs" } ] }, { "visit": "Visit 11", "dayweek":"D1", "procedures": [ { "procedurecost": "$300", "procedurename": "Procedure 3", "expectedtime": "1Hr" } ] }, { "visit": "Visit 12", "dayweek":"D1", "procedures": [ { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" }, { "procedurecost": "$500", "procedurename": "Procedure  1 heading", "expectedtime": "5 Hrs" }, { "procedurecost": "$1000", "procedurename": "Procedure 2 heading", "expectedtime": "10 Hrs" } ] } ]'
  );

  const props = {
    inputData: value,
    testId: text('Test id', 'text-12344566')
  };

  return (
    <>
      <EsperoEsperoSoaTimeline {...props} />
    </>
  );
};



baseEsperoEsperoSoaTimeline.args = {
};
