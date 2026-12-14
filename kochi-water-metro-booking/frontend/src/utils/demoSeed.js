export function seedDatabase() {

if(!localStorage.getItem("routes")){

localStorage.setItem(
"routes",
JSON.stringify([
{ id:1, from:"Fort Kochi", to:"High Court", fare:40 },
{ id:2, from:"High Court", to:"Vyttila", fare:30 },
{ id:3, from:"Vyttila", to:"Kakkanad", fare:40 }
])
);

}

if(!localStorage.getItem("boats")){

localStorage.setItem(
"boats",
JSON.stringify([
{ id:1, name:"WM-01", capacity:100 },
{ id:2, name:"WM-02", capacity:100 },
{ id:3, name:"WM-03", capacity:75 }
])
);

}

if(!localStorage.getItem("employees")){

localStorage.setItem(
"employees",
JSON.stringify([
{ id:1, name:"Arjun Nair", email:"arjun@wm.com", role:"Employee" },
{ id:2, name:"Priya Menon", email:"priya@wm.com", role:"Employee" },
{ id:3, name:"Rahul Varma", email:"rahul@wm.com", role:"Employee" }
])
);

}

}