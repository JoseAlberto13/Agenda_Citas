import * as React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import EditIcon from "@mui/icons-material/Edit";
import BasicModal from "./mensajeModal_Actions";

export default function BasicTooltipActions() {
  const [open, setOpen] = React.useState(false);

  const [nameModal, setNameModal] = React.useState("");

  const handleOpen = (id) => {
    console.log("abre el modal");
    setOpen(true);
    console.log("pasa el setOpen");
    setNameModal(id);
    console.log("pasa el setNameModal");
  };

  const IdEliminar = "Este es el boton eliminar";
  const IdEditar = "Este es el boton Editar";

  return (
    <div>
      <Tooltip title="Eliminar">
        <IconButton onClick={() => handleOpen(IdEliminar)}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      <Tooltip title="Editar">
        <IconButton onClick={() => handleOpen(IdEditar)}>
          <EditIcon />
        </IconButton>
      </Tooltip>
      <BasicModal
        setOpen={setOpen}
        handleOpen={handleOpen}
        open={open}
        nameModal={nameModal}
      />
    </div>
  );
}
