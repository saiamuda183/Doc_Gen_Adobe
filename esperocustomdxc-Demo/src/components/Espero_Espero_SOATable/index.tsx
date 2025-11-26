import PropTypes from 'prop-types';
import StyledBluevoirCustomLibSoatableWrapper from './styles';
import { Card, Text } from '@pega/cosmos-react-core';
import { useState, useEffect, useRef } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import html2canvas from 'html2canvas';
// import { styled } from '@mui/material/styles';
// import Checkmark from './checkmark.png';

// Duplicated runtime code from Constellation Design System Component

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
const EsperoEsperoSoaTable = (props: { getPConnect?: any; soaTableData?: any; proceduresList?: any; categoryField?: any; visitField?: any; weekdayField?: any; visitWindowField?: any; generateImage?: any; }) => {
  const {
    soaTableData,
    proceduresList,
    categoryField,
    visitField,
    weekdayField,
    visitWindowField,
    generateImage
  } = props;

  const elementRef = useRef();

  const visits = JSON.parse(soaTableData);
  const uniqueProcedures = JSON.parse(proceduresList);

  //console.log(visits);
  let [categoriesColumns, setCategoriesColumns] = useState([]);
  let [categoriesMap, setCategoriesMap] = useState({});
  let [tableColumns, setTableColumns] = useState([]);
  let [tableCells, setTableCells] = useState([]);
  let [dayWeekData, setDayWeekData] = useState([]);
  let [visitWindowData, setVisitWindowData] = useState([]);
  let [tableData, setTableData] = useState({});
  const [rows, setRows] = useState([]);

  useEffect(() => {
    if (visits != null && visits.length > 0) {
      //categories row data
      let categoriesMap = {};
      let tempTableMap = {};

      //visits row data
      let tableColumnsArr = [{ id: 'visitkey', label: 'Visit', align: 'right' }];
      let visitsCells = [
        <TableCell key={'visitkey'} align='center' style={{ fontWeight: 700 }}>
          {visitField != null ? visitField : 'Study Visit'}
        </TableCell>
      ];

      //Day/week row data
      let dayCells = [
        <TableCell key={'dayweekkey'} align='center' style={{ fontWeight: 700 }}>
          {weekdayField != null ? weekdayField : 'Study Week / Day'}
        </TableCell>
      ];

      //Visit window(days)
      let visitWindowsCells = [
        <TableCell key={'visitwindowkey'} align='center' style={{ fontWeight: 700 }}>
          {visitWindowField != null ? visitWindowField : 'Visit Window (Days)'}
        </TableCell>
      ];

      //Looping visits to create Visits & Day/week headers,
      visits.forEach((visit:any, index:number) => {
        if (visit.categoryname != null) {
          categoriesMap[`visitkey${index}`] = visit.categoryname;
        }

        tableColumnsArr.push({
          id: `visitkey${index}`,
          label: visit.visit,
          align: 'center'
        });

        visitsCells.push(
          <TableCell key={`visitkey${index}`} align={'center'} style={{ fontWeight: 700 }}>
            {visit.visit}
          </TableCell>
        );

        dayCells.push(
          <TableCell key={`dayweekkey${index}`} align={'center'} style={{ fontWeight: 700 }}>
            {visit.dayweek}
          </TableCell>
        );

        visitWindowsCells.push(
          <TableCell key={`visitwindowkey${index}`} align={'center'} style={{ fontWeight: 700 }}>
            {visit.visitwindow}
          </TableCell>
        );

        //Looping procedures to create procedures map
        let procedures = visit.procedures;

        if (procedures != null) {
          let tempProcedureList: any[] = [];

          procedures.map((procedure: { procedurename: string | number; value: number | null; expectedtime: null; }) => {
            tempProcedureList.push(procedure.procedurename);
            if (tempTableMap[procedure.procedurename] != null) {
              tempTableMap[procedure.procedurename] = [
                ...tempTableMap[procedure.procedurename],
                ...[
                  {
                    value: procedure.value != null && procedure.value === 1 ? 1 : 0,
                    expectedtime: procedure.expectedtime != null ? procedure.expectedtime : ''
                  }
                ]
              ];
            } else {
              tempTableMap[procedure.procedurename] = [
                {
                  value: procedure.value != null && procedure.value === 1 ? 1 : 0,
                  expectedtime: procedure.expectedtime != null ? procedure.expectedtime : ''
                }
              ];
            }
          });
          // console.log(tempProcedureList);
          uniqueProcedures.map(procedure => {
            if (!tempProcedureList.includes(procedure)) {
              // console.log(procedure);
              if (tempTableMap[procedure] != null) {
                tempTableMap[procedure] = [
                  ...tempTableMap[procedure],
                  ...[
                    {
                      value: 0,
                      expectedtime: ''
                    }
                  ]
                ];
              } else {
                tempTableMap[procedure] = [
                  {
                    value: 0,
                    expectedtime: ''
                  }
                ];
              }
            }
          });
        }
      });

      //Updating the state variables
      setCategoriesMap(categoriesMap);
      setTableCells(visitsCells);
      setDayWeekData(dayCells);
      setVisitWindowData(visitWindowsCells);
      setTableData(tempTableMap);
      setTableColumns(tableColumnsArr);
      // console.log(tempTableMap, '----------', tableColumnsArr);
    }
  }, []);

  useEffect(() => {
    // console.log(tableColumns, '>><??');
    if (tableColumns != null && tableColumns != undefined) {
      let categoriesCells = [
        <TableCell
          key={'categorykey'}
          align='center'
          // colSpan={1}
          style={{ fontWeight: 700 }}
          width={200}
        >
          {categoryField != null ? categoryField : 'Study Period'}
        </TableCell>
      ];

      let skipValue = 0;
      for (let i = 1; i < tableColumns.length; i++) {
        const value = categoriesMap[tableColumns[i].id];
        let colspanValue = 1;
        if (i < skipValue) {
          continue;
        } else {
          for (let j = i + 1; j < tableColumns.length; j++) {
            if (categoriesMap[tableColumns[i].id] === categoriesMap[tableColumns[j].id]) {
              colspanValue += 1;
              skipValue = j + 1;
            } else {
              // skipValue = 0;
              break;
            }
          }
          categoriesCells.push(
            <TableCell
              key={`categorykey` + i}
              align={tableColumns[i].align}
              colSpan={colspanValue}
              style={{ fontWeight: 700 }}
            // width='300'
            >
              {value}
            </TableCell>
          );
        }
      }

      const rowsArray = [];
      if (tableData != null) {
        for (const procedure in tableData) {
          // console.log(procedure, 'procedureeeeeeeeeeeeeeeeee');
          let obj = { visitkey: procedure };
          if (tableData[procedure] != null) {
            tableData[procedure].forEach((x, i) => {
              if (tableColumns[i + 1] != null && tableColumns[i + 1].id != null) {
                obj[tableColumns[i + 1].id] = { value: x.value, expectedtime: x.expectedtime };
              }
            });
          }
          rowsArray.push(obj);
        }
      }
      // console.log(rowsArray, '>>>>>>>>>>>>>>>..rowsArray');
      setRows(rowsArray);
      setCategoriesColumns(categoriesCells);
    }
  }, [tableColumns]);

  const sleep = m => new Promise(r => setTimeout(r, m));

  useEffect(async () => {
    if (generateImage) {
      //console.log(elementRef.current);
      await sleep(500);
      //console.log(elementRef.current.scrollWidth); console.log(elementRef.current.clientWidth); console.log(elementRef.current.offsetWidth);
      const canvas = await html2canvas(elementRef.current, { scrollY: -window.scrollY, scrollX: -window.scrollX });
      await sleep(500);
      const data = canvas.toDataURL('image/jpg');
      //console.log("image content:", data);
      PCore.getContextTreeManager().addFieldNode(
        props.getPConnect().getContextName(),
        props.getPConnect().getPageReference(),
        props.getPConnect().viewName,
        ".FileEncodedBuffer",
        data,
        { isInsideList: true });
      props.getPConnect().setValue(".FileEncodedBuffer", data);
    }
  }, []);

  return visits != null ? (
    <StyledBluevoirCustomLibSoatableWrapper>
      {categoriesColumns != null && tableColumns != null && rows != null ? (
        <Paper sx={{ width: '100%' }}>
          <TableContainer sx={{ maxHeight: 3000, maxWidth: 4000 }}>
            <Table stickyHeader size='small' aria-label='sticky table' ref={elementRef}>
              <TableHead>
                <TableRow
                  style={{ zIndex: 10000 }}
                  sx={{ 'td,th': { border: '1px solid lightgray' } }}
                >
                  {[...categoriesColumns]}
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  ...[
                    <TableRow sx={{ 'td,th': { border: '1px solid lightgray' } }}>
                      {[...tableCells]}
                    </TableRow>,
                    <TableRow sx={{ 'td,th': { border: '1px solid lightgray' } }}>
                      {[...dayWeekData]}
                    </TableRow>,
                    <TableRow sx={{ 'td,th': { border: '1px solid lightgray' } }}>
                      {[...visitWindowData]}
                    </TableRow>
                  ],
                  ...rows.map((row, i) => {
                    return (
                      <TableRow
                        hover
                        role='checkbox'
                        tabIndex={-1}
                        key={row.visitkey + i}
                        sx={{ 'td,th': { border: '1px solid lightgray' } }}
                      >
                        {tableColumns.map((column, i) => {
                          const rowData = row[column.id];
                          return i != 0 ? (
                            <Tooltip
                              // key={column.id + i}
                              title={
                                rowData.expectedtime ? `Expected Time: ${rowData.expectedtime}` : ''
                              }
                              placement='top-start'
                              arrow
                            >
                              <TableCell key={column.id + i} align={column.align}>
                                {rowData.value === 1 ? (
                                  // <img src={Checkmark} width='20' height='20' alt='Done' />
                                  <div style={{ fontWeight: 700, color: 'rgb(104, 31, 195)' }}>
                                    X
                                  </div>
                                ) : (
                                  // <Text className='banner'>{rowData.expectedtime}</Text>
                                  ''
                                )}
                              </TableCell>
                            </Tooltip>
                          ) : (
                            <TableCell key={column.id + i} align={column.align}>
                              {rowData}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    );
                  })
                ]}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      ) : (
        <Card>
          <div className='loader'></div>
        </Card>
      )}
    </StyledBluevoirCustomLibSoatableWrapper>
  ) : (
    <Card style={{ boxShadow: 'rgba(0, 0, 0, 0.2) 0px 0.125rem 0.5rem', padding: 10 }}>
      <Text>No Data available. Something went wrong. Please try again after sometime.</Text>
    </Card>
  );
};

EsperoEsperoSoaTable.defaultProps = {
  soaTableData: '[]'
};

EsperoEsperoSoaTable.propTypes = {
  soaTableData: PropTypes.string
};

export default EsperoEsperoSoaTable;
