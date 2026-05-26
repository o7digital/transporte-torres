import React, { useState } from "react";
import { motion } from "framer-motion";

const Icon = ({ name, className = "h-6 w-6" }) => {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const icons = {
    truck: (
      <svg {...common}>
        <path d="M10 17h4V5H2v12h3" />
        <path d="M14 8h4l4 4v5h-3" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
    cold: (
      <svg {...common}>
        <path d="M12 2v20" />
        <path d="M4.93 4.93l14.14 14.14" />
        <path d="M19.07 4.93L4.93 19.07" />
        <path d="M2 12h20" />
      </svg>
    ),
    shield: (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
    pill: (
      <svg {...common}>
        <path d="m10.5 20.5 10-10a5 5 0 0 0-7-7l-10 10a5 5 0 0 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>
    ),
    check: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="m8 12 3 3 5-6" />
      </svg>
    ),
    route: (
      <svg {...common}>
        <circle cx="6" cy="19" r="3" />
        <circle cx="18" cy="5" r="3" />
        <path d="M9 19h5a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h5" />
      </svg>
    ),
    thermo: (
      <svg {...common}>
        <path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0Z" />
      </svg>
    ),
    satellite: (
      <svg {...common}>
        <path d="M13 7 7 13" />
        <path d="m8 6 10 10" />
        <path d="m16 18 2-2" />
        <path d="M7 17a5 5 0 0 1 0-10" />
        <path d="M3 21a11 11 0 0 1 0-18" />
      </svg>
    ),
    clock: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    battery: (
      <svg {...common}>
        <rect x="2" y="7" width="16" height="10" rx="2" />
        <path d="M22 11v2" />
        <path d="m11 9-3 4h4l-3 4" />
      </svg>
    ),
    radar: (
      <svg {...common}>
        <path d="M19.07 4.93A10 10 0 1 1 4.93 19.07" />
        <path d="M15.54 8.46A5 5 0 1 1 8.46 15.54" />
        <path d="M12 12l8-8" />
      </svg>
    ),
    bell: (
      <svg {...common}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
    warehouse: (
      <svg {...common}>
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-8h6v8" />
        <path d="M9 13h6" />
      </svg>
    ),
    ambulance: (
      <svg {...common}>
        <path d="M10 17h4V6H3v11h3" />
        <path d="M14 9h4l3 4v4h-3" />
        <circle cx="8" cy="17" r="2" />
        <circle cx="18" cy="17" r="2" />
        <path d="M7 10h4" />
        <path d="M9 8v4" />
      </svg>
    ),
    file: (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    ),
    building: (
      <svg {...common}>
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9h1" />
        <path d="M9 13h1" />
        <path d="M9 17h1" />
      </svg>
    ),
    phone: (
      <svg {...common}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.6 2.61a2 2 0 0 1-.45 2.11L8 9.67a16 16 0 0 0 6.33 6.33l1.23-1.23a2 2 0 0 1 2.11-.45c.84.28 1.71.48 2.61.6A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    arrow: (
      <svg {...common}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    ),
    chevron: (
      <svg {...common}>
        <path d="m9 18 6-6-6-6" />
      </svg>
    ),
    menu: (
      <svg {...common}>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
      </svg>
    ),
    close: (
      <svg {...common}>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    ),
  };
  return icons[name] || icons.check;
};

export default function TransportesTorresAldarMockup() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#soluciones", label: "Soluciones" },
    { href: "#tracking", label: "Tracking" },
    { href: "#operacion", label: "Operación" },
    { href: "#contacto", label: "Cotizar" },
  ];

  const metrics = [
    { value: "2-8°C", label: "Cadena de frío" },
    { value: "24/7", label: "Monitoreo operativo" },
    { value: "GPS", label: "Trazabilidad en ruta" },
    { value: "B2B", label: "Clientes médicos" },
  ];

  const services = [
    {
      icon: "cold",
      title: "Medicamentos refrigerados",
      text: "Rutas controladas para productos sensibles a temperatura, con registro operativo y protocolos de entrega.",
    },
    {
      icon: "pill",
      title: "Farmacia y laboratorio",
      text: "Transporte para farmacias, laboratorios, distribuidores, clínicas y hospitales con necesidades recurrentes.",
    },
    {
      icon: "file",
      title: "Entrega documentada",
      text: "Evidencia de entrega, validación del receptor y control de cada movimiento crítico del producto.",
    },
  ];

  const routeEvents = [
    ["07:40", "Producto validado", "Almacén farmacéutico"],
    ["08:05", "Unidad sellada", "Temperatura estable 4.6°C"],
    ["08:42", "Ruta activa", "GPS sincronizado"],
    ["09:18", "Entrega próxima", "Hospital receptor confirmado"],
  ];

  const clients = [
    "Laboratorios",
    "Hospitales",
    "Farmacias",
    "Clínicas",
    "Distribuidores",
    "Material médico",
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#06131f] text-white selection:bg-emerald-300 selection:text-slate-950">
      <section className="relative isolate min-h-screen">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_10%,rgba(45,212,191,.24),transparent_28%),radial-gradient(circle_at_78%_22%,rgba(14,165,233,.25),transparent_32%),linear-gradient(135deg,#06131f_0%,#09263b_45%,#06131f_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:80px_80px] opacity-[0.18]" />
        <div className="absolute left-1/2 top-20 -z-10 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

        <header className="relative z-30 mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-cyan-950 shadow-2xl shadow-cyan-950/40 sm:h-14 sm:w-14">
                <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-emerald-400 ring-4 ring-[#06131f]" />
                <Icon name="file" className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-base font-black tracking-tight sm:text-xl">
                  Transportes Torres Aldar
                </p>
                <p className="truncate text-[9px] font-semibold uppercase tracking-[0.18em] text-cyan-100/70 sm:text-[11px] sm:tracking-[0.28em]">
                  Medical cold chain logistics
                </p>
              </div>
            </div>

            <nav className="hidden items-center gap-8 rounded-full border border-white/10 bg-white/[0.06] px-6 py-3 text-sm text-cyan-50/80 backdrop-blur-xl lg:flex">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#contacto"
              className="hidden items-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-sm font-black text-slate-950 shadow-xl shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-200 lg:flex"
            >
              Solicitar ruta <Icon name="chevron" className="h-4 w-4" />
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.08] text-white shadow-xl shadow-black/20 backdrop-blur-xl transition hover:bg-white/[0.14] lg:hidden"
            >
              <Icon
                name={mobileMenuOpen ? "close" : "menu"}
                className="h-6 w-6"
              />
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="absolute left-4 right-4 top-[76px] z-40 overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#071827]/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-2xl sm:left-6 sm:right-6 sm:top-[92px] lg:hidden">
              <nav className="grid gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-4 text-base font-bold text-cyan-50/85 transition hover:bg-white/[0.08] hover:text-white"
                  >
                    {item.label}
                    <Icon name="chevron" className="h-4 w-4 text-emerald-300" />
                  </a>
                ))}
              </nav>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-5 py-4 text-sm font-black text-slate-950 shadow-xl shadow-emerald-950/30"
              >
                Solicitar ruta <Icon name="chevron" className="h-4 w-4" />
              </a>
            </div>
          )}
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-100/15 bg-white/[0.07] px-4 py-2 text-sm text-cyan-50/85 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_24px_rgba(110,231,183,.8)]" />
              Transporte farmacéutico con control, evidencia y trazabilidad
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.9] tracking-[-0.06em] md:text-7xl xl:text-8xl">
              Medicinas críticas. Rutas seguras. Cero improvisación.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-cyan-50/72 md:text-xl">
              Una plataforma visual para vender servicios de transporte médico
              especializado: cadena de frío, entregas documentadas, monitoreo
              GPS y operación preparada para clientes B2B del sector salud.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contacto"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-black text-cyan-950 shadow-2xl shadow-cyan-950/30 transition hover:-translate-y-0.5"
              >
                Cotizar una entrega médica{" "}
                <Icon
                  name="arrow"
                  className="h-5 w-5 transition group-hover:translate-x-1"
                />
              </a>
              <a
                href="#tracking"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-7 py-4 font-bold text-white backdrop-blur-xl transition hover:bg-white/[0.12]"
              >
                Ver sistema de control
              </a>
            </div>

            <div className="mt-12 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-xl"
                >
                  <p className="text-2xl font-black tracking-tight text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-cyan-50/58">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="relative"
          >
            <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-tr from-emerald-300/20 via-cyan-300/10 to-sky-500/20 blur-2xl" />
            <div className="relative rounded-[2.5rem] border border-white/12 bg-white/[0.09] p-3 shadow-2xl shadow-black/40 backdrop-blur-2xl">
              <div className="grid gap-3 lg:grid-cols-[1.1fr_.9fr]">
                <div
                  id="tracking"
                  className="relative min-h-[585px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#071827] p-5"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,.45),transparent_22%),radial-gradient(circle_at_80%_58%,rgba(16,185,129,.42),transparent_26%)] opacity-50" />
                  <div className="relative z-10 flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100/60">
                        Live control tower
                      </p>
                      <h2 className="mt-2 text-2xl font-black">
                        Ruta Médica 018
                      </h2>
                      <p className="mt-1 text-sm text-cyan-50/60">
                        CDMX → Hospital receptor
                      </p>
                    </div>
                    <div className="rounded-full bg-emerald-300 px-4 py-2 text-xs font-black text-slate-950">
                      ON TIME
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 h-[330px] overflow-hidden rounded-[1.7rem] border border-white/10 bg-slate-950/55">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:42px_42px] opacity-25" />
                    <div className="absolute left-8 top-10 rounded-2xl border border-cyan-100/15 bg-white/10 px-4 py-3 backdrop-blur">
                      <p className="text-xs text-cyan-50/50">Origen</p>
                      <p className="font-black">Almacén Pharma</p>
                    </div>
                    <div className="absolute bottom-10 right-8 rounded-2xl border border-emerald-100/15 bg-white/10 px-4 py-3 backdrop-blur">
                      <p className="text-xs text-cyan-50/50">Destino</p>
                      <p className="font-black">Hospital Central</p>
                    </div>

                    <svg
                      className="absolute inset-0 h-full w-full"
                      viewBox="0 0 520 330"
                      fill="none"
                    >
                      <path
                        d="M70 90 C170 45 195 190 280 150 C360 113 340 260 455 240"
                        stroke="rgba(255,255,255,.18)"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M70 90 C170 45 195 190 280 150 C360 113 340 260 455 240"
                        stroke="rgba(110,231,183,.95)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="10 14"
                      />
                    </svg>

                    <motion.div
                      animate={{
                        x: [0, 120, 230, 330],
                        y: [0, 68, 54, 150],
                      }}
                      transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 7.2,
                        ease: "easeInOut",
                      }}
                      className="absolute left-[74px] top-[82px] grid h-16 w-16 place-items-center rounded-3xl bg-white text-cyan-950 shadow-2xl shadow-emerald-950/50"
                    >
                      <Icon name="truck" className="h-8 w-8" />
                    </motion.div>

                    <div className="absolute bottom-6 left-6 flex gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
                        <Icon
                          name="thermo"
                          className="h-5 w-5 text-emerald-300"
                        />
                        <p className="mt-2 text-2xl font-black">4.6°C</p>
                        <p className="text-xs text-cyan-50/55">Temperatura</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
                        <Icon
                          name="satellite"
                          className="h-5 w-5 text-cyan-300"
                        />
                        <p className="mt-2 text-2xl font-black">98%</p>
                        <p className="text-xs text-cyan-50/55">Señal GPS</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                      <Icon name="clock" className="h-5 w-5 text-cyan-300" />
                      <p className="mt-2 text-xl font-black">22 min</p>
                      <p className="text-xs text-cyan-50/55">ETA</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                      <Icon
                        name="battery"
                        className="h-5 w-5 text-emerald-300"
                      />
                      <p className="mt-2 text-xl font-black">87%</p>
                      <p className="text-xs text-cyan-50/55">Unidad</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                      <Icon
                        name="shield"
                        className="h-5 w-5 text-emerald-300"
                      />
                      <p className="mt-2 text-xl font-black">OK</p>
                      <p className="text-xs text-cyan-50/55">Sellos</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-5 backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-cyan-50/70">
                        Cold Chain Status
                      </p>
                      <Icon name="cold" className="h-5 w-5 text-cyan-300" />
                    </div>
                    <div className="mt-5 rounded-3xl bg-slate-950/60 p-5">
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-5xl font-black tracking-tighter">
                            4.6°
                          </p>
                          <p className="mt-1 text-sm text-cyan-50/55">
                            Rango estable 2-8°C
                          </p>
                        </div>
                        <div className="mb-2 rounded-full bg-emerald-300 px-3 py-1 text-xs font-black text-slate-950">
                          NORMAL
                        </div>
                      </div>
                      <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: "0%" }}
                          animate={{ width: "62%" }}
                          transition={{ duration: 1.2, delay: 0.6 }}
                          className="h-full rounded-full bg-emerald-300"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-5 backdrop-blur-xl">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-bold text-cyan-50/70">
                        Bitácora de ruta
                      </p>
                      <Icon name="radar" className="h-5 w-5 text-emerald-300" />
                    </div>
                    <div className="space-y-3">
                      {routeEvents.map(([time, title, note]) => (
                        <div
                          key={title}
                          className="flex gap-3 rounded-2xl border border-white/8 bg-white/[0.06] p-3"
                        >
                          <div className="w-12 shrink-0 text-xs font-black text-emerald-300">
                            {time}
                          </div>
                          <div>
                            <p className="text-sm font-black">{title}</p>
                            <p className="text-xs text-cyan-50/52">{note}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[2rem] border border-emerald-200/15 bg-emerald-300 p-5 text-slate-950 shadow-xl shadow-emerald-950/30">
                    <div className="flex items-center gap-3">
                      <Icon name="bell" className="h-6 w-6" />
                      <p className="font-black">Alerta inteligente</p>
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-800">
                      Si la temperatura, ruta o entrega sale del rango permitido,
                      el sistema puede notificar al operador y al cliente.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="soluciones"
        className="bg-[#f5fbff] px-6 py-24 text-slate-950 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-700">
                Soluciones médicas
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-6xl">
                No es paquetería. Es logística de salud.
              </h2>
            </div>
            <p className="text-lg leading-8 text-slate-600">
              El sitio comunica algo clave: Transportes Torres Aldar no mueve
              cajas comunes, mueve productos delicados donde la puntualidad, la
              temperatura y la evidencia importan.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-[2rem] border border-cyan-950/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan-950 text-white transition group-hover:bg-emerald-300 group-hover:text-slate-950">
                  <Icon name={service.icon} />
                </div>
                <h3 className="mt-7 text-2xl font-black tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">{service.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-6">
            {clients.map((client) => (
              <div
                key={client}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-sm font-black text-slate-700 shadow-sm"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="operacion"
        className="bg-white px-6 py-24 text-slate-950 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div className="relative rounded-[2.5rem] bg-slate-950 p-4 text-white shadow-2xl">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-emerald-300/20 blur-3xl" />
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-100/50">
                    Panel operativo
                  </p>
                  <h3 className="mt-2 text-3xl font-black">Despacho médico</h3>
                </div>
                <Icon name="route" className="h-9 w-9 text-emerald-300" />
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {[
                  ["warehouse", "Origen validado", "Almacén / laboratorio"],
                  ["ambulance", "Unidad asignada", "Vehículo con protocolo"],
                  ["file", "Documentación", "Evidencia y recepción"],
                  ["check", "Entrega cerrada", "Confirmación del cliente"],
                ].map(([icon, title, note]) => (
                  <div
                    key={title}
                    className="rounded-3xl border border-white/10 bg-white/[0.07] p-5"
                  >
                    <div className="text-emerald-300">
                      <Icon name={icon} />
                    </div>
                    <p className="mt-4 text-xl font-black">{title}</p>
                    <p className="mt-1 text-sm text-cyan-50/55">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-emerald-700">
              Operación confiable
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-6xl">
              Un diseño que ayuda a vender seriedad.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Para este tipo de empresa, el sitio debe transmitir control
              inmediato: rutas, unidades, temperatura, responsables, evidencia y
              comunicación. Nada de diseño genérico de transporte.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Cotización por ruta médica",
                "Tracking y estatus de entrega",
                "Módulo futuro para clientes recurrentes",
                "SEO para transporte de medicamentos en México",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <Icon name="check" className="h-6 w-6 text-emerald-600" />
                  <p className="font-bold text-slate-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="bg-[#071827] px-6 py-24 text-white lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-emerald-300">
              Contacto comercial
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-5xl">
              Cotiza una ruta médica.
            </h2>
            <p className="mt-5 leading-8 text-cyan-50/65">
              Formulario pensado para captar prospectos serios: tipo de
              medicamento, temperatura requerida, origen, destino, urgencia y
              datos de empresa.
            </p>
            <div className="mt-8 space-y-4">
              <p className="flex items-center gap-3 text-cyan-50/75">
                <Icon name="phone" className="h-5 w-5 text-emerald-300" /> +52
                55 0000 0000
              </p>
              <p className="flex items-center gap-3 text-cyan-50/75">
                <Icon name="building" className="h-5 w-5 text-emerald-300" />{" "}
                Atención a laboratorios, clínicas y distribuidores
              </p>
            </div>
          </div>

          <form className="grid gap-4 rounded-[2.5rem] bg-white p-5 text-slate-950 shadow-2xl md:grid-cols-2 md:p-8">
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white"
              placeholder="Nombre"
            />
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white"
              placeholder="Empresa"
            />
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white"
              placeholder="Teléfono"
            />
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white"
              placeholder="Correo"
            />
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white md:col-span-2"
              placeholder="Origen y destino"
            />
            <select className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white">
              <option>Temperatura requerida</option>
              <option>Ambiente controlado</option>
              <option>Refrigerado 2-8°C</option>
              <option>Congelado / especial</option>
            </select>
            <select className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white">
              <option>Urgencia</option>
              <option>Programada</option>
              <option>Mismo día</option>
              <option>Ruta recurrente</option>
            </select>
            <textarea
              className="min-h-32 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-500 focus:bg-white md:col-span-2"
              placeholder="Describe el producto, volumen, horario y requisitos de entrega"
            />
            <button
              type="button"
              className="group rounded-full bg-cyan-950 px-7 py-4 font-black text-white transition hover:-translate-y-0.5 hover:bg-cyan-800 md:col-span-2"
            >
              Enviar solicitud de cotización{" "}
              <Icon
                name="arrow"
                className="ml-2 inline h-5 w-5 transition group-hover:translate-x-1"
              />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
