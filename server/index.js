const express = require("express");
const app = express();
const PORT = 3000;
const cors = require('cors');

app.use(cors());
app.use(express.json());

const corsOptions = {
  origin: ['http://localhost:3000', 'http://127.0.0.1:5500'], // Only allow requests from these origins
  corsSuccessStatus: 200
  // Other options like methods, headers, credentials can also be configured
};
app.use(cors(corsOptions));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

const { requireAuth } = require('./middleware');
const PayrollRepo = require('./repositories/PayrollRepo');
// Endpoint to get The hr-payrolls

//  My code with the error or mistake It shows the missing authorization decision point while avoiding any exploit‑enabling detail.
app.get('/api/v1/payroll/view/:id', requireAuth, async (req, res) => {
  const requestedId = req.params.id;  // e.g., payroll record identifier
  const user = req.user;              // set by requireAuth after login

  try {
    const record = await PayrollRepo.findById(requestedId);
    if (!record) return res.status(404).json({ error: 'Not found' });

    return res.status(200).json({
      payroll_id: record.id,
      employee_number: record.employeeNumber,   
      period: record.period,
      gross_pay: record.grossPay,
      deductions: record.deductions,
      net_pay: record.netPay,
      role: user.role
    });
  } catch (err) {
    return res.status(500).json({ error: 'Server error' });
  }
});


// give me code for testing in postman or any other api testing tool to test the above endpoint with the authorization header and the expected response.

// To test the above endpoint using Postman or any other API testing tool, you can follow these steps:
// 1. Open Postman and create a new GET request.
// 2. Set the request URL to `http://localhost:3000/api/v1/payroll/view/EMP-000124`.
// 3. In the Headers section, add a new header with the key `Authorization` and the value `Bearer valid-token`.
// 4. Send the request.
// 5. You should receive a response with the following JSON data:
// ```json
// {
//   "payroll_id": "EMP-000124",
//   "employee_number": "EMP-000124",
//   "period": "2026-01",
//   "gross_pay": "R 45,000.00",
//   "deductions": {
//     "tax": "R 7,200.00",
//     "pension": "R 2,250.00"
//   },
//   "net_pay": "R 35,550.00",
//   "role": "HR_ADMIN"
// }
// ```
// Make sure to replace `HR_ADMIN` with the actual role you have set in the `requireAuth` middleware if it's different.

// Information Retanined

// {
//   "payroll_id": "EMP-000124",
//   "period": "2026-01",
//   "gross_pay": "R 45,000.00",
//   "deductions": {
//     "tax": "R 7,200.00",
//     "pension": "R 2,250.00"
//   },
//   "net_pay": "R 35,550.00",
//   "_note": "DEMO DATA - NO REAL PERSON"
// }
