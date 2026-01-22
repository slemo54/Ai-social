# AI Social Dashboard — Italian Wine Academy

## Italian Wine Academy - Project Walkthrough

### ✅ Completed Work

#### 1) Deep Research
Conducted comprehensive research on:
- Italian Wine Academy (`italianwineacademy.org`)
- Mamma Jumbo Shrimp (parent wine communication agency)
- Stevie Kim's communication style (accessibility, de-snobification, storytelling)

#### 2) Documentation Created
- Communication Guide
  - Brand identity & values
  - Writing style guidelines & tone of voice
  - 5 post templates (Educational, Course, Testimonial, Behind the Scenes, Quick Fact)
  - Social media strategy by platform
  - Gemini prompt templates

#### 3) Dashboard Application
Created at: `outer-sojourner/dashboard/`

**Files**

| File | Purpose |
| --- | --- |
| `index.html` | Main dashboard with core sections |
| `css/styles.css` | Wine-themed design |
| `js/app.js` | Logic & Make.com integration |

**Features (core)**
- Post Generator — Select template, fill form, generate with Gemini
- Preview Panel — Multi-platform preview (Instagram/LinkedIn/Facebook)
- Course Manager — Upcoming courses with auto-reminders
- Template Library — Pre-built content templates
- Settings — Make.com webhook & Gemini API configuration

**Funzioni del Social Dashboard (aggiuntive)**
- Content Calendar — calendario editoriale con stato (draft / approved / scheduled / published)
- Scheduling — programmazione post (data/ora/timezone) tramite scenario Make.com
- Publishing — invio payload “publish/schedule” a Make.com per pubblicazione multi-canale
- Analytics (base) — KPI per piattaforma (reach, impressions, engagement) e storico per post
- Asset Library — repository media (immagini/video) riutilizzabili e taggabili

### 🔧 Next Steps
- Configure Make.com webhook in Settings
- Add Gemini API (via Make.com scenario)
- Connect social accounts for publishing

### Make.com Webhook Payload (example)
```json
{
  "action": "generate",
  "template": "course",
  "prompt": "...",
  "formData": {}
}
```

### 📂 Project Structure
```
outer-sojourner/dashboard/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```