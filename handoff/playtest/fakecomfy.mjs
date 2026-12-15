// A stand-in ComfyUI on 127.0.0.1:8188: lists models and nodes, queues prompts, and answers each
// with one PNG after DELAY ms (env, default 4000), logging every prompt to argv[3].
import { createServer } from 'http'
import { readFileSync, appendFileSync } from 'fs'
const png = readFileSync(process.argv[2]), log = process.argv[3]
const delay = Number(process.env.DELAY ?? 4000)
const jobs = new Map(); let n = 0
const MODELS = ['sdxl_base.safetensors','novaAnimeXL_ilV190.safetensors','illustriousOpenpose.safetensors','Megaten_Style.safetensors','characterLora.safetensors','positionLora.safetensors','usnrStyle.safetensors','RealESRGAN_x4plus_anime_6B.pth','bbox/hand_yolov9c.pt','segm/Anzhc%20Face%20seg%20640%20v2%20y8n.pt','style.safetensors','anima.safetensors','qwen.safetensors','anima_vae.safetensors']
const opt = () => ({ input: { required: Object.fromEntries(['ckpt_name','lora_name','unet_name','clip_name','vae_name','control_net_name','model_name'].map(k => [k, [MODELS]])) } })
const loader = () => opt()
const info = {
  CheckpointLoaderSimple: loader('ckpt_name', ['sdxl_base.safetensors']),
  LoraLoader: loader('lora_name', ['style.safetensors']),
  UNETLoader: loader('unet_name', ['anima.safetensors']),
  CLIPLoader: loader('clip_name', ['qwen.safetensors']),
  VAELoader: loader('vae_name', ['anima_vae.safetensors']),
  AttentionCouplePPM: opt([])
}
for (const c of 'AttentionCouplePPM BboxDetectorSEGS CLIPSetLastLayer CLIPTextEncode ControlNetApplyAdvanced ControlNetLoader DetailerForEach EmptyLatentImage EmptySD3LatentImage FaceDetailer GrowMask ImageCompositeMasked ImageScaleBy ImageUpscaleWithModel ImpactDilateMask ImpactSegsAndMask InspyrenetRembgAdvanced InvertMask JoinImageWithAlpha KSampler LoadImage MaskComposite MaskToImage MaskToSEGS PreviewImage SaveImage SeedNode SegmDetectorCombined_v2 SegsToCombinedMask SolidMask ThresholdMask UltralyticsDetectorProvider UpscaleModelLoader VAEDecode VAEEncode'.split(' ')) info[c] ??= opt([])
createServer(async (req, res) => {
  let body = ''; for await (const c of req) body += c
  const u = new URL(req.url, 'http://x')
  const json = o => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(o)) }
  if (u.pathname === '/system_stats') return json({ system: { comfyui_version: '0.3.0' }, devices: [] })
  if (u.pathname === '/object_info') return json(info)
  if (u.pathname === '/prompt' && req.method === 'POST') {
    const id = 'p' + (++n); let outs = ['9']; try { const w = JSON.parse(body).prompt; outs = Object.entries(w).filter(([, x]) => /SaveImage|PreviewImage/.test(x.class_type)).map(([k]) => k) } catch {}
    jobs.set(id, { at: Date.now() + delay, outs })
    let text = ''; try { const w = JSON.parse(body).prompt; text = Object.values(w).filter(x => /TextEncode/.test(x.class_type)).map(x => x.inputs.text).filter(t => typeof t === 'string').join(' || ') } catch {}
    appendFileSync(log, `${new Date().toISOString().slice(11,19)} ${id} ${text.slice(0, 500)}\n`)
    return json({ prompt_id: id, number: n })
  }
  if (u.pathname.startsWith('/history')) {
    const id = u.pathname.split('/')[2]
    if (!id) return json({})
    const job = jobs.get(id)
    if (!job || Date.now() < job.at) return json({})
    return json({ [id]: { status: { completed: true, status_str: 'success' }, outputs: Object.fromEntries(job.outs.map(k => [k, { images: [{ filename: id + '_' + k + '.png', subfolder: '', type: 'output' }] }])) } })
  }
  if (u.pathname === '/view') { res.setHeader('content-type', 'image/png'); return res.end(png) }
  if (u.pathname === '/queue') return json({ queue_running: [], queue_pending: [] })
  res.statusCode = 404; res.end()
}).listen(8188, '127.0.0.1', () => console.log('fake comfy ready'))
