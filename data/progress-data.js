

const progressDataSets = {
  "sample1": {
    label: "Sample 1 - matches source PDF (Madeleine Willson)",
    claimNo: "20042047",
    workerName: "Madeleine Willson",
    workerAppId: "712041",
    submittedAt: "March 19, 2024 19:21",

    returnToWork: "returned", // "notMissed" | "notReturned" | "returned"
    returnDate: "March 15, 2024",
    workType: "modifiedReduced", // fullRegular | fullReduced | modifiedRegular | modifiedReduced | other
    workTypeOther: "",
    goingComment: "Terrible. Testing Testing",
    expectedReturnDate: "",
    concerns: "",
    contactName: "",
    contactDate: "",

    recovered: true,
    recoveryComment: "",

    painLevel: null, // 1-10 or null
    onMedicalTreatment: false,
    providerType: "",
    lastTreatmentDate: "",
    lastTreatmentProvider: "",
    nextTreatmentDate: "",
    nextTreatmentProvider: "",
    attendingFrequency: "",

    onMedication: false,
    medicationName: "",

    doingExercises: false,
    exercisesList: "",

    otherInfo: "No info Testing Testing"
  },

  "sample2": {
    label: "Sample 2 - not yet returned, active treatment (longer text)",
    claimNo: "20055310",
    workerName: "Devon Okafor",
    workerAppId: "718834",
    submittedAt: "June 3, 2026 09:47",

    returnToWork: "notReturned",
    returnDate: "",
    workType: "",
    workTypeOther: "",
    goingComment: "",
    expectedReturnDate: "June 20, 2026",
    concerns: "I am worried the reduced-hours schedule my employer proposed will still require lifting over 15kg, which my physiotherapist has advised against for at least another three weeks. I would like this reviewed before I return.",
    contactName: "Priya Nandakumar (HR Coordinator)",
    contactDate: "May 29, 2026",

    recovered: false,
    recoveryComment: "Range of motion in my left shoulder has improved but I still have sharp pain when reaching overhead. My physiotherapist estimates another 4-6 weeks of treatment.",

    painLevel: 6,
    onMedicalTreatment: true,
    providerType: "Physiotherapist",
    lastTreatmentDate: "May 30, 2026",
    lastTreatmentProvider: "Riverbend Physiotherapy Clinic",
    nextTreatmentDate: "June 6, 2026",
    nextTreatmentProvider: "Riverbend Physiotherapy Clinic",
    attendingFrequency: "Twice weekly",

    onMedication: true,
    medicationName: "Naproxen 250mg",

    doingExercises: true,
    exercisesList: "Pendulum stretches, resistance band external rotation, wall slides - 3 sets of 12 reps, twice daily as prescribed by physiotherapist.",

    otherInfo: "My employer has not yet confirmed the modified duties offered will avoid overhead work. I will provide an update once I have this in writing."
  },

  "sample3": {
    label: "Sample 3 - minimal / mostly blank submission",
    claimNo: "20061190",
    workerName: "Sam Whitcombe",
    workerAppId: "702217",
    submittedAt: "August 11, 2026 14:02",

    returnToWork: "notMissed",
    returnDate: "",
    workType: "fullRegular",
    workTypeOther: "",
    goingComment: "",
    expectedReturnDate: "",
    concerns: "",
    contactName: "",
    contactDate: "",

    recovered: true,
    recoveryComment: "",

    painLevel: 1,
    onMedicalTreatment: false,
    providerType: "",
    lastTreatmentDate: "",
    lastTreatmentProvider: "",
    nextTreatmentDate: "",
    nextTreatmentProvider: "",
    attendingFrequency: "",

    onMedication: false,
    medicationName: "",

    doingExercises: false,
    exercisesList: "",

    otherInfo: ""
  }
};
