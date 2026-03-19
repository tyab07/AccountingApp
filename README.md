📒 Debt Recorder API (Mini Accounting System)

A simple backend project built with Node.js, Express, and MongoDB that allows users to manage personal accounting records. This system helps track purchases, debts, and remaining balances for different individuals.

🚀 Features

➕ Add a new person with debt record

📄 View all persons (latest first)

✏️ Update person details:

Modify name or number

Update total amount

Add to existing debt

❌ Delete a person record

📊 Simple and clean REST API

🛠️ Tech Stack

Node.js

Express.js

MongoDB

Mongoose

CORS

📂 Project Structure
project-root/
│
├── models/
│   └── Person.js
│
├── server.js
├── package.json
└── README.md
⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/your-username/debt-recorder.git
cd debt-recorder
2. Install dependencies
npm install
3. Run MongoDB locally

Make sure MongoDB is running on:

mongodb://127.0.0.1:27017/accounting
4. Start the server
node server.js

Server will run at:

http://localhost:3000
📡 API Endpoints
🔹 Get All Persons
GET /api/persons
🔹 Create New Person
POST /api/persons
Request Body:
{
  "name": "Ali",
  "number": "03001234567",
  "amount": 500
}
🔹 Update Person
PUT /api/persons/:id
Options:

Update full amount:

{
  "amount": 1000
}

Add to existing amount:

{
  "addAmount": 200
}

Update details:

{
  "name": "Ali Khan",
  "number": "03123456789"
}
🔹 Delete Person
DELETE /api/persons/:id
🧠 Key Logic

If addAmount is provided → it adds to existing debt

If amount is provided → it replaces total debt

Data is sorted by latest created records first

🧪 Example Use Case

This API can be used for:

Shopkeepers tracking customer credit

Personal debt management

Small business accounting systems

⚠️ Notes

Ensure MongoDB is running locally

No authentication is implemented (for learning/demo purposes)

Input validation can be improved for production use

📈 Future Improvements

🔐 Add authentication (JWT)

🌐 Build frontend (React / Next.js)

📊 Add dashboard & analytics

📁 Add transaction history per person

☁️ Deploy to cloud (MongoDB Atlas + Render/Vercel)

👨‍💻 Author

Muhammad Tayyab
