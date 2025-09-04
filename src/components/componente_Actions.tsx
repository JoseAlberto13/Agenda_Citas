import * as React from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import EditIcon from '@mui/icons-material/Edit';
import BasicModal from './mensajeModal_Delete';
import ModalUpdate from './mensajeModal_Update';

export default function BasicTooltipActions() {
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);

    return (
    <div>
  <Tooltip title="Eliminar" >
    
      <IconButton onClick={handleOpen}>
        <DeleteIcon />
        
      </IconButton>
    </Tooltip>
  <Tooltip title="Editar">
      <IconButton onClick={handleOpen}>
        <EditIcon />
      </IconButton>
  </Tooltip>
        <BasicModal setOpen={setOpen} handleOpen={handleOpen} open={open}/>
        <ModalUpdate setOpen={setOpen} handleOpen={handleOpen} open={open}/>
    </div>
  
  );
}
