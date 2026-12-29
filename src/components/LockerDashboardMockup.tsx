import React, { useState } from 'react';
import {
  Lock,
  Bell,
  Shield,
  Smartphone,
  MapPin,
  Cpu,
  MessageSquare,
  CheckCircle2,
  Clock,
} from 'lucide-react';

type ViewKey = 'overview' | 'reminders' | 'device';

export default function LockerDashboardMockup() {
  const [view, setView] = useState<ViewKey>('overview');

  const tabs: { key: ViewKey; label: string }[] = [
    { key: 'overview', label: 'Digital Locker' },
    { key: 'reminders', label: 'EMI Reminders' },
    { key: 'device', label: 'Device Controls' },
  ];

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-device">
        {/* Top chrome bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
            <img
              src="/images/fasstpay-icon-logo.png"
              alt=""
              width={204}
              height={150}
              className="ml-2 h-4 w-auto object-contain"
            />
            <img
              src="/images/fasstpay-text-logo.png"
              alt="FasstPay"
              width={300}
              height={49}
              className="h-2.5 w-auto object-contain"
            />
            <span className="text-xs font-semibold text-[#17366B]">
              EMI Locker Workspace
            </span>
          </div>
          <span className="rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[0.66rem] font-semibold text-[#2563EB] border border-[#DBEAFE]">
            Interface Concept
          </span>
        </div>

        {/* Navigation tabs */}
        <div className="border-b border-[#E2E8F0] bg-white px-4 sm:px-5">
          <div
            role="tablist"
            aria-label="EMI Locker workspace sections"
            className="flex gap-1 overflow-x-auto py-2"
          >
            {tabs.map((item) => {
              const active = view === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setView(item.key)}
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#64748B] hover:bg-[#F6F9FF] hover:text-[#172B4D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel Body */}
        <div className="min-h-[300px] bg-[#F6F9FF] p-5 sm:p-6">
          {view === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#17366B] p-4 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-[#38BDF8]">
                      Active Locker
                    </span>
                    <Lock className="h-4 w-4 text-[#38BDF8]" />
                  </div>
                  <p className="mt-2 text-base font-bold">Mobile Purchase</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Structured product &amp; EMI record
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[0.7rem] text-[#5EEAD4]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Enrolled in supported flow</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-[#0D9488]">
                      Information Card
                    </span>
                    <Clock className="h-4 w-4 text-[#0D9488]" />
                  </div>
                  <p className="mt-2 text-sm font-bold text-[#172B4D]">
                    EMI Summary View
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    Centralizes plan metadata, enrollment reference, and notification status without displaying sensitive data publicly.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <p className="text-xs font-semibold text-[#172B4D] mb-3">
                  Included Locker Highlights
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {[
                    { icon: Lock, label: 'Purchase record' },
                    { icon: Bell, label: 'Due alerts' },
                    { icon: Shield, label: 'Device settings' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-2 rounded-lg bg-[#F6F9FF] px-3 py-2 text-xs font-medium text-[#172B4D]"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {view === 'reminders' && (
            <div className="space-y-3">
              {[
                {
                  title: 'Pre-due reminder alert',
                  desc: 'Notifies enrolled users before an upcoming scheduled installment.',
                  status: 'Automated',
                },
                {
                  title: 'Due-date summary notice',
                  desc: 'Keeps the current cycle visible inside the supported app workflow.',
                  status: 'Scheduled',
                },
                {
                  title: 'Support & query channel',
                  desc: 'Direct path to contact FasstPay support whenever clarity is needed.',
                  status: 'Available',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0D9488]">
                      <Bell className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#172B4D]">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <span className="hidden shrink-0 rounded-md bg-[#F0FDFA] px-2.5 py-1 text-[0.68rem] font-semibold text-[#0F766E] border border-[#CCFBF1] sm:inline-block">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {view === 'device' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { icon: Smartphone, name: 'Remote Device Access', note: 'Authorized remote workflows' },
                  { icon: Lock, name: 'Auto Device Lock', note: 'Supported enrolled configs' },
                  { icon: MapPin, name: 'Location Tracking', note: 'Permission & GPS dependent' },
                  { icon: Cpu, name: 'SIM Tracking', note: 'Hardware & OS dependent' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#172B4D]">{item.name}</p>
                        <p className="mt-0.5 text-[0.72rem] text-[#64748B]">{item.note}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-3.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <p className="text-xs text-[#1E40AF]">
                  <strong className="font-semibold">SMS Lock / Unlock:</strong> Available on supported configurations and authorized carriers when data access is limited.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-[#64748B]">
        Visual concept only — shown to illustrate how EMI Locker organizes supported features.
      </p>
    </div>
  );
}
