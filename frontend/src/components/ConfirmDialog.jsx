import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

function ConfirmDialog({
  open,
  titulo = "¿Estás seguro?",
  mensaje = "Esta acción no se puede deshacer.",
  onCancelar,
  onConfirmar,
}) {
  return (
    <Dialog open={open} onClose={onCancelar}>
      <DialogTitle>{titulo}</DialogTitle>

      <DialogContent>
        <DialogContentText>{mensaje}</DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={onCancelar} color="inherit">
          Cancelar
        </Button>

        <Button
          onClick={onConfirmar}
          color="error"
          variant="contained"
          autoFocus
        >
          Eliminar
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDialog;
