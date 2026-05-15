import dummyData from "../data/dummy.json";


export const dashboardService = {
  getAnalytics: () => Promise.resolve(dummyData.analytics),
  getPatientGrowth: () => Promise.resolve(dummyData.patientGrowth),
  getAppointmentAnalytics: () => Promise.resolve(dummyData.appointmentAnalytics),
  getWeeklyConsultations: () => Promise.resolve(dummyData.weeklyConsultations),
  getDepartmentDistribution: () => Promise.resolve(dummyData.departmentDistribution),
  getUpcomingAppointments: () => Promise.resolve(dummyData.upcomingAppointments),
  getRecentActivity: () => Promise.resolve(dummyData.recentActivity),
  getAIInsights: () => Promise.resolve(dummyData.aiInsights),
};

export const patientService = {
  getAll: () => Promise.resolve(dummyData.patients),
  getById: (id) => Promise.resolve(dummyData.patients.find((p) => p.id === id)),
};

export const doctorService = {
  getAll: () => Promise.resolve(dummyData.doctors),
  getById: (id) => Promise.resolve(dummyData.doctors.find((d) => d.id === id)),
};

export const reportService = {
  getAll: () => Promise.resolve(dummyData.reports),
};

export const notificationService = {
  getAll: () => Promise.resolve(dummyData.notifications),
  getUnread: () => Promise.resolve(dummyData.notifications.filter((n) => !n.read)),
};
