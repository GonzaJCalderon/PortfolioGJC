'use client';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProjectFeature {
  title: string;
  detail: string;
}

interface ProjectStack {
  category: string;
  items: string[];
}

interface Project {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  role: string;
  roleDetail?: string;
  desc: string;
  image: string;
  href: string;
  repoHref?: string;
  isExternal: boolean;
  tags?: string[];
  features?: ProjectFeature[];
  stack?: ProjectStack[];
}

const projects: Project[] = [
  {
    id: 'case-1',
    index: '01',
    title: 'AlentAR',
    subtitle:
      'Plataforma full-stack de fotografía deportiva con reconocimiento facial con IA, compra instantánea con Mercado Pago y entrega automática en alta definición.',
    role: 'Desarrollo Full-Stack End-to-End',
    roleDetail: 'Frontend, Backend, Arquitectura Cloud/Zero-RAM, IA en navegador, Pagos y Deploy',
    desc: 'Plataforma web para fotógrafos y eventos deportivos (fútbol y básquet) donde los hinchas se buscan por selfie con Inteligencia Artificial en segundos, arman combos de fotos, pagan con Mercado Pago y descargan sus archivos originales en Alta Definición sin marca de agua.',
    image: '/img/alentar.jpg',
    href: 'https://alentar.com.ar',
    repoHref: 'https://github.com/GonzaJCalderon/alentar-web',
    isExternal: true,
    tags: ['Next.js 14', 'NestJS', 'Face-API IA', 'Cloudflare R2', 'Mercado Pago', 'Docker'],
    features: [
      {
        title: 'Búsqueda facial con IA (@vladmandic/face-api)',
        detail:
          'Indexación de descriptores faciales en el navegador del fotógrafo y búsqueda por selfie (por partido o global en los últimos eventos activos), con carga diferida de modelos para optimizar el rendimiento móvil.',
      },
      {
        title: 'Arquitectura "Zero-RAM" optimizada para VPS de 1 GB',
        detail:
          'El procesamiento de imágenes (miniaturas WebP con marca de agua, extracción de vectores faciales y control anti-duplicados por hash SHA-256) corre en el navegador del cliente y sube directo a Cloudflare R2 mediante URLs prefirmadas S3.',
      },
      {
        title: 'E-commerce y pagos reales con Mercado Pago',
        detail:
          'Carrito persistente en localStorage, motor de precios compartido (frontend + backend) con packs promocionales y descuentos por volumen configurables por evento, webhook/validación de pagos y descarga segura (individual JPG o múltiple en ZIP por streaming).',
      },
      {
        title: 'Panel de Administración (/admin)',
        detail:
          'Gestión de eventos multi-deporte (escudos duales y portadas configurables), subida masiva concurrente a R2, edición en lote de categorías, auditoría de ventas, tracking de descargas y reenvío por WhatsApp en un toque.',
      },
    ],
    stack: [
      {
        category: 'Frontend',
        items: ['Next.js 14 (App Router)', 'React 18', 'TypeScript', 'Tailwind CSS', '@vladmandic/face-api'],
      },
      {
        category: 'Backend',
        items: ['NestJS 10', 'TypeScript', 'SQLite (sql.js)', 'sharp', 'compression'],
      },
      {
        category: 'Infraestructura y Servicios',
        items: [
          'Cloudflare R2 (@aws-sdk/client-s3, presigner)',
          'Mercado Pago SDK',
          'Docker / Docker Compose',
          'Deploy continuo en VPS con Coolify',
        ],
      },
    ],
  },
  {
    id: 'case-2',
    index: '02',
    title: 'Casa de los Títeres',
    role: 'Diseño UX/UI, Desarrollo',
    desc: 'Sistema Integral de Gestión (ERP) para una asociación cultural de artistas. Múltiples roles, gestión de eventos, miembros y finanzas.',
    image: '/img/casa_titeres.png',
    href: 'https://www.casatiteres.com.ar/',
    isExternal: true,
  },
  {
    id: 'case-3',
    index: '03',
    title: 'Eat & Run',
    role: 'Desarrollo Full Stack',
    desc: 'Aplicación web Full-Stack completa para el rubro gastronómico. Pedidos online, panel de cocina en tiempo real y gestión de menús.',
    image: '/img/eat_and_run.png',
    href: 'https://www.eatandrun.com.ar/',
    isExternal: true,
  },
  {
    id: 'case-4',
    index: '04',
    title: 'SinCelu',
    role: 'Diseño UX/UI, Desarrollo',
    desc: 'Plataforma para gestión de experiencia cultural de la Municipalidad de Godoy Cruz. Sistema con múltiples paneles, QR, email y métricas en tiempo real.',
    image: '/img/sincelu.png',
    href: 'https://sincelu-godoycruz.netlify.app/',
    isExternal: true,
  },
];

