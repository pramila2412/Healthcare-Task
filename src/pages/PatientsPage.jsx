import { useState } from "react";
import { Card } from "../components/ui/Card";
import { Table } from "../components/ui/Table";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Breadcrumb } from "../components/ui/Breadcrumb";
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
        <button className="bg-brand-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-orange-600 transition-all cursor-pointer shadow-sm">
          <Plus className="w-4 h-4" />
          Add New Patient
        </button>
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
        onClose={() => setSelectedPatient(null)}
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

            <div className="grid grid-cols-2 gap-4">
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

            <div className="space-y-3">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center gap-2 px-4 py-3 rounded-lg bg-brand-500/10 text-brand-500 text-xs font-bold hover:bg-brand-500/20 transition-colors">
                  <Phone className="w-4 h-4" /> Call Patient
                </button>
                <button className="flex items-center gap-2 px-4 py-3 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-100 transition-colors">
                  <User className="w-4 h-4" /> Update Vitals
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
