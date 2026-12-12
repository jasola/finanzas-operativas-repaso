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

  /* 10 · Flujos de caja paso a paso */
  if($('sim-flujos')){
    const sg=v=>(v>0?'+':'')+nf(v);
    const mi=v=>v>=0?' − '+nf(v):' + '+nf(-v), pl=v=>v>=0?' + '+nf(v):' − '+nf(-v);
    let tab=2,last=null;
    const TABS=['1 · Beneficio','2 · Fondos generados','3 · Flujo libre (FCF)','4 · Flujo del accionista','5 · Variación de caja'];
    const tabsBox=$('sf-tabs');
    TABS.forEach((t,i)=>{const b=document.createElement('button');b.className='btn ghost';b.textContent=t;b.onclick=()=>{tab=i;draw(last);};tabsBox.appendChild(b);});
    const row=(l,v,cls)=>'<tr'+(cls?' class="'+cls+'"':'')+'><td>'+l+'</td><td class="num">'+(typeof v==='number'?sg(v):v)+'</td></tr>';

    function waterfall(svg,steps,hl){
      const W=640,H=320,pad=18,base=262,top=26;let run=0;const pts=[];
      steps.forEach(s=>{if(s.tot){pts.push([0,run]);}else{pts.push([run,run+s.v]);run+=s.v;}});
      const all=pts.flat(),mx=Math.max(...all,0),mn=Math.min(...all,0),sc=(base-top)/((mx-mn)||1),y=v=>top+(mx-v)*sc;
      const gw=(W-pad*2)/steps.length,bw=gw*0.7;
      let g='<line x1="'+pad+'" x2="'+(W-pad)+'" y1="'+y(0)+'" y2="'+y(0)+'" stroke="#9fb0c3"/>';
      steps.forEach((s,i)=>{const p=pts[i],x=pad+gw*i+(gw-bw)/2,y1=y(Math.max(p[0],p[1])),h=Math.max(Math.abs(y(p[0])-y(p[1])),1.5);
        const v=(s.tot?p[1]:s.v)+0,on=hl.includes(i);
        let col=s.tot?(v>=0?C.ok:C.bad):(i===0?C.navy:(v>=0?C.sky:C.gold));
        g+='<g opacity="'+(on?1:0.18)+'"><rect x="'+x+'" y="'+y1+'" width="'+bw+'" height="'+h+'" rx="4" fill="'+col+'"'+(s.tot?' stroke="#0f2a4a" stroke-width="1.5"':'')+'/>';
        g+='<text x="'+(x+bw/2)+'" y="'+(y1-5)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#0f2a4a">'+nf(v)+'</text>';
        s.l.split('|').forEach((ln,k)=>{g+='<text x="'+(x+bw/2)+'" y="'+(H-42+k*12)+'" text-anchor="middle" font-size="10" fill="#1c2733"'+(s.tot?' font-weight="700"':'')+'>'+ln+'</text>';});
        g+='</g>';});
      svg.innerHTML=g;
    }

    function draw(s){
      if(!s)return;last=s;
      const t=s.t/100,ebit=s.e-s.am,bai=ebit-s.i,tax=bai*t,bn=bai-tax,fg=bn+s.am,autof=fg-s.dv;
      const tEbit=ebit*t,fcf=s.e-tEbit-s.dn-s.cx,intN=s.i*(1-t),facc=fcf-intN+s.dd,dfm=autof+s.dd+s.k-s.cx,dc=dfm-s.dn;
      $('sf-kpis').innerHTML=kpi('Beneficio neto',nf(bn),bn>=0?'':'bad')+kpi('Fondos generados',nf(fg),fg>=0?'':'bad')+
        kpi('Flujo libre (FCF)',nf(fcf),fcf>=0?'ok':'bad')+kpi('Flujo del accionista',nf(facc),facc>=0?'ok':'bad')+kpi('Variación de caja',sg(dc),dc>=0?'ok':'bad');
      const steps=[{l:'EBITDA',v:s.e},{l:'Impuestos|s/ EBIT',v:-tEbit},{l:'Δ NOF',v:-s.dn},{l:'Inversiones',v:-s.cx},{l:'FLUJO|LIBRE',tot:1},
        {l:'Intereses|×(1−t)',v:-intN},{l:'Δ Deuda',v:s.dd},{l:'FLUJO|ACCIONISTA',tot:1},{l:'Capital',v:s.k},{l:'Dividendos',v:-s.dv},{l:'Δ CAJA',tot:1}];
      const HL=[[0],[0],[0,1,2,3,4],[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7,8,9,10]];
      waterfall($('sf-chart'),steps,HL[tab]);
      [...tabsBox.children].forEach((b,i)=>b.className='btn'+(i===tab?'':' ghost'));
      let h='';
      if(tab===0){
        h='<div class="grid g2"><div><table>'+row('EBITDA',s.e)+row('− Amortizaciones',-s.am)+row('= EBIT (BAII)',ebit,'tot')+row('− Gastos financieros (intereses)',-s.i)+row('= Beneficio antes de impuestos',bai,'tot')+row('− Impuestos ('+s.t+' %)',-tax)+row('= BENEFICIO NETO',bn,'tot')+'</table>'+(bai<0?'<p class="tip">Con pérdidas, el impuesto sale negativo: suponemos que la pérdida genera un ahorro fiscal aprovechable.</p>':'')+'</div>'+
          '<div><p><b>Qué mide:</b> si el negocio es <b>rentable</b>. No dice cuánto dinero entra.</p><p><b>Por qué no es caja:</b> resta las amortizaciones (un gasto que no es una salida de dinero este año) y no recoge el dinero que metemos en <b>NOF</b> ni en <b>inversiones</b>, ni lo que pedimos o devolvemos al banco.</p>'+
          '<p class="tip">Compara: beneficio '+nf(bn)+' frente a variación de caja '+sg(dc)+'. '+(Math.abs(bn-dc)>Math.abs(bn)*0.2+1?'<b>Muy distintos</b>: mira los pasos 2 a 5 para ver dónde está la diferencia.':'Parecidos este año, pero no es lo normal.')+'</p></div></div>';
      } else if(tab===1){
        h='<div class="grid g2"><div><table>'+row('Beneficio neto',bn)+row('+ Amortizaciones (no son salida de caja)',s.am)+row('= FONDOS GENERADOS',fg,'tot')+row('− Dividendos',-s.dv)+row('= AUTOFINANCIACIÓN',autof,'tot')+'</table></div>'+
          '<div><p><b>Qué mide:</b> la caja que daría el año <b>si no cambiaran las NOF ni se invirtiera</b>. Es una aproximación rápida de la capacidad de generar dinero.</p><p><b>Quién lo mira:</b> el <b>banco</b>, que lo compara con las cuotas de principal que hay que devolver (Envases de Levante). La <b>autofinanciación</b> es lo que se queda en la empresa para crecer.</p>'+
          (s.dn>0?'<p class="warn">Ojo: este año las NOF suben '+nf(s.dn)+'. La caja real será menor que los fondos generados. Por eso no basta con este flujo.</p>':'<p class="tip">Este año las NOF '+(s.dn<0?'bajan '+nf(-s.dn)+' y liberan caja':'no cambian')+'.</p>')+'</div></div>';
      } else if(tab===2){
        h='<div class="grid g2"><div><table>'+row('EBITDA',s.e)+row('− Impuestos sobre el EBIT ('+s.t+' % × '+nf(ebit)+')',-tEbit)+row('− Aumento de NOF',-s.dn)+row('− Inversiones en inmovilizado',-s.cx)+row('= FLUJO DE FONDOS LIBRE',fcf,'tot')+'</table>'+
          '<p class="formula">FCF = BAIT×(1−t) + Amort − ΔNOF − Inversiones = '+nf(ebit*(1-t))+pl(s.am)+mi(s.dn)+mi(s.cx)+' = '+nf(fcf)+'</p></div>'+
          '<div><p><b>Qué mide:</b> el dinero que genera <b>el negocio</b> para <b>todos</b> los que lo financian (bancos y accionistas), <b>antes</b> de decidir cómo se financia. Es la pregunta de Ofipro: <i>¿genera dinero el negocio?</i></p><p><b>Por qué impuestos sobre el EBIT:</b> se calcula como si la empresa no tuviera deuda. El efecto de los intereses se recoge en el paso siguiente.</p>'+
          (fcf<0?'<div class="verdict bad">El negocio <b>consume</b> '+nf(-fcf)+'. Alguien (banco o socios) tiene que ponerlo. Pasa al crecer o invertir: Columba, Clarity 2006.</div>':'<div class="verdict ok">El negocio <b>genera</b> '+nf(fcf)+' para pagar intereses, devolver deuda y remunerar al accionista.</div>')+'</div></div>';
      } else if(tab===3){
        h='<div class="grid g2"><div><table>'+row('Flujo de fondos libre',fcf)+row('− Intereses × (1 − '+s.t+' %)',-intN)+row(s.dd>=0?'+ Nueva deuda neta':'− Devolución de deuda',s.dd)+row('= FLUJO DEL ACCIONISTA',facc,'tot')+'</table>'+
          '<p class="formula">Comprobación: Bº + Amort − ΔNOF − Inv + ΔDeuda = '+nf(bn)+pl(s.am)+mi(s.dn)+mi(s.cx)+pl(s.dd)+' = '+nf(bn+s.am-s.dn-s.cx+s.dd)+'</p></div>'+
          '<div><p><b>Qué mide:</b> lo que queda para el <b>accionista</b> después de atender a los bancos. Con este flujo el nuevo socio de Clarity calcula su rentabilidad (TIR).</p><p><b>¿Por qué intereses × (1−t)?</b> Los intereses son deducibles: cada euro de interés ahorra '+s.t+' céntimos de impuestos. El coste real es '+nf(intN)+', no '+nf(s.i)+'.</p>'+
          (s.dd>0?'<p class="warn">'+nf(s.dd)+' de este flujo viene de <b>nueva deuda</b>: es dinero prestado, no generado por el negocio.</p>':s.dd<0?'<p class="tip">Se devuelven '+nf(-s.dd)+' de deuda: el accionista "paga" esa devolución.</p>':'')+'</div></div>';
      } else {
        h='<div class="grid g2"><div><table>'+row('Fondos generados (Bº + amort.)',fg)+row('− Dividendos',-s.dv)+row('= Autofinanciación',autof,'tot')+row('+ Deuda a largo (neta)',s.dd)+row('+ Ampliación de capital',s.k)+row('− Inversiones',-s.cx)+row('= Variación del FONDO DE MANIOBRA',dfm,'tot')+row('− Aumento de NOF',-s.dn)+row('= VARIACIÓN DE CAJA',dc,'tot')+'</table></div>'+
          '<div><p><b>Qué mide:</b> lo que de verdad cambia la tesorería. Es el <b>estado de flujos</b> visto en Carrefour, y une el modelo <b>NOF–FM</b> con la caja: <b>Δ Caja = Δ FM − Δ NOF</b>.</p>'+
          '<p>También sale del gráfico: flujo del accionista '+nf(facc)+' + capital '+nf(s.k)+' − dividendos '+nf(s.dv)+' = <b>'+sg(dc)+'</b>.</p>'+
          (dc<0?'<div class="verdict bad">La caja baja '+nf(-dc)+'. Si no hay saldo suficiente, harán falta más recursos negociados (póliza) o aparecerán los síntomas: proveedores forzados, banco al límite…</div>':'<div class="verdict ok">La caja sube '+nf(dc)+'.'+(s.dd>0||s.k>0?' Pero mira de dónde viene: '+(s.dd>0?'deuda '+nf(s.dd)+' ':'')+(s.k>0?'capital '+nf(s.k):'')+'.':'')+'</div>')+'</div></div>';
      }
      $('sf-detail').innerHTML=h;
    }
    const st=controls($('sf-ctrl'),[
      {id:'e',label:'EBITDA',min:-500,max:5000,step:10,val:800},
      {id:'am',label:'Amortizaciones',min:0,max:1500,step:10,val:150},
      {id:'i',label:'Gastos financieros (intereses)',min:0,max:800,step:5,val:80},
      {id:'t',label:'Tipo impositivo (%)',min:0,max:40,step:1,val:25},
      {id:'dn',label:'Aumento de NOF (− si bajan)',min:-1500,max:3000,step:10,val:200},
      {id:'cx',label:'Inversiones en inmovilizado',min:0,max:5000,step:10,val:250},
      {id:'dd',label:'Nueva deuda (− si se devuelve)',min:-2000,max:4000,step:10,val:0},
      {id:'k',label:'Ampliación de capital',min:0,max:4000,step:10,val:0},
      {id:'dv',label:'Dividendos',min:0,max:2000,step:10,val:150}
    ],draw);
    presets($('sf-presets'),[
      {n:'Empresa madura',v:{e:1000,am:200,i:100,t:25,dn:50,cx:200,dd:-200,k:0,dv:300}},
      {n:'Crecimiento rápido (tipo Columba)',v:{e:600,am:50,i:60,t:25,dn:700,cx:100,dd:300,k:0,dv:0}},
      {n:'Gran inversión (tipo Clarity 2006)',v:{e:200,am:60,i:90,t:30,dn:460,cx:3000,dd:0,k:3000,dv:0}},
      {n:'Crisis que libera NOF (tipo Ofipro)',v:{e:145,am:140,i:145,t:25,dn:-400,cx:20,dd:-300,k:0,dv:0}}
    ],st);
  }
})();
