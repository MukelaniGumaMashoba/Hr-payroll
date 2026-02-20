class PayrollRepo {
    static async findById(id) {
        // Simulate a database lookup
        const dummyData = {
            'EMP-000124': {
                id: 'EMP-000124',
                employeeNumber: 'EMP-000124',
                period: '2026-01',
                grossPay: 'R 45,000.00',
                deductions: {
                    tax: 'R 7,200.00',
                    pension: 'R 2,250.00'
                },
                netPay: 'R 35,550.00'
            },
             'EMP-000125': {
                id: 'EMP-000125',
                employeeNumber: 'EMP-000125',
                period: '2026-01',
                grossPay: 'R 425,000.00',
                deductions: {
                    tax: 'R 7,200.00',
                    pension: 'R 2,250.00'
                },
                netPay: 'R 35,550.00'
            },'EMP-000126': {
                id: 'EMP-000126',
                employeeNumber: 'EMP-000126',
                period: '2026-01',
                grossPay: 'R 145,000.00',
                deductions: {
                    tax: 'R 7,200.00',
                    pension: 'R 2,250.00'
                },
                netPay: 'R 35,550.00'
            }
        };
        return dummyData[id] || null;
    }
}

module.exports = PayrollRepo;