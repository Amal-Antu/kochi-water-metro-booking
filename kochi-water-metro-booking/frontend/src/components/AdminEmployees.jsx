import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
Box,
Typography,
Button,
Table,
TableHead,
TableRow,
TableCell,
TableBody,
IconButton,
TextField,
Dialog,
DialogTitle,
DialogContent,
DialogActions
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import api from "../config/axiosInstance";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AdminEmployees = () => {

const [employees,setEmployees] = useState([]);
const [open,setOpen] = useState(false);
const [editing,setEditing] = useState(null);

const [name,setName] = useState("");
const [email,setEmail] = useState("");

const [emailError,setEmailError] = useState("");

useEffect(()=>{
fetchEmployees();
},[]);

const fetchEmployees = async () => {
  try {
    const res = await api.get("/users?role=employee");
    setEmployees(res.data.users || []);
  } catch (error) {
    console.error("Failed to fetch employees", error);
    toast.error("Failed to fetch employees");
  }
};

const refresh=()=>{
fetchEmployees();
};

const openCreateModal=()=>{
setEditing(null);
setName("");
setEmail("");
setEmailError("");
setOpen(true);
};

const validateEmail = (value) => {

if(!emailRegex.test(value)){
setEmailError("Enter a valid email");
return false;
}

const exists = employees.some(
(emp)=>emp.email === value && emp._id !== editing
);

if(exists){
setEmailError("Email already exists");
return false;
}

setEmailError("");
return true;

};

const createEmployee = async () => {

if(!name || !email){
toast.error("Please fill all fields");
return;
}

if(!validateEmail(email)) return;

try {
  await api.post("/users", { name, email, role: "employee" });
  toast.success("Employee created successfully");
  refresh();
  setOpen(false);
  setName("");
  setEmail("");
} catch (error) {
  console.error("Failed to create employee", error);
  toast.error(error.response?.data?.error || "Failed to create employee");
}

};

const removeEmployee = async (id) => {
  const confirm = window.confirm("Are you sure you want to delete this employee?");
  if (!confirm) return;

  try {
    await api.delete(`/users/${id}`);
    toast.success("Employee deleted successfully");
    refresh();
  } catch (error) {
    console.error("Failed to delete employee", error);
    toast.error(error.response?.data?.error || "Failed to delete employee");
  }
};

const editEmployee=(emp)=>{
setEditing(emp._id);
setName(emp.name);
setEmail(emp.email);
setEmailError("");
setOpen(true);
};

const saveEdit = async () => {

if(!validateEmail(email)) return;

try {
  await api.patch(`/users/${editing}`, { name, email });
  toast.success("Employee updated successfully");
  refresh();
  setEditing(null);
  setOpen(false);
} catch (error) {
  console.error("Failed to update employee", error);
  toast.error(error.response?.data?.error || "Failed to update employee");
}

};

const handleBulkUpload=(event)=>{

const file=event.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload = async (e) => {

const rows=e.target.result.split("\n");
const newEmployees = [];

rows.forEach((row)=>{

const cleaned=row.trim();

if(!cleaned) return;

const [name,email]=cleaned.split(",");

if(!name || !email) return;

const cleanName=name.trim();
const cleanEmail=email.trim();

if(!emailRegex.test(cleanEmail)) return;

const exists = employees.some(
(emp)=>emp.email === cleanEmail
);

if(exists) return;

newEmployees.push({
name: cleanName,
email: cleanEmail
});

});

// Upload all new employees
for (const emp of newEmployees) {
  try {
    await api.post("/users", { ...emp, role: "employee" });
  } catch (error) {
    console.error("Failed to upload employee", error);
  }
}

toast.success("Bulk upload completed");
refresh();

};

reader.readAsText(file);

};

return(

<Box sx={{maxWidth:"1200px",margin:"auto",mt:12}}>

<Typography variant="h5" sx={{mb:3}}>
Admin - Employees
</Typography>

<Box sx={{display:"flex",justifyContent:"flex-end",gap:2,mb:2}}>

<Button
variant="contained"
component="label"
startIcon={<UploadFileIcon/>}
>
BULK UPLOAD
<input
type="file"
hidden
onChange={handleBulkUpload}
/>
</Button>

<Button
variant="contained"
onClick={openCreateModal}
>
+ CREATE EMPLOYEE
</Button>

</Box>

<Table>

<TableHead sx={{background:"#1976d2"}}>

<TableRow>

<TableCell sx={{color:"white"}}>Name</TableCell>
<TableCell sx={{color:"white"}}>Email</TableCell>
<TableCell sx={{color:"white"}}>Role</TableCell>
<TableCell sx={{color:"white"}}>Action</TableCell>

</TableRow>

</TableHead>

<TableBody>

{employees.map((emp)=>(

<TableRow key={emp._id}>

<TableCell>{emp.name}</TableCell>
<TableCell>{emp.email}</TableCell>
<TableCell>{emp.role}</TableCell>

<TableCell>

<IconButton onClick={()=>removeEmployee(emp._id)}>
<DeleteIcon/>
</IconButton>

<IconButton onClick={()=>editEmployee(emp)}>
<EditIcon/>
</IconButton>

</TableCell>

</TableRow>

))}

</TableBody>

</Table>

<Dialog
open={open}
onClose={()=>setOpen(false)}
maxWidth="sm"
fullWidth
>

<DialogTitle>
{editing ? "Edit Employee" : "Create Employee"}
</DialogTitle>

<DialogContent
sx={{
display:"flex",
flexDirection:"column",
gap:2,
mt:1
}}
>

<TextField
label="Name"
fullWidth
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<TextField
label="Email"
fullWidth
value={email}
error={emailError !== ""}
helperText={emailError}
onChange={(e)=>{
setEmail(e.target.value);
validateEmail(e.target.value);
}}
/>

<TextField
label="Role"
value="Employee"
fullWidth
disabled
/>

</DialogContent>

<DialogActions>

<Button onClick={()=>setOpen(false)}>
Cancel
</Button>

<Button
variant="contained"
onClick={editing ? saveEdit : createEmployee}
>
Save
</Button>

</DialogActions>

</Dialog>

</Box>

);

};

export default AdminEmployees;