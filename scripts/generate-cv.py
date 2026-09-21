#!/usr/bin/env python3
"""
Builds the downloadable resumes in public/pdfs:

    public/pdfs/cvenglish.pdf   English
    public/pdfs/cv.pdf          Spanish

Both come from the single CONTENT block below, so the two never drift apart.
Edit the data, then run:

    pip install reportlab      # once
    python3 scripts/generate-cv.py

Layout is deliberately plain for applicant tracking systems: one column, real
text, standard fonts, no tables, no headers or footers, no graphics.
"""
from pathlib import Path

from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "pdfs"

NAME = "Sergio David Maioli"
EMAIL = "sergiodmfullstack@gmail.com"
PHONE = "+54 387 518-5752"
LINKEDIN = "linkedin.com/in/sergio-david-full-stack"
GITHUB = "github.com/sergiodm92"
SITE = "sergiodmfullstack.vercel.app"

# ---------------------------------------------------------------------------
# Content. Keys are section ids; every string exists in both languages.
# ---------------------------------------------------------------------------
CONTENT = {
    "en": {
        "file": "cvenglish.pdf",
        "title": "Full-Stack Software Engineer",
        "location": "Salta, Argentina",
        "remote": "Open to remote",
        "headings": {
            "summary": "PROFESSIONAL SUMMARY",
            "skills": "TECHNICAL SKILLS",
            "experience": "PROFESSIONAL EXPERIENCE",
            "projects": "SELECTED PROJECTS",
            "education": "EDUCATION",
            "languages": "LANGUAGES",
        },
        "summary": (
            "Full-Stack Software Engineer with 4+ years of experience designing, building "
            "and shipping production web systems for clients across Latin America and the "
            "United States. Backend focus in Java (Spring Boot), Node.js (NestJS) and "
            "TypeScript over PostgreSQL, with frontend delivery in React and Next.js. "
            "Experience spans multi-tenant SaaS, fintech and crypto/DeFi platforms, and "
            "internal management systems. Designed and executed a full backend migration of "
            "a 32,000+ line Spring Boot API to NestJS with zero API contract breakage. "
            "20+ projects delivered for 15+ companies and clients."
        ),
        "skills": [
            ("Languages", "TypeScript, JavaScript (ES6+), Java, Python, SQL, HTML5, CSS3"),
            ("Backend", "Node.js, NestJS, Express, Spring Boot, FastAPI, REST APIs, GraphQL, JWT Authentication, WebSockets (STOMP, Socket.io), Microservices, Multi-Tenant Architecture"),
            ("Frontend", "React, Next.js, Redux, Zustand, React Query, React Native, Expo, Tailwind CSS, Material-UI, Bootstrap, i18next"),
            ("Databases", "PostgreSQL, MongoDB, Redis, Firebase, DynamoDB, TypeORM, JPA/Hibernate"),
            ("Cloud & DevOps", "Docker, Docker Compose, AWS (S3, DynamoDB), Vercel, Coolify, CI/CD, Git, GitFlow, GitHub"),
            ("Testing & Quality", "Jest, Supertest, JUnit, Unit Testing, End-to-End Testing, ESLint, Prettier, Code Review"),
            ("Integrations", "Stripe, MercadoPago, Sentry, Swagger/OpenAPI, Nodemailer, Web3 Wallets"),
            ("Practices", "Clean Architecture, SOLID, Design Patterns, Database Design, Database Migrations, Performance Optimization, Application Security, Agile, Scrum, Kanban, Jira"),
        ],
        "experience": [
            {
                "role": "React Developer",
                "company": "Involve, LLC",
                "dates": "08/2025 - Present",
                "meta": "Full-time, Remote",
                "bullets": [
                    "Build scalable web interfaces in React, TypeScript and React Hooks as part of a distributed international engineering team.",
                    "Develop reusable component libraries that cut duplicated UI code and shorten delivery time on new features.",
                    "Integrate RESTful APIs and align frontend contracts with backend teams across time zones.",
                    "Delivered a bilingual (English/Spanish) corporate platform with Next.js, Tailwind CSS and i18next for a software company with offices in Puerto Rico, Miami and Argentina.",
                    "Work in Agile ceremonies using Scrum and Kanban, including code review and iterative delivery.",
                ],
            },
            {
                "role": "Full-Stack Developer",
                "company": "Business Shop",
                "dates": "06/2023 - 07/2025",
                "meta": "Remote",
                "bullets": [
                    "Built backend services and frontend applications across a crypto-asset payment ecosystem operating its own blockchain; led frontend development for the core product.",
                    "Developed a private administration platform with Next.js, TypeScript, NestJS and MongoDB, covering the full management surface of the product ecosystem.",
                    "Delivered customer-facing platforms for digital asset trading, including a brokerage interface covering crypto, forex, indices, commodities and futures.",
                    "Implemented a DeFi dashboard with Web3 wallet authentication, investment plan selection and real-time return tracking.",
                    "Shipped multilingual marketing and product sites with React, Next.js, Redux and React Query for clients in Argentina and Mexico.",
                ],
            },
            {
                "role": "React Native Developer",
                "company": "Prinder",
                "dates": "07/2024 - 11/2024",
                "meta": "Remote",
                "bullets": [
                    "Resolved defects and refactored a production React Native mobile application.",
                    "Shipped new features and integrated backend services and APIs in coordination with the backend team.",
                ],
            },
            {
                "role": "Full-Stack Developer",
                "company": "GlobalLogic",
                "dates": "06/2022 - 12/2022",
                "meta": "Remote",
                "bullets": [
                    "Built frontend solutions with React, Redux and Next.js and backend services with Node.js and FastAPI over MongoDB for enterprise clients.",
                    "Worked under Scrum with Jira and GitFlow, resolving backend and frontend defects across multiple client codebases.",
                ],
            },
        ],
        "projects": [
            {
                "name": "OrderNow - Multi-Tenant Restaurant Management Platform",
                "meta": "Founder / Lead Engineer, 12/2024 - Present",
                "line": "End-to-end SaaS platform for restaurants: QR digital menus, kitchen and bar station panels, table and floor management, delivery tracking, stock control and a real-time sales dashboard. Architected and built both backend and frontend.",
                "stack": "Java, Spring Boot 3, NestJS 11, TypeScript, PostgreSQL, TypeORM, Redis, Docker, Next.js, Stripe, MercadoPago, AWS S3",
                "bullets": [
                    "Designed and executed a strangler-fig migration of a 32,000+ line Spring Boot backend to NestJS, preserving full wire compatibility (JWT claims, response envelope, error contract) so both backends could serve live traffic during cutover.",
                    "Built an automated schema drift harness that provisions a disposable PostgreSQL instance, runs all migrations and diffs the resulting schema against production, blocking releases on any mismatch.",
                    "Implemented multi-tenant isolation centrally using AOP aspects with explicit execution ordering, replacing per-endpoint access checks.",
                    "Handled monetary values with BigDecimal end to end and applied optimistic locking to concurrent checkout operations to prevent race conditions.",
                    "Developed a custom application performance monitoring module providing request tracing, JVM metrics collection, cache hit/miss counters and SQL query inspection.",
                    "Built a real-time kitchen and checkout channel over STOMP/SockJS and integrated Stripe and MercadoPago for subscription billing.",
                ],
            },
            {
                "name": "Instituto del Norte - Funeral Services Management System",
                "meta": "Freelance, Backend Developer, 04/2022 - 06/2023",
                "line": "Management system covering product procurement, per-service claim creation with verification workflows before cemetery delivery, and real-time multi-branch stock visibility. Implemented the full backend and contributed microservices.",
                "stack": "Python, FastAPI, NestJS, Spring Boot, TypeScript, Next.js, Redux, Firebase, REST APIs",
                "bullets": [],
            },
            {
                "name": "Don Alberto Gestion - Livestock and Meat Trading Platform",
                "meta": "Freelance, Full-Stack Developer, 02/2022 - 05/2022",
                "line": "Operations platform managing cattle and swine purchasing, slaughter processing and meat sales, with seller/customer records, outstanding balance tracking, live stock levels and monthly profit reporting.",
                "stack": "React, Redux, Node.js, Express, Firebase, REST APIs",
                "bullets": [],
            },
            {
                "name": "Crypto Risk - DeFi Investment Platform",
                "meta": "",
                "line": "DeFi platform where users authenticate with a Web3 wallet, subscribe to investment plans and track returns, supported by a dedicated administration panel.",
                "stack": "React, Next.js, TypeScript, NestJS, MongoDB, Redux, React Query, i18next",
                "bullets": [],
            },
        ],
        "education": [
            "Civil Engineering",
            "Full Stack Web Developer Bootcamp - JavaScript, React, Node.js, SQL, NoSQL and Agile methodologies",
        ],
        "languages": [
            "Spanish: Native",
            "English: B2 - Upper Intermediate (professional working proficiency)",
        ],
    },
    "es": {
        "file": "cv.pdf",
        "title": "Ingeniero de Software Full-Stack",
        "location": "Salta, Argentina",
        "remote": "Disponible para trabajo remoto",
        "headings": {
            "summary": "RESUMEN PROFESIONAL",
            "skills": "HABILIDADES TÉCNICAS",
            "experience": "EXPERIENCIA PROFESIONAL",
            "projects": "PROYECTOS DESTACADOS",
            "education": "EDUCACIÓN",
            "languages": "IDIOMAS",
        },
        "summary": (
            "Ingeniero de Software Full-Stack con más de 4 años de experiencia diseñando, "
            "construyendo y poniendo en producción sistemas web para clientes de "
            "Latinoamérica y Estados Unidos. Enfoque en backend con Java (Spring Boot), "
            "Node.js (NestJS) y TypeScript sobre PostgreSQL, y desarrollo frontend con React "
            "y Next.js. Experiencia en SaaS multi-tenant, plataformas fintech y cripto/DeFi, "
            "y sistemas de gestión internos. Diseñé y ejecuté la migración completa de un "
            "backend Spring Boot de más de 32.000 líneas a NestJS sin romper el contrato de "
            "la API. Más de 20 proyectos entregados para más de 15 empresas y clientes."
        ),
        "skills": [
            ("Lenguajes", "TypeScript, JavaScript (ES6+), Java, Python, SQL, HTML5, CSS3"),
            ("Backend", "Node.js, NestJS, Express, Spring Boot, FastAPI, APIs REST, GraphQL, Autenticación JWT, WebSockets (STOMP, Socket.io), Microservicios, Arquitectura Multi-Tenant"),
            ("Frontend", "React, Next.js, Redux, Zustand, React Query, React Native, Expo, Tailwind CSS, Material-UI, Bootstrap, i18next"),
            ("Bases de datos", "PostgreSQL, MongoDB, Redis, Firebase, DynamoDB, TypeORM, JPA/Hibernate"),
            ("Cloud y DevOps", "Docker, Docker Compose, AWS (S3, DynamoDB), Vercel, Coolify, CI/CD, Git, GitFlow, GitHub"),
            ("Testing y calidad", "Jest, Supertest, JUnit, Tests unitarios, Tests end-to-end, ESLint, Prettier, Code Review"),
            ("Integraciones", "Stripe, MercadoPago, Sentry, Swagger/OpenAPI, Nodemailer, Wallets Web3"),
            ("Prácticas", "Clean Architecture, SOLID, Patrones de diseño, Diseño de bases de datos, Migraciones, Optimización de rendimiento, Seguridad de aplicaciones, Agile, Scrum, Kanban, Jira"),
        ],
        "experience": [
            {
                "role": "React Developer",
                "company": "Involve, LLC",
                "dates": "08/2025 - Actualidad",
                "meta": "Tiempo completo, Remoto",
                "bullets": [
                    "Desarrollo de interfaces web escalables en React, TypeScript y React Hooks como parte de un equipo de ingeniería internacional distribuido.",
                    "Creación de librerías de componentes reutilizables que reducen código de UI duplicado y acortan el tiempo de entrega de nuevas funcionalidades.",
                    "Integración de APIs REST y alineación de contratos de frontend con equipos de backend en distintas zonas horarias.",
                    "Entrega de una plataforma corporativa bilingüe (inglés/español) con Next.js, Tailwind CSS e i18next para una empresa de software con oficinas en Puerto Rico, Miami y Argentina.",
                    "Trabajo bajo metodologías ágiles (Scrum y Kanban), con code review y entregas iterativas.",
                ],
            },
            {
                "role": "Desarrollador Full-Stack",
                "company": "Business Shop",
                "dates": "06/2023 - 07/2025",
                "meta": "Remoto",
                "bullets": [
                    "Desarrollo de servicios backend y aplicaciones frontend para un ecosistema de pagos con criptoactivos con blockchain propia; liderazgo del desarrollo frontend del producto principal.",
                    "Construcción de una plataforma privada de administración con Next.js, TypeScript, NestJS y MongoDB, cubriendo toda la gestión del ecosistema de productos.",
                    "Entrega de plataformas para el trading de activos digitales, incluyendo un broker con cripto, forex, índices, commodities y futuros.",
                    "Implementación de un dashboard DeFi con autenticación por wallet Web3, selección de planes de inversión y seguimiento de retornos en tiempo real.",
                    "Publicación de sitios multilingües de marketing y producto con React, Next.js, Redux y React Query para clientes de Argentina y México.",
                ],
            },
            {
                "role": "Desarrollador React Native",
                "company": "Prinder",
                "dates": "07/2024 - 11/2024",
                "meta": "Remoto",
                "bullets": [
                    "Resolución de incidencias y refactorización de una aplicación móvil en producción con React Native.",
                    "Desarrollo de nuevas funcionalidades e integración de servicios y APIs en coordinación con el equipo de backend.",
                ],
            },
            {
                "role": "Desarrollador Full-Stack",
                "company": "GlobalLogic",
                "dates": "06/2022 - 12/2022",
                "meta": "Remoto",
                "bullets": [
                    "Desarrollo frontend con React, Redux y Next.js, y servicios backend con Node.js y FastAPI sobre MongoDB para clientes corporativos.",
                    "Trabajo bajo Scrum con Jira y GitFlow, resolviendo incidencias de backend y frontend en múltiples bases de código.",
                ],
            },
        ],
        "projects": [
            {
                "name": "OrderNow - Plataforma multi-tenant de gestión para restaurantes",
                "meta": "Fundador / Ingeniero principal, 12/2024 - Actualidad",
                "line": "Plataforma SaaS integral para restaurantes: carta digital con QR, paneles para cocina y barra, gestión de mesas y salón, seguimiento de delivery, control de stock y dashboard de ventas en tiempo real. Diseñé y construí backend y frontend.",
                "stack": "Java, Spring Boot 3, NestJS 11, TypeScript, PostgreSQL, TypeORM, Redis, Docker, Next.js, Stripe, MercadoPago, AWS S3",
                "bullets": [
                    "Diseño y ejecución de una migración strangler-fig de un backend Spring Boot de más de 32.000 líneas a NestJS, preservando compatibilidad total (claims JWT, envelope de respuesta, contrato de errores) para que ambos backends sirvieran tráfico real durante el cutover.",
                    "Construcción de un harness automatizado de drift de esquema: levanta un PostgreSQL descartable, corre todas las migraciones y compara el esquema resultante con producción, bloqueando el release ante cualquier diferencia.",
                    "Aislamiento multi-tenant centralizado con aspects de AOP y orden de ejecución explícito, reemplazando controles de acceso por endpoint.",
                    "Manejo de montos con BigDecimal de punta a punta y bloqueo optimista en operaciones concurrentes de checkout para evitar condiciones de carrera.",
                    "Desarrollo de un módulo propio de monitoreo de rendimiento: trazado de requests, métricas de JVM, contadores de cache hit/miss e inspección de consultas SQL.",
                    "Canal en tiempo real para cocina y caja sobre STOMP/SockJS, e integración de Stripe y MercadoPago para la facturación de suscripciones.",
                ],
            },
            {
                "name": "Instituto del Norte - Sistema de gestión de servicios funerarios",
                "meta": "Freelance, Desarrollador Backend, 04/2022 - 06/2023",
                "line": "Sistema de gestión que cubre compra de productos, creación de reclamos por servicio con flujo de verificación previo a la entrega en cementerio, y visibilidad de stock en tiempo real por sucursal. Implementé el backend completo y colaboré en microservicios.",
                "stack": "Python, FastAPI, NestJS, Spring Boot, TypeScript, Next.js, Redux, Firebase, APIs REST",
                "bullets": [],
            },
            {
                "name": "Don Alberto Gestión - Plataforma de compra de hacienda y venta de carne",
                "meta": "Freelance, Desarrollador Full-Stack, 02/2022 - 05/2022",
                "line": "Plataforma operativa para la compra de vacunos y porcinos, faena y venta de carne, con registro de vendedores y clientes, saldos pendientes, stock disponible y balance mensual de ganancias.",
                "stack": "React, Redux, Node.js, Express, Firebase, APIs REST",
                "bullets": [],
            },
            {
                "name": "Crypto Risk - Plataforma de inversión DeFi",
                "meta": "",
                "line": "Plataforma DeFi donde los usuarios se autentican con wallet Web3, se suscriben a planes de inversión y siguen sus retornos, con un panel de administración dedicado.",
                "stack": "React, Next.js, TypeScript, NestJS, MongoDB, Redux, React Query, i18next",
                "bullets": [],
            },
        ],
        "education": [
            "Ingeniería Civil",
            "Bootcamp Full Stack Web Developer - JavaScript, React, Node.js, SQL, NoSQL y metodologías ágiles",
        ],
        "languages": [
            "Español: Nativo",
            "Inglés: B2 - Intermedio alto (nivel profesional)",
        ],
    },
}


