import { Divider, Typography, Tag } from 'antd'
import cssRaw from '../../index.css?raw'

const { Text } = Typography

// ── @theme 블록에서 토큰 파싱 ─────────────────────────────────
function parseThemeTokens(css) {
  // 주석 제거
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '')

  // @theme { ... } 블록 추출
  const themeIdx = stripped.indexOf('@theme')
  if (themeIdx === -1) return { colors: {}, typography: [] }

  let depth = 0, start = -1, end = -1
  for (let i = themeIdx; i < stripped.length; i++) {
    if (stripped[i] === '{') {
      if (!depth) start = i + 1
      depth++
    } else if (stripped[i] === '}') {
      if (!--depth) { end = i; break }
    }
  }

  const block = start > -1 ? stripped.slice(start, end) : ''
  const colorMap = {}
  const typoMap = {}
  const varRe = /--([a-zA-Z][\w-]*):\s*([^;\n]+)/g
  let m

  while ((m = varRe.exec(block)) !== null) {
    const [, name, rawVal] = m
    const value = rawVal.trim()

    // --color-{group}-{shade}
    const cm = name.match(/^color-([a-z]+)-(\w+)$/)
    if (cm) {
      const [, group, shade] = cm
      if (!colorMap[group]) colorMap[group] = []
      colorMap[group].push({ shade, hex: value, tw: `${group}-${shade}` })
      continue
    }

    // --text-{token}--line-height
    const lh = name.match(/^text-([\w-]+)--line-height$/)
    if (lh) {
      const t = lh[1]
      if (!typoMap[t]) typoMap[t] = { label: t, cls: `text-${t}` }
      typoMap[t].lh = value
      continue
    }

    // --text-{token}--font-weight
    const fw = name.match(/^text-([\w-]+)--font-weight$/)
    if (fw) {
      const t = fw[1]
      if (!typoMap[t]) typoMap[t] = { label: t, cls: `text-${t}` }
      typoMap[t].weight = value
      continue
    }

    // --text-{token} (size)
    const sz = name.match(/^text-([\w-]+)$/)
    if (sz) {
      const t = sz[1]
      if (!typoMap[t]) typoMap[t] = { label: t, cls: `text-${t}` }
      typoMap[t].size = value
    }
  }

  return {
    colors: colorMap,
    typography: Object.values(typoMap).filter(t => t.size && t.lh && t.weight),
  }
}

const { colors, typography } = parseThemeTokens(cssRaw)

// ── 색상 밝기 판단 ────────────────────────────────────────────
function isDark(hex) {
  const h = hex.replace('#', '')
  if (h.length < 6) return false
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5
}

// ── 섹션 ─────────────────────────────────────────────────────
function Section({ title, children }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 className="text-subtitle1" style={{ color: '#1e293b', margin: '0 0 16px' }}>{title}</h2>
      {children}
    </section>
  )
}

// ── 컬러 팔레트 ──────────────────────────────────────────────
function ColorPalette({ name, shades }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <p className="text-body1" style={{ color: '#475569', marginBottom: 8, textTransform: 'capitalize' }}>{name}</p>
      <div style={{ display: 'flex', borderRadius: 10, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        {shades.map(({ shade, hex, tw }) => {
          const dark = isDark(hex)
          return (
            <div
              key={shade}
              title={`${hex.toUpperCase()}\nbg-${tw}`}
              style={{ flex: 1, height: 72, backgroundColor: hex, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}
            >
              <span style={{ fontSize: 10, fontWeight: 700, color: dark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.6)' }}>
                {shade}
              </span>
              <span style={{ fontSize: 9, fontFamily: 'monospace', color: dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.4)' }}>
                {hex.toUpperCase()}
              </span>
            </div>
          )
        })}
      </div>
      <div style={{ display: 'flex', marginTop: 4 }}>
        {shades.map(({ shade, tw }) => (
          <div key={shade} style={{ flex: 1, textAlign: 'center' }}>
            <span className="text-body4" style={{ color: '#94a3b8', fontFamily: 'monospace' }}>bg-{tw}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 타이포그래피 행 ───────────────────────────────────────────
function TypographyRow({ label, cls, size, weight, lh }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr auto', alignItems: 'center', gap: 24, padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <code style={{ fontSize: 11, background: '#f1f5f9', color: '#003D2D', padding: '2px 7px', borderRadius: 4, fontFamily: 'monospace', width: 'fit-content' }}>
          {cls}
        </code>
        <span className="text-body4" style={{ color: '#94a3b8' }}>
          {size} / lh {lh} / w{weight}
        </span>
      </div>

      <span className={cls} style={{ color: '#1e293b' }}>
        가나다라마바사 / ABCDEFGabcdefg / 1234567890
      </span>

      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <Tag style={{ margin: 0, fontSize: 11 }}>{size}</Tag>
        <Tag color={weight === '700' ? 'blue' : 'default'} style={{ margin: 0, fontSize: 11 }}>
          {weight === '700' ? 'Bold' : 'Regular'}
        </Tag>
      </div>
    </div>
  )
}

// ── 메인 ─────────────────────────────────────────────────────
const PALETTE_ORDER = ['primary', 'text']

export default function DesignSystem() {
  const palettes = PALETTE_ORDER
    .filter(k => colors[k])
    .map(k => ({ name: k, shades: colors[k] }))

  return (
    <div style={{ maxWidth: 1100 }}>
      <Section title="Color Palette">
        {palettes.map(p => <ColorPalette key={p.name} {...p} />)}
      </Section>

      <Divider />

      <Section title="Typography">
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr auto', gap: 24, padding: '10px 20px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            {['Token', 'Preview', 'Properties'].map(h => (
              <Text key={h} className="text-body3" style={{ color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</Text>
            ))}
          </div>
          {typography.map(t => <TypographyRow key={t.label} {...t} />)}
        </div>
      </Section>
    </div>
  )
}
