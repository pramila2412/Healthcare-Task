import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Card } from "../components/ui/Card";
import { Table } from "../components/ui/Table";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Select } from "../components/ui/Select";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Search, Plus, User, Phone, Calendar, Heart } from "lucide-react";
import dummyData from "../data/dummy.json";

const statusVariant = {
  Active: "primary",
  Stable: "success",
  "In Treatment": "warning",
  Critical: "danger",
};

const columns = [
  {
    key: "name",
    label: "Patient Name",
    render: (val) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-md bg-gray-50 flex items-center justify-center font-black text-gray-500 text-xs shadow-sm">
          {val.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <p className="font-bold text-gray-800">{val}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">ID: P-{Math.floor(Math.random() * 1000)}</p>
        </div>
      </div>
    ),
  },
  { key: "lastConsultation", label: "Last Consultation" },
  { 
    key: "condition", 
    label: "Condition Summary",
    render: (val) => (
      <span className="text-sm font-medium text-gray-600 italic">"{val}"</span>
    )
  },
  {
    key: "status",
    label: "Current Status",
    render: (val) => <Badge variant={statusVariant[val] || "default"}>{val}</Badge>,
  },
  {
    key: "actions",
    label: "Actions",
    render: () => (
      <button className="text-xs font-black text-brand-500 hover:underline cursor-pointer">
        View History
      </button>
    )
  }
];

