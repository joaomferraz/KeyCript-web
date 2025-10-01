// src/pages/Generator.tsx
import { useMemo, useState } from 'react'

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const abc = 'abcdefghijklmnopqrstuvwxyz'
const NUM = '0123456789'
const SPC = '!@#$%^&*_-+=?.,:;~'

function gen(opts: { len: number; A: boolean; a: boolean; n: boolean; s: boolean; minN: number; minS: number }) {
  let pool = ''
  if (opts.A) pool += ABC
  if (opts.a) pool += abc
  if (opts.n) pool += NUM
  if (opts.s) pool += SPC
  if (!pool) pool = abc

  const pick = (set: string) => set[Math.floor(Math.random() * set.length)]
  const out: string[] = []

  // mínimos
  for (let i = 0; i < opts.minN; i++) out.push(pick(NUM))
  for (let i = 0; i < opts.minS; i++) out.push(pick(SPC))

  while (out.length < opts.len) out.push(pick(pool))

  // embaralhar
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out.join('')
}

export default function Generator() {
  const [len, setLen] = useState(13)
  const [A, setA] = useState(true)
  const [a, seta] = useState(true)
  const [n, setn] = useState(true)
  const [s, sets] = useState(false)
  const [minN, setMinN] = useState(1)
  const [minS, setMinS] = useState(0)

  const pwd = useMemo(() => gen({ len, A, a, n, s, minN, minS }), [len, A, a, n, s, minN, minS])

  return (
    <section className="screen">
      <h1 className="title">Gerador</h1>

      <div className="bubble">
        <input className="readonly" readOnly value={pwd} />
        <button className="iconbtn" onClick={() => navigator.clipboard.writeText(pwd)} title="Copiar">📋</button>
      </div>
      <button className="btn primary full" onClick={() => { /* apenas re-render já regenera */ setLen(l => l) }}>Copiar</button>

      <div className="row space">
        <span>Comprimento</span>
        <span className="muted">{len}</span>
      </div>
      <input type="range" min={6} max={32} value={len} onChange={e=>setLen(Number(e.target.value))} />

      <div className="switch"><span>A-Z</span><input type="checkbox" checked={A} onChange={e=>setA(e.target.checked)} /></div>
      <div className="switch"><span>a-z</span><input type="checkbox" checked={a} onChange={e=>seta(e.target.checked)} /></div>
      <div className="switch"><span>0-9</span><input type="checkbox" checked={n} onChange={e=>setn(e.target.checked)} /></div>
      <div className="switch"><span>!@#$%^&*</span><input type="checkbox" checked={s} onChange={e=>sets(e.target.checked)} /></div>

      <div className="row space">
        <span>Mínimo de Números</span>
        <div className="stepper">
          <button onClick={()=>setMinN(Math.max(0, minN-1))}>-</button>
          <span>{minN}</span>
          <button onClick={()=>setMinN(Math.min(10, minN+1))}>+</button>
        </div>
      </div>

      <div className="row space">
        <span>Mínimo de Especiais</span>
        <div className="stepper">
          <button onClick={()=>setMinS(Math.max(0, minS-1))}>-</button>
          <span>{minS}</span>
          <button onClick={()=>setMinS(Math.min(10, minS+1))}>+</button>
        </div>
      </div>
    </section>
  )
}
