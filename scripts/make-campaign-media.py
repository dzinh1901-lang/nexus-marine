"""Render original vector scenes and a short sound-enabled storyboard. Python/Pillow, Inkscape, FFmpeg required only to regenerate assets."""
from pathlib import Path
from io import BytesIO
import math, random, subprocess
from PIL import Image, ImageDraw, ImageFont
root=Path(__file__).resolve().parents[1]
media=root/'public'/'media'
pilot=(media/'pilot-15.svg').read_text()
defs=pilot.split('<defs>',1)[1].split('</defs>',1)[0]
craft='<g transform="translate(0 18)">'+pilot.split('<g transform="translate(0 18)">',1)[1].split('</g>',1)[0]+'</g>'
W,H=1280,720
base='''<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#355d70"/><stop offset=".74" stop-color="#759093"/><stop offset="1" stop-color="#abc0b3"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#3c5f68"/><stop offset="1" stop-color="#0b2432"/></linearGradient><linearGradient id="island" x2="0" y2="1"><stop stop-color="#344f58"/><stop offset="1" stop-color="#162f3e"/></linearGradient><linearGradient id="ship-side" x2="0" y2="1"><stop stop-color="#546b72"/><stop offset=".5" stop-color="#233d4b"/><stop offset="1" stop-color="#142b38"/></linearGradient><pattern id="plan-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 40V0H40" fill="none" stroke="#a2c6c6" opacity=".18"/></pattern><radialGradient id="halo"><stop stop-color="#d2ddd0" stop-opacity=".56"/><stop offset="1" stop-color="#d2ddd0" stop-opacity="0"/></radialGradient>'''
def sea(seed,horizon):
 rnd=random.Random(seed)
 rows=[]
 for z in range(270):
  p=rnd.random()
  y=horizon+(H-horizon)*p**1.6
  x=rnd.randint(-140,W); length=18+144*p*rnd.random()
  opacity=rnd.uniform(.018,.16)
  color=('#cedfd6' if z%4 else '#071e2d')
  rows.append(f'<path d="M{x} {y:.1f}q{length*.5:.1f} -{p*3:.2f} {length:.1f} 0" fill="none" stroke="{color}" stroke-width="{.5+p*1.8:.1f}" opacity="{opacity:.2f}"/>')
 return ''.join(rows)
def land():
 return '''<path d="M0 319 51 305 118 301 194 263 226 248 279 203 322 217 360 193 393 211 460 220 501 245 539 250 619 298 718 320 802 324H0z" fill="#52717b"/>
 <path d="M0 324 40 313 124 309 185 287 230 274 298 283 358 254 412 259 454 250 491 276 562 282 657 308 738 318 828 330H0z" fill="url(#island)"/>
 <path d="m848 331 57-22 99-5 69-31 27-18 55 12 42-13 83 32v53z" fill="#3a5e66"/>
 <path d="M0 334q310-7 555 0t725-1M45 322q223-10 461 2m447-1q151-8 282 2" fill="none" stroke="#bbcec2" opacity=".25" stroke-width="2"/>
 <path d="M0 172q259-63 505-24t775-21M195 217q387-55 734-19t351-9" fill="none" stroke="#bacccc" stroke-width="31" opacity=".065"/>'''
