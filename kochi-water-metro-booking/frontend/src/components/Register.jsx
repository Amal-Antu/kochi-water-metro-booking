import { useState } from "react";
import {
Box,
Typography,
TextField,
Button,
Paper,
InputAdornment,
IconButton
} from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

import logo from "/logo.png";

function Register() {

const [name,setName] = useState("");
const [phone,setPhone] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);

const [phoneError,setPhoneError] = useState("");
const [emailError,setEmailError] = useState("");


/* Email Validation */
const validateEmail = (email) => {
return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};


/* Phone Validation (10 digit India number) */
const validatePhone = (phone) => {
return /^[6-9]\d{9}$/.test(phone);
};


const handleRegister = () => {

let valid = true;

/* Phone check */

if(!validatePhone(phone)){
setPhoneError("Invalid phone number");
valid = false;
}else{
setPhoneError("");
}

/* Email check */

if(!validateEmail(email)){
setEmailError("Invalid email address");
valid = false;
}else{
setEmailError("");
}

if(!name || !password){
alert("Please fill all fields");
valid = false;
}

if(!valid) return;


/* SUCCESS */

alert("Registered successfully");

};

return(

<Box
sx={{
height: "100%",
minHeight: "100%",
display: "flex",
justifyContent: "center",
alignItems: "center",
background: "linear-gradient(90deg,#3a7bd5,#00d2ff)",
padding: "40px 0"
}}
>

<Paper
elevation={10}
sx={{
width:"360px",
padding:"40px",
borderRadius:"20px",
textAlign:"center",
background:"rgba(255,255,255,0.15)",
backdropFilter:"blur(10px)"
}}
>


<img
src={logo}
alt="logo"
style={{
height:"60px",
marginBottom:"10px"
}}
/>

<Typography
variant="h5"
sx={{
color:"white",
mb:3
}}
>
Register
</Typography>


<TextField
placeholder="Name *"
fullWidth
sx={{mb:2, background:"white"}}
value={name}
onChange={(e)=>setName(e.target.value)}
/>


<TextField
placeholder="Phone Number *"
fullWidth
sx={{mb:2, background:"white"}}
value={phone}
onChange={(e)=>setPhone(e.target.value)}
error={Boolean(phoneError)}
helperText={phoneError}
/>


<TextField
placeholder="Email *"
fullWidth
sx={{mb:2, background:"white"}}
value={email}
onChange={(e)=>setEmail(e.target.value)}
error={Boolean(emailError)}
helperText={emailError}
/>


<TextField
placeholder="Password *"
type={showPassword ? "text" : "password"}
fullWidth
sx={{mb:3, background:"white"}}
value={password}
onChange={(e)=>setPassword(e.target.value)}
InputProps={{
  endAdornment: (
    <InputAdornment position="end">
      <IconButton
        edge="end"
        onClick={() => setShowPassword(prev => !prev)}
        onMouseDown={(e)=>e.preventDefault()}
        size="large"
      >
        {showPassword ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </InputAdornment>
  )
}}
/>


<Button
variant="contained"
fullWidth
sx={{
height:"45px",
fontWeight:"bold",
background:"linear-gradient(90deg,#00c6ff,#0072ff)"
}}
onClick={handleRegister}
>
REGISTER
</Button>

</Paper>
</Box>

);

}

export default Register;