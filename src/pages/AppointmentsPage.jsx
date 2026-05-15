import { useState } from "react";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { Clock, Video, User, Calendar, Plus, Phone, Check } from "lucide-react";
import dummyData from "../data/dummy.json";



export function AppointmentsPage() {
  const { doctor } = dummyData;
  const [appointments, setAppointments] = useState(dummyData.upcomingAppointments);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [sessionPatient, setSessionPatient] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    patientName: "",
    date: "",
    time: "",
    type: "Video",
  });

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    
    // Create new appointment object
    const newApt = {
      id: `A${Date.now()}`,
      patientName: formData.patientName,
      time: formData.time, // Simple time string from input
      type: formData.type,
      date: formData.date,
      isCompleted: false
    };

    setAppointments([newApt, ...appointments]);
    setFormSubmitted(true);
    
    setTimeout(() => {
      setScheduleOpen(false);
      setFormSubmitted(false);
      setFormData({ patientName: "", date: "", time: "", type: "Video" });
    }, 1500);
  };

  const handleStartSession = (apt) => {
    setSessionPatient(apt);
  };

  const handleMarkCompleted = (id) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, isCompleted: true } : a));
    setSessionPatient(null);
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Consultation Schedule</h1>
          <p className="text-sm text-gray-500 mt-1">
            Tracking {appointments.length} appointments for today
          </p>
        </div>
        <button
          onClick={() => setScheduleOpen(true)}
          className="bg-brand-500 text-white px-6 py-3 rounded-lg text-sm font-black flex items-center gap-2 hover:bg-orange-600 transition-all cursor-pointer shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Schedule Consultation
        </button>
      </div>

      {/* Today's stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="p-6 bg-white border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-50 rounded-md text-[#0B3C5D]">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Total Scheduled</p>
              <p className="text-3xl font-black text-[#0B3C5D]">{appointments.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6 bg-white border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-md text-blue-600">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Video Consults</p>
              <p className="text-3xl font-black text-blue-600">
                {appointments.filter((a) => a.type === "Video").length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-6 bg-white border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 rounded-md text-purple-600">
              <User className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">In-Person / Audio</p>
              <p className="text-3xl font-black text-purple-600">
                {appointments.filter((a) => a.type !== "Video").length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Appointment list */}
      <Card className="overflow-hidden bg-white">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-black text-gray-800 uppercase tracking-tight text-sm">Today&apos;s Time Slots</h3>
          <div className="flex gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
            <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
          </div>
        </div>
        <div className="divide-y divide-gray-100">
          {appointments.map((apt) => {
            return (
              <div
                key={apt.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 hover:bg-gray-50 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <div className="w-20 text-center flex flex-col pt-1">
                    <p className="text-lg font-black text-gray-800 group-hover:text-brand-500 transition-colors">
                      {apt.time.split(" ")[0]}
                    </p>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mt-1">
                      {apt.time.split(" ")[1]}
                    </p>
                  </div>
                  <div className="w-px h-12 bg-gray-100 hidden sm:block" />
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center font-black text-gray-500 shadow-inner">
                      {apt.patientName.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-black text-gray-800 group-hover:translate-x-1 transition-transform">{apt.patientName}</p>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-tight mt-1">
                        <span className="flex items-center gap-1.5">
                          {apt.type === "Video" ? (
                            <Video className="w-3.5 h-3.5 text-brand-500" />
                          ) : apt.type === "Audio" ? (
                            <Phone className="w-3.5 h-3.5 text-blue-500" />
                          ) : (
                            <User className="w-3.5 h-3.5 text-purple-500" />
                          )}
                          {apt.type} Consult
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          30 Minutes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 ml-24 sm:ml-0">
                  {apt.isCompleted ? (
                    <Badge variant="success" size="md" className="font-black">Completed</Badge>
                  ) : (
                    <button
                      onClick={() => handleStartSession(apt)}
                      className="px-5 py-2.5 text-[11px] font-black uppercase tracking-widest text-brand-500 bg-brand-500/10 rounded-md hover:bg-brand-500 hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
                    >
                      Start Session
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          {appointments.length === 0 && (
            <div className="p-8 text-center text-gray-500 font-medium">
              No upcoming appointments.
            </div>
          )}
        </div>
      </Card>

      {/* Schedule Consultation Modal */}
      <Modal isOpen={scheduleOpen} onClose={() => { setScheduleOpen(false); setFormSubmitted(false); }} title="Schedule New Consultation" size="md">
        {formSubmitted ? (
          <div className="flex flex-col items-center py-8 gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center">
              <Check className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Consultation Scheduled!</h3>
            <p className="text-sm text-gray-500">The appointment has been added to your schedule.</p>
          </div>
        ) : (
          <form onSubmit={handleScheduleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">Patient Name</label>
              <input
                type="text"
                required
                value={formData.patientName}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                placeholder="Enter patient name"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none text-sm transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700">Date</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none text-sm transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700">Time</label>
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none text-sm transition-all"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">Consultation Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none text-sm transition-all cursor-pointer"
              >
                <option value="Video">Video Consultation</option>
                <option value="Audio">Audio Call</option>
                <option value="In-Person">In-Person Visit</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-brand-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-all cursor-pointer shadow-sm mt-2"
            >
              Confirm Appointment
            </button>
          </form>
        )}
      </Modal>

      {/* Start Session Modal */}
      <Modal isOpen={!!sessionPatient} onClose={() => setSessionPatient(null)} title="Start Consultation Session" size="md">
        {sessionPatient && (
          <div className="space-y-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-md bg-brand-500/10 flex items-center justify-center text-brand-500 text-2xl font-black">
                {sessionPatient.patientName.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-800">{sessionPatient.patientName}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-gray-400 font-bold">{sessionPatient.time} — {sessionPatient.type}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <p className="text-sm font-semibold text-emerald-700">
                ✓ Session is ready
              </p>
              <p className="text-xs text-emerald-600 mt-1">
                {sessionPatient.type === "Video"
                  ? "Click to open Google Meet with the patient."
                  : sessionPatient.type === "Audio"
                  ? "Click to call the patient's mobile number."
                  : "Patient is in the waiting area."}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {sessionPatient.type === "Video" && sessionPatient.meetLink && (
                <a
                  href={sessionPatient.meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-3 rounded-lg bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-all shadow-sm"
                >
                  Open Google Meet
                </a>
              )}
              {sessionPatient.type === "Audio" && sessionPatient.phone && (
                <a
                  href={`tel:${sessionPatient.phone.replace(/\s+/g, '')}`}
                  className="w-full text-center py-3 rounded-lg bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-all shadow-sm"
                >
                  Call {sessionPatient.phone}
                </a>
              )}
              
              <button
                onClick={() => handleMarkCompleted(sessionPatient.id)}
                className="w-full py-3 rounded-lg bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-all shadow-sm"
              >
                Mark as Completed
              </button>
              <button
                onClick={() => setSessionPatient(null)}
                className="w-full py-3 rounded-lg bg-gray-100 text-gray-700 text-sm font-bold hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
