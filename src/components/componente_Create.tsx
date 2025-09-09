import * as React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import BasicModal from "./mensajeModal_Actions";

export default function BasicTooltipCreate() {
  const [open, setOpen] = React.useState(false);

  const [nameModal, setNameModal] = React.useState("");

  const handleOpen = (id) => {
    setOpen(true);
    setNameModal(id);
  };

  const IdCrear = "Este es el boton para Crear un nuevo elemento";

  return (
    <div>
      <Tooltip title="Crear">
        <IconButton onClick={() => handleOpen(IdCrear)}>
          <AddCircleOutlineIcon fontSize="large" />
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