interface OtherProject {
  id: string;
  title: string;
  category: string;
  status: string;
  desc: string;
  href?: string;
}

const otherProjects: OtherProject[] = [
  {
    id: 'other-1',
    title: 'Asistencia a las Víctimas',
    category: 'Sector Público · Plataforma',
    status: 'Red de Gobierno',
    desc: 'Plataforma gubernamental para el registro, seguimiento de casos y coordinación de la asistencia integral a víctimas del delito.',
  },
  {
    id: 'other-2',
    title: 'Entre Lazos',
    category: 'Residencia · Web Institucional',
    status: 'En producción',
    desc: 'Sitio web institucional para una residencia de adultos mayores, enfocado en cercanía, información clara para familias y contacto directo.',
    href: 'https://entre-lazos.netlify.app/',
  },
  {
    id: 'other-3',
    title: 'BM Odontología',
    category: 'Salud · Clínica Odontológica',
    status: 'En producción',
    desc: 'Sitio web para consultorio odontológico en Mendoza con presentación de especialidades, tratamientos y canales directos para agendar turnos.',
    href: 'https://bm-odontologia-mza.netlify.app/',
  },
  {
    id: 'other-4',
    title: 'Relampapp',
    category: 'Deportes · Turnero Online',
    status: 'Concepto / Demo',
    desc: 'Propuesta de aplicación web para alquiler de canchas de pádel y fútbol con sistema de reservas y turnero online.',
    href: 'https://relampapp.netlify.app/',
  },
  {
    id: 'other-5',
    title: 'Westminster',
    category: 'Internacional · Servicios',
    status: 'Concepto / Demo',
    desc: 'Propuesta de sitio web internacional de servicios diseñada con estética corporativa para clientes del exterior.',
    href: 'https://westmintster.netlify.app/',
  },
  {
    id: 'other-6',
    title: 'Mevep Veterinaria',
    category: 'Salud Animal · Web',
    status: 'Concepto / Demo',
    desc: 'Propuesta de sitio web para clínica veterinaria orientado a presentar servicios, especialidades y canales de atención.',
    href: 'https://mevep-veterinaria.netlify.app/',
  },
];

