const http = require('http');

const loginData = JSON.stringify({ email:'admin@watermetro.com', password:'admin123' });

const loginReq = http.request({
  hostname:'127.0.0.1', port:5000, path:'/users/login', method:'POST',
  headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(loginData)}
}, res => {
  let body='';
  res.on('data', d=>body += d);
  res.on('end', () => {
    console.log('login status', res.statusCode);
    const resData = JSON.parse(body);
    if (!resData.token) {
      console.error('no token', resData);
      return;
    }
    const routeData = JSON.stringify({fromLocation:'X', toLocation:'Y', fare:10});
    const routeReq = http.request({
      hostname:'127.0.0.1', port:5000, path:'/routes', method:'POST',
      headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(routeData),'Authorization':'Bearer '+resData.token}
    }, r2 => {
      let b='';
      r2.on('data', d=>b+=d);
      r2.on('end', ()=>{
        console.log('route status', r2.statusCode, b);
      });
    });
    routeReq.write(routeData);
    routeReq.end();
  });
});
loginReq.on('error', e=>console.error(e));
loginReq.write(loginData);
loginReq.end();
