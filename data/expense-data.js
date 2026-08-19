
const expenseDataSets = {
  "sample1": {
    label: "Sample 1 - matches source PDF (Madeleine Willson)",
    claimNo: "20042047",
    workerName: "Madeleine Willson",
    workerAppId: "712041",
    submittedAt: "March 28, 2024 20:43",

    prescriptionDrugs: [
      { drug: "Naproxen", prescriptionDate: "February 28, 2024", datePurchased: "February 29, 2024", provider: "Dr. Best", amount: "$20.00" }
    ],
    otcDrugs: [
      { drug: "Advil", datePurchased: "March 28, 2024", amount: "$8.00", seller: "Shoppers Drug Mart", reason: "Pain" }
    ],
    supplies: [
      { item: "Tensor", datePurchased: "February 28, 2024", prescribed: true, provider: "Dr. Best", amount: "$10.00", seller: "Shoppers DrugMart" }
    ],
    parking: [
      { address: "333 St Mary Ave, Winnipeg MB R3C4A5, Canada", date: "March 28, 2024", amount: "$10.00", meterUsed: true, meterNumber: "12245" }
    ],
    mileage: [
      { date: "March 28, 2024", providerAddress: "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", workplaceAddress: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", km: "20 km" }
    ],
    busTaxi: [
      { date: "March 28, 2024", start: "", destination: "HSC Winnipeg Women's Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada", mode: "Bus", fare: "$3.00" },
      { date: "March 27, 2024", start: "25 Furby St, Winnipeg MB R3C2A2, Canada", destination: "440 Edmonton St, Winnipeg MB R3B 2M4, Canada", mode: "Taxi", fare: "$15.00" }
    ]
  },

  "sample2": {
    label: "Sample 2 - many rows across every table (forces overflow to extra pages)",
    claimNo: "20077452",
    workerName: "Devon Okafor",
    workerAppId: "718834",
    submittedAt: "July 14, 2026 11:15",

    prescriptionDrugs: [
      { drug: "Naproxen", prescriptionDate: "June 1, 2026", datePurchased: "June 2, 2026", provider: "Dr. Best", amount: "$20.00" },
      { drug: "Cyclobenzaprine", prescriptionDate: "June 8, 2026", datePurchased: "June 8, 2026", provider: "Dr. Best", amount: "$14.50" },
      { drug: "Gabapentin", prescriptionDate: "June 22, 2026", datePurchased: "June 23, 2026", provider: "Dr. Fennimore", amount: "$31.20" }
    ],
    otcDrugs: [
      { drug: "Advil", datePurchased: "June 3, 2026", amount: "$8.00", seller: "Shoppers Drug Mart", reason: "Pain" },
      { drug: "Tylenol", datePurchased: "June 10, 2026", amount: "$9.50", seller: "Rexall", reason: "Pain relief before physio" },
      { drug: "Icy Hot Patches", datePurchased: "June 18, 2026", amount: "$12.00", seller: "Shoppers Drug Mart", reason: "Muscle soreness" }
    ],
    supplies: [
      { item: "Tensor Bandage", datePurchased: "June 2, 2026", prescribed: true, provider: "Dr. Best", amount: "$10.00", seller: "Shoppers DrugMart" },
      { item: "Wrist Brace", datePurchased: "June 12, 2026", prescribed: true, provider: "Dr. Best", amount: "$28.00", seller: "Wellwise" },
      { item: "Cold Pack", datePurchased: "June 15, 2026", prescribed: false, provider: "", amount: "$15.00", seller: "Walmart" }
    ],
    parking: [
      { address: "333 St Mary Ave, Winnipeg MB R3C4A5, Canada", date: "June 3, 2026", amount: "$10.00", meterUsed: true, meterNumber: "12245" },
      { address: "820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", date: "June 10, 2026", amount: "$8.00", meterUsed: true, meterNumber: "40871" },
      { address: "440 Edmonton St, Winnipeg MB R3B 2M4, Canada", date: "June 18, 2026", amount: "$6.50", meterUsed: false, meterNumber: "" }
    ],
    mileage: [
      { date: "June 3, 2026", providerAddress: "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", workplaceAddress: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", km: "20 km" },
      { date: "June 10, 2026", providerAddress: "Riverbend Physiotherapy, 100 Osborne St, Winnipeg MB, Canada", workplaceAddress: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", km: "14 km" },
      { date: "June 17, 2026", providerAddress: "Riverbend Physiotherapy, 100 Osborne St, Winnipeg MB, Canada", workplaceAddress: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", km: "14 km" },
      { date: "June 24, 2026", providerAddress: "Riverbend Physiotherapy, 100 Osborne St, Winnipeg MB, Canada", workplaceAddress: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", km: "14 km" }
    ],
    busTaxi: [
      { date: "June 3, 2026", start: "", destination: "HSC Winnipeg Women's Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada", mode: "Bus", fare: "$3.00" },
      { date: "June 5, 2026", start: "25 Furby St, Winnipeg MB R3C2A2, Canada", destination: "440 Edmonton St, Winnipeg MB R3B 2M4, Canada", mode: "Taxi", fare: "$15.00" },
      { date: "June 10, 2026", start: "25 Furby St, Winnipeg MB R3C2A2, Canada", destination: "100 Osborne St, Winnipeg MB, Canada", mode: "Bus", fare: "$3.00" },
      { date: "June 17, 2026", start: "25 Furby St, Winnipeg MB R3C2A2, Canada", destination: "100 Osborne St, Winnipeg MB, Canada", mode: "Bus", fare: "$3.00" },
      { date: "June 24, 2026", start: "25 Furby St, Winnipeg MB R3C2A2, Canada", destination: "100 Osborne St, Winnipeg MB, Canada", mode: "Taxi", fare: "$18.00" }
    ]
  },

  "sample3": {
    label: "Sample 3 - only two categories used (empty tables collapse cleanly)",
    claimNo: "20063390",
    workerName: "Sam Whitcombe",
    workerAppId: "702217",
    submittedAt: "August 5, 2026 16:30",

    prescriptionDrugs: [],
    otcDrugs: [
      { drug: "Advil", datePurchased: "August 1, 2026", amount: "$8.00", seller: "Shoppers Drug Mart", reason: "Headache" }
    ],
    supplies: [],
    parking: [],
    mileage: [],
    busTaxi: [
      { date: "August 1, 2026", start: "12 Elm St, Winnipeg MB, Canada", destination: "820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", mode: "Bus", fare: "$3.00" }
    ]
  }
};
