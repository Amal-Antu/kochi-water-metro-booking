import { useState, useEffect } from "react";
import {
Box,
Typography,
FormControl,
InputLabel,
Select,
MenuItem,
Card,
CardContent
} from "@mui/material";

import { getData } from "../utils/demoDB";

function KnowYourJourney() {

const [routes,setRoutes] = useState([]);
const [terminals,setTerminals] = useState([]);

const [from,setFrom] = useState("");
const [to,setTo] = useState("");

const [result,setResult] = useState(null);

useEffect(()=>{

const routeData = getData("routes");

setRoutes(routeData);

/* Extract unique terminals */

const terminalSet = new Set();

routeData.forEach((r)=>{
terminalSet.add(r.from);
terminalSet.add(r.to);
});

setTerminals(Array.from(terminalSet));

},[]);


/* Check route */

useEffect(()=>{

if(!from || !to){
setResult(null);
return;
}

const match = routes.find(
(r)=> r.from === from && r.to === to
);

setResult(match || null);

},[from,to,routes]);


return(

<Box
sx={{
maxWidth:"1000px",
margin:"auto",
mt:12
}}
>

<Typography
variant="h4"
sx={{
textAlign:"center",
mb:4
}}
>
Know Your Journey
</Typography>


{/* SELECT TERMINALS */}

<Box
sx={{
display:"flex",
gap:3,
justifyContent:"center",
mb:4
}}
>

<FormControl sx={{minWidth:200}}>

<InputLabel>From</InputLabel>

<Select
value={from}
label="From"
onChange={(e)=>setFrom(e.target.value)}
>

{terminals.map((t)=>(
<MenuItem key={t} value={t}>
{t}
</MenuItem>
))}

</Select>

</FormControl>


<FormControl sx={{minWidth:200}}>

<InputLabel>To</InputLabel>

<Select
value={to}
label="To"
onChange={(e)=>setTo(e.target.value)}
>

{terminals.map((t)=>(
<MenuItem key={t} value={t}>
{t}
</MenuItem>
))}

</Select>

</FormControl>

</Box>


{/* RESULT */}

{result && (

<Card
sx={{
maxWidth:"400px",
margin:"auto"
}}
>

<CardContent>

<Typography variant="h6">
Route Found
</Typography>

<Typography sx={{mt:1}}>
From: <b>{result.from}</b>
</Typography>

<Typography>
To: <b>{result.to}</b>
</Typography>

<Typography sx={{mt:1}}>
Fare: <b>₹ {result.fare}</b>
</Typography>

</CardContent>

</Card>

)}


{from && to && !result && (

<Card
sx={{
maxWidth:"400px",
margin:"auto"
}}
>

<CardContent>

<Typography color="error">
No direct route available.
</Typography>

</CardContent>

</Card>

)}

</Box>

);

}

export default KnowYourJourney;