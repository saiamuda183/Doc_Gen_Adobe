import { Grid, Text, SummaryItem, Flex } from '@pega/cosmos-react-core';
import { stylesObj } from './styles';
import { useEffect, useState } from 'react';

const VisitElement = ({ item, index, value }) => {
  const styles = stylesObj();

  return (
    <li style={styles.visitLI}>
      <div style={{ display: 'flex' }}>
        <div>
          {value.length - 1 !== index && <div style={styles.procedurePseudo} />}
          <div style={{ textAlign: 'center', width: 250 }}>
            <Text variant='h4' style={styles.itemHeader}>
              {item.visit}
            </Text>
          </div>
        </div>
        <Text variant='h5' style={styles.dayweek}>
          {item.dayweek}
        </Text>
      </div>
      {item.procedures &&
        item.procedures.length > 0 &&
        item.procedures.map((procedure, index) => (
          <Grid
            key={'procedureKey' + index}
            container={{ cols: '0.6fr 1.5fr 4fr', alignItems: 'center', pad: 1 }}
            sm={{ cols: 'auto auto 1fr' }}
            as={'ol'}
          >
            <Text variant='h6' style={styles.expectedTime}>
              {procedure.expectedtime}
            </Text>
            <Text></Text>
            <Flex
              container={{ pad: 1, gap: 2, justify: 'space-between', alignItems: 'center' }}
              xs={{ container: { gap: 0 } }}
              style={styles.procedureItem}
            >
              <SummaryItem secondary={procedure.procedurename} />
              <Text style={styles.procedureCost}>{procedure.procedurecost}</Text>
            </Flex>
          </Grid>
        ))}
    </li>
  );
};

export default VisitElement;

const Connector = ({ item, value, index }) => {
  const [styles, setStyles] = useState({});
  useEffect(() => {
    setStyles(stylesObj(document.getElementById('connector').clientWidth));
  }, []);

  return (
    <div>
      {value.length - 1 !== index && <div style={styles.procedurePseudo} />}
      <Text variant='h4' style={styles.itemHeader} id='connector'>
        {item.visit}
      </Text>
    </div>
  );
};
