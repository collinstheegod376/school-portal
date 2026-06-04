export interface Result {
  credit_units: number;
  grade_points: number;
  ca_score?: number;
  exam_score?: number;
  grade?: string;
  session?: string;
  semester?: number;
}

export function calculateCGPA(results: Result[]) {
  let totalPoints = 0;
  let totalUnitsAttempted = 0;
  let totalUnitsPassed = 0;

  results.forEach(r => {
    totalUnitsAttempted += r.credit_units;
    totalPoints += (r.grade_points * r.credit_units);
    if (r.grade_points > 0) totalUnitsPassed += r.credit_units;
  });

  const cgpa = totalUnitsAttempted > 0 ? (totalPoints / totalUnitsAttempted).toFixed(2) : '0.00';
  let degreeClass = 'Pass';
  const c = parseFloat(cgpa);
  if (c >= 4.5) degreeClass = 'First Class';
  else if (c >= 3.5) degreeClass = 'Second Class Upper';
  else if (c >= 2.4) degreeClass = 'Second Class Lower';
  else if (c >= 1.5) degreeClass = 'Third Class';

  return { cgpa, degreeClass, totalUnitsAttempted, totalUnitsPassed };
}