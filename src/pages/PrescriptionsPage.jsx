import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Card } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";
import { Badge } from "../components/ui/Badge";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import {
  Pill, Plus, Search, FileText, Calendar, Clock, Check,
  User, Printer, Eye
} from "lucide-react";
import dummyData from "../data/dummy.json";

export function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState(dummyData.prescriptions);
  const [search, setSearch] = useState("");
  const [viewRx, setViewRx] = useState(null);
  const [writeOpen, setWriteOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const formik = useFormik({
    initialValues: {
      patientName: "", 
      diagnosis: "",
      medName: "", 
      medDosage: "", 
      medDuration: "", 
      notes: ""
    },
    validationSchema: Yup.object({
      patientName: Yup.string().required("Patient Name is required"),
      diagnosis: Yup.string().required("Diagnosis is required"),
      medName: Yup.string().required("Medication Name is required"),
      medDosage: Yup.string().required("Dosage is required"),
      medDuration: Yup.string().required("Duration is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      const newRx = {
        id: `RX${Date.now()}`,
        patientName: values.patientName,
        diagnosis: values.diagnosis,
        date: new Date().toISOString().split('T')[0],
        status: "Active",
        medications: [
          { name: values.medName, dosage: values.medDosage, duration: values.medDuration }
        ],
        notes: values.notes
      };

      setPrescriptions([newRx, ...prescriptions]);
      setFormSubmitted(true);
      
      setTimeout(() => {
        setWriteOpen(false);
        setFormSubmitted(false);
        resetForm();
      }, 1500);
    },
  });

  const filtered = prescriptions.filter(p => {
    return p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Prescriptions</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create e-prescriptions, track medication history &amp; manage refills
          </p>
        </div>
        <Button onClick={() => setWriteOpen(true)} className="gap-2">
          <Plus className="w-5 h-5" />
          Write Prescription
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 bg-white border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-brand-500/10 rounded-md text-brand-500"><Pill className="w-5 h-5" /></div>
            <div><p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Prescriptions</p><p className="text-2xl font-black text-brand-500">{prescriptions.length}</p></div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Card className="overflow-hidden bg-white border border-gray-200">
        <div className="p-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search by patient or diagnosis..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none text-sm transition-all" />
          </div>
        </div>

        {/* Prescription list */}
        <div className="divide-y divide-gray-100">
          {filtered.map(rx => (
            <div key={rx.id} className="p-5 hover:bg-gray-50 transition-all group cursor-pointer" onClick={() => setViewRx(rx)}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 font-black shadow-sm text-sm">
                    {rx.patientName.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">{rx.patientName}</p>
                    <p className="text-xs text-gray-500 mt-0.5 italic">{rx.diagnosis}</p>
                    <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{rx.date}</span>
                      <span className="flex items-center gap-1"><Pill className="w-3 h-3" />{rx.medications.length} medications</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 ml-16 sm:ml-0">
                  <button onClick={(e) => { e.stopPropagation(); setViewRx(rx); }} className="p-2 rounded-md bg-brand-500/10 text-brand-500 hover:bg-brand-500/20 transition-colors cursor-pointer">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-sm text-gray-400">No prescriptions found matching your search.</p>
            </div>
          )}
        </div>
      </Card>

      {/* View Prescription Modal */}
      <Modal isOpen={!!viewRx} onClose={() => setViewRx(null)} title="Prescription Details" size="lg">
        {viewRx && (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500 text-xl font-black">{viewRx.patientName[0]}</div>
                <div>
                  <h3 className="text-lg font-black text-gray-800">{viewRx.patientName}</h3>
                  <p className="text-xs text-gray-400 font-bold">Rx ID: {viewRx.id} • {viewRx.date}</p>
                </div>
              </div>
            </div>

            {/* Diagnosis */}
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Diagnosis</p>
              <p className="text-sm font-bold text-gray-700">{viewRx.diagnosis}</p>
            </div>

            {/* Medications table */}
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Prescribed Medications</p>
              <div className="space-y-2">
                {viewRx.medications.map((med, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-white border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-gray-100 flex items-center justify-center text-gray-500"><Pill className="w-4 h-4" /></div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{med.name}</p>
                        <p className="text-xs text-gray-500">{med.dosage}</p>
                      </div>
                    </div>
                    <Badge variant="default" className="text-[10px]">{med.duration}</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            {viewRx.notes && (
              <div className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-1">Doctor&apos;s Notes</p>
                <p className="text-sm text-orange-700">{viewRx.notes}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button onClick={() => window.print()} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gray-100 text-gray-700 text-sm font-bold hover:bg-gray-200 transition-colors cursor-pointer">
                <Printer className="w-4 h-4" /> Print
              </button>
              <button onClick={() => setViewRx(null)} className="flex-1 px-4 py-3 rounded-lg bg-brand-500 text-white text-sm font-bold hover:bg-orange-600 transition-all cursor-pointer">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Write Prescription Modal */}
      <Modal isOpen={writeOpen} onClose={() => { setWriteOpen(false); setFormSubmitted(false); }} title="Write New Prescription" size="md">
        {formSubmitted ? (
          <div className="flex flex-col items-center py-8 gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"><Check className="w-8 h-8 text-emerald-600" /></div>
            <h3 className="text-lg font-bold text-gray-800">Prescription Created!</h3>
            <p className="text-sm text-gray-500">The e-prescription has been saved and is ready for the patient.</p>
          </div>
        ) : (
          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <Input 
              label="Patient Name"
              name="patientName"
              value={formik.values.patientName} 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
              placeholder="Enter patient name" 
              error={formik.touched.patientName && formik.errors.patientName}
            />
            <Input 
              label="Diagnosis"
              name="diagnosis"
              value={formik.values.diagnosis} 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
              placeholder="e.g. Type 2 Diabetes Mellitus" 
              error={formik.touched.diagnosis && formik.errors.diagnosis}
            />
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 space-y-3">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Medication</p>
              <Input 
                name="medName"
                value={formik.values.medName} 
                onChange={formik.handleChange} 
                onBlur={formik.handleBlur}
                placeholder="Medicine name & strength" 
                error={formik.touched.medName && formik.errors.medName}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input 
                  name="medDosage"
                  value={formik.values.medDosage} 
                  onChange={formik.handleChange} 
                  onBlur={formik.handleBlur}
                  placeholder="Dosage (e.g. Twice daily)" 
                  error={formik.touched.medDosage && formik.errors.medDosage}
                />
                <Input 
                  name="medDuration"
                  value={formik.values.medDuration} 
                  onChange={formik.handleChange} 
                  onBlur={formik.handleBlur}
                  placeholder="Duration (e.g. 30 days)" 
                  error={formik.touched.medDuration && formik.errors.medDuration}
                />
              </div>
            </div>
            <Input 
              label="Notes (Optional)"
              name="notes"
              value={formik.values.notes} 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
              placeholder="Additional instructions for the patient..." 
              multiline
              rows={2}
            />
            <Button type="submit" className="w-full mt-4" disabled={!formik.isValid || !formik.dirty}>
              Create Prescription
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
