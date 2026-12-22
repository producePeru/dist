import{u as b}from"./vendor-router-ddea9d40.js";import{m as G}from"./index-82818c10.js";import{_ as w}from"./_plugin-vue_export-helper-c27b6911.js";import{b as v,c as x,I as V,e as c,o as M,B as k,C as p,j as a,u as O,H as L,g as t,h as D,bW as j,G as S,b2 as z,b$ as P,a_ as B,a0 as T}from"./vendor-antd-1ded43c0.js";import"./vendor-axios-8e4517c3.js";const W={class:"wrapper-page"},q={class:"page-header"},F={class:"page-header__left"},X={class:"page-title-wrap"},J={class:"page-subtitle"},K={class:"page-header__right"},Y={__name:"GenerarInformeWord",setup(H){const R=b(),s=new Date().getFullYear(),_=v(2),N=x(()=>_.value===1?"PRIMER":"SEGUNDO"),I=v(""),d=v(""),A=v(!1),C=v(!1),y=v([]);V(async()=>{var e;const u=localStorage.getItem("gemini_api_key");u&&(I.value=u);try{const n=await G({url:"convenio",method:"GET",params:{pageSize:100}});y.value=((e=n.data)==null?void 0:e.data)??[]}catch(n){console.error("Error cargando convenios:",n)}});const $=async()=>{var f,i,g;if(!I.value){T.warning("Ingresa tu API Key de Groq");return}localStorage.setItem("gemini_api_key",I.value),A.value=!0,d.value="";const u=_.value===1?`1 de enero de ${s}`:`1 de julio de ${s}`,e=_.value===1?`30 de junio de ${s}`:`31 de diciembre de ${s}`,n=y.value.length,m=y.value.map((o,E)=>`${E+1}. ${o.nombre_convenio||"Sin nombre"} — Institución: ${o.institucion||"-"} — Estado: ${o.estado||"-"} — Vigencia: ${o.inicio_vigencia||"-"} a ${o.vencimiento||"-"}`).join(`
`),r=`
Eres un experto en redacción de informes institucionales gubernamentales del Perú.
Genera un INFORME DE SEGUIMIENTO DE LOS CONVENIOS DE COOPERACIÓN INTERINSTITUCIONAL CORRESPONDIENTE AL ${N.value} SEMESTRE DEL AÑO ${s}.

DATOS:
- Año: ${s}
- Periodo: del ${u} al ${e}
- Cantidad de convenios: ${n}
- Lista de convenios:
${m}

ESTRUCTURA OBLIGATORIA (usa estos títulos exactos con números romanos):

TITULO: INFORME DE SEGUIMIENTO DE LOS CONVENIOS DE COOPERACIÓN INTERINSTITUCIONAL CORRESPONDIENTE AL ${N.value} SEMESTRE DEL AÑO ${s}

I. ANTECEDENTES
II. OBJETIVO
III. ALCANCE DEL SEGUIMIENTO
IV. METODOLOGÍA Y ACCIONES DE SEGUIMIENTO
V. ESTADO SITUACIONAL DE LOS CONVENIOS
VI. SEGUIMIENTO DE LOS CONVENIOS Y ACTIVIDADES REALIZADAS
VII. RESULTADOS GENERALES DEL SEGUIMIENTO
VIII. DIFICULTADES IDENTIFICADAS
IX. CONCLUSIONES
X. RECOMENDACIONES
XI. ANEXOS

REGLAS:
- Redacta en tercera persona, tono formal institucional.
- En ANTECEDENTES menciona la cantidad de convenios (${n}) y su orientación.
- En OBJETIVO indica el periodo del ${u} al ${e}.
- En ESTADO SITUACIONAL presenta la relación de convenios vigentes.
- En SEGUIMIENTO desarrolla cada convenio con: objeto, institución cooperante, fechas, compromisos, actividades realizadas, resultados, evidencias, dificultades y pendientes.
- En RESULTADOS GENERALES, CONCLUSIONES y RECOMENDACIONES, elabora un análisis consolidado.
- En ANEXOS indica: "Se adjuntan los reportes de seguimiento - UGEER".
- Usa el número ${n} en lugar de "nueve" u "ocho".
- No uses markdown (ni **, ni ##, ni -). Usa texto plano con los títulos en mayúsculas como se indica.
`.trim();try{const o=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${I.value}`},body:JSON.stringify({model:"openai/gpt-oss-120b",temperature:.7,messages:[{role:"user",content:r}]})});if(!o.ok){const U=await o.text();throw new Error(`Error de la API (${o.status}): ${U}`)}const E=await o.json(),l=(g=(i=(f=E==null?void 0:E.choices)==null?void 0:f[0])==null?void 0:i.message)==null?void 0:g.content;if(!l)throw new Error("Groq no devolvió contenido.");d.value=l,T.success("Informe generado correctamente")}catch(o){console.error(o),T.error(o.message||"Error al generar el informe con IA")}finally{A.value=!1}},h=()=>{if(d.value){C.value=!0;try{const e=`
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head><meta charset="utf-8"><style>
body { font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.5; }
h1 { font-size: 16pt; text-align: center; }
h2 { font-size: 13pt; margin-top: 16px; }
p { text-align: justify; }
</style></head><body>
${d.value.split(`
`).map(f=>{const i=f.trim();return i?/^(TITULO|[IVX]+\.\s)/.test(i)?`<h2>${i}</h2>`:`<p>${i}</p>`:""}).join(`
`)}
</body></html>`,n=new Blob(["\uFEFF",e],{type:"application/msword"}),m=URL.createObjectURL(n),r=document.createElement("a");r.href=m,r.setAttribute("download",`Informe_Seguimiento_Convenios_${N.value}_Semestre_${s}.doc`),document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(m),T.success("Informe descargado")}finally{C.value=!1}}};return(u,e)=>{const n=c("a-button"),m=c("a-select-option"),r=c("a-select"),f=c("a-space"),i=c("a-input-password"),g=c("a-card"),o=c("a-textarea"),E=c("a-spin");return M(),k("div",W,[p("div",q,[p("div",F,[p("div",X,[a(O(j),{class:"page-icon"}),p("div",null,[e[4]||(e[4]=p("h1",{class:"page-title"},"Generar Informe Word",-1)),p("p",J,"Informe de seguimiento de convenios — "+L(N.value)+" semestre "+L(O(s)),1)])]),a(n,{size:"small",icon:D(O(z)),style:{"margin-top":"12px"},onClick:e[0]||(e[0]=l=>O(R).push({name:"ugse-convenios"}))},{default:t(()=>e[5]||(e[5]=[S(" Atrás ")])),_:1},8,["icon"])]),p("div",K,[a(f,{wrap:""},{default:t(()=>[a(r,{value:_.value,"onUpdate:value":e[1]||(e[1]=l=>_.value=l),style:{width:"160px"},size:"small"},{default:t(()=>[a(m,{value:1},{default:t(()=>e[6]||(e[6]=[S("Primer semestre")])),_:1}),a(m,{value:2},{default:t(()=>e[7]||(e[7]=[S("Segundo semestre")])),_:1})]),_:1},8,["value"]),a(n,{type:"primary",size:"small",icon:D(O(P)),loading:A.value,onClick:$},{default:t(()=>e[8]||(e[8]=[S(" Generar con IA ")])),_:1},8,["icon","loading"]),a(n,{size:"small",icon:D(O(B)),loading:C.value,disabled:!d.value,onClick:h},{default:t(()=>e[9]||(e[9]=[S(" Descargar Word ")])),_:1},8,["icon","loading","disabled"])]),_:1})])]),a(g,{title:"Configuración de IA (Groq)",size:"small",class:"config-card"},{default:t(()=>[a(i,{value:I.value,"onUpdate:value":e[2]||(e[2]=l=>I.value=l),placeholder:"API Key de Groq (se guarda en localStorage)",size:"small"},null,8,["value"])]),_:1}),a(E,{spinning:A.value},{default:t(()=>[a(g,{title:"Vista previa del informe",class:"informe-card"},{default:t(()=>[a(o,{value:d.value,"onUpdate:value":e[3]||(e[3]=l=>d.value=l),rows:24,placeholder:"El informe generado por IA aparecerá aquí..."},null,8,["value"])]),_:1})]),_:1},8,["spinning"])])}}},ae=w(Y,[["__scopeId","data-v-5460f90f"]]);export{ae as default};
