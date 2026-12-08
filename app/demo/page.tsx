"use client";

import { useState } from "react";
import { FileText, Calculator, Bug as BugIcon, CheckCircle2 } from "lucide-react";
import { PROJECT_TYPES, TEAM_SIZES, MODULES } from "@/lib/constants";

type ActiveTool = "billing" | "planner" | "tracker";

export default function DemoPage() {
  const [activeTool, setActiveTool] = useState<ActiveTool>("billing");

  return (
    <section className="px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Interactive Demo Tools</h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Explore our interactive tools. No login or signup required.
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg border border-slate-200 p-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTool("billing")}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                activeTool === "billing"
                  ? "bg-cobalt text-white"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Invoicing & Billing
            </button>
            <button
              onClick={() => setActiveTool("planner")}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                activeTool === "planner"
                  ? "bg-cobalt text-white"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Project Planner
            </button>
            <button
              onClick={() => setActiveTool("tracker")}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                activeTool === "tracker"
                  ? "bg-cobalt text-white"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Bug Tracker
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 md:p-8">
          {activeTool === "billing" && <BillingTool />}
          {activeTool === "planner" && <PlannerTool />}
          {activeTool === "tracker" && <BugTrackerTool />}
        </div>
      </div>
    </section>
  );
}

// Tool 1: Business Invoicing & Billing System
function BillingTool() {
  const [clientName, setClientName] = useState("Acme Corporation");
  const [taxRate, setTaxRate] = useState(17);
  const [items, setItems] = useState([
    { id: 1, description: "Website Development", qty: 1, price: 150000 },
    { id: 2, description: "UI/UX Design", qty: 1, price: 75000 },
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: `Item ${items.length + 1}`, qty: 1, price: 0 }]);
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: number, field: string, value: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: parseFloat(value) || 0 } : item
    ));
  };

  const printInvoice = () => {
    if (typeof window === "undefined") return;
    const invoiceWindow = window.open("", "_blank", "width=800,height=600");
    if (invoiceWindow) {
      invoiceWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head><title>Invoice</title><style>body{font-family:Arial,sans-serif;padding:40px}.invoice h1{color:#0F172A}.details{margin-bottom:30px}.items table{width:100%;border-collapse:collapse}.items th,.items td{border:1px solid #ddd;padding:8px;text-align:left}.total{text-align:right;font-weight:bold}.tax{color:#0369A1}</style></head>
        <body>
          <h1>Invoice</h1>
          <div class="details">
            <p><strong>Client:</strong> ${clientName}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleDateString('en-PK')}</p>
          </div>
          <div class="items">
            <table>
              <thead><tr><th>Description</th><th>Qty</th><th>Price (PKR)</th><th>Subtotal</th></tr></thead>
              <tbody>
                ${items.map(item => `<tr><td>${item.description}</td><td>${item.qty}</td><td>${item.price.toLocaleString()}</td><td>${(item.qty * item.price).toLocaleString()}</td></tr>`).join('')}
              </tbody>
              <tfoot><tr><td colspan="3">Subtotal</td><td>${subtotal.toLocaleString()}</td></tr><tr><td colspan="3">Tax (${taxRate}%)</td><td>${taxAmount.toFixed(2)}</td></tr><tr><td colspan="3"><strong>Total</strong></td><td><strong>${total.toLocaleString()}</strong></td></tr></tfoot>
            </table>
          </div>
        </body>
        </html>
      `);
      invoiceWindow.document.close();
      invoiceWindow.print();
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Calculator size={20} className="text-cobalt" /> Business Invoicing & Billing
        </h3>
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Client Name</label>
            <input
              type="text"
              value={clientName}
              onChange={e => setClientName(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              maxLength={100}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Tax Rate (%)</label>
            <input
              type="number"
              value={taxRate}
              onChange={e => setTaxRate(parseInt(e.target.value) || 0)}
              className="w-24 rounded-md border border-slate-300 px-3 py-2 text-sm"
              min={0}
              max={100}
            />
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-3">Line Items</h4>
        <div className="space-y-3 mb-4">
          {items.map((item, idx) => (
            <div key={item.id} className="grid gap-3 sm:grid-cols-5">
              <div className="sm:col-span-2">
                <input
                  type="text"
                  value={item.description}
                  onChange={e => updateItem(item.id, 'description', e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  placeholder={`Description ${idx + 1}`}
                  maxLength={100}
                />
              </div>
              <div>
                <input
                  type="number"
                  value={item.qty}
                  onChange={e => updateItem(item.id, 'qty', e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  min={1}
                />
              </div>
              <div>
                <input
                  type="number"
                  value={item.price}
                  onChange={e => updateItem(item.id, 'price', e.target.value.replace(/[^\d]/g, ''))}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  min={0}
                />
              </div>
              <div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  type="button"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addItem}
          className="rounded-md bg-cobalt px-4 py-2 text-sm font-semibold text-white hover:bg-steel transition-colors"
          type="button"
        >
          Add Line Item
        </button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
        <div className="grid gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">Subtotal:</span>
            <span className="font-medium">PKR {subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Tax:</span>
            <span className="font-medium text-cobalt">PKR {taxAmount.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span className="text-cobalt">PKR {total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <button
        onClick={printInvoice}
        className="rounded-md bg-steel px-5 py-2 text-sm font-semibold text-white hover:bg-cobalt transition-colors"
        type="button"
      >
        Print Invoice
      </button>
    </div>
  );
}

// Tool 2: Project Scope & System Architecture Planner
function PlannerTool() {
  const [projectType, setProjectType] = useState("web-app");
  const [teamSize, setTeamSize] = useState(5);
  const [selectedModules, setSelectedModules] = useState<string[]>(["frontend", "backend"]);
  const [showRoadmap, setShowRoadmap] = useState(false);

  const toggleModule = (moduleId: string) => {
    setSelectedModules(prev =>
      prev.includes(moduleId)
        ? prev.filter(m => m !== moduleId)
        : [...prev, moduleId]
    );
  };

  const generateRoadmap = () => {
    setShowRoadmap(true);
  };

  const phases = [];
  if (showRoadmap) {
    phases.push({
      phase: 1,
      title: "Discovery",
      description: "Requirements analysis, stakeholder interviews, scope definition, and technical feasibility study."
    });
    phases.push({
      phase: 2,
      title: "Design",
      description: `Architecture design, UI/UX mockups, database schema, API specifications, and module planning for ${selectedModules.map(m => MODULES.find(x => x.id === m)?.name).filter(Boolean).join(', ')}.`
    });
    phases.push({
      phase: 3,
      title: "Build",
      description: "Frontend development, backend implementation, API integration, unit testing, and iterative delivery."
    });
    phases.push({
      phase: 4,
      title: "Validation",
      description: "QA testing, user acceptance testing, performance optimization, deployment, and post-launch support."
    });
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <FileText size={20} className="text-cobalt" /> Project Scope & Architecture Planner
        </h3>
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Project Type</label>
            <select
              value={projectType}
              onChange={e => setProjectType(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white w-full md:w-48"
            >
              {PROJECT_TYPES.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Team Size</label>
            <select
              value={teamSize}
              onChange={e => setTeamSize(parseInt(e.target.value))}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white w-full md:w-32"
            >
              {TEAM_SIZES.map(size => (
                <option key={size.value} value={size.value}>{size.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Select Modules</label>
            <div className="grid gap-2 sm:grid-cols-2">
              {MODULES.map(module => (
                <label key={module.id} className="flex items-center gap-2 p-2 bg-white rounded-md border border-slate-200">
                  <input
                    type="checkbox"
                    checked={selectedModules.includes(module.id)}
                    onChange={() => toggleModule(module.id)}
                    className="h-4 w-4 rounded border border-slate-300"
                  />
                  <span className="text-sm">{module.name}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={generateRoadmap}
        className="rounded-md bg-cobalt px-5 py-2 text-sm font-semibold text-white hover:bg-steel transition-colors"
        type="button"
      >
        Generate Roadmap
      </button>

      {showRoadmap && (
        <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
          <h4 className="text-sm font-semibold mb-3">4-Phase Delivery Roadmap</h4>
          <div className="space-y-3">
            {phases.map(phase => (
              <div key={phase.phase} className="p-4 bg-gray-50 rounded-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 rounded-md bg-cobalt text-white text-xs font-bold flex items-center justify-center">
                    {phase.phase}
                  </div>
                  <h5 className="font-semibold text-slate-900">{phase.title}</h5>
                </div>
                <p className="text-sm text-slate-600 ml-9">{phase.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-slate-100 rounded-md text-sm text-slate-700">
            Ready to discuss your project?{" "}
            <a href="/contact" className="text-cobalt font-semibold hover:underline">
              Contact us for a consultation
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

// Tool 3: QA Test Case & Bug Tracker Board
function BugTrackerTool() {
  const [testCases, setTestCases] = useState([
    { id: 1, title: "User login functionality", status: "verified" as const },
    { id: 2, title: "Payment processing flow", status: "open" as const },
    { id: 3, title: "Data export feature", status: "testing" as const },
  ]);
  const [newCaseTitle, setNewCaseTitle] = useState("");

  const addTestCase = () => {
    if (newCaseTitle.trim()) {
      setTestCases([...testCases, {
        id: Date.now(),
        title: newCaseTitle.trim(),
        status: "open" as const
      }]);
      setNewCaseTitle("");
    }
  };

  const updateStatus = (id: number, newStatus: "open" | "testing" | "verified") => {
    setTestCases(testCases.map(tc =>
      tc.id === id ? { ...tc, status: newStatus } : tc
    ));
  };

  const deleteTestCase = (id: number) => {
    setTestCases(testCases.filter(tc => tc.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "border-blue-200 bg-blue-50";
      case "testing": return "border-yellow-200 bg-yellow-50";
      case "verified": return "border-green-200 bg-green-50";
      default: return "border-slate-200 bg-white";
    }
  };

  const getStatusIcons = {
    open: BugIcon,
    testing: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>,
    verified: CheckCircle2,
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <BugIcon size={20} className="text-cobalt" /> QA Test Case & Bug Tracker
        </h3>
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={newCaseTitle}
              onChange={e => setNewCaseTitle(e.target.value)}
              className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
              placeholder="New test case title..."
              maxLength={100}
            />
            <button
              onClick={addTestCase}
              className="rounded-md bg-cobalt px-4 py-2 text-sm font-semibold text-white hover:bg-steel transition-colors"
              type="button"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {["open", "testing", "verified"].map(status => {
          const Icon = getStatusIcons[status as "open" | "testing" | "verified"];
          return (
            <div key={status}>
              <h4 className="text-sm font-semibold mb-2 text-slate-700 flex items-center gap-2">
                <Icon size={16} className="text-cobalt" />
                {getStatusLabel(status)} ({testCases.filter(tc => tc.status === status).length})
              </h4>
              <div className="space-y-2">
                {testCases.filter(tc => tc.status === status).map(tc => (
                  <div key={tc.id} className={`p-3 rounded-md border ${getStatusColor(tc.status)} flex items-center justify-between`}>
                    <span className="text-sm text-slate-800">{tc.title}</span>
                    <div className="flex gap-1">
                      {status !== "open" && (
                        <button
                          onClick={() => updateStatus(tc.id, "open")}
                          className="rounded px-2 py-1 text-xs hover:bg-opacity-20 hover:bg-slate-300"
                          style={{ backgroundColor: "rgba(0,0,0,0.05)" }}
                          type="button"
                        >
                          Open
                        </button>
                      )}
                      {status !== "testing" && (
                        <button
                          onClick={() => updateStatus(tc.id, "testing")}
                          className="rounded px-2 py-1 text-xs hover:bg-opacity-20 hover:bg-yellow-300"
                          style={{ backgroundColor: "rgba(255,193,7,0.2)" }}
                          type="button"
                        >
                          Testing
                        </button>
                      )}
                      {status !== "verified" && (
                        <button
                          onClick={() => updateStatus(tc.id, "verified")}
                          className="rounded px-2 py-1 text-xs hover:bg-opacity-20 hover:bg-green-300"
                          style={{ backgroundColor: "rgba(34,193,82,0.2)" }}
                          type="button"
                        >
                          Verified
                        </button>
                      )}
                      <button
                        onClick={() => deleteTestCase(tc.id)}
                        className="rounded px-2 py-1 text-xs text-red-600 hover:bg-red-100"
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}