# ---------------------------------------------------------------------------
# Layout
# ---------------------------------------------------------------------------
def build_styles():
    base = getSampleStyleSheet()
    body = ParagraphStyle(
        "body", parent=base["Normal"], fontName="Helvetica", fontSize=9.5,
        leading=12.2, spaceAfter=1.5,
    )
    return {
        "name": ParagraphStyle(
            "name", parent=body, fontName="Helvetica-Bold", fontSize=19,
            leading=23, alignment=TA_CENTER, spaceAfter=1,
        ),
        "title": ParagraphStyle(
            "title", parent=body, fontSize=11.5, leading=14,
            alignment=TA_CENTER, spaceAfter=1,
        ),
        "contact": ParagraphStyle(
            "contact", parent=body, fontSize=9.5, leading=12,
            alignment=TA_CENTER, spaceAfter=0,
        ),
        "h": ParagraphStyle(
            "h", parent=body, fontName="Helvetica-Bold", fontSize=11,
            leading=14, spaceBefore=8, spaceAfter=2,
            borderPadding=(0, 0, 2, 0), keepWithNext=1,
        ),
        "body": body,
        "job": ParagraphStyle(
            "job", parent=body, fontName="Helvetica-Bold", spaceBefore=6, spaceAfter=0,
            keepWithNext=1,
        ),
        "meta": ParagraphStyle(
            "meta", parent=body, fontName="Helvetica-Oblique", fontSize=9.5,
            spaceAfter=2, keepWithNext=1,
        ),
        "bullet": ParagraphStyle("bullet", parent=body, spaceAfter=1),
    }


