// BASIC NODE JS CODE FOR CREATING AN SERVER

// const http = require('http');
// const server = http.createServer((req, res) => {
//   console.log('✅ A request was received!');
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello, Pranav! Your server is live!!');
// });

// server.listen (3001, () => 
// {
//   console.log ('🚀 Server running at http://localhost:3001');
// });



// EXAMPLE CODE FOR GET AND POST MTHD

// const http = require('http');
// const server = http.createServer((req, res) => {
// const { method , url } = req;

//   if (url === '/' && method === 'GET') {
//     res.writeHead(200, { 'Content-Type': 'text/html' });
//     res.end(`
//       <!DOCTYPE html>
//       <html>
//       <head><title>Submit Name</title></head>
//       <body>
//         <form method="POST" action="/sub">
//           <input type="text" name="username" placeholder="Enter your name" />
//           <button type="submit">Submit</button>
//         </form>
//       </body>
//       </html>
//     `);
//   }

//   else if (url === '/sub' && method === 'POST') {
//     let body = '';
//     req.on('data', chunk => { body += chunk.toString(); });

//     req.on('end', () => {
//       const params = new URLSearchParams(body);
//       const name = params.get('username');

//       res.writeHead(200, { 'Content-Type': 'text/plain' });

//       if (!name || name.trim() === '') {
//         res.end("Please give a name");
//       } else {
//         res.end("Successfully got the data: ${name}");
//       }
//     });
//   }

//   else {
//     res.writeHead(404, { 'Content-Type': 'text/plain' });
//     res.end('Route not found');
//   }
// });

// const { URLSearchParams } = require('url');
// server.listen(3001, () => {
//   console.log("🚀 Server running at http://localhost:3001");
// });



// RAW NODE JS CODE FOR ESTABLISHING CONNECTION BTWN THE SERVER AND DB

// const http = require('http');
// const mysql = require('mysql2');

// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'pranav04', 
//   database: 'Restaurant'
// });

// db.connect(err => {
//   if (err) {
//     console.error('DB connection failed:', err.message);
//   } else {
//     console.log('Connected to MySQL DB!');
//   }
// });


// const server = http.createServer((req, res) => {
//   const { method, url } = req;

//   if (url === '/' && method === 'GET') {
//     res.writeHead(200, { 'Content-Type': 'text/html' });
//     res.end(`
//       <!DOCTYPE html>
//       <html>
//       <head><title>Basic Form</title></head>
//       <body>
//         <form method="POST" action="/sub">
//           <input type="text" name="name" placeholder="Enter your name" required />
//           <input type="text" name="mobile" placeholder="Enter your mobile number" required /><br/>
//           <input type="email" name="email" placeholder="Enter your email" required /><br/>
//           <input type="number" name="members" placeholder="Total members" required /><br/>
//           <input type="date" name="date" required /><br/>
//           <input type="time" name="time" required /><br/>
//           <button type="submit">Submit</button>
//         </form>
//       </body>
//       </html>
//     `);
//   }

//   else if (url === '/sub' && method === 'POST') {

//     let body = '';
//     req.on('data', chunk => {
//       body += chunk.toString();
//     });

//     req.on('end', () => {
//       const params = new URLSearchParams(body);
//       const name = params.get('name');
//       const mobile = params.get('mobile');
//       const email = params.get('email');
//       const members = parseInt(params.get('members'));
//       const date = params.get('date');
//       const time = params.get('time');

//       res.writeHead(200, { 'Content-Type': 'text/plain' });

//       if (!name || name.trim() === '') {
//         res.end("Please provide a valid name.");
//       } else 
//       { 
//         const sql = 'INSERT INTO Reservations (name, mobileNumber, email, totalMembers, bookingDate, bookingTime) VALUES (?, ?, ?, ?, ?, ?)';
//         const values = [name, mobile, email, members, date, time];

//         db.query(sql, values, (err, result) => {
//           if (err) {
//             console.error('DB Error:', err.message);
//             res.end("Could not save reservation.");
//           } else {
//             res.end(`Reservation saved! ID: ${result.insertId}`);
//           }
//         });
//       }
//     });
//   }

//   else {
//     res.writeHead(404, { 'Content-Type': 'text/plain' });
//     res.end('Route not found');
//   }
// });

// server.listen(3001, () => {
//   console.log("🚀 Server running at http://localhost:3001");
// });







// EXPRESS JS CODE FOR ESTABLISHING CONNECTION BTWN THE SERVER AND DB

