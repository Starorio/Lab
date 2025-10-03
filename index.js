// Sample patients
const patients = [
    { name: "Alice", age: 30, diagnosis: "Flu", treatmentPlan: "Rest" },
    { name: "Bob", age: 45, diagnosis: "Diabetes", treatmentPlan: "Insulin" },
    { name: "Charlie", age: 65, diagnosis: "Hypertension", treatmentPlan: "Medication" },
    { name: "Diana", age: 55, diagnosis: "Diabetes", treatmentPlan: "Diet Control" },
    { name: "Ethan", age: 40, diagnosis: "Flu", treatmentPlan: "Rest" }
  ];
  
  // 1. Calculate average patient age
  function calculateAverageAge(patients) {
    const totalAge = patients.reduce((sum, p) => sum + p.age, 0);
    return (totalAge / patients.length).toFixed(2);
  }
  
  // 2. Filter patients by diagnosis
  function filterByDiagnosis(patients, diagnosis) {
    return patients.filter(p => p.diagnosis === diagnosis);
  }
  
  // 3. Find the oldest patient
  function findOldestPatient(patients) {
    return patients.reduce((oldest, p) => 
      p.age > oldest.age ? p : oldest
    );
  }
  
  // 4. Group patients by treatment plan
  function groupByTreatmentPlan(patients) {
    return patients.reduce((groups, p) => {
      if (!groups[p.treatmentPlan]) {
        groups[p.treatmentPlan] = [];
      }
      groups[p.treatmentPlan].push(p);
      return groups;
    }, {});
  }
  
  // 5. Simulate fetching new patient records asynchronously
  function fetchNewPatients() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve([
          { name: "Fiona", age: 28, diagnosis: "Asthma", treatmentPlan: "Inhaler" },
          { name: "George", age: 72, diagnosis: "Arthritis", treatmentPlan: "Physical Therapy" }
        ]);
      }, 2000); // simulate 2s delay
    });
  }
  
  // Example usage
  console.log("Average age:", calculateAverageAge(patients));
  console.log("Patients with Diabetes:", filterByDiagnosis(patients, "Diabetes"));
  console.log("Oldest patient:", findOldestPatient(patients));
  console.log("Grouped by treatment:", groupByTreatmentPlan(patients));
  
  fetchNewPatients().then(newPatients => {
    console.log("Fetched patients:", newPatients);
  });