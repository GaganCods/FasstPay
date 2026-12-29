import React, { useState } from 'react';
import {
  Lock,
  Bell,
  Smartphone,
  ShieldCheck,
  MapPin,
  Cpu,
  MessageSquare,
  CheckCircle2,
  CalendarClock,
} from 'lucide-react';

type TabKey = 'locker' | 'reminders' | 'controls';

interface SmartphoneMockupProps {
  showFloatingCards?: boolean;
  compact?: boolean;
  initialTab?: TabKey;
}

export default function SmartphoneMockup({
  showFloatingCards = true,
  compact = false,
  initialTab = 'locker',
}: SmartphoneMockupProps) {
  const [tab, setTab] = useState<TabKey>(initialTab);

  return (
    <div className="relative mx-auto flex w-full max-w-[680px] flex-col items-center">
      {/* Soft geometric backdrop shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-8 h-64 w-64 rounded-full bg-[#38BDF8]/16 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-8 h-48 w-48 rounded-full bg-[#14B8A6]/12 blur-2xl"
      />

      {/* Floating Card 1: Payment Reminder — strictly outside phone bezel on xl+ */}
      {showFloatingCards && (
        <div
          aria-hidden="true"
          className="pointer-events-none animate-float-slow absolute left-0 top-28 z-10 hidden w-[172px] rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-[0_14px_34px_-12px_rgba(23,54,107,0.16)] xl:block"
        >
          <div className="flex flex-col gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]">
              <Bell className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-[#0D9488]">
                Reminder
              </p>
              <p className="mt-0.5 text-xs font-semibold leading-snug text-[#172B4D]">
                Upcoming EMI Notice
              </p>
              <p className="mt-0.5 text-[0.68rem] text-[#64748B]">
                Schedule alerts in app
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating Card 2: Device Status — strictly outside phone bezel on xl+ */}
      {showFloatingCards && (
        <div
          aria-hidden="true"
          className="pointer-events-none animate-float-delayed absolute right-0 bottom-28 z-10 hidden w-[172px] rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-[0_14px_34px_-12px_rgba(23,54,107,0.16)] xl:block"
        >
          <div className="flex flex-col gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#172B4D]">Locker Active</p>
              <p className="mt-0.5 text-[0.68rem] leading-snug text-[#64748B]">
                Supported controls ready
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Smartphone Frame */}
      <div
        className={`relative z-20 w-full ${
          compact ? 'max-w-[292px]' : 'max-w-[308px]'
        } rounded-[2.6rem] border-[7px] border-[#17366B] bg-[#17366B] p-1 shadow-device`}
      >
        <div className="overflow-hidden rounded-[2.15rem] bg-[#F6F9FF]">
          {/* Status Bar */}
          <div className="flex items-center justify-between bg-white px-5 pb-2 pt-3">
            <span className="text-[0.68rem] font-semibold text-[#172B4D]">9:41</span>
            <div className="h-4 w-20 rounded-full bg-[#17366B]" aria-hidden="true" />
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#14B8A6]" />
              <span className="h-2.5 w-4 rounded-[3px] border border-[#172B4D]/50 p-[1px]">
                <span className="block h-full w-3/4 rounded-[1.5px] bg-[#172B4D]" />
              </span>
            </div>
          </div>

          {/* App Header */}
          <div className="bg-white px-4 pb-3.5 pt-2 border-b border-[#E2E8F0]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <img
                  src="/images/fasstpay-icon-logo.png"
                  alt=""
                  width={204}
                  height={150}
                  className="h-5 w-auto object-contain"
                />
                <div className="leading-none">
                  <img
                    src="/images/fasstpay-text-logo.png"
                    alt="FasstPay"
                    width={300}
                    height={49}
                    className="h-2.5 w-auto object-contain"
                  />
                  <p className="mt-1 text-[0.82rem] font-bold text-[#172B4D]">EMI Locker</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDFA] px-2.5 py-1 text-[0.65rem] font-semibold text-[#0F766E] border border-[#CCFBF1]">
                <Lock className="h-3 w-3" />
                Secured
              </span>
            </div>

            {/* Interactive Tab Switcher inside Mockup */}
            <div
              role="tablist"
              aria-label="Preview EMI Locker app views"
              className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-[#F1F5F9] p-1"
            >
              {[
                { key: 'locker' as TabKey, label: 'Locker' },
                { key: 'reminders' as TabKey, label: 'Reminders' },
                { key: 'controls' as TabKey, label: 'Controls' },
              ].map((item) => {
                const active = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.key)}
                    className={`rounded-lg py-1.5 text-[0.7rem] font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-[#2563EB] shadow-xs'
                        : 'text-[#64748B] hover:text-[#172B4D]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Screen Body */}
          <div className="min-h-[346px] space-y-3 p-4">
            {tab === 'locker' && (
              <>
                {/* Locked Product Card */}
                <div className="rounded-2xl bg-[#17366B] p-4 text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[0.64rem] font-medium uppercase tracking-wider text-[#38BDF8]">
                        Locked Product Record
                      </p>
                      <p className="mt-1 text-[0.95rem] font-bold">
                        Enrolled Smartphone
                      </p>
                      <p className="text-[0.7rem] text-slate-300">
                        Category: Mobile &amp; Gadgets
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-[#38BDF8]">
                      <Smartphone className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/12">
                    <div className="flex items-center justify-between text-[0.68rem] text-slate-300 mb-1.5">
                      <span>EMI Journey Progress</span>
                      <span className="font-semibold text-white">Concept view</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-2/3 rounded-full bg-[#38BDF8]" />
                    </div>
                  </div>
                </div>

                {/* Mini summary tiles */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
                    <p className="text-[0.66rem] text-[#64748B]">Locker Status</p>
                    <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#172B4D]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#14B8A6]" />
                      Active
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
                    <p className="text-[0.66rem] text-[#64748B]">Reminders</p>
                    <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#172B4D]">
                      <Bell className="h-3.5 w-3.5 text-[#2563EB]" />
                      Enabled
                    </p>
                  </div>
                </div>

                {/* Info Card */}
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.72rem] font-semibold text-[#172B4D]">
                      Next Action
                    </span>
                    <span className="rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[0.62rem] font-semibold text-[#2563EB]">
                      Scheduled
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.72rem] leading-relaxed text-[#64748B]">
                    Review upcoming installment reminders and keep enrolled device details accessible.
                  </p>
                </div>
              </>
            )}

            {tab === 'reminders' && (
              <>
                <div className="rounded-2xl border border-[#CCFBF1] bg-[#F0FDFA] p-4">
                  <div className="flex items-center gap-2 text-[#0F766E]">
                    <CalendarClock className="h-4.5 w-4.5" />
                    <span className="text-xs font-bold">Payment Reminder Alert</span>
                  </div>
                  <p className="mt-1.5 text-[0.74rem] leading-relaxed text-[#115E59]">
                    Automated notices help highlight upcoming installment dates inside supported app setups.
                  </p>
                </div>

                {[
                  {
                    title: 'Upcoming due notice',
                    sub: 'Notification sent ahead of schedule',
                    badge: 'Planned',
                    tone: 'bg-[#EFF6FF] text-[#2563EB]',
                  },
                  {
                    title: 'Due-date reminder',
                    sub: 'Keep EMI timeline clearly visible',
                    badge: 'In-App',
                    tone: 'bg-[#F0FDFA] text-[#0F766E]',
                  },
                  {
                    title: 'Status confirmation',
                    sub: 'Updated by participating workflow',
                    badge: 'Synced',
                    tone: 'bg-[#F1F5F9] text-[#475569]',
                  },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-start justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white p-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#172B4D]">{row.title}</p>
                      <p className="mt-0.5 text-[0.68rem] text-[#64748B]">{row.sub}</p>
                    </div>
                    <span className={`shrink-0 rounded-md px-2 py-0.5 text-[0.62rem] font-semibold ${row.tone}`}>
                      {row.badge}
                    </span>
                  </div>
                ))}
              </>
            )}

            {tab === 'controls' && (
              <>
                <div className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] px-3.5 py-2.5 text-[0.7rem] text-[#1E40AF]">
                  Controls shown are subject to OS version, device compatibility, and permissions.
                </div>

                {[
                  { icon: Lock, label: 'Auto Device Lock', state: 'Supported config' },
                  { icon: Smartphone, label: 'Remote Device Access', state: 'Permission-based' },
                  { icon: MapPin, label: 'Location Tracking', state: 'Hardware + GPS' },
                  { icon: Cpu, label: 'SIM Tracking', state: 'Compatible OS' },
                  { icon: MessageSquare, label: 'SMS Lock / Unlock', state: 'Authorized only' },
                ].map((ctrl) => {
                  const Icon = ctrl.icon;
                  return (
                    <div
                      key={ctrl.label}
                      className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F6F9FF] text-[#2563EB]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[0.74rem] font-semibold text-[#172B4D]">
                          {ctrl.label}
                        </span>
                      </div>
                      <span className="text-[0.64rem] font-medium text-[#64748B]">
                        {ctrl.state}
                      </span>
                    </div>
                  );
                })}
              </>
            )}
          </div>

          {/* Bottom Home Indicator */}
          <div className="flex justify-center bg-[#F6F9FF] pb-2.5 pt-1">
            <span className="h-1 w-24 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Transparent concept label */}
      <p className="mt-4 text-center text-[0.72rem] text-[#64748B]">
        Illustrative interface concept — actual screens vary by app version and device.
      </p>
    </div>
  );
}
