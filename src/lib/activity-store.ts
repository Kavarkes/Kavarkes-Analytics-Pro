import type { Activity } from "./importers/tcx";

const activities: Activity[] = [];

export function saveActivity(activity: Activity) {
  
  console.log("Nueva actividad:", activity.fechaHora);

activities.forEach((a) => {
  console.log("Guardada:", a.fechaHora);
});
  
    const exists = activities.some(
  (a) => a.fechaHora === activity.fechaHora
);

  if (exists) {
    console.log("⚠️ Actividad ya importada.");
    return false;
  }

  activities.push(activity);

  console.log("✅ Actividad guardada.");

  return true;
}

export function getActivities() {
  return activities;
}