def rule():
    # A thin paragraph border reads as a section rule without using a table.
    return Paragraph(
        "",
        ParagraphStyle(
            "rule", fontSize=1, leading=1, spaceAfter=3,
            borderWidth=0.6, borderColor="#000000", borderPadding=0,
        ),
    )


def bullets(items, st):
    return ListFlowable(
        [ListItem(Paragraph(text, st["bullet"]), leftIndent=12) for text in items],
        bulletType="bullet",
        start="\u2022",
        bulletFontName="Helvetica",
        bulletFontSize=9,
        leftIndent=12,
        bulletOffsetY=-1,
        spaceAfter=2,
    )


def section(title, st):
    return [Paragraph(title, st["h"]), rule()]


def build(lang):
    c = CONTENT[lang]
    st = build_styles()
    h = c["headings"]
    out = OUT / c["file"]

    doc = SimpleDocTemplate(
        str(out),
        pagesize=letter,
        leftMargin=0.6 * inch,
        rightMargin=0.6 * inch,
        topMargin=0.5 * inch,
        bottomMargin=0.5 * inch,
        title=f"{NAME} - {c['title']}",
        author=NAME,
        subject=c["title"],
    )

    story = [
        Paragraph(NAME, st["name"]),
        Paragraph(c["title"], st["title"]),
        Paragraph(f"{EMAIL} | {PHONE} | {c['location']} | {c['remote']}", st["contact"]),
        Paragraph(f"{LINKEDIN} | {GITHUB} | {SITE}", st["contact"]),
        Spacer(1, 4),
    ]

    story += section(h["summary"], st)
    story.append(Paragraph(c["summary"], st["body"]))

    story += section(h["skills"], st)
    for label, value in c["skills"]:
        story.append(Paragraph(f"<b>{label}:</b> {value}", st["body"]))

    story += section(h["experience"], st)
    for job in c["experience"]:
        story.append(Paragraph(f"{job['role']}, {job['company']}", st["job"]))
        story.append(Paragraph(f"{job['dates']} | {job['meta']}", st["meta"]))
        story.append(bullets(job["bullets"], st))

    story += section(h["projects"], st)
    for p in c["projects"]:
        story.append(Paragraph(p["name"], st["job"]))
        if p["meta"]:
            story.append(Paragraph(p["meta"], st["meta"]))
        story.append(Paragraph(p["line"], st["body"]))
        story.append(Paragraph(f"<b>Stack:</b> {p['stack']}", st["body"]))
        if p["bullets"]:
            story.append(bullets(p["bullets"], st))

    story += section(h["education"], st)
    story.append(bullets(c["education"], st))

    story += section(h["languages"], st)
    story.append(bullets(c["languages"], st))

    doc.build(story)
    return out


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for lang in ("en", "es"):
        path = build(lang)
        print(f"{lang}: {path.relative_to(ROOT)} ({path.stat().st_size:,} bytes)")
