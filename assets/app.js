/* ===== Navegación, contenidos interactivos y motor de tests ===== */
(function(){
  const pages=[...document.querySelectorAll('section.page')];
  const links=[...document.querySelectorAll('#nav a')];
  const VISITED_KEY='fo_visitados';
  let visited=new Set(JSON.parse(localStorage.getItem(VISITED_KEY)||'[]'));

  function show(){
    const id=(location.hash||'#inicio').slice(1);
    const page=document.getElementById(id)&&document.getElementById(id).classList.contains('page')?id:'inicio';
    pages.forEach(p=>p.classList.toggle('show',p.id===page));
    links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+page));
    const pg=document.getElementById(page);
    document.getElementById('crumb').textContent=pg.dataset.title||'';
    document.title=(pg.dataset.title||'Inicio')+' · Finanzas Operativas';
    visited.add(page);localStorage.setItem(VISITED_KEY,JSON.stringify([...visited]));
    document.getElementById('prog').textContent='Secciones vistas: '+visited.size+' / '+pages.length;
    document.body.classList.remove('nav-open');
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',show);
  document.getElementById('menuBtn').addEventListener('click',()=>document.body.classList.toggle('nav-open'));

  /* ---- 5 pasos ---- */
  const STEPS=[
    ['Síntomas','¿Hay realmente un problema financiero? Busca tres señales comparando lo real con lo normal: <b>caja</b> por debajo de la necesaria, <b>proveedores</b> pagados más tarde de lo pactado y <b>banco</b> al límite. Un síntoma no es la enfermedad.'],
    ['Cuantificación','¿Cuánto dinero falta para volver a la normalidad? Piensa con quién incumples: caja que falta + proveedores forzados + excesos bancarios. Con el modelo: <b>Déficit = (NOF − FM) − recursos negociados disponibles</b>.'],
    ['Causas','¿Por qué falta? Tres lugares: <b>rentabilidad</b> (gana menos), <b>operaciones</b> (gestiona peor: días de cobro, existencias, pago) y <b>estructura</b> (FM insuficiente). Cuantifica el impacto de cada causa y busca la causa última.'],
    ['Plan de acción','Medidas que ataquen la causa sin deteriorar el negocio: precios, costes, cobro, existencias, plazo pactado con proveedores, capital, deuda a largo, retener beneficio. Cada medida con su efecto en NOF/FM, responsable y seguimiento.'],
    ['Previsiones','¿Qué pasará si hacemos lo que pensamos hacer? Prevé ventas, NOF (NOF/ventas), FM y NOF − FM; compáralo con la financiación disponible. Escenarios y sensibilidad. Y seguimiento del plan.']
  ];
  const stepEls=[...document.querySelectorAll('#steps .step')];
  function setStep(i){stepEls.forEach((s,j)=>s.classList.toggle('on',j===i));
    document.getElementById('step-detail').innerHTML='<b>Paso '+(i+1)+' · '+STEPS[i][0]+'.</b> '+STEPS[i][1];}
  stepEls.forEach(s=>s.addEventListener('click',()=>setStep(+s.dataset.s)));
  if(stepEls.length)setStep(0);

  /* ---- Mini-juego genera/aplica ---- */
  const GF=[
    ['Compramos una máquina al contado','A','Aumenta el activo (inmovilizado): invertimos.'],
    ['Un cliente nos paga una factura pendiente','G','Disminuye el activo (clientes): liberamos dinero.'],
    ['El banco nos concede un nuevo préstamo','G','Aumenta el pasivo: nos financiamos.'],
    ['Devolvemos 100.000 € de deuda bancaria','A','Disminuye el pasivo: aplicamos fondos.'],
    ['Aumentan las existencias del almacén','A','Aumenta el activo: dinero metido en el almacén.'],
    ['Los socios amplían capital','G','Aumenta el patrimonio neto.'],
    ['Aumenta el saldo de proveedores','G','Aumenta el pasivo: los proveedores nos financian más.'],
    ['Repartimos dividendos','A','Disminuye el patrimonio neto.']
  ];
  const gfl=document.getElementById('gf-list');
  if(gfl){let ok=0,done=0;
    GF.forEach(([t,a,e])=>{const d=document.createElement('div');d.className='quiz';
      d.innerHTML='<div class="qq"><div class="qt">'+t+'</div><span class="opt" data-v="G" style="display:inline-block;margin-right:6px">Genera fondos</span><span class="opt" data-v="A" style="display:inline-block">Aplica fondos</span><div class="exp">'+e+'</div></div>';
      d.querySelectorAll('.opt').forEach(o=>o.addEventListener('click',()=>{if(d.classList.contains('done'))return;
        d.classList.add('done');done++;const right=o.dataset.v===a;if(right)ok++;
        o.classList.add(right?'right':'wrong');if(!right)d.querySelector('[data-v="'+a+'"]').classList.add('right');
        document.getElementById('gf-score').textContent='Aciertos: '+ok+' / '+done+(done===GF.length?(ok===GF.length?' · ¡Perfecto!':' · Repasa la tabla de arriba'):'');}));
      gfl.appendChild(d);});}

  /* ---- Glosario ---- */
  const GLOS=[
    ['Activo neto (AN)','NOF + activo no corriente. Lo que hay que financiar con deuda y recursos propios (balance "corto").'],
    ['Anticipos de clientes','Cobros recibidos antes de entregar el producto. Financian las NOF (Muebles Ferrer, Fresatrice).'],
    ['Apalancamiento','Uso de financiación ajena para aumentar la rentabilidad del accionista (Activo / Recursos propios).'],
    ['Autofinanciación','Fondos generados menos dividendos.'],
    ['Balance corto','Balance resumido: NOF + inmovilizado = deuda + recursos propios.'],
    ['Caja operativa','Tesorería mínima necesaria para funcionar con normalidad; forma parte de las NOF. Lo que excede es caja excedente.'],
    ['Carencia','Periodo de un préstamo en el que no se devuelve principal (solo intereses). Fresatrice pidió 2 años.'],
    ['CIRBE','Central de Información de Riesgos del Banco de España: el banco ve la deuda agregada del cliente con todas las entidades.'],
    ['CMV','Coste de la mercancía vendida: ex. inicial + compras − ex. final.'],
    ['Cuadro de financiación','Estado que compara balances: orígenes (↑pasivo, ↓activo) y aplicaciones (↑activo, ↓pasivo) de fondos.'],
    ['Déficit','Recursos negociados necesarios (NOF − FM) menos recursos negociados disponibles. Si es negativo, hay excedente.'],
    ['Días de cobro / existencias / pago','Saldos de balance expresados en días de ventas, consumo o compras. Permiten comparar años.'],
    ['Dilución','Pérdida de % de propiedad de los accionistas actuales al entrar nuevos socios.'],
    ['EBITDA','Resultado antes de intereses, impuestos y amortizaciones. Mide el negocio ordinario; no es caja ni beneficio.'],
    ['EBIT / BAII','Resultado de explotación: EBITDA − amortizaciones.'],
    ['Estacionalidad','Ventas concentradas en ciertas épocas; las NOF varían a lo largo del año (Muebles Ferrer).'],
    ['Fondo de maniobra (FM)','Recursos permanentes − activo no corriente (= AC − PC). Parte de los recursos permanentes que financia las NOF.'],
    ['Fondos generados','Beneficio neto + amortizaciones.'],
    ['Flujo de fondos libre','BAIT(1−t) + amortizaciones − ΔNOF − inversiones: caja para todos los financiadores.'],
    ['Garantías','Bienes o avales que aseguran un préstamo. Para el banco son el plan B: prefiere que le devuelvan el dinero.'],
    ['Leasing','Arrendamiento financiero de un bien con opción de compra; alternativa al préstamo para maquinaria.'],
    ['NOF','Necesidades operativas de fondos: caja operativa + clientes + existencias − proveedores − otros acreedores operativos.'],
    ['NOF negativas','Cuando los recursos espontáneos superan el activo circulante operativo: el negocio genera financiación (Carrefour).'],
    ['Pignorar','Dar en garantía un derecho de cobro (p. ej. una subvención pendiente).'],
    ['Pool bancario','Relación de deudas de la empresa por entidad y condiciones, que se entrega al banco.'],
    ['Pronto pago','Descuento por pagar antes; su coste anual (TAE) suele ser muy alto.'],
    ['Proveedores forzados','Saldo de proveedores por encima de lo pactado: financiación no negociada, síntoma de déficit.'],
    ['Rating / scoring','Calificación interna del riesgo de un cliente; decide la concesión y el precio.'],
    ['Recursos espontáneos','Financiación que nace de las operaciones sin negociar: proveedores, acreedores, anticipos.'],
    ['Recursos negociados','Financiación a corto que hay que negociar: pólizas, descuento, préstamos a corto.'],
    ['Recursos permanentes','Fondos propios + deuda a largo plazo.'],
    ['Riesgo operativo','Variabilidad de los beneficios del negocio (alta en sectores cíclicos); limita cuánta deuda es prudente.'],
    ['ROE','Beneficio neto / fondos propios.'],
    ['Seguro de crédito','Póliza con una aseguradora que cubre impagados de clientes clasificados a cambio de una prima.'],
    ['Transaccionalidad','Uso real del banco (cobros, pagos, nóminas). Mejora la relación y el rating.']
  ];
  const gl=document.getElementById('glos-list');
  function drawGlos(f){gl.innerHTML=GLOS.filter(g=>(g[0]+g[1]).toLowerCase().includes(f.toLowerCase())).map(g=>'<dt>'+g[0]+'</dt><dd>'+g[1]+'</dd>').join('');}
  if(gl){drawGlos('');document.getElementById('glos-q').addEventListener('input',e=>drawGlos(e.target.value));}

  /* ---- Motor de tests ---- */
  const B=window.BANCO;
  function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function renderQuiz(area,preguntas,opts){
    opts=opts||{};
    let timerId=null;
    const qs=preguntas.map(p=>{const order=shuffle(p.o.map((_,i)=>i));return {p,order};});
    area.innerHTML='';
    const bar=document.createElement('div');bar.className='quiz-bar';
    const wrap=document.createElement('div');wrap.className='quiz';
    qs.forEach((x,k)=>{const d=document.createElement('div');d.className='qq';
      d.innerHTML='<div class="qt">'+(k+1)+'. '+x.p.q+(x.p.c?'<span class="calc">cálculo</span>':'')+'</div>'+
        x.order.map(i=>'<label class="opt" data-i="'+i+'">'+x.p.o[i]+'</label>').join('')+
        '<div class="exp"><b>Explicación:</b> '+x.p.e+'</div>';
      d.querySelectorAll('.opt').forEach(o=>o.addEventListener('click',()=>{if(wrap.classList.contains('done'))return;
        d.querySelectorAll('.opt').forEach(z=>z.classList.remove('sel'));o.classList.add('sel');}));
      wrap.appendChild(d);});
    const btn=document.createElement('button');btn.className='btn gold';btn.textContent='Corregir';
    const sc=document.createElement('span');sc.className='score';
    function grade(){if(wrap.classList.contains('done'))return;wrap.classList.add('done');if(timerId)clearInterval(timerId);
      let ok=0;[...wrap.children].forEach((d,k)=>{const a=qs[k].p.a;const sel=d.querySelector('.opt.sel');
        d.querySelector('[data-i="'+a+'"]').classList.add('right');
        if(sel&&+sel.dataset.i===a)ok++;else if(sel)sel.classList.add('wrong');});
      const n=qs.length,nota=(ok/n*10).toFixed(1);
      sc.textContent='Resultado: '+ok+' / '+n+' · Nota '+nota.replace('.',',');
      btn.textContent='Repetir (preguntas en otro orden)';btn.onclick=()=>renderQuiz(area,preguntas,opts);
      area.scrollIntoView({behavior:'smooth'});
    }
    btn.onclick=grade;
    bar.appendChild(btn);bar.appendChild(sc);
    if(opts.minutes){const t=document.createElement('span');t.className='timer';bar.insertBefore(t,btn);
      let s=opts.minutes*60;const tick=()=>{t.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
        t.classList.toggle('low',s<=120);if(s<=0){grade();}s--;};tick();timerId=setInterval(tick,1000);}
    area.appendChild(bar);area.appendChild(wrap);
    const bar2=bar.cloneNode(false);const b2=document.createElement('button');b2.className='btn gold';b2.textContent='Corregir';b2.onclick=()=>{grade();};
    bar2.appendChild(b2);area.appendChild(bar2);
  }
  window.renderQuiz=renderQuiz;
  if(B){
    const tp=document.getElementById('test-pick'),ta=document.getElementById('test-area');
    B.modulos.forEach(m=>{const b=document.createElement('button');b.className='btn';b.textContent=m.titulo+' ('+m.preguntas.length+')';
      b.onclick=()=>renderQuiz(ta,m.preguntas);tp.appendChild(b);});
    const sp=document.getElementById('sim-pick'),sa=document.getElementById('sim-area');
    B.simulacros.forEach(m=>{const b=document.createElement('button');b.className='btn gold';b.textContent='Empezar '+m.titulo;
      b.onclick=()=>renderQuiz(sa,m.preguntas,{minutes:15});sp.appendChild(b);});
  }
  /* ---- Formularios ---- */
  const fl=document.getElementById('forms-list');
  if(fl&&window.FORMS){fl.innerHTML=window.FORMS.map(f=>'<div class="tile"><span class="n">'+f.tipo+'</span><h4>'+f.titulo+'</h4><p>'+f.desc+'</p><p style="margin-top:8px">'+
    (f.url?'<a class="btn" target="_blank" rel="noopener" href="'+f.url+'">Abrir formulario ↗</a>':'<span class="pill warn">Pendiente de publicar</span>')+'</p></div>').join('');}

  show();
})();
