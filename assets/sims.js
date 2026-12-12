/* ===== Simuladores ===== */
(function(){
  const nf=(v,d=0)=>Number(v).toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
  const pct=(v,d=1)=>nf(v*100,d)+' %';
  const $=id=>document.getElementById(id);

  /* Controles: deslizador + caja numérica sincronizados */
  function controls(box,defs,onChange){
    const st={};
    box.innerHTML='';
    defs.forEach(d=>{
      st[d.id]=d.val;
      const w=document.createElement('div');
      w.innerHTML='<label>'+d.label+'</label><div class="row"><input type="range" min="'+d.min+'" max="'+d.max+'" step="'+(d.step||1)+'" value="'+d.val+'"><input type="number" step="'+(d.step||1)+'" value="'+d.val+'"></div>';
      const [r,n]=w.querySelectorAll('input');
      r.addEventListener('input',()=>{n.value=r.value;st[d.id]=+r.value;onChange(st);});
      n.addEventListener('input',()=>{r.value=n.value;st[d.id]=+n.value||0;onChange(st);});
      d._r=r;d._n=n;
      box.appendChild(w);
    });
    st._set=vals=>{defs.forEach(d=>{if(vals[d.id]!==undefined){st[d.id]=vals[d.id];d._r.value=vals[d.id];d._n.value=vals[d.id];}});onChange(st);};
    onChange(st);
    return st;
  }
  function presets(box,list,st){box.innerHTML='';list.forEach(p=>{const b=document.createElement('button');b.className='btn ghost';b.textContent=p.n;b.onclick=()=>st._set(p.v);box.appendChild(b);});}
  const kpi=(l,v,c)=>'<div class="kpi '+(c||'')+'"><small>'+l+'</small><b>'+v+'</b></div>';
  const verdict=(c,t)=>'<div class="verdict '+c+'">'+t+'</div>';

  /* SVG helpers */
  function svgBars(svg,items,o){ // items: {l,v,c}
    o=o||{};const W=640,H=+svg.getAttribute('viewBox').split(' ')[3],pad=46,base=H-44;
    const vals=items.map(i=>i.v).concat(o.lines?o.lines.map(l=>l.v):[]);
    const max=Math.max(1,...vals.map(Math.abs)),hasNeg=vals.some(v=>v<0);
    const top=24,zero=hasNeg?top+(base-top)*(Math.max(...vals,0)/(Math.max(...vals,0)+Math.abs(Math.min(...vals,0))||1)):base;
    const sc=(base-top)/(hasNeg?(Math.max(...vals,0)+Math.abs(Math.min(...vals,0))):max);
    const bw=Math.min(90,(W-pad*2)/items.length*0.6),gap=(W-pad*2)/items.length;
    let s='<line x1="'+pad+'" x2="'+(W-pad)+'" y1="'+zero+'" y2="'+zero+'" stroke="#9fb0c3"/>';
    items.forEach((it,i)=>{const x=pad+gap*i+(gap-bw)/2,h=Math.abs(it.v)*sc,y=it.v>=0?zero-h:zero;
      s+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+Math.max(h,1)+'" rx="6" fill="'+it.c+'"/>';
      s+='<text x="'+(x+bw/2)+'" y="'+(it.v>=0?y-6:y+h+15)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#0f2a4a">'+nf(it.v)+'</text>';
      s+='<text x="'+(x+bw/2)+'" y="'+(H-22)+'" text-anchor="middle" font-size="12.5" fill="#1c2733">'+it.l+'</text>';
      if(it.l2)s+='<text x="'+(x+bw/2)+'" y="'+(H-7)+'" text-anchor="middle" font-size="11" fill="#5d6b7a">'+it.l2+'</text>';});
    (o.lines||[]).forEach(l=>{const y=zero-l.v*sc;s+='<line x1="'+pad+'" x2="'+(W-pad)+'" y1="'+y+'" y2="'+y+'" stroke="'+l.c+'" stroke-width="2.5" stroke-dasharray="7 5"/><text x="'+(W-pad)+'" y="'+(y-6)+'" text-anchor="end" font-size="12" font-weight="700" fill="'+l.c+'">'+l.l+' '+nf(l.v)+'</text>';});
    svg.innerHTML=s;
  }
  const C={navy:'#0f2a4a',blue:'#2c6aa0',sky:'#5ea3d8',gold:'#c9a14a',ok:'#2e8b57',bad:'#c0392b',grey:'#9fb0c3'};

  /* 1 · ¿Dónde está el beneficio? (cascada) */
  if($('sim-caja')){
    controls($('sc-ctrl'),[
      {id:'b',label:'Beneficio neto (miles €)',min:-500,max:1500,step:10,val:500},
      {id:'am',label:'Amortizaciones (no son salida de caja)',min:0,max:500,step:10,val:100},
      {id:'cl',label:'Aumento de clientes',min:-500,max:800,step:10,val:300},
      {id:'ex',label:'Aumento de existencias',min:-500,max:800,step:10,val:200},
      {id:'pr',label:'Aumento de proveedores',min:-500,max:800,step:10,val:100},
      {id:'inv',label:'Inversiones en inmovilizado',min:0,max:1000,step:10,val:250},
      {id:'d',label:'Nueva deuda (− si devolvemos)',min:-500,max:800,step:10,val:400},
      {id:'div',label:'Dividendos',min:0,max:500,step:10,val:0}
    ],s=>{
      const steps=[['Beneficio',s.b],['+Amort.',s.am],['−Δ Clientes',-s.cl],['−Δ Exist.',-s.ex],['+Δ Prov.',s.pr],['−Invers.',-s.inv],['+Δ Deuda',s.d],['−Divid.',-s.div]];
      const dc=steps.reduce((a,x)=>a+x[1],0),op=s.b+s.am-s.cl-s.ex+s.pr;
      $('sc-kpis').innerHTML=kpi('Beneficio',nf(s.b))+kpi('Caja generada por operaciones',nf(op),op>=0?'ok':'bad')+kpi('Variación de caja',nf(dc),dc>=0?'ok':'bad');
      // cascada
      const svg=$('sc-chart'),W=640,H=300,pad=30,base=250,top=20;let run=0;const pts=[];
      steps.forEach(x=>{pts.push([run,run+x[1]]);run+=x[1];});pts.push([0,run]);
      const all=pts.flat(),mx=Math.max(...all,0),mn=Math.min(...all,0),sc=(base-top)/((mx-mn)||1),y=v=>top+(mx-v)*sc;
      const gw=(W-pad*2)/(steps.length+1),bw=gw*0.62;let g='<line x1="'+pad+'" x2="'+(W-pad)+'" y1="'+y(0)+'" y2="'+y(0)+'" stroke="#9fb0c3"/>';
      pts.forEach((p,i)=>{const last=i===steps.length,x=pad+gw*i+(gw-bw)/2,y1=y(Math.max(p[0],p[1])),h=Math.max(Math.abs(y(p[0])-y(p[1])),1);
        const v=last?run:steps[i][1],col=last?(run>=0?C.ok:C.bad):(i===0?C.navy:(v>=0?C.sky:C.gold));
        g+='<rect x="'+x+'" y="'+y1+'" width="'+bw+'" height="'+h+'" rx="4" fill="'+col+'"/>';
        g+='<text x="'+(x+bw/2)+'" y="'+(y1-5)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#0f2a4a">'+nf(v)+'</text>';
        g+='<text x="'+(x+bw/2)+'" y="'+(H-22)+'" text-anchor="middle" font-size="11.5" fill="#1c2733">'+(last?'Δ Caja':steps[i][0])+'</text>';});
      svg.innerHTML=g;
      $('sc-verdict').innerHTML=dc<0&&s.b>0?verdict('bad','La empresa gana '+nf(s.b)+' pero su caja baja '+nf(-dc)+': el beneficio está "escondido" en clientes, existencias o inversiones.'):
        dc>=0&&s.b<0?verdict('warn','Pierde dinero pero la caja sube: está liberando circulante o endeudándose. No significa que el negocio vaya bien.'):
        verdict('ok','Variación de caja: '+nf(dc)+'. Beneficio ≠ caja: compara las dos cifras.');
    });
  }

  /* 2 · NOF – FM – Déficit */
  if($('sim-nof')){
    const st=controls($('sn-ctrl'),[
      {id:'v',label:'Ventas anuales (miles €)',min:500,max:60000,step:100,val:3600},
      {id:'cm',label:'Compras / consumo (% de ventas)',min:0,max:95,step:1,val:70},
      {id:'dc',label:'Días de cobro',min:0,max:200,step:1,val:60},
      {id:'de',label:'Días de existencias (sobre consumo)',min:0,max:200,step:1,val:60},
      {id:'dp',label:'Días de pago pactados',min:0,max:150,step:1,val:60},
      {id:'ca',label:'Caja operativa necesaria',min:0,max:3000,step:10,val:50},
      {id:'fp',label:'Fondos propios',min:0,max:40000,step:50,val:900},
      {id:'dl',label:'Deuda a largo plazo',min:0,max:20000,step:50,val:400},
      {id:'in',label:'Activo no corriente (inmovilizado)',min:0,max:30000,step:50,val:1000},
      {id:'rn',label:'Recursos negociados disponibles (póliza)',min:0,max:10000,step:50,val:300}
    ],s=>{
      const vd=s.v/365,cd=s.v*s.cm/100/365,cli=vd*s.dc,ex=cd*s.de,pr=cd*s.dp;
      const nof=s.ca+cli+ex-pr,fm=s.fp+s.dl-s.in,nrn=nof-fm,def=nrn-s.rn;
      $('sn-kpis').innerHTML=kpi('Clientes',nf(cli))+kpi('Existencias',nf(ex))+kpi('Proveedores',nf(pr))+
        kpi('NOF',nf(nof),nof<0?'ok':'')+kpi('NOF / ventas',pct(nof/s.v))+kpi('FM',nf(fm),fm<0?'warn':'')+
        kpi('NOF − FM (necesario)',nf(nrn))+kpi(def>0?'DÉFICIT':'Excedente / holgura',nf(Math.abs(def)),def>0?'bad':'ok');
      svgBars($('sn-chart'),[{l:'NOF',v:nof,c:C.blue,l2:'lo que necesito'},{l:'FM',v:fm,c:C.navy,l2:'permanente'},{l:'NOF − FM',v:nrn,c:C.gold,l2:'a negociar'},{l:'Póliza',v:s.rn,c:C.grey,l2:'disponible'}],{lines:[{v:fm+s.rn,c:def>0?C.bad:C.ok,l:'FM + póliza ='}]});
      let t;
      if(nof<0)t=verdict('ok','NOF negativas: las operaciones <b>generan</b> financiación ('+nf(-nof)+'). Es el modelo Carrefour. Cuidado si caen las ventas: esa financiación se reduce.');
      else if(def>0)t=verdict('bad','Faltan '+nf(def)+' miles €. Si no se corrige, aparecerán los síntomas: caja por debajo de lo necesario, proveedores forzados o excesos con el banco.');
      else if(nrn<0)t=verdict('ok','El FM cubre de sobra las NOF: hay excedente de '+nf(-nrn)+' (sin usar la póliza).');
      else t=verdict('ok','Se necesita negociar '+nf(nrn)+' y hay '+nf(s.rn)+' disponibles: holgura de '+nf(-def)+'.');
      $('sn-verdict').innerHTML=t;
    });
    presets($('sn-presets'),[
      {n:'Distribuidora típica',v:{v:3600,cm:70,dc:60,de:60,dp:60,ca:50,fp:900,dl:400,in:1000,rn:300}},
      {n:'Hipermercado (Carrefour)',v:{v:20000,cm:85,dc:2,de:25,dp:55,ca:150,fp:1500,dl:800,in:3500,rn:0}},
      {n:'Fabricante cíclico (Fresatrice)',v:{v:50000,cm:70,dc:95,de:121,dp:65,ca:500,fp:23000,dl:10000,in:19000,rn:5000}},
      {n:'Servicios cobro lento (Columba)',v:{v:4000,cm:55,dc:190,de:0,dp:40,ca:100,fp:1200,dl:300,in:300,rn:400}}
    ],st);
  }

  /* 3 · Días ↔ euros */
  if($('sim-dias')){
    controls($('sd-ctrl'),[
      {id:'v',label:'Ventas (o compras) anuales (€)',min:100000,max:20000000,step:10000,val:3600000},
      {id:'a',label:'Días actuales',min:0,max:240,step:1,val:90},
      {id:'o',label:'Días objetivo',min:0,max:240,step:1,val:60},
      {id:'b',label:'Base del año (360 o 365)',min:360,max:365,step:5,val:360}
    ],s=>{const d=s.v/s.b,act=d*s.a,obj=d*s.o,lib=act-obj;
      $('sd-kpis').innerHTML=kpi('Venta diaria',nf(d)+' €')+kpi('Saldo actual',nf(act)+' €')+kpi('Saldo objetivo',nf(obj)+' €')+kpi(lib>=0?'Dinero liberado':'Dinero adicional',nf(Math.abs(lib))+' €',lib>=0?'ok':'bad');
      $('sd-verdict').innerHTML=verdict(lib>=0?'ok':'bad',(lib>=0?'Reducir ':'Aumentar ')+Math.abs(s.a-s.o)+' días '+(lib>=0?'libera ':'consume ')+nf(Math.abs(lib))+' €. No cambia el beneficio, cambia la caja (las NOF).');});
  }

  /* 4 · Crecimiento */
  if($('sim-crec')){
    const st=controls($('sg-ctrl'),[
      {id:'v',label:'Ventas actuales (miles €)',min:500,max:30000,step:100,val:5400},
      {id:'g',label:'Crecimiento anual de ventas (%)',min:-30,max:80,step:1,val:20},
      {id:'n',label:'NOF / ventas (%)',min:-20,max:80,step:0.5,val:28.3},
      {id:'fm',label:'FM actual',min:-3000,max:10000,step:10,val:100},
      {id:'bn',label:'Beneficio neto (% ventas)',min:-10,max:20,step:0.1,val:4.6},
      {id:'pay',label:'Dividendos (% del beneficio)',min:0,max:100,step:5,val:0},
      {id:'inv',label:'Inversión en inmovilizado año 1',min:0,max:5000,step:10,val:250},
      {id:'dlp',label:'Nueva deuda LP año 1',min:0,max:5000,step:10,val:0},
      {id:'lim',label:'Límite de financiación a corto',min:0,max:10000,step:10,val:1200}
    ],s=>{
      const rows=[];let v=s.v,fm=s.fm;
      for(let y=1;y<=3;y++){v=v*(1+s.g/100);const b=v*s.bn/100;fm=fm+b*(1-s.pay/100)-(y===1?s.inv-s.dlp:0);
        const nof=v*s.n/100;rows.push({y,v,nof,fm,need:nof-fm,def:nof-fm-s.lim});}
      const r1=rows[0],worst=rows.reduce((a,r)=>r.def>a.def?r:a,rows[0]);
      $('sg-kpis').innerHTML=kpi('Ventas año 1',nf(r1.v))+kpi('NOF año 1',nf(r1.nof))+kpi('FM año 1',nf(r1.fm))+kpi('Necesidad a corto año 1',nf(r1.need))+
        kpi(r1.def>0?'Falta año 1':'Holgura año 1',nf(Math.abs(r1.def)),r1.def>0?'bad':'ok');
      // gráfico 3 años: NOF vs FM+límite
      const items=[];rows.forEach(r=>{items.push({l:'NOF',l2:'año '+r.y,v:r.nof,c:C.blue});items.push({l:'FM + lím.',l2:'año '+r.y,v:r.fm+s.lim,c:r.def>0?C.bad:C.ok});});
      svgBars($('sg-chart'),items);
      $('sg-verdict').innerHTML=worst.def>0?verdict('bad','En el año '+worst.y+' faltarían '+nf(worst.def)+'. Opciones: mejorar días (bajar NOF/ventas), financiar la inversión a largo, retener beneficio, ampliar capital o crecer menos.'):
        verdict('ok','El crecimiento es financiable con los recursos previstos (holgura mínima '+nf(-worst.def)+').');
    });
    presets($('sg-presets'),[
      {n:'ALBOR: crecer sin cambiar',v:{v:5400,g:20,n:28.3,fm:100,bn:4.6,pay:0,inv:250,dlp:0,lim:1200}},
      {n:'ALBOR: crecer mejor',v:{v:5400,g:20,n:20.2,fm:100,bn:4.6,pay:0,inv:250,dlp:250,lim:1200}},
      {n:'Clarity (NOF 20 %, crecer 20 %)',v:{v:11751,g:20,n:20,fm:-1500,bn:5,pay:0,inv:0,dlp:0,lim:3000}}
    ],st);
  }

  /* 5 · Pronto pago */
  if($('sim-pp')){
    controls($('sp-ctrl'),[
      {id:'d',label:'Descuento por pronto pago (%)',min:0.5,max:10,step:0.1,val:2.5},
      {id:'t',label:'Días que se adelanta el cobro',min:5,max:120,step:1,val:45},
      {id:'p',label:'Coste de mi póliza de crédito (% anual)',min:0,max:15,step:0.25,val:6}
    ],s=>{const d=s.d/100,cp=d/(1-d),tae=Math.pow(1+cp,365/s.t)-1,simple=cp*365/s.t;
      $('sp-kpis').innerHTML=kpi('Coste del periodo',pct(cp,2))+kpi('Coste anual simple',pct(simple))+kpi('TAE (compuesto)',pct(tae),tae*100>s.p?'bad':'ok');
      $('sp-verdict').innerHTML=verdict(tae*100>s.p?'bad':'ok','Dar un '+nf(s.d,1)+' % por cobrar '+s.t+' días antes cuesta un '+pct(tae)+' anual. '+(tae*100>s.p?'Es más caro que la póliza ('+nf(s.p,2)+' %): solo compensa si hay riesgo de impago o no hay otra financiación.':'Es más barato que la póliza: puede compensar.')+' Visto desde el cliente: si me ofrecen este descuento, pagar antes es una inversión al '+pct(tae)+'.');});
  }

  /* 6 · Límite de crédito */
  if($('sim-limite')){
    controls($('sl-ctrl'),[
      {id:'v',label:'Ventas anuales previstas al cliente (€)',min:1000,max:500000,step:1000,val:60000},
      {id:'l',label:'Límite de crédito concedido (€)',min:1000,max:200000,step:1000,val:10000},
      {id:'m',label:'Coste mercancía (% ventas)',min:0,max:95,step:1,val:70},
      {id:'lg',label:'Costes logísticos (%)',min:0,max:30,step:1,val:8},
      {id:'co',label:'Coste comercial (%)',min:0,max:30,step:1,val:4},
      {id:'f',label:'Coste financiero (%)',min:0,max:10,step:0.5,val:1}
    ],s=>{const cv=(s.m+s.lg+s.co)/100,mc=s.v*(1-cv-s.f/100),perd=s.l*cv+s.l*s.f/100,anos=perd/mc;
      $('sl-kpis').innerHTML=kpi('Margen de contribución anual',nf(mc)+' €')+kpi('Pérdida potencial si impaga',nf(perd)+' €','bad')+kpi('Tiempo para recuperarla',mc>0?nf(anos*12,1)+' meses':'nunca',anos>1?'bad':'ok');
      $('sl-verdict').innerHTML=verdict(anos>1?'bad':'ok','Si este cliente impaga todo el límite, harían falta '+(mc>0?nf(anos*12,1)+' meses':'—')+' de su margen para recuperar la pérdida. La pérdida real es el coste de lo entregado, no la factura entera.');});
  }

  /* 7 · Scoring */
  if($('sim-score')){
    controls($('ss-ctrl'),[
      {id:'e',label:'Experiencias previas (0–10) · peso 60 %',min:0,max:10,step:1,val:7},
      {id:'f',label:'Información financiera (0–10) · peso 15 %',min:0,max:10,step:1,val:5},
      {id:'p',label:'Propietarios / dueños (0–10) · peso 15 %',min:0,max:10,step:1,val:6},
      {id:'s',label:'Sector (0–10) · peso 10 %',min:0,max:10,step:1,val:4}
    ],s=>{const t=s.e*.6+s.f*.15+s.p*.15+s.s*.1;
      $('ss-kpis').innerHTML=kpi('Puntuación ponderada',nf(t,2)+' / 10',t>=7?'ok':t>=5?'warn':'bad');
      $('ss-verdict').innerHTML=t>=7?verdict('ok','Cliente fiable: conceder crédito con límite y seguimiento normal.'):t>=5?verdict('warn','Conceder con límite reducido, medio de cobro seguro o seguro de crédito; revisar con más frecuencia.'):verdict('bad','Vender al contado o con garantías.');});
  }

  /* 8 · Banco */
  if($('sim-banco')){
    const st=controls($('sb-ctrl'),[
      {id:'d',label:'Deuda financiera total (miles €)',min:0,max:20000,step:10,val:1278},
      {id:'e',label:'EBITDA',min:-500,max:5000,step:5,val:352},
      {id:'i',label:'Gastos financieros',min:0,max:1000,step:1,val:106},
      {id:'b',label:'Beneficio neto',min:-1000,max:3000,step:1,val:13},
      {id:'a',label:'Amortizaciones',min:0,max:2000,step:1,val:242},
      {id:'p',label:'Principal a devolver al año',min:0,max:3000,step:5,val:200}
    ],s=>{const de=s.e>0?s.d/s.e:Infinity,cov=s.i>0?s.e/s.i:Infinity,fg=s.b+s.a,yrs=fg>0?s.d/fg:Infinity;
      const c1=de<3?'ok':de<=5?'warn':'bad',c2=cov>5?'ok':cov>=2?'warn':'bad',c3=fg>=s.p?'ok':fg>=s.p*0.7?'warn':'bad';
      const f=v=>isFinite(v)?nf(v,1):'∞';
      $('sb-kpis').innerHTML=kpi('Deuda / EBITDA',f(de)+' ×',c1)+kpi('EBITDA / intereses',f(cov)+' ×',c2)+kpi('Fondos generados',nf(fg),fg>0?'':'bad')+kpi('FG vs principal anual',nf(fg-s.p),c3)+kpi('Años para devolver con FG',f(yrs));
      const bad=[c1,c2,c3].filter(x=>x==='bad').length,warn=[c1,c2,c3].filter(x=>x==='warn').length;
      $('sb-verdict').innerHTML=bad?verdict('bad','Capacidad de pago débil: el banco pedirá explicaciones, plan de acción y probablemente garantías (y subirá el precio).'):warn?verdict('warn','Zona de vigilancia: hay que convencer al banco con previsiones creíbles y transparencia.'):verdict('ok','Capacidad de pago holgada: buena posición para negociar precio y condiciones.');});
    presets($('sb-presets'),[
      {n:'Envases de Levante 2008',v:{d:1278,e:352,i:106,b:13,a:242,p:200}},
      {n:'Ofipro 2012',v:{d:2068,e:145,i:145,b:-114,a:142,p:295}},
      {n:'Clarity 2005',v:{d:3901,e:185,i:87,b:24,a:61,p:350}},
      {n:'Empresa sana',v:{d:1000,e:600,i:40,b:300,a:150,p:200}}
    ],st);
  }

  /* 9 · Clarity: deuda vs capital */
  if($('sim-clarity')){
    controls($('sk-ctrl'),[
      {id:'n',label:'Necesidad de financiación (miles €)',min:500,max:6000,step:100,val:3000},
      {id:'k',label:'% que se financia con capital',min:0,max:100,step:5,val:100},
      {id:'pr',label:'Precio por acción nueva (€)',min:50,max:1000,step:10,val:300},
      {id:'a',label:'Acciones actuales',min:1000,max:100000,step:1000,val:20000},
      {id:'dx',label:'Deuda existente (miles €)',min:0,max:10000,step:50,val:3544},
      {id:'eb',label:'EBITDA previsto 2007 (miles €)',min:-500,max:5000,step:10,val:1024},
      {id:'r',label:'Tipo de interés nueva deuda (%)',min:0,max:12,step:0.25,val:4}
    ],s=>{const cap=s.n*s.k/100,deu=s.n-cap,nuevas=cap*1000/s.pr,pctN=nuevas/(s.a+nuevas),pre=s.a*s.pr/1000,post=pre+cap,
        dt=s.dx+deu,de=s.eb>0?dt/s.eb:Infinity,int=deu*s.r/100;
      $('sk-kpis').innerHTML=kpi('Capital aportado',nf(cap))+kpi('Nueva deuda',nf(deu))+kpi('Acciones nuevas',nf(nuevas))+
        kpi('% del nuevo socio',pct(pctN),pctN>0.5?'bad':pctN>0.25?'warn':'')+kpi('Valor antes (pre-money)',nf(pre))+kpi('Valor después (post-money)',nf(post))+
        kpi('Deuda total / EBITDA 2007',isFinite(de)?nf(de,1)+' ×':'∞',de>5?'bad':de>3?'warn':'ok')+kpi('Intereses extra / año',nf(int));
      svgBars($('sk-chart'),[{l:'% familia',v:Math.round((1-pctN)*100),c:C.navy},{l:'% nuevo socio',v:Math.round(pctN*100),c:C.gold},{l:'Deuda/EBITDA ×10',v:isFinite(de)?Math.round(de*10):0,c:de>5?C.bad:de>3?C.gold:C.ok}]);
      $('sk-verdict').innerHTML=verdict(de>5?'bad':pctN>0.3?'warn':'ok',(de>5?'Demasiada deuda para el EBITDA: el banco difícilmente la daría y el riesgo para la familia es alto. ':'')+(pctN>0?'La familia cede un '+pct(pctN)+' de la empresa. ':'La familia mantiene el 100 %. ')+'Recuerda: la deuda hay que devolverla pase lo que pase; el socio cobra si hay dividendos o plusvalía.');});
  }

  /* 10 · Flujos de caja (estructura del Excel de clase) */
  if($('sim-flujos')){
    // Supuestos que se autocalculan
    const SUP={t:25, amBase:150, vida:10, deuda0:1500, r:5};
    const sg=v=>{v=Math.round(v)+0;return (v>0?'+':'')+nf(v);};
    function calc(s){
      const am=SUP.amBase+s.cx/SUP.vida;                 // amortización: inmovilizado previo + inversión nueva a 10 años
      const ebit=s.e-am;
      const impEbit=ebit*SUP.t/100;
      const fgo=ebit-impEbit+am;                          // FGO = EBIT(1−t) + amortización
      const fcl=fgo-s.dn-s.cx;                            // FCL = FGO − ΔNOF − inversiones
      const intereses=(SUP.deuda0+Math.max(s.dd,0)/2)*SUP.r/100; // interés sobre la deuda media
      const intN=intereses*(1-SUP.t/100);
      const fcd=fcl+s.dd-intN;                            // FCD = FCL + Δdeuda − intereses(1−t)
      const fcc=fcd+s.k-s.dv;                             // FCCapital = FCD + ampliación − dividendos
      const bn=(ebit-intereses)*(1-SUP.t/100);
      return {am,ebit,impEbit,fgo,fcl,intereses,intN,fcd,fcc,bn};
    }
    const defs=[
      {id:'e',label:'EBITDA',min:-300,max:3000,step:10,val:800},
      {id:'dn',label:'Δ NOF (+ suben · − se liberan)',min:-1000,max:2000,step:10,val:200},
      {id:'cx',label:'Inversiones',min:0,max:4000,step:10,val:300},
      {id:'dd',label:'Deuda (+ nueva · − devolución)',min:-1500,max:3000,step:10,val:0},
      {id:'k',label:'Ampliación de capital',min:0,max:3000,step:10,val:0},
      {id:'dv',label:'Dividendos',min:0,max:1500,step:10,val:150}
    ];
    let base=null,cur=null,openTip=null;
    const ROWS=[
      ['EBIT',r=>r.ebit],
      ['− Impuestos ('+SUP.t+' %)',r=>-r.impEbit],
      ['+ Amortización',r=>r.am],
      ['tot','FGO',r=>r.fgo,'fgo'],
      ['− Δ NOF',(r,s)=>-s.dn],
      ['− Inversiones',(r,s)=>-s.cx],
      ['tot','FCL',r=>r.fcl,'fcl'],
      ['± Deuda',(r,s)=>s.dd],
      ['− Intereses × (1−t)',r=>-r.intN],
      ['tot','FCD',r=>r.fcd,'fcd'],
      ['+ Ampliación',(r,s)=>s.k],
      ['− Dividendos',(r,s)=>-s.dv],
      ['tot','FCCapital <small>(Δ caja)</small>',r=>r.fcc,'fcc']
    ];
    // Ventanas informativas de cada flujo: qué es, qué transmite, para qué decidir y cómo se calcula
    const INFO={
      fgo:{t:'FGO · Flujo generado por las operaciones',
        que:'El dinero que genera la actividad ordinaria del negocio en el año (vender, producir, comprar), antes de invertir y de decidir cómo se financia.',
        trans:'Es el "motor" de la empresa: indica si el negocio, tal como funciona, produce caja. Depende de la rentabilidad (margen y costes), no de la financiación.',
        dec:'Si es bajo o negativo, el problema es de <b>rentabilidad</b>: hay que actuar sobre precios, margen o estructura, y no se arregla con más deuda. Marca cuánta inversión y cuánta deuda puede soportar el negocio.',
        calc:'EBIT × (1 − t) + Amortizaciones   (≈ EBITDA − impuestos sobre el EBIT)',
        now:(r,s)=>nf(Math.round(r.ebit))+' × (1 − '+SUP.t+' %) + '+nf(Math.round(r.am))+' = <b>'+nf(Math.round(r.fgo))+'</b>'},
      fcl:{t:'FCL · Flujo de caja libre',
        que:'Lo que queda del FGO después de invertir en el negocio: en NOF (clientes, existencias, proveedores) y en inmovilizado.',
        trans:'La caja que genera el negocio para <b>todos</b> los que lo financian (bancos y accionistas). Dice si la empresa puede pagar su propio crecimiento.',
        dec:'Si es negativo, el crecimiento o la inversión necesitan <b>financiación externa</b>: hay que decidir cuánta, si deuda o capital, y a qué plazo (Columba, Clarity). Muestra el efecto de las políticas de cobro, stock y pago, y es la base para valorar la empresa o una inversión.',
        calc:'FGO − Δ NOF − Inversiones',
        now:(r,s)=>nf(Math.round(r.fgo))+(s.dn>=0?' − '+nf(s.dn):' + '+nf(-s.dn))+' − '+nf(s.cx)+' = <b>'+nf(Math.round(r.fcl)+0)+'</b>'},
      fcd:{t:'FCD · Flujo tras la deuda (flujo del accionista)',
        que:'Lo que queda después de atender a los bancos: recibir o devolver deuda y pagar intereses (netos del ahorro fiscal).',
        trans:'El dinero disponible para el <b>accionista</b>. Indica si la deuda es sostenible con lo que genera el negocio.',
        dec:'Si es negativo de forma recurrente, la deuda es excesiva o tiene plazos inadecuados: renegociar, pedir carencia o alargar plazos (Fresatrice, Envases de Levante). Es el flujo con el que el inversor calcula su rentabilidad (TIR en Clarity). <b>Ojo:</b> si es positivo solo por deuda nueva, no lo ha generado el negocio.',
        calc:'FCL ± nueva deuda / devolución − Intereses × (1 − t)   (= Bº neto + Amort. − Δ NOF − Inversiones + Δ Deuda)',
        now:(r,s)=>nf(Math.round(r.fcl)+0)+(s.dd>=0?' + '+nf(s.dd):' − '+nf(-s.dd))+' − '+nf(Math.round(r.intN))+' = <b>'+nf(Math.round(r.fcd)+0)+'</b>'},
      fcc:{t:'FCCapital · Flujo tras el capital = variación de caja',
        que:'El resultado final del año en tesorería, después de las decisiones con los accionistas: ampliaciones de capital y dividendos.',
        trans:'Si la caja <b>sube o baja</b>. Si baja más de lo disponible, aparecen los síntomas: póliza al límite, proveedores forzados, retrasos.',
        dec:'¿Podemos repartir dividendos? ¿Hace falta ampliar capital o negociar más póliza? Conecta con el modelo NOF–FM: <b>Δ Caja = Δ FM − Δ NOF</b>.',
        calc:'FCD + Ampliación de capital − Dividendos',
        now:(r,s)=>nf(Math.round(r.fcd)+0)+' + '+nf(s.k)+' − '+nf(s.dv)+' = <b>'+nf(Math.round(r.fcc)+0)+'</b>'}
    };
    function pop(k,r,s){const I=INFO[k];
      return '<span class="sf-pop" role="tooltip"><b class="sf-pt">'+I.t+'</b>'+
        '<span><b>Qué es.</b> '+I.que+'</span><span><b>Qué información transmite.</b> '+I.trans+'</span>'+
        '<span><b>Para qué sirve al decidir.</b> '+I.dec+'</span><span class="sf-pc"><b>Cómo se calcula:</b> '+I.calc+'</span>'+
        '<span class="sf-pn"><b>Con tus datos:</b> '+I.now(r,s)+'</span></span>';}
    function cell(v,b){const d=Math.round(v)-Math.round(b);
      return '<td class="num">'+nf(Math.round(b)+0)+'</td><td class="num"><b>'+nf(Math.round(v)+0)+'</b></td><td class="num" style="color:'+(d>0?'var(--ok)':d<0?'var(--bad)':'#9fb0c3')+';font-weight:'+(d?700:400)+'">'+(d?sg(d):'—')+'</td>';}
    function draw(s){
      cur={...s};if(!base)base={...s};
      const r=calc(s),rb=calc(base);
      let h='<tr><th></th><th class="num">Base</th><th class="num">Ahora</th><th class="num">Var.</th></tr>';
      ROWS.forEach(x=>{
        if(x[0]==='grp'){h+='<tr><td colspan="4" style="background:var(--ice);color:var(--navy);font-weight:700;font-size:.82rem;letter-spacing:.04em;text-transform:uppercase">'+x[1]+'</td></tr>';return;}
        if(x[0]==='tot'){const v=x[2](r,s),b=x[2](rb,base);h+='<tr class="tot" style="background:'+(v>=0?'#eaf6ef':'#fbeaea')+'"><td><span class="sf-tip'+(x[3]==='fcd'||x[3]==='fcc'?' up':'')+(openTip===x[3]?' open':'')+'" tabindex="0" data-k="'+x[3]+'">'+x[1]+' <i class="sf-i">i</i>'+pop(x[3],r,s)+'</span></td>'+cell(v,b)+'</tr>';return;}
        h+='<tr><td style="padding-left:14px">'+x[0]+'</td>'+cell(x[1](r,s),x[1](rb,base))+'</tr>';
      });
      $('sf-table').innerHTML=h;
      $('sf-sup').innerHTML='<b>Se calculan solos:</b> amortización = '+SUP.amBase+' del inmovilizado actual + inversión ÷ '+SUP.vida+' años = <b>'+nf(r.am)+'</b> · intereses = '+SUP.r+' % sobre la deuda media ('+nf(SUP.deuda0)+' actual'+(s.dd>0?' + la mitad de la nueva':'')+') = <b>'+nf(r.intereses)+'</b> · impuestos '+SUP.t+' %. Beneficio neto resultante: <b>'+nf(Math.round(r.bn)+0)+'</b>.'+(r.ebit<0?'<br><b>EBIT negativo:</b> el impuesto sale a favor (ahorro fiscal), por eso suma.':'');
      // Gráfica: los 4 flujos, base (gris) y ahora (color), lado a lado
      const F=[['FGO',r.fgo,rb.fgo],['FCL',r.fcl,rb.fcl],['FCD',r.fcd,rb.fcd],['FCCapital',r.fcc,rb.fcc]];
      const svg=$('sf-chart'),W=460,H=380,yT=62,yB=286,vals=F.flatMap(f=>[f[1],f[2]]).concat(0);
      const mx=Math.max(...vals),mn=Math.min(...vals),sc=(yB-yT)/((mx-mn)||1),y=v=>yT+(mx-v)*sc;
      const gw=(W-20)/4,bw=34,gap=16,cx=i=>10+gw*i+gw/2,xb=i=>cx(i)-gap/2-bw,xn=i=>cx(i)+gap/2;
      const lab=(x,v,col,bold)=>'<text x="'+x+'" y="'+(v>=0?y(v)-6:y(v)+15)+'" text-anchor="middle" font-size="11.5" font-weight="'+(bold?700:400)+'" fill="'+col+'" stroke="#fff" stroke-width="3.5" paint-order="stroke">'+nf(Math.round(v)+0)+'</text>';
      let g='';
      // leyenda
      g+='<rect x="'+(W/2-120)+'" y="8" width="12" height="12" rx="2" fill="#c9d3de"/><text x="'+(W/2-103)+'" y="18" font-size="11.5" fill="#5d6b7a">Base</text>';
      g+='<rect x="'+(W/2-50)+'" y="8" width="12" height="12" rx="2" fill="'+C.ok+'"/><rect x="'+(W/2-36)+'" y="8" width="12" height="12" rx="2" fill="'+C.bad+'"/><text x="'+(W/2-19)+'" y="18" font-size="11.5" fill="#1c2733">Ahora (+ verde / − rojo)</text>';
      // eje cero
      g+='<line x1="10" x2="'+(W-10)+'" y1="'+y(0)+'" y2="'+y(0)+'" stroke="#9fb0c3"/>';
      // barras
      F.forEach((f,i)=>{const v=f[1],b=f[2];
        g+='<rect x="'+xb(i)+'" y="'+Math.min(y(b),y(0))+'" width="'+bw+'" height="'+Math.max(Math.abs(y(b)-y(0)),1)+'" rx="4" fill="#c9d3de"/>';
        g+='<rect x="'+xn(i)+'" y="'+Math.min(y(v),y(0))+'" width="'+bw+'" height="'+Math.max(Math.abs(y(v)-y(0)),1)+'" rx="4" fill="'+(v>=0?C.ok:C.bad)+'"/>';});
      // líneas de evolución entre flujos
      g+='<polyline fill="none" stroke="#9fb0c3" stroke-width="1.8" stroke-dasharray="5 4" points="'+F.map((f,i)=>(xb(i)+bw/2)+','+y(f[2])).join(' ')+'"/>';
      g+='<polyline fill="none" stroke="#0f2a4a" stroke-width="2" points="'+F.map((f,i)=>(xn(i)+bw/2)+','+y(f[1])).join(' ')+'"/>';
      F.forEach((f,i)=>{const v=f[1],b=f[2],d=Math.round(v)-Math.round(b);
        g+='<circle cx="'+(xb(i)+bw/2)+'" cy="'+y(b)+'" r="3" fill="#9fb0c3"/><circle cx="'+(xn(i)+bw/2)+'" cy="'+y(v)+'" r="3.5" fill="#0f2a4a"/>';
        g+=lab(xb(i)+bw/2,b,'#5d6b7a',false)+lab(xn(i)+bw/2,v,'#0f2a4a',true);
        g+='<text x="'+cx(i)+'" y="'+(H-50)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#0f2a4a">'+f[0]+'</text>';
        g+='<text x="'+cx(i)+'" y="'+(H-32)+'" text-anchor="middle" font-size="11.5" font-weight="700" fill="'+(d>0?C.ok:d<0?C.bad:'#5d6b7a')+'">'+(d?'Var. '+sg(d):'sin cambio')+'</text>';});
      g+='<text x="'+(W/2)+'" y="'+(H-10)+'" text-anchor="middle" font-size="10.5" fill="#5d6b7a">Línea gris: evolución de la base · línea azul: evolución ahora</text>';
      svg.innerHTML=g;
      // Lectura en palabras
      const t=[];
      t.push('El negocio genera <b>'+nf(Math.round(r.fgo))+'</b> con sus operaciones (FGO).');
      t.push((s.dn+s.cx>0?'Invertir en NOF e inmovilizado consume <b>'+nf(Math.round(s.dn+s.cx))+'</b>':'La liberación de NOF aporta <b>'+nf(Math.round(-(s.dn+s.cx)))+'</b>')+', y queda un flujo libre de <b>'+nf(Math.round(r.fcl)+0)+'</b>'+(r.fcl<0?': el negocio <b>no se autofinancia</b> y alguien tiene que poner ese dinero.':'.'));
      t.push('Con la deuda ('+(s.dd>0?'entran '+nf(s.dd):s.dd<0?'se devuelven '+nf(-s.dd):'sin cambios')+' y se pagan '+nf(Math.round(r.intN))+' de intereses netos) el flujo queda en <b>'+nf(Math.round(r.fcd)+0)+'</b>.');
      t.push('Tras '+(s.k?'la ampliación de '+nf(s.k)+' y ':'')+'los dividendos ('+nf(s.dv)+'), la caja '+(r.fcc>=0?'<b>sube '+nf(Math.round(r.fcc))+'</b>.':'<b>baja '+nf(Math.round(-r.fcc))+'</b>: habrá que tirar de póliza o aparecerán los síntomas (proveedores forzados, banco al límite).'));
      $('sf-verdict').innerHTML='<div class="verdict '+(r.fcc>=0?'ok':'bad')+'">'+t.join(' ')+'</div>';
    }
    const st=controls($('sf-ctrl'),defs,draw);
    // Pulsar la etiqueta fija la ventana (útil en móvil); pulsar fuera la cierra
    $('sf-table').addEventListener('click',e=>{const t=e.target.closest('.sf-tip');if(!t)return;const k=t.dataset.k;openTip=openTip===k?null:k;draw(cur);e.stopPropagation();});
    document.addEventListener('click',e=>{if(openTip&&!e.target.closest('#sf-table')){openTip=null;draw(cur);}});
    $('sf-fix').onclick=()=>{base={...cur};draw(cur);};
    $('sf-reset').onclick=()=>{st._set(base);};
    // Los ejemplos fijan también la base, para que las variaciones empiecen en cero
    [{n:'Empresa madura',v:{e:1000,dn:50,cx:200,dd:-200,k:0,dv:300}},
     {n:'Crecimiento rápido (tipo Columba)',v:{e:600,dn:700,cx:100,dd:300,k:0,dv:0}},
     {n:'Gran inversión (tipo Clarity 2006)',v:{e:200,dn:460,cx:3000,dd:0,k:3000,dv:0}},
     {n:'Crisis que libera NOF (tipo Ofipro)',v:{e:150,dn:-400,cx:20,dd:-300,k:0,dv:0}}
    ].forEach(p=>{const b=document.createElement('button');b.className='btn ghost';b.textContent=p.n;
      b.onclick=()=>{base={...p.v};st._set(p.v);};$('sf-presets').appendChild(b);});
  }
})();