export function PatientsPage() {
  const [patients, setPatients] = useState(dummyData.recentPatients);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isUpdatingVitals, setIsUpdatingVitals] = useState(false);

  const vitalsFormik = useFormik({
    initialValues: {
      bp: selectedPatient?.vitals?.bp || '',
      heartRate: selectedPatient?.vitals?.heartRate || '',
      temp: selectedPatient?.vitals?.temp || '',
    },
    validationSchema: Yup.object({
      bp: Yup.string().required("BP is required"),
      heartRate: Yup.string().required("Heart Rate is required"),
      temp: Yup.string().required("Temperature is required"),
    }),
    enableReinitialize: true,
    onSubmit: (values, { resetForm }) => {
      setSelectedPatient(prev => ({ ...prev, vitals: values }));
      setPatients(prev => prev.map(p => 
        p.id === selectedPatient.id ? { ...p, vitals: values } : p
      ));
      setIsUpdatingVitals(false);
      resetForm();
    },
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const addPatientFormik = useFormik({
    initialValues: {
      name: '',
      condition: '',
      status: 'Stable',
      lastConsultation: new Date().toISOString().split('T')[0],
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      condition: Yup.string().required("Condition is required"),
      status: Yup.string().required("Status is required"),
      lastConsultation: Yup.string().required("Date is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      const patientToAdd = {
        ...values,
        id: `P${Math.floor(Math.random() * 1000)}`
      };
      setPatients([patientToAdd, ...patients]);
      setIsAddModalOpen(false);
      resetForm();
    },
  });

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Patient Monitoring</h1>
          <p className="text-sm text-gray-500 mt-1">
            Active monitoring and history for your patients
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Add New Patient
        </Button>
      </div>

      <Card className="overflow-hidden bg-white border border-gray-200">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search patients by name or condition..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none text-sm transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="avatar" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-brand-500 flex items-center justify-center text-[10px] text-white font-bold">
                +12
              </div>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Monitoring</p>
          </div>
        </div>
        <Table 
          columns={columns} 
          data={filtered} 
          onRowClick={(row) => setSelectedPatient(row)} 
        />
      </Card>

      <Modal
        isOpen={!!selectedPatient}
        onClose={() => {
          setSelectedPatient(null);
          setIsUpdatingVitals(false);
        }}
        title="Patient Record"
        size="md"
      >
        {selectedPatient && (
          <div className="space-y-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500 text-3xl font-black">
                {selectedPatient.name[0]}
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-800">
                  {selectedPatient.name}
                </h3>
                <div className="flex items-center gap-3 mt-1">
                  <Badge variant={statusVariant[selectedPatient.status] || "default"}>
                    {selectedPatient.status}
                  </Badge>
                  <span className="text-xs font-bold text-gray-400">#PAT-99234</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-center gap-2 mb-2 text-gray-400">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Condition</span>
                </div>
                <p className="text-sm font-bold text-gray-700">{selectedPatient.condition}</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-center gap-2 mb-2 text-gray-400">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Last Visit</span>
                </div>
                <p className="text-sm font-bold text-gray-700">{selectedPatient.lastConsultation}</p>
              </div>
            </div>

            {selectedPatient.vitals && (
              <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-100">
                <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-3">Current Vitals</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Blood Pressure</p>
                    <p className="text-sm font-black text-gray-800">{selectedPatient.vitals.bp}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Heart Rate</p>
                    <p className="text-sm font-black text-gray-800">{selectedPatient.vitals.heartRate} bpm</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Temperature</p>
                    <p className="text-sm font-black text-gray-800">{selectedPatient.vitals.temp} °F</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Quick Actions</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button 
                  onClick={() => window.location.href = 'tel:+919876543210'}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-brand-500/10 text-brand-500 text-xs font-bold hover:bg-brand-500/20 transition-colors cursor-pointer">
                  <Phone className="w-4 h-4" /> Call Patient
                </button>
                <button 
                  onClick={() => {
                    setIsUpdatingVitals(!isUpdatingVitals);
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-100 transition-colors cursor-pointer">
                  <User className="w-4 h-4" /> {isUpdatingVitals ? "Cancel Update" : "Update Vitals"}
                </button>
              </div>

              {isUpdatingVitals && (
                <form onSubmit={vitalsFormik.handleSubmit} className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                  <h5 className="text-sm font-bold text-gray-800">Enter New Vitals</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Input 
                      placeholder="e.g. 120/80" 
                      label="BP" 
                      name="bp"
                      value={vitalsFormik.values.bp}
                      onChange={vitalsFormik.handleChange}
                      onBlur={vitalsFormik.handleBlur}
                      error={vitalsFormik.touched.bp && vitalsFormik.errors.bp}
                    />
                    <Input 
                      placeholder="e.g. 72" 
                      label="Heart Rate" 
                      name="heartRate"
                      value={vitalsFormik.values.heartRate}
                      onChange={vitalsFormik.handleChange}
                      onBlur={vitalsFormik.handleBlur}
                      error={vitalsFormik.touched.heartRate && vitalsFormik.errors.heartRate}
                    />
                    <Input 
                      placeholder="e.g. 98.6" 
                      label="Temp (°F)" 
                      name="temp"
                      value={vitalsFormik.values.temp}
                      onChange={vitalsFormik.handleChange}
                      onBlur={vitalsFormik.handleBlur}
                      error={vitalsFormik.touched.temp && vitalsFormik.errors.temp}
                    />
                  </div>
                  <div className="flex justify-end pt-2">
                    <Button type="submit" size="sm" disabled={!vitalsFormik.isValid || !vitalsFormik.dirty}>Save Vitals</Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Patient"
        size="md"
      >
        <form onSubmit={addPatientFormik.handleSubmit} className="space-y-4">
          <Input 
            label="Patient Name" 
            name="name"
            placeholder="Enter patient name" 
            value={addPatientFormik.values.name}
            onChange={addPatientFormik.handleChange}
            onBlur={addPatientFormik.handleBlur}
            error={addPatientFormik.touched.name && addPatientFormik.errors.name}
          />
          <Input 
            label="Condition" 
            name="condition"
            placeholder="e.g. High Blood Pressure" 
            value={addPatientFormik.values.condition}
            onChange={addPatientFormik.handleChange}
            onBlur={addPatientFormik.handleBlur}
            error={addPatientFormik.touched.condition && addPatientFormik.errors.condition}
          />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <Select 
              value={addPatientFormik.values.status}
              onChange={(val) => addPatientFormik.setFieldValue("status", val)}
              options={[
                { value: "Stable", label: "Stable" },
                { value: "Active", label: "Active" },
                { value: "In Treatment", label: "In Treatment" },
                { value: "Critical", label: "Critical" },
              ]}
            />
          </div>
          <Input 
            type="date"
            label="Initial Consultation Date"
            name="lastConsultation"
            value={addPatientFormik.values.lastConsultation}
            onChange={addPatientFormik.handleChange}
            onBlur={addPatientFormik.handleBlur}
            error={addPatientFormik.touched.lastConsultation && addPatientFormik.errors.lastConsultation}
            InputLabelProps={{ shrink: true }}
          />
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={!addPatientFormik.isValid || !addPatientFormik.dirty}>Add Patient</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
