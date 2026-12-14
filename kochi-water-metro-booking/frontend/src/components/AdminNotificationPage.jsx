import { useState, useEffect } from "react";
import {
Box,
Typography,
Button,
Table,
TableHead,
TableRow,
TableCell,
TableBody,
IconButton
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

import AdminNotificationModal from "./AdminNotificationModal";
import { getData, deleteItem } from "../utils/demoDB";

function AdminNotificationPage() {

const [notifications, setNotifications] = useState([]);
const [open, setOpen] = useState(false);

const refresh = () => {
setNotifications(getData("notifications"));
};

useEffect(() => {
refresh();
}, []);

const handleDelete = (id) => {
deleteItem("notifications", id);
refresh();
};

return (

<Box sx={{ maxWidth: "1200px", margin: "auto", mt: 12 }}>

<Typography variant="h5" sx={{ mb: 3 }}>
Water Metro - Notifications
</Typography>

<Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>

<Button
variant="contained"
onClick={() => setOpen(true)}
>
+ CREATE NOTIFICATION
</Button>

</Box>

<Table>

<TableHead sx={{ background: "#1976d2" }}>

<TableRow>

<TableCell sx={{ color: "white" }}>
Message
</TableCell>

<TableCell sx={{ color: "white" }}>
Target
</TableCell>

<TableCell sx={{ color: "white" }}>
Action
</TableCell>

</TableRow>

</TableHead>

<TableBody>

{notifications.length === 0 ? (

<TableRow>
<TableCell colSpan={3} align="center">
No notifications created yet
</TableCell>
</TableRow>

) : (

notifications.map((notification) => (

<TableRow key={notification.id}>

<TableCell>
{notification.message}
</TableCell>

<TableCell>
{notification.target === "public"
? "Public"
: notification.target}
</TableCell>

<TableCell>

<IconButton
onClick={() => handleDelete(notification.id)}
>
<DeleteIcon />
</IconButton>

</TableCell>

</TableRow>

))

)}

</TableBody>

</Table>

<AdminNotificationModal
open={open}
handleClose={() => {
setOpen(false);
refresh();
}}
refresh={refresh}
/>

</Box>

);
}

export default AdminNotificationPage;