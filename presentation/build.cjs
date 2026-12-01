const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const PptxGenJS = require('pptxgenjs');
const { applyTheme } = require(path.join(process.env.PPTX_SKILL_DIR || path.join(os.homedir(), '.agents/skills/pptx'), 'scripts/apply_theme.js'));

const root = path.resolve(__dirname, '..');
const asset = (file) => path.join(root, 'atlan', file);
const plan = fs.readFileSync(path.join(__dirname, 'revised-plan.md'), 'utf8');
const out = path.join(__dirname, 'Atlan Estate Research Report.pptx');
const pres = new PptxGenJS();
pres.layout = 'LAYOUT_WIDE';
pres.title = 'Atlan Estate Research Report';
pres.subject = 'Research on property planning, engineering evidence and simulation';
pres.author = 'Atlan Estate Research';
pres.company = 'ATLAN';
pres.lang = 'en-PH';
const W = 40 / 3;
const theme = {
  name: 'ATLAN', headFontFace: 'Instrument Serif', bodyFontFace: 'IBM Plex Sans',
  colors: { dk1: '080B09', lt1: 'F2EFE8', dk2: '62675E', lt2: 'E6E9DF',
    accent1: '263E32', accent2: '17261E', accent3: 'C9CBC0', accent4: 'C4CABE',
    accent5: '496052', accent6: 'FAF8F3', hlink: '263E32', folHlink: '62675E' },
};
pres.theme = { headFontFace: theme.headFontFace, bodyFontFace: theme.bodyFontFace, lang: 'en-PH' };
const C = pres.SchemeColor, hex = theme.colors;
const ink = C.text1, muted = C.text2, paper = C.background1, forest = C.accent1,
  sage = C.background2, rule = C.accent3, lightMuted = C.accent4;
