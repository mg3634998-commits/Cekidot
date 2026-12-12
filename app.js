(function(){
  var bootStarted=performance.now();
  var PW=480, PH=360, PAD=36, GAP=20, FOOT=120;
  var LAYOUTS={strip4:{n:4,cols:1},strip3:{n:3,cols:1},grid4:{n:4,cols:2}};
  var FRAMES=[
    {id:'green',name:'Hijau',bg:'#2c4033',fg:'#eef0dc'},
    {id:'cream',name:'Krem',bg:'#f1e6d3',fg:'#4a1410'},
    {id:'sage',name:'Sage',bg:'#a9b99a',fg:'#23301f'},
    {id:'blush',name:'Blush',bg:'#f0b8b0',fg:'#5a1a14'},
    {id:'ink',name:'Hitam',bg:'#16130f',fg:'#e9dfcf'},
    {id:'white',name:'Putih',bg:'#ffffff',fg:'#222222'}
  ];
  var TEMPLATES=[
    {id:'oursong',name:'Our Song',desc:'Bingkai mutiara dan pemutar musik mawar'},
    {id:'loveletter',name:'Love Letter',desc:'Garis airmail dan aksen prangko'},
    {id:'classicsbar',name:'Classics Bar',desc:'Cetak arsip dengan margin samping'},
    {id:'doodle',name:'Doodle & QR',desc:'Lencana tinta dan aksen kotak grafis'},
    {id:'polka',name:'Polka Script',desc:'Kertas polkadot dan aksen kaligrafi'},
    {id:'velvet',name:'Velvet Poster',desc:'Bingkai slide dan judul dramatis'},
    {id:'duet',name:'Pose Duet',desc:'Foto berdampingan dalam satu strip'},
    {id:'twin',name:'Twin 4×2 Sheet',desc:'Dua cetakan untuk dipisahkan'},
    {id:'diecut',name:'Die-Cut (a–e)',desc:'Bingkai organik dan tinta warna'},
    {id:'popcircle',name:'Pop Circle',desc:'Bingkai bulat dan aksen potongan'},
    {id:'groovy',name:'Groovy Booth',desc:'Footer retro dengan garis bergelombang'},
    {id:'sketch',name:'Sketch Booth',desc:'Bingkai tinta bergaya gambar tangan'},
    {id:'line',name:'Maroon Line',desc:'Garis krem dan hati di atas beludru'},
    {id:'ticket',name:'Theater Ticket',desc:'Tiket masuk dengan barcode'},
    {id:'music',name:'Now Playing',desc:'Bingkai mutiara dan pemutar musik'},
    {id:'sticker',name:'Sticker Pop',desc:'Stiker Y2K biru kobalt dan merah ceri'},
    {id:'wave',name:'Wave Checker',desc:'Kotak bergelombang, halftone, dan bintang'},
    {id:'scrapbook',name:'Denim Scrapbook',desc:'Denim, renda, dan pin dekoratif'}
  ];
  var TEMPLATE_PALETTES={
    line:{bg:'#48131a',fg:'#f4e6d2',accent:'#e8d2b2'},
    music:{bg:'#42131b',fg:'#f5eadd',accent:'#edc4cc'},
    ticket:{bg:'#f5e9d4',fg:'#4d1720',accent:'#aa3440'},
    sticker:{bg:'#fffaf2',fg:'#183d82',accent:'#f2335b'},
    scrapbook:{bg:'#244f7b',fg:'#f2e8d7',accent:'#f1c142'},
    oursong:{bg:'#482438',fg:'#fbecdf',accent:'#e9a1ae'},
    loveletter:{bg:'#fff3df',fg:'#49324b',accent:'#c94748'},
    classicsbar:{bg:'#201d1b',fg:'#eee7d9',accent:'#b89a67'},
    doodle:{bg:'#f3eee1',fg:'#242326',accent:'#c7dc69'},
    polka:{bg:'#f6ead8',fg:'#5a3148',accent:'#d87f91'},
    velvet:{bg:'#3b171b',fg:'#fff0cc',accent:'#d8aa58'},
    duet:{bg:'#242326',fg:'#f5ead8',accent:'#c8b07b'},
    twin:{bg:'#242326',fg:'#f5ead8',accent:'#d8aa58'},
    diecut:{bg:'#f3f5e9',fg:'#3c5344',accent:'#e98845'},
    popcircle:{bg:'#c93236',fg:'#fff4e8',accent:'#f5b54d'},
    groovy:{bg:'#2a2022',fg:'#f7e9d1',accent:'#e8794f'},
    sketch:{bg:'#f7f4e9',fg:'#282a2c',accent:'#718294'},
    wave:{bg:'#deebf2',fg:'#244e64',accent:'#e38568'}
  };
  var FILTERS=[
    {id:'normal',name:'Natural',css:'none',sw:'linear-gradient(135deg,#e8a590,#a8554a)'},
    {id:'film',name:'Vintage',css:'sepia(.25) saturate(.9) contrast(.95) brightness(1.05)',sw:'linear-gradient(135deg,#e6c79a,#7d5a3c)'},
    {id:'mono',name:'B&W',css:'grayscale(1) contrast(1.1)',sw:'linear-gradient(135deg,#c4c4c4,#444)'},
    {id:'warm',name:'Hangat',css:'sepia(.35) saturate(1.3) brightness(1.03)',sw:'linear-gradient(135deg,#f0a070,#b8502f)'},
    {id:'flash',name:'Flash',css:'brightness(1.15) contrast(1.1) saturate(.85) hue-rotate(-8deg)',sw:'linear-gradient(135deg,#d6ece8,#6e9c98)'},
    {id:'sepia',name:'Sepia',css:'sepia(.85)',sw:'linear-gradient(135deg,#d9b88a,#6b4a2a)'},
    {id:'vivid',name:'Vivid',css:'saturate(1.5) contrast(1.05)',sw:'linear-gradient(135deg,#ff7a7a,#3aa0ff)'}
  ];
  var BACKDROPS=[
    {id:'original',name:'Polos'},
    {id:'dots',name:'Bintik',bg:'#f6efe3',fg:'#2c4033',ink:'#e3a8a0',pattern:'dots'},
    {id:'stripes',name:'Garis',bg:'#f2e8d5',fg:'#3a2a1f',ink:'#e2cfae',pattern:'stripes'},
    {id:'checker',name:'Kotak',bg:'#fff6d6',fg:'#3a2c06',ink:'#f2c14e',pattern:'checker'},
    {id:'curtain',name:'Tirai',bg:'#6a1a1a',fg:'#f3d9c4',pattern:'curtain'},
    {id:'satinpink',name:'Satin Pink',grad:['#f7c6dc','#e68db5'],fg:'#5a1a3a'},
    {id:'satinlilac',name:'Satin Lilac',grad:['#e6d3f7','#b08ae0'],fg:'#3a2060'},
    {id:'matcha',name:'Matcha',grad:['#d9e8c0','#8fb07a'],fg:'#23301f'},
    {id:'sky',name:'Langit',grad:['#dfecf8','#a9c6e4'],fg:'#1c3550'},
    {id:'yearbook',name:'Biru Tahunan',grad:['#3a6cc0','#1f3f80'],fg:'#ffffff'},
    {id:'tan',name:'Cokelat Susu',grad:['#d2ab82','#8a6a48'],fg:'#2b1b0e'},
    {id:'night',name:'Malam',bg:'#141b3a',fg:'#f5e9c8',pattern:'stars'}
  ];
  var STEP_NEXT=['','Lanjut: Tampilan →','Lanjut: Latar →','Lanjut: Simpan →',''];
  var cameraRequest=0;
  var cameraPromise=null;
  var S={mode:'camera',layout:'strip4',template:'doodle',timer:3,frame:'green',filter:'normal',backdrop:'original',facing:'user',mirror:true,sound:true,step:1,slot:-1,shots:[null,null,null,null],stream:null,busy:false,making:false,cache:{},gif:null,vid:null,retake:-1};
  var $=function(id){return document.getElementById(id)};
  var video=$('video'),stageMsg=$('stageMsg'),countEl=$('count'),flashEl=$('flash'),statusEl=$('status'),strip=$('strip'),fileIn=$('file'),stage=$('stage');

  function say(t,err){
    statusEl.textContent=t||'';
    statusEl.className=err?'err':'';
    statusEl.dataset.kind=err?'error':(t?'info':'idle');
  }
  function finishBoot(){
    var delay=Math.max(0,520-(performance.now()-bootStarted));
    setTimeout(function(){
      var welcome=$('welcome'),boot=$('bootScreen');
      welcome.inert=false;welcome.removeAttribute('aria-hidden');welcome.classList.add('is-ready');
      boot.classList.add('is-done');
      setTimeout(function(){boot.hidden=true},280);
    },delay);
  }
  function n(){return LAYOUTS[S.layout].n}
  function bdDef(){
    if(S.backdrop==='original')return null;
    for(var i=0;i<BACKDROPS.length;i++)if(BACKDROPS[i].id===S.backdrop)return BACKDROPS[i];
    return null;
  }
  function filterDef(){
    for(var i=0;i<FILTERS.length;i++)if(FILTERS[i].id===S.filter)return FILTERS[i];
    return FILTERS[0];
  }
  function paperDef(){
    for(var i=0;i<FRAMES.length;i++)if(FRAMES[i].id===S.frame)return FRAMES[i];
    return FRAMES[0];
  }
  /* Warna efektif: kalau latar dipilih, latar yang menentukan warna teks dan hiasan */
  function frameDef(){
    var bd=bdDef(),f=paperDef();
    if(bd)return {id:f.id,name:f.name,bg:bd.grad?bd.grad[0]:bd.bg,fg:bd.fg};
    return f;
  }
  function templateFrameDef(id){
    var preset=TEMPLATE_PALETTES[id],frame=frameDef();
    if(!preset)return frame;
    if(S.backdrop==='original'&&S.frame==='green')return preset;
    return {id:frame.id,name:frame.name,bg:frame.bg,fg:frame.fg,accent:preset.accent};
  }

  /* ---- pembangun UI ---- */
  function paintBackdrop(x,W,H,bd){
    var g,i,xx,yy,seed,count;
    if(bd.grad){g=x.createLinearGradient(0,0,W*.5,H);g.addColorStop(0,bd.grad[0]);g.addColorStop(1,bd.grad[1]);x.fillStyle=g}
    else x.fillStyle=bd.bg;
    x.fillRect(0,0,W,H);
    if(bd.pattern==='dots'){
      x.fillStyle=bd.ink;
      for(yy=14;yy<H+36;yy+=36){
        for(xx=(Math.round((yy-14)/36)%2)?32:14;xx<W+36;xx+=36){x.beginPath();x.arc(xx,yy,5,0,Math.PI*2);x.fill()}
      }
    }else if(bd.pattern==='stripes'){
      x.fillStyle=bd.ink;
      for(xx=0;xx<W;xx+=28)x.fillRect(xx,0,14,H);
    }else if(bd.pattern==='checker'){
      x.fillStyle=bd.ink;
      for(yy=0;yy<H;yy+=40)for(xx=0;xx<W;xx+=40)if(((xx+yy)/40)%2===1)x.fillRect(xx,yy,40,40);
    }else if(bd.pattern==='curtain'){
      for(xx=0;xx<W;xx+=26){
        g=x.createLinearGradient(xx,0,xx+26,0);
        g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.5,'rgba(255,120,120,.12)');g.addColorStop(1,'rgba(0,0,0,.35)');
        x.fillStyle=g;x.fillRect(xx,0,26,H);
      }
    }else if(bd.pattern==='stars'){
      seed=7;count=Math.round(W*H/9000);
      for(i=0;i<count;i++){
        seed=(seed*16807)%2147483647;xx=(seed%1000)/1000*W;
        seed=(seed*16807)%2147483647;yy=(seed%1000)/1000*H;
        x.fillStyle='rgba(245,233,200,'+(0.35+(seed%5)/10)+')';x.fillRect(xx,yy,2,2);
      }
    }
  }
  function paintTemplateBackdrop(x,W,H,id,f,bd,useTexture){
    if(bd){paintBackdrop(x,W,H,bd);return}
    x.fillStyle=f.bg;x.fillRect(0,0,W,H);
    if(!useTexture)return;
    if(id==='line'||id==='music'){
      for(var xx=0;xx<W;xx+=26){
        x.fillStyle=xx%52===0?'rgba(255,235,220,.045)':'rgba(0,0,0,.08)';
        x.fillRect(xx,0,13,H);
      }
    }else if(id==='scrapbook'){
      x.save();x.lineWidth=1;
      for(var yy=4;yy<H;yy+=9){
        x.strokeStyle='rgba(230,241,255,.07)';x.beginPath();x.moveTo(0,yy);x.lineTo(W,yy);x.stroke();
      }
      for(xx=5;xx<W;xx+=9){
        x.strokeStyle='rgba(8,29,55,.12)';x.beginPath();x.moveTo(xx,0);x.lineTo(xx,H);x.stroke();
      }
      x.restore();
    }else if(id==='polka'){
      x.fillStyle=f.accent;x.globalAlpha=.22;
      for(var py=7;py<H;py+=16)for(var px=(Math.round(py/16)%2)?6:14;px<W;px+=16){
        x.beginPath();x.arc(px,py,2.2,0,Math.PI*2);x.fill();
      }
      x.globalAlpha=1;
    }else if(id==='wave'){
      x.fillStyle=f.accent;x.globalAlpha=.13;
      for(var cy=0;cy<H;cy+=18)for(var cx=0;cx<W;cx+=18){
        if((Math.floor(cx/18)+Math.floor(cy/18))%2===0){x.beginPath();x.arc(cx+9,cy+9,7,0,Math.PI*2);x.fill()}
      }
      x.globalAlpha=1;
    }else if(id==='sketch'){
      x.strokeStyle=f.accent;x.globalAlpha=.14;x.lineWidth=1;
      for(var ly=8;ly<H;ly+=14){x.beginPath();x.moveTo(0,ly);x.lineTo(W,ly+2);x.stroke()}
      x.globalAlpha=1;
    }else if(id==='groovy'){
      x.strokeStyle=f.accent;x.globalAlpha=.2;x.lineWidth=2;
      for(var wy=8;wy<H;wy+=22){
        x.beginPath();
        for(var wx=0;wx<=W;wx+=2){
          var waveY=wy+Math.sin(wx/5)*3;
          if(wx===0)x.moveTo(wx,waveY);else x.lineTo(wx,waveY);
        }
        x.stroke();
      }
      x.globalAlpha=1;
    }
  }
  function buildChips(){
    var fr=$('frames');fr.innerHTML='';
    FRAMES.forEach(function(f){
      var b=document.createElement('button');b.type='button';b.className='chip';b.setAttribute('aria-pressed',f.id===S.frame&&S.backdrop==='original');
      var d=document.createElement('span');d.className='dot';d.style.background=f.bg;b.appendChild(d);b.appendChild(document.createTextNode(f.name));
      b.onclick=function(){S.frame=f.id;S.backdrop='original';buildChips();invalidate()};
      fr.appendChild(b);
    });
    var fl=$('filters');fl.innerHTML='';
    FILTERS.forEach(function(f){
      var b=document.createElement('button');b.type='button';b.className='fcirc';b.setAttribute('aria-pressed',f.id===S.filter);
      var i=document.createElement('i');i.style.background=f.sw;
      var s=document.createElement('span');s.textContent=f.name;
      b.appendChild(i);b.appendChild(s);
      b.onclick=function(){S.filter=f.id;buildChips();video.style.filter=f.css==='none'?'':f.css;invalidate(true)};
      fl.appendChild(b);
    });
    var bh=$('backdrops');bh.innerHTML='';
    BACKDROPS.forEach(function(bd){
      var b=document.createElement('button');b.type='button';b.className='bd';b.setAttribute('aria-pressed',bd.id===S.backdrop);
      var c=document.createElement('canvas');c.width=552;c.height=180;c.setAttribute('aria-hidden','true');
      var cx=c.getContext('2d');
      if(bd.id==='original'){cx.fillStyle=templateFrameDef(S.template).bg;cx.fillRect(0,0,552,180)}else paintBackdrop(cx,552,180,bd);
      var s=document.createElement('span');s.textContent=bd.name;
      b.appendChild(c);b.appendChild(s);
      b.onclick=function(){S.backdrop=bd.id;buildChips();invalidate()};
      bh.appendChild(b);
    });
    buildTemplateCards();
  }
  function drawTemplatePreview(canvas,id){
    canvas.width=88;canvas.height=122;
    var ctx=canvas.getContext('2d'),f=templateFrameDef(id),sx=25,sy=5,sw=38,sh=112;
    ctx.save();ctx.translate(sx,sy);paintTemplateBackdrop(ctx,sw,sh,id,f,null,true);ctx.restore();
    for(var i=0;i<4;i++){
      var px=sx+5,py=sy+6+i*23,pw=28,ph=18;
      if(id==='polaroid'||id==='music'||id==='oursong'||id==='velvet'){
        ctx.fillStyle=f.fg;ctx.fillRect(sx+3,py-2,sw-6,ph+7);
        px=sx+6;py+=1;pw=sw-12;ph=14;
      }else if(id==='scrapbook'){
        ctx.fillStyle='#192f4b';ctx.fillRect(sx+3,py-2,sw-6,ph+5);
        px=sx+5;pw=sw-10;
      }else if(id==='duet'){
        px=sx+3;pw=sw-6;
      }
      var grad=ctx.createLinearGradient(px,py,px+pw,py+ph);
      grad.addColorStop(0,['#48665c','#7d5964','#55718a','#986c52'][i]);
      grad.addColorStop(1,['#243b43','#453448','#30465a','#60483c'][i]);
      ctx.fillStyle=grad;
      if(id==='popcircle'){ctx.beginPath();ctx.arc(px+pw/2,py+ph/2,ph/2,0,Math.PI*2);ctx.fill()}
      else ctx.fillRect(px,py,pw,ph);
      ctx.save();
      if(id==='popcircle'){ctx.beginPath();ctx.arc(px+pw/2,py+ph/2,ph/2,0,Math.PI*2);ctx.clip()}
      ctx.fillStyle='rgba(245,239,215,.9)';
      ctx.beginPath();ctx.arc(px+pw*.38,py+ph*.38,2.1,0,Math.PI*2);ctx.arc(px+pw*.64,py+ph*.38,2.1,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='rgba(25,34,32,.85)';
      ctx.beginPath();ctx.ellipse(px+pw*.38,py+ph*.88,4,3,0,0,Math.PI*2);ctx.ellipse(px+pw*.64,py+ph*.88,4,3,0,0,Math.PI*2);ctx.fill();
      ctx.restore();
      if(id==='classic'||id==='line'){
        ctx.strokeStyle=f.fg;ctx.lineWidth=1;ctx.strokeRect(px-1,py-1,pw+2,ph+2);
      }else if(id==='ticket'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.strokeRect(px-1,py-1,pw+2,ph+2);
      }else if(id==='sticker'){
        ctx.strokeStyle='#202536';ctx.lineWidth=1.5;ctx.strokeRect(px-1,py-1,pw+2,ph+2);
      }else if(id==='music'){
        ctx.strokeStyle='#fff9ef';ctx.lineWidth=1;ctx.setLineDash([1,1]);ctx.strokeRect(px-2,py-2,pw+4,ph+4);ctx.setLineDash([]);
      }else if(id==='scrapbook'){
        ctx.strokeStyle='#e8dfcd';ctx.lineWidth=1;ctx.setLineDash([1,2]);ctx.strokeRect(px-1,py-1,pw+2,ph+2);ctx.setLineDash([]);
      }else if(id==='oursong'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.strokeRect(px-1,py-1,pw+2,ph+2);
      }else if(id==='loveletter'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.setLineDash([2,1]);ctx.strokeRect(px-1,py-1,pw+2,ph+2);ctx.setLineDash([]);
      }else if(id==='classicsbar'){
        ctx.fillStyle=f.accent;ctx.fillRect(sx+2,py,3,ph);
      }else if(id==='doodle'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.setLineDash([1,2]);ctx.strokeRect(px-1,py-1,pw+2,ph+2);ctx.setLineDash([]);
      }else if(id==='polka'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.setLineDash([1,2]);ctx.strokeRect(px-1,py-1,pw+2,ph+2);ctx.setLineDash([]);
      }else if(id==='velvet'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=2;ctx.strokeRect(sx+2,py-2,sw-4,ph+7);
      }else if(id==='duet'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px+pw/2,py);ctx.lineTo(px+pw/2,py+ph);ctx.stroke();
      }else if(id==='diecut'){
        drawDieCut(ctx,px-2,py-2,pw+4,ph+4,f.accent,1);
      }else if(id==='popcircle'){
        ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.beginPath();ctx.arc(px+pw/2,py+ph/2,ph/2+1,0,Math.PI*2);ctx.stroke();
      }else if(id==='sketch'){
        ctx.strokeStyle=f.fg;ctx.lineWidth=.6;ctx.strokeRect(px-2,py-2,pw+4,ph+4);
      }
    }
    if(id==='film'){
      ctx.fillStyle=f.fg;for(var hy=sy+9;hy<sy+sh-8;hy+=13){ctx.fillRect(sx+1,hy,2,6);ctx.fillRect(sx+sw-3,hy,2,6)}
    }else if(id==='line'){
      ctx.strokeStyle=f.fg;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sx+2,sy+3);ctx.lineTo(sx+2,sy+sh-3);ctx.moveTo(sx+sw-2,sy+3);ctx.lineTo(sx+sw-2,sy+sh-3);ctx.stroke();
      drawHeartOutline(ctx,sx+4,sy+sh*.52,3,f.fg,1);
      drawHeartOutline(ctx,sx+sw-4,sy+sh*.52,3,f.fg,1);
    }else if(id==='ticket'){
      ctx.strokeStyle=f.accent;ctx.setLineDash([2,2]);ctx.strokeRect(sx+1,sy+1,sw-2,sh-2);ctx.setLineDash([]);
    }else if(id==='sticker'){
      drawStar(ctx,sx+4,sy+30,4,'#2457ad');drawStar(ctx,sx+sw-4,sy+76,4,'#f2335b');
      ctx.beginPath();ctx.arc(sx+sw-4,sy+20,3,0,Math.PI*2);ctx.fillStyle='#f2335b';ctx.fill();
    }else if(id==='scrapbook'){
      ctx.strokeStyle='#eee4d4';ctx.setLineDash([2,2]);ctx.strokeRect(sx+2,sy+3,sw-4,sh-6);ctx.setLineDash([]);
      ctx.beginPath();ctx.arc(sx+sw-4,sy+6,2,0,Math.PI*2);ctx.fillStyle='#f1c142';ctx.fill();
    }else if(id==='loveletter'){
      ctx.strokeStyle=f.accent;ctx.lineWidth=1;ctx.strokeRect(sx+2,sy+3,sw-4,sh-6);
      drawHeartOutline(ctx,sx+sw-7,sy+9,4,f.accent,1);
    }else if(id==='doodle'){
      drawStar(ctx,sx+5,sy+15,4,f.accent);drawHeartOutline(ctx,sx+sw-5,sy+sh-16,4,f.fg,1);
      drawQrDecoration(ctx,sx+sw-13,sy+3,10,f.fg,f.bg);
    }else if(id==='polka'){
      ctx.fillStyle=f.accent;
      for(var dy=sy+5;dy<sy+sh-5;dy+=12){ctx.beginPath();ctx.arc(sx+3,dy,1.3,0,Math.PI*2);ctx.arc(sx+sw-3,dy,1.3,0,Math.PI*2);ctx.fill()}
    }else if(id==='duet'){
      ctx.strokeStyle=f.accent;ctx.setLineDash([2,2]);ctx.beginPath();ctx.moveTo(sx+sw/2,sy+4);ctx.lineTo(sx+sw/2,sy+sh-12);ctx.stroke();ctx.setLineDash([]);
    }else if(id==='twin'){
      ctx.strokeStyle=f.accent;ctx.setLineDash([2,2]);ctx.beginPath();ctx.moveTo(sx+sw/2,sy+2);ctx.lineTo(sx+sw/2,sy+sh-2);ctx.stroke();ctx.setLineDash([]);
    }else if(id==='diecut'||id==='sketch'){
      drawDieCut(ctx,sx+1,sy+2,sw-2,sh-4,f.accent,1);
    }else if(id==='groovy'){
      ctx.strokeStyle=f.accent;ctx.lineWidth=2;ctx.beginPath();
      for(var gy=0;gy<sw;gy++){var gyv=sy+sh-10+Math.sin(gy/4)*2;if(gy===0)ctx.moveTo(sx+gy,gyv);else ctx.lineTo(sx+gy,gyv)}
      ctx.stroke();
    }else if(id==='wave'){
      drawStar(ctx,sx+5,sy+10,3,f.accent);drawStar(ctx,sx+sw-5,sy+sh-12,3,f.accent);
    }else if(id==='classicsbar'){
      ctx.fillStyle=f.accent;ctx.fillRect(sx+2,sy+4,3,sh-8);ctx.fillRect(sx+sw-5,sy+4,3,sh-8);
    }else if(id==='velvet'){
      ctx.strokeStyle=f.accent;ctx.lineWidth=2;ctx.strokeRect(sx+1,sy+2,sw-2,sh-4);
    }
    if(id==='music'||id==='oursong'){
      ctx.fillStyle=f.fg;ctx.globalAlpha=.3;ctx.fillRect(sx+4,sy+101,sw-8,8);ctx.globalAlpha=1;
      ctx.fillStyle=f.accent;ctx.beginPath();ctx.arc(sx+10,sy+105,2.5,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=f.fg;
      for(var eq=0;eq<4;eq++)ctx.fillRect(sx+sw-12+eq*2,sy+106-(eq%2)*3,1,3+(eq%2)*3);
    }else if(id==='ticket'){
      ctx.fillStyle=f.fg;
      for(var bc=0;bc<11;bc++){if(bc%3!==1)ctx.fillRect(sx+7+bc*2,sy+102,1,8)}
    }else if(id==='sticker'){
      ctx.fillStyle='#173d84';ctx.fillRect(sx+7,sy+103,sw-14,4);
    }else{
      ctx.fillStyle=f.fg;ctx.globalAlpha=.75;ctx.fillRect(sx+7,sy+101,sw-14,1);ctx.globalAlpha=1;
    }
  }
  function buildTemplateCards(){
    var host=$('templates');host.innerHTML='';
    TEMPLATES.forEach(function(t){
      var b=document.createElement('button');b.type='button';b.className='template-card';b.setAttribute('data-template',t.id);b.setAttribute('aria-pressed',t.id===S.template);
      b.setAttribute('aria-label',t.name+'. '+t.desc);
      var art=document.createElement('span');art.className='template-art';
      var preview=document.createElement('canvas');preview.className='template-preview';preview.setAttribute('aria-hidden','true');drawTemplatePreview(preview,t.id);art.appendChild(preview);
      var copy=document.createElement('span');copy.className='template-copy';
      var name=document.createElement('strong');name.textContent=t.name;
      var desc=document.createElement('small');desc.textContent=t.desc;
      copy.appendChild(name);copy.appendChild(desc);b.appendChild(art);b.appendChild(copy);
      b.onclick=function(){
        S.template=t.id;
        Array.prototype.forEach.call(host.children,function(card){card.setAttribute('aria-pressed',card===b)});
        invalidate();
      };
      host.appendChild(b);
    });
  }
  function buildThumbs(){
    var host=$('slots');host.innerHTML='';host.style.setProperty('--n',n());
    for(var i=0;i<n();i++){(function(i){
      var b=document.createElement('button');b.type='button';b.className='slot';b.setAttribute('aria-pressed',S.slot===i);b.setAttribute('aria-label','Frame '+(i+1));
      if(S.shots[i]){
        var c=document.createElement('canvas');c.width=240;c.height=180;c.getContext('2d').drawImage(S.shots[i],0,0,240,180);b.appendChild(c);
      }else{b.textContent='+ '+(i+1)}
      b.onclick=function(){S.slot=S.slot===i?-1:i;buildThumbs()};
      host.appendChild(b);
    })(i)}
    var ed=$('slotEdit');
    if(S.slot>=0&&S.slot<n()){
      ed.hidden=false;$('slotTitle').textContent='Frame '+(S.slot+1);
      $('btnSlotSave').hidden=!S.shots[S.slot];
      $('btnSlotRetake').hidden=S.mode==='upload';
    }else{ed.hidden=true}
    $('btnStart').textContent='Ambil '+n()+' foto';
  }
  function syncControls(){
    $('btnTimer').textContent='Timer: '+S.timer+' dtk';
    var m=$('btnMirror');m.setAttribute('aria-pressed',S.mirror);m.textContent='Cermin: '+(S.mirror?'Nyala':'Mati');
    var s=$('btnSound');s.setAttribute('aria-pressed',S.sound);s.textContent='Suara: '+(S.sound?'Nyala':'Mati');
    video.className=S.mirror?'mirror':'';
  }

  /* ---- filter (berbasis piksel supaya jalan juga di Safari) ---- */
  function applyFilter(ctx,w,h,id){
    if(id==='normal')return;
    var im=ctx.getImageData(0,0,w,h),d=im.data;
    for(var i=0;i<d.length;i+=4){
      var r=d[i],g=d[i+1],b=d[i+2],l=.299*r+.587*g+.114*b;
      if(id==='mono'){var v=(l-128)*1.1+128;d[i]=d[i+1]=d[i+2]=v}
      else if(id==='sepia'){d[i]=r*.393+g*.769+b*.189;d[i+1]=r*.349+g*.686+b*.168;d[i+2]=r*.272+g*.534+b*.131}
      else if(id==='vivid'){var k=1.45;d[i]=(l+(r-l)*k-128)*1.05+128;d[i+1]=(l+(g-l)*k-128)*1.05+128;d[i+2]=(l+(b-l)*k-128)*1.05+128}
      else if(id==='film'){d[i]=r*1.05*.9+26;d[i+1]=g*.9+20;d[i+2]=b*.9*.92+14}
      else if(id==='warm'){d[i]=(r*1.1+8-128)*1.03+128;d[i+1]=g*1.02+3;d[i+2]=b*.86}
      else if(id==='flash'){
        var fr=l+(r-l)*.85,fg=l+(g-l)*.85,fb=l+(b-l)*.85;
        d[i]=(fr-128)*1.12+128+16;d[i+1]=(fg-128)*1.12+128+20;d[i+2]=(fb-128)*1.12+128+24;
      }
    }
    ctx.putImageData(im,0,0);
  }
  function filtered(i){
    var key=i+':'+S.filter;
    if(!S.cache[key]){
      var c=document.createElement('canvas');c.width=PW;c.height=PH;var x=c.getContext('2d');
      x.drawImage(S.shots[i],0,0,PW,PH);applyFilter(x,PW,PH,S.filter);S.cache[key]=c;
    }
    return S.cache[key];
  }

  /* ---- gambar strip ---- */
  function drawStar(ctx,cx,cy,r,color){
    ctx.beginPath();ctx.fillStyle=color;
    for(var i=0;i<10;i++){
      var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;
      if(i===0)ctx.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);
      else ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);
    }
    ctx.closePath();ctx.fill();
  }
  function drawHeart(ctx,cx,cy,r,color){
    ctx.beginPath();ctx.fillStyle=color;ctx.moveTo(cx,cy+r*.8);
    ctx.bezierCurveTo(cx-r*1.6,cy-r*.2,cx-r*.9,cy-r*1.25,cx,cy-r*.45);
    ctx.bezierCurveTo(cx+r*.9,cy-r*1.25,cx+r*1.6,cy-r*.2,cx,cy+r*.8);ctx.fill();
  }
  function drawHeartOutline(ctx,cx,cy,r,color,width){
    ctx.beginPath();ctx.moveTo(cx,cy+r*.8);
    ctx.bezierCurveTo(cx-r*1.6,cy-r*.2,cx-r*.9,cy-r*1.25,cx,cy-r*.45);
    ctx.bezierCurveTo(cx+r*.9,cy-r*1.25,cx+r*1.6,cy-r*.2,cx,cy+r*.8);
    ctx.closePath();ctx.strokeStyle=color;ctx.lineWidth=width||2;ctx.stroke();
  }
  function drawDieCut(ctx,left,top,w,h,color,width){
    traceDieCutPath(ctx,left,top,w,h);
    ctx.strokeStyle=color;ctx.lineWidth=width||2;ctx.stroke();
  }
  function traceDieCutPath(ctx,left,top,w,h){
    var steps=32,i,t,amp=2.5;
    ctx.beginPath();ctx.moveTo(left,top);
    for(i=0;i<=steps;i++){
      t=i/steps;ctx.lineTo(left+w*t,top+Math.sin(t*Math.PI*8)*amp);
    }
    for(i=0;i<=steps;i++){
      t=i/steps;ctx.lineTo(left+w+Math.sin(t*Math.PI*8)*amp,top+h*t);
    }
    for(i=0;i<=steps;i++){
      t=i/steps;ctx.lineTo(left+w*(1-t),top+h+Math.sin(t*Math.PI*8)*amp);
    }
    for(i=0;i<=steps;i++){
      t=i/steps;ctx.lineTo(left+Math.sin(t*Math.PI*8)*amp,top+h*(1-t));
    }
    ctx.closePath();
  }
  function drawImageCover(ctx,image,left,top,width,height){
    var sourceWidth=image.width,sourceHeight=image.height,sourceRatio=sourceWidth/sourceHeight,targetRatio=width/height;
    var sx=0,sy=0,sw=sourceWidth,sh=sourceHeight;
    if(sourceRatio>targetRatio){sw=sourceHeight*targetRatio;sx=(sourceWidth-sw)/2}
    else{sh=sourceWidth/targetRatio;sy=(sourceHeight-sh)/2}
    ctx.drawImage(image,sx,sy,sw,sh,left,top,width,height);
  }
  function drawWavyLine(ctx,x1,y1,x2,y2,amp,color,width){
    var length=x2-x1,steps=Math.max(24,Math.ceil(length/8));
    ctx.beginPath();
    for(var i=0;i<=steps;i++){
      var t=i/steps,py=y1+Math.sin(t*Math.PI*12)*amp;
      if(i===0)ctx.moveTo(x1+length*t,py);else ctx.lineTo(x1+length*t,py);
    }
    ctx.strokeStyle=color;ctx.lineWidth=width||2;ctx.stroke();
  }
  function drawBarcode(ctx,cx,y,color){
    var pattern=[2,1,3,1,1,2,2,1,3,2,1,1,2,3,1,2,1,3,2],unit=2,total=0;
    pattern.forEach(function(v){total+=v*unit});
    var x=cx-total/2;ctx.fillStyle=color;
    pattern.forEach(function(v,i){if(i%2===0)ctx.fillRect(x,y,v*unit,18);x+=v*unit});
  }
  function drawQrDecoration(ctx,left,top,size,ink,paper){
    var cells=13,cell=size/cells,seed=29;
    ctx.fillStyle=paper;ctx.fillRect(left,top,size,size);
    ctx.fillStyle=ink;
    for(var row=0;row<cells;row++)for(var col=0;col<cells;col++){
      var finder=(row<5&&col<5)||(row<5&&col>=cells-5)||(row>=cells-5&&col<5);
      if(finder){
        var fx=col<5?col:col-(cells-5),fy=row<5?row:row-(cells-5);
        if(fx===0||fx===4||fy===0||fy===4||(fx===2&&fy===2))ctx.fillRect(left+col*cell,top+row*cell,cell,cell);
      }else{
        seed=(seed*16807)%2147483647;
        if(seed%3===0)ctx.fillRect(left+col*cell,top+row*cell,cell,cell);
      }
    }
  }
  function dateText(){return new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'}).toUpperCase()}
  function drawStrip(){
    var L=LAYOUTS[S.layout],copies=S.template==='twin'?2:1,cols=L.cols*copies;
    var rows=Math.ceil(L.n/L.cols),f=templateFrameDef(S.template),bd=bdDef();
    var W=PAD*2+cols*PW+(cols-1)*GAP,H=PAD+rows*PH+(rows-1)*GAP+FOOT;
    var presetTheme=S.backdrop==='original'&&S.frame==='green';
    strip.width=W;strip.height=H;
    strip.dataset.layout=S.layout;
    $('resultBox').dataset.template=S.template;
    var x=strip.getContext('2d');
    paintTemplateBackdrop(x,W,H,S.template,f,bd,presetTheme);
    if(S.template==='doodle')drawQrDecoration(x,W-PAD-38,8,30,f.fg,f.bg);
    for(var i=0;i<L.n;i++){
      for(var copy=0;copy<copies;copy++){
        var cx=PAD+((i%L.cols)+copy*L.cols)*(PW+GAP);
        var cy=PAD+Math.floor(i/L.cols)*(PH+GAP);
        var mat=S.template==='music'||S.template==='polaroid'||S.template==='oursong'||S.template==='velvet';
        var inset=mat?18:0;
        var photoX=cx+inset,photoY=cy+inset,photoW=PW-inset*2;
        var photoH=PH-inset*2-(S.template==='polaroid'?24:0);
        if(inset){x.fillStyle=f.fg;x.fillRect(cx,cy,PW,PH)}
        if(S.shots[i]){
          var image=filtered(i);
          if(S.template==='duet'){
            drawImageCover(x,image,photoX,photoY,photoW/2,photoH);
            drawImageCover(x,image,photoX+photoW/2,photoY,photoW/2,photoH);
          }else if(S.template==='popcircle'){
            x.save();x.beginPath();x.arc(photoX+photoW/2,photoY+photoH/2,Math.min(photoW,photoH)*.48,0,Math.PI*2);x.clip();
            drawImageCover(x,image,photoX,photoY,photoW,photoH);x.restore();
          }else if(S.template==='diecut'){
            x.save();traceDieCutPath(x,photoX,photoY,photoW,photoH);x.clip();
            drawImageCover(x,image,photoX,photoY,photoW,photoH);x.restore();
          }else drawImageCover(x,image,photoX,photoY,photoW,photoH);
        }else{
          if(S.template==='popcircle'){
            x.save();x.beginPath();x.arc(photoX+photoW/2,photoY+photoH/2,Math.min(photoW,photoH)*.48,0,Math.PI*2);x.clip();
          }
          x.fillStyle='rgba(0,0,0,.18)';x.fillRect(photoX,photoY,photoW,photoH);
          x.fillStyle=f.fg;x.globalAlpha=.7;x.font='700 64px "DM Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(i+1),photoX+photoW/2,photoY+photoH/2);x.globalAlpha=1;
          if(S.template==='popcircle')x.restore();
        }
        if(S.template==='line'){
          x.strokeStyle=f.fg;x.lineWidth=2;x.strokeRect(photoX-6,photoY-6,photoW+12,photoH+12);
          x.strokeStyle='rgba(244,230,210,.48)';x.lineWidth=1;x.strokeRect(photoX-10,photoY-10,photoW+20,photoH+20);
          drawHeartOutline(x,cx+16,cy+PH*.34,11,f.fg,2);drawHeartOutline(x,cx+PW-16,cy+PH*.67,11,f.fg,2);
        }else if(S.template==='music'){
          x.save();x.strokeStyle='#fff9ef';x.lineWidth=2;x.setLineDash([2,5]);x.strokeRect(photoX-9,photoY-9,photoW+18,photoH+18);x.restore();
        }else if(S.template==='ticket'){
          x.strokeStyle=f.accent;x.lineWidth=3;x.strokeRect(photoX-4,photoY-4,photoW+8,photoH+8);
        }else if(S.template==='sticker'){
          x.strokeStyle='#17233d';x.lineWidth=5;x.strokeRect(photoX-3,photoY-3,photoW+6,photoH+6);
          drawStar(x,cx+17,cy+35,15,'#2457ad');drawStar(x,cx+PW-18,cy+PH-34,12,'#f2335b');
          x.beginPath();x.arc(cx+PW-18,cy+36,9,0,Math.PI*2);x.fillStyle='#f1c142';x.fill();
        }else if(S.template==='scrapbook'){
          x.save();x.strokeStyle='#f2e7d6';x.lineWidth=3;x.setLineDash([2,5]);x.strokeRect(photoX-7,photoY-7,photoW+14,photoH+14);x.restore();
          x.save();x.translate(cx+42,cy+12);x.rotate(-.12);x.fillStyle='#f2d89b';x.globalAlpha=.92;x.fillRect(-30,-9,60,18);x.restore();
          x.beginPath();x.arc(cx+PW-22,cy+24,8,0,Math.PI*2);x.fillStyle='#e24753';x.fill();
          x.beginPath();x.arc(cx+20,cy+PH-25,7,0,Math.PI*2);x.fillStyle='#f1c142';x.fill();
        }else if(S.template==='classic'){
          x.strokeStyle=f.fg;x.lineWidth=2;x.strokeRect(photoX-4,photoY-4,photoW+8,photoH+8);
        }else if(S.template==='oursong'){
          x.strokeStyle=f.accent;x.lineWidth=3;x.strokeRect(photoX-8,photoY-8,photoW+16,photoH+16);
          x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1;x.strokeRect(photoX-12,photoY-12,photoW+24,photoH+24);
        }else if(S.template==='loveletter'){
          x.save();x.strokeStyle=f.accent;x.lineWidth=3;x.setLineDash([12,7]);x.strokeRect(photoX-7,photoY-7,photoW+14,photoH+14);
          x.strokeStyle='#54789a';x.lineWidth=1;x.setLineDash([4,8]);x.strokeRect(photoX-11,photoY-11,photoW+22,photoH+22);x.restore();
          drawHeart(x,cx+PW-24,cy+28,12,f.accent);
        }else if(S.template==='classicsbar'){
          x.fillStyle=f.accent;x.fillRect(cx,cy,24,PH);x.fillRect(cx+PW-24,cy,24,PH);
          x.save();x.translate(cx+15,cy+PH/2);x.rotate(-Math.PI/2);x.fillStyle=f.bg;x.font='700 11px "DM Sans",sans-serif';x.textAlign='center';x.fillText('CEKIDOT · ARCHIVE',0,0);x.restore();
          x.strokeStyle=f.fg;x.lineWidth=2;x.strokeRect(photoX-3,photoY-3,photoW+6,photoH+6);
        }else if(S.template==='doodle'){
          x.save();x.strokeStyle=f.fg;x.lineWidth=2;x.setLineDash([5,4]);x.strokeRect(photoX-7,photoY-7,photoW+14,photoH+14);x.restore();
          drawStar(x,cx+22,cy+25,14,f.accent);drawHeartOutline(x,cx+PW-24,cy+PH-27,12,f.fg,3);
        }else if(S.template==='polka'){
          x.save();x.strokeStyle=f.accent;x.lineWidth=3;x.setLineDash([2,8]);x.strokeRect(photoX-7,photoY-7,photoW+14,photoH+14);x.restore();
          drawHeart(x,cx+PW-24,cy+24,10,f.accent);
        }else if(S.template==='velvet'){
          x.strokeStyle=f.accent;x.lineWidth=5;x.strokeRect(photoX-8,photoY-8,photoW+16,photoH+16);
          x.fillStyle=f.accent;x.fillRect(photoX,photoY+photoH-10,photoW,10);
        }else if(S.template==='duet'){
          x.strokeStyle=f.accent;x.lineWidth=3;x.strokeRect(photoX-4,photoY-4,photoW+8,photoH+8);
          x.beginPath();x.moveTo(photoX+photoW/2,photoY);x.lineTo(photoX+photoW/2,photoY+photoH);x.stroke();
          drawHeart(x,cx+PW/2,cy+PH-18,9,f.accent);
        }else if(S.template==='diecut'){
          drawDieCut(x,photoX-7,photoY-7,photoW+14,photoH+14,f.accent,4);
          drawStar(x,cx+PW-24,cy+25,12,f.fg);
        }else if(S.template==='popcircle'){
          x.strokeStyle=f.accent;x.lineWidth=8;x.beginPath();x.arc(photoX+photoW/2,photoY+photoH/2,Math.min(photoW,photoH)*.49,0,Math.PI*2);x.stroke();
          drawStar(x,cx+PW-30,cy+30,12,f.fg);
        }else if(S.template==='groovy'){
          drawWavyLine(x,photoX-5,photoY-6,photoX+photoW+5,photoY-6,4,f.accent,5);
          drawWavyLine(x,photoX-5,photoY+photoH+6,photoX+photoW+5,photoY+photoH+6,4,f.fg,3);
        }else if(S.template==='sketch'){
          x.save();x.strokeStyle=f.fg;x.lineWidth=2;x.strokeRect(photoX-5,photoY-5,photoW+10,photoH+10);
          x.globalAlpha=.5;x.lineWidth=1;x.strokeRect(photoX-9,photoY-3,photoW+12,photoH+8);x.restore();
        }else if(S.template==='wave'){
          x.save();x.strokeStyle=f.accent;x.lineWidth=4;x.setLineDash([12,6,2,6]);x.strokeRect(photoX-6,photoY-6,photoW+12,photoH+12);x.restore();
          drawStar(x,cx+PW-24,cy+26,12,f.accent);
        }
      }
    }
    if(S.template==='film'||S.template==='line'){
      x.fillStyle=f.fg;
      for(var hy=PAD+8;hy<H-FOOT;hy+=30){
        if(S.template==='film'){x.fillRect(8,hy,14,16);x.fillRect(W-22,hy,14,16)}
        else{x.globalAlpha=.7;x.fillRect(7,hy,2,20);x.fillRect(W-9,hy,2,20);x.globalAlpha=1}
      }
    }else if(S.template==='ticket'){
      x.save();x.strokeStyle=f.accent;x.lineWidth=3;x.setLineDash([8,7]);x.strokeRect(12,12,W-24,H-24);x.restore();
      x.fillStyle=f.bg;
      for(var ty=PAD+PH/2;ty<H-FOOT;ty+=PH+GAP){
        x.beginPath();x.arc(0,ty,10,0,Math.PI*2);x.fill();
        x.beginPath();x.arc(W,ty,10,0,Math.PI*2);x.fill();
      }
      x.fillStyle=f.fg;x.textAlign='center';x.font='700 18px "DM Sans",sans-serif';
      x.fillText('THEATER TICKET',W/2,27);
    }else if(S.template==='scrapbook'){
      x.save();x.strokeStyle='#f2e8d7';x.lineWidth=3;x.setLineDash([2,7]);x.strokeRect(12,12,W-24,H-24);x.restore();
      for(ty=PAD+10;ty<H-FOOT;ty+=16){
        x.beginPath();x.arc(18,ty,3,0,Math.PI*2);x.arc(W-18,ty,3,0,Math.PI*2);
        x.fillStyle='#f2e8d7';x.fill();
      }
    }else if(S.template==='loveletter'){
      for(var ax=14,ai=0;ax<W-14;ax+=34,ai++){
        x.fillStyle=ai%2?'#54789a':f.accent;x.fillRect(ax,12,17,7);x.fillRect(ax,H-19,17,7);
      }
      for(var ay=35,aj=0;ay<H-35;ay+=34,aj++){
        x.fillStyle=aj%2?'#54789a':f.accent;x.fillRect(12,ay,7,17);x.fillRect(W-19,ay,7,17);
      }
    }else if(S.template==='twin'){
      var cutX=PAD+L.cols*PW+(L.cols-.5)*GAP;
      x.save();x.strokeStyle=f.accent;x.lineWidth=2;x.setLineDash([9,11]);x.beginPath();x.moveTo(cutX,12);x.lineTo(cutX,H-FOOT+8);x.stroke();x.restore();
    }else if(S.template==='wave'){
      drawWavyLine(x,14,18,W-14,18,5,f.accent,3);
      drawWavyLine(x,14,H-FOOT-8,W-14,H-FOOT-8,5,f.accent,3);
    }else if(S.template==='groovy'){
      drawWavyLine(x,14,18,W-14,18,7,f.accent,4);
    }
    var cap=$('caption').value.trim();
    x.fillStyle=f.fg;x.textAlign='center';x.textBaseline='alphabetic';
    var showDate=$('showDate').checked;
    if(S.template==='music'||S.template==='oursong'){
      x.globalAlpha=.16;x.fillRect(PAD,H-FOOT+8,W-PAD*2,FOOT-16);x.globalAlpha=1;
      x.strokeStyle=f.fg;x.lineWidth=2;x.strokeRect(PAD,H-FOOT+8,W-PAD*2,FOOT-16);
      x.beginPath();x.arc(PAD+28,H-FOOT+60,14,0,Math.PI*2);x.fillStyle=f.accent;x.fill();
      x.beginPath();x.moveTo(PAD+25,H-FOOT+52);x.lineTo(PAD+25,H-FOOT+68);x.lineTo(PAD+36,H-FOOT+60);x.closePath();x.fillStyle=f.bg;x.fill();
      x.textAlign='left';x.font='700 11px "DM Sans",sans-serif';x.fillStyle=f.fg;x.fillText(S.template==='oursong'?'OUR SONG':'NOW PLAYING',PAD+50,H-FOOT+34);
      x.textAlign='center';x.font='30px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+68,W-PAD*2-48);
      if(showDate){x.font='500 15px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+98);x.globalAlpha=1}
      x.fillStyle=f.fg;
      for(var eq=0;eq<5;eq++){var bh=8+(eq%3)*5;x.fillRect(W-PAD-15+eq*3,H-FOOT+74-bh,2,bh)}
    }else if(S.template==='ticket'){
      x.globalAlpha=.65;x.fillStyle=f.accent;x.fillRect(PAD,H-FOOT+12,W-PAD*2,2);x.globalAlpha=1;
      x.font='700 26px "Bowlby One","Arial Black",sans-serif';x.fillText('ADMIT ONE',W/2,H-FOOT+42,W-PAD*2);
      x.font='700 19px "DM Sans",sans-serif';x.fillText(cap,W/2,H-FOOT+63,W-PAD*2);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+81);x.globalAlpha=1}
      drawBarcode(x,W/2,H-FOOT+94,f.fg);
    }else if(S.template==='sticker'){
      x.fillStyle='#2457ad';x.fillRect(PAD,H-FOOT+14,W-PAD*2,3);
      x.fillStyle='#f2335b';x.fillRect(PAD,H-FOOT+18,44,3);
      x.font='30px "Bowlby One","Arial Black",sans-serif';x.fillStyle=f.fg;x.fillText(cap,W/2,H-FOOT+61,W-PAD*2);
      drawStar(x,PAD+18,H-FOOT+83,11,'#f2335b');drawStar(x,W-PAD-18,H-FOOT+83,11,'#2457ad');
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.85;x.fillText(dateText(),W/2,H-FOOT+96);x.globalAlpha=1}
    }else if(S.template==='scrapbook'){
      x.save();x.strokeStyle='#f2e8d7';x.lineWidth=2;x.setLineDash([4,7]);x.beginPath();x.moveTo(PAD,H-FOOT+14);x.lineTo(W-PAD,H-FOOT+14);x.stroke();x.restore();
      x.save();x.translate(PAD+30,H-FOOT+48);x.rotate(-.05);x.fillStyle='#f2d89b';x.fillRect(-18,-9,36,18);x.restore();
      x.font='27px "Bowlby One","Arial Black",sans-serif';x.fillStyle=f.fg;x.fillText(cap,W/2,H-FOOT+62,W-PAD*2-48);
      x.beginPath();x.arc(W-PAD-28,H-FOOT+48,12,0,Math.PI*2);x.fillStyle='#e24753';x.fill();
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.85;x.fillText(dateText(),W/2,H-FOOT+94);x.globalAlpha=1}
    }else if(S.template==='loveletter'){
      x.font='700 12px "DM Sans",sans-serif';x.fillText('SEPOTONG CERITA DARI CEKIDOT',W/2,H-FOOT+22);
      x.fillStyle=f.accent;x.strokeStyle=f.accent;x.lineWidth=2;x.strokeRect(W/2-22,H-FOOT+31,44,28);
      drawHeart(x,W/2,H-FOOT+45,10,f.accent);
      x.fillStyle=f.fg;x.font='italic 29px Georgia,serif';x.fillText(cap,W/2,H-FOOT+81,W-PAD*2-30);
      if(showDate){x.font='500 12px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+103);x.globalAlpha=1}
    }else if(S.template==='classicsbar'){
      x.fillStyle=f.accent;x.fillRect(PAD,H-FOOT+12,W-PAD*2,3);
      x.font='700 11px "DM Sans",sans-serif';x.fillText('ARSIP MOMEN · NO. 01',W/2,H-FOOT+37);
      x.font='30px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+73,W-PAD*2-40);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+99);x.globalAlpha=1}
    }else if(S.template==='doodle'){
      x.fillStyle=f.fg;x.beginPath();x.roundRect?x.roundRect(PAD,H-FOOT+15,W-PAD*2,78,38):x.rect(PAD,H-FOOT+15,W-PAD*2,78);x.fill();
      x.fillStyle=f.bg;x.font='700 11px "DM Sans",sans-serif';x.fillText('CORETAN KECIL',W/2,H-FOOT+37);
      x.font='30px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+72,W-PAD*2-30);
      if(showDate){x.font='500 12px "DM Sans",sans-serif';x.fillText(dateText(),W/2,H-FOOT+110)}
    }else if(S.template==='polka'){
      x.strokeStyle=f.accent;x.lineWidth=2;x.setLineDash([2,7]);x.beginPath();x.moveTo(PAD,H-FOOT+15);x.lineTo(W-PAD,H-FOOT+15);x.stroke();x.setLineDash([]);
      x.font='italic 34px Georgia,serif';x.fillText(cap,W/2,H-FOOT+62,W-PAD*2-30);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+94);x.globalAlpha=1}
    }else if(S.template==='velvet'){
      x.fillStyle=f.accent;x.fillRect(PAD,H-FOOT+8,W-PAD*2,FOOT-16);
      x.fillStyle=f.bg;x.font='700 12px "DM Sans",sans-serif';x.fillText('A MOMENT IN MOTION',W/2,H-FOOT+33);
      x.font='36px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+76,W-PAD*2-34);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.fillText(dateText(),W/2,H-FOOT+101)}
    }else if(S.template==='duet'){
      x.fillStyle=f.accent;x.fillRect(PAD,H-FOOT+14,W-PAD*2,3);
      x.font='700 11px "DM Sans",sans-serif';x.fillText('DUA SUDUT, SATU CERITA',W/2,H-FOOT+39);
      x.font='32px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+75,W-PAD*2-30);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+101);x.globalAlpha=1}
    }else if(S.template==='twin'){
      x.font='700 12px "DM Sans",sans-serif';x.fillText('TWIN 4×2 · POTONG DI GARIS TENGAH',W/2,H-FOOT+28);
      x.font='31px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+69,W-PAD*2-36);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+98);x.globalAlpha=1}
    }else if(S.template==='diecut'){
      drawDieCut(x,PAD,H-FOOT+12,W-PAD*2,FOOT-24,f.accent,4);
      x.font='700 11px "DM Sans",sans-serif';x.fillText('POTONG SESUAI MOMEN',W/2,H-FOOT+37);
      x.font='31px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+74,W-PAD*2-36);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+100);x.globalAlpha=1}
    }else if(S.template==='popcircle'){
      x.fillStyle=f.accent;x.beginPath();x.arc(PAD+20,H-FOOT+53,15,0,Math.PI*2);x.fill();
      drawStar(x,PAD+20,H-FOOT+53,8,f.bg);
      x.font='700 11px "DM Sans",sans-serif';x.fillText('POTRET POP',W/2,H-FOOT+31);
      x.font='32px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+68,W-PAD*2-46);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+98);x.globalAlpha=1}
    }else if(S.template==='groovy'){
      drawWavyLine(x,PAD,H-FOOT+16,W-PAD,H-FOOT+16,5,f.accent,3);
      x.font='italic 12px Georgia,serif';x.fillText('GOOD TIMES CLUB',W/2,H-FOOT+39);
      x.font='italic 36px Georgia,serif';x.fillText(cap,W/2,H-FOOT+77,W-PAD*2-30);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+103);x.globalAlpha=1}
    }else if(S.template==='sketch'){
      x.save();x.strokeStyle=f.accent;x.lineWidth=2;x.setLineDash([5,6]);x.strokeRect(PAD,H-FOOT+12,W-PAD*2,FOOT-24);x.restore();
      x.font='700 11px "DM Sans",sans-serif';x.fillText('SKETSA KENANGAN',W/2,H-FOOT+36);
      x.font='30px "DM Sans",sans-serif';x.fillText(cap,W/2,H-FOOT+70,W-PAD*2-36);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+99);x.globalAlpha=1}
    }else if(S.template==='wave'){
      drawWavyLine(x,PAD,H-FOOT+15,W-PAD,H-FOOT+15,5,f.accent,3);
      x.font='700 11px "DM Sans",sans-serif';x.fillText('GOOD VIBES · CEKIDOT',W/2,H-FOOT+39);
      x.font='32px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+75,W-PAD*2-36);
      if(showDate){x.font='500 13px "DM Sans",sans-serif';x.globalAlpha=.8;x.fillText(dateText(),W/2,H-FOOT+101);x.globalAlpha=1}
    }else{
      x.globalAlpha=.65;x.fillRect(PAD,H-FOOT+18,W-PAD*2,2);x.globalAlpha=1;
      x.font='34px "Bowlby One","Arial Black",sans-serif';x.fillText(cap,W/2,H-FOOT+(showDate?50:66),W-PAD*2);
      if(showDate){
        x.font='500 20px "DM Sans",sans-serif';x.globalAlpha=.8;
        x.fillText(dateText(),W/2,H-FOOT+84,W-PAD*2);x.globalAlpha=1;
      }
    }
  }
  function invalidate(clearCache){if(clearCache)S.cache={};S.gif=null;S.vid=null;drawStrip();showFormat()}

  /* klik slot di strip untuk memilih frame */
  strip.addEventListener('click',function(e){
    var r=strip.getBoundingClientRect(),sx=(e.clientX-r.left)*strip.width/r.width,sy=(e.clientY-r.top)*strip.height/r.height;
    var L=LAYOUTS[S.layout],copies=S.template==='twin'?2:1;
    for(var i=0;i<L.n;i++){
      var cy=PAD+Math.floor(i/L.cols)*(PH+GAP);
      for(var copy=0;copy<copies;copy++){
        var cx=PAD+((i%L.cols)+copy*L.cols)*(PW+GAP);
        if(sx>=cx&&sx<=cx+PW&&sy>=cy&&sy<=cy+PH){S.slot=i;buildThumbs();$('slotEdit').scrollIntoView({block:'nearest',behavior:'smooth'});return}
      }
    }
  });

  /* ---- kamera ---- */
  function cameraHelpText(){
    if(window.isSecureContext===false)return 'Kamera memerlukan koneksi HTTPS. Buka situs melalui HTTPS atau gunakan mode Upload.';
    return 'Periksa izin kamera di browser, atau gunakan mode Upload.';
  }
  function stageMessage(kind){
    stageMsg.hidden=false;
    var html='';
    if(kind==='blocked'){
      html='<strong>Kamera tidak tersedia</strong><span>'+cameraHelpText()+'</span><div class="row center"><button class="btn" data-act="cam" type="button">Nyalakan kamera</button><button class="btn ghost" data-act="up" type="button">Upload saja</button></div>';
    }else if(kind==='upload'){
      html='<span>Pilih beberapa foto dari galeri, atau seret foto ke area ini.</span><label class="btn" for="file">Pilih foto</label>';
    }else{
      html='<strong>Siap difoto?</strong><span>Izinkan akses kamera untuk mulai.</span><div class="row center"><button class="btn" data-act="cam" type="button">Nyalakan kamera</button><button class="btn ghost" data-act="up" type="button">Upload saja</button></div>';
    }
    stageMsg.innerHTML=html;
  }
  stageMsg.addEventListener('click',function(e){
    var a=e.target.closest?e.target.closest('[data-act]'):null;if(!a)return;
    if(a.getAttribute('data-act')==='cam')startCam().catch(function(){});
    else setMode('upload');
  });
  function stopCam(){
    cameraRequest++;cameraPromise=null;
    if(S.stream){S.stream.getTracks().forEach(function(t){t.stop()});S.stream=null}
    video.hidden=true;video.srcObject=null;stageMsg.hidden=false;
  }
  function startCam(){
    if(cameraPromise)return cameraPromise;
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
      say(window.isSecureContext===false?cameraHelpText():'Browser ini tidak mendukung akses kamera. Pakai tab Upload.',true);
      stageMessage('blocked');return Promise.reject(new Error('Kamera tidak didukung'));
    }
    say('Menghubungkan ke kamera...');
    stopCam();
    var request=cameraRequest;
    var pending=navigator.mediaDevices.getUserMedia({video:{facingMode:S.facing,width:{ideal:1280},height:{ideal:960}},audio:false}).then(function(s){
      if(request!==cameraRequest){s.getTracks().forEach(function(t){t.stop()});return}
      S.stream=s;video.srcObject=s;video.hidden=false;stageMsg.hidden=true;
      video.className=S.mirror?'mirror':'';
      video.style.filter=filterDef().css==='none'?'':filterDef().css;
      say('');return video.play&&video.play();
    }).catch(function(e){
      if(request!==cameraRequest)throw e;
      stopCam();stageMessage('blocked');
      say(cameraHelpText(),true);throw e;
    });
    cameraPromise=pending;
    return pending.then(function(result){
      if(cameraPromise===pending)cameraPromise=null;
      return result;
    },function(e){
      if(cameraPromise===pending)cameraPromise=null;
      throw e;
    });
  }
  function grabVideo(){
    var vw=video.videoWidth,vh=video.videoHeight;if(!vw)return null;
    var tw=960,th=720,c=document.createElement('canvas');c.width=tw;c.height=th;var x=c.getContext('2d');
    var sr=vw/vh,tr=tw/th,sx=0,sy=0,sw=vw,sh=vh;
    if(sr>tr){sw=vh*tr;sx=(vw-sw)/2}else{sh=vw/tr;sy=(vh-sh)/2}
    if(S.mirror){x.translate(tw,0);x.scale(-1,1)}
    x.drawImage(video,sx,sy,sw,sh,0,0,tw,th);return c;
  }
  function fromBitmap(bm){
    var tw=960,th=720,c=document.createElement('canvas');c.width=tw;c.height=th;var x=c.getContext('2d');
    var bw=bm.width,bh=bm.height,sr=bw/bh,tr=tw/th,sx=0,sy=0,sw=bw,sh=bh;
    if(sr>tr){sw=bh*tr;sx=(bw-sw)/2}else{sh=bw/tr;sy=(bh-sh)/2}
    x.drawImage(bm,sx,sy,sw,sh,0,0,tw,th);return c;
  }
  function loadPhoto(file){
    if(window.createImageBitmap){
      return createImageBitmap(file).then(function(bm){
        var photo=fromBitmap(bm);
        if(bm.close)bm.close();
        return photo;
      });
    }
    return new Promise(function(resolve,reject){
      var img=new Image(),url=URL.createObjectURL(file);
      img.onload=function(){
        var photo=fromBitmap(img);
        URL.revokeObjectURL(url);
        resolve(photo);
      };
      img.onerror=function(){
        URL.revokeObjectURL(url);
        reject(new Error('File gambar tidak bisa dibaca'));
      };
      img.src=url;
    });
  }

  /* ---- suara ---- */
  var AC=null;
  function beep(freq,dur){
    if(!S.sound)return;
    try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();
      o.frequency.value=freq;o.type='sine';g.gain.value=.08;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+dur)}catch(e){}
  }
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}

  /* ---- alur pengambilan foto ---- */
  function countdown(){
    countEl.hidden=false;
    var p=Promise.resolve();
    for(var k=S.timer;k>0;k--){(function(value){p=p.then(function(){countEl.textContent=value;beep(660,.12);return sleep(1000)})})(k)}
    return p.then(function(){countEl.hidden=true;beep(990,.25);flashEl.classList.remove('go');void flashEl.offsetWidth;flashEl.classList.add('go')});
  }
  function shoot(i){
    return countdown().then(function(){var c=grabVideo();if(!c)throw new Error('no frame');S.shots[i]=c;S.cache={};S.gif=null;S.vid=null;buildThumbs();drawStrip();showFormat();return sleep(500)});
  }
  function runAll(){
    if(S.busy)return;
    if(!S.stream){
      startCam().then(function(){if(!$('app').hidden&&S.mode==='camera')runAll()}).catch(function(){});
      return;
    }
    S.busy=true;lock(true);S.slot=-1;
    for(var clearIndex=0;clearIndex<n();clearIndex++)S.shots[clearIndex]=null;
    buildThumbs();drawStrip();
    var p=Promise.resolve(),i;
    for(i=0;i<n();i++){(function(i){p=p.then(function(){say('Foto '+(i+1)+' dari '+n());return shoot(i)})})(i)}
    p.then(function(){say('Selesai. Atur tampilan dan latar, lalu simpan.')}).catch(function(){say('Pengambilan foto gagal. Coba lagi.',true)}).then(function(){S.busy=false;lock(false);countEl.hidden=true});
  }
  function retake(i){
    if(S.busy)return;
    if(S.mode==='upload'){S.retake=i;fileIn.click();return}
    if(!S.stream){say('Nyalakan kamera dulu.',true);return}
    S.busy=true;lock(true);say('Ambil ulang foto '+(i+1));
    shoot(i).then(function(){say('Foto '+(i+1)+' sudah diganti.')}).catch(function(){say('Gagal mengambil foto.',true)}).then(function(){S.busy=false;lock(false);countEl.hidden=true});
  }
  function snapOne(){
    if(S.busy)return;
    var t=S.slot,i;
    if(t<0||t>=n()){t=-1;for(i=0;i<n();i++)if(!S.shots[i]){t=i;break}}
    if(t<0){say('Semua frame sudah terisi. Pilih satu frame, lalu ketuk Ulang kamera.');return}
    if(!S.stream){
      startCam().then(function(){if(!$('app').hidden&&S.mode==='camera')retake(t)}).catch(function(){});
      return;
    }
    retake(t);
  }
  function lock(b){
    ['btnStart','btnSnap1','btnReset','btnFlip','btnTimer','btnMirror','btnHome','tabCam','tabUp'].forEach(function(id){$(id).disabled=b});
  }

  /* ---- upload ---- */
  function importFiles(files){
    if(S.busy)return;
    if(!files.length){S.retake=-1;return}
    if(files.some(function(file){return file.type&&file.type.indexOf('image/')!==0})){
      S.retake=-1;say('Pilih file gambar seperti JPG, PNG, atau WebP.',true);return;
    }
    var idx=[],i;
    if(S.retake>=0){idx=[S.retake];files=files.slice(0,1);S.retake=-1}
    else{
      for(i=0;i<n();i++)if(!S.shots[i])idx.push(i);
      if(!idx.length){for(i=0;i<n();i++){S.shots[i]=null;idx.push(i)}}
    }
    var jobs=files.slice(0,idx.length).map(function(f,k){
      return loadPhoto(f).then(function(photo){return {index:idx[k],photo:photo}});
    });
    Promise.all(jobs).then(function(photos){
      photos.forEach(function(photo){S.shots[photo.index]=photo.photo});
      S.cache={};S.gif=null;S.vid=null;buildThumbs();drawStrip();showFormat();
      var left=0;for(i=0;i<n();i++)if(!S.shots[i])left++;
      say(left?('Masih kurang '+left+' foto.'):'Semua foto sudah masuk.')
    }).catch(function(){say('Foto tidak bisa dibaca. Coba file JPG atau PNG.',true)});
  }
  fileIn.addEventListener('change',function(){
    var files=Array.prototype.slice.call(fileIn.files||[]);fileIn.value='';
    importFiles(files);
  });
  document.addEventListener('click',function(e){
    var l=e.target.closest?e.target.closest('label[for="file"]'):null;
    if(l)S.retake=-1;
  });
  stage.addEventListener('dragover',function(e){e.preventDefault();stage.classList.add('is-dragover')});
  stage.addEventListener('dragleave',function(e){if(!stage.contains(e.relatedTarget))stage.classList.remove('is-dragover')});
  stage.addEventListener('drop',function(e){
    e.preventDefault();stage.classList.remove('is-dragover');
    if(S.busy)return;
    var files=Array.prototype.slice.call(e.dataTransfer.files||[]);
    if(!files.length)return;
    setMode('upload');S.retake=-1;importFiles(files);
  });

  /* ---- mode kamera / upload ---- */
  function setMode(m){
    if(S.busy)return;
    S.mode=m;
    $('tabCam').setAttribute('aria-pressed',m==='camera');$('tabUp').setAttribute('aria-pressed',m==='upload');
    $('camControls').hidden=m==='upload';
    $('btnStart').hidden=m==='upload';$('btnSnap1').hidden=m==='upload';$('btnPick').hidden=m==='camera';
    if(m==='upload'){stopCam();stageMessage('upload')}else{stageMessage('idle')}
    say('');buildThumbs();
  }
  $('btnEnter').onclick=function(){
    $('welcome').hidden=true;$('app').hidden=false;
    window.scrollTo(0,0);$('btnStart').focus();
  };
  $('btnHome').onclick=function(){
    if(S.busy||S.making)return;
    stopCam();$('app').hidden=true;$('welcome').hidden=false;
    window.scrollTo(0,0);$('btnEnter').focus();
  };
  $('tabCam').onclick=function(){setMode('camera')};
  $('tabUp').onclick=function(){setMode('upload')};
  $('btnStart').onclick=runAll;
  $('btnSnap1').onclick=snapOne;
  $('btnFlip').onclick=function(){
    if(S.busy)return;
    S.facing=S.facing==='user'?'environment':'user';S.mirror=S.facing==='user';syncControls();
    startCam().catch(function(){});
  };
  $('btnMirror').onclick=function(){if(S.busy)return;S.mirror=!S.mirror;syncControls()};
  $('btnTimer').onclick=function(){if(S.busy)return;S.timer=S.timer===3?5:(S.timer===5?10:3);syncControls()};
  $('btnSound').onclick=function(){S.sound=!S.sound;syncControls()};
  $('btnReset').onclick=function(){if(S.busy)return;S.shots=new Array(4).fill(null);S.slot=-1;invalidate(true);buildThumbs();say('')};
  /* aksi frame terpilih */
  $('btnSlotRetake').onclick=function(){if(S.slot>=0)retake(S.slot)};
  $('btnSlotFile').onclick=function(){if(S.slot>=0&&!S.busy){S.retake=S.slot;fileIn.click()}};
  $('btnSlotSave').onclick=function(){if(S.slot>=0)saveShot(S.slot)};
  $('btnSlotDone').onclick=function(){S.slot=-1;buildThumbs()};

  Array.prototype.forEach.call($('layouts').children,function(b){
    b.onclick=function(){
      if(S.busy)return;S.layout=b.dataset.v;S.slot=-1;
      Array.prototype.forEach.call($('layouts').children,function(c){c.setAttribute('aria-pressed',c===b)});
      buildThumbs();invalidate(true);
    };
  });
  $('caption').oninput=function(){S.gif=null;S.vid=null;drawStrip()};
  $('showDate').onchange=function(){drawStrip()};

  /* ---- wizard ---- */
  function setStep(k){
    S.step=k;
    for(var i=1;i<=4;i++)$('pane'+i).hidden=i!==k;
    Array.prototype.forEach.call($('stepper').querySelectorAll('.step'),function(b){
      var s=Number(b.getAttribute('data-step'));
      b.classList.toggle('done',s<k);b.setAttribute('aria-current',s===k?'step':'false');
    });
    $('btnBack').style.visibility=k===1?'hidden':'visible';
    $('btnNext').hidden=k===4;$('btnNext').textContent=STEP_NEXT[k];
  }
  Array.prototype.forEach.call($('stepper').querySelectorAll('.step'),function(b){
    b.onclick=function(){setStep(Number(b.getAttribute('data-step')))};
  });
  $('btnBack').onclick=function(){if(S.step>1)setStep(S.step-1)};
  $('btnNext').onclick=function(){if(S.step<4)setStep(S.step+1)};

  /* ---- lembar info (tips, pratinjau penuh) ---- */
  var sheetReturnFocus=null;
  function openSheet(title,node){
    sheetReturnFocus=document.activeElement;
    $('sheetTitle').textContent=title;
    var b=$('sheetBody');b.innerHTML='';b.appendChild(node);
    $('overlay').hidden=false;$('sheetClose').focus();
  }
  function closeSheet(){
    $('overlay').hidden=true;$('sheetBody').innerHTML='';
    if(sheetReturnFocus&&sheetReturnFocus.focus)sheetReturnFocus.focus();
    sheetReturnFocus=null;
  }
  $('sheetClose').onclick=closeSheet;
  $('overlay').addEventListener('click',function(e){if(e.target===$('overlay'))closeSheet()});
  document.addEventListener('keydown',function(e){
    if($('overlay').hidden)return;
    if(e.key==='Escape'){closeSheet();return}
    if(e.key!=='Tab')return;
    var focusable=$('overlay').querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),[tabindex]:not([tabindex="-1"])');
    if(!focusable.length)return;
    var first=focusable[0],last=focusable[focusable.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
  $('btnTips').onclick=function(){
    var d=document.createElement('div');d.className='tips';
    d.innerHTML='<p><strong>Foto tetap privat.</strong> Kamera, foto yang diunggah, latar, filter, dan hasil strip diproses di browser. Foto tidak dikirim atau disimpan di server. Aplikasi tidak memuat font dari layanan pihak ketiga.</p><p><strong>Kamera atau upload.</strong> Izinkan akses kamera saat diminta, atau pindah ke Upload kapan saja. Kamera memerlukan koneksi HTTPS; kamu juga bisa memakai mode Upload.</p><p><strong>Simpan di HP.</strong> Kalau browser di dalam aplikasi (TikTok, Instagram) menolak download, buka situs ini di Chrome atau Safari, atau tekan lama gambar strip lalu pilih Simpan.</p>';
    openSheet('Tips & Privasi',d);
  };
  $('btnFull').onclick=function(){
    if(!complete())return;
    var img=new Image();img.src=strip.toDataURL('image/png');img.alt='Pratinjau penuh photo strip';img.className='full-img';
    openSheet('Pratinjau penuh',img);
  };

  /* ---- hasil ---- */
  function complete(){for(var i=0;i<n();i++)if(!S.shots[i])return false;return true}
  function save(blob,name){
    var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(u)},4000);
  }
  function saveShot(i){
    if(!S.shots[i])return;
    S.shots[i].toBlob(function(blob){
      if(blob)save(blob,'cekidot-foto-'+(i+1)+'.png');
      else say('Foto tidak bisa disimpan. Coba lagi.',true);
    },'image/png');
  }
  function showFormat(){
    var ok=complete();
    ['btnDl','btnGif','btnVid','btnFull','btnShare'].forEach(function(id){$(id).disabled=!ok||S.making});
  }
  $('btnDl').onclick=function(){
    if(!complete())return;
    strip.toBlob(function(b){
      if(b)save(b,'cekidot-strip.png');
      else say('Strip tidak bisa disiapkan untuk diunduh. Coba lagi.',true);
    },'image/png');
  };
  $('btnGif').onclick=function(){
    if(!complete()||S.making)return;
    S.making=true;showFormat();say('Membuat GIF...');
    getGif().then(function(g){save(g.blob,'cekidot.gif');say('GIF tersimpan.')}).catch(function(){say('GIF gagal dibuat di browser ini.',true)}).then(function(){S.making=false;showFormat()});
  };
  $('btnVid').onclick=function(){
    if(!complete()||S.making)return;
    S.making=true;showFormat();say('Merekam video 5 detik...');
    getVideo().then(function(v){save(v.blob,'cekidot.'+v.ext);say('Video tersimpan.')}).catch(function(){say('Browser ini belum mendukung rekam video.',true)}).then(function(){S.making=false;showFormat()});
  };
  $('btnShare').onclick=function(){
    if(!complete())return;
    strip.toBlob(function(b){
      if(!b)return;
      var file;try{file=new File([b],'cekidot-strip.png',{type:'image/png'})}catch(e){file=null}
      if(file&&navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){
        navigator.share({files:[file],title:'Cekidot'}).catch(function(e){
          if(e&&e.name!=='AbortError')say('Strip tidak bisa dibagikan. Coba unduh PNG.',true);
        });
      }else{
        save(b,'cekidot-strip.png');say('Browser ini tidak bisa berbagi langsung. Strip diunduh sebagai PNG.');
      }
    },'image/png');
  };

  /* ---- encoder GIF (palet 216 warna + abu, tanpa library) ---- */
  function palette(){
    var p=new Uint8Array(768),i=0,r,g,b;
    for(r=0;r<6;r++)for(g=0;g<6;g++)for(b=0;b<6;b++){p[i*3]=r*51;p[i*3+1]=g*51;p[i*3+2]=b*51;i++}
    for(;i<256;i++){var v=Math.round((i-216)/39*255);p[i*3]=p[i*3+1]=p[i*3+2]=v}
    return p;
  }
  function lzw(idx){
    var clear=256,eoi=257,bits=9,next=258,dict=new Map(),out=[],cur=0,cb=0;
    function emit(c){cur|=c<<cb;cb+=bits;while(cb>=8){out.push(cur&255);cur>>=8;cb-=8}}
    function grow(){if(next>(1<<bits)-1&&bits<12)bits++}
    emit(clear);var prefix=idx[0],k,key;
    for(var i=1;i<idx.length;i++){
      k=idx[i];key=(prefix<<8)|k;
      if(dict.has(key)){prefix=dict.get(key)}
      else{
        emit(prefix);grow();
        if(next<4096){dict.set(key,next++)}else{emit(clear);dict.clear();next=258;bits=9}
        prefix=k;
      }
    }
    emit(prefix);grow();emit(eoi);if(cb>0)out.push(cur&255);
    return out;
  }
  function getGif(){
    if(S.gif)return Promise.resolve(S.gif);
    return new Promise(function(resolve,reject){
      setTimeout(function(){
        try{
          var pal=palette(),bytes=[],w=PW,h=PH,i,j;
          var w16=function(v){bytes.push(v&255,(v>>8)&255)};
          'GIF89a'.split('').forEach(function(c){bytes.push(c.charCodeAt(0))});
          w16(w);w16(h);bytes.push(0xF7,0,0);
          for(i=0;i<768;i++)bytes.push(pal[i]);
          bytes.push(0x21,0xFF,0x0B);'NETSCAPE2.0'.split('').forEach(function(c){bytes.push(c.charCodeAt(0))});bytes.push(3,1,0,0,0);
          for(i=0;i<n();i++){
            var im=filtered(i).getContext('2d').getImageData(0,0,w,h).data,idx=new Uint8Array(w*h);
            for(j=0;j<w*h;j++){
              var r=Math.round(im[j*4]/51),g=Math.round(im[j*4+1]/51),b=Math.round(im[j*4+2]/51);
              idx[j]=r*36+g*6+b;
            }
            bytes.push(0x21,0xF9,4,0);w16(i===n()-1?150:80);bytes.push(0,0);
            bytes.push(0x2C);w16(0);w16(0);w16(w);w16(h);bytes.push(0,8);
            var data=lzw(idx);
            for(j=0;j<data.length;j+=255){var ch=data.slice(j,j+255);bytes.push(ch.length);for(var q=0;q<ch.length;q++)bytes.push(ch[q])}
            bytes.push(0);
          }
          bytes.push(0x3B);
          S.gif={blob:new Blob([new Uint8Array(bytes)],{type:'image/gif'})};
          resolve(S.gif);
        }catch(e){reject(e)}
      },30);
    });
  }

  /* ---- video 5 detik ---- */
  function getVideo(){
    if(S.vid)return Promise.resolve(S.vid);
    return new Promise(function(resolve,reject){
      if(!window.MediaRecorder){reject(new Error('unsupported'));return}
      var c=document.createElement('canvas');c.width=640;c.height=480;var x=c.getContext('2d');
      var types=['video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'],mt='';
      for(var i=0;i<types.length;i++){if(MediaRecorder.isTypeSupported(types[i])){mt=types[i];break}}
      var stream=c.captureStream?c.captureStream(30):null;
      if(!stream){reject(new Error('unsupported'));return}
      var rec;try{rec=new MediaRecorder(stream,mt?{mimeType:mt}:undefined)}catch(e){reject(e);return}
      var chunks=[],total=5000,per=total/n(),t0=performance.now(),f=frameDef(),settled=false;
      function stopStream(){stream.getTracks().forEach(function(track){track.stop()})}
      rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
      rec.onstop=function(){
        if(settled)return;
        settled=true;stopStream();
        if(!chunks.length){reject(new Error('empty recording'));return}
        var type=rec.mimeType||mt||'video/webm',ext=type.indexOf('mp4')>-1?'mp4':'webm';
        S.vid={blob:new Blob(chunks,{type:type}),ext:ext};resolve(S.vid);
      };
      rec.onerror=function(e){
        if(settled)return;
        settled=true;stopStream();reject(e.error||new Error('recording failed'));
      };
      try{rec.start()}catch(e){settled=true;stopStream();reject(e);return}
      (function tick(){
        if(settled)return;
        var t=performance.now()-t0;
        if(t>=total){
          try{rec.stop()}catch(e){settled=true;stopStream();reject(e)}
          return;
        }
        var k=Math.min(n()-1,Math.floor(t/per)),local=t-k*per;
        x.fillStyle=f.bg;x.fillRect(0,0,640,480);
        x.drawImage(filtered(k),24,18,592,444);
        if(local<250&&k>0){x.globalAlpha=1-local/250;x.drawImage(filtered(k-1),24,18,592,444);x.globalAlpha=1}
        requestAnimationFrame(tick);
      })();
    });
  }

  /* ---- mulai ---- */
  buildChips();setMode('camera');setStep(1);syncControls();
  drawStrip();showFormat();
  finishBoot();
  if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('34px "Bowlby One"'),document.fonts.load('700 64px "DM Sans"')]).then(drawStrip).catch(function(){})}
})();