export default function SelectedCases() {
  const secRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.id === open) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Título agrupado
      const titleGroup = secRef.current?.querySelector('.title-group');
      if (titleGroup) {
        gsap.fromTo(titleGroup.querySelectorAll('.rv'), 
          { y: '105%' }, 
          {
            y: '0%', duration: 1.1, ease: 'power4.out', stagger: 0.12,
            scrollTrigger: { trigger: titleGroup, start: 'top 82%' },
          }
        );
      }

      // Tarjetas de proyecto
      secRef.current?.querySelectorAll('.project-row').forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 60 }, {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: i * 0.12,
          scrollTrigger: { trigger: el, start: 'top 82%' },
        });
      });

      // Tarjetas de otros trabajos
      secRef.current?.querySelectorAll('.other-project-card').forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 36 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: (i % 3) * 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
    }, secRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="cases" ref={secRef} className="w-full bg-bgLight pt-16 pb-32 md:py-32 px-8 md:px-14">
      <div className="max-w-7xl mx-auto">

        <div className="title-group">
          {/* Encabezado */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-8 rounded-full border border-brand/30 flex items-center justify-center shrink-0">
              <div className="w-2 h-2 rounded-full bg-brand" />
            </div>
            <div className="rv-wrap overflow-hidden">
              <p className="rv text-[10px] font-black uppercase tracking-[0.4em] text-brand translate-y-full will-change-transform">
                Casos Seleccionados
              </p>
            </div>
          </div>

          <div className="rv-wrap overflow-hidden mb-24">
            <h2 className="rv font-black uppercase tracking-tighter text-5xl md:text-7xl leading-none translate-y-full will-change-transform">
              Mis Proyectos
            </h2>
          </div>
        </div>

        {/* Grid de proyectos — layout alternado fiel al original */}
        <div className="flex flex-col">
          {projects.map((p, idx) => (
            <div
              key={p.id}
              className={`project-row opacity-0 will-change-opacity grid grid-cols-12 gap-x-6 gap-y-12 items-center mb-[15vh] md:mb-[30vh] last:mb-0`}
            >
              {/* Texto — alterna lado */}
              <div className={`col-span-12 md:col-span-4 flex flex-col gap-4 ${idx % 2 !== 0 ? 'md:col-start-9 md:order-last' : ''}`}>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand/60">{p.index}</span>
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none">{p.title}</h3>
                <div className="w-6 h-0.5 bg-brand" />
                <p className="text-[10px] font-black uppercase tracking-widest text-brand">{p.role}</p>
                <p className="text-xs font-medium uppercase leading-relaxed text-textMuted">{p.desc}</p>
                {p.tags && p.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-bold uppercase tracking-widest text-textMuted/90 border border-white/15 px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-2">
                  <a
                    href={p.href}
                    target={p.isExternal ? '_blank' : '_self'}
                    rel={p.isExternal ? 'noopener noreferrer' : undefined}
                    className="group inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-widest hover:text-brand transition-colors"
                  >
                    <span>Ver proyecto</span>
                    <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="currentColor" viewBox="0 0 17 17">
                      <path d="M14.875 13.357V3.643L1.518 17 0 15.482 13.357 2.125H3.643V0H17v13.357z" fillRule="nonzero" />
                    </svg>
                  </a>
                  {p.repoHref && (
                    <a
                      href={p.repoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-textMuted hover:text-brand transition-colors"
                    >
                      <span>GitHub</span>
                      <svg className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="currentColor" viewBox="0 0 17 17">
                        <path d="M14.875 13.357V3.643L1.518 17 0 15.482 13.357 2.125H3.643V0H17v13.357z" fillRule="nonzero" />
                      </svg>
                    </a>
                  )}
                  {p.features && p.features.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setOpen(p.id)}
                      className="text-[11px] font-black uppercase tracking-widest text-brand/80 hover:text-brand transition-colors underline underline-offset-4 decoration-brand/40"
                    >
                      Ver ficha técnica
                    </button>
                  )}
                </div>
              </div>

              {/* Imagen con hover overlay */}
              <div
                className={`col-span-12 md:col-span-8 group relative aspect-[16/9] overflow-hidden cursor-pointer ${idx % 2 !== 0 ? 'md:col-start-1' : 'md:col-start-5'}`}
                onClick={() => setOpen(open === p.id ? null : p.id)}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width:768px)100vw,66vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                {/* Overlay de hover */}
                <div className="absolute inset-0 bg-bgDark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end justify-start p-6">
                  {p.features && (
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-textMain border border-white/25 bg-bgDark/70 backdrop-blur-sm px-4 py-2">
                      Ver detalles técnicos
                    </span>
                  )}
                </div>
                {/* Número grande decorativo */}
                <div className="absolute top-2 right-4 text-[120px] md:text-[180px] font-black text-white/4 leading-none select-none pointer-events-none">
                  {p.index}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Otros Trabajos & Conceptos */}
        <div id="otros-trabajos" className="mt-24 md:mt-36 pt-16 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand mb-3">
                Archivo &amp; Exploraciones
              </p>
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                Otros Trabajos
              </h3>
            </div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-textMuted max-w-md md:text-right">
              Plataformas internas, sitios institucionales y conceptos funcionales en distintos rubros.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((item) => (
              <div
                key={item.id}
                className="other-project-card opacity-0 will-change-opacity group border border-white/10 bg-bgDark/40 p-7 flex flex-col justify-between gap-6 hover:border-brand/60 transition-colors duration-300"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[9px] font-black uppercase tracking-[0.25em] text-brand">
                      {item.category}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-textMuted/80 border border-white/10 px-2 py-0.5 shrink-0">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="text-xl font-black uppercase tracking-tight text-textMain group-hover:text-brand transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-textMuted">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.25em] text-textMain hover:text-brand transition-colors"
                    >
                      <span>Visitar sitio</span>
                      <svg className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="currentColor" viewBox="0 0 17 17">
                        <path d="M14.875 13.357V3.643L1.518 17 0 15.482 13.357 2.125H3.643V0H17v13.357z" fillRule="nonzero" />
                      </svg>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-textMuted/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand/60" />
                      Acceso interno · Intranet
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA final — "Yes, these are some buttons" */}
        <div className="mt-20 pt-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-textMuted/70">Sí, estos son</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-textMuted/70">algunos botones</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center md:justify-end">
            {/* Botón principal — relleno desde abajo */}
            <a
              href="mailto:gcalderondev@gmail.com"
              role="button"
              className="relative group overflow-hidden border border-white/25 rounded-full px-10 py-5 hover:border-brand transition-colors duration-300"
            >
              <span className="relative z-10 text-[11px] font-black uppercase tracking-[0.25em] group-hover:text-bgDark transition-colors duration-300">
                Contáctame
              </span>
              <div className="absolute inset-0 bg-brand scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-300 rounded-full z-0" />
            </a>
            {/* Botón secundario */}
            <button
              className="relative group overflow-hidden border border-white/10 rounded-full px-10 py-5 hover:border-white/30 transition-colors duration-300"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span className="relative z-10 text-[11px] font-black uppercase tracking-[0.25em] text-textMuted group-hover:text-textMain transition-colors duration-300">
                Volver al inicio
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Ficha Técnica del Proyecto */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[9000] bg-bgDark/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-bgLight border border-white/15 p-6 md:p-12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 pb-8 border-b border-white/10">
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand/70">
                  Caso {activeProject.index}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none"
                >
                  {activeProject.title}
                </h3>
                <p className="text-[11px] font-black uppercase tracking-widest text-brand">
                  {activeProject.role}
                  {activeProject.roleDetail ? ` — ${activeProject.roleDetail}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Cerrar ficha técnica"
                className="shrink-0 w-10 h-10 border border-white/15 hover:border-brand text-textMuted hover:text-brand flex items-center justify-center text-xs font-black uppercase transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Subtítulo y descripción */}
            <div className="py-8 border-b border-white/10 flex flex-col gap-4">
              {activeProject.subtitle && (
                <p className="text-sm md:text-base font-bold text-textMain leading-relaxed">
                  {activeProject.subtitle}
                </p>
              )}
              <p className="text-xs md:text-sm text-textMuted leading-relaxed">
                {activeProject.desc}
              </p>
            </div>

            {/* Funcionalidades principales */}
            {activeProject.features && activeProject.features.length > 0 && (
              <div className="py-8 border-b border-white/10">
                <h4 className="text-[10px] font-black uppercase tracking-[0.35em] text-brand mb-6">
                  Funcionalidades principales
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeProject.features.map((feat) => (
                    <div key={feat.title} className="border border-white/10 bg-bgDark/40 p-5 flex flex-col gap-2">
                      <h5 className="text-xs font-black uppercase tracking-wider text-textMain">
                        {feat.title}
                      </h5>
                      <p className="text-xs text-textMuted leading-relaxed">
                        {feat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stack Tecnológico */}
            {activeProject.stack && activeProject.stack.length > 0 && (
              <div className="py-8 border-b border-white/10">
                <h4 className="text-[10px] font-black uppercase tracking-[0.35em] text-brand mb-6">
                  Stack Tecnológico
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {activeProject.stack.map((group) => (
                    <div key={group.category} className="flex flex-col gap-3">
                      <span className="text-[10px] font-black uppercase tracking-widest text-textMain/80">
                        {group.category}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="text-[10px] font-medium text-textMuted border border-white/10 bg-bgDark/50 px-2.5 py-1"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Acciones */}
            <div className="pt-8 flex flex-wrap items-center gap-4">
              <a
                href={activeProject.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-brand bg-brand text-bgDark px-7 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-transparent hover:text-brand transition-colors"
              >
                <span>Visitar sitio</span>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 17 17">
                  <path d="M14.875 13.357V3.643L1.518 17 0 15.482 13.357 2.125H3.643V0H17v13.357z" fillRule="nonzero" />
                </svg>
              </a>
              {activeProject.repoHref && (
                <a
                  href={activeProject.repoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border border-white/20 px-7 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-textMain hover:border-brand hover:text-brand transition-colors"
                >
                  <span>Ver repositorio</span>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 17 17">
                    <path d="M14.875 13.357V3.643L1.518 17 0 15.482 13.357 2.125H3.643V0H17v13.357z" fillRule="nonzero" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
