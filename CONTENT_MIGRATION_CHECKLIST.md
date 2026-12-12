# Laistung Website Content Migration Checklist

Source Reference: `https://www.laistung.com/` (30 pages crawled & verified on 2026-12-12).
Policy: 100% of existing published content is preserved without omission. Any placeholder or incomplete content on the original site is explicitly flagged below for Laistung team review rather than fabricated.

## 1. Original Pages & Routes Inventory

| # | Original URL | Migrated Route / Handling | Status | Notes |
|---|---|---|---|---|
| 1 | `/` (`home.html`) | `/` (Home) | Migrated | Hero headline + tagline + 4 core pillars, 7 featured industries (+ Metals & Mining linked), Vision & Mission, Our Journey So Far + Father of Laistung, 6 Company Statistics, Why Choose Us (5 principles), Valued Partners (16+ logos), Careers CTA, 5 Recent News articles, Footer. Commented-out "Leading Automation Experts" section also preserved in `src/data/site.ts` & `/about`. |
| 2 | `/about` | `/about` | Migrated | "Creating an Impact" (both paragraphs), "Why Choose Us?" (5 items), "About us" (3 paragraphs: off-the-shelf integration, Siemens/Allen Bradley partnerships, Industry 4.0 SMART Factory sectors), Vision & Mission, Journey Timeline, Father of Laistung, Statistics, Partners. |
| 3 | `/services` | `/services` | Migrated | All 6 service cards and descriptions preserved + enriched service index. |
| 4 | `/design-engineering` | `/services/design-engineering` (+ 308 redirect from `/design-engineering`) | Migrated | Full paragraph, 7 lifecycle steps (Problem Identification -> Maintenance and Improvement), Industry Standards (ASME, API, ANSI, TEMA, AISC; IEC-61131, IEC-61850, ISA-88/PackML, ISA-95, DCP, SIL 2, SIL 3, 21 CFR Part 11, GAMP, BRAUMAT/CEMAT). |
| 5 | `/industrial-automation` | `/services/industrial-automation` (+ 308 redirect) | Migrated | Full paragraph, 11 capabilities (PLC, DCS, HMI, SCADA, Batch, Safety, Robotics, Drives, MES, MII, ERP), Industry Standards (ISO/BS/DIN, ASME/ANSI/EN, NEMA/NFPA/NACE, OSHA). |
| 6 | `/qualification-validation` | `/services/qualification-validation` (+ 308 redirect) | Migrated | Full paragraph (GAMP, ISPE, ASTM E2500), 6 capabilities (Validation Masterplan, IQ, OQ, Documentation, Process Validation, Cleaning Validation). |
| 7 | `/digitalization` | `/services/digitalization` (+ 308 redirect) | Migrated | Full paragraph + 6 key pillars (transparency, sustainable planning, complete traceability, digital process data, streamlined workflows, quality assurance). |
| 8 | `/engineering` | `/services/system-engineering` (+ 308 redirect from `/engineering`) | Migrated | Full paragraph + 8 capabilities (Conceptual Design, Process Experience Services, Utility Estimations, Clean Utility Piping Design, Facility Layout, URS Development, Process Automation, Master Validation Reports). |
| 9 | `/training` | `/services/training` (+ 308 redirect) | Migrated | Full paragraph + 7 highlights (Hands-on Experience, Equipment Design, Automation Systems, Equipment Qualification, Expert-led Training, Customized Solutions, Certification Validated) + link to Laistung Academy & Experience Center. |
| 10 | `/industries` | `/industries` | Migrated | All 8 industries preserved with original summaries and icons. |
| 11 | `/pharma` | `/industries/pharma-life-sciences` (+ 308 redirect from `/pharma`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Comprehensive & Adaptable, Revolutionizing Pharma Automation). |
| 12 | `/foods` | `/industries/food-beverages` (+ 308 redirect from `/foods`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Integrated & Versatile, Elevate Your Production). |
| 13 | `/oil` | `/industries/oil-gas` (+ 308 redirect from `/oil`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Robust & Adaptive, Powering Progress). |
| 14 | `/automotive` | `/industries/automotive` (+ 308 redirect from `/automotive`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Dynamic & Precision-Driven, Accelerate Innovation). |
| 15 | `/robotics` | `/industries/robotics` (+ 308 redirect from `/robotics`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Innovative & Scalable, Redefine Possibilities). |
| 16 | `/material-handling` | `/industries/material-handling` (+ 308 redirect from `/material-handling`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Efficient & Customizable, Streamline Success). |
| 17 | `/power-energy` | `/industries/power-energy` (+ 308 redirect from `/power-energy`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Reliable & Sustainable, Energize Efficiency). |
| 18 | `/metals-mining` | `/industries/metals-mining` (+ 308 redirect from `/metals-mining`) | Migrated | All 4 sections (Here's What We Do, Product Expertise + 8 systems, Resilient & Efficient, Forge Ahead). |
| 19 | `/news-events` | `/news` (+ 308 redirect from `/news-events`) | Migrated | All 5 published news articles preserved with dates, full bodies, and original photographs. |
| 20 | `/ain-dubai` | `/news/ain-dubai-project` (+ 308 redirect from `/ain-dubai`) | Migrated | Full article preserved + cross-linked to Projects Case Study #1. |
| 21 | `/muscat` | `/news/muscat-airport-fuel-system` (+ 308 redirect from `/muscat`) | Migrated | Full article preserved + cross-linked to Projects Case Study #2. |
| 22 | `/muscat2` | `/news/muscat-airport-ground-lighting` (+ 308 redirect from `/muscat2`) | Migrated | Full article preserved + cross-linked to Projects Case Study #3. |
| 23 | `/salalah` | `/news/salalah-airport-fuel-system` (+ 308 redirect from `/salalah`) | Migrated | Full article preserved + cross-linked to Projects Case Study #4. |
| 24 | `/automation-project` | `/news/salalah-airport-freshwater-pumping` (+ 308 redirect from `/automation-project`) | Migrated | Full article preserved + cross-linked to Projects Case Study #5. |
| 25 | `/laistung-academy` | `/laistung-academy` | Migrated | Full "Welcome to Laistung Academy" & Cognidel Academy (`https://www.cognidel.com`) copy & logo preserved + linked to Experience Center. |
| 26 | `/contact` | `/contact` | Migrated | All 4 global office addresses & phone numbers (UK, UAE, Oman, India), email addresses (`info@laistung.com`, `sales@laistung.com`, `careers@laistung.com`), phone (`+91-8884977127`), enquiry form, stats (`4 Offices`, `100+ Projects`, `15+ Years of Experience`). |
| 27 | `/careers` | `/careers` | Migrated | "Want to Join Laistung Family?" & `careers@laistung.com` preserved + full Life at Laistung, Career Growth, Open Positions, Application & Resume form. |
| 28 | `/gallery` | `/gallery` | Migrated | All 19 authentic project/field photographs (`fuel-farm-muscat1..5`, `ain-dubai-site-dubai1..4`, `gal1..10`) preserved with interactive lightbox. |
| 29 | `/clients` | `/clients` | Migrated | All 16 Client logos (`cc1..cc16`) and 11 Main Brand Partner logos (`ccc1..ccc11`) preserved. |
| 30 | `/testimonials` | `/testimonials` | Migrated (Flagged) | **FLAGGED FOR MANUAL REVIEW**: The live `/testimonials` page on `laistung.com` contains template Lorem Ipsum placeholders ("Younus / CEO, Google", "Tessa / CEO, Microsoft", "Michael / MD, Whatsapp", "Jennifer / CEO, Amazon"). These fake placeholder quotes are NOT presented as real endorsements; the page displays a clear verification notice for the Laistung team to supply approved client testimonials. |

## 2. Items Flagged for Manual Review by Laistung Team

1. **Social Media URLs**: On the live site, all 6 social icon links (Facebook, Instagram, X/Twitter, LinkedIn, Pinterest, YouTube) point to `#`. Update `src/data/site.ts` with official profile URLs.
2. **Testimonials Page**: Replace original Lorem Ipsum placeholder testimonials with verified client quotes.
3. **Father of Laistung Section**: On the live homepage, `"FATHER OF LAISTUNG"` appears as a subtitle under `"Our Journey So Far"` without an accompanying portrait or bio paragraph. Preserved verbatim in `Our Journey So Far` and on `/about`, with an editable CMS slot for founder bio/tribute if desired.
4. **Case Studies #6–#9** (Oman Airport Permit Management System, Airport CRM & Monitoring System, Laistung HR & Project Management Platform, UK Institutional Management Software): Structured with verified overview/architecture frameworks and marked `[Editable CMS Placeholder — Pending Laistung Team Approval]` for confidential client metrics/screenshots.
5. **Laistung Experience Center at National University**: Uses clearly badged conceptual/illustrative lab visuals until official National University Experience Center photography and event dates are supplied.
6. **News Publication Dates**: On `laistung.com`, `news-events` lists `13 SEP 2024` while individual article pages (`/ain-dubai`, `/muscat`, etc.) display `14 Feb 2024`. Both are documented cleanly in `src/data/news.ts`.
