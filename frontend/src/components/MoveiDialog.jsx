import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import { useDispatch, useSelector } from "react-redux";
import { setOpen } from "../redux/moveiSlice";
import VideoBackground from "../components/VideoBackground";

export default function MoveiDialog() {
  const { open, id } = useSelector((store) => store.moveis);
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch(setOpen(false));
  };

  return (
    <Dialog open={open}>
      <DialogContent>
        <VideoBackground movieId={id} bool={true}/>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
      </DialogActions>
    </Dialog>
  );
}
