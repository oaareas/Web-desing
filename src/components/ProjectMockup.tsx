"use client";

import type { ProjectCase } from "@/data/projects";

interface ProjectMockupProps {
  project: ProjectCase;
  compact?: boolean;
}

/**
 * Renders a crisp, domain-specific UI architectural preview for each real case study.
 */
export function ProjectMockup({ project, compact = false }: ProjectMockupProps) {
  const heightClass = compact ? "h-56 sm:h-64" : "h-72 sm:h-96";
  const displayDomain = project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg border border-[#E4E2DC] ${heightClass}`}
      style={{ backgroundColor: project.surfaceTint }}
    >
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(20,21,24,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,21,24,0.04) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Browser window frame */}
      <div className="relative mx-auto mt-5 flex h-[calc(100%-1.25rem)] w-[90%] flex-col overflow-hidden rounded-t-lg border border-b-0 border-[#D8D5CD] bg-white shadow-[0_14px_40px_rgba(18,20,23,0.08)]">
        {/* Browser top bar */}
        <div className="flex items-center justify-between border-b border-[#ECEAE4] bg-[#FAF9F7] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D1CEC6]" />
            <span className="h-2 w-2 rounded-full bg-[#D1CEC6]" />
            <span className="h-2 w-2 rounded-full bg-[#D1CEC6]" />
          </div>
          <div className="font-mono-tech rounded bg-[#F0EFE9] px-2.5 py-0.5 text-[10px] tracking-tight text-[#6C7078]">
            {displayDomain}
          </div>
          <div className="w-8" />
        </div>

        {/* Domain-specific inner interface */}
        <div className="flex-1 overflow-hidden p-4 sm:p-5">
          {project.mockupVariant === "immigration" && (
            <div className="flex h-full flex-col justify-between gap-3">
              <div className="flex items-center justify-between border-b border-[#EFECE6] pb-2">
                <span className="text-[10px] font-semibold tracking-wide text-[#141518]">
                  ALL AMERICAN SERVICES
                </span>
                <span className="font-mono-tech text-[9px] text-[#1E3A5F]">FL · BOGOTÁ</span>
              </div>
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-7 space-y-2">
                  <div className="font-mono-tech text-[9px] uppercase tracking-widest text-[#767A83]">
                    Est. 2004 · U.S. Filing Support
                  </div>
                  <div className="font-serif-editorial text-base leading-tight text-[#141518] sm:text-lg">
                    Corporate Formation &amp; Visa Documentation.
                  </div>
                  <div className="flex gap-1.5 pt-1">
                    {["E-2", "EB-2 NIW", "L-1"].map((visa) => (
                      <span
                        key={visa}
                        className="font-mono-tech rounded-xs border border-[#DCE3EC] bg-[#F4F7FA] px-1.5 py-0.5 text-[9px] font-medium text-[#1E3A5F]"
                      >
                        {visa}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-span-5 flex flex-col justify-between rounded border border-[#ECEAE4] bg-[#FAF9F7] p-2.5">
                  <span className="font-mono-tech text-[9px] text-[#767A83]">PATHWAYS</span>
                  <div className="space-y-1.5 py-1">
                    <div className="h-2 w-full rounded bg-[#1E3A5F]/20" />
                    <div className="h-2 w-4/5 rounded bg-[#1E3A5F]/15" />
                    <div className="h-2 w-5/6 rounded bg-[#1E3A5F]/10" />
                  </div>
                  <div className="h-5 w-full rounded-xs bg-[#1E3A5F]" />
                </div>
              </div>
            </div>
          )}

          {project.mockupVariant === "transport" && (
            <div className="flex h-full flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between border-b border-[#ECEAE4] pb-2">
                <span className="text-[10px] font-semibold tracking-wide text-[#141518]">
                  COOTRANSMOSQUERA
                </span>
                <span className="font-mono-tech rounded bg-[#E7F0EC] px-1.5 py-0.5 text-[9px] text-[#244A3D]">
                  DESDE 1994
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { mode: "Chanas", route: "Novaterra – Villamaría" },
                  { mode: "Microbuses", route: "7 Trojes – Porvenir" },
                  { mode: "Taxis App", route: "Servicio Urbano 24/7" },
                ].map((item) => (
                  <div key={item.mode} className="rounded border border-[#E2EAE5] bg-[#F7FAF8] p-2">
                    <div className="font-mono-tech text-[9px] font-semibold text-[#244A3D]">
                      {item.mode}
                    </div>
                    <div className="mt-1 text-[9px] leading-snug text-[#4A4D55]">{item.route}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded border border-[#ECEAE4] bg-[#FAF9F7] px-2.5 py-1.5 text-[9px] text-[#4A4D55]">
                <span>Mosquera · Cundinamarca</span>
                <span className="font-mono-tech font-semibold text-[#244A3D]">RUTAS &amp; APP ↗</span>
              </div>
            </div>
          )}

          {project.mockupVariant === "finance" && (
            <div className="grid h-full grid-cols-12 gap-3">
              <div className="col-span-5 flex flex-col justify-between rounded border border-[#DCE4ED] bg-[#F4F7FA] p-2.5">
                <div>
                  <div className="text-[10px] font-semibold tracking-wide text-[#1D4468]">FONTAL</div>
                  <div className="mt-0.5 text-[9px] text-[#5C6B7A]">Fondo de Empleados</div>
                </div>
                <div className="space-y-1.5">
                  <div className="rounded-xs bg-[#1D4468] px-2 py-1 text-center text-[9px] font-medium text-white">
                    Portal del Asociado
                  </div>
                  <div className="font-mono-tech text-center text-[8px] text-[#767A83]">
                    BOGOTÁ D.C.
                  </div>
                </div>
              </div>
              <div className="col-span-7 flex flex-col justify-between space-y-2">
                <div className="text-[10px] font-semibold text-[#141518]">
                  Soluciones para Asociados
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {["Ahorro Programado", "Líneas de Crédito", "Auxilios", "Convenios"].map((srv) => (
                    <div
                      key={srv}
                      className="rounded border border-[#ECEAE4] bg-[#FAF9F7] px-2 py-1.5 text-[9px] font-medium text-[#4A4D55]"
                    >
                      {srv}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {project.mockupVariant === "travel" && (
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between border-b border-[#ECEAE4] pb-2">
                <span className="font-serif-editorial text-sm italic text-[#141518]">
                  Guía Viajero
                </span>
                <span className="font-mono-tech text-[9px] text-[#6B4E35]">EJE CAFETERO</span>
              </div>
              <div className="grid grid-cols-12 gap-3 pt-2">
                <div className="col-span-5 flex flex-col justify-between rounded-xs bg-[#6B4E35] p-2.5 text-white">
                  <span className="font-mono-tech text-[8px] tracking-widest opacity-80">
                    DESTINOS
                  </span>
                  <span className="font-serif-editorial text-sm leading-tight">
                    Armenia · Filandia · Salento
                  </span>
                </div>
                <div className="col-span-7 space-y-1.5">
                  {[
                    { tag: "NATURALEZA", title: "Rutas de montaña y paisaje" },
                    { tag: "CAFÉ", title: "Fincas y gastronomía local" },
                    { tag: "CULTURA", title: "Pueblos patrimonio sin afán" },
                  ].map((item) => (
                    <div
                      key={item.tag}
                      className="flex items-center justify-between border-b border-[#F0EFE9] pb-1 text-[9px]"
                    >
                      <span className="font-medium text-[#141518]">{item.title}</span>
                      <span className="font-mono-tech text-[#6B4E35]">{item.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {project.mockupVariant === "science" && (
            <div className="flex h-full flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between border-b border-[#ECEAE4] pb-2">
                <span className="text-[10px] font-semibold text-[#141518]">
                  DR. NELSON ARENAS SUÁREZ
                </span>
                <span className="font-mono-tech text-[9px] text-[#1F4E5F]">ONE HEALTH</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["Microbiología", "Bioinformática", "Biodiversidad"].map((area, idx) => (
                  <div key={area} className="rounded border border-[#E3ECEF] bg-[#F6FAFB] p-2">
                    <div className="font-mono-tech text-[9px] text-[#5B7782]">0{idx + 1}</div>
                    <div className="mt-1 text-[10px] font-semibold text-[#141518]">{area}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded border border-[#ECEAE4] px-2.5 py-1.5 text-[9px] text-[#4A4D55]">
                <span>Investigación, Tuberculosis &amp; Divulgación Científica</span>
                <span className="font-mono-tech font-medium text-[#1F4E5F]">ARTÍCULOS ↗</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
