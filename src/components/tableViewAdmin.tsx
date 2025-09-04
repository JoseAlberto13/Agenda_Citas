import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import BasicTooltipActions from './componente_Actions';

function createData(name, date, doctor, especialidad, accion) {
  return { name, date, doctor, especialidad, accion };
}

const rows = [
  createData('José', '13-04-2026 12:10hrs', 'Hernán', 'Ortodoncia', <BasicTooltipActions />),
  createData('Pedro', '14-04-2026 10:00hrs', 'Gerardo', 'Maxilofacial', <BasicTooltipActions />),
  createData('Christian', '15-04-2026 11:30hrs', 'Eduardo', 'Endodoncia', <BasicTooltipActions />),
  createData('Claudia', '16-04-2026 09:00hrs', 'Hernán', 'Ortodoncia', <BasicTooltipActions />),
  createData('Diego Go', '17-04-2026 14:30hrs', 'Gerardo', 'Maxilofacial', <BasicTooltipActions />),
];

export default function BasicTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Persona</TableCell>
            <TableCell align="right">Fecha</TableCell>
            <TableCell align="right">Doctor</TableCell>
            <TableCell align="right">Especialidad</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.date}</TableCell>
              <TableCell align="right">{row.doctor}</TableCell>
              <TableCell align="right">{row.especialidad}</TableCell>
              <TableCell align="right">{row.accion}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