def svg(scene):
 front=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>{defs}{base}</defs>'
 if scene=='approach':
  return front+f'''<path fill="url(#sky)" d="M0 0h1280v720H0z"/><ellipse cx="975" cy="215" rx="425" ry="305" fill="url(#halo)"/>{land()}<path fill="url(#water)" d="M0 335h1280v385H0z"/>{sea(61,335)}
  <g opacity=".5" stroke="#bfd8d2" fill="none" stroke-linecap="round"><path d="M185 610q334-3 597-82m-449 92q281-8 477-89" stroke-width="4"/><path d="M132 657q402-14 656-117m-585 99q341-15 542-80" stroke-width="1.6"/></g>
  <g transform="translate(423 257) scale(1.05)">{craft}</g><path d="M517 607q32-13 81-9m279-4q78 0 182-3" fill="none" stroke="#c3d9d1" stroke-width="3" opacity=".65"/>
  </svg>'''
 if scene=='alongside':
  ribs=''.join(f'<path d="M{x} 142v224" stroke="#b0c5ba" opacity=".2"/>' for x in range(382,1240,75))
  return front+f'''<path fill="url(#sky)" d="M0 0h1280v720H0z"/>{land()}<path fill="url(#water)" d="M0 335h1280v385H0z"/>{sea(31,335)}
  <path d="M308 117H1280V424L503 389 405 347z" fill="url(#ship-side)" stroke="#7a9a99" stroke-width="2"/><path d="M307 117H1280v35H324z" fill="#a5b6ad"/>{ribs}
  <path d="M404 371 1280 413v30L504 412z" fill="#875047" opacity=".67"/><path d="M381 192h899M409 236h871" stroke="#9aafaa" stroke-width="3" opacity=".48"/>
  <g transform="translate(225 167) scale(1.49)">{craft}</g><path d="M295 686q304-41 681-15m-347 20 426-15" stroke="#b8d2ca" fill="none" opacity=".45" stroke-width="2"/>
  </svg>'''
 return front+f'''<path fill="#102d3b" d="M0 0h1280v720H0z"/><path fill="url(#plan-grid)" d="M0 0h1280v720H0z"/>
 <path d="M105 540h1059M124 195h1035m-53-55v429M223 140v429" fill="none" stroke="#9ac4c4" opacity=".45" stroke-dasharray="9 12"/>
 <g transform="translate(55 101) scale(1.58)">{craft}</g>
 <g stroke="#ffc38c" fill="none" stroke-width="2"><circle cx="697" cy="388" r="19"/><path d="M697 369V278l115-72h88"/><circle cx="586" cy="339" r="19"/><path d="M586 320V205l-116-50h-91"/><circle cx="415" cy="507" r="19"/><path d="M415 526v70l-92 30h-87"/></g>
 <g fill="#dfebdf" font-family="monospace" font-size="17" letter-spacing="2"><text x="907" y="210">BOARDING ZONE</text><text x="181" y="158">WHEELHOUSE</text><text x="53" y="632">SERVICE ACCESS</text><text x="820" y="655">ILLUSTRATIVE / NOT TO SCALE</text></g></svg>'''
scenes=['approach','alongside','detail']
fontdir=Path('/usr/share/fonts/truetype/dejavu')
title=ImageFont.truetype(str(fontdir/'DejaVuSerif.ttf'),46)
small=ImageFont.truetype(str(fontdir/'DejaVuSansMono.ttf'),13)
stills=[]
for scene in scenes:
 f=media/f'pilot-story-{scene}.svg'
 f.write_text(svg(scene))
 png=subprocess.check_output(['inkscape',str(f),'--export-type=png','--export-area-page','--export-filename=-'],stderr=subprocess.DEVNULL)
 im=Image.open(BytesIO(png)).convert('RGB')
 im.save(media/f'pilot-story-{scene}.webp',quality=84,method=6)
 stills.append(im)
labels=['Read the approach.','Design around the transfer.','Look closer at the working deck.']
w,h,fps=960,540,16
overlay=Image.new('RGB',(w,h),(7,19,26))
mask=Image.new('L',(w,h))
mask.putdata([int(222*(1-min(1,x/760))**1.6) for y in range(h) for x in range(w)])
cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{w}x{h}','-framerate',str(fps),'-i','-','-f','lavfi','-i','anoisesrc=color=pink:amplitude=0.04:sample_rate=48000:seed=61','-af','lowpass=f=430,highpass=f=58,afade=t=in:st=0:d=1,afade=t=out:st=14:d=1','-shortest','-c:v','libvpx-vp9','-crf','34','-b:v','0','-cpu-used','4','-c:a','libopus','-b:a','36k',str(media/'pilot-story-film.webm')]
proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for i,art in enumerate(stills):
 for f in range(5*fps):
  t=f/fps; zoom=1.006+0.075*(t/5)
  cut=art.resize((round(w*zoom),round(h*zoom)),Image.Resampling.BILINEAR)
  x=(cut.width-w)//2
  y=(cut.height-h)//2
  canvas=Image.composite(overlay,cut.crop((x,y,x+w,y+h)),mask)
  d=ImageDraw.Draw(canvas)
  d.text((39,38),'NEXUS MARINE  /  1551 PILOT',font=small,fill='#ffcf9e')
  d.text((37,407),labels[i],font=title,fill='#fff8ed')
  d.text((39,495),'ILLUSTRATIVE CONCEPT  /  NOT OPERATIONAL FOOTAGE',font=small,fill='#e0edeb')
  proc.stdin.write(canvas.tobytes())
proc.stdin.close()
if proc.wait():raise SystemExit('Film render failed')

subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(media/'pilot-story-film.webm'),'-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','56k','-movflags','+faststart',str(media/'pilot-story-film.mp4')],check=True)
