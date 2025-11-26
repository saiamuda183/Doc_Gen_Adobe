import PropTypes from 'prop-types';
import { Grid, Text,Card } from '@pega/cosmos-react-core';
import { stylesObj } from './styles';
import VisitElement from './visit';

const EsperoEsperoSoaTimeline = (props: { inputData: any; }) => {
  const { inputData } = props;
  const value = JSON.parse(inputData);
  const styles = stylesObj();
  return (
    <div style={styles.parentContainer}>
      <Grid as='ol' style={styles.gridContainer}>
        <h3 style={styles.headerText}>Schedule of Activities</h3>
        {value != undefined && value != null ? (
          value.map((item: any, index: string) => {
            return <VisitElement key={'colrows' + index} item={item} index={index} value={value} />;
          })
        ) : (
          <Card>
            <Text>No Data available. Something went wrong. Please try again after sometime.</Text>
          </Card>
        )}
      </Grid>
    </div>
  );
};

EsperoEsperoSoaTimeline.defaultProps = {
  inputData: '[]'
};

EsperoEsperoSoaTimeline.propTypes = {
  inputData: PropTypes.string.isRequired
};

export default EsperoEsperoSoaTimeline;
