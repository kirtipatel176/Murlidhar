# AI Search, AEO & GEO Visibility Audit

**Audit Date:** December 6, 2026  
**Platforms Covered:** Google AI Overviews / AI Mode, ChatGPT Search, Gemini, Perplexity, Microsoft Copilot

---

## 1. Observed AI Search Grounding Reality (`2026-12-06`)

During `search_web` grounding tests on `2026-12-06`:
- **Positive:** `murlidharplyhardware.in` **already appears** as a grounded source for `best hardware shop in Kapadwanj`, `plywood dealers in Kapadwanj`, `modular kitchen accessories Kapadwanj`, and `site:murlidharplyhardware.in`, extracting address (`Gayatri Society, Kapadvanj`), phone (`+91 94299 59415`), categories, and stocked brands accurately.
- **Risk Found:** For non-location-qualified branded queries (`"Murlidhar Hardware"`), AI grounding splits the entity across **7 different Gujarat cities** (Kapadvanj, Nadiad, Ahmedabad Krishnanagar/Nikol/Gota, Surat, Rajkot, Junagadh).
- **Platform Access Note:** Direct live prompts inside standalone ChatGPT, Perplexity, and Microsoft Copilot UIs were not executed; conclusions reflect Google grounding + codebase crawler/entity inspection. No guaranteed AI citations are promised.

---

## 2. Readiness Assessment & Gaps

1. **Crawler Accessibility:**
   - Local `src/app/robots.ts` explicitly welcomes `Googlebot`, `Bingbot`, and `OAI-SearchBot` (search crawlers) without automatically granting unapproved AI training scrapers. *(Pending deployment to production.)*
   - Experimental `public/llms.txt` created locally with verified facts. *(Pending deployment.)*
2. **Direct Q&A & Comparison Structure (AEO/GEO):**
   - Local codebase adds comparison tables (`table` rendering in `guides/[slug]`) for `Laminate vs Veneer in Indian Kitchens` and `BWP vs BWR vs MR Plywood`, plus direct-answer FAQs on the homepage.
   - **Gap:** Live production does not yet have these tables/guides deployed, and the remaining 10 older guides lack structured summary comparison tables.
3. **Entity Verification & Missing Trust Signals:**
   - Missing verified business opening hours, email, social `sameAs` links, and official manufacturer dealer confirmations reduce entity confidence for AI engines comparing local stores.
4. **Source Credibility:**
   - Replacing `"Representative showroom offering"` (`isRepresentativeSample: true`) with real showroom inventory & photos will make AI engines more likely to cite Murlidhar as an authentic primary local source rather than a brochure site.
