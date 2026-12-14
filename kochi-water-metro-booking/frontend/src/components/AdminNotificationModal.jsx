import { useState, useEffect } from "react";
import {
Dialog,
DialogTitle,
DialogContent,
DialogActions,
Button,
TextField,
MenuItem
} from "@mui/material";

import { getData, addItem } from "../utils/demoDB";

function AdminNotificationModal({ open, handleClose, refresh }) {

const [message, setMessage] = useState("");
const [target, setTarget] = useState("public");
const [employees, setEmployees] = useState([]);

useEffect(() => {
const data = getData("employees");
setEmployees(data);
}, []);

const handleCreate = () => {

const trimmedMessage = message.trim();

if (!trimmedMessage) {
alert("Please enter a message");
return;
}

const notification = {
id: Date.now(),
message: trimmedMessage,
target: target
};

console.log("Creating notification:", notification);

addItem("notifications", notification);

// Reset form
setMessage("");
setTarget("public");

// Refresh table if parent provided refresh function
if (refresh) {
refresh();
}

handleClose();

};

return (

<Dialog
open={open}
onClose={handleClose}
maxWidth="xs"
fullWidth
>

<DialogTitle>
Create Notification
</DialogTitle>

<DialogContent
sx={{
display: "flex",
flexDirection: "column",
gap: 2,
mt: 1
}}
>

<TextField
label="Message"
fullWidth
value={message}
onChange={(e) => setMessage(e.target.value)}
/>

<TextField
select
label="Send To"
fullWidth
value={target}
onChange={(e) => setTarget(e.target.value)}
>

<MenuItem value="public">
Public
</MenuItem>

{employees.map((emp) => (
<MenuItem key={emp.id} value={emp.id}>
{emp.name}
</MenuItem>
))}

</TextField>

</DialogContent>

<DialogActions>

<Button onClick={handleClose}>
Cancel
</Button>

<Button
variant="contained"
onClick={handleCreate}
>
Create
</Button>

</DialogActions>

</Dialog>

);
}

export default AdminNotificationModal;