const ST = pres.ShapeType;
const blocks = [...plan.matchAll(/^## Slide (\d+) \| (.+)$/gm)];
const slideBlocks = plan.split(/^## Slide \d+ \| .+$/m).slice(1);
function rows(n) {
  return slideBlocks[n-1].split('\n').filter(l=>l.startsWith('|') && !/^\|[\s:|-]+\|$/.test(l)).map(l=>l.slice(1,-1).split('|').map(v=>v.trim()));
}
const logo = asset('docs/assets/brand/lockup-white.png');

// Shared title positions, background and page numbers are owned by the layouts.
function layout(title, bg, textColor, { cover = false, conclusion = false } = {}) {
  const titleOpts = cover
    ? { x: .6, y: 2.0, w: 5.38, h: 1.16, fontSize: 68 }
    : { x: .65, y: conclusion ? 1.25 : .60, w: W - 1.3, h: .88, fontSize: conclusion ? 48 : 49 };
  const objects = [ { placeholder: { options: { name: 'title', type: 'title', ...titleOpts, color: textColor, bold: false, align: 'left', margin: 0, valign: 'mid', charSpacing: -.85 }, text: '' } } ];
  if (cover || conclusion) objects.push({ image: { path: logo, x: .58, y: .48, w: 2.05, h: .704, altText: 'ATLAN' } });
  pres.defineSlideMaster({ title, background: { color: bg }, objects,
    ...(cover ? {} : { slideNumber: { x: W - 1.1, y: 7.02, w: .5, h: .23, color: conclusion ? lightMuted : muted, fontSize: 11, align: 'right', margin: 0 } }),
  });
}
layout('Cover', hex.accent2, paper, { cover: true });
layout('Content', hex.lt1, ink);
layout('Chapter', hex.lt2, ink, { chapter: true });
layout('Conclusion', hex.accent2, paper, { conclusion: true });

function text(s, value, x, y, w, h, opts = {}) {
  s.addText(value, { x, y, w, h, fontSize: 17, color: ink, margin: 0, valign: 'mid',
    breakLine: false, isTextBox: true, objectName: value.slice(0, 70).replace(/\n/g, ' '), ...opts });
}
function rect(s, x, y, w, h, fill, border = fill, radius = false) {
  s.addShape(radius ? ST.roundRect : ST.rect, { x, y, w, h, rectRadius: .12,
    fill: { color: fill }, line: { color: border, width: .6 }, objectName: 'Evidence surface' });
}
function line(s, x1, y1, x2, y2, color = forest, end = false, width = 1.4) {
  s.addShape(ST.line, { x: Math.min(x1,x2), y: Math.min(y1,y2), w: Math.abs(x2-x1), h: Math.abs(y2-y1),
    flipH: x2 < x1, flipV: y2 < y1, line: { color, width, ...(end ? { endArrowType: 'triangle' } : {}) }, objectName: 'Flow connector' });
}
function arrow(s, x1, y, x2, color = forest) { line(s,x1,y,x2,y,color,true); }
function image(s, file, x, y, w, h, altText) {
  s.addImage({ path: file, x, y, w, h, altText, objectName: altText });
}
const art = {
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  layers: '<path d="m12 3 10 6-10 6L2 9Z"/><path d="m2 13 10 6 10-6M2 17l10 6 10-6"/>',
  chart: '<path d="M4 3v17h17M8 15l4-5 4 3 5-8"/>',
  save: '<path d="M4 3h14l3 3v15H3V3Z"/><path d="M7 3v6h10V3M7 21v-8h10v8"/>',
  folder: '<path d="M3 6V4h7l2 3h9v14H3Z"/>',
  building: '<path d="M4 21V4h11v17m0-11h5v11M2 21h20M8 8h3M8 12h3M8 16h3"/>',
  home: '<path d="m3 10 9-8 9 8v11H3Z"/><path d="M9 21v-8h6v8"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  cursor: '<path d="m5 3 15 10-8 1-4 7Z"/>',
  settings: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.6"/><circle cx="15" cy="17" r="2.6"/>',
  doc: '<path d="M5 2h10l4 4v16H5ZM15 2v5h4M8 11h8M8 15h8M8 19h5"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  terrain: '<path d="M2 20 9 7l4 7 3-4 6 10ZM7 11l2 3 2-3"/>',
  utility: '<path d="m13 2-8 12h6l-1 8 9-12h-6Z"/>',
  satellite: '<path d="m9 9 6 6m-8-3 5-5 5 5-5 5ZM2 7l5-5 4 4-5 5Zm11 11 5-5 4 4-5 5ZM16 3a5 5 0 0 1 5 5"/>',
  cloud: '<path d="M5 17a4 4 0 0 1 0-8 6 6 0 0 1 11-2 5 5 0 0 1 2 10ZM8 20l-1 2m6-2-1 2m6-2-1 2"/>',
  map: '<path d="m3 5 6-3 6 3 6-3v17l-6 3-6-3-6 3ZM9 2v17M15 5v17"/>',
  compare: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M12 4v16M6 9h3m6 0h3M6 14h3m6 0h3"/>',
  network: '<circle cx="12" cy="4" r="2.5"/><circle cx="4" cy="19" r="2.5"/><circle cx="20" cy="19" r="2.5"/><path d="m11 7-6 9m8-9 6 9M7 19h10"/>',
  city: '<path d="M3 21V10h6V3h6v9h6v9ZM6 13v2m0 2v2m6-13v2m0 3v2m0 3v2m6-3v2"/>',
};
const iconCache = new Map();
function raster(svg, width = 320) {
  const result = spawnSync('magick', ['-background','none','svg:-','-resize',`${width}x${width}`,'png32:-'], { input: svg, maxBuffer: 16*1024*1024 });
  if (result.status !== 0) throw new Error(result.stderr.toString());
  return 'image/png;base64,' + result.stdout.toString('base64');
}
function icon(s, name, x, y, size, color = hex.accent1) {
  const key = `${name}-${color}`;
  if (!iconCache.has(key)) {
    if (!art[name]) throw new Error(`Unknown icon ${name}`);
    iconCache.set(key, raster(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 24 24" fill="none" stroke="#${color}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${art[name]}</svg>`));
  }
  s.addImage({ data: iconCache.get(key), x,y,w:size,h:size,altText: `${name} icon`,objectName: `${name} icon` });
}
function iconLabel(s, name, label, cx, y, width, size = .65, opts = {}) {
  icon(s,name,cx-size/2,y,size,opts.iconColor || hex.accent1);
  text(s,label,cx-width/2,y+size+.15,width,opts.labelH || .48,{ fontSize: opts.fontSize || 17, align: 'center',color: opts.color || ink, bold: opts.bold || false });
}
function noteFor(n) {
  const body = slideBlocks[n-1];
  if (!body || !body.includes('### Notes')) throw new Error(`Missing notes for slide ${n}`);
  return body.split('### Notes')[1].trim();
}
function slide(n, master = 'Content') {
  const body = slideBlocks[n-1], title = body.match(/^### Heading\n(.+)$/m)[1];
  const sectionTitle = blocks[n-1][2];
  if (n===1 || blocks[n-2][2]!==sectionTitle) pres.addSection({title:sectionTitle});
  const s = pres.addSlide({ masterName: master, sectionTitle });
  s.addText(title, { placeholder: 'title', objectName: 'Slide heading' });
  s.addNotes(noteFor(n));
  return s;
}
function chartOptions(x,y,w,h, title, colors, max, unit, extra = {}) {
  return { x,y,w,h, title, showTitle: true, titleFontSize: 15, titleFontFace: '+mn-lt', titleColor: hex.dk1, titleBold: true,
    showLegend: false, showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 12, dataLabelFontFace: '+mn-lt',
    dataLabelColor: hex.dk1, dataLabelFormatCode: '0', chartColors: colors, showCatName: false,
    catAxisLabelFontSize: 12, catAxisLabelFontFace: '+mn-lt', catAxisLabelColor: hex.dk1,
    valAxisLabelFontSize: 12, valAxisLabelFontFace: '+mn-lt', valAxisLabelColor: hex.dk2,
    catAxisLineShow: false, valAxisLineShow: false, catAxisMajorTickMark: 'none', valAxisMajorTickMark: 'none',
    catGridLine: { style: 'none' }, valGridLine: { color: hex.accent3, size: .5 },
    valAxisMinVal: 0, valAxisMaxVal: max, valAxisMajorUnit: unit, valAxisLabelFormatCode:'0',
    barDir: 'col', barGrouping: 'clustered', barGapWidthPct: 65,
    chartArea: { fill: { color: hex.lt1, transparency: 100 }, border: { color: hex.lt1, transparency: 100 } },
    plotArea: { fill: { color: hex.lt1, transparency: 100 }, border: { color: hex.lt1, transparency: 100 } },
    ...extra,
  };
}

// Native editable text rows share a geometry and remain deliberately sparse.
function matrix(s, data, {x=.65,y=1.75,widths=[3.55,7.0],rowH=.88,fontSize=19,darkMode=false,icons=[]}={}) {
  const [header,...body]=data, fg=darkMode?paper:ink, secondary=darkMode?lightMuted:muted, divider=darkMode?C.accent5:rule;
  const starts=widths.map((_,i)=>x+widths.slice(0,i).reduce((a,b)=>a+b,0));
  const w=widths.reduce((a,b)=>a+b,0);
  header.forEach((h,i)=>text(s,h,starts[i]+.08,y,widths[i]-.22,.38,{fontSize:15,bold:true,color:secondary}));
  line(s,x,y+.49,x+w,y+.49,divider,false,.9);
  body.forEach((row,r)=>{
    const yy=y+.55+r*rowH;
    row.forEach((v,i)=>{
      const ic=i===0&&icons[r]; const offset=ic?.58:.08;
      if(ic)icon(s,ic,starts[i]+.07,yy+rowH/2-.2,.4,darkMode?hex.lt1:hex.accent1);
      text(s,v,starts[i]+offset,yy+.06,widths[i]-offset-.16,rowH-.12,{fontSize,bold:i===0,color:fg});
    });
    if(r<body.length-1)line(s,x,yy+rowH,x+w,yy+rowH,divider,false,.55);
  });
}
function illustration(s, iconNames, x=11.30, y=2.36) {
  const n=iconNames.length;
  rect(s,x-.20,y-.32,1.52,4.26,sage,sage,true);
  iconNames.forEach((name,i)=>icon(s,name,x+.10,y+(n===1?1.03:i*(2.80/(n-1))),.92));
}
function topic(n,icons,master='Content') {
  const s=slide(n,master);
  matrix(s,rows(n),{widths:[3.48,6.75],rowH:.87,fontSize:18.5,y:1.80});
  illustration(s,icons);
}
function question(s, q) {
  text(s,q,.65,1.63,12.0,.51,{fontSize:25,color:forest});
}
function rowItem(s,ic,title,desc,x,y,w) {
  icon(s,ic,x,y+.08,.55);
  text(s,title,x+.76,y,w-.76,.42,{fontSize:20,bold:true});
  text(s,desc,x+.76,y+.48,w-.76,.57,{fontSize:17,color:muted});
}

// 01. Research is the starting point, rather than comparison to the existing POC.
{
  const s=slide(1,'Cover');
  text(s,'Research on property planning\nand simulation',.65,3.42,5.20,1.00,{color:paper,fontSize:27});
  text(s,'Site evidence, engineering methods\nand development decisions',.65,5.15,5.12,.90,{color:lightMuted,fontSize:20});
  text(s,'Research repository',.65,6.19,5.2,.24,{fontSize:13,color:lightMuted});
  rect(s,.65,6.48,5.32,.49,sage,sage,true);
  text(s,'github.com/Axon-Enjin/atlan-estate-research',.81,6.52,5.0,.36,{fontSize:15,bold:true,color:ink,hyperlink:{url:'https://github.com/Axon-Enjin/atlan-estate-research'}});
  image(s,asset('web/public/marketing/context.png'),6.12,.82,6.57,6.57*460/600,'Capas geographic context from Sentinel and mapped OSM footprints');
  text(s,'Geographic context in Capas, Tarlac',6.12,6.01,6.57,.32,{color:paper,fontSize:16});
  text(s,'Contains modified Copernicus Sentinel data 2026\n© OpenStreetMap contributors (ODbL)',6.12,6.45,6.57,.48,{color:lightMuted,fontSize:12});
}
// 02. The requested progression is a capability roadmap, not game-engine commitments.
{
  const s=slide(2);
  const data=rows(2).slice(1), icons=['home','network','city'];
  data.forEach(([title,desc,analogy],i)=>{
    const x=.65+i*4.17;
    if(i===2)rect(s,x-.05,1.84,3.88,4.84,forest,forest,true);
    const active=i===2, fg=active?paper:ink, secondary=active?lightMuted:muted;
    icon(s,icons[i],x+.30,2.18,1.13,active?hex.lt1:hex.accent1);
    text(s,`Stage ${i+1}`,x+.23,3.52,3.40,.35,{fontSize:16,color:secondary});
    text(s,title,x+.23,3.94,3.38,1.07,{fontSize:29,fontFace:'+mj-lt',color:fg,valign:'top'});
    text(s,analogy,x+.23,5.00,3.37,.46,{fontSize:18,bold:true,color:fg});
    text(s,desc,x+.23,5.55,3.37,.90,{fontSize:17,color:secondary,valign:'top'});
    if(i<2)arrow(s,x+3.42,2.76,x+4.00);
  });
}
// 03. Retain the original five evidence categories and conceptual layer stack.
{
  const s=slide(3);
  const isometric=`<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="1100" viewBox="0 0 400 400" fill="none" stroke="#263E32" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <g fill="#E6E9DF" stroke="#496052"><path d="M28 320 200 255 370 320 200 386Z"/><path d="m28 260 172-65 170 65-170 66Z"/><path d="m28 200 172-65 170 65-170 66Z"/><path d="m28 140 172-65 170 65-170 66Z"/><path d="m28 80 172-65 170 65-170 66Z"/></g>
    <path d="m98 318 102-39 104 39-104 39Z" stroke-dasharray="5 5"/>
    <g stroke="#496052"><path d="m75 260 48-18 37 6 35-13 48 9 60-23m-179 61 43-20 47 4 39-11 47 10m-123 31 47-17 39 3 60-23"/></g>
    <g stroke="#62675E"><path d="m102 172 130 48m-92-63 130 48m-90-64 130 48" stroke-dasharray="5 5"/><path d="m85 214 115-43 115 43"/></g>
    <g fill="#F2EFE8"><path d="m106 139 38-14 34 13-38 14Zm0 0v24l34 13v-24m0 24 38-14v-24M224 130l38-14 34 13-38 14Zm0 0v24l34 13v-24m0 24 38-14v-24"/></g>
    <path d="m151 55 48-19 55 21v42l-48 19-55-21Z" fill="#F2EFE8"/><path d="m151 55 55 21 48-19m-48 19v42m-43-49 29 11m-29 1 29 11m-29 1 29 11"/>
  </svg>`;
  s.addImage({data:raster(isometric,1100),x:.73,y:1.65,w:4.9,h:4.9,altText:'Conceptual stack of boundary, ground, constraints, design and quantities',objectName:'Conceptual evidence layers'});
  const icons=['doc','terrain','layers','utility','building'];
  rows(3).slice(1).forEach(([a,b],i)=>{
    const y=1.74+i*.98;
    icon(s,icons[i],5.93,y+.08,.55);
    text(s,a,6.70,y,5.87,.38,{fontSize:20,bold:true});
    text(s,b,6.70,y+.43,5.87,.39,{fontSize:17,color:muted});
    if(i<4)line(s,6.70,y+.91,12.57,y+.91,rule,false,.65);
  });
}
// 04-11. Each civil-engineering / other research topic gets its own source matrix.
topic(4,['cloud','terrain','network'],'Chapter');
topic(5,['terrain','pin','layers']);
topic(6,['utility','network','cloud']);
topic(7,['doc','map','check']);
topic(8,['satellite','layers','map']);
topic(9,['doc','building','compare']);
topic(10,['doc','chart','compare']);
topic(11,['pin','network','chart']);

// 12. The four requested providers remain candidates or optional capabilities.
{
  const s=slide(12);
  matrix(s,rows(12),{widths:[2.74,4.25,5.12],rowH:1.05,fontSize:19,y:1.84,icons:['map','layers','cloud','pin']});
  text(s,'Verify coverage, licensing and commercial use before adoption.',.73,6.73,11.7,.36,{fontSize:16,color:muted});
}
// 13. Actual retained sample imagery, not a claimed Google or Microsoft capture.
{
  const s=slide(13);
  const ndvi=JSON.parse(fs.readFileSync(asset('web/public/geodata/capas/rasters.json'),'utf8')).ndvi;
  const colorStops=[[0,[147,116,91]],[.5,[236,228,192]],[1,[38,78,49]]];
  const buf=Buffer.alloc(ndvi.width*ndvi.height*4);
  ndvi.values.forEach((v,i)=>{
    if(v===null||!Number.isFinite(v)){buf[i*4+3]=0;return;}
    const t=Math.max(0,Math.min(1,(v*ndvi.scale+1)/2)), k=t<.5?0:1, z=(t-colorStops[k][0])/(colorStops[k+1][0]-colorStops[k][0]);
    for(let c=0;c<3;c++)buf[i*4+c]=Math.round(colorStops[k][1][c]+z*(colorStops[k+1][1][c]-colorStops[k][1][c]));
    buf[i*4+3]=255;
  });
  const rendered=spawnSync('magick',['-size',`${ndvi.width}x${ndvi.height}`,'-depth','8','rgba:-','-filter','point','-resize','800x','png32:-'],{input:buf,maxBuffer:16*1024*1024});
  if(rendered.status!==0)throw Error(rendered.stderr.toString());
  const x=[.65,4.80,8.95], ww=3.73, yy=2.10;
  const labels=['Sentinel-2 / Earth Search','Sentinel-2 NDVI','OpenStreetMap context'];
  const desc=['10 m optical imagery','Vegetation index','Mapped roads and building outlines'];
  labels.forEach((label,i)=>{text(s,label,x[i],1.69,ww,.34,{fontSize:20,bold:true});text(s,desc[i],x[i],i===1?6.31:6.08,ww,.42,{fontSize:17,color:muted,valign:'top'});});
  image(s,asset('web/public/geodata/capas/sentinel.png'),x[0],yy,ww,ww*223/231,'Retained Sentinel true-color image');
  s.addImage({data:'image/png;base64,'+rendered.stdout.toString('base64'),x:x[1],y:yy,w:ww,h:ww*223/231,altText:'Color preview of retained Sentinel-derived NDVI',objectName:'Retained NDVI'});
  const contextCrop=spawnSync('magick',[asset('web/public/marketing/context.png'),'-gravity','West','-crop','476x460+0+0','+repage','png32:-'],{maxBuffer:16*1024*1024});
  if(contextCrop.status!==0)throw Error(contextCrop.stderr.toString());
  s.addImage({data:'image/png;base64,'+contextCrop.stdout.toString('base64'),x:x[2],y:yy,w:ww,h:ww*460/476,altText:'Cropped retained Sentinel imagery with OpenStreetMap context',objectName:'Mapped context'});
  // Legend matches the interpolation of the displayed vegetation index.
  const colors=['93745B','C0AC8E','ECE4C0','899978','264E31'];
  colors.forEach((c,i)=>rect(s,x[1]+i*.68,5.85,.68,.14,c));
  text(s,'−1',x[1],6.02,1,.22,{fontSize:12,color:muted});
  text(s,'+1',x[1]+2.42,6.02,.98,.22,{fontSize:12,color:muted,align:'right'});
  text(s,'Contains modified Copernicus Sentinel data 2026 · © OpenStreetMap contributors (ODbL)',.65,6.79,12.0,.30,{fontSize:12,color:muted});
}
// 14. Show research evidence, not current POC metrics.
{
  const s=slide(14);
  const data=rows(14).slice(1), labels=data.map(r=>r[0]);
  const cols=[hex.accent1,'809582',hex.accent5];
  s.addChart(pres.ChartType.bar,[{name:'Median DSM (m)',labels,values:data.map(r=>Number(r[1]))}],chartOptions(.66,1.90,5.91,4.73,'Median surface elevation (m)',cols,350,70,{dataLabelFormatCode:'0.0',titleFontSize:18,dataLabelFontSize:15,catAxisLabelFontSize:15}));
  s.addChart(pres.ChartType.bar,[{name:'Mapped hazard area (%)',labels,values:data.map(r=>Number(r[2]))}],chartOptions(6.76,1.90,5.91,4.73,'100-year mapped hazard area (%)',cols,50,10,{dataLabelFormatCode:'0.0',titleFontSize:18,dataLabelFontSize:15,catAxisLabelFontSize:15}));
  text(s,'Historical municipal evidence with incomplete flood coverage; not parcel-level risk.',.70,6.80,11.95,.33,{fontSize:16,color:muted});
}
// 15-16. Proposed workflow hypotheses, with role and actual evidence handoffs.
function workflow(n,icons) {
  const s=slide(n,n===15?'Chapter':'Content'), data=rows(n).slice(1);
  text(s,'Proposed workflow to validate with customers',.65,1.64,12,.40,{fontSize:19,color:muted});
  const step=12.05/data.length;
  data.forEach(([stepName,role,detail],i)=>{
    const x=.65+i*step;
    icon(s,icons[i],x+.15,2.38,.83);
    if(i<data.length-1)arrow(s,x+1.19,2.79,x+step-.13);
    text(s,stepName,x+.12,3.41,step-.25,.47,{fontFace:'+mj-lt',fontSize:31});
    text(s,role,x+.12,4.07,step-.28,.77,{fontSize:18,bold:true,valign:'top'});
    text(s,detail,x+.12,5.00,step-.27,1.40,{fontSize:17,color:muted,valign:'top'});
  });
}
workflow(15,['doc','pin','terrain','home']);
workflow(16,['utility','doc','chart','check','city']);

// 17. Descriptive: authoritative geometry and regional context are separate inputs.
{
  const s=slide(17,'Chapter');question(s,'What exists on the property?');
  const inputs=[['pin','Parcel and survey'],['map','Geographic context'],['layers','Rules and hazards']];
  inputs.forEach(([ic,label],i)=>{const y=2.43+i*1.10;icon(s,ic,.84,y,.60);text(s,label,1.63,y,3.06,.60,{fontSize:19,bold:true});line(s,4.61,y+.30,5.22,y+.30);});
  line(s,5.22,2.73,5.22,4.93);arrow(s,5.22,3.83,5.85);
  iconLabel(s,'layers','GIS overlay',6.60,3.23,2.2,1.14,{fontSize:21,bold:true});
  text(s,'Area, slope, intersection\nand distance',5.31,5.15,2.59,.77,{fontSize:17,color:muted,align:'center'});
  arrow(s,7.87,3.83,8.55);
  rect(s,8.74,2.42,3.92,3.80,forest,forest,true);
  text(s,'Property evidence',9.02,2.77,3.25,.42,{fontSize:22,bold:true,color:paper});
  const out=['Site inventory','Developable envelope','Hazard and source coverage'];
  out.forEach((v,i)=>text(s,v,9.03,3.48+i*.72,3.23,.57,{fontSize:19,color:paper}));
}
// 18. Diagnostic: explain quantities and restrictions, rather than inventing causality.
{
  const s=slide(18);question(s,'Why is a site or layout constrained or costly?');
  const branches=[['terrain','Survey and proposed grades','Cut and fill quantities'],['layers','Parcel and reviewed rules','Restricted area and conflicts']];
  branches.forEach(([ic,a,b],i)=>{
    const y=2.55+i*1.70;
    icon(s,ic,.80,y+.13,.83);text(s,a,1.84,y,3.35,.78,{fontSize:21,bold:true});arrow(s,5.18,y+.45,5.86);
    text(s,b,6.02,y,3.12,.78,{fontSize:21,color:forest,bold:true});
    line(s,9.21,y+.45,9.61,y+.45);
  });
  line(s,9.61,3.00,9.61,4.70);arrow(s,9.61,3.85,10.07);
  rect(s,10.19,2.74,2.43,2.75,sage,sage,true);
  icon(s,'chart',10.93,3.04,.81);
  text(s,'Cost and constraint drivers',10.41,4.02,1.98,1.05,{fontSize:19,bold:true,align:'center'});
  text(s,'Quantity × unit rate',1.85,6.12,5.10,.47,{fontFace:'+mj-lt',fontSize:30,color:forest});
  text(s,'Compare the contribution of each item and restriction.',6.02,6.10,6.33,.57,{fontSize:18,color:muted});
}
// 19. Numerical illustration is a documented test case, not fictional site evidence.
{
  const s=slide(19);question(s,'What changes under a proposed design?');
  const d=rows(19).slice(1);
  s.addChart(pres.ChartType.bar,[
    {name:'Cut',labels:d.map(r=>r[0]),values:d.map(r=>Number(r[1]))},
    {name:'Fill',labels:d.map(r=>r[0]),values:d.map(r=>Number(r[2]))},
  ],chartOptions(.65,2.30,6.72,4.04,'Earthwork volume (m³)',['263E32','A0B19A'],12000,3000,{titleFontSize:18,dataLabelFormatCode:'#,##0',valAxisLabelFormatCode:'#,##0',showLegend:true,legendPos:'b',legendFontSize:14,legendFontFace:'+mn-lt',barGapWidthPct:74,catAxisLabelFontSize:14}));
  text(s,'Numerical check on a 100 m × 100 m surface, not a real site.',.76,6.48,6.52,.49,{fontSize:15,color:muted});
  rowItem(s,'terrain','Survey and design surfaces','Calculate cut and fill',7.75,2.35,4.88);
  line(s,8.02,3.35,8.02,3.74,forest,true);
  rowItem(s,'doc','Reviewed quantities and rates','Estimate scoped construction cost',7.75,3.89,4.88);
  line(s,8.02,4.89,8.02,5.28,forest,true);
  rowItem(s,'chart','Sensitivity and outcomes','Runoff and cash flow when inputs are reviewed',7.75,5.45,4.88);
}
// 20. Compare feasible options; missing evidence never becomes a favorable score.
{
  const s=slide(20);question(s,'Which design should advance?');
  iconLabel(s,'pin','Same property and program',1.93,2.79,2.53,.82,{fontSize:18,labelH:.86});
  arrow(s,2.66,3.20,3.29);
  iconLabel(s,'compare','Two reviewed alternatives',4.16,2.79,2.50,.82,{fontSize:18,labelH:.86});
  arrow(s,4.95,3.20,5.60);
  iconLabel(s,'layers','Check constraints',6.45,2.79,2.40,.82,{fontSize:18});
  line(s,7.21,3.20,7.76,3.20);line(s,7.76,3.20,7.76,2.74);arrow(s,7.76,2.74,8.35);
  line(s,7.76,3.20,7.76,5.26);arrow(s,7.76,5.26,8.35);
  rect(s,8.55,2.32,4.10,1.89,forest,forest,true);
  text(s,'Compare admissible designs',8.79,2.52,3.66,.47,{fontSize:20,bold:true,color:paper});
  text(s,'Developable area, earthworks,\nconcept cost and sensitivity',8.79,3.18,3.66,.80,{fontSize:17,color:paper});
  rect(s,8.55,4.72,4.10,1.51,sage,sage,true);
  text(s,'Hold for review',8.79,4.94,3.66,.40,{fontSize:20,bold:true,color:ink});
  text(s,'Unknown or conflicting hard constraints',8.79,5.45,3.66,.50,{fontSize:17,color:muted});
  text(s,'The developer and specialists decide whether to advance.',.76,6.70,11.8,.35,{fontSize:18,color:muted});
}
// 21. Explain the research recommendation for method selection and AI.
{
  const s=slide(21);
  matrix(s,rows(21),{widths:[3.50,4.13,4.47],rowH:.87,fontSize:18,y:1.80,icons:['layers','network','chart','compare','search']});
}
// 22. Cross-aspect analytical capabilities, not completed simulations.
{
  const s=slide(22);
  text(s,'Proposed analytical capabilities',.73,1.58,11.9,.38,{fontSize:19,color:muted});
  matrix(s,rows(22),{widths:[2.10,2.43,2.43,2.44,2.65],rowH:.85,fontSize:18,y:2.12});
}
// 23. An incremental proposed architecture; no internal mechanics in subheaders.
{
  const s=slide(23,'Chapter'), d=rows(23).slice(1), icons=['folder','map','chart','compare'];
  s.addImage({data:raster(fs.readFileSync(asset('web/src/app/icon.svg'),'utf8')),x:11.81,y:.63,w:.68,h:.68,altText:'ATLAN mark',objectName:'ATLAN mark'});
  d.forEach(([layer,keep,add],i)=>{
    const x=.64+i*3.13;
    icon(s,icons[i],x+.20,1.89,.85);
    if(i<3)arrow(s,x+1.25,2.31,x+2.84);
    text(s,layer,x+.12,2.87,2.88,.53,{fontFace:'+mj-lt',fontSize:30});
    text(s,'Retain',x+.12,3.64,2.86,.30,{fontSize:15,bold:true,color:muted});
    text(s,keep,x+.12,4.02,2.86,.88,{fontSize:17,valign:'top'});
    line(s,x+.12,4.95,x+2.94,4.95,rule,false,.7);
    text(s,'Proposed additions',x+.12,5.10,2.86,.32,{fontSize:15,bold:true,color:forest});
    text(s,add,x+.12,5.46,2.85,1.22,{fontSize:16.5,color:forest,valign:'top'});
  });
  text(s,'Keep Next.js, React, TypeScript, PostgreSQL, Cesium, MapLibre and SVG.',.76,6.79,11.88,.28,{fontSize:15,color:muted});
}
// 24. Research status is not implementation or validation progress.
{
  const s=slide(24);
  [['44','Requirements'],['151','Source records'],['15','Acceptance criteria']].forEach(([value,label],i)=>{
    const x=.70+i*4.20;
    text(s,value,x,1.62,1.15,.78,{fontFace:'+mj-lt',fontSize:52,color:forest});
    text(s,label,x+1.30,1.72,2.70,.58,{fontSize:19,bold:true});
  });
  const d=rows(24).slice(1).reverse();
  s.addChart(pres.ChartType.bar,[{name:'Requirements',labels:d.map(r=>r[0]),values:d.map(r=>Number(r[1]))}],chartOptions(.64,2.61,7.49,4.14,'Research status',['AAB3A7',hex.dk2,'809582',hex.accent1],44,11,{barDir:'bar',barGapWidthPct:72,catAxisLabelFontSize:14,valAxisLabelFontSize:12,dataLabelFontSize:14,titleFontSize:18,layout:{x:.46,y:.14,w:.49,h:.78}}));
  const gaps=[['folder','Site evidence','Authorized property, survey, design and local costs'],['search','Engineering validation','Independent quantities and constraint review'],['pin','Customer workflow','Interviews and real project observation']];
  gaps.forEach(([ic,title,desc],i)=>rowItem(s,ic,title,desc,8.40,2.78+i*1.25,4.24));
}
// 25. Count mapped research rows, not estimated coverage percentages.
{
  const s=slide(25), d=rows(25).slice(1).reverse();
  s.addChart(pres.ChartType.bar,[
    {name:'Open or deferred',labels:d.map(r=>r[0]),values:d.map(r=>Number(r[1]))},
    {name:'Desk resolved',labels:d.map(r=>r[0]),values:d.map(r=>Number(r[2]))},
  ],chartOptions(.65,1.83,7.20,4.77,'Linked research requirements',['809582','C9CBC0'],20,5,{
    barDir:'bar',barGrouping:'stacked',barGapWidthPct:65,showLegend:true,legendPos:'b',legendFontSize:13,
    legendFontFace:'+mn-lt',titleFontSize:18,catAxisLabelFontSize:15,dataLabelFontSize:14,
    dataLabelPosition:'ctr',dataLabelFormatCode:'0;-0;;',layout:{x:.27,y:.14,w:.66,h:.67},
  }));
  text(s,'Selected register rows may overlap across aspects.',.75,6.69,7.12,.31,{fontSize:14,color:muted});
  text(s,'Russel’s research priorities',8.18,1.82,4.48,.44,{fontFace:'+mj-lt',fontSize:29});
  const gaps=[
    ['network','Behavioral','Travel and occupancy behavior'],
    ['home','Societal','Affordability and access to services'],
    ['terrain','Ecological','Habitats, biodiversity and impact'],
  ];
  gaps.forEach(([ic,title,desc],i)=>rowItem(s,ic,title,desc,8.18,2.52+i*1.17,4.46));
  text(s,'Environmental and economic research needs site evidence and validation.',8.18,6.20,4.42,.73,{fontSize:16,color:muted,valign:'top'});
}
// 26-27. Named work packages with examples that can be handed to the team.
function teamAssignments(n) {
  const s=slide(n,'Conclusion');
  const [headers,...body]=rows(n);
  const x=[.72,3.26,8.33], widths=[2.35,4.85,4.30], top=2.18, rowH=1.40;
  headers.forEach((header,i)=>text(s,header,x[i],top,widths[i],.36,{fontSize:15,bold:true,color:lightMuted}));
  line(s,.65,top+.46,12.68,top+.46,C.accent5,false,.9);
  body.forEach(([owner,tasks,deliverables],i)=>{
    const y=top+.56+i*rowH;
    const [name,role]=owner.split(' · ');
    text(s,name,x[0],y+.03,widths[0],.44,{fontFace:'+mj-lt',fontSize:30,color:paper});
    text(s,role,x[0],y+.53,widths[0],.58,{fontSize:16,color:lightMuted,valign:'top'});
    text(s,tasks.split('; ').join('\n'),x[1],y+.04,widths[1],rowH-.12,{fontSize:17,color:paper,valign:'top'});
    text(s,deliverables.split('; ').join('\n'),x[2],y+.04,widths[2],rowH-.12,{fontSize:17,color:paper,valign:'top'});
    if(i<body.length-1)line(s,.65,y+rowH-.03,12.68,y+rowH-.03,C.accent5,false,.55);
  });
}
teamAssignments(26);
teamAssignments(27);

(async () => {
  await pres.writeFile({fileName:out});
  await applyTheme(out, theme);
  console.log(out);
})().catch(e=>{console.error(e);process.exitCode=1;});
