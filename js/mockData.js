/* ==========================================================================
   BANKING PENSIONER PLATFORM - REALISTIC MOCK DATA STORE
   ========================================================================== */

window.PENSION_MOCK_DATA = {
  bankInfo: {
    name: "Apex International Bank",
    code: "APEXINBB",
    department: "Central Pension Processing Cell (CPPC)",
    nodalOffice: "Connaught Place, New Delhi",
    supportHelpline: "1800-425-PENSION (7367)"
  },

  pensionerProfile: {
    name: "Rajesh Kumar Sharma",
    employeeId: "EMP-204892",
    ppoNumber: "PPO/SBI/2018/88921",
    pensionCategory: "Superannuation Pensioner",
    designation: "Former Chief Manager (Grade V)",
    dob: "14-Aug-1956",
    retirementDate: "31-Aug-2018",
    monthlyPension: 68450,
    basicPension: 52000,
    daAmount: 16450,
    bankAccount: "**** 4821",
    ifscCode: "APEX0000102",
    pan: "ABCDE1234F",
    aadhaarLast4: "8821",
    email: "rajesh.kumar56@email.com",
    mobile: "+91 98765 43210",
    
    // Jeevan Pramaan Status
    jeevanPramaan: {
      status: "Verified",
      submittedDate: "12-Nov-2025",
      validUntil: "30-Nov-2026",
      certificateId: "JP-9982-1092-8821",
      verificationMethod: "Aadhaar OTP Digital Verification"
    },

    // Health Policy / Mediclaim
    mediclaim: {
      policyNumber: "POL/SR/2026/88129",
      provider: "National Bank Health Care Trust",
      coverageAmount: "₹ 5,00,000",
      dependants: 2,
      status: "Active",
      validity: "01-Apr-2026 to 31-Mar-2027",
      tpaName: "MediAssist TPA Ltd",
      cashlessHospitals: 840
    }
  },

  // Grievance Module Data (Matching Screenshot Image 1 & 4)
  grievancesSummary: {
    open: 1,
    inProgress: 1,
    resolved: 1,
    tickets: [
      {
        id: "#GRV-2847",
        title: "Pension credit delayed for June 2025",
        category: "Pension Delay",
        date: "15 Jun 2025",
        status: "Resolved",
        statusClass: "badge-success",
        note: "Amount credited on 16 June with interest."
      },
      {
        id: "#GRV-2981",
        title: "Wrong pension amount reflected in July slip",
        category: "Calculation Error",
        date: "02 Jul 2025",
        status: "In Progress",
        statusClass: "badge-info",
        note: "Under review by Pension Dept."
      },
      {
        id: "#GRV-2958",
        title: "Mediclaim TPA not responding to reimbursement",
        category: "Mediclaim Issue",
        date: "20 Jul 2025",
        status: "Open",
        statusClass: "badge-warning",
        note: "Awaiting assignment to TPA Officer."
      }
    ]
  },

  // Announcements Data (Matching Screenshot Image 2 & 3)
  announcementsSummary: {
    unreadCount: 2,
    items: [
      {
        id: "ANN-1",
        tag: "URGENT",
        tagClass: "badge-danger",
        date: "25 Jul 2025",
        title: "Pension Disbursement Date — July 2025",
        body: "Due to a bank holiday on 28th July, pension for July 2025 will be credited on 27th July 2025. Please ensure your account is active.",
        isUrgentNotice: true
      },
      {
        id: "ANN-2",
        tag: "POLICY UPDATE",
        tagClass: "badge-success",
        date: "20 Jul 2025",
        time: "02:30 PM",
        title: "New Mediclaim Benefits Effective Aug 2025",
        body: "CGHS-equivalent OPD benefit of ₹15,000 per annum has been added to all active pensioner mediclaim policies effective 1st August 2025."
      },
      {
        id: "ANN-3",
        tag: "GENERAL",
        tagClass: "badge-info",
        date: "15 Jul 2025",
        title: "Jeevan Pramaan Submission: Nov 2025 Deadline",
        body: "Annual life certificate (Jeevan Pramaan) must be submitted by 30th November 2025. Aadhaar OTP mobile submission is recommended."
      },
      {
        id: "ANN-4",
        tag: "POLICY UPDATE",
        tagClass: "badge-success",
        date: "10 Jul 2025",
        title: "Dearness Relief Revised — July 2025",
        body: "DR has been revised upward by 4% effective July 2025 as per Government of India notification."
      },
      {
        id: "ANN-5",
        tag: "GENERAL",
        tagClass: "badge-info",
        date: "01 Jul 2025",
        title: "PensionConnect App v2.1 Update",
        body: "New features: Download pension slips as PDF, grievance tracking with real-time SMS alerts, and lead referral rewards."
      },
      {
        id: "ANN-6",
        tag: "URGENT",
        tagClass: "badge-danger",
        date: "22 Jun 2025",
        title: "KYC Re-verification Required by 31 Aug 2025",
        body: "Please submit updated Form 60 / PAN details to avoid pension disbursement hold."
      }
    ]
  },

  // Referral Lead Generation Data (Matching Screenshot Image 5)
  leadGeneration: {
    submittedLeadId: "LGN-8510",
    referrerName: "Ramesh Kumar Sharma (EMP-204892)",
    recentSubmissions: [
      { name: "Sunita Sharma", product: "Fixed Deposit", date: "18 Jul", status: "Converted", statusClass: "badge-success" },
      { name: "Pradeep Kumar", product: "Home Loan", date: "05 Jul", status: "In Review", statusClass: "badge-info" }
    ]
  },

  // Historical Pension Slips
  pensionSlips: [
    { month: "June 2026", basic: 52000, da: 16450, total: 68450, deductions: 2400, netDisbursed: 66050, status: "Paid", date: "30-Jun-2026" },
    { month: "May 2026", basic: 52000, da: 16450, total: 68450, deductions: 2400, netDisbursed: 66050, status: "Paid", date: "31-May-2026" },
    { month: "April 2026", basic: 52000, da: 15600, total: 67600, deductions: 2400, netDisbursed: 65200, status: "Paid", date: "30-Apr-2026" },
    { month: "March 2026", basic: 52000, da: 15600, total: 67600, deductions: 2400, netDisbursed: 65200, status: "Paid", date: "31-Mar-2026" }
  ],

  // Admin Portal KPIs
  adminStats: {
    totalPensioners: "1,42,850",
    activeAppUsers: "1,18,400",
    pendingApprovals: "1,420",
    pendingVerification: "450",
    verifiedCertificates: "1,38,980",
    activePolicies: "1,26,500",
    monthlyDisbursement: "₹ 977.8 Cr",
    digitalAdoptionRate: "82.8%"
  },

  pendingUserRegistrations: [
    { id: "REG-8801", name: "Suresh Chandra", empId: "EMP-44819", mobile: "+91 98112 33412", date: "26-Jul-2026", ppo: "PPO/APX/2019/3312", status: "Pending", branch: "Mumbai Main" },
    { id: "REG-8802", name: "Meena Sharma", empId: "EMP-51204", mobile: "+91 97188 44210", date: "26-Jul-2026", ppo: "PPO/APX/2021/8841", status: "Pending", branch: "Bengaluru CPPC" },
    { id: "REG-8803", name: "Rameshwar Prasad", empId: "EMP-22109", mobile: "+91 94150 11928", date: "25-Jul-2026", ppo: "PPO/APX/2015/9921", status: "Pending", branch: "Lucknow Circle" },
    { id: "REG-8804", name: "Anand Mohan Verma", empId: "EMP-38821", mobile: "+91 98991 00293", date: "25-Jul-2026", ppo: "PPO/APX/2017/4491", status: "Pending", branch: "Kolkata North" },
    { id: "REG-8805", name: "Kasturi Devi", empId: "EMP-10928", mobile: "+91 93122 88419", date: "24-Jul-2026", ppo: "PPO/APX/2012/6612", status: "Approved", branch: "Delhi Central" }
  ],

  uploadSimulation: {
    fileName: "CPPC_PENSION_DISBURSEMENT_JULY_2026.xlsx",
    fileSize: "4.8 MB",
    totalRecords: 10000,
    validRecords: 9850,
    invalidRecords: 150,
    errorLog: [
      { row: 142, empId: "EMP-90812", ppo: "PPO/APX/2020/001", issue: "Invalid IFSC Code format (APEX00000)", suggestedFix: "Verify bank IFSC length (11 chars)" },
      { row: 419, empId: "EMP-41009", ppo: "PPO/APX/2016/552", issue: "Mismatch in Pensioner PAN & Aadhaar link", suggestedFix: "Re-fetch NSDL Tax Validation" },
      { row: 688, empId: "EMP-11204", ppo: "PPO/APX/2011/881", issue: "Expired Jeevan Pramaan submission date", suggestedFix: "Flag for physical branch visit" }
    ]
  }
};
