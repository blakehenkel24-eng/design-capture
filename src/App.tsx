import { useState } from 'react'
import { Loader2, Globe, Palette, Type, Layers, Code, Download, Copy, Check, Sparkles } from 'lucide-react'

interface DesignCapture {
  url: string
  screenshot: string
  viewport: { width: number; height: number }
  colors: { hex: string; usage: string; count: number }[]
  typography: { font: string; weights: string[]; sizes: string[] }[]
  backgrounds: { type: string; value: string; element: string }[]
  shadows: { value: string; element: string }[]
  layout: { type: string; details: string }[]
  html: string
  llmPrompt: string
}

function App() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [capture, setCapture] = useState<DesignCapture | null>(null)
  const [activeTab, setActiveTab] = useState('prompt')
  const [copied, setCopied] = useState(false)

  const handleCapture = async () => {
    if (!url) return
    setLoading(true)

    // Simulate capture process - in production this would call a backend API
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Demo data showing what the capture would return
    const demoCapture: DesignCapture = {
      url: url,
      screenshot: `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`,
      viewport: { width: 1440, height: 900 },
      colors: [
        { hex: '#6366f1', usage: 'Primary / CTA buttons', count: 23 },
        { hex: '#1e1b4b', usage: 'Dark backgrounds', count: 15 },
        { hex: '#f8fafc', usage: 'Light backgrounds', count: 42 },
        { hex: '#64748b', usage: 'Secondary text', count: 31 },
        { hex: '#0f172a', usage: 'Primary text', count: 28 },
        { hex: '#22d3ee', usage: 'Accent highlights', count: 8 },
      ],
      typography: [
        { font: 'Inter', weights: ['400', '500', '600', '700'], sizes: ['14px', '16px', '20px', '24px', '32px', '48px', '64px'] },
        { font: 'JetBrains Mono', weights: ['400', '500'], sizes: ['14px', '16px'] },
      ],
      backgrounds: [
        { type: 'gradient', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', element: 'Hero section' },
        { type: 'gradient', value: 'radial-gradient(ellipse at top, #1e1b4b 0%, #0f0a1e 100%)', element: 'Dark sections' },
        { type: 'backdrop-filter', value: 'blur(16px) saturate(180%)', element: 'Glass cards' },
        { type: 'image', value: 'url(/pattern.svg) with opacity 0.05', element: 'Background texture' },
      ],
      shadows: [
        { value: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', element: 'Floating cards' },
        { value: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', element: 'Subtle elevation' },
        { value: '0 0 0 3px rgba(99, 102, 241, 0.4)', element: 'Focus rings' },
        { value: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)', element: 'Input fields' },
      ],
      layout: [
        { type: 'Container', details: 'max-width: 1280px, padding: 0 24px, centered' },
        { type: 'Grid', details: '12-column grid, 32px gap, responsive breakpoints at 640/768/1024/1280px' },
        { type: 'Spacing scale', details: '4px base unit: 4, 8, 12, 16, 24, 32, 48, 64, 96px' },
        { type: 'Border radius', details: '4px (small), 8px (medium), 16px (large), 9999px (pill)' },
      ],
      html: `<!-- Cleaned HTML structure -->
<header class="fixed w-full backdrop-blur-lg bg-white/80 border-b">
  <nav class="container mx-auto flex items-center justify-between h-16">
    <Logo />
    <NavLinks />
    <CTAButton />
  </nav>
</header>

<main>
  <section class="hero min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
    <div class="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div class="space-y-6">
        <Badge />
        <Heading size="xl" />
        <Paragraph />
        <ButtonGroup />
      </div>
      <HeroImage />
    </div>
  </section>

  <section class="features py-24 bg-slate-50">
    <div class="container mx-auto">
      <SectionHeader />
      <div class="grid md:grid-cols-3 gap-8">
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
      </div>
    </div>
  </section>
</main>`,
      llmPrompt: `# Design Recreation Prompt

## Overview
Recreate a modern SaaS landing page with the following design characteristics:

## Color System
- Primary: #6366f1 (Indigo) - Used for CTAs, links, and accent elements
- Dark: #1e1b4b to #0f172a - Deep purple-black for dark sections
- Light: #f8fafc - Near-white for light backgrounds
- Text: #0f172a (primary), #64748b (secondary)
- Accent: #22d3ee (cyan) for highlights and badges

## Typography
- Primary font: Inter (sans-serif)
  - Headings: 700 weight, sizes 32-64px
  - Body: 400-500 weight, 16px base
- Monospace: JetBrains Mono for code snippets

## Visual Effects
1. **Hero gradient**: 135deg gradient from #667eea to #764ba2
2. **Glass morphism**: backdrop-filter: blur(16px) with white/80 background
3. **Floating cards**: Large soft shadows (0 25px 50px -12px rgba(0,0,0,0.25))
4. **Subtle texture**: Low-opacity SVG pattern overlay

## Layout
- Max-width container: 1280px, centered
- 12-column grid with 32px gaps
- Generous whitespace: 24-96px section padding
- Border radius: 8px default, 16px for large cards

## Components to Build
1. **Sticky header**: Glass effect, logo left, nav center, CTA right
2. **Hero section**: Split layout, heading + CTA left, illustration right
3. **Features grid**: 3-column cards with icons, hover lift effect
4. **Social proof**: Logo bar with grayscale filter, hover color
5. **CTA section**: Gradient background, centered content

## Interactions
- Buttons: Scale 1.02 on hover, subtle shadow increase
- Cards: translateY(-4px) on hover with shadow transition
- Links: Underline animation from left to right

## Responsive Behavior
- Mobile: Single column, reduced padding, hamburger menu
- Tablet: 2-column grids, adjusted typography scale
- Desktop: Full layout as described above`
    }

    setCapture(demoCapture)
    setLoading(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tabs = [
    { id: 'prompt', label: 'LLM Prompt', icon: Sparkles },
    { id: 'overview', label: 'Overview', icon: Globe },
    { id: 'colors', label: 'Colors', icon: Palette },
    { id: 'typography', label: 'Typography', icon: Type },
    { id: 'effects', label: 'Effects', icon: Layers },
    { id: 'code', label: 'Structure', icon: Code },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-lg bg-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Design Capture</h1>
              <p className="text-xs text-slate-400">One-click website design extraction</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* URL Input */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">
              Capture Any Website's Design DNA
            </h2>
            <p className="text-slate-400 text-center mb-6">
              Enter a URL to extract colors, typography, effects, layout, and get an LLM-ready prompt
            </p>

            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && handleCapture()}
                />
              </div>
              <button
                onClick={handleCapture}
                disabled={loading || !url}
                className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Capturing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Capture
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {capture && (
          <div className="space-y-6">
            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-indigo-500 text-white'
                      : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
              {activeTab === 'overview' && (
                <div className="p-6">
                  <div className="grid lg:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Screenshot Preview</h3>
                      <div className="rounded-xl overflow-hidden border border-white/10 bg-slate-800">
                        <img
                          src={capture.screenshot}
                          alt="Website screenshot"
                          className="w-full h-auto"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%231e293b" width="400" height="300"/><text x="200" y="150" text-anchor="middle" fill="%2394a3b8" font-family="system-ui" font-size="14">Screenshot preview</text></svg>'
                          }}
                        />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-3">Quick Stats</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-2xl font-bold text-indigo-400">{capture.colors.length}</div>
                            <div className="text-sm text-slate-400">Colors detected</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-2xl font-bold text-purple-400">{capture.typography.length}</div>
                            <div className="text-sm text-slate-400">Font families</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-2xl font-bold text-cyan-400">{capture.backgrounds.length}</div>
                            <div className="text-sm text-slate-400">Background effects</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-2xl font-bold text-pink-400">{capture.shadows.length}</div>
                            <div className="text-sm text-slate-400">Shadow styles</div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-3">Primary Palette</h3>
                        <div className="flex gap-2">
                          {capture.colors.slice(0, 6).map((color, i) => (
                            <div
                              key={i}
                              className="w-12 h-12 rounded-lg border border-white/20 cursor-pointer hover:scale-110 transition-transform"
                              style={{ backgroundColor: color.hex }}
                              title={`${color.hex} - ${color.usage}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'colors' && (
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Color Palette Analysis</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {capture.colors.map((color, i) => (
                      <div key={i} className="bg-white/5 rounded-xl p-4 flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-lg border border-white/20 flex-shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-mono text-white font-semibold">{color.hex}</div>
                          <div className="text-sm text-slate-400 truncate">{color.usage}</div>
                          <div className="text-xs text-slate-500">{color.count} occurrences</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(color.hex)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <Copy className="w-4 h-4 text-slate-400" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'typography' && (
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Typography System</h3>
                  <div className="space-y-6">
                    {capture.typography.map((font, i) => (
                      <div key={i} className="bg-white/5 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-xl font-bold text-white">{font.font}</h4>
                          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">
                            {i === 0 ? 'Primary' : 'Secondary'}
                          </span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <div className="text-sm text-slate-400 mb-2">Weights</div>
                            <div className="flex flex-wrap gap-2">
                              {font.weights.map((w) => (
                                <span key={w} className="px-3 py-1 bg-white/10 rounded-lg text-white text-sm">
                                  {w}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-slate-400 mb-2">Sizes</div>
                            <div className="flex flex-wrap gap-2">
                              {font.sizes.map((s) => (
                                <span key={s} className="px-3 py-1 bg-white/10 rounded-lg text-white text-sm">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'effects' && (
                <div className="p-6 space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Background Effects</h3>
                    <div className="space-y-3">
                      {capture.backgrounds.map((bg, i) => (
                        <div key={i} className="bg-white/5 rounded-xl p-4 flex items-center gap-4">
                          <div className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-lg text-sm font-medium">
                            {bg.type}
                          </div>
                          <code className="flex-1 text-sm text-slate-300 font-mono truncate">{bg.value}</code>
                          <span className="text-sm text-slate-500">{bg.element}</span>
                          <button
                            onClick={() => copyToClipboard(bg.value)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Copy className="w-4 h-4 text-slate-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Shadow Styles</h3>
                    <div className="space-y-3">
                      {capture.shadows.map((shadow, i) => (
                        <div key={i} className="bg-white/5 rounded-xl p-4 flex items-center gap-4">
                          <div
                            className="w-12 h-12 bg-white rounded-lg flex-shrink-0"
                            style={{ boxShadow: shadow.value }}
                          />
                          <code className="flex-1 text-sm text-slate-300 font-mono truncate">{shadow.value}</code>
                          <span className="text-sm text-slate-500">{shadow.element}</span>
                          <button
                            onClick={() => copyToClipboard(shadow.value)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Copy className="w-4 h-4 text-slate-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Layout System</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {capture.layout.map((item, i) => (
                        <div key={i} className="bg-white/5 rounded-xl p-4">
                          <div className="font-semibold text-white mb-1">{item.type}</div>
                          <div className="text-sm text-slate-400">{item.details}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'code' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Cleaned HTML Structure</h3>
                    <button
                      onClick={() => copyToClipboard(capture.html)}
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <pre className="bg-slate-900 rounded-xl p-6 overflow-x-auto">
                    <code className="text-sm text-slate-300 font-mono whitespace-pre">{capture.html}</code>
                  </pre>
                </div>
              )}

              {activeTab === 'prompt' && (
                <div className="p-6">
                  {/* Instructions Box */}
                  <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-xl p-5 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-400" />
                      How to Use This Prompt
                    </h3>
                    <ol className="space-y-2 text-slate-300 text-sm">
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">1</span>
                        <span><strong>Copy the prompt below</strong> using the button</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">2</span>
                        <span><strong>Paste into any AI</strong> (ChatGPT, Claude, etc.) and ask it to build a website with these specs</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">3</span>
                        <span><strong>Add your content</strong> — tell the AI what your site is about, your copy, and images</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">4</span>
                        <span><strong>Iterate</strong> — use the other tabs (Colors, Effects) to give the AI more specific details</span>
                      </li>
                    </ol>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">Design Recreation Prompt</h3>
                      <p className="text-sm text-slate-400">Complete design system extracted from the captured website</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(capture.llmPrompt)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 rounded-lg text-white font-semibold transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy Prompt'}
                    </button>
                  </div>
                  <pre className="bg-slate-900 rounded-xl p-6 overflow-x-auto max-h-[500px] border border-slate-700">
                    <code className="text-sm text-slate-300 font-mono whitespace-pre-wrap">{capture.llmPrompt}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* Download Button */}
            <div className="flex justify-center">
              <button
                onClick={() => {
                  const data = JSON.stringify(capture, null, 2)
                  const blob = new Blob([data], { type: 'application/json' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = 'design-capture.json'
                  a.click()
                }}
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-semibold transition-colors"
              >
                <Download className="w-5 h-5" />
                Download Full Capture (JSON)
              </button>
            </div>
          </div>
        )}

        {/* Features when no capture */}
        {!capture && !loading && (
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: Palette,
                title: 'Color Extraction',
                description: 'Detect all colors with their usage context and frequency'
              },
              {
                icon: Type,
                title: 'Typography Analysis',
                description: 'Extract fonts, weights, sizes, and text styles'
              },
              {
                icon: Layers,
                title: 'Visual Effects',
                description: 'Capture gradients, shadows, blur effects, and animations'
              },
              {
                icon: Code,
                title: 'Clean Structure',
                description: 'Get simplified HTML without clutter'
              },
              {
                icon: Globe,
                title: 'Screenshots',
                description: 'Capture at multiple viewport sizes'
              },
              {
                icon: Sparkles,
                title: 'LLM Prompt',
                description: 'Get a ready-to-use prompt for AI recreation'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-indigo-500/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
