import { useEffect, useId, useRef, useState, useSyncExternalStore, type JSX } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  canRenderLocalImages, CheckField, ConfirmModal, currentRun, gestures, lift, panelUnderTab, press,
  quietLift, quietPress, SelectField, subscribeCanRenderLocalImages, TextField, TitleTab,
  useGameFacts, useLocalImageSource, useModalShell, veilIn, type GameFacts, type ReaderPictureActionProps
} from '@vx/modkit/renderer'
import { readerGenderOf } from '@vx/modkit/shared'
import {
  emptyPlayerLook, parsePlayerLook, playerLookFieldProblem, PLAYER_LOOK_FIELDS, PLAYER_LOOK_LIMIT, rerollPlayerLook, rollPlayerLookField,
  type PlayerLook, type PlayerLookField, type PlayerPortrait, type PlayerPortraitDraw
} from '../../shared/photoPlayerLook'
import { photoGenerationOn } from '../../shared/photoSwitches'
import type { PhotoLoraChange } from '../../shared/photoTypes'
import { usePhotoConfiguration } from '../stores/photoConfiguration'
import { photoInvoke } from '../stores/photoInvoke'
import { loadPlayerLook, persistPlayerLook, renderPlayerPortrait, usePortraitJob } from '../stores/photoPortrait'
import { usePhotoSwitches } from '../stores/photoSwitchHooks'
import { PhotoWait } from './PhotoBubble'
import '../vu_styles/PhotoInfo.css'
import '../vu_styles/PhotoConfigure.css'
import '../vu_styles/PhotoPlayerLook.css'

const LABELS: Record<PlayerLookField, string> = {
  head: 'Head', headAccessories: 'Head accessories', body: 'Body', upperBody: 'Upper body'
}
const DRAW_AS = [
  { value: '', label: 'Choose' }, { value: 'male', label: 'Masculine' }, { value: 'female', label: 'Feminine' }
]
const engineName = (engine: 'sdxl' | 'anima'): string => engine === 'sdxl' ? 'SDXL' : 'Anima'

