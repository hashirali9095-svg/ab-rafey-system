"use client";

import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { COMPANY, SERVICES } from "@/lib/constants";

type Step = 1 | 2 | 3;

type ServiceOption = typeof SERVICES[number]["title"] | "Developer Collaboration";

const PROJECT_OPTIONS = [
  "Small / MVP",
  "Medium / Business System",
  "Large / Enterprise",
  "Ongoing QA / IT Support",
];

const SERVICE_OPTIONS: ServiceOption[] = [
  SERVICES[0].title,
  SERVICES[1].title,
  SERVICES[2].title,
  SERVICES[3].title,
  SERVICES[4].title,
  SERVICES[5].title,
  "Developer Collaboration",
];

export function QuickInquiry() {
  const [step, setStep] = useState<Step>(1);
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [hp, setHp] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleServiceSelect = (service: ServiceOption) => {
    setSelectedService(service);
    setStep(2);
  };

  const handleProjectSelect = (project: string) => {
    setSelectedProject(project);
    setStep(3);
  };

  const handleSubmit = () => {
    if (hp.trim()) return;

    const message = `AB RAFEY SYSTEM Inquiry

Step 1 - Service Needed: ${selectedService}
Step 2 - Project Size: ${selectedProject}
Step 3 - WhatsApp Number: ${phone}

Please review and reply at your earliest convenience.`;

    const waLink = `https://wa.me/923235946366?text=${encodeURIComponent(message)}`;

    window.open(waLink, "_blank");
    setShowSuccess(true);
    setCooldown(30);

    setTimeout(() => setShowSuccess(false), 5000);

    setPhone("");
    setHp("");
    setStep(1);
    setSelectedService(null);
    setSelectedProject(null);
  };

  const goBack = () => {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  const progressPercent = step * 33;

  return (
    <section className="px-4 py-8 md:px-8 lg:py-12 border-t border-slate-200">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-center mb-6">Quick Inquiry</h2>

        <div className="bg-gray-50 rounded-lg border border-slate-200 p-4 mb-6">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-cobalt transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 text-center mb-4">
            Step {step} of 3: {step === 1 && "What do you need?"}
            {step === 2 && "How big is the project?"}
            {step === 3 && "WhatsApp number"}
          </p>

          {step === 1 && (
            <div className="grid gap-2 sm:grid-cols-2">
              {SERVICE_OPTIONS.map((service) => (
                <button
                  key={service}
                  onClick={() => handleServiceSelect(service)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-left hover:border-cobalt hover:bg-slate-100 transition-colors"
                >
                  {service}
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-2 sm:grid-cols-2">
              {PROJECT_OPTIONS.map((project) => (
                <button
                  key={project}
                  onClick={() => handleProjectSelect(project)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-left hover:border-cobalt hover:bg-slate-100 transition-colors"
                >
                  {project}
                </button>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="tel"
                placeholder="+92 323 5946366"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                maxLength={30}
                className="flex-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="flex gap-2">
                <button
                  onClick={goBack}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 transition-colors"
                >
                  <X size={16} className="inline-block mr-1" />
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={cooldown > 0 || !selectedService || !selectedProject || !phone}
                  className="rounded-md bg-cobalt px-4 py-2 text-sm font-semibold text-white hover:bg-steel transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {cooldown > 0 ? `Wait ${cooldown}s` : "Send on WhatsApp"}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        {showSuccess && (
          <div className="rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-slate-800 mb-4">
            Inquiry sent! Check your WhatsApp for confirmation. If not received,{" "}
            <a href={`mailto:${COMPANY.email}`} className="font-semibold text-cobalt underline">
              email us
            </a>
            .
          </div>
        )}
      </div>
    </section>
  );
}