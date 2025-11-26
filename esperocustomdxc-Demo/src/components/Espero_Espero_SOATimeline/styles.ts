export const stylesObj = visitWidth => {
  return {
    parentContainer: {
      margin: '8px 0px',
      backgroundColor: '#ffffff',
      maxWidth: '550px'
    },
    headerText: {
      marginBottom: 20,
      color: '#FC1921'
    },
    gridContainer: {
      position: 'relative',
      margin: 0,
      boxShadow: 'rgba(0, 0, 0, 0.2) 0px 0.125rem 0.5rem',
      padding: 'calc(2rem) calc(2rem)',
      borderRadius: '0.5rem'
    },
    visitLI: {
      position: 'relative',
      paddingBottom: 30,
      listStyleType: 'none'
    },
    procedurePseudo: {
      content: `''`,
      position: 'absolute',
      top: 35.5,
      bottom: 0,
      width: 0.75,
      backgroundColor: 'gray',
      // background: '#eaeaea',
      left: '125px',
      // left: `${75 + visitWidth / 2}px`,
      // left: `${75 + (visitLength || 1) * (visitLength && visitLength < 8 ? 3 : 4)}px`,
      borderRadius: 2
    },
    itemHeader: {
      display: 'inline-block',
      // boxShadow: 'rgba(104, 31, 195, 0.1) 0px 0px 0px 0.0625rem inset',
      border: '1px solid gray',
      padding: '8px 25px',
      borderRadius: 10,
      position: 'relative',
      // left: 50,
      marginBottom: 20
    },
    dayweek: {
      border: '1px solid gray',
      padding: '8px 25px',
      borderRadius: 10,
      position: 'relative',
      left: -20,
      marginBottom: 20
    },
    expectedTime: {
      textAlign: 'center',
      backgroundColor: '#FC1921',
      borderRadius: 'calc(0.125rem)',
      color: '#FFFFFF',
      boxShadow: 'rgba(104, 31, 195, 0.1) 0px 0px 0px 0.0625rem inset',
      padding: '2px 4px',
      minWidth: '50px'
    },
    procedureItem: {
      padding: 8,
      boxShadow: 'lightgray 0px 0.1rem 0.1rem',
      borderRadius: 10,
      border: '1px solid #ECECEC'
    },
    procedureCost: {
      backgroundColor: 'rgb(212, 247, 213)',
      borderRadius: 'calc(0.125rem)',
      color: 'rgb(21, 111, 53)',
      boxShadow: 'rgba(21, 111, 53, 0.1) 0px 0px 0px 0.0625rem inset',
      display: 'inline-block',
      fontSize: 'max(0.75rem, 12px)',
      fontWeight: 'bold',
      lineHeight: 'calc(1.25rem)',
      padding: '0px 0.5rem',
      textTransform: 'uppercase'
    }
  };
};