/** Opens Photo's outfit and portrait controls from the playthrough's profile. */
export function PhotoPlayerLookAction(props: ReaderPictureActionProps): JSX.Element | null {
  const facts = useGameFacts()
  const [open, setOpen] = useState(false)
  const enabled = photoGenerationOn(usePhotoSwitches())
  if (props.place !== 'game' || !facts.playthroughId || (!enabled && !open)) return null
  return (
    <>
      {enabled && (
        <motion.button className="vu-circle vu-photo-player-camera" type="button" aria-label="Your look"
          {...gestures(false, quietLift, quietPress)} onClick={() => setOpen(true)}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6h3l2-3h6l2 3h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </motion.button>
      )}
      <AnimatePresence>
        {open && <PhotoPlayerLook key={facts.playthroughId} {...props} facts={facts}
          pid={facts.playthroughId} enabled={enabled} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

type Setup = { configured: 'sdxl' | 'anima'; engine: 'sdxl' | 'anima'; loras: string[] | null }

/** Edits a playthrough's look and previews its latest finished portrait. */
function PhotoPlayerLook({ theme, offer, facts, pid, enabled, onClose }: ReaderPictureActionProps & {
  facts: GameFacts; pid: string; enabled: boolean; onClose: () => void
}): JSX.Element | null {
  const id = useId()
  const [look, setLook] = useState<PlayerLook | null>(null)
  const latest = useRef<PlayerLook | null>(null)
  const [setup, setSetup] = useState<Setup | null>(null)
  const [portrait, setPortrait] = useState<PlayerPortrait | null>(null)
  const [preview, setPreview] = useState<string>()
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)
  const [offering, setOffering] = useState(false)
  const [losing, setLosing] = useState<{ loss: PhotoLoraChange; draw: PlayerPortraitDraw } | null>(null)
  const [modelRefresh, setModelRefresh] = useState(0)
  const ready = useSyncExternalStore(subscribeCanRenderLocalImages, canRenderLocalImages, canRenderLocalImages)
  const source = useLocalImageSource()
  const config = usePhotoConfiguration()
  const job = usePortraitJob(state => state.job && state.job.pid === pid && state.job.run === currentRun() ? state.job : null)
  const busy = job?.busy === true
  const genderFromPronouns = readerGenderOf(facts.readerPronouns)
  const gender = genderFromPronouns ?? look?.drawAs
  const configured = config?.settings.engine ?? setup?.configured
  const engine = setup?.engine ?? config?.engine
  const sameEngine = portrait?.info && (portrait.info.engine ?? 'sdxl') === engine
  const valid = !!parsePlayerLook(look)

  useEffect(() => {
    let live = true
    void loadPlayerLook(pid).then(result => {
      if (!live) return
      if (result.ok) {
        const value = result.data ?? emptyPlayerLook()
        latest.current = value
        setLook(value)
      } else setError(result.error.message)
    })
    return () => { live = false }
  }, [pid])

  useEffect(() => {
    let live = true
    setSetup(null)
    void photoInvoke('portraitSetup', []).then(result => {
      if (!live) return
      if (result.ok) setSetup(result.data)
      else setError(result.error.message)
    })
    return () => { live = false }
  }, [source, config?.settings, modelRefresh])

  useEffect(() => {
    if (busy) return
    let live = true
    void photoInvoke('readPortrait', [pid]).then(result => {
      if (!live) return
      if (result.ok) setPortrait(result.data)
      else setError(result.error.message)
    })
    return () => { live = false }
  }, [pid, busy])

  useEffect(() => {
    if (!portrait) { setPreview(undefined); return }
    const url = URL.createObjectURL(new Blob([new Uint8Array(portrait.bytes)], { type: portrait.mime }))
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [portrait])

  /** Valid edits save immediately, even if the player closes the panel. */
  function edit(next: PlayerLook): void {
    latest.current = next
    setLook(next)
    setError('')
    if (parsePlayerLook(next)) void persistPlayerLook(pid, next).then(result => {
      if (!result.ok && latest.current === next) setError(result.error.message)
    })
  }

  const drawDisabled = !enabled || !ready || !setup?.loras || !gender || !valid || busy || checking || offering
  /** Checks a redraw's LoRA before handing the draw to the playthrough. */
  async function draw(sameSeed: boolean): Promise<void> {
    if (drawDisabled || !look || !gender || (sameSeed && !sameEngine)) return
    setError('')
    const request: PlayerPortraitDraw = { look, gender, name: facts.readerName, sameSeed }
    const run = currentRun()
    setChecking(true)
    const saved = await persistPlayerLook(pid, look)
    if (!saved.ok || currentRun() !== run) {
      setChecking(false)
      if (!saved.ok) setError(saved.error.message)
      return
    }
    if (portrait?.info) {
      const result = await photoInvoke('portraitLoraChange', [pid, request])
      setChecking(false)
      if (currentRun() !== run) return
      if (!result.ok) { setError(result.error.message); return }
      if (result.data) { setLosing({ loss: result.data, draw: request }); return }
    }
    setChecking(false)
    void renderPlayerPortrait(pid, request)
  }

  /** Offers the complete latest portrait to the avatar's native crop flow. */
  async function setAsProfile(): Promise<void> {
    if (!portrait || offering || busy) return
    setOffering(true)
    try {
      await offer(new Blob([new Uint8Array(portrait.bytes)], { type: portrait.mime }))
      onClose()
    } catch {
      setError('Could not open the portrait in the crop panel.')
    } finally {
      setOffering(false)
    }
  }

  const { host, overlayProps, primaryProps } = useModalShell(onClose, 'panel', () => void draw(!drawDisabled && !!sameEngine))
  if (!host) return null
  const drawing = !enabled ? 'Photo generation is switched off.'
    : !ready || setup?.loras === null ? 'ComfyUI is unavailable.'
    : !setup ? 'Checking ComfyUI…'
    : look && !valid ? PLAYER_LOOK_FIELDS.map(field => playerLookFieldProblem(look[field])).find(Boolean)
      ?? 'Enter clothing and appearance tags for your portrait.' : ''
  const note = error || job?.error || drawing
  const loras = setup?.loras ?? []
  const loraName = look?.lora?.name ?? ''
  const loraMissing = !!loraName && !!setup?.loras && !loras.includes(loraName)
  const loraChoices = [
    { value: '', label: 'None' },
    ...(loraMissing ? [{ value: loraName, label: loraName, disabled: true }] : []),
    ...loras.map(value => ({ value, label: value }))
  ]
  return createPortal(
    <>
      <motion.div className="vu-veil" data-theme={theme} variants={veilIn}
        initial="hidden" animate="shown" exit="gone" {...overlayProps}>
        <motion.section className="vu-photo-info vu-photo-configure vu-photo-player-look vu-paper" role="dialog"
          aria-modal="true" aria-label="Your look" variants={panelUnderTab} {...primaryProps}>
          <TitleTab>Your look</TitleTab>
          <div className="vu-scroll-box vu-photo-player-scroll">
            <div className="vu-photo-player-body">
              <div className="vu-photo-player-fields">
                {look && (
                  <>
                    {!genderFromPronouns && (
                      <SelectField id={`${id}-gender`} label="Draw as" value={look.drawAs ?? ''}
                        options={DRAW_AS} hint="Choose how to draw your portrait."
                        onChange={value => edit({ ...look, drawAs: value === 'male' || value === 'female' ? value : undefined })} />
                    )}
                    {PLAYER_LOOK_FIELDS.map(field => (
                      <div className="vu-photo-player-field" key={field}>
                        <TextField id={`${id}-${field}`} label={LABELS[field]} value={look[field]} maxLength={PLAYER_LOOK_LIMIT}
                          onChange={text => { if (latest.current) edit({ ...latest.current, [field]: text }) }} />
                        <motion.button className="vu-square" type="button" aria-label={`Reroll ${LABELS[field].toLowerCase()}`}
                          disabled={!gender} {...gestures(!gender, quietLift, quietPress)}
                          onClick={() => { if (gender) edit({ ...look, [field]: rollPlayerLookField(field, gender) }) }}>
                          <FieldIcon dice />
                        </motion.button>
                        <div className="vu-photo-player-lock">
                          <CheckField id={`${id}-lock-${field}`} label={`Lock ${LABELS[field].toLowerCase()}`}
                            checked={look.locks[field] === true}
                            onChange={locked => edit({ ...look, locks: { ...look.locks, [field]: locked } })} />
                          <FieldIcon />
                        </div>
                      </div>
                    ))}
                    <motion.button className="vu-btn vu-btn--quiet" type="button" disabled={!gender}
                      {...gestures(!gender, quietLift, quietPress)} onClick={() => { if (gender) edit(rerollPlayerLook(look, gender)) }}>
                      Reroll all
                    </motion.button>
                    {configured === 'sdxl' && (
                      <>
                        <SelectField id={`${id}-lora`} label="LoRA" value={loraName} options={loraChoices}
                          hint={loraMissing ? 'Not in models/loras.' : undefined}
                          onChange={name => edit({ ...look, lora: name ? { name, weight: look.lora?.weight ?? 1 } : undefined })} />
                        {look.lora && (
                          <label className="vu-field">
                            <span className="vu-field-label">LoRA weight</span>
                            <input className="vu-input" type="number" step="any" min={-10} max={10}
                              defaultValue={look.lora.weight ?? 1} key={look.lora.name}
                              onChange={event => {
                                const weight = event.currentTarget.valueAsNumber
                                if (look.lora && Number.isFinite(weight) && weight >= -10 && weight <= 10) {
                                  edit({ ...look, lora: { ...look.lora, weight } })
                                }
                              }} />
                          </label>
                        )}
                      </>
                    )}
                  </>
                )}
              </div>
              <div className="vu-photo-player-preview">
                {busy ? <PhotoWait label="Drawing portrait" />
                  : preview ? <img src={preview} alt="Your portrait" /> : <p className="vu-empty">No portrait yet.</p>}
                {portrait?.info && !busy && (
                  <p className="vu-photo-info-meta">Drawn with {engineName(portrait.info.engine ?? 'sdxl')} · Seed {portrait.info.seed}</p>
                )}
                {portrait?.info && engine && !sameEngine && !busy && (
                  <p className="vu-photo-info-note">Redraws use {engineName(engine)} now, so the same seed won’t give this picture back.</p>
                )}
              </div>
            </div>
            <div className="vu-scroll-fade" />
          </div>
          <div className="vu-foot-stack">
            <p className="vu-form-status" role="status">{note || (busy ? 'Drawing portrait…' : '')}</p>
            <div className="vu-foot">
              <motion.button className="vu-btn vu-btn--quiet" type="button"
                {...gestures(false, quietLift, quietPress)} onClick={onClose}>Close</motion.button>
              {ready && setup?.loras === null && (
                <motion.button className="vu-btn vu-btn--quiet" type="button"
                  {...gestures(false, quietLift, quietPress)} onClick={() => setModelRefresh(count => count + 1)}>Refresh</motion.button>
              )}
              {portrait && (
                <motion.button className="vu-btn vu-btn--quiet" type="button" disabled={busy || offering}
                  {...gestures(busy || offering, quietLift, quietPress)} onClick={() => void setAsProfile()}>
                  Set as profile picture
                </motion.button>
              )}
              <motion.button className={sameEngine ? 'vu-btn vu-btn--quiet' : 'vu-btn vu-btn--primary vu-btn--panel vu-paper'}
                type="button" disabled={drawDisabled} {...gestures(drawDisabled, sameEngine ? quietLift : lift, sameEngine ? quietPress : press)}
                onClick={() => void draw(false)}>{portrait ? 'Redraw with new seed' : 'Draw portrait'}</motion.button>
              {sameEngine && (
                <motion.button className="vu-btn vu-btn--primary vu-btn--panel vu-paper" type="button" disabled={drawDisabled}
                  {...gestures(drawDisabled, lift, press)} onClick={() => void draw(true)}>Redraw with same seed</motion.button>
              )}
            </div>
          </div>
        </motion.section>
      </motion.div>
      <AnimatePresence propagate>
        {losing && (
          <ConfirmModal key="portrait-lora" id={`${id}-lora-warning`} theme={theme}
            title={losing.loss.now ? 'Redraw with another LoRA?' : 'Redraw without its LoRA?'}
            message={losing.loss.missing
              ? `This portrait was drawn with ${losing.loss.drawn}, which isn’t in models/loras anymore.`
              : `This portrait was drawn with ${losing.loss.drawn}. An ${engineName(losing.loss.engine)} redraw now uses ${losing.loss.now ?? 'no LoRA'}.`}
            confirmText="Redraw" onCancel={() => setLosing(null)} onConfirm={() => {
              const input = { ...losing.draw, skipLora: losing.loss.missing }
              setLosing(null)
              void renderPlayerPortrait(pid, input)
            }} />
        )}
      </AnimatePresence>
    </>, host
  )
}

/** The square reroll tool or the lock drawn over its checkbox. */
function FieldIcon({ dice = false }: { dice?: boolean }): JSX.Element {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dice
        ? <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 8h.01M12 12h.01M16 16h.01" /></>
        : <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v2" /></>}
    </svg>
  )
}
