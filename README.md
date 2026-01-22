# AI Social Dashboard — Italian Wine Academy

## Project Walkthrough

### ✅ Completed Work

#### 1. Deep Research
Conducted comprehensive research on:
- Italian Wine Academy (`italianwineacademy.org`)
- Mamma Jumbo Shrimp (parent wine communication agency)
- Stevie Kim's communication style (accessibility, de-snobification, storytelling)

#### 2. Documentation Created
**Communication Guide**
- Brand identity & values
- Writing style guidelines & tone of voice
- 5 post templates (Educational, Course, Testimonial, Behind the Scenes, Quick Fact)
- Social media strategy by platform
- Gemini prompt templates

#### 3. Dashboard Application
Created at: `outer-sojourner/dashboard/`

**Files**

| File | Purpose |
| --- | --- |
| `index.html` | Main dashboard with 5 sections |
| `css/styles.css` | Wine-themed design |
| `js/app.js` | Logic & Make.com integration |

**Features**
- **Post Generator**: Select template, fill form, generate with Gemini
- **Preview Panel**: Multi-platform preview (Instagram/LinkedIn/Facebook)
- **Course Manager**: Upcoming courses with auto-reminders
- **Template Library**: Pre-built content templates
- **Settings**: Make.com webhook & Gemini API configuration

**AI & Media capabilities (selected in screenshot)**
- **Gemini intelligence in your app** (Gemini in your app)
- **Use Google Search data** (Search Grounding for real-time info)
- **Analyze images** (Gemini vision)
- **Edit images with Gemini 2.5 Flash Image** (“Nano banana powered app”)
- **Generate images** (Nano Banana Pro)
- **Control image aspect ratios** (image-output aspect ratios via Nano Banana Pro)
- **Animate images** (Veo 3)
- **Prompt-based video generation** (Veo 3)
- **Video understanding** (understand video inputs with Gemini)

### 🔧 Next Steps
- Configure Make.com webhook in Settings
- Add Gemini API (via Make.com scenario)
- Connect social accounts for publishing
- (Optional) Add Make.com actions/routes for image + video flows (generation, editing, analysis, animation, understanding) and Search Grounding

### Make.com Webhook Payload (example)
```json
{
  "action": "generate",
  "template": "course",
  "prompt": "...",
  "formData": { }
}
```

## 📂 Project Structure
```
outer-sojourner/dashboard/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```