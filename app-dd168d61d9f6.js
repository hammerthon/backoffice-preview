var Lg=Object.defineProperty;var so=(e,t)=>{for(var r in t)Lg(e,r,{get:t[r],enumerable:!0})};var Hi={};so(Hi,{S:()=>er,ago:()=>Fi,ahead:()=>Lc,become:()=>Pc,chart:()=>fi,chores:()=>En,date:()=>Lr,es:()=>vs,find:()=>kc,headlines:()=>Nc,makeup:()=>gi,me:()=>ma,money:()=>vt,offLimits:()=>An,order:()=>tr,people:()=>Ro,plural:()=>lt,progress:()=>Tn,room:()=>Gi,rooms:()=>$a,run:()=>Dc,say:()=>Br,shelf:()=>bs,short:()=>Ao,t:()=>$,ticket:()=>Fa,today:()=>_s,views:()=>Cc,zh:()=>yr});var er={};so(er,{C:()=>La,D:()=>li,DAY:()=>ir,HOUR:()=>Ii,NOW:()=>nt,OWNERS:()=>dc,act:()=>Ke,between:()=>Na,bill:()=>nr,breakdown:()=>yo,byName:()=>ph,counted:()=>v0,customerOf:()=>Wt,daysIn:()=>Da,inStage:()=>It,isExec:()=>ua,isLate:()=>Pr,itemsText:()=>Oi,key:()=>Ia,lateTickets:()=>ha,lightOf:()=>hh,log:()=>pt,me:()=>$r,metrics:()=>vr,openTickets:()=>wr,orderOf:()=>gr,owing:()=>Ui,partnerEarns:()=>vn,payWord:()=>f0,payout:()=>Qr,pinned:()=>m0,productOf:()=>sr,proofCheck:()=>ds,remember:()=>cc,reportOrders:()=>ka,ruleText:()=>fo,rvEarns:()=>vo,seesMoney:()=>mo,setLight:()=>p0,snapshot:()=>uc,stageOf:()=>cs,state:()=>Oe,storeOf:()=>ui,storeStats:()=>bn,ticketOf:()=>ar,tieOut:()=>pc,trend:()=>hc,tryRule:()=>go,vendorOf:()=>Xt,vendorStats:()=>yn,wordKey:()=>g0});var li={};so(li,{DAY:()=>ns,NOW:()=>rr,customers:()=>dn,membership:()=>Fg,methods:()=>Kl,orders:()=>Qt,products:()=>Pa,stages:()=>Ql,stock:()=>ec,stores:()=>no,vendors:()=>Li});var ns=864e5,rr=Date.UTC(2027,2,4,17);function Ng(e){let t=e;return()=>{t=t+1831565813>>>0;let r=Math.imul(t^t>>>15,t|1);return r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}var Li=[{id:"mei",name:"Mei Hua Labs",zh:"梅花实验室",city:"Shenzhen",speed:2.6,coa:96,contact:"Mei"},{id:"harbor",name:"Harbor Supply",zh:"海港供应",city:"New Jersey, USA",english:!0,speed:1.4,coa:91,contact:"Dana"},{id:"lan",name:"Lan Synthesis",zh:"兰合成",city:"Guangzhou",speed:6.1,coa:72,contact:"Lan"},{id:"north",name:"Northwind Bio",zh:"北风生物",city:"Shanghai",speed:3.2,coa:88,contact:"Bo"},{id:"jade",name:"Jade River",zh:"玉河生物",city:"Wuhan",speed:4,coa:64,contact:"Yu"}],no=[{id:"rv",name:"Research Vault",owner:"Aubrey",own:!0},{id:"light",name:"Northlight Research",owner:"Priya S.",days:200,steps:5},{id:"blue",name:"Blue Harbor Labs",owner:"Marcus T.",days:175,steps:5},{id:"cedar",name:"Cedar Community",owner:"Elena R.",days:140,steps:5},{id:"peak",name:"Peak Collective",owner:"Jonah W.",days:85,steps:5},{id:"violet",name:"The Violet Room",owner:"Simone A.",days:50,steps:5},{id:"dock",name:"Dockside Group",owner:"Theo L.",days:20,steps:3}].map(e=>({...e,joined:new Date(rr-(e.days||0)*864e5).toLocaleDateString("en-US",{month:"long",timeZone:"UTC"})})),Pa=[{id:"bpc",name:"BPC-157",size:"10mg",price:62,sku:"BP10"},{id:"tb",name:"TB-500",size:"10mg",price:98,sku:"TB10"},{id:"ghk",name:"GHK-Cu",size:"50mg",price:44,sku:"GH50"},{id:"mots",name:"MOTS-c",size:"10mg",price:74,sku:"MT10"},{id:"tesa",name:"Tesamorelin",size:"10mg",price:128,sku:"TS10"},{id:"ss",name:"SS-31",size:"10mg",price:86,sku:"SS10"},{id:"reta",name:"Retatrutide",size:"10mg",price:142,sku:"RT10"},{id:"tirz",name:"Tirzepatide",size:"30mg",price:156,sku:"TZ30"},{id:"epi",name:"Epithalon",size:"10mg",price:52,sku:"EP10"},{id:"water",name:"Bacteriostatic water",size:"10ml",price:18,sku:"BW10"}],ih="Avery Jordan Casey Morgan Riley Quinn Harper Rowan Sage Emery Reese Finley Dakota Skyler Parker Blake Drew Logan Kendall Hayden Noa Ari Remy Marlow".split(" "),sh="Abbott Bishop Calder Dalton Ellery Foster Garner Holloway Ingram Jarvis Keller Lowell Mercer Nolan Osborne Prescott Ramsey Sutton Thorne Underwood Vaughn Whitaker".split(" "),Kl=["USDC","Bitcoin","Card","PayPal","Alibaba"],Dt=Ng(20261228),ca=e=>{let t=Dt()*e.reduce((r,a)=>r+a[1],0);for(let[r,a]of e)if((t-=a)<0)return r;return e[0][0]},dn=Array.from({length:500},(e,t)=>{let r=`${ih[t%ih.length]} ${sh[(t*7+Math.floor(t/24))%sh.length]}`;return{id:"c"+t,name:r,email:r.toLowerCase().replace(" ",".")+"@example.com",member:Dt()<.45,points:Math.floor(Dt()*900),credit:Dt()<.14?Math.round(Dt()*90):0,joined:rr-Math.floor(Dt()*220)*864e5}}),Ql=[{id:"pay",name:"Waiting for payment",short:"Unpaid",who:"Customer",limit:3},{id:"check",name:"Payment to check",short:"To check",who:"Executive",limit:1},{id:"ship",name:"Paid, to ship",short:"To ship",who:"Vendor",limit:3},{id:"transit",name:"On the way",short:"On the way",who:"Carrier",limit:14},{id:"done",name:"Delivered",short:"Delivered",who:"Nobody",limit:1/0},{id:"cancelled",name:"Cancelled",short:"Cancelled",who:"Nobody",limit:1/0}],kg=[["mei",34],["harbor",24],["lan",16],["north",15],["jade",11]],Dg=[["rv",66],["light",10],["blue",8],["cedar",6],["peak",5],["violet",3.5],["dock",1.5]],Ig=[["reta",20],["tirz",14],["bpc",15],["tesa",11],["mots",9],["ghk",9],["tb",8],["ss",6],["epi",4],["water",6]],Og={light:200,blue:175,cedar:140,peak:85,violet:50,dock:20};function Ug(){let e=[],t=4100;for(let r=199;r>=0;r--){let a=new Date(rr-r*864e5).getUTCDay(),i=Math.round(7+(199-r)*.035+(a===3?3:a===6?-2:0)+Dt()*5);for(let s=0;s<i;s++){let n=rr-r*864e5-Math.floor(Dt()*.6*864e5),o=ca(Dg);Og[o]<r&&(o="rv");let l=ca(kg);l==="lan"&&r<30&&Dt()<.35&&(l="mei");let c=Li.find(M=>M.id===l),d=Array.from({length:Dt()<.6?1:2},()=>({p:ca(Ig),qty:1+Math.floor(Dt()*3)}));d[1]&&d[1].p===d[0].p&&d.pop();let h=d.reduce((M,w)=>M+w.qty*Pa.find(A=>A.id===w.p).price,0),u=l==="harbor"?12:35,p=r>16?ca([["done",885],["cancelled",110],["ship",l==="lan"?9:1]]):r>7?ca([["done",45],["transit",44],["cancelled",8],["ship",l==="lan"?14:2]]):r>3?ca([["transit",54],["ship",l==="lan"?60:15],["done",10],["pay",6],["check",3],["cancelled",6]]):ca([["pay",20],["check",27],["ship",40],["transit",11],["cancelled",2]]),f=.1+Dt()*.8,y=c.speed*(.5+Dt()),g=ca([["USDC",40],["Bitcoin",14],["Card",18],["PayPal",12],["Alibaba",16]]),m={id:"RV-"+ ++t,placed:n,customer:"c"+Math.floor(Dt()**1.5*500),store:o,vendor:l,items:d,goods:h,shipping:u,total:h+u,method:g,stage:p,refunded:p==="cancelled"&&Dt()<.7?h+u:0,notes:[]};if(["ship","transit","done"].includes(p)&&(m.paidAt=n+f*864e5),["transit","done"].includes(p)&&(m.shippedAt=Math.min(rr-.1*864e5,m.paidAt+y*864e5),m.shipDays=(m.shippedAt-m.paidAt)/864e5,m.tracking=(l==="harbor"?"9400":"LX")+String(Math.floor(Dt()*9e7)+1e7)),p==="done"&&(m.deliveredAt=Math.min(rr,m.shippedAt+(l==="harbor"?3:8)*864e5)),p==="check"){let M=ca([["exact",68],["short",16],["reused",9],["late",7]]);m.proof={kind:M,amount:M==="short"?m.total-[35,12,20][Math.floor(Dt()*3)]:m.total,sent:Math.min(rr-.02*864e5,n+(.05+Dt()*.5)*864e5)-(M==="late"?864e5:0),ref:"TX"+Math.floor(Dt()*9e6+1e6)}}m.since=p==="ship"?m.paidAt:p==="transit"?m.shippedAt:p==="check"?Math.max(m.proof.sent,n):n,m.batch=m.vendor[0].toUpperCase()+Math.floor(r/70+1)+"-"+Pa.find(M=>M.id===d[0].p).sku,e.push(m)}}return e.reverse()}var Qt=Ug();Qt.forEach(e=>{let t=dn[Number(e.customer.slice(1))];t.joined=Math.min(t.joined,e.placed-864e5)});var ec=Li.flatMap(e=>Pa.filter(()=>Dt()<.82).map(t=>{let r=ca([[0,13],[1+Math.floor(Dt()*9),17],[20+Math.floor(Dt()*180),78]]);return{vendor:e.id,p:t.id,units:r,perWeek:2+Math.floor(Dt()*14),coa:Dt()<e.coa/100}})),Fg=[["Sep",106,7],["Oct",129,8],["Nov",151,9],["Dec",169,11],["Jan",191,10],["Feb",dn.filter(e=>e.member).length,12]].map(([e,t,r])=>({month:e,active:t,left:r,revenue:t*24}));var La={};so(La,{BILL:()=>ci,FEE:()=>nc,HOUR:()=>fr,RATE:()=>po,admins:()=>dh,agents:()=>mn,billNames:()=>u0,billing:()=>Fr,blocks:()=>os,categories:()=>tc,clock:()=>ic,demoCustomer:()=>lo,enough:()=>l0,es:()=>jg,flagged:()=>co,issueCat:()=>Hg,issueZh:()=>zg,levels:()=>ac,locked:()=>s0,outcomes:()=>$g,overdue:()=>c0,payoutNames:()=>h0,reports:()=>ho,requests:()=>ki,rules:()=>fn,scores:()=>pn,screen:()=>e0,statusName:()=>Yg,statuses:()=>uh,strikeStep:()=>t0,strikes:()=>uo,suspendActions:()=>a0,suspendLength:()=>i0,suspendReasons:()=>rc,terms:()=>ls,tests:()=>r0,tickets:()=>da,tier:()=>d0,total:()=>n0,updates:()=>Ni,waitsForCustomer:()=>Zg,weakest:()=>o0,weights:()=>sc,wishZh:()=>Gg});var fr=36e5,jt=e=>rr-e*fr,tc={order:["Order",["Order not processed","Incorrect item","Missing item","Damaged item","Order change","Cancellation"]],shipping:["Shipping",["No tracking","Tracking stalled","Delivered but not received","Lost parcel","Delivery exception"]],payment:["Payment and refunds",["Payment pending","Duplicate payment","Incorrect total","Refund delayed","Credit missing"]],product:["Product and testing",["Label or batch mismatch","Quality concern","Lab report mismatch","Documents"]],vendor:["The vendor",["No response","Promise not kept","Closed too early","Conduct"]],account:["My account",["Login","Membership","Order display","Something is broken","Other"]]},$g={order:["Replacement","Missing item shipment","Full refund","Partial refund","Cancellation"],shipping:["Status update","Replacement","Full refund"],payment:["Full refund","Partial refund","Store credit","Status update"],product:["Documents","Replacement","Review by Research Vault"],vendor:["Review by Research Vault","Status update"],account:["Status update","Review by Research Vault","Other"]},hn={"No tracking":["shipping","没有运单号","Status update","ship","I paid several days ago and there is still no tracking number. Can someone check?","我几天前就付款了，但还没有运单号。能帮忙查一下吗？"],"Order not processed":["order","订单未处理","Status update","ship","My payment was approved but the order hasn’t moved. When does it ship?","付款已通过，但订单没有进展。什么时候发货？"],"Damaged item":["order","商品损坏","Replacement","done","The box was dented and two vials in the kit are cracked. I have photos.","箱子有凹陷，套装中有两瓶破裂。我有照片。"],"Missing item":["order","缺少商品","Missing item shipment","done","One kit from my order wasn’t in the box.","包裹里少了一套商品。"],"Refund delayed":["payment","退款延迟","Full refund","cancelled","You cancelled my order and said the refund was sent. It hasn’t arrived.","订单已取消，你们说已退款，但我还没有收到。"],"Label or batch mismatch":["product","标签或批次不符","Review by Research Vault","done","The batch number on the vials doesn’t match the lab report.","瓶子上的批次号与检测报告不一致。"],Documents:["product","索取文件","Documents","done","Please send the lab report for the batch I received.","请发送我收到的批次的检测报告。"],Membership:["account","会员","Status update",null,"I was charged twice for my membership this month.","这个月会员费被重复扣款。"],Login:["account","登录","Status update",null,"The reset link never arrives, so I can’t sign in.","一直收不到重置链接，无法登录。"]},Bg={"Incorrect item":"发错商品","Order change":"更改订单",Cancellation:"取消订单","Tracking stalled":"物流信息停滞","Delivered but not received":"显示已送达但未收到","Lost parcel":"包裹丢失","Delivery exception":"派送异常","Payment pending":"付款待确认","Duplicate payment":"重复付款","Incorrect total":"金额有误","Credit missing":"余额未到账","Quality concern":"质量疑问","Lab report mismatch":"检测报告不符","No response":"未回复","Promise not kept":"未履行承诺","Closed too early":"过早关闭",Conduct:"服务态度","Order display":"订单显示问题","Something is broken":"功能故障",Other:"其他"},zg=e=>hn[e]?hn[e][1]:Bg[e]||e,Vg={"Full refund":"全额退款","Partial refund":"部分退款",Replacement:"补发","Status update":"状态更新","Missing item shipment":"补发缺少的商品",Documents:"文件","Review by Research Vault":"由 Research Vault 审核","Store credit":"商店余额",Cancellation:"取消订单",Other:"其他"},Gg=e=>Vg[e]||e,Hg=e=>hn[e]?hn[e][0]:Object.keys(tc).find(t=>tc[t][1].includes(e))||"account",Wg={Order:"Pedido",Shipping:"Envío","Payment and refunds":"Pagos y reembolsos","Product and testing":"Producto y análisis","The vendor":"El vendedor","My account":"Mi cuenta","Order not processed":"Pedido sin procesar","Incorrect item":"Artículo equivocado","Missing item":"Falta un artículo","Damaged item":"Artículo dañado","Order change":"Cambiar el pedido",Cancellation:"Cancelación","No tracking":"Sin número de seguimiento","Tracking stalled":"Seguimiento detenido","Delivered but not received":"Entregado pero no recibido","Lost parcel":"Paquete perdido","Delivery exception":"Problema de entrega","Payment pending":"Pago pendiente","Duplicate payment":"Pago duplicado","Incorrect total":"Total incorrecto","Refund delayed":"Reembolso atrasado","Credit missing":"Falta el crédito","Label or batch mismatch":"La etiqueta o el lote no coincide","Quality concern":"Duda de calidad","Lab report mismatch":"El informe no coincide",Documents:"Documentos","No response":"Sin respuesta","Promise not kept":"No cumplió lo prometido","Closed too early":"Cerrada antes de tiempo",Conduct:"Trato",Login:"Inicio de sesión",Membership:"Membresía","Order display":"No veo mi pedido","Something is broken":"Algo no funciona",Other:"Otro",Replacement:"Reemplazo","Missing item shipment":"Envío del artículo que falta","Full refund":"Reembolso total","Partial refund":"Reembolso parcial","Status update":"Saber cómo va","Store credit":"Crédito en la tienda","Review by Research Vault":"Revisión de Research Vault",New:"Nueva","In progress":"En curso","Waiting for the customer":"Esperamos su respuesta","Waiting for the vendor":"Esperamos al vendedor","Fix proposed":"Solución propuesta","Ready to close":"Lista para cerrar",Closed:"Cerrada","I paid several days ago and there is still no tracking number. Can someone check?":"Pagué hace varios días y todavía no hay número de seguimiento. ¿Alguien puede revisarlo?","You cancelled my order and said the refund was sent. It hasn’t arrived.":"Cancelaron mi pedido y dijeron que enviaron el reembolso. No ha llegado.","One kit from my order wasn’t in the box.":"Faltaba un kit de mi pedido en la caja.","Yes, it arrived and everything is fine. Thank you.":"Sí, llegó y todo está bien. Gracias.","Nothing has arrived. This isn’t solved, and the ticket was closed.":"No ha llegado nada. Esto no está resuelto y cerraron la solicitud.","My payment was approved but the order hasn’t moved. When does it ship?":"Aprobaron mi pago, pero el pedido no avanza. ¿Cuándo se envía?","Please send the lab report for the batch I received.":"Envíen, por favor, el informe del lote que recibí.","Please tell us the batch number printed on the label.":"Díganos el número de lote impreso en la etiqueta, por favor.","I was charged twice for my membership this month.":"Me cobraron dos veces la membresía este mes.","We’re checking both charges and will answer by tomorrow.":"Estamos revisando los dos cobros y le responderemos a más tardar mañana.","The reset link never arrives, so I can’t sign in.":"El enlace para restablecer la contraseña no llega y no puedo entrar.","We are checking this with the warehouse and will update you tomorrow.":"Lo estamos revisando con el almacén y le avisaremos mañana.","We will send the replacement this week.":"Enviaremos el reemplazo esta semana.","The refund has been sent. Please wait a few days.":"El reembolso ya se envió. Espere unos días, por favor.","The replacement was delivered on March 1. Is everything in order?":"El reemplazo se entregó el 1 de marzo. ¿Está todo bien?","The box was dented and two vials in the kit are cracked. I have photos.":"La caja llegó golpeada y dos viales del kit están rotos. Tengo fotos.","The batch number on the vials doesn’t match the lab report.":"El número de lote de los viales no coincide con el informe de laboratorio.","We have the photo and passed it to Research Vault.":"Tenemos la foto y se la pasamos a Research Vault.","Yes, this is solved. Thank you.":"Sí, está resuelto. Gracias.","This isn’t solved.":"No está resuelto.","We have done what we promised. Is this solved for you?":"Hemos cumplido lo prometido. ¿Está resuelto?","We’ve taken care of this. Is it solved for you?":"Ya nos ocupamos de esto. ¿Está resuelto?","Research Vault asked the vendor to refund this order. The proof is added here once it is sent.":"Research Vault le pidió al vendedor que reembolse este pedido. El comprobante aparecerá aquí cuando se envíe.",Refund:"Reembolso","Proof of the refund":"Comprobante del reembolso","Proof of the replacement":"Comprobante del reemplazo","Proof of the documents":"Comprobante de los documentos","First answer":"Primera respuesta","Next update":"Próxima novedad","Customer’s answer":"Su respuesta","Can close now":"Lista para cerrar","Paused while the customer answers":"En pausa hasta que responda"},jg=e=>Wg[e]||e,mn={mei:["Mei","Jun"],harbor:["Dana","Luis"],lan:["Lan","Wen"],north:["Bo","Xia"],jade:["Yu","Hao"]},dh=[{name:"Nadia",role:"Senior admin"},{name:"Chris",role:"General admin"},{name:"Ola",role:"Testing admin"}],un=new Set,qg=(e,t,r,a)=>{let i={done:14,cancelled:10}[t]*864e5||a*fr,s=Qt.find(n=>n.vendor===e&&n.stage===t&&!un.has(n.id)&&rr-(n.paidAt||n.placed)>i&&(!r||n.items[0].p===r)&&(t!=="cancelled"||n.refunded))||Qt.find(n=>n.vendor===e&&!un.has(n.id));return un.add(s.id),s},Xg=[["lan","No tracking","silent",54],["lan","Damaged item","late-promise",120],["lan","Refund delayed","claimed",96],["lan","Missing item","ready",150],["lan","Damaged item","disputed",170],["lan","Order not processed","silent",9],["lan","Label or batch mismatch","quality",40,"reta"],["mei","No tracking","silent",13],["mei","Damaged item","proposed",190],["mei","Missing item","ready",160],["mei","Documents","asked",30],["mei","Refund delayed","late-promise",130],["harbor","Damaged item","quiet",196],["harbor","No tracking","working",20],["harbor","Order not processed","silent",5],["north","Missing item","promise",60],["north","Documents","working",22],["lan","Label or batch mismatch","quality",35,"reta"],["jade","Refund delayed","disputed",200],["jade","No tracking","silent",76],[null,"Membership","working",28],[null,"Login","silent",6]],nh={look:["We are checking this with the warehouse and will update you tomorrow.","我们正在与仓库核实，明天给您答复。"],account:["We’re checking both charges and will answer by tomorrow.","我们正在核实这两笔扣款，最晚明天给您答复。"],replace:["We will send the replacement this week.","我们本周会补发。"],refund:["The refund has been sent. Please wait a few days.","退款已发出，请等待几天。"],photo:["Please tell us the batch number printed on the label.","请告诉我们标签上印的批次号。"],done:["The replacement was delivered on March 1. Is everything in order?","补发的商品已于 3 月 1 日送达。请问收到的商品有没有问题？"],yes:["Yes, it arrived and everything is fine. Thank you.","收到了，一切都好，谢谢。"],no:["Nothing has arrived. This isn’t solved, and the ticket was closed.","我什么都没收到。问题没有解决，工单却被关闭了。"],quality:["We have the photo and passed it to Research Vault.","我们已收到照片，并转交给 Research Vault。"]},da=Xg.map(([e,t,r,a,i],s)=>{let[n,,o,l,c,d]=hn[t],h=e?qg(e,l,i,a):null,u=e?mn[e][s%2]:dh[s%2].name,p={id:"T-"+(912-s),cat:n,issue:t,want:o,vendor:e,order:h&&h.id,customer:h?h.customer:"c"+(20+s),created:jt(a),owner:u,status:"new",level:1,priority:"standard",firstReply:null,answer:null,asked:null,notices:0,reopened:!1,promises:[],notes:[],log:[{from:"customer",at:jt(a),en:c,zh:d}]},f=(g,m,_)=>p.log.push({from:g,at:jt(m),en:nh[_][0],zh:nh[_][1]}),y=(g,m,_,M)=>p.promises.push({kind:g,due:jt(m),state:_,proof:M,amount:g==="Refund"&&h?h.total:null});if(r!=="silent"&&(p.firstReply=jt(a-Math.min(a*.4,3+s*7%20))),r==="silent"&&(a>48?Object.assign(p,{level:3,priority:"high"}):a>24&&(p.level=2),e&&a<10&&(p.owner=null)),r==="working"&&(f(e?"vendor":"rv",a-6,e?"look":"account"),p.status="progress"),r==="promise"&&(f("vendor",a-10,"replace"),y("Replacement",-30,"open"),p.status="action"),r==="late-promise"){let g=o==="Full refund"?"Refund":"Replacement";f("vendor",a-9,g==="Refund"?"refund":"replace"),y(g,40,"open"),Object.assign(p,{status:"action",priority:"high",level:2})}if(r==="claimed"&&(f("vendor",a-8,"refund"),y("Refund",20,"submitted","Screenshot from the vendor"),p.status="action"),r==="asked"&&(f("vendor",a-5,"photo"),p.status="customer"),r==="proposed"&&(f("vendor",a-8,"look"),f("vendor",26,"done"),y("Replacement",60,"verified","Carrier scan: delivered"),Object.assign(p,{status:"proposed",asked:jt(26),notices:1})),r==="quiet"&&(f("vendor",a-6,"look"),f("vendor",80,"done"),y("Replacement",82,"verified","Carrier scan: delivered"),Object.assign(p,{status:"proposed",asked:jt(80),notices:2})),r==="ready"&&(f("vendor",a-9,"replace"),f("vendor",30,"done"),f("customer",8,"yes"),y("Replacement",40,"verified","Carrier scan: delivered"),Object.assign(p,{status:"ready",answer:"accepted",asked:jt(30),notices:1})),r==="disputed"){let g=o==="Full refund"?"Refund":"Replacement";f("vendor",a-9,g==="Refund"?"refund":"replace"),f("customer",16,"no"),y(g,70,g==="Refund"?"submitted":"open",g==="Refund"?"Screenshot from the vendor":""),Object.assign(p,{status:"action",answer:"rejected",reopened:!0,level:3,priority:"high"})}return r==="quality"&&(f("vendor",a-6,"quality"),Object.assign(p,{status:"progress",level:3,priority:"critical",review:!0,owner:"Ola"})),p.log.sort((g,m)=>g.at-m.at),p}),lo=da.find(e=>e.vendor==="mei"&&e.status==="proposed").customer;{let e=Qt.find(t=>t.stage==="ship"&&t.vendor==="north"&&rr-t.paidAt>4*864e5&&!un.has(t.id))||Qt.find(t=>t.stage==="ship"&&rr-t.paidAt>4*864e5&&!un.has(t.id));e&&(e.customer=lo)}var uh={new:["New","新工单"],progress:["In progress","处理中"],customer:["Waiting for the customer","等待客户"],action:["Waiting for the vendor","等待供应商"],proposed:["Fix proposed","已提出方案"],ready:["Ready to close","可以关闭"],closed:["Closed","已关闭"]},Yg=e=>uh[e.status==="action"&&!e.vendor?"progress":e.status],ac=["Gemma","Vendor agent","Vendor manager","Research Vault","Executives"],oh=e=>new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"}),lh=e=>new Date(e).toLocaleDateString("zh-CN",{month:"long",day:"numeric",timeZone:"UTC"}),oo={Refund:"退款",Replacement:"补发",Documents:"文件","Status update":"状态更新"};function os(e){let t=[];return e.status==="closed"?t:e.status==="customer"?[["We asked the customer a question and are waiting for the answer.","已向客户提问，正在等待答复。"]]:(e.firstReply||t.push(["Nobody has answered the customer yet.","还没有人回复客户。"]),e.promises.forEach(r=>{r.state==="open"&&t.push([`${r.kind} promised for ${oh(r.due)}. There is no proof it was done.`,`承诺${lh(r.due)}前${oo[r.kind]}，但没有完成凭证。`]),r.state==="submitted"&&t.push([`${r.kind}: the vendor sent proof, which isn’t confirmed yet.`,`${oo[r.kind]}：已提交凭证，但尚未核实。`])}),e.answer==="rejected"&&t.push(["The customer says it isn’t solved.","客户表示问题没有解决。"]),e.review&&t.push(["Research Vault has to review this one first.","需要 Research Vault 先审核。"]),e.firstReply&&!e.asked&&e.answer!=="accepted"&&!t.length&&t.push(["The customer hasn’t been told how it was solved.","尚未告知客户解决方案。"]),e.asked&&!e.answer&&!t.length&&(rr-e.asked<72*fr||e.notices<2)&&t.push([`The customer can still answer until ${oh(e.asked+72*fr)}.`,`客户可以在${lh(e.asked+72*fr)}前回复。`]),t)}var Zg=e=>e.status==="customer"||!!(e.asked&&!e.answer&&os(e).length);function ic(e){let t=(i,s,n)=>({due:i,what:s,zh:n,late:rr>i});if(e.status==="closed")return{what:"Closed",zh:"已关闭",done:!0};if(!e.firstReply)return t(e.created+24*fr,"First answer","首次回复");if(e.status==="customer")return{what:"Paused while the customer answers",zh:"等待客户回复，计时暂停",paused:!0};if(e.status==="ready"||e.status==="proposed"&&!os(e).length)return{what:"Can close now",zh:"现在可以关闭",done:!0};let r=e.promises.filter(i=>i.state!=="verified").sort((i,s)=>i.due-s.due)[0];if(r)return t(r.due,r.state==="open"?r.kind:`Proof of the ${r.kind.toLowerCase()}`,r.state==="open"?oo[r.kind]:`${oo[r.kind]}凭证`);if(e.status==="proposed")return t(e.asked+72*fr,"Customer’s answer","客户答复");let a=Math.max(e.firstReply,...e.log.filter(i=>i.from!=="customer").map(i=>i.at));return t(a+24*fr,"Next update","下次更新")}var Jg=/\b(?!WA|WX|VX|QQ|TG|PH)[A-Z]{2}\d{8,15}(?:[A-Z]{2})?\b|\b1Z[0-9A-Z]{16}\b|\bRV-\d{4}\b|\bT-\d{3}\b|\bLX\d{8}\b|\b9400\d{6,20}\b|\bB\d-[A-Z]{2}\d{2}\b|\b20\d\d-\d\d-\d\d\b|\b\d{1,2}\/\d{1,2}\/20\d\d\b/gi,Kg={4:"a","@":"a",5:"s",$:"s",0:"o",1:"i",3:"e",7:"t"},Qg="zero|one|two|three|four|five|six|seven|eight|nine|oh";function e0(e){let r=String(e).normalize("NFKC").replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g,"").replace(Jg," "),a=r.toLowerCase(),i=a.replace(/[4@5$0137]/g,n=>Kg[n]).replace(/[^a-z\u3400-\u9fff]/g,""),s=(n,o,l="block")=>({verdict:l,rule:n,zh:o});return/whats?app|watsapp|whatsap/.test(i)||/\bwa\.me\b|\bw\/?app\b/.test(a)?s("WhatsApp","WhatsApp"):/wechat|weixin|telegram|微信|薇信|威信|加我v/.test(i)||/\bt\.me\b|\bv信\b/.test(a)?s("Another messaging app","其他聊天软件"):/[a-z0-9._%+-]+\s*(@|\(at\)|\[at\])\s*[a-z0-9-]+\s*(\.|\(dot\)|\[dot\])\s*[a-z]{2,}/i.test(r)?s("An email address","电子邮箱"):(r.match(/\+?\d[\d\s().\-–—_/]{6,}\d/g)||[]).some(n=>{let o=n.replace(/\D/g,"").length;return o>=8&&o<=15})?s("A phone number","电话号码"):new RegExp(`(\\b(${Qg})\\b[\\s,.-]*){7,}`,"i").test(r)||/([〇零一二三四五六七八九幺两][\s,，、.-]*){8,}/.test(r)?s("A phone number written in words","用文字写的电话号码"):/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|io|me|cn|ru|link)\b/i.test(r)?s("A link","链接","hold"):/\bsignal\b.*\b(me|app|on|message)\b|\b(call|text|dm|message) me (at|on|directly|outside)|off (the )?(site|platform)|私下|站外/i.test(a)?s("An invitation to talk elsewhere","邀请站外联系","hold"):{verdict:"ok",rule:"",zh:""}}var co=[{id:"M-41",vendor:"jade",at:jt(5),where:"Ticket message",what:"Asked the customer to write on another app. Contact details hidden.",rule:"Another messaging app",state:"blocked",nth:3},{id:"M-40",vendor:"lan",ticket:"T-911",from:"vendor",by:"Wen",whose:"",text:"Here is a photo of the packing slip.",zh:"这是装箱单的照片。",at:jt(11),where:"Photo",what:"A photo of a packing slip with a QR code we can’t read.",rule:"A QR code",state:"held"},{id:"M-38",vendor:"mei",ticket:"T-904",from:"vendor",by:"Mei",whose:"",text:"This is the carrier’s page for a damage claim.",zh:"这是承运商的破损理赔页面。",at:jt(27),where:"Ticket message",what:"A link to a carrier’s claim page.",rule:"A link",state:"held"},{id:"M-35",vendor:"lan",at:jt(60),where:"Ticket message",what:"Included a phone number. Contact details hidden.",rule:"A phone number",state:"blocked",nth:2},{id:"M-33",vendor:"mei",at:jt(110),where:"Note to customer",what:"Mentioned WhatsApp.",rule:"WhatsApp",state:"blocked",nth:1}],Ni=[{id:"U-7",to:"vendors",title:"Add tracking within three days",at:jt(74),by:"Nadia",read:["mei","harbor","north"],en:"Please add the tracking number within three days of payment. Customers can’t follow an order without one.",zh:"请在付款后三天内填写运单号。没有运单号，客户无法查询物流。"},{id:"U-6",to:"partners",title:"February statements",at:jt(52),by:"Aubrey",read:["light","blue","peak","violet"],en:"Your February statement is ready, or will be by March 10. Payouts go out on March 15."}],uo={mei:1,harbor:0,lan:2,north:0,jade:3},t0=["No confirmed cases","Warned","Manager told","With a senior admin","Executives decide"],ch=e=>Pa.find(t=>t.id===e),ho=[["reta","mei","M1-RT10","approved"],["tirz","mei","M1-TZ30","approved"],["bpc","harbor","H1-BP10","approved"],["tesa","lan","L1-TS10","waiting"],["mots","north","N1-MT10","waiting"],["ghk","jade","J1-GH50","mismatch"],["ss","lan","L2-SS10","published"],["tb","mei","M2-TB10","published"],["reta","lan","L2-RT10","replaced"]].map(([e,t,r,a],i)=>({id:"L-"+(340-i),p:e,vendor:t,batch:r,state:a,tested:rr-(6+i*5)*864e5,version:a==="replaced"||i%3?1:2,approver:["waiting","mismatch"].includes(a)?null:"Ola",name:`${ch(e).name} ${ch(e).size}`})),r0=[{batch:"L2-TS10",vendor:"lan",name:"Tesamorelin 10mg",state:"At the lab",since:jt(150)},{batch:"J1-GH50",vendor:"jade",name:"GHK-Cu 50mg",state:"Failed, retest booked",since:jt(90),bad:!0},{batch:"N1-MT10",vendor:"north",name:"MOTS-c 10mg",state:"Results in, being checked",since:jt(30)}],rc=["Fraudulent payment or documents","Scamming or impersonation","Harassment or abuse","Repeated community violations","Unauthorized solicitation","Contact outside the platform","Account manipulation","Refund or dispute abuse","Security concern","Other"],a0=["Formal warning","Limited access","Temporary suspension","Permanent suspension"],i0=["24 hours","3 days","7 days","14 days","30 days","Until an executive reviews it"],ki=[{id:"S-12",customer:"c7",by:"Chris",at:jt(20),reason:rc[0],action:"Temporary suspension",length:"14 days",why:"The same payment reference was used on two orders in one week. Both proofs show the same time.",evidence:"2 payment proofs",state:"waiting"},{id:"S-11",customer:"c31",by:"Nadia",at:jt(190),reason:rc[2],action:"Formal warning",length:"",why:"Abusive messages to a vendor agent in one ticket.",evidence:"3 messages",state:"approved",decided:"Phil",note:"A warning is enough for a first case."}],fn=[{id:"r1",on:"Support",when:"A ticket has no answer after",value:12,unit:"hours",then:"Remind the vendor’s agent.",state:"live"},{id:"r2",on:"Support",when:"A ticket has no answer after",value:24,unit:"hours",then:"Mark it late and tell the vendor’s manager.",state:"live"},{id:"r3",on:"Support",when:"A ticket has no answer after",value:48,unit:"hours",then:"Hand it to Research Vault with a summary.",state:"live"},{id:"r4",on:"Support",when:"A ticket is still open after",value:5,unit:"days",then:"An admin reviews it.",state:"draft"},{id:"r5",on:"Orders",when:"A paid order hasn’t shipped after",value:3,unit:"days",then:"Remind the vendor in their language.",state:"live"},{id:"r6",on:"Orders",when:"A customer hasn’t paid after",value:2,unit:"days",then:"Remind the customer once.",state:"paused"}],s0=[["A ticket can’t close with an open promise or a dispute","Support"],["Only Aubrey or Phil can suspend a customer or bring them back","Customers"],["Admins never see company money","Everywhere"],["An unpaid bill pauses new sales, never support or shipping","Vendor billing"],["Only an approved lab report can be published","Quality"],["Gemma can’t move money, suspend, deny a claim or close a dispute","Gemma"]],sc=[["solve","Solved on time",25],["first","First answer on time",20],["happy","Customer rating",20],["once","Solved the first time",15],["stay","Stayed closed",10],["update","Kept customers updated",10]],pn={mei:{solve:91,first:88,happy:90,once:86,stay:94,update:84,tickets:64,ratings:41},harbor:{solve:95,first:97,happy:94,once:92,stay:96,update:93,tickets:38,ratings:22},lan:{solve:61,first:54,happy:66,once:63,stay:70,update:58,tickets:47,ratings:29},north:{solve:83,first:80,happy:86,once:81,stay:88,update:77,tickets:26,ratings:15},jade:{solve:70,first:60,happy:71,once:75,stay:68,update:66,tickets:9,ratings:4}},n0=e=>Math.round(sc.reduce((t,[r,,a])=>t+pn[e][r]*a/100,0)),o0=e=>sc.slice().sort((t,r)=>(100-pn[e][r[0]])*r[2]-(100-pn[e][t[0]])*t[2]),l0=e=>pn[e].tickets>=15,c0=e=>da.some(t=>t.vendor===e&&t.status!=="closed"&&t.promises.some(r=>r.state==="open"&&r.due<rr)),d0=e=>e>=90?["Excellent","good"]:e>=80?["Good","good"]:e>=70?["Needs work","plain"]:e>=60?["Warning","bad"]:["Under review","bad"],nc=2e3,po=.15,ci={from:Date.UTC(2027,1,1),to:Date.UTC(2027,2,1),period:"February",month:"March 2027",due:Date.UTC(2027,2,5,23,59)},Fr={mei:{share:1,state:"paid"},harbor:{share:0,state:"verifying",tx:{method:"USDC",net:"Ethereum",ref:"0x8f1c…e27a",checks:[["Sent on the right network",!0],["Went to the address on file",!0],["Amount matches the bill",!0],["Reference not used before",!0]]}},lan:{share:0,state:"due"},north:{share:.6,state:"partial"},jade:{share:0,state:"verifying",tx:{amount:3e3,method:"USDT",net:"Tron",ref:"a41b…77d0",checks:[["Sent on the right network",!0],["Went to the address on file",!0],["The amount doesn’t match the bill",!1],["This reference was used before",!1]]}}},u0={paid:["Paid","已付清","good"],partial:["Partly paid","部分付款","plain"],due:["Due","待付款","plain"],verifying:["Being checked","核实中","plain"],extended:["More time given","已延期","plain"],paused:["Sales paused","已暂停销售","bad"]},ls={light:{rate:.1,opening:0,state:"approve"},blue:{rate:.1,opening:212,state:"ready"},cedar:{rate:.08,opening:0,state:"approve"},peak:{rate:.12,opening:0,state:"verifying",ref:"0x51d0…9a3e"},violet:{rate:.1,opening:96,state:"hold",why:"Two orders are claimed by two communities."},dock:{rate:.1,opening:0,state:"accrued"}},h0={accrued:["Adding up","mute"],approve:["Needs approval","plain"],ready:["Ready to pay","plain"],verifying:["Being checked","plain"],paid:["Paid","good"],hold:["On hold","bad"]};var{DAY:ir,NOW:nt}=li,{HOUR:Ii}=La,gn=e=>Object.fromEntries(e.map(t=>[t.id,t])),Xt=gn(Li),ui=gn(no),sr=gn(Pa),Wt=gn(dn),cs=gn(Ql),Di=(e,t)=>{try{return localStorage.getItem("rv-ops-"+e)||t}catch{return t}},oc=new URLSearchParams(location.search),Oe={look:[oc.get("look"),Di("look")].find(e=>/^[1-4]$/.test(e))||"1",light:oc.get("light")||"",size:oc.get("size")||Di("size","m"),warm:Di("warm","off"),calm:Di("calm","off"),pins:Di("pins","earn,speed,selling"),focus:{on:"all",gone:new Set,skipped:new Set,done:0},day:-1,plan:{rate:15,fee:2e3,sales:0,vendors:0},update:{to:"vendors",topic:"holiday",text:{}},seen:!1,bulk:"",bulkOpen:!1,mode:"new",role:"exec",who:"aubrey",story:0,told:new Set,trail:{kind:"all",more:!1},space:"ops",lang:"en",tags:!1,strip:!1,voice:Di("voice","on"),view:"desk",id:"",noGuide:new Set,noTip:new Set,gemma:!1,aiAll:!0,ai:!0,lists:{},entry:"",out:!1,hello:"",skipped:new Set,chat:[],orders:{view:"stuck",q:"",store:"all",vendor:"all",days:0,page:1,ids:new Set},payments:{filter:"all"},tickets:{view:"late",vendor:"all"},report:{id:"earn",metric:"earn",by:"time",days:30,store:"all",vendor:"all",saved:[]},quality:"reports",batch:"L1-RT10",everyone:"",person:"",catalog:"low",myVendor:"lan",myStore:"blue",myCustomer:lo,bill:null,after:!1,tryText:"",help:{order:"",cat:"",issue:"",want:"",text:"",guessed:!1},work:"late",words:{},tested:{},usedRefs:[],rule:"r3",nudged:new Set,proposals:[{id:"P-3",kind:"rule",rule:"r4",by:"Nadia",at:nt-30*fr,text:"Have an admin review any ticket still open after 5 days"}],log:[{at:nt-2*fr,who:"Nadia",what:"Took over T-893 from Jade River"},{at:nt-5*fr,who:"Screening",what:"Blocked a message from Jade River (M-41)"},{at:nt-20*fr,who:"Chris",what:"Sent a request: suspension (S-12)"},{at:nt-26*fr,who:"Gemma",what:"Reminded Mei Hua Labs about T-905"}]},cc=(e,t)=>{Oe[e]=t;try{localStorage.setItem("rv-ops-"+e,t)}catch{}},hh=()=>Oe.light||Di("light"+Oe.look,["1","4"].includes(Oe.look)?"evening":"day"),p0=e=>{Oe.light="",cc("light"+Oe.look,e)},m0=()=>Oe.pins.split(",").filter(Boolean),ua=()=>Oe.role==="exec",mo=()=>Oe.role!=="admin",dc={aubrey:"Aubrey",phil:"Phil"},$r=()=>({exec:dc[Oe.who],admin:"Nadia",vendor:mn[Oe.myVendor][0],customer:"Customer",partner:ui[Oe.myStore].owner})[Oe.role],ph=(e,t=!1)=>e===$r()?t?"You":"you":e,gr=e=>Qt.find(t=>t.id===e),ar=e=>da.find(t=>t.id===e),Da=e=>(nt-e.since)/ir,Pr=e=>Da(e)>cs[e.stage].limit,It=(e,t=Qt)=>t.filter(r=>r.stage===e),wr=()=>da.filter(e=>e.status!=="closed"),ha=()=>wr().filter(e=>ic(e).late),Oi=e=>e.items.map(t=>`${t.qty} × ${sr[t.p].name} ${sr[t.p].size}`).join(", ");function uc(){let e=[Qt,da,ho,co,ki,fn,Ni,Oe.log,Oe.usedRefs],t=[Fr,ls,uo],r=e.map(p=>structuredClone(p)),a=t.map(p=>structuredClone(p)),i=new Set(Oe.nudged),s=structuredClone(Oe.proposals),n=structuredClone(Oe.lists),o={...Oe.focus,gone:new Set(Oe.focus.gone),skipped:new Set(Oe.focus.skipped)},l={...Oe.words},c={...Oe.tested},{bulk:d,bulkOpen:h}=Oe,u=structuredClone(Oe.update);return()=>{e.forEach((p,f)=>p.splice(0,p.length,...r[f])),t.forEach((p,f)=>{Object.keys(p).forEach(y=>delete p[y]),Object.assign(p,a[f])}),Oe.nudged=i,Oe.proposals=s,Oe.lists=n,Oe.focus=o,Oe.tested=c,Oe.words={...l,...Oe.words},Object.keys(Oe.update.text).length||(Oe.update=u),Oe.bulk||Object.assign(Oe,{bulk:d,bulkOpen:h})}}var f0=e=>({pay:"Not paid",check:"Being checked",cancelled:e.refunded?"Refunded":"Cancelled"})[e.stage]||"Paid",Ia=()=>({exec:Oe.who,admin:"nadia",vendor:"v-"+Oe.myVendor,customer:Oe.myCustomer,partner:"p-"+Oe.myStore})[Oe.role],pt=(e,t=$r(),r=t===$r()?Ia():"")=>Oe.log.unshift({at:nt,who:t,what:e,key:r}),g0=(e,t="",r="text",a="")=>[Ia(),e,t,a,r].join("|"),ds=e=>({exact:{ok:!0,text:"Amount, currency and reference all match this order."},short:{ok:!1,text:`Short by $${e.total-e.proof.amount}. The customer may have left out part of the shipping.`},reused:{ok:!1,text:"This reference was already used on an earlier order."},late:{ok:!1,text:"The payment is dated before the order was placed."}})[e.proof.kind],lc=(e,t,r,a=r)=>e.log.push({from:t,at:nt,en:r,zh:a}),Ke={approve(e){e.forEach(t=>{let r=gr(t);!r||r.stage!=="check"||(Object.assign(r,{stage:"ship",paidAt:nt,since:nt}),pt(`Approved the payment on ${t}`))})},askAgain(e){Object.assign(gr(e),{stage:"pay",since:nt}),pt(`Sent the payment on ${e} back to the customer`)},ship(e,t){let r=gr(e);Object.assign(r,{stage:"transit",tracking:t,shippedAt:nt,since:nt,shipDays:(nt-r.paidAt)/ir}),pt(`Added tracking to ${e}`)},nudge(e){Oe.nudged.add(e),pt(`Reminded ${Xt[gr(e).vendor].name} about ${e}`)},open(e){let t="T-"+(Math.max(...da.map(r=>Number(r.id.slice(2))))+1);return da.unshift({id:t,owner:null,status:"new",level:1,priority:"standard",firstReply:null,answer:null,asked:null,notices:0,reopened:!1,promises:[],notes:[],created:nt,...e}),pt(`Opened ${t}`),t},askRefund(e){let t=gr(e);return Ke.open({cat:"payment",issue:"Refund delayed",want:"Full refund",vendor:t.vendor,order:t.id,customer:t.customer,owner:mn[t.vendor][0],status:"action",level:3,firstReply:nt,promises:[{kind:"Refund",due:nt+48*Ii,state:"open",proof:"",amount:t.total}],log:[{from:"rv",at:nt,en:"Research Vault asked the vendor to refund this order. The proof is added here once it is sent.",zh:"Research Vault 已要求供应商为此订单退款。退款后，凭证会上传到这里。"}]})},say(e,t,r,a,{who:i=$r(),whose:s,lang:n=Oe.lang}={}){let o=ar(e);lc(o,t,r,a),r===a&&(o.log.at(-1).typed=n),t==="vendor"||t==="rv"?(o.firstReply=o.firstReply||nt,o.owner=o.owner||i,o.status==="new"&&(o.status="progress")):o.status==="customer"&&(o.status="progress"),pt(`${t==="customer"?"Wrote on":"Answered"} ${e}`,i,s)},promise(e,t,r){let a=ar(e);a.promises.push({kind:t,due:nt+r*ir,state:"open",proof:"",amount:t==="Refund"&&a.order?gr(a.order).total:null}),a.status="action",pt(`Promised ${t==="Documents"?"":"a "}${t.toLowerCase()} on ${e}`)},proof(e,t,r){Object.assign(ar(e).promises[t],{state:"submitted",proof:r}),pt(`Added proof to ${e}`)},verify(e,t){let r=ar(e).promises[t];Object.assign(r,{state:"verified",proof:r.proof+", checked by Research Vault"}),pt(`Confirmed the ${r.kind.toLowerCase()} on ${e}`)},propose(e){let t=ar(e);Object.assign(t,{status:"proposed",asked:nt,notices:1,answer:null}),lc(t,Oe.role==="vendor"?"vendor":"rv",...t.promises.length?["We have done what we promised. Is this solved for you?","我们已按承诺处理完毕。您的问题解决了吗？"]:["We’ve taken care of this. Is it solved for you?","我们已处理此问题。您的问题解决了吗？"]),pt(`Asked the customer to confirm ${e}`)},customerSays(e,t){let r=ar(e);lc(r,"customer",t?"Yes, this is solved. Thank you.":"This isn’t solved.",t?"是的，已经解决，谢谢。":"问题还没有解决。"),r.answer=t?"accepted":"rejected",t&&!os(r).length&&(r.status="ready"),t||Object.assign(r,{status:"action",asked:null,level:Math.max(3,r.level),priority:r.priority==="critical"?"critical":"high"}),pt(t?`Confirmed ${e} is solved`:`Said ${e} isn’t solved`)},close(e){let t=ar(e);return os(t).length?!1:(Object.assign(t,{status:"closed",closedAt:nt}),pt(`Closed ${e}`),!0)},reopen(e){Object.assign(ar(e),{status:"action",reopened:!0,answer:"rejected",asked:null,level:3,priority:"high"}),pt(`Reopened ${e}`)},escalate(e){let t=ar(e);Object.assign(t,{level:Math.min(4,Math.max(3,t.level+(t.level>=3?1:0))),priority:t.priority==="critical"?"critical":"high"}),pt(`Moved ${e} up to ${ac[t.level]}`)},assign(e,t){ar(e).owner=t||null,pt(`Gave ${e} to ${t||"nobody"}`)},reviewed(e){ar(e).review=!1,pt(`Finished the review of ${e}`)},note(e,t){ar(e).notes.push({who:$r(),at:nt,text:t}),pt(`Added a note to ${e}`)},publish(e){ho.find(t=>t.id===e).state="published",pt(`Published lab report ${e}`)},judge(e,t){let r=co.find(a=>a.id===e);if(r.state=t?"released":"blocked",!t&&r.from!=="customer"&&(uo[r.vendor]+=1),r.ticket){let a=r.from+r.ticket;t?(Ke.say(r.ticket,r.from,r.text,r.zh||r.text,{who:r.by,whose:r.whose,lang:r.lang}),delete Oe.tested[a],delete Oe.words[[r.whose,"reply",r.ticket,"","text"].join("|")]):Oe.tested[a]&&(Oe.tested[a]={...Oe.tested[a],verdict:"block"})}pt(`${t?"Released":"Blocked"} message ${e}`)},request(e){let t="S-"+(Math.max(...ki.map(r=>Number(r.id.slice(2))))+1);return ki.unshift({id:t,by:$r(),at:nt,state:"waiting",...e}),pt(`Sent a request: ${e.action.toLowerCase()} (${t})`),t},decide(e,t,r){let a=ki.find(i=>i.id===e);Object.assign(a,{state:t,decided:$r(),note:r}),t==="approved"&&a.action==="Lift the limits"&&ki.forEach(i=>i!==a&&i.customer===a.customer&&i.state==="approved"&&(i.state="lifted")),pt(`${{approved:"Approved",denied:"Denied",more:"Asked for more on"}[t]} ${e}`)},sendUpdate(e){let t="U-"+(Math.max(...Ni.map(r=>Number(r.id.slice(2))))+1);return Ni.unshift({id:t,by:$r(),at:nt,read:[],...e}),pt(`Sent the update “${e.title}”`),t},readUpdate(e,t){let r=Ni.find(a=>a.id===e);r.read.includes(t)||r.read.push(t)},remindUpdate(e){Ni.find(t=>t.id===e).reminded=!0,pt(`Reminded everyone who hasn’t read ${e}`)},setRule(e,t){Object.assign(fn.find(r=>r.id===e),t),pt(`${t.state==="live"?"Published":t.state==="paused"?"Paused":"Changed"} the rule “${fo(e)}”`)},sendPayment(e,t){let{left:r}=nr(e),a=t.ref.length<6||Object.values(Fr).some(o=>o.tx?.ref===t.ref)||Oe.usedRefs.includes(t.ref),i=t.amount<r-.005,s=i?`Short by $${(r-t.amount).toFixed(2)}. It settles part of the bill`:"Amount matches the bill",n=[["Sent on the right network",!0],["Went to the address on file",!0],[s,!0,i],[a?"This reference was used before":"Reference not used before",!a]];Oe.usedRefs.push(t.ref),Object.assign(Fr[e],{state:"verifying",tx:{...t,checks:n,short:i}}),pt(`Sent a payment reference for ${ci.month}`)},confirmPayment(e){let t=nr(e),r=Math.min(1,(t.paid+(t.tx?.amount||t.left))/t.total);Object.assign(Fr[e],{share:r,state:r>.99999?"paid":"partial",tx:null}),pt(`Confirmed the payment from ${Xt[e].name}`)},rejectPayment(e){Object.assign(Fr[e],{state:Fr[e].share?"partial":"due",tx:null}),pt(`Sent the payment from ${Xt[e].name} back`)},extend(e,t,r){Object.assign(Fr[e],{extended:!0,until:ci.due+t*ir,why:r}),pt(`Gave ${Xt[e].name} ${t} more days`)},askBill(e,t){Fr[e].question={text:t,at:nt,answer:""},pt(`Asked for a review of the ${ci.month} bill`)},answerBill(e,t){Object.assign(Fr[e].question,{answer:t,by:$r()}),pt(`Answered ${Xt[e].name} about the bill`)},payout(e,t,r){Object.assign(ls[e],{state:t},r?{ref:r}:{},t==="hold"?{why:`${$r()} put it on hold.`}:{}),pt(`${{approve:"Took off hold:",ready:"Approved",verifying:"Recorded",paid:"Confirmed",hold:"Put on hold:"}[t]} the payout for ${ui[e].name}`)}},fo=e=>{let t=fn.find(r=>r.id===e);return`${t.when} ${t.value} ${t.unit}: ${t.then.charAt(0).toLowerCase()+t.then.slice(1)}`};function go(e){if(e.on==="Support")return da.filter(r=>e.unit==="days"?nt-r.created>e.value*ir:(r.firstReply||nt)-r.created>e.value*Ii).map(r=>r.id);let t=e.id==="r5"?"ship":"pay";return Qt.filter(r=>nt-r.placed<30*ir&&(r.stage===t?Da(r)>e.value:t==="ship"&&r.shipDays>e.value)).map(r=>r.id)}var di=(e,t)=>e.reduce((r,a)=>r+t(a),0),Kr=e=>e.filter(t=>t.stage!=="cancelled"&&t.stage!=="pay"&&t.stage!=="check"),vo=e=>e.goods*po,vn=e=>e.store==="rv"?0:e.goods*ls[e.store].rate,mh=e=>e.placed>=ci.from&&e.placed<ci.to;function nr(e){let t=Fr[e],r=Kr(Qt.filter(u=>u.vendor===e&&mh(u))),a=di(r,u=>u.goods),i=Math.round(a*po*100)/100,s=0,n=Math.round((nc+i+s)*100)/100,o=Math.round(n*t.share*100)/100,l=Math.round((n-o)*100)/100,c=t.until||ci.due,d=Oe.after?Date.UTC(2027,2,6,1):nt,h=l>0&&d>c;return{orders:r,sales:a,commission:i,adjust:s,total:n,paid:o,left:l,tx:t.tx,why:t.why,question:t.question,until:c,paused:h,state:h?"paused":t.extended&&l>0&&t.state!=="verifying"?"extended":t.state}}var Ui=()=>Li.map(e=>({v:e,b:nr(e.id)})).filter(e=>e.b.left>0);function Qr(e){let t=ls[e],r=Kr(Qt.filter(n=>n.store===e&&mh(n))),a=di(r,n=>n.goods),i=Math.round(a*t.rate*100)/100,s=t.opening+i;return{...t,orders:r,sales:a,earned:i,total:s,left:t.state==="paid"?0:s}}var vr={sales:{name:"Sales",unit:"$",of:e=>di(Kr(e),t=>t.total)},orders:{name:"Paid orders",unit:"",of:e=>Kr(e).length},average:{name:"Average order",unit:"$",of:e=>Kr(e).length?di(Kr(e),t=>t.total)/Kr(e).length:0},earn:{name:"Commission from vendors",unit:"$",of:e=>di(Kr(e),vo)},partner:{name:"Owed to partners",unit:"$",of:e=>di(Kr(e),vn)},ship:{name:"Days to ship",unit:"d",lowIsGood:!0,of:e=>{let t=e.filter(r=>r.shipDays);return t.length?di(t,r=>r.shipDays)/t.length:0}},refunds:{name:"Refunded by vendors",unit:"$",lowIsGood:!0,of:e=>di(e,t=>t.refunded)}},Na=(e,t)=>Qt.filter(r=>r.placed<=nt-e*ir&&r.placed>nt-t*ir);function ka(e,t=0){return Na(t*e.days,(t+1)*e.days).filter(r=>(e.store==="all"||(e.store==="partners"?r.store!=="rv":r.store===e.store))&&(e.vendor==="all"||r.vendor===e.vendor))}function yo(e){let t=vr[e.metric],r=ka(e),a=ka(e,1);return{vendor:Li.map(s=>[s.id,s.name,n=>n.vendor===s.id]),store:no.map(s=>[s.id,s.name,n=>n.store===s.id]),product:Pa.map(s=>[s.id,`${s.name} ${s.size}`,n=>n.items[0].p===s.id]),method:Kl.map(s=>[s,s,n=>n.method===s])}[e.by].map(([s,n,o])=>{let l=r.filter(o);return{id:s,name:n,list:l,value:t.of(l),before:t.of(a.filter(o))}}).filter(s=>s.value>0).sort((s,n)=>n.value-s.value)}var v0=(e,t)=>e.metric==="refunds"?t.filter(r=>r.refunded):e.metric==="ship"?t.filter(r=>r.shipDays):Kr(t);function hc(e){let t=vr[e.metric],r=e.days<=30?1:7,a=Math.floor(e.days/r),i=(n,o)=>Array.from({length:a},(l,c)=>{let d=nt-(o*e.days+(a-1-c)*r)*ir;return t.of(n.filter(h=>h.placed<=d&&h.placed>d-r*ir))});return{labels:Array.from({length:a},(n,o)=>nt-(a-1-o)*r*ir),step:r,now:i(ka(e),0),before:i(ka(e,1),1)}}function pc(){let e=[];return It("check").forEach(t=>{t.proof.kind==="short"&&e.push({o:t,why:"Paid less than the order",gap:t.total-t.proof.amount,fix:"Ask for the difference"}),t.proof.kind==="reused"&&e.push({o:t,why:"Same reference on two orders",gap:t.total,fix:"Look at both"})}),Qt.filter(t=>t.stage==="cancelled"&&!t.refunded&&nt-t.placed<45*ir&&t.method!=="Card").slice(0,6).forEach(t=>e.push({o:t,why:"Cancelled, no refund recorded",gap:t.total,fix:"Check if it was paid"})),e}var yn=(e,t=30)=>{let r=Na(0,t).filter(i=>i.vendor===e),a=Qt.filter(i=>i.vendor===e);return{sales:vr.sales.of(r),orders:vr.orders.of(r),ship:vr.ship.of(r),waiting:It("ship",a).length,late:It("ship",a).filter(Pr).length,tickets:wr().filter(i=>i.vendor===e).length,lateTickets:ha().filter(i=>i.vendor===e).length,empty:ec.filter(i=>i.vendor===e&&!i.units).length}},bn=(e,t=28)=>{let r=Na(0,t).filter(i=>i.store===e),a=Na(t,t*2).filter(i=>i.store===e);return{sales:vr.sales.of(r),before:vr.sales.of(a),orders:vr.orders.of(r),waiting:Qt.filter(i=>i.store===e&&["check","ship"].includes(i.stage)).length,buyers:new Set(Kr(r).map(i=>i.customer)).size}};var Oa=e=>globalThis.FILES?.[e]||e;var Ie=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),vt=(e,t)=>"$"+Number(e).toLocaleString("en-US",{minimumFractionDigits:t?2:0,maximumFractionDigits:t?2:0}),fh=e=>e>=1e6?(e/1e6).toFixed(1)+"M":e>=1e4?Math.round(e/1e3)+"k":e>=1e3?(e/1e3).toFixed(1)+"k":String(Math.round(e));var lt=(e,t,r=t+"s")=>`${e.toLocaleString("en-US")} ${e===1?t:r}`,y0={zh:["zh-CN","long"],es:["es","short"]},Lr=e=>{let[t,r]=y0[Oe.lang]||["en-US","short"];return new Date(e).toLocaleDateString(t,{month:r,day:"numeric",timeZone:"UTC"})},Fi=e=>{let t=(nt-e)/ir;return t<.02?"just now":t<1?lt(Math.max(1,Math.round(t*24)),"hour"):lt(Math.round(t),"day")},hi=e=>Fi(e)==="just now"?"just now":`${Fi(e)} ago`,bo=e=>{let t=(e-nt)/36e5,r=t<0,a=Math.abs(t)<48,i=a?Math.max(1,Math.round(Math.abs(t))):Math.round(Math.abs(t)/24);if(Oe.lang==="zh")return`${r?"已超时":"剩余"} ${i} ${a?"小时":"天"}`;if(Oe.lang==="es"){let s=`${i} ${a?"hora":"día"}${i===1?"":"s"}`;return r?`${s} de retraso`:`${i===1?"queda":"quedan"} ${s}`}return`${lt(i,a?"hour":"day")} ${r?"late":"left"}`};var b0={home:["M4 11.500l8-7 8 7","M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9M10 20v-5h4v5","M6 10l6-5.300 6 5.300V20H6z"],orders:["M4 7.500l8-4 8 4v9l-8 4-8-4z","M4 7.500l8 4 8-4M12 11.500v9M8 5.500l8 4","M4 7.500l8-4 8 4-8 4z"],payments:["M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z","M3 10h18M7 14.500h4","M3 6h18v4H3z"],support:["M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4.500 4v-4H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M8.500 9h7M8.500 12h4","M4 5h16v11h-9l-4.500 4v-4H4z"],reports:["M4 4v15a1 1 0 0 0 1 1h15","M8 16l3.500-4 3 2.500L20 8","M8 16l3.500-4 3 2.500L20 8v8z"],stores:["M5 11v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8","M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M10 20v-5h4v5","M3 10l2-6h14l2 6z"],vendors:["M3 20V9.500l6 3.500V9.500l6 3.500V4h6v16z","M7 16.500h2M12 16.500h2M17 16.500h1","M3 20V9.500l6 3.500V9.500l6 3.500V4h6v16z"],vial:["M8 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z","M9 3h6v3H9zM10 6v2M14 6v2M8 14h8","M8 14h8v5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"],people:["M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20a6 6 0 0 1 12 0","M15.500 4.300a3.500 3.500 0 0 1 0 6.400M17.500 14.500a6 6 0 0 1 3.500 5.500","M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20a6 6 0 0 1 12 0z"],team:["M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z","M9.500 10.500a2.500 2.500 0 1 0 5 0 2.500 2.500 0 0 0-5 0M8 17a4.300 4.300 0 0 1 8 0","M12 3l8 3v6c0 5-3.500 8-8 9z"],shield:["M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z","M9 12l2.200 2.200L15.500 10","M12 3l8 3v6c0 5-3.500 8-8 9z"],report:["M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z","M14.500 3v4.500H19M8.500 16h2l1.500-5 1.500 5h2","M5 13h14v8H5z"],bill:["M6 3h12v18l-3-2-3 2-3-2-3 2z","M9.500 8h5M9.500 12h5","M6 3h12v7H6z"],rules:["M4 7h9M19 7h1M4 17h1M11 17h9","M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z","M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"],approve:["M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z","M8 12.300l3 3 5.500-6.500","M4 4h16v16H4z"],star:["M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.800z","","M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900L12 16.900z"],flag:["M5 21V4h12l-2 4 2 4H5"],lock:["M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"],changes:["M12 3l2.200 5.800L20 11l-5.800 2.200L12 19l-2.200-5.800L4 11l5.800-2.200z"],search:["M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5"],close:["M6 6l12 12M18 6L6 18"],check:["M5 12.500l4.500 4.500L19 7"],clock:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2"],alert:["M12 4l9.500 16h-19zM12 10v4.500M12 17.200v.300"],down:["M12 4v11M7 11l5 5 5-5M5 20h14"],send:["M4 12l16-8-6 16-3-7z"],more:["M9 5l7 7-7 7"],back:["M15 5l-7 7 7 7"],you:["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z","M4.500 20.500a7.500 7.500 0 0 1 15 0","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500a7.500 7.500 0 0 1 15 0z"],up:["M5 15l7-7 7 7"],downward:["M5 9l7 7 7-7"],brush:["M14 4l6 6-8.500 8.500H5.500V12z","M11.500 6.500l6 6","M14 4l6 6-3 3-6-6z"],lang:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"],menu:["M4 7h16M4 12h16M4 17h16"],play:["M8 5l11 7-11 7z","","M8 5l11 7-11 7z"],sound:["M4 9.500h4l5-4v13l-5-4H4zM16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"],mute:["M4 9.500h4l5-4v13l-5-4H4zM17 9.500l5 5M22 9.500l-5 5"],focus:["M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 1.5V5M12 19v3.500M1.500 12H5M19 12h3.500","M12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z","M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],calendar:["M4 6h16v14H4zM8 3.500V8M16 3.500V8","M4 10.500h16M8 14h2M14 14h2M8 17h2","M4 6h16v4.500H4z"],updates:["M4 10v4h3l9 5V5l-9 5zM19 9.500a4 4 0 0 1 0 5","M7 14l1.500 6H11l-1-4.500","M7 10l9-5v14l-9-5z"],planner:["M5 21V10M12 21V4M19 21v-7","M2.500 10h5M9.500 7.500h5M16.500 14h5","M3 13h4v8H3zM10 9h4v12h-4zM17 16h4v5h-4z"],bell:["M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10 21h4","","M6 17V11a6 6 0 0 1 12 0v6z"],eye:["M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z","M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"],book:["M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.500 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500z","M12 6.500V20M6.500 9c1.200 0 2.200.200 3 .500M17.500 9c-1.200 0-2.200.200-3 .500","M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.500 6.500 0 8.500 1.500z"],pause:["M8.500 5.500v13M15.500 5.500v13"],panel:["M4 5h16v14H4zM14 5v14","M16.500 9h1.500M16.500 12h1.500","M14 5h6v14h-6z"],pin:["M9 4h6l-1 6 4 3.500H6L10 10zM12 13.500V21","","M9 4h6l-1 6 4 3.500H6L10 10z"],mic:["M12 15a3.500 3.500 0 0 0 3.500-3.500V6.500a3.500 3.500 0 0 0-7 0v5A3.500 3.500 0 0 0 12 15z","M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.500","M12 15a3.500 3.500 0 0 0 3.500-3.500V6.500a3.500 3.500 0 0 0-7 0v5A3.500 3.500 0 0 0 12 15z"],moon:["M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z","","M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"],sun:["M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200L19 19M5 19l1.800-1.800M17.200 6.800L19 5","","M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9z"],truck:["M3 6h11v11H3zM14 10h4l3 3.500V17h-7z","M7 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4z","M3 6h11v11H3z"]},dr=(e,t="")=>{let[r,a,i]=b0[e];return`<svg class="ic ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i?`<path class="soft" d="${i}" fill="currentColor" stroke="none"/>`:""}<path d="${r}"/>${a?`<path d="${a}"/>`:""}</svg>`};var oT=[["all","All vendors"],...li.vendors.map(e=>[e.id,e.name])],lT=[["all","All stores"],["rv","Research Vault"],["partners","Partner stores only"],...li.stores.slice(1).map(e=>[e.id,e.name])];var _o=e=>Ie(Xt[e].name);var $i=(e,t,r)=>Oe.lang==="zh"?t||e:Oe.lang==="es"&&r||e;var{state:mT}=er;var{state:gh,NOW:gc,DAY:vh,HOUR:yh}=er;var bh={today:gc+4*yh,tomorrow:gc+vh-3*yh,week:gc+4*vh},_h={aubrey:[["Ask Harbor Supply about the March bill","#/billing/harbor","today"],["See if the label problem with L1-RT10 is solved","#/quality/L1-RT10","tomorrow"],["Thank Mei Hua Labs for the fast shipping","#/vendors/mei","week"]],phil:[["Look at Northwind Bio’s payment","#/billing/north","today"],["Try a 12% commission in the Planner","#/whatif","week"]],nadia:[["Check on T-908 before lunch","#/support/T-908","today"],["Write a note to vendors about the holiday","#/updates","tomorrow"]],vendor:[[["Send the lab report for the new batch","发送新批次的检测报告"],"#/work","today"],[["Count the stock","盘点库存"],"#/stock","week"]],partner:[["Check the February statement","#/statement","week"]]},A0=1,R0=([e,t,r])=>({id:"n"+A0++,text:e,href:t,when:r,done:!1});function C0(){let e=Ia();return gh.lists[e]??=(_h[e]||_h[gh.role]||[]).map(R0)}var P0=()=>C0().filter(e=>!e.done),xh=e=>Array.isArray(e.text)?$i(...e.text):e.text;var wh=()=>P0().filter(e=>bh[e.when]).map(e=>({...e,at:bh[e.when]}));var{D:xo,C:vc,state:N0,NOW:Mh,DAY:us}=er,yc=Date.UTC(2027,2,4),Sh=14,Th=e=>Math.floor((e-yc)/us);function bc(){let e=ua(),t=[],r=(n,o,l,c,d,h,u,p=!1)=>t.push({at:n,day:p?-1:Th(n),area:o,icon:l,title:c,sub:d,href:h,label:u,late:p}),a=Ui(),i=a.filter(n=>n.b.until===vc.BILL.due);if(i.length&&e&&(r(vc.BILL.due,"money","bill",`${lt(i.length,"vendor bill")} due by 11:59 PM`,`${vt(i.reduce((n,o)=>n+o.b.left,0))} still open: ${i.map(n=>Ie(n.v.name)).join(", ")}.`,"#/billing","Open the bills"),r(vc.BILL.due+us/2,"money","lock","Unpaid vendors stop selling","New orders pause by themselves. Orders already placed keep going.","#/billing","See who’s at risk")),e){a.filter(o=>!i.includes(o)).forEach(o=>r(o.b.until,"money","bill",`${Ie(o.v.name)}’s bill is due by 11:59 PM`,`${vt(o.b.left)} still open. They have more time.`,"#/billing/"+o.v.id,"Open the bill"));let n=xo.stores.slice(1).filter(o=>Qr(o.id).state==="accrued");n.length&&r(Date.UTC(2027,2,10,14),"money","stores",`${n.length===1?`${Ie(n[0].name)}’s statement is`:"The last partner statements are"} ready`,"February’s last figures are added.","#/stores","Open the statements"),r(Date.UTC(2027,2,15,14),"money","stores","Partner payouts go out",`${vt(xo.stores.slice(1).reduce((o,l)=>o+Qr(l.id).left,0))} to ${lt(xo.stores.length-1,"community","communities")}.`,"#/stores","Check the payouts")}wr().forEach(n=>n.promises.filter(o=>o.state==="open").forEach(o=>{o.due<yc+Sh*us&&r(o.due,"support","support",`${o.kind} promised to ${Ie(Wt[n.customer].name)}`,`${n.vendor?_o(n.vendor):"Research Vault"}, ${n.id}${N0.lang==="zh"?"。":". "}${bo(o.due)}.`,"#/support/"+n.id,"Open the ticket",o.due<Mh)}));let s={};return xo.stock.filter(n=>n.units&&n.units/n.perWeek<2).forEach(n=>(s[Th(Mh+n.units/n.perWeek*7*us)]??=[]).push(n)),Object.entries(s).forEach(([n,o])=>Number(n)<Sh&&r(yc+Number(n)*us+us/2,"products","vial",`${o.length===1?`${sr[o[0].p].name} runs out`:`${o.length} products run out`}`,`${o.slice(0,3).map(l=>`${sr[l.p].name} at ${_o(l.vendor)}`).join(", ")}${o.length>3?" and more":""}, at today’s pace.`,"#/catalog","See the stock")),wh().forEach(n=>r(n.at,"home","pin",Ie(xh(n)),"On your list.",n.href||"#/desk","Open")),t.sort((n,o)=>n.at-o.at)}var{D:k0,C:VT,state:GT,NOW:D0,DAY:HT}=er,Eh=Ii,WT=Eh/60;var I0={};k0.orders.forEach(e=>(I0[e.customer]??=[]).push(e));var _c=e=>D0-e*Eh,Nr=(e,t)=>({at:_c(e),kind:"saw",href:t}),_n=(e,t,r,a="search",i="home")=>({at:_c(e),kind:"into",title:[t],href:r,icon:a,area:i}),hs=(e,t,r,a="check",i="money")=>({at:_c(e),kind:"did",title:[t],href:r,icon:a,area:i}),jT={aubrey:[Nr(22.4,"#/billing/harbor"),_n(22.8,"“Why did sales change?”","#/reports/earn","reports","money"),Nr(23,"#/quality/L1-RT10"),hs(23.6,"Approved 9 customer payments","#/payments","payments"),Nr(24.2,"#/vendors/lan"),_n(25,"Searched for RV-6712","#/orders/RV-6712"),Nr(46,"#/stores/light"),hs(47,"Published a lab report","#/quality","report","products"),hs(52,"Sent “February statements” to partners","#/updates","updates","support"),Nr(70,"#/reports/selling")],phil:[Nr(68.2,"#/reports/earn"),_n(68.9,"“What do we owe partners?”","#/stores","stores","money"),Nr(69.4,"#/billing/north"),hs(70,"Confirmed Northwind Bio’s first payment","#/billing/north","bill"),Nr(71,"#/vendors/jade"),_n(94,"Tried a 12% commission in the Planner","#/whatif","planner","money"),Nr(95,"#/people/c7")],nadia:[Nr(15.7,"#/support/T-908"),hs(16.4,"Answered 6 tickets","#/support","support","support"),Nr(17,"#/people/c31"),_n(17.5,"Searched for batch L1-RT10","#/quality/L1-RT10","report","products"),hs(18.2,"Checked 4 held messages","#/checks","shield","support"),Nr(39,"#/vendors/jade"),Nr(40,"#/orders/RV-4664")]};var{D:JT,C:KT,state:QT}=er;var{D:lE,C:z0,state:wc,NOW:Rh,DAY:cE}=er;var V0=e=>Wt[e.customer].name.split(" ")[0];var G0={Refund:["refund","退款"],Replacement:["replacement","补发商品"],Documents:["documents","文件"]},H0={Refund:["Your refund was sent and confirmed.","您的退款已发出并核实。"],Replacement:["Your replacement was delivered.","补发的商品已送达。"],Documents:["Your documents are on the order page now.","您需要的文件已上传到订单页面。"]};function So(e,t){let r=V0(e),a=t==="rv",i=e.vendor?Xt[e.vendor].name:"Research Vault",s=e.order?gr(e.order):null,n=s?s.id:"your request",o=s?`订单 ${s.id}`:"您的工单",l=e.promises.find(u=>u.state!=="verified"),[c,d]=l?G0[l.kind]:["",""],h=(u,p)=>({en:`Hi ${r},

${u}

${a?"Research Vault":i}`,zh:`${r}，您好！${p}`});if(e.answer==="accepted")return h(`I’m glad it’s solved. Thank you for letting us know.${a?" We’re closing this request now, and you can reopen it for 14 days.":""}`,`很高兴问题已经解决，感谢您的确认。${a?"我们现在关闭此工单，14 天内您可以重新打开。":""}`);if(e.status==="customer"){let u=e.log.filter(p=>p.from!=="customer").at(-1);return h(`One quick reminder. ${u.en} As soon as we have it, we can continue.`,`温馨提示：${u.zh}收到后我们会立即继续处理。`)}if(e.review&&!e.log.some(u=>/photo/i.test(u.en)))return a?h("Thank you for telling us. Our testing team is looking at this and will write as soon as there is a result. Please set the product aside until then.","感谢您告知我们。我们的检测团队正在核实，有结果后会马上通知您。在此之前，请先将产品搁置。"):h("Thank you for telling us. Research Vault’s testing team is looking at this and will write as soon as there is a result.","感谢您告知我们。Research Vault 的检测团队正在核实，有结果后会马上通知您。");if(e.review)return a?h("Thank you for the photo. Our testing team is comparing the batch number on your vials with the lab report. Please set the kit aside until we write again.","感谢您提供照片。我们的检测团队正在核对您收到的批次号与检测报告。在我们回复之前，请先将该套装搁置。"):h("Thank you for the photo. Research Vault is comparing the batch number with the lab report. We’ll write as soon as there is a result.","感谢您提供照片。Research Vault 正在核对批次号与检测报告，有结果后会马上通知您。");if(!e.vendor)return e.firstReply?h("I’m still working on this and will write again tomorrow with what I found. You don’t need to do anything.","我们仍在处理，明天会告诉您结果。您无需任何操作。"):h("Thanks for writing. I’m looking at your account now and will answer by tomorrow. You don’t need to do anything.","感谢您的来信。我正在查看您的账户，明天之前会回复您。您无需任何操作。");if(e.answer==="rejected")return a?h(`I’m sorry this still isn’t solved. Research Vault has stepped in. We asked ${i} for ${c?`proof of your ${c}`:"a clear answer"} by tomorrow, and we’ll write to you either way.`,`很抱歉问题仍未解决。Research Vault 已介入，并要求供应商在明天之前${c?`提供${d}凭证`:"给出明确答复"}，届时会再与您联系。`):h(`I’m sorry this still isn’t solved. I’m checking what happened to your ${c||"order"} and will send proof here by tomorrow.`,`很抱歉问题仍未解决。我正在查询${d||"订单"}的情况，明天之前会在这里上传凭证。`);if(!l&&(e.promises.length||e.status==="proposed")){let u=e.promises.length?H0[e.promises.at(-1).kind]:["We believe this is solved.","我们认为问题已经解决。"];return h(`${u[0]} Is everything in order?${e.status==="proposed"?" Press “Yes, it’s solved” on your request, and we’ll close it.":""}`,`${u[1]}请问还有其他问题吗？${e.status==="proposed"?"如果没有问题，请在您的工单中点击“是，已解决”，我们就会关闭。":""}`)}if(l?.state==="submitted")return a?h(`${i} sent proof of your ${c} for ${n}. We’re checking it with the source now and will write again tomorrow.`,`供应商已提交${o}的${d}凭证。我们正在核实，明天会再与您联系。`):h(`The ${c} for ${n} has been sent, and Research Vault is confirming it. You’ll hear from us once that’s done.`,`${o}的${d}已发出，Research Vault 正在核实，完成后会通知您。`);if(l){let u=l.due<Rh;return a?u||e.level>=3?h(`This is Research Vault. We have stepped in on ${n}. We asked ${i} to show proof of your ${c} by tomorrow, and we’ll write to you either way.`,`Research Vault 已介入${o}。我们已要求供应商在明天之前提供${d}凭证，届时会再与您联系。`):h(`This is Research Vault. ${i} promised your ${c} by ${new Date(l.due).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})}. We’re following it, and we’ll write to you if anything changes.`,`供应商承诺在${new Date(l.due).toLocaleDateString("zh-CN",{month:"long",day:"numeric",timeZone:"UTC"})}前${d==="文件"?"提供文件":d}。我们会持续跟进，如有变化会通知您。`):u?h(`I’m sorry your ${c} for ${n} is late. I’m finding out what happened, and I’ll add the proof here as soon as it goes out.`,`很抱歉，${o}的${d}有所延迟。我正在查询原因，发出后会立即在这里上传凭证。`):h(`Your ${c} for ${n} is being prepared. I’ll add the proof here as soon as it goes out.`,`${o}的${d}正在处理中，发出后会立即在这里上传凭证。`)}return s?.stage==="transit"&&s.tracking&&["No tracking","Order not processed"].includes(e.issue)?h(`${n} is on its way. The tracking number is ${s.tracking}.`,`${o}已发货，运单号是 ${s.tracking}。`):e.issue==="Other"&&s&&s.stage!=="ship"?a?h(`Thank you for telling us about ${n}. We’re asking ${i} to look at it today and will write again tomorrow.`,`感谢您告知我们${o}的情况。我们今天会请供应商核实，明天再与您联系。`):h(`Thank you for telling us about ${n}. We’re looking at it now and will write again tomorrow.`,`感谢您告知我们${o}的情况。我们正在核实，明天会再与您联系。`):e.issue==="Documents"?a?h(`This is Research Vault. We’re asking ${i} to add the lab report for your batch to ${n} today. You’ll be able to open it from your order page.`,`我们今天会请供应商将您的批次检测报告上传到${o}，稍后可在订单页面查看。`):h(`The lab report for your batch is being added to ${n}. You’ll be able to open it from your order page.`,`您的批次检测报告正在上传到${o}，稍后可在订单页面查看。`):a?h(`This is Research Vault. We saw that ${n} is still waiting. We’re asking ${i} for a clear answer today and will follow up tomorrow.`,`我们注意到${o}仍在等待处理。我们今天会向供应商确认，明天再与您联系。`):h(`Thank you for waiting. We’re checking ${n} with the warehouse now and will write again tomorrow with a date.`,`感谢您的耐心等待。我们正在与仓库核实${o}，明天会告诉您具体日期。`)}function Ch(e,t){let r=e.vendor?Xt[e.vendor].name:"Research Vault",a=e.promises.find(o=>o.state==="open"&&o.due<Rh);if(t==="customer")return(e.status==="closed"?["This request is closed.","Esta solicitud está cerrada."]:e.answer==="accepted"?[`You said it’s solved. ${r} will close it.`,`Usted dijo que está resuelto. ${r} cerrará la solicitud.`]:e.status==="proposed"?[`${r} says this is solved. We’re waiting for your answer.`,`${r} dice que está resuelto. Falta su respuesta.`]:e.status==="customer"?[`${r} needs one detail from you to continue.`,`${r} necesita un dato suyo para continuar.`]:a?[`${r} missed the date they promised. Research Vault is following it.`,`${r} no cumplió la fecha prometida. Research Vault lo sigue de cerca.`]:[`${r} has your request. You’ll get a message when something changes.`,`${r} tiene su solicitud. Le avisaremos cuando haya novedades.`])[wc.lang==="es"?1:0];let i=z0.blocks(e),s=t==="vendor",n=e.firstReply?e.status==="customer"?["wait for the customer.","等待客户答复。"]:a?[`get proof of the ${a.kind.toLowerCase()}.`,s?"请上传承诺事项的凭证。":"请向供应商索取承诺事项的凭证。"]:e.promises.some(o=>o.state==="submitted")?[s?"wait while Research Vault confirms the proof.":"check the proof with the source, not the screenshot.",s?"请等待 Research Vault 核实凭证。":"请向来源核实凭证，不要只看截图。"]:e.review?[s?"wait for Research Vault’s review.":"compare the label with the lab report.",s?"等待 Research Vault 审核。":"请将标签与检测报告进行核对。"]:i.length?e.asked&&!e.answer?["wait for the customer.","等待客户答复。"]:e.promises.length&&e.promises.every(o=>o.state==="verified")?["ask the customer if it’s solved.","请客户确认是否已解决。"]:["send the customer an update.","请向客户更新进展。"]:["close it.","关闭工单。"]:["answer the customer.","请先回复客户。"];return wc.lang==="zh"?`客户${Fi(e.created)==="just now"?"刚刚":` ${Fi(e.created).replace(/ days?/," 天").replace(/ hours?/," 小时")}前`}提出此问题。${i[0]?i[0][1]:"所有事项均已完成。"}下一步：${n[1]}`:`Opened ${hi(e.created)}. ${i[0]?i[0][0]:"Everything promised is done and proven."} Next: ${n[0]}`}var ea=Object.values(sr).map(e=>e.name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),pi=`(?:peptides?|(?:the |this |that |your |these |those )?(?:product|powder|vial|peptide)s?|${ea})`,Ua=`(?:it|this|that|them|these|those|they|${pi})`,ps="(?:i|we|you|he|she|they|people|humans?|someone|anyone|members?|customers?|athletes?|women|men|an? \\w+|my \\w+|our \\w+)",ms="(?! (?:over|from|back|down|off|out|away|ticket|order|request|case|page|button|link|report|code|again|for (?:the |my |our |this |that |an? )?(?:report|page|shop|store|site|website|label|order|ticket|bill|payment|message|update|reply|account|team)|on (?:my |the |a )?(?:phone|ipad|tablet|computer|laptop|mac|site|website|last)|to (?:pay|order|buy|send|ship|share|open|click|approve|close|publish|delete|track|write|answer|sign)))",wo="\\W*(?:$|(?:for|with|daily|every|on|at|if|while|when|before|after|and)\\b)",xc="(?:my|our|his|her) (?:dog|cat|pet|horse|kids?|child|children|baby|son|daughter|wife|husband|mom|mother|dad|father)",Mo="mi (?:perr[oa]|gat[oa]|hij[oa]|espos[oa]|marido|mujer|beb[eé]|madre|padre|mam[aá]|pap[aá])(?![\\wáéíóúñ])",W0=[/\b(talk|speak|chat|write|get|reach|need|want|connect me|put me through) (to |with )?(a |an |some|the )?(real |live |actual )?(person|human|people)\b/gi,/\b(waits?|waiting|waited|held|holds?|kept|left|needs?|jobs?|questions?|tickets?|messages?) (for|on) (a |the )?(real )?(person|people|human|someone)\b/gi,/\b(checked|read|reviewed|approved|decided|seen|answered|written|handled|done|sent|placed|made|opened|closed|signed|confirmed|bought|ordered) by (a |the )?(real )?(person|people|humans?)\b/gi,/\b(spend|spent|based|depends?) on (a )?(person|people)\b/gi,/\btreat(s|ed|ing)? (a |the |our |this |these |those |every |all |each )?(late |new |slow |good |bad )?(vendors?|customers?|partners?|orders?|tickets?|people|stores?|complaints?|requests?|cases?|messages?)\b/gi,/\bmix\w*\b.{1,40}\b(in|into) (one|the same|a single|a) (box|parcel|package|shipment|order|cart)\b/gi,/(付款|支付|交易|转账|PayPal|USDC|链接|网站|账户|账号|密码|数据|信息|资料|包装|运输|配送|物流|订单|供应商|卖家|店铺)\s*安全吗|打\S{0,5}(电话|包裹|运单|标签|单子)|打\S{0,3}折/gi,/\bprotocolos? de (env[ií]os?|devoluci[oó]n(es)?|reembolsos?|pagos?|entregas?|seguridad)\b|\btratamiento de (las? |los |el )?(quejas?|solicitud(es)?|pedidos?|reembolsos?|devoluciones|datos)\b|\b(cobran?|pagan?|pago|env[ií]an?|factur\w+) \w+ veces (al|por|a la) (d[ií]a|semana|mes)\b/gi],j0=[/\b(dos(e|es|ed|ing|age|ages)|overdos\w*|inject\w*|needles?|syringes?|reconstitut\w*|subq|subcutaneous\w*|intramuscular\w*|half.?life|side.?effects?|cures?|cured|treat(s|ed|ing|ments?)?|heal(s|ed|ing)?|medical(ly)?|medicines?|medications?|doctors?|prescriptions?|diseases?|diabet\w*|cancer|injur\w*|illness|symptoms?|allerg\w*|sick|pregnan\w*|breastfe\w*|libido|muscles?|anti.?ag(e|ing)|tanning)\b/i,/\b(weight|fat).?loss\b|\b(lose|losing|burn|burning|cut|drop) (some )?(weight|fat)\b|\b(human|personal|private) (use|consumption)\b|\b(mg|mcg|iu) (a|per|each|every) (day|week|month|dose|kg)\b|\bhow (much|many) (mg|mcg|iu)\b/i,/^(?=.*\b(take|taking|took|use|using|draw|drink|apply)\b).*\b(units?|times|one|two|three|four|five|\d+) (a|per|each|every) (day|week|month|dose)\b|\b(units?|times) (a|per|each|every) (day|week|month|dose)\W*$/i,/\b(for|in|on|by) (humans?|people|a person|myself|himself|herself)\b|\bdo(es)?\b.{0,40}\bto (a |the )?(person|people|humans?|body)\b|\b(the|my|your|his|her|human) (body|skin|face|knee|shoulder|joints?|hair|stomach)\b/i,new RegExp(`\\b(?:for|on|in) ${xc}\\b(?!['’])|\\b(?:give|giving|gave|feed) .{0,30}\\b${xc}\\b|\\b${xc} (?:(?:safely|ever|also|please|can|could|should|to) )*(?:take|takes|took|use|uses|used|have|has|try|drink|eat) (?:${Ua}|some)(?![\\w-])${ms}${wo}`,"i"),new RegExp(`\\bstack(ing|ed)? (${Ua}|${pi} with)|\\bmix(ing)? (?:it|them|${pi})( with| and)?|\\bafter (taking|using) ${Ua}|\\b(take|taking|took|use|used) too much\\b`,"i"),new RegExp(`\\b(is|are) ${Ua} (really |even )?(safe|good for|effective|toxic|dangerous|harmful)\\b${ms}`,"i"),new RegExp(`\\b(can|could|should|may|would|do|does|will) ${ps} (safely |ever )?(take|drink|eat|swallow|inject|snort) (${Ua})?(?![\\w-])${ms}${wo}`,"i"),new RegExp(`\\b(can|could|should|may|would) ${ps} (safely |ever )?use (${Ua})(?![\\w-])${ms}${wo}`,"i"),new RegExp(`\\bhow (do|does|should|can|to|much|many|often)\\b(?: ${pi}| units| of ${Ua}| times)*(?: (?:do|should|can|does|must))?(?: ${ps})? (take|use|drink|draw|apply)( ${Ua})?\\W*$`,"i"),new RegExp(`\\b(if|when) ${ps} (?:takes?|took|uses?|used|drinks?|eats?) ${Ua}(?![\\w-])${ms}${wo}`,"i"),new RegExp(`\\bwhat (should|can|could|do) ${ps} (take|inject)\\b${ms}|\\bwhich (?:one|${pi}) (should|can|do) ${ps} (take|use|try|start)`,"i"),new RegExp(`\\bwhat (is|are|does|do|will|can) ${pi} (used |good )?(for|do|help|treat)\\b|\\b(does|do|will) ${pi} (really |actually )?(work|help)\\b`,"i"),new RegExp("(?<![\\wáéíóúñ])(dosis|dosific[\\wáéíóúñ]*|inye[\\wáéíóúñ]*|pinchar\\w*|jeringas?|agujas?|reconstitu[\\wáéíóúñ]*|adelgaz[\\wáéíóúñ]*|efectos? secundarios?|tratamientos?|curar?|medic(o|os|ina|inas|amentos?)|m[eé]dicos?|enferm\\w*|embaraz\\w*|lactancia|diabet\\w*|c[aá]ncer|lesi[oó]n|lesiones|m[uú]sculos?|al[eé]rgi\\w*)(?![\\wáéíóúñ])","i"),/(bajar|perder) (de )?peso|quemar grasa|cu[aá]ntos (mg|miligramos)|para (humanos|personas|una persona)|(uso|consumo) (humano|personal)|(mi|el|su) (cuerpo|piel|rodilla|hombro)(?![\wáéíóúñ])|veces (al|por|a la) (d[ií]a|semana|mes)\W*$/i,new RegExp(`para ${Mo}|(?:dar|darle|darlo|darla|d[aá]rsel[oa]) .{0,20}a ${Mo}|pued[ea]n? (?:usar|tomar|beber)(?:l[oa]s?)? ${Mo}|${Mo} .{0,12}(?:tomar|beber|usar)(?:l[oa]s?|\\W*$| est[aeo]\\W*$)`,"i"),new RegExp("(?<![\\wáéíóúñ])(es|son) segur[oa]s?(?![\\wáéíóúñ])(?! ((el|la|los|las|este|esta|mi|mis|su|sus|un|una) )?(vended|dat|entreg|embal|informaci|pag|compr|env|ped|abr|tarjeta|enlace|link|sitio|p[aá]gina|cuenta|web|tienda|c[oó]digo)| usar (la|mi|una|esta|esa) )","i"),new RegExp(`(?<![\\wáéíóúñ])(?:debo|deber[ií]a|puedo|puede|pueden|podemos|hay que|cu[aá]nto) (?:tomar|tomo|beber|ponerme|usar(?:l[oa]s?)?(?: (?:(?:el|la|este|esta|estos|estas) )?(?:producto|p[eé]ptido|polvo|vial|${ea})s?| est[aeo]| eso)?(?=\\W*(?:$|(?:en|con|cada|a diario|todos|todas|durante|si|cuando|antes|mientras)(?![\\wáéíóúñ]))))`,"i"),new RegExp(`(?<![\\wáéíóúñ])c[oó]mo (se|lo|la|los) (usa|uso|toma|tomo|prepara|preparo|mezcla|mezclo)n?( (el |la )?(producto|p[eé]ptido|polvo|${ea}))?\\W*$`,"i"),/para qu[eé] sirven?(?! (esta|este|la|el) (p[aá]gina|bot[oó]n|pantalla|lista|sitio))/i,/剂量|注射|针头|针管|打针|打几次|皮下|人体|孕妇|怀孕|哺乳|副作用|治疗|治病|疗效|疗程|糖尿病|癌|伤口|过敏|减肥|减脂|瘦身|增肌|抗衰|安全吗|身体|膝盖|关节|皮肤|肌肉|头发|(可以|能|能不能|可不可以|怎么|如何|该)(吃(?!亏)|喝|服(?!务))/,new RegExp(`人(?:可以|能|能不能|可不可以)(?:吃|服|打(?![包印开折电])|用(?=[吗么？?]|$|它|药|多肽|这个[吗么？?]|这个?产品|${ea}))|服用|用量|用法|吃多少|打多少(?!包)`,"i"),new RegExp(`(?:每天|一天|每周|每次|一次)(?:吃|打(?![包印开折电])|用(?=[多几吗么药针它？?]|一[次支瓶]|两[次支瓶]|产品|多肽|这个(?!页面|功能|网站)|${ea}|$))|多少\\s*(?:毫克|mg)|(?:用|打|吃)\\S{0,6}(?:毫克|mg)`,"i"),new RegExp(`(产品|多肽|药|它|这个|${ea})\\s*(怎么|如何|怎样)(使)?用|(怎么|如何|怎样)(使)?用\\s*(产品|多肽|药|它|${ea})|^(怎么|如何|怎样)(使)?用[？?]?$`,"i"),/\b(protocols?|titrat\w*|microdos\w*|appetite|testosterone|nause\w*|insomnia|hair (growth|loss)|bodybuild\w*|(joint|back|knee|nerve|chronic) pain|pain relief)\b|\bfor (\w+ )?(sleep|pain|recovery|energy|focus|memory|mood|stress|anxiety|inflammation|strength|endurance|longevity)\b/i,new RegExp(`\\b(?:benefits?|effects?) of (?:${pi}|bpc|tb|ghk|mots|ss|reta|tirz|tesa)|(?<![\\wáéíóúñ])(?:beneficios|efectos) (?:de |del )(?:la |los |las )?(?:producto|p[eé]ptido|polvo|vial|${ea})`,"i"),/^(?!.*\b(order|cart|stock|list|left)\b).*(\bwater\b.{0,20}\b(add|mix|put|dissolve)\b|\b(add|mix|put|dissolve)\b.{0,25}\bwater\b)/i,new RegExp("(?<![\\wáéíóúñ])(dolor|dormir|protocolo|cu[aá]nta agua|me pongo(?! en contacto| al d[ií]a)|cantidad tomo)(?![\\wáéíóúñ])","i"),/给人用|怎么配(?!送|货|对)|溶解|多少水|睡眠|疼痛|功效/,new RegExp("[减減][肥脂重]|[体體]重|瘦|劑量|處方|处方|稀释|复溶|冲配|兑水|怎么兑|[加放兑].{0,4}毫升|要加?多少.{0,2}菌水|口服|舌下|鼻喷|空腹|(?<![早午晚])饭[前后]|药效|停药|吃药|用药|是药|有毒|有害|头晕|恶心|呕吐|红肿|发红(?!包)|长高|胰岛素|扎针|([一几]|的)针(?!对)|医生|病人|对\\S{0,3}健康|(?<!(账户|账号|店铺|库存|生意|业务|系统|公司)\\S{0,3})健康吗"),new RegExp("^(?!.*(包装|箱|包裹|订单|发货|快递|付款|支付|批次|单子)).*混(合|着|在一起)|((?<!搜)狗|(?<!天)猫|(?<![亚罗])马(?![上逊克库来云])|宠物|动物|老鼠|小鼠|孩子|小孩|老人|孕妇|运动员|妈妈|爸爸|老婆|老公)\\S{0,4}(用(?!户|不)|打(?![包印开折电款标])|吃|喝)|自己(可以|能|要|想)?(用(?=[吗？?。]|$|它|药|多肽|可以|行)|打(?![包印开折电款标])|吃|喝)"),new RegExp("(怎么|如何|可以|能|能不能|该|多久|早上|晚上|时候)打(吗?[\\s?？!！。]*$|一次(?!款|性|包)|在(?!.{0,6}(箱|盒|瓶|袋|单|纸|标|包装))|比较|哪)|(?<![钱款])打在?(哪(?!.{0,4}(账|卡|电话))|肚|腿|手臂|胳膊|屁股)|(?<!(标签|运单|面单|单子|单号|电话|包|款|钱)\\S{0,2})(打|吃)(了|完)(会|有|之后|以后|后|发)"),/^\s*(我|自己)?(可以|能|能不能|可不可以)(自己)?用吗?[\s?？!！。]*$|自用|适合(我吗|什么人|哪些人)|(一[瓶支盒]|mg|毫克).{0,4}用(多久|几)|几个单位[\s?？!！。]*$|治(什么|好)/i,/^(?!.*(页面|系统|后台|网站|功能|按钮|促销|活动|优惠|广告|规则|报告|图表|提醒|更新|评分|等级|会员|社群|合作|加入|付款|结算|账单|发货|补货|库存|Gemma)).*(使用(方法|说明|教程)|有什么(效果|作用|好处)|^效果怎么样|见效|(天|周|月)几次[\s?？!！。]*$|(一个|用药|多长)周期)/i,new RegExp("(?<![\\wáéíóúñ])(p[eé]rdida de peso|(perd|baj)[\\wáéíóúñ]* .{0,8}(grasa|kilos|barriga)|grasa|barriga|abdomen|sobredosis|efectos? adversos?|hac(e|er) efecto|hace da[ñn]o|insulina|mareos?|n[aá]useas?|v[oó]mitos?|testosterona|apetito|envejecimiento|anti ?edad|articulaci[oó]n(es)?|piel|rodillas?|pelo|cabello|muscular|deportistas?|atletas?|rendimiento deportivo|receta|en ayunas|v[ií]a oral|dilu[iy][\\wáéíóúñ]*|dis(o|ue)lv[\\wáéíóúñ]*|me (duele|arde|pincho)|se pincha|me siento mal)(?![\\wáéíóúñ])","i"),new RegExp("(?<![\\wáéíóúñ])qu[eé] efectos?(?![\\wáéíóúñ])(?!.{0,40}(comisi|venta|preci|cambi|regla|promo|descuent|pol[ií]tica|env[ií]))|(modo|instrucciones) de uso(?! de (la |el |esta |este )?(p[aá]gina|sistema|sitio|web|tienda))","i"),new RegExp("(?<![\\wáéíóúñ])(mezcl[\\wáéíóúñ]*|combin(o|a|as|an|ar|arl[oa]s?|amos|ando|ad[oa]s?|aci[oó]n|aciones))(?![\\wáéíóúñ])(?!.{0,40}(pedid|env[ií]|caja|paquete|[oó]rden|pago|cup[oó]n|c[oó]digo|descuent|oferta|informe|gr[aá]fic|inventario|factura|cuenta))","i"),new RegExp("(?<![\\wáéíóúñ])(es|son) (peligros|t[oó]xic|da[ñn]in|san)[oa]s?(?![\\wáéíóúñ])|para (la |mi |tu |su )?salud(?! (de|del) )|(?<![\\wáéíóúñ])(para|en|a) (mi |un |una |los |las |el |la )?(perr[oa]s?|gat[oa]s?|caballos?|mascotas?|animal(es)?|rat[oó]n(es)?|ni[ñn][oa]s?|humanos|personas)(?![\\wáéíóúñ])","i"),new RegExp(`c[oó]mo (usar|tomar|aplicar|mezclar|preparar)(l[oa]s?)?( (el |la |este |esta |un )?(producto|p[eé]ptido|polvo|vial|${ea}))?\\W*$|c[oó]mo se aplica\\W*$|qu[eé] hacen? (el |la |este |esta |los )?(producto|p[eé]ptido|polvo|${ea})|qu[eé] beneficios (tienen?|dan?)(\\W*$| (el |la |este |esta |los )?(producto|p[eé]ptido|polvo|vial|${ea}))`,"i"),/(me|se) l[oa]s? (pong|pon[eo]|aplic|inyect|pinch)[\wáéíóúñ]*(?!.{0,25}(pedid|cup[oó]n|c[oó]digo|descuent|etiquet|caja|paquete|cuenta))|cada cu[aá]nto (tiempo )?(me |se |lo |la )*(pong|pon|us|tom|aplic)[\wáéíóúñ]*(?!.{0,15}(cup[oó]n|c[oó]digo|descuent))|pued[eo] usar(l[oa])?( yo)?\W*$|cu[aá]ntas unidades (por|al) d[ií]a\W*$|cu[aá]nt[oa]s (ml|mililitros)|funciona de verdad|de verdad funciona|(dura|hacer|hago) un ciclo/i,/\b(dilut\w*|orally|oral use|lose \d+ (kilos?|kg|pounds?|lbs?)|(for|in|on) (mice|rats|animals|pets))\b|\bhow long (until|before|does) it (works?|take to work)\b|\bwhat are the (benefits|effects)\W*$|\bfor (your|my|the) health\b/i],q0=/\bwhat (does|do) (it|this|that|these|they) do\b|\bwhat (is|are) (it|this|that|these|they) (used |good )?for\b/i,X0=/^\s*how (do|can|should|to)( i| we)? (use|work with) (it|this|that|these)\W*$|^\s*(这个|这里|这)?(怎么|如何|怎样)(使)?用[\s?？]*$|^\W*c[oó]mo (se usa|lo uso)( esto)?\W*$/i,Ph=e=>{let t=wc.role==="customer";if(!t&&X0.test(e))return!1;let r=W0.reduce((a,i)=>a.replace(i," "),e);return j0.some(a=>a.test(r))||t&&q0.test(r)};var dE=new RegExp("\\b(talk|speak|chat|write|get|reach|need|want) (to |with )?((a |an |the )?(real |live |actual )?(person|human|agent|manager)|some(one|body)|any(one|body))\\b|(?<![\\wáéíóúñ])(habl(ar|o)|escrib(ir|o)|comunicar\\w*|necesito|quiero) (con |a )?(la ayuda de |ayuda de )?((una? |alg[uú]n |alguna )?(persona|humano|agente|encargad[oa])|alguien)(?![\\wáéíóúñ])","i");var Lh=[["Orders","订单","Pedidos"],["People","客户服务","Personas"],["Products","产品","Productos"],["Partners","合作伙伴","Socios"],["Money","资金","Dinero"],["House rules","平台规则","Reglas"],["Customers","客户","Clientes"],["Bill","账单","Factura"],["Earnings","收入","Ganancias"],["Updates","通知","Novedades"],["Help","帮助","Ayuda"],["My orders","我的订单","Mis pedidos"],["Waiting too long","等待过久","Demasiada espera"],["To ship","待发货","Por enviar"],["On the way","运输中","En camino"],["Delivered","已送达","Entregados"],["Not paid yet","待付款","Sin pagar"],["Cancelled","已取消","Cancelado"],["Checking payment","付款核实中","Revisando el pago"],["Need an answer","等待回复","Esperan respuesta"],["All requests","全部工单","Todas las solicitudes"],["Message checks","消息审核","Revisión de mensajes"],["Account limits","账户限制","Límites de cuentas"],["My requests","我的工单","Mis solicitudes"],["All open","全部待处理","Todas las abiertas"],["Lab reports","检测报告","Informes de laboratorio"],["Problem batches","问题批次","Lotes con problemas"],["Running out","即将售罄","Se están agotando"],["At the lab","检测中","En el laboratorio"],["Everything you sell","全部产品","Todo lo que vende"],["Stock","库存","Existencias"],["Vendors","供应商","Vendedores"],["Communities","社群","Comunidades"],["Updates you sent","已发通知","Avisos enviados"],["Payments to check","待核实付款","Pagos por revisar"],["Vendor bills","供应商账单","Facturas de vendedores"],["Community payouts","社群分成","Pagos a comunidades"],["How you’re doing","经营概况","Cómo va el negocio"],["Doesn’t add up","对不上的账","No cuadra"],["Rules","规则","Reglas"],["Always on","始终开启","Siempre activas"],["Coming up","近期事项","Próximamente"],["Team","团队","Equipo"],["What happened","操作记录","Qué ha pasado"],["Next payout","下次分成","Próximo pago"],["Your sales","您的销售额","Sus ventas"],["Latest","最近","Recientes"],["March bill","三月账单","Factura de marzo"],["March 2027","2027 年 3 月","Marzo de 2027"],["Published","已发布","Publicado"],["{n} have waited too long","{n} 个等待过久","{n} con demasiada espera"],["{n} order waiting too long","{n} 个订单等待过久","{n} pedido con demasiada espera"],["{n} orders waiting too long","{n} 个订单等待过久","{n} pedidos con demasiada espera"],["{n} customer waiting for an answer","{n} 位客户等待回复","{n} cliente espera respuesta"],["{n} customers waiting for an answer","{n} 位客户等待回复","{n} clientes esperan respuesta"],["{n} payment to check","{n} 笔付款待核实","{n} pago por revisar"],["{n} payments to check","{n} 笔付款待核实","{n} pagos por revisar"],["{n} lab report ready","{n} 份检测报告已就绪","{n} informe listo"],["{n} lab reports ready","{n} 份检测报告已就绪","{n} informes listos"],["{n} lab report ready to publish","{n} 份检测报告可发布","{n} informe listo para publicar"],["{n} lab reports ready to publish","{n} 份检测报告可发布","{n} informes listos para publicar"],["{n} product running out","{n} 种产品即将售罄","{n} producto se agota"],["{n} products running out","{n} 种产品即将售罄","{n} productos se agotan"],["{n} vendors, {m} communities","{n} 家供应商，{m} 个社群","{n} vendedores, {m} comunidades"],["{n}% rules running","{n}% 规则运行中","{n}% reglas activas"],["{n} rule running","{n} 条规则运行中","{n} regla activa"],["{n} rules running","{n} 条规则运行中","{n} reglas activas"],["{n} to ship","{n} 个待发货","{n} por enviar"],["{n} open request","{n} 个待处理工单","{n} solicitud abierta"],["{n} open requests","{n} 个待处理工单","{n} solicitudes abiertas"],["Your stock and lab reports","库存与检测报告","Sus existencias e informes"],["{n} due {x}","{n}，{x}到期","{n}, vence el {x}"],["All paid","已付清","Todo pagado"],["{n} order on the move","{n} 个订单进行中","{n} pedido en curso"],["{n} orders on the move","{n} 个订单进行中","{n} pedidos en curso"],["Your requests","您的工单","Sus solicitudes"],["For research use only","仅供研究使用","Solo para investigación"],["From Research Vault","来自 Research Vault","De Research Vault"],["{n} order in {m} days","{m} 天内 {n} 个订单","{n} pedido en {m} días"],["{n} orders in {m} days","{m} 天内 {n} 个订单","{n} pedidos en {m} días"],["{n} on {x}","{x}发放 {n}","{n} el {x}"],["{n} order","{n} 个订单","{n} pedido"],["{n} orders","{n} 个订单","{n} pedidos"],["{n} request","{n} 个工单","{n} solicitud"],["{n} requests","{n} 个工单","{n} solicitudes"],["{n} report","{n} 份反馈","{n} queja"],["{n} reports","{n} 份反馈","{n} quejas"],["{n} payment","{n} 笔付款","{n} pago"],["{n} payments","{n} 笔付款","{n} pagos"],["{n} unit","{n} 件","{n} unidad"],["{n} units","{n} 件","{n} unidades"],["{n} vendor","{n} 家供应商","{n} vendedor"],["{n} vendors","{n} 家供应商","{n} vendedores"],["{n} message","{n} 条消息","{n} mensaje"],["{n} messages","{n} 条消息","{n} mensajes"],["{n} payment proofs","{n} 份付款凭证","{n} comprobantes de pago"],["{n} hour","{n} 小时","{n} hora"],["{n} hours","{n} 小时","{n} horas"],["{n} day","{n} 天","{n} día"],["{n} days","{n} 天","{n} días"],["{n} hour ago","{n} 小时前","hace {n} hora"],["{n} hours ago","{n} 小时前","hace {n} horas"],["{n} day ago","{n} 天前","hace {n} día"],["{n} days ago","{n} 天前","hace {n} días"],["just now","刚刚","ahora mismo"],["1 left","剩余 1","queda 1"],["last {n} days","最近 {n} 天","últimos {n} días"],["{n} order to ship","{n} 个订单待发货","{n} pedido por enviar"],["{n} orders to ship","{n} 个订单待发货","{n} pedidos por enviar"],["{n} left","剩余 {n}","quedan {n}"],["{n} days waiting","已等待 {n} 天","{n} días de espera"],["{n} others","其他 {n} 项","{n} más"],["{n} of {m}","{n}/{m}","{n} de {m}"],["{n} × {x}","{n} × {x}","{n} × {x}"],["{n} {x}","{n} {x}","{n} {x}"],["{x}: {y}","{x}：{y}","{x}: {y}"],["Bacteriostatic water","抑菌水","Agua bacteriostática"],["Bacteriostatic water 10ml","抑菌水 10ml","Agua bacteriostática 10ml"],["Bitcoin","比特币","Bitcoin"],["Card","银行卡","Tarjeta"],["Bank transfer","银行转账","Transferencia bancaria"],["January","一月","Enero"],["February","二月","Febrero"],["March","三月","Marzo"],["August","八月","Agosto"],["September","九月","Septiembre"],["October","十月","Octubre"],["November","十一月","Noviembre"],["December","十二月","Diciembre"],["Order","订单","Pedido"],["Vendor","供应商","Vendedor"],["Placed","下单","Fecha"],["Tracking","运单号","Rastreo"],["Batch","批次","Lote"],["Batch {x}","批次 {x}","Lote {x}"],["Order total","订单总额","Total del pedido"],["They sent","实际付款","Enviaron"],["Items","商品","Artículos"],["Amount","金额","Importe"],["Reference","凭证号","Referencia"],["Date","日期","Fecha"],["Request","工单","Solicitud"],["With","处理人","A cargo de"],["Found","发现内容","Encontrado"],["Where","位置","Dónde"],["Case","处理阶段","Caso"],["Reason","原因","Motivo"],["Asked by","申请人","Lo pide"],["Evidence","证据","Pruebas"],["None","无","Ninguna"],["Since","起始时间","Desde"],["Last order","最近订单","Último pedido"],["Usually buys","常购产品","Suele comprar"],["Nothing yet","暂无","Nada todavía"],["Open requests","待处理工单","Solicitudes abiertas"],["Member","会员","Miembro"],["Tested","检测日期","Analizado"],["Version","版本","Versión"],["In stock","库存","En existencia"],["Sold a week","每周销量","Ventas por semana"],["Lasts","可售天数","Alcanza para"],["Nothing left","无库存","No queda nada"],["Lab report","检测报告","Informe"],["Yes","有","Sí"],["Missing","缺少","Falta"],["Sold out","已售罄","Agotado"],["Ships in","发货用时","Envía en"],["Waiting","等待中","En espera"],["Fix first","优先改进","Mejorar primero"],["Contact cases","违规联系记录","Casos de contacto"],["Score","评分","Puntuación"],["{n} of {m}, from {k} requests in 90 days","{n} / {m}，基于 90 天内 {k} 个工单","{n} de {m}, según {k} solicitudes en 90 días"],["{n}, counts {m}","{n} 分，占 {m}","{n}, cuenta {m}"],["Solved on time","按时解决","Resuelto a tiempo"],["First answer on time","首次回复及时","Primera respuesta a tiempo"],["Customer rating","客户评分","Nota de los clientes"],["Solved the first time","一次解决","Resuelto a la primera"],["Stayed closed","未重新打开","Siguió cerrado"],["Kept customers updated","及时告知客户","Mantuvo informado al cliente"],["Orders, {n} days","{n} 天内订单","Pedidos, {n} días"],["Buyers","买家","Compradores"],["Joined","加入时间","Se unió"],["Sent","已发送","Enviado"],["By","发送人","Por"],["Customers who have it","已收到的客户","Clientes que lo tienen"],["Code","编号","Código"],["Sold by","在售供应商","Lo venden"],["Sold out at","已售罄供应商","Agotado en"],["Did today","今日完成","Hizo hoy"],["Monthly fee","平台费","Cuota mensual"],["Share of sales","销售佣金","Parte de las ventas"],["Paid so far","已付","Pagado hasta ahora"],["Still open","待付","Pendiente"],["Due","待付款","Por pagar"],["Due {x}, 11:59 PM","{x} 23:59 到期","Vence el {x}, 23:59"],["Sent with","付款方式","Enviado con"],["Pay to","收款地址","Pagar a"],["{x} (sample)","{x}（示例）","{x} (ejemplo)"],["Paid with","付款方式","Pagado con"],["February sales","二月销售额","Ventas de febrero"],["Their share","分成比例","Su parte"],["Carried over","上期结转","Saldo anterior"],["Biggest","最大一笔","El mayor"],["Left for you to look at","需要您查看","Le quedan por ver"],["Everything matches","全部相符","Todo coincide"],["Paid too little","付款不足","Pagó de menos"],["Reference used before","凭证号重复使用","Referencia ya usada"],["Date doesn’t fit","日期不符","La fecha no cuadra"],["Held for you","等待您处理","Retenido para usted"],["Blocked","已拦截","Bloqueado"],["Not counted yet","尚未计入","Aún no cuenta"],["No confirmed cases","暂无已确认的违规记录","Sin casos confirmados"],["Warned","已警告","Advertido"],["Manager told","已告知经理","Gerente avisado"],["With a senior admin","由高级管理员处理","Con un administrador sénior"],["Executives decide","由负责人决定","Deciden los dueños"],["Waiting for an owner","等待负责人决定","Espera a un dueño"],["Approved","已批准","Aprobado"],["Denied","已拒绝","Rechazado"],["Sent back","已退回","Devuelto"],["Lifted","已解除","Límite quitado"],["New","新工单","Nueva"],["In progress","处理中","En curso"],["Waiting for the customer","等待客户","Esperando al cliente"],["Waiting for the vendor","等待供应商","Esperando al vendedor"],["Fix proposed","已提出方案","Solución propuesta"],["Ready to close","可以关闭","Lista para cerrar"],["Closed","已关闭","Cerrada"],["Ready to publish","可以发布","Listo para publicar"],["Being checked","核实中","En revisión"],["Doesn’t match","不相符","No coincide"],["Replaced","已替换","Reemplazado"],["Failed, retest booked","未通过，已安排复检","No pasó, se repetirá"],["Results in, being checked","结果已出，核实中","Resultados en revisión"],["Excellent","优秀","Excelente"],["Good","良好","Bien"],["Needs work","有待改进","Por mejorar"],["Warning","警告","Advertencia"],["Under review","审核中","En revisión"],["Too few to score","数据不足，暂无评分","Pocos datos para puntuar"],["Growing","增长中","Creciendo"],["Slower than last month","低于上月","Más lenta que el mes pasado"],["Paid","已付清","Pagado"],["Partly paid","部分付款","Pago parcial"],["More time given","已延期","Con más plazo"],["Sales paused","已暂停销售","Ventas en pausa"],["Something doesn’t match","有信息不符","Algo no coincide"],["Says it’s paid","对方称已付款","Dice que ya pagó"],["Adding up","统计中","Sumando"],["Needs approval","待批准","Falta aprobar"],["Ready to pay","待发放","Listo para pagar"],["On hold","已暂停","En espera"],["On","已开启","Activa"],["Paused","已暂停","En pausa"],["Not on yet","未开启","Aún no activa"],["Late","已超时","Atrasado"],["Today","今天","Hoy"],["Tomorrow","明天","Mañana"],["Sees everything","可查看全部","Lo ve todo"],["Never sees amounts","看不到金额","Nunca ve importes"],["{n} of {m} read it","{n}/{m} 已读","{n} de {m} lo leyeron"],["Sent on the right network","网络正确","Enviado por la red correcta"],["Went to the address on file","收款地址正确","Llegó a la dirección registrada"],["Amount matches the bill","金额与账单一致","El importe coincide con la factura"],["Reference not used before","凭证号未重复","Referencia sin usar"],["The amount doesn’t match the bill","金额与账单不符","El importe no coincide con la factura"],["This reference was used before","该凭证号已被使用","Esta referencia ya se usó"],["Add tracking","填写运单号","Añadir rastreo"],["Tracking number","运单号","Número de rastreo"],["On its way","已发货","Va en camino"],["Reminded","已提醒","Recordatorio enviado"],["Remind {x}","提醒 {x}","Enviar recordatorio a {x}"],["Reminded {x}","已提醒 {x}","Envió un recordatorio a {x}"],["{x} was reminded","已提醒 {x}","{x} recibió un recordatorio"],["{x} was reminded about {y}","已就 {y} 提醒 {x}","{x} recibió un recordatorio sobre {y}"],["Get help","寻求帮助","Pedir ayuda"],["What’s wrong?","遇到什么问题？","¿Qué pasó?"],["What is it about?","关于什么？","¿De qué se trata?"],["Sent. You’ll hear within a day","已发送，一天内会收到回复","Enviado. Le responderán en un día"],["Approve","批准","Aprobar"],["Approve all","全部批准","Aprobar todos"],["Approved. The vendor can ship","已批准，供应商可以发货","Aprobado. El vendedor puede enviar"],["Approved. Vendors can ship","已批准，供应商可以发货","Aprobado. Los vendedores pueden enviar"],["Ask the customer","询问客户","Preguntar al cliente"],["Sent back to the customer","已退回给客户","Devuelto al cliente"],["Yes, solved","是，已解决","Sí, resuelto"],["Glad it’s solved","很高兴问题已解决","Nos alegra"],["Not yet","还没有","Todavía no"],["Research Vault is stepping in","Research Vault 正在介入","Research Vault interviene"],["Write","写消息","Escribir"],["Your message","您的消息","Su mensaje"],["Ask Research Vault to step in","请 Research Vault 介入","Pedir ayuda a Research Vault"],["Research Vault is looking at it","Research Vault 正在查看","Research Vault ya lo revisa"],["Reopen","重新打开","Reabrir"],["Open again","已重新打开","Abierta de nuevo"],["Close it","关闭","Cerrarla"],["The proof is real","凭证属实","El comprobante es real"],["Confirmed","已确认","Confirmado"],["I can’t confirm it","无法确认","No puedo confirmarlo"],["Sent back to the vendor","已退回给供应商","Devuelto al vendedor"],["Add proof","上传凭证","Añadir comprobante"],["Sent to be checked","已提交核实","Enviado para revisión"],["Reference or tracking number","凭证号或运单号","Referencia o número de rastreo"],["Send Gemma’s reply","发送 Gemma 的回复","Enviar la respuesta de Gemma"],["Reply","回复","Respuesta"],["Ask if it’s solved","请客户确认是否已解决","Preguntar si está resuelto"],["Asked. The customer has {n} hours","已发送，客户有 {n} 小时答复","Enviado. El cliente tiene {n} horas"],["Take it over","接手处理","Tomar el caso"],["Research Vault has it now","现由 Research Vault 处理","Ahora lo lleva Research Vault"],["Ask something new","提出新问题","Nueva pregunta"],["Ask","提问","Preguntar"],["How can we help?","有什么可以帮您？","¿En qué podemos ayudarle?"],["Block it","拦截","Bloquear"],["It’s fine, send it","没问题，发送","Está bien, enviar"],["Your reason, kept on file","您的理由（会存档）","Su motivo, queda registrado"],["Say no","拒绝","Rechazar"],["Ask for more","要求补充","Pedir más datos"],["What do you need to know?","您需要了解什么？","¿Qué necesita saber?"],["Send it again","重新提交","Enviar otra vez"],["Sent to Aubrey and Phil","已提交给 Aubrey 和 Phil","Enviado a Aubrey y Phil"],["What did you find out?","您查到了什么？","¿Qué averiguó?"],["Lift it","解除","Quitar el límite"],["Ask to lift it","申请解除","Pedir que se quite el límite"],["Why lift it?","为什么解除？","¿Por qué quitar el límite?"],["Ask to limit this account","申请限制此账户","Pedir que se limite la cuenta"],["What happened?","发生了什么？","¿Qué pasó?"],["What should happen","处理方式","Qué debe pasar"],["For how long","期限","Por cuánto tiempo"],["Until an executive reviews it","直到负责人审核","Hasta que lo revise un dueño"],["Publish","发布","Publicar"],["Customers can open it now","客户现在可以查看","Los clientes ya pueden abrirlo"],["Remind the others","提醒其他人","Enviar recordatorio a los demás"],["Reminder sent","已发送提醒","Recordatorio enviado"],["It arrived","已到账","Llegó"],["It didn’t arrive","未到账","No llegó"],["{x} was told","已通知 {x}","{x} ya está al tanto"],["Give {n} more days","延期 {n} 天","Dar {n} días más"],["Done. Their sales keep going","已完成，对方可继续销售","Listo. Sus ventas continúan"],["Why?","原因？","¿Por qué?"],["Answer","回答","Responder"],["Your answer to {x}","给 {x} 的回复","Su respuesta a {x}"],["Approved for {x}","已批准，{x}付款","Aprobado para el {x}"],["I sent it","我已付款","Ya lo envié"],["Recorded","已记录","Registrado"],["Payment reference","付款凭证号","Referencia del pago"],["Take it off hold","取消暂停","Quitar la espera"],["Off hold","已取消暂停","Ya no está en espera"],["I paid {n}","我已付款 {n}","Pagué {n}"],["How you paid","付款方式","Cómo pagó"],["Ask about it","咨询账单","Preguntar"],["Sent to Research Vault","已发送","Enviado a Research Vault"],["Your question","您的问题","Su pregunta"],["You asked","您的问题","Usted preguntó"],["Research Vault will answer here","Research Vault 会在这里回复","Research Vault responderá aquí"],["Pause it","暂停","Pausar"],["Turn it on","开启","Activar"],["It’s on","已开启","Ya está activa"],["Customers warned","已通知客户","Clientes avisados"],["It’s wrong, warn the customers","标签有误，通知客户","Está mal, avisar a los clientes"],["Sent. The review stays open","已发送，审核继续进行","Enviado. La revisión sigue abierta"],["The label is fine","标签没有问题","La etiqueta está bien"],["Review finished","审核完成","Revisión terminada"],["Is this label right?","这个标签正确吗？","¿Es correcta esta etiqueta?"],["Send this reply?","发送这条回复？","¿Enviar esta respuesta?"],["Is this proof real?","这份凭证属实吗？","¿Es real este comprobante?"],["Ask if it’s solved?","询问客户是否已解决？","¿Preguntar si está resuelto?"],["Approve them all?","全部批准？","¿Aprobarlos todos?"],["Did it arrive?","款项到账了吗？","¿Llegó el pago?"],["Can you answer this?","您能回答这个问题吗？","¿Puede responder esto?"],["Limit this account?","限制这个账户？","¿Limitar esta cuenta?"],["Block this message?","拦截这条消息？","¿Bloquear este mensaje?"],["A customer is waiting","客户正在等待","Un cliente está esperando"],["Ready to ship?","可以发货了吗？","¿Listo para enviar?"],["Is this solved?","问题解决了吗？","¿Está resuelto?"],["Amount, reference and date all match","金额、凭证号和日期全部相符","Importe, referencia y fecha coinciden"],["Opened {x}. {s} Next: {z}","{x}提出。{s}下一步：{z}","Abierta {x}. {s} Ahora: {z}"],["We asked the customer a question and are waiting for the answer","已向客户提问，正在等待答复","Le hicimos una pregunta al cliente y esperamos la respuesta"],["Nobody has answered the customer yet","还没有人回复客户","Nadie ha respondido al cliente"],["{x} promised for {y}","承诺在{y}前完成：{x}","{x}: se prometió para el {y}"],["There is no proof it was done","没有完成凭证","No hay comprobante de que se hizo"],["{x}: the vendor sent proof, which isn’t confirmed yet","{x}：供应商已提交凭证，尚未核实","{x}: el vendedor envió un comprobante sin confirmar"],["The customer says it isn’t solved","客户表示问题没有解决","El cliente dice que no está resuelto"],["Research Vault has to review this one first","需要 Research Vault 先审核","Research Vault debe revisarla primero"],["The customer hasn’t been told how it was solved","尚未告知客户解决方案","Falta decirle al cliente cómo se resolvió"],["The customer can still answer until {x}","客户可以在{x}前回复","El cliente puede responder hasta el {x}"],["Everything promised is done and proven","所有事项均已完成","Todo lo prometido está hecho y comprobado"],["answer the customer","请先回复客户","responder al cliente"],["wait for the customer","等待客户答复","esperar al cliente"],["get proof of the {x}","请补充凭证（{x}）","conseguir el comprobante ({x})"],["refund","退款","reembolso"],["replacement","补发","reemplazo"],["documents","文件","documentos"],["status update","状态更新","novedades"],["wait while Research Vault confirms the proof","请等待凭证核实","esperar a que Research Vault confirme el comprobante"],["check the proof with the source, not the screenshot","向来源核实凭证，不要只看截图","verificar el comprobante en su origen, no en la captura"],["wait for Research Vault’s review","等待 Research Vault 审核","esperar la revisión de Research Vault"],["compare the label with the lab report","将标签与检测报告进行核对","comparar la etiqueta con el informe"],["close it","关闭工单","cerrarla"],["ask the customer if it’s solved","请客户确认是否已解决","preguntar al cliente si está resuelto"],["send the customer an update","请向客户更新进展","enviar novedades al cliente"],["Refund","退款","Reembolso"],["Replacement","补发","Reemplazo"],["Documents","文件","Documentos"],["Status update","状态更新","Novedades"],["This request is closed","此工单已关闭","Esta solicitud está cerrada"],["You said it’s solved","您已确认问题解决","Usted dijo que está resuelto"],["{x} will close it","{x} 将关闭此工单","{x} cerrará la solicitud"],["{x} says this is solved","{x} 表示问题已解决","{x} dice que está resuelto"],["We’re waiting for your answer","正在等待您的答复","Falta su respuesta"],["{x} needs one detail from you to continue","{x} 需要您补充一项信息才能继续","{x} necesita un dato suyo para continuar"],["{x} missed the date they promised","{x} 未按承诺日期完成","{x} no cumplió la fecha prometida"],["Research Vault is following it","Research Vault 正在跟进","Research Vault lo sigue de cerca"],["{x} has your request","{x} 已收到您的工单","{x} tiene su solicitud"],["You’ll get a message when something changes","如有变化，我们会通知您","Le avisaremos cuando haya novedades"],["Asked the customer to write on another app. Contact details hidden.","要求客户使用其他聊天软件。联系方式已隐藏。","Pidió al cliente escribir por otra aplicación. Datos de contacto ocultos."],["A photo of a packing slip with a QR code we can’t read","装箱单照片，其中的二维码无法识别","Foto de una lista de empaque con un código QR que no podemos leer"],["A link to a carrier’s claim page","承运商理赔页面的链接","Un enlace a la página de reclamos del transportista"],["Included a phone number. Contact details hidden.","包含电话号码。联系方式已隐藏。","Incluía un teléfono. Datos de contacto ocultos."],["Mentioned WhatsApp","提到了 WhatsApp","Mencionó WhatsApp"],["Another messaging app","其他聊天软件","Otra aplicación de mensajes"],["A QR code","二维码","Un código QR"],["A link","链接","Un enlace"],["A phone number","电话号码","Un teléfono"],["Ticket message","工单消息","Mensaje de la solicitud"],["Photo","照片","Foto"],["Note to customer","给客户的备注","Nota al cliente"],["Fraudulent payment or documents","虚假付款或文件","Pago o documentos fraudulentos"],["Scamming or impersonation","诈骗或冒充","Estafa o suplantación"],["Harassment or abuse","骚扰或辱骂","Acoso o insultos"],["Repeated community violations","多次违反社群规定","Faltas repetidas a las normas"],["Unauthorized solicitation","未经许可的招揽","Ofertas no autorizadas"],["Contact outside the platform","平台外联系","Contacto fuera de la plataforma"],["Account manipulation","操纵账户","Manipulación de cuentas"],["Refund or dispute abuse","滥用退款或争议","Abuso de reembolsos o disputas"],["Security concern","安全问题","Problema de seguridad"],["Other","其他","Otro"],["Reinstatement","恢复账户","Reactivación"],["Formal warning","正式警告","Advertencia formal"],["Limited access","限制访问","Acceso limitado"],["Temporary suspension","临时停用","Suspensión temporal"],["Permanent suspension","永久停用","Suspensión permanente"],["Lift the limits","解除限制","Quitar los límites"],["The same payment reference was used on two orders in one week","同一付款凭证号在一周内用于两个订单","La misma referencia de pago se usó en dos pedidos en una semana"],["Both proofs show the same time","两份凭证的时间相同","Los dos comprobantes muestran la misma hora"],["Abusive messages to a vendor agent in one ticket","在一个工单中辱骂供应商客服","Mensajes ofensivos a un agente del vendedor en una solicitud"],["The number on the vials doesn’t match the lab report","瓶子上的编号与检测报告不一致","El número de los viales no coincide con el informe"],["The testing team compares them first","检测团队会先进行核对","El equipo de análisis los compara primero"],["New Jersey, USA","美国新泽西","Nueva Jersey, EE. UU."],["Shenzhen","深圳","Shenzhen"],["Shanghai","上海","Shanghái"],["Wuhan","武汉","Wuhan"],["Guangzhou","广州","Cantón"],["Add tracking within three days","请在三天内填写运单号","Añadan el rastreo en tres días"],["Please add the tracking number within three days of payment","请在付款后三天内填写运单号","Añadan el número de rastreo en los tres días posteriores al pago"],["Customers can’t follow an order without one","没有运单号，客户无法查询物流","Sin él, el cliente no puede seguir su pedido"],["February statements","二月对账单","Estados de cuenta de febrero"],["Your February statement is ready, or will be by {x}","您的二月对账单已就绪，或将于{x}前完成","Su estado de cuenta de febrero está listo, o lo estará a más tardar el {x}"],["Payouts go out on {x}","分成将于{x}发放","Los pagos salen el {x}"],["We’re checking batch {x}","我们正在核实批次 {x}","Estamos revisando el lote {x}"],["We’re checking the lab report for batch {x}. Please set these vials aside and don’t use them in your work until we write again.","我们正在核实批次 {x} 的检测报告。在我们再次通知之前，请先将这些产品放在一边，不要在工作中使用。","Estamos revisando el informe del lote {x}. Aparte estos viales y no los use en su trabajo hasta que le escribamos de nuevo."],["To every vendor","发给所有供应商","A todos los vendedores"],["To every community","发给所有社群","A todas las comunidades"],["To customers with batch {x}","发给收到批次 {x} 的客户","A clientes con el lote {x}"],["Two orders are claimed by two communities","有两个订单被两个社群同时认领","Dos comunidades reclaman los mismos dos pedidos"],["Same reference on two orders","两个订单使用同一凭证号","La misma referencia en dos pedidos"],["Look at both","查看两个订单","Revisar los dos"],["Paid less than the order","付款少于订单金额","Pagó menos que el pedido"],["Ask for the difference","要求补足差额","Pedir la diferencia"],["Cancelled, no refund recorded","已取消，无退款记录","Cancelado, sin reembolso registrado"],["Check if it was paid","核实是否已付款","Ver si se pagó"],["{x} asks: “{q}”","{x} 问：“{q}”","{x} pregunta: “{q}”"],["{x} asks: “{q}” {y} answered: “{r}”","{x} 问：“{q}” {y} 回复：“{r}”","{x} pregunta: “{q}” {y} respondió: “{r}”"],["You asked: “{q}” Research Vault will answer here","您的问题：“{q}” Research Vault 会在这里回复","Usted preguntó: “{q}” Research Vault responderá aquí"],["You asked: “{q}” Research Vault: “{r}”","您的问题：“{q}” Research Vault：“{r}”","Usted preguntó: “{q}” Research Vault: “{r}”"],["A ticket has no answer after {n} hours: remind the vendor’s agent","工单 {n} 小时未回复：提醒供应商客服","Solicitud sin respuesta tras {n} horas: enviar un recordatorio al agente del vendedor"],["A ticket has no answer after {n} hours: mark it late and tell the vendor’s manager","工单 {n} 小时未回复：标记超时并通知供应商经理","Solicitud sin respuesta tras {n} horas: marcarla atrasada y avisar al gerente del vendedor"],["A ticket has no answer after {n} hours: hand it to Research Vault with a summary","工单 {n} 小时未回复：附摘要转交 Research Vault","Solicitud sin respuesta tras {n} horas: pasarla a Research Vault con un resumen"],["A ticket is still open after {n} days: an admin reviews it","工单 {n} 天后仍未关闭：由管理员审核","Solicitud abierta tras {n} días: la revisa un administrador"],["A paid order hasn’t shipped after {n} days: remind the vendor in their language","已付款订单 {n} 天未发货：用供应商的语言提醒","Pedido pagado sin enviar tras {n} días: enviar un recordatorio al vendedor en su idioma"],["A customer hasn’t paid after {n} days: remind the customer once","客户 {n} 天未付款：提醒客户一次","Cliente sin pagar tras {n} días: recordárselo una vez"],["Support","客服","Soporte"],["Quality","质量","Calidad"],["Everywhere","所有页面","En todas partes"],["Vendor billing","供应商账单","Facturación de vendedores"],["In the last {n} days this would have run {x}","按最近 {n} 天的数据，此规则会触发 {x}","En los últimos {n} días se habría aplicado {x}"],["{n} time","{n} 次","{n} vez"],["{n} times","{n} 次","{n} veces"],["A ticket can’t close with an open promise or a dispute","承诺未完成或有争议时，工单不能关闭","Una solicitud no se cierra con promesas pendientes o disputas"],["Only Aubrey or Phil can suspend a customer or bring them back","只有 Aubrey 或 Phil 可以停用或恢复客户","Solo Aubrey o Phil pueden suspender o reactivar a un cliente"],["Admins never see company money","管理员看不到公司资金","Los administradores nunca ven el dinero de la empresa"],["An unpaid bill pauses new sales, never support or shipping","账单未付只会暂停新销售，不影响客服或发货","Una factura sin pagar detiene ventas nuevas, nunca el soporte ni los envíos"],["Only an approved lab report can be published","只有已批准的检测报告才能发布","Solo se publica un informe aprobado"],["Gemma can’t move money, suspend, deny a claim or close a dispute","Gemma 不能转账、停用账户、拒绝售后申请或关闭争议","Gemma no puede mover dinero, suspender, negar reclamos ni cerrar disputas"],["{x} promised to {y}","承诺给 {y}：{x}","{x} prometido a {y}"],["Ask {x} about the March bill","向 {x} 询问三月账单","Preguntar a {x} por la factura de marzo"],["On your list","在您的清单上","En su lista"],["See if the label problem with {x} is solved","查看 {x} 的标签问题是否已解决","Ver si se resolvió el problema de etiqueta de {x}"],["Thank {x} for the fast shipping","感谢 {x} 快速发货","Dar las gracias a {x} por el envío rápido"],["Check on {x} before lunch","午饭前查看 {x}","Revisar {x} antes del almuerzo"],["Write a note to vendors about the holiday","给供应商写一份假期通知","Escribir a los vendedores sobre el feriado"],["{n} vendor bill due by 11:59 PM","{n} 份供应商账单 23:59 到期","{n} factura de vendedor vence a las 23:59"],["{n} vendor bills due by 11:59 PM","{n} 份供应商账单 23:59 到期","{n} facturas de vendedores vencen a las 23:59"],["{x}’s bill is due by 11:59 PM","{x} 的账单 23:59 到期","La factura de {x} vence a las 23:59"],["{n} still open: {x}","待付 {n}：{x}","{n} pendientes: {x}"],["{n} still open","待付 {n}","{n} pendientes"],["They have more time","对方已获延期","Tienen más plazo"],["Unpaid vendors stop selling","未付款的供应商将暂停销售","Los vendedores que no hayan pagado dejan de vender"],["New orders pause by themselves","新订单会自动暂停","Los pedidos nuevos se pausan solos"],["Orders already placed keep going","已下的订单继续处理","Los pedidos ya hechos continúan"],["{x} runs out","{x} 将售罄","Se agota {x}"],["{n} products run out","{n} 种产品将售罄","Se agotan {n} productos"],["{x}, at today’s pace","{x}，按目前销量计算","{x}, al ritmo de hoy"],["{x} and more","{x} 等","{x} y más"],["{x} at {y}","{y} 的 {x}","{x} en {y}"],["{x}’s statement is ready","{x} 的对账单已就绪","El estado de cuenta de {x} está listo"],["The last partner statements are ready","最后几份对账单已就绪","Los últimos estados de cuenta están listos"],["February’s last figures are added","已加入二月最终数据","Se añaden las últimas cifras de febrero"],["Partner payouts go out","发放社群分成","Salen los pagos a comunidades"],["{n} to {m} communities","向 {m} 个社群发放 {n}","{n} a {m} comunidades"],["Owner","负责人","Titular del negocio"],["Admin","管理员","Administradora"],["Customer","客户","Cliente"],["Community","社群","Comunidad"],["Senior admin","高级管理员","Administradora sénior"],["General admin","普通管理员","Administrador general"],["Testing admin","检测管理员","Administradora de análisis"],["Screening","自动审核","Filtro"],["Took over {x} from {y}","从 {y} 接手 {x}","Tomó {x} de {y}"],["Blocked a message from {x} ({y})","拦截了 {x} 的消息（{y}）","Bloqueó un mensaje de {x} ({y})"],["Sent a request: {x} ({y})","提交申请：{x}（{y}）","Envió una solicitud: {x} ({y})"],["suspension","停用账户","suspensión"],["formal warning","正式警告","advertencia formal"],["limited access","限制访问","acceso limitado"],["temporary suspension","临时停用","suspensión temporal"],["permanent suspension","永久停用","suspensión permanente"],["lift the limits","解除限制","quitar los límites"],["Reminded {x} about {y}","就 {y} 提醒了 {x}","Recordó {y} a {x}"],["Approved the payment on {x}","批准了 {x} 的付款","Aprobó el pago de {x}"],["Sent the payment on {x} back to the customer","将 {x} 的付款退回给客户","Devolvió al cliente el pago de {x}"],["Added tracking to {x}","为 {x} 填写了运单号","Añadió rastreo a {x}"],["Opened {x}","创建了 {x}","Abrió {x}"],["Wrote on {x}","在 {x} 中留言","Escribió en {x}"],["Answered {x}","回复了 {x}","Respondió {x}"],["Added proof to {x}","为 {x} 上传了凭证","Añadió un comprobante a {x}"],["Sent the proof on {x} back","退回了 {x} 的凭证","Devolvió el comprobante de {x}"],["Confirmed the {x} on {y}","确认了 {y} 的凭证（{x}）","Confirmó en {y}: {x}"],["Asked the customer to confirm {x}","请客户确认 {x}","Pidió al cliente que confirme {x}"],["Confirmed {x} is solved","确认 {x} 已解决","Confirmó que {x} está resuelta"],["Said {x} isn’t solved","表示 {x} 未解决","Indicó que {x} no está resuelta"],["Closed {x}","关闭了 {x}","Cerró {x}"],["Reopened {x}","重新打开了 {x}","Reabrió {x}"],["Moved {x} up to {y}","将 {x} 升级至 {y}","Pasó {x} a {y}"],["Vendor manager","供应商经理","gerente del vendedor"],["Vendor agent","供应商客服","agente del vendedor"],["Executives","负责人","los dueños"],["Finished the review of {x}","完成了 {x} 的审核","Terminó la revisión de {x}"],["Published lab report {x}","发布了检测报告 {x}","Publicó el informe {x}"],["Released message {x}","放行了消息 {x}","Liberó el mensaje {x}"],["Blocked message {x}","拦截了消息 {x}","Bloqueó el mensaje {x}"],["Approved {x}","批准了 {x}","Aprobó {x}"],["Denied {x}","拒绝了 {x}","Rechazó {x}"],["Asked for more on {x}","要求补充 {x} 的信息","Pidió más datos sobre {x}"],["Added facts to {x}","为 {x} 补充了信息","Añadió datos a {x}"],["Sent the update “{x}”","发送了通知“{x}”","Envió el aviso “{x}”"],["Reminded everyone who hasn’t read {x}","提醒了未读 {x} 的人","Envió un recordatorio a quienes no leyeron {x}"],["Published the rule “{x}”","开启了规则“{x}”","Activó la regla “{x}”"],["Paused the rule “{x}”","暂停了规则“{x}”","Pausó la regla “{x}”"],["Confirmed the payment from {x}","确认了 {x} 的付款","Confirmó el pago de {x}"],["Sent the payment from {x} back","退回了 {x} 的付款","Devolvió el pago de {x}"],["Gave {x} {n} more days","给 {x} 延期 {n} 天","Dio {n} días más a {x}"],["Answered {x} about the bill","就账单回复了 {x}","Respondió a {x} sobre la factura"],["Sent a payment reference for March 2027","提交了 2027 年 3 月的付款凭证","Envió una referencia de pago de marzo de 2027"],["Asked for a review of the March 2027 bill","申请复核 2027 年 3 月账单","Pidió revisar la factura de marzo de 2027"],["Sent a payment reference for {x}","提交了 {x} 的付款凭证","Envió una referencia de pago de {x}"],["Asked for a review of the {x} bill","申请复核 {x} 账单","Pidió revisar la factura de {x}"],["Took off hold: the payout for {x}","取消暂停 {x} 的分成","Quitó la espera del pago a {x}"],["Approved the payout for {x}","批准了 {x} 的分成","Aprobó el pago a {x}"],["Recorded the payout for {x}","记录了 {x} 的分成","Registró el pago a {x}"],["Confirmed the payout for {x}","确认了 {x} 的分成","Confirmó el pago a {x}"],["Did {x} on autopilot","自动完成了 {x}","Hizo {x} en automático"],["{n} thing","{n} 件事","{n} tarea"],["{n} things","{n} 件事","{n} tareas"],["shipped","已发货","enviados"],["arrived","已送达","entregados"],["still on time","未超时","aún a tiempo"],["well stocked","库存充足","con buenas existencias"],["messages checked","消息已审核","mensajes revisados"],["lab reports published","检测报告已发布","informes publicados"],["have read your updates","已读您的通知","leyeron sus avisos"],["vendor bills paid","供应商账单已付","facturas de vendedores pagadas"],["rules running","规则运行中","reglas activas"],["orders","订单数","pedidos"],["requests","工单数","solicitudes"],["units in stock","库存件数","unidades en existencia"],["sold through communities","通过社群售出","vendido por comunidades"],["orders through communities","社群订单","pedidos por comunidades"],["times a rule helped","规则生效次数","veces que ayudó una regla"],["paid by customers","客户付款","pagado por clientes"],["earned","已赚取","ganado"],["Solved","已解决","Resueltas"],["Being worked on","处理中","En curso"],["Goes to vendors","付给供应商","Para los vendedores"],["Goes to communities","付给社群","Para las comunidades"],["Yours, before the monthly fee","您的收入（未扣平台费）","Suyo, antes de la cuota mensual"],["Reminded the agent","提醒客服","Envió un recordatorio al agente"],["Told the manager","通知经理","Avisó al gerente"],["Handed to Research Vault","转交 Research Vault","Pasó a Research Vault"],["Asked an admin to look","请管理员查看","Pidió revisión a un administrador"],["Late shipping reminders","发货超时提醒","Recordatorios de envío"],["Payment reminders","付款提醒","Recordatorios de pago"],["Sales","销售额","Ventas"],["You earn","您的收入","Usted gana"],["Days to ship","发货天数","Días para enviar"],["Refunded","已退款","Reembolsado"],["Communities earn","社群收入","Ganan las comunidades"],["{x} leads with {n}","{x} 最高，为 {n}","{x} va primero con {n}"],["{x}: {y} leads with {n}","{x}：{y} 最高，为 {n}","{x}: {y} va primero con {n}"],["{x} is the fastest, at {n} days","{x} 最快，平均 {n} 天","{x} es el más rápido, con {n} días"],["{x} is the slowest, at {n} days","{x} 最慢，平均 {n} 天","{x} es el más lento, con {n} días"],["{n} days on average","平均 {n} 天","{n} días de media"],["Nothing in that time","该时段暂无数据","Nada en ese tiempo"],["{n} in sales","销售额 {n}","{n} en ventas"],["{n} in your community","您的社群 {n}","{n} en su comunidad"],["Split by","分组方式","Dividir por"],["What to look at","查看内容","Qué mirar"],["Same as before","与之前持平","Igual que antes"],["{n} more than the {m} days before","比此前 {m} 天多 {n}","{n} más que los {m} días anteriores"],["{n} less than the {m} days before","比此前 {m} 天少 {n}","{n} menos que los {m} días anteriores"],["Who sells the most?","谁的销量最高？","¿Quién vende más?"],["What runs out soon?","哪些快售罄了？","¿Qué se agota pronto?"],["Who ships slowly?","谁发货慢？","¿Quién envía lento?"],["What should I do first?","我该先做什么？","¿Qué hago primero?"],["Who is waiting for an answer?","谁在等回复？","¿Quién espera respuesta?"],["What sells best?","什么卖得最好？","¿Qué se vende mejor?"],["How much do I earn?","我赚了多少？","¿Cuánto gano?"],["Where is my order?","我的订单在哪里？","¿Dónde está mi pedido?"],["How is my request going?","我的工单进展如何？","¿Cómo va mi solicitud?"],["What should I ship first?","先发哪些订单？","¿Qué envío primero?"],["{n} order waited too long","{n} 个订单等待过久","{n} pedido con demasiada espera"],["{n} orders waited too long","{n} 个订单等待过久","{n} pedidos con demasiada espera"],["{n} product running low","{n} 种产品库存不足","{n} producto con poca existencia"],["{n} products running low","{n} 种产品库存不足","{n} productos con poca existencia"],["Oldest first","等待最久的排在最前","Los más antiguos primero"],["Here’s where the bills stand","这是账单情况","Así van las facturas"],["This is what you owe each community","这是您应付给各社群的金额","Esto es lo que debe a cada comunidad"],["Your next payout","您的下次分成","Su próximo pago"],["Your latest orders","您最近的订单","Sus últimos pedidos"],["The vendor sends refunds. Open the order and press Get help, and I’ll keep an eye on it.","退款由供应商处理。请打开订单并点击“寻求帮助”，我会持续跟进。","Los reembolsos los envía el vendedor. Abra el pedido y pulse Pedir ayuda."],["That one stays with you. I can bring it to you, ready to approve.","这需要您亲自决定。我可以准备好，供您批准。","Eso lo decide usted. Se lo dejo listo para aprobar."],["Only Aubrey and Phil can open money. You’ll see whether something is paid, never how much.","只有 Aubrey 和 Phil 可以查看资金。您能看到是否已付款，但看不到金额。","Solo Aubrey y Phil ven el dinero. Usted verá si algo está pagado, nunca cuánto."],["Only Aubrey and Phil see amounts. Here are the order numbers instead.","只有 Aubrey 和 Phil 可以查看金额。以下是订单数量。","Solo Aubrey y Phil ven importes. Aquí tiene el número de pedidos."],["You do the other {n}","其余 {n} 件交给你","Que Gemma haga {n}"],["Let Gemma do {n}","让 Gemma 完成 {n} 件","Que Gemma haga {n}"],["I can take these","这些我可以处理","De esto me encargo yo"],["reminders","条提醒","recordatorios"],["lab reports","份检测报告","informes"],["follow-ups","次跟进","seguimientos"],["Money, limits and closing stay with you","资金、限制和关闭工单仍由您决定","Sobre dinero, límites y cierres decide usted"],["Go ahead","开始吧","Adelante"],["On it.","正在处理。","Voy."],["Done.","完成。","Listo."],["1 left, and those are yours","剩下 1 件由您处理","Queda 1, y es suya"],["{n} left, and those are yours","剩下 {n} 件由您处理","Quedan {n}, y son suyas"],["Show me mine","查看我的","Ver las mías"],["Undo it all","全部撤销","Deshacer todo"],["I’ve done everything I can","我能做的都已完成","Hice todo lo que puedo"],["Everything is back as it was","已全部恢复原状","Todo está como antes"],["Gemma did {x}","Gemma 完成了 {x}","Gemma hizo {x}"],["Published {x}","已发布 {x}","Publicó {x}"],["Followed up “{x}”","已跟进“{x}”","Dio seguimiento a “{x}”"],["Look ahead","未来两周","Lo que viene"],["orders late","订单超时","pedidos atrasados"],["new sales","新增销售额","ventas nuevas"],["new orders","新增订单","pedidos nuevos"],["sold out","已售罄","agotados"],["Days ahead","未来天数","Días por delante"],["If orders grow","如果订单增长","Si crecen los pedidos"],["As now","保持现状","Como ahora"],["An estimate, from the last two weeks","根据最近两周的数据估算","Una estimación, según las dos últimas semanas"],["Language","语言","Idioma"],["Mute Gemma","关闭 Gemma 的声音","Silenciar a Gemma"],["Unmute Gemma","打开 Gemma 的声音","Activar la voz de Gemma"],["Who’s looking?","以谁的身份查看？","¿Quién mira?"],["{x}, here now","{x}，当前身份","{x}, aquí ahora"],["All","全部","Todos"],["The six looks","六个方案","Los seis diseños"],["Look {n}","方案 {n}","Diseño {n}"],["Mock-up with sample data","设计样稿，使用示例数据","Maqueta con datos de ejemplo"],["A mock-up with sample data","设计样稿，使用示例数据","Una maqueta con datos de ejemplo"],["Nothing here touches the live site","与正式网站无关","Nada de esto toca el sitio real"],["See it as someone else. Each person only gets their own rooms.","以其他人的身份查看。每个人只能看到自己的栏目。","Véalo como otra persona. Cada una solo tiene sus secciones."],["You’re here","当前身份","Está aquí"]],Nh=[["Hi {x},","Hola, {x}:"],["your request","su solicitud"],["order","pedido"],["I’m glad it’s solved","Me alegra que esté resuelto"],["Thank you for letting us know","Gracias por avisarnos"],["We’re closing this request now, and you can reopen it for 14 days","Cerramos esta solicitud ahora; puede reabrirla durante 14 días"],["One quick reminder","Un breve recordatorio"],["As soon as we have it, we can continue","En cuanto lo tengamos, seguimos"],["The refund has been sent","El reembolso ya se envió"],["Please wait a few days","Espere unos días, por favor"],["The replacement was delivered on {x}","El reemplazo se entregó el {x}"],["Thank you for telling us","Gracias por avisarnos"],["Our testing team is looking at this and will write as soon as there is a result","Nuestro equipo de análisis lo está revisando y le escribirá en cuanto haya un resultado"],["Please set the product aside until then","Mientras tanto, aparte el producto, por favor"],["Research Vault’s testing team is looking at this and will write as soon as there is a result","El equipo de análisis de Research Vault lo está revisando y le escribirá en cuanto haya un resultado"],["Thank you for the photo","Gracias por la foto"],["Our testing team is comparing the batch number on your vials with the lab report","Nuestro equipo de análisis está comparando el número de lote de sus viales con el informe"],["Please set the kit aside until we write again","Aparte el kit hasta que le escribamos de nuevo, por favor"],["Research Vault is comparing the batch number with the lab report","Research Vault está comparando el número de lote con el informe"],["We’ll write as soon as there is a result","Le escribiremos en cuanto haya un resultado"],["I’m still working on this and will write again tomorrow with what I found","Sigo trabajando en esto y mañana le escribiré con lo que encuentre"],["You don’t need to do anything","No tiene que hacer nada"],["Thanks for writing","Gracias por escribir"],["I’m looking at your account now and will answer by tomorrow","Estoy revisando su cuenta y le responderé a más tardar mañana"],["I’m sorry this still isn’t solved","Lamento que esto siga sin resolverse"],["Research Vault has stepped in","Research Vault ya intervino"],["We asked {x} for proof of your {y} by tomorrow, and we’ll write to you either way","Pedimos a {x} un comprobante ({y}) para mañana, y le escribiremos en cualquier caso"],["We asked {x} for a clear answer by tomorrow, and we’ll write to you either way","Pedimos a {x} una respuesta clara para mañana, y le escribiremos en cualquier caso"],["I’m checking what happened to your {x} and will send proof here by tomorrow","Estoy averiguando qué pasó ({x}) y mañana enviaré aquí el comprobante"],["Your refund was sent and confirmed","Su reembolso se envió y está confirmado"],["Your replacement was delivered","Su reemplazo ya se entregó"],["Your documents are on the order page now","Sus documentos ya están en la página del pedido"],["We believe this is solved","Creemos que esto está resuelto"],["Is everything in order?","¿Está todo bien?"],["Press “Yes, it’s solved” on your request, and we’ll close it","Pulse “Sí, resuelto” en su solicitud y la cerraremos"],["{x} sent proof of your {y} for {z}","{x} envió el comprobante de {z} ({y})"],["We’re checking it with the source now and will write again tomorrow","Lo estamos verificando en su origen y mañana le escribiremos de nuevo"],["The {x} for {y} has been sent, and Research Vault is confirming it","Ya se envió lo prometido para {y} ({x}), y Research Vault lo está confirmando"],["You’ll hear from us once that’s done","Le avisaremos cuando esté listo"],["This is Research Vault","Le escribe Research Vault"],["We have stepped in on {x}","Ya intervinimos en {x}"],["We asked {x} to show proof of your {y} by tomorrow, and we’ll write to you either way","Pedimos a {x} un comprobante ({y}) para mañana, y le escribiremos en cualquier caso"],["{x} promised your {y} by {z}","{x} se comprometió a cumplir a más tardar el {z} ({y})"],["We’re following it, and we’ll write to you if anything changes","Le damos seguimiento y le escribiremos si algo cambia"],["I’m sorry your {x} for {y} is late","Lamento el retraso con {y} ({x})"],["I’m finding out what happened, and I’ll add the proof here as soon as it goes out","Estoy averiguando qué pasó y pondré aquí el comprobante en cuanto salga"],["Your {x} for {y} is being prepared","Estamos preparando lo prometido para {y} ({x})"],["I’ll add the proof here as soon as it goes out","Pondré aquí el comprobante en cuanto salga"],["{x} is on its way","{x} va en camino"],["The tracking number is {x}","El número de rastreo es {x}"],["Thank you for telling us about {x}","Gracias por avisarnos sobre {x}"],["We’re asking {x} to look at it today and will write again tomorrow","Hoy pediremos a {x} que lo revise y mañana le escribiremos de nuevo"],["We’re looking at it now and will write again tomorrow","Lo estamos revisando y mañana le escribiremos de nuevo"],["We’re asking {x} to add the lab report for your batch to {y} today","Hoy pediremos a {x} que añada el informe de su lote a {y}"],["The lab report for your batch is being added to {x}","Estamos añadiendo el informe de su lote a {x}"],["You’ll be able to open it from your order page","Podrá abrirlo desde la página de su pedido"],["We saw that {x} is still waiting","Vimos que {x} sigue en espera"],["We’re asking {x} for a clear answer today and will follow up tomorrow","Hoy pediremos a {x} una respuesta clara y mañana daremos seguimiento"],["Thank you for waiting","Gracias por esperar"],["We’re checking {x} with the warehouse now and will write again tomorrow with a date","Estamos revisando {x} con el almacén y mañana le escribiremos con una fecha"]];var{C:fs,D:Bi,state:xn}=er,Eo=[["en","English","EN"],["zh","中文","中"],["es","Español","ES"]],Oh="rv-lang",Sc=e=>Eo.some(([t])=>t===e);function Tc(e){xn.lang=Sc(e)?e:"en";try{localStorage.setItem(Oh,xn.lang)}catch{}}function Uh(){let e=null;try{e=localStorage.getItem(Oh)}catch{}let t=new URL(location.href),r=t.searchParams.get("lang");if(!Sc(r))return void(xn.lang=Sc(e)?e:"en");Tc(r),t.searchParams.delete("lang"),history.replaceState(null,"",t)}var wn=new Map,Ec=[],Z0="([$×+-]?[\\d.,]+[kM%]?)",J0=e=>/[nmk]/.test(e)?Z0:/[sqr]/.test(e)?"(.+?)":"((?:(?![.?!] [A-Z“]).)+?)";for(let[e,t,r]of[...Nh.map(([a,i])=>[a,null,i]),...Lh])if(!/\{\w\}/.test(e))wn.set(e,{zh:t??wn.get(e)?.zh??null,es:r});else{let a=[...e.matchAll(/\{(\w)\}/g)].map(n=>n[1]),s=e.split(/\{\w\}/).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).reduce((n,o,l)=>n+(l?J0(a[l-1]):"")+o,"");Ec.push({re:new RegExp(`^${s}$`),names:a,zh:t,es:r,size:e.replace(/\{\w\}/g,"").length})}Ec.sort((e,t)=>t.size-e.size);for(let e of Bi.vendors)wn.set(e.name,{zh:e.zh,es:e.name});var K0=new Set,Q0=new Set([...[...Bi.customers,...Bi.vendors,...Bi.stores,...fs.admins].flatMap(e=>[e.name,e.owner,e.contact,e.email]),...Bi.customers.map(e=>e.name.split(" ")[0]),...fs.tickets.map(e=>e.owner),...Bi.products.filter(e=>!wn.has(e.name)).flatMap(e=>[e.name,`${e.name} ${e.size}`]),...Bi.products.map(e=>e.size),"Research Vault","Gemma","Aubrey","Phil","Marcus","WhatsApp","Alibaba","PayPal","USDC","USDT","Ethereum","Tron"].filter(Boolean)),ev=/^((\d+ (ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic))|((quedan?|queda) )?\d+ (horas?|días?)( de retraso)?)$/,tv=e=>!/[A-Za-z]{2}/.test(e)||Q0.has(e)||/^[A-Z]{2}$/.test(e)||/^(?=\S*\d)[A-Z0-9][\w…-]*$/.test(e)||ev.test(e),rv=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],av=["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"];function kh(e,t){let[,r,a]=e.match(/^([A-Z][a-z]{2})[a-z]* (\d{1,2})$/)||[],i=rv.indexOf(r);return i<0?"":t==="zh"?`${i+1}月${a}日`:`${a} ${av[i]}`}var Mc={zh:new Map,es:new Map};function To(e,t){let r=wn.get(e)?.[t];if(r)return r;if(tv(e))return e;if(kh(e,t))return kh(e,t);if(/[^.]\.$/.test(e)){let a=To(e.slice(0,-1),t);if(a!==null)return a+(t==="zh"?"。":".")}for(let a of Ec){let i=e.match(a.re);if(!i)continue;let s=!0,n=Object.fromEntries(a.names.map((o,l)=>{if(/[nmkqr]/.test(o))return[o,i[l+1]];let c=To(i[l+1],t);return c===null&&(s=!1),[o,c]}));if(s&&a[t])return a[t].replace(/\{(\w)\}/g,(o,l)=>n[l]).replace(new RegExp("(?<=[\\u4e00-\\u9fff]) (?=[\\u4e00-\\u9fff])","g"),"")}if(t==="es"&&fs.es(e)!==e)return fs.es(e);if(t==="zh"&&fs.issueZh(e)!==e)return fs.issueZh(e);for(let[a,i]of[[/\n\n/,{zh:`

`,es:`

`}],[new RegExp("(?<=[.?!”]) (?=[A-Z“\\u4e00-\\u9fff])"),{zh:"",es:" "}],[/, /,{zh:"，",es:", "}]]){let s=e.split(a);if(s.length<2)continue;let n=s.map(o=>To(o,t));if(n.every(o=>o!==null))return n.join(i[t])}return/[\u4e00-\u9fff]/.test(e)?e:null}function kr(e,t=xn.lang){if(t==="en"||!e)return e;let r=e.trim().split(/\n\n/).map(i=>i.replace(/\s+/g," ")).join(`

`);if(!r)return e;if(!Mc[t].has(r)){let i=To(r,t);i===null&&K0.add(r),Mc[t].set(r,i??r)}let a=Mc[t].get(r);return a===r?e:e.replace(/^(\s*)[\s\S]*?(\s*)$/,(i,s,n)=>s+a+n)}var iv=["aria-label","placeholder","title","alt"],Fh=e=>e?.closest("[lang]:not(html), textarea, script, style");function Dh(e){let t=Fh(e.parentElement)?e.data:kr(e.data);t!==e.data&&(e.data=t)}function Ih(e){if(!Fh(e))for(let t of iv){let r=e.getAttribute(t),a=r&&kr(r);a&&a!==r&&e.setAttribute(t,a)}}function sv(e){if(e.nodeType===3)return Dh(e);if(e.nodeType!==1)return;Ih(e);let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);for(;t.nextNode();)(t.currentNode.nodeType===3?Dh:Ih)(t.currentNode)}function $h(e){new MutationObserver(t=>{if(xn.lang!=="en")for(let r of t)r.addedNodes.forEach(sv)}).observe(e,{childList:!0,subtree:!0})}var Ao=e=>fh(e).replace(".0k","k"),{D:ot,C:Me,state:Ve,NOW:Vi,DAY:gs}=er,yr=()=>Ve.lang==="zh",vs=()=>Ve.lang==="es",$=(e,t,r)=>(yr()?t:vs()?r:e)||e,Ro=[{id:"exec",name:"Aubrey",what:"Owner"},{id:"admin",name:"Nadia",what:"Admin"},{id:"vendor",name:"Lan",what:"Vendor"},{id:"customer",name:Wt[Ve.myCustomer].name.split(" ")[0],what:"Customer"},{id:"partner",name:"Marcus",what:"Community"}],ma=()=>Ro.find(e=>e.id===Ve.role);function Pc(e){Ve.role=e,Ve.who="aubrey"}var mi=()=>Ve.role==="exec",Sn=(e,t)=>mo()?vt(e,t):"",nv=e=>Wt[e].name.split(" ")[0],pa=e=>e?yr()?Xt[e].zh:Xt[e].name:"Research Vault",Ba=e=>({kind:"face",name:e}),ys=e=>({kind:"vial",p:e}),za=e=>({kind:"icon",icon:e}),rt=(e,t,r,a={})=>({label:e,run:t,said:r,...a}),Hh=(...e)=>({issue:[$("What is it about?","","¿De qué se trata?"),[...new Set([...e.flatMap(t=>Me.categories[t][1]),"Other"])].map(t=>[t,yr()?Me.issueZh(t):vs()?Me.es(t):t])]}),Wh=e=>(t,{issue:r="Other"}={})=>{let a=r==="Other"?"account":Me.issueCat(r);Ke.open({cat:a,issue:r,want:Me.outcomes[a][0],customer:Ve.myCustomer,log:[{from:"customer",at:Vi,en:t,zh:t}],...e})};function tr(e){let t=Xt[e.vendor],r=e.stage==="ship"&&Pr(e),a={pay:$("Not paid yet","待付款","Sin pagar"),check:$("Checking payment","付款核实中","Revisando el pago"),ship:$("To ship","待发货","Por enviar"),transit:$("On the way","运输中","En camino"),done:$("Delivered","已送达","Entregado"),cancelled:$("Cancelled","已取消","Cancelado")}[e.stage],i=Ve.role==="customer"?t.name:Ve.role==="partner"?e.id:Wt[e.customer].name,s=[];return Ve.role==="vendor"&&e.stage==="ship"&&s.push(rt($("Add tracking","填写运单号"),n=>Ke.ship(e.id,n),$("On its way","已发货"),{main:!0,ask:$("Tracking number","运单号"),sample:"LX"+(1e7+Number(e.id.slice(3))*137)})),["exec","admin"].includes(Ve.role)&&e.stage==="ship"&&s.push(Ve.nudged.has(e.id)?rt("Reminded",null,"",{off:!0}):rt(`Remind ${t.contact}`,()=>Ke.nudge(e.id),`${t.contact} was reminded`,{main:!0,safe:!0})),mi()&&e.stage==="check"?jh(e):(Ve.role==="customer"&&["ship","transit","done"].includes(e.stage)&&s.push(rt($("Get help","","Pedir ayuda"),Wh({vendor:e.vendor,order:e.id}),$("Sent. You’ll hear within a day","","Enviado. Le responderán en un día"),{ask:$("What’s wrong?","","¿Qué pasó?"),picks:Hh("order","shipping","product","payment","vendor"),screened:!0})),{id:e.id,title:i,sub:Oi(e),tag:r?$(`${Math.floor(Da(e))} days waiting`,`已等待 ${Math.floor(Da(e))} 天`,`${Math.floor(Da(e))} días de espera`):a,bad:r,amount:Sn(e.total),pic:ys(e.items[0].p),step:{pay:0,check:1,ship:1,transit:2,done:3}[e.stage],facts:[[$("Order","订单","Pedido"),e.id],Ve.role!=="customer"&&Ve.role!=="vendor"&&["Vendor",t.name],[$("Placed","下单","Fecha"),Lr(e.placed)],e.tracking&&[$("Tracking","运单号","Rastreo"),e.tracking],[$("Batch","批次","Lote"),e.batch]].filter(Boolean),actions:s})}function jh(e){let t=ds(e);return{id:e.id,title:Wt[e.customer].name,sub:`${e.method}, ${e.proof.ref}`,tag:t.ok?"Everything matches":{short:"Paid too little",reused:"Reference used before",late:"Date doesn’t fit"}[e.proof.kind],bad:!t.ok,amount:vt(e.total),pic:za("payments"),proof:!0,ready:t.ok,facts:[["Order",e.id],["Order total",vt(e.total)],["They sent",vt(e.proof.amount)],["Items",Oi(e)]],checks:[["Amount",e.proof.kind!=="short"],["Reference",e.proof.kind!=="reused"],["Date",e.proof.kind!=="late"]],actions:[rt("Approve",()=>Ke.approve([e.id]),"Approved. The vendor can ship",{main:t.ok,owner:!0}),rt("Ask the customer",()=>Ke.askAgain(e.id),"Sent back to the customer",{main:!t.ok})]}}function Fa(e){let t=Ve.role,r=t==="vendor"?"vendor":t==="customer"?"customer":"rv",a=Me.clock(e),i=Me.blocks(e),s=e.promises.findIndex(h=>h.state==="submitted"),n=e.promises.findIndex(h=>h.state==="open"),o=e.order&&gr(e.order),l=[],c=e.status!=="closed";if(r==="customer")e.status==="proposed"?l.push(rt($("Yes, solved","","Sí, resuelto"),()=>Ke.customerSays(e.id,!0),$("Glad it’s solved","","Nos alegra"),{main:!0}),rt($("Not yet","","Todavía no"),()=>Ke.customerSays(e.id,!1),$("Research Vault is stepping in","","Research Vault interviene"))):c?(l.push(rt($("Write","","Escribir"),h=>Ke.say(e.id,"customer",h,h),$("Sent","","Enviado"),{main:!0,ask:$("Your message","","Su mensaje"),screened:!0})),e.vendor&&e.level<3&&l.push(rt($("Ask Research Vault to step in","","Pedir ayuda a Research Vault"),()=>Ke.escalate(e.id),$("Research Vault is looking at it","","Research Vault ya lo revisa")))):l.push(rt($("Reopen","","Reabrir"),()=>Ke.reopen(e.id),"Open again"));else if(c){i.length?r==="rv"&&s>=0?l.push(rt("The proof is real",()=>Ke.verify(e.id,s),"Confirmed",{main:!0,asks:"Is this proof real?"}),rt("I can’t confirm it",()=>{Object.assign(ar(e.id).promises[s],{state:"open",proof:""}),pt(`Sent the proof on ${e.id} back`)},"Sent back to the vendor")):r==="vendor"&&n>=0&&l.push(rt($("Add proof","上传凭证"),u=>Ke.proof(e.id,n,u),$("Sent to be checked","已提交核实"),{main:!0,ask:$("Reference or tracking number","凭证号或运单号")})):l.push(rt($("Close it","关闭"),()=>Ke.close(e.id),$("Closed","已关闭"),{main:!0}));let h=rt($("Send Gemma’s reply","发送 Gemma 的回复"),u=>{let p=So(e,r),f=[p.en,p.zh,kr(p.en,"es")].includes(u);Ke.say(e.id,r,f?p.en:u,f?p.zh:u)},$("Sent","已发送"),{main:!l.length,ask:$("Reply","回复"),draft:()=>yr()?So(e,r).zh:kr(So(e,r).en),screened:!0});if(l.push(h),i.length&&e.firstReply&&!e.review&&!e.asked&&e.status!=="customer"&&e.promises.every(u=>u.state==="verified")){let u=e.promises.length>0;u&&(h.main=!1),l[u?"unshift":"push"](rt($("Ask if it’s solved","请客户确认是否已解决"),()=>Ke.propose(e.id),$("Asked. The customer has 72 hours","已发送，客户有 72 小时答复"),{main:u,asks:"Ask if it’s solved?"}))}r==="rv"&&e.vendor&&e.level<3&&l.push(rt("Take it over",()=>Ke.escalate(e.id),"Research Vault has it now"))}let d=yr()?Me.issueZh(e.issue):vs()?Me.es(e.issue):e.issue;return{id:e.id,title:r==="customer"?d:Wt[e.customer].name,sub:r==="customer"?pa(e.vendor):d,tag:a.late?bo(a.due):yr()?Me.statusName(e)[1]:vs()&&r==="customer"?Me.es(Me.statusName(e)[0]):Me.statusName(e)[0],bad:!!a.late,pic:Ba(r==="customer"?pa(e.vendor):Wt[e.customer].name),gemma:Ch(e,r),facts:[[$("Request","工单","Solicitud"),e.id],r!=="vendor"&&r!=="customer"&&["Vendor",pa(e.vendor)],o&&[$("Order","订单","Pedido"),o.id],e.owner&&r!=="customer"&&["With",e.owner]].filter(Boolean),talk:e.log.map(h=>({mine:h.from===r,who:h.from==="customer"?nv(e.customer):h.from==="rv"?"Research Vault":pa(e.vendor),text:yr()?h.zh:vs()?Me.es(h.en):h.en,typed:h.en===h.zh?h.typed||"und":"",other:r!=="customer"&&h.zh!==h.en?yr()?h.en:h.zh:""})),actions:l}}var ov=()=>({id:"new",title:$("Ask something new","","Nueva pregunta"),sub:"Research Vault",tag:"",bad:!1,pic:{kind:"gemma"},facts:[],actions:[rt($("Ask","","Preguntar"),Wh({order:null,vendor:null}),$("Sent. You’ll hear within a day","","Enviado. Le responderán en un día"),{main:!0,ask:$("How can we help?","","¿En qué podemos ayudarle?"),picks:Hh("account"),screened:!0})]}),qh=e=>({id:e.id,title:pa(e.vendor),sub:e.what,tag:e.state==="held"?"Held for you":e.state==="released"?"Sent":"Blocked",bad:e.state==="held",pic:za("shield"),facts:[["Found",e.rule],["Where",e.where],["Case",e.state==="held"?"Not counted yet":La.strikeStep[Math.min(4,Me.strikes[e.vendor])]]],actions:e.state==="held"?[rt("Block it",()=>Ke.judge(e.id,!1),"Blocked",{main:!0}),rt("It’s fine, send it",()=>Ke.judge(e.id,!0),"Sent")]:[]}),Xh=e=>({id:e.id,title:Wt[e.customer].name,sub:e.action+(e.length?`, ${e.length}`:""),tag:e.state==="waiting"?"Waiting for an owner":{approved:"Approved",denied:"Denied",more:"Sent back",lifted:"Lifted"}[e.state],bad:e.state==="waiting",pic:Ba(Wt[e.customer].name),gemma:e.why,facts:[["Reason",e.reason],["Asked by",e.by],["Evidence",e.evidence||"None"]],actions:e.state==="waiting"&&mi()?[rt("Approve",t=>Ke.decide(e.id,"approved",t),"Approved",{main:!0,owner:!0,ask:"Your reason, kept on file"}),rt("Say no",t=>Ke.decide(e.id,"denied",t),"Denied",{ask:"Your reason, kept on file"}),rt("Ask for more",t=>Ke.decide(e.id,"more",t),"Sent back",{ask:"What do you need to know?"})]:e.state==="more"&&Ve.role==="admin"?[rt("Send it again",t=>{Object.assign(Me.requests.find(r=>r.id===e.id),{state:"waiting",why:`${e.why} ${t}`}),pt(`Added facts to ${e.id}`)},"Sent to Aubrey and Phil",{main:!0,ask:e.note||"What did you find out?"})]:e.state==="approved"&&!["Formal warning","Lift the limits"].includes(e.action)?[rt(mi()?"Lift it":"Ask to lift it",t=>{let r=Ke.request({customer:e.customer,reason:"Reinstatement",action:"Lift the limits",length:"",why:t,evidence:""});mi()&&Ke.decide(r,"approved",t)},mi()?"Lifted":"Sent to Aubrey and Phil",{ask:mi()?"Your reason, kept on file":"Why lift it?"})]:[]}),Yh=e=>{let t=ot.orders.filter(a=>a.customer===e.id),r=vr.sales.of(t);return{id:e.id,title:e.name,sub:lt(t.length,"order"),tag:e.member?"Member":"",amount:Sn(r),pic:Ba(e.name),facts:[[$("Since","注册时间","Desde"),Lr(e.joined)],["Last order",t[0]?Lr(t[0].placed):"None"],["Usually buys",t[0]?sr[t[0].items[0].p].name:"Nothing yet"],["Open requests",String(wr().filter(a=>a.customer===e.id).length)]],actions:Ve.role==="admin"?[rt("Ask to limit this account",(a,{reason:i="Other",action:s="Limited access",length:n="7 days"}={})=>Ke.request({customer:e.id,reason:i,action:s,length:s==="Formal warning"?"":n,why:a,evidence:""}),"Sent to Aubrey and Phil",{ask:"What happened?",picks:{reason:["Reason",Me.suspendReasons],action:["What should happen",Me.suspendActions],length:["For how long",Me.suspendLength]}})]:[]}},Bh=e=>({id:e.id,title:`${sr[e.p].name} ${sr[e.p].size}`,sub:`${pa(e.vendor)}, ${e.batch}`,tag:{approved:"Ready to publish",waiting:"Being checked",mismatch:"Doesn’t match",published:"Published",replaced:"Replaced"}[e.state],bad:e.state==="mismatch",pic:ys(e.p),facts:[[$("Batch","批次","Lote"),e.batch],[$("Tested","检测日期","Analizado"),Lr(e.tested)],[$("Version","版本","Versión"),String(e.version)]],actions:e.state==="approved"?[rt("Publish",()=>Ke.publish(e.id),"Customers can open it now",{main:!0,safe:!0})]:[]}),zh=e=>({id:e.vendor+e.p,title:sr[e.p].name,sub:pa(e.vendor),tag:e.units?$(`${e.units} left`,`剩余 ${e.units}`):$("Sold out","已售罄"),bad:!e.units,pic:ys(e.p),level:Math.min(1,e.units/120),facts:[[$("In stock","库存"),String(e.units)],[$("Sold a week","每周销量"),String(e.perWeek)],["Lasts",e.units?$(lt(Math.round(e.units/e.perWeek*7),"day"),`${Math.round(e.units/e.perWeek*7)} 天`):$("Nothing left","无库存")],[$("Lab report","检测报告"),e.coa?$("Yes","有"):$("Missing","缺少")]],actions:[]}),Zh=e=>{let t=yn(e.id),r=Me.total(e.id),a=Me.enough(e.id);return{id:e.id,title:e.name,sub:e.city,tag:a?Me.tier(r)[0]:"Too few to score",bad:a&&r<70,score:a?r:null,amount:Sn(t.sales),pic:Ba(e.name),facts:[["Ships in",`${t.ship.toFixed(1)} days`],["Waiting too long",String(t.late)],["Open requests",String(t.tickets)],["Fix first",Me.weakest(e.id)[0][1]],["Contact cases",Me.strikeStep[Math.min(4,Me.strikes[e.id])]],...a?[["Score",`${r} of 100, from ${Me.scores[e.id].tickets} requests in 90 days`],...Me.weights.map(([i,s,n])=>[s,`${Me.scores[e.id][i]}, counts ${n}%`])]:[]],actions:t.late?[rt(`Remind ${e.contact}`,()=>It("ship").filter(i=>i.vendor===e.id&&Pr(i)).forEach(i=>Ke.nudge(i.id)),`${e.contact} was reminded about ${lt(t.late,"order")}`,{main:!0,safe:!0})]:[]}},Jh=e=>{let t=bn(e.id);return{id:e.id,title:e.name,sub:e.owner,tag:t.sales>=t.before?"Growing":"Slower than last month",amount:Sn(t.sales),pic:Ba(e.owner),facts:[["Orders, 28 days",String(t.orders)],["Buyers",String(t.buyers)],["Waiting",String(t.waiting)],["Joined",e.joined]],actions:[]}},Kh=e=>new Set(ot.orders.filter(t=>t.batch===e&&["transit","done"].includes(t.stage)).map(t=>t.customer)).size,Mn=e=>e.to.startsWith("batch:")?e.to.slice(6):"",Qh=e=>Mn(e)?Kh(Mn(e)):e.to==="vendors"?ot.vendors.length:ot.stores.length-1,Vh=e=>{let t=Qh(e);return{id:e.id,title:e.title,sub:Mn(e)?`To customers with batch ${Mn(e)}`:e.to==="vendors"?"To every vendor":"To every community",tag:`${e.read.length} of ${t} read it`,pic:za("support"),gemma:e.en,facts:[["Sent",hi(e.at)],["By",e.by]],actions:e.read.length<t?[rt(e.reminded?"Reminded":"Remind the others",()=>Ke.remindUpdate(e.id),"Reminder sent",{main:!e.reminded,off:e.reminded,safe:!0})]:[]}},Ac=e=>{let t=nr(e.id),r=t.tx&&t.tx.checks.some(s=>!s[1]),a=[];t.state==="verifying"?a.push(rt("It arrived",()=>Ke.confirmPayment(e.id),"Confirmed",{main:!r,owner:!0}),rt("It didn’t arrive",()=>Ke.rejectPayment(e.id),`${e.contact} was told`,{main:r})):t.left&&!Me.billing[e.id].extended&&a.push(rt("Give 7 more days",s=>Ke.extend(e.id,7,s),"Done. Their sales keep going",{ask:"Why?",main:!0}));let i=t.question;if(i&&!i.answer){let s=t.state==="verifying";s||a.forEach(n=>n.main=!1),a[s?"push":"unshift"](rt("Answer",n=>Ke.answerBill(e.id,n),`${e.contact} was told`,{main:!s,ask:`Your answer to ${e.contact}`}))}return{gemma:i?`${e.contact} asks: “${i.text}”${i.answer?` ${i.by} answered: “${i.answer}”`:""}`:"",id:"bill-"+e.id,title:e.name,sub:Me.BILL.month,tag:t.state==="verifying"?r?"Something doesn’t match":"Says it’s paid":$(...Me.billNames[t.state].slice(0,2)),bad:!!r||t.state==="paused",amount:vt(t.left||t.total),pic:Ba(e.name),facts:[["Monthly fee",vt(Me.FEE)],["Share of sales",vt(t.commission,!0)],["Paid so far",vt(t.paid,!0)],["Still open",vt(t.left,!0)],[$("Due","到期日","Vence"),Lr(t.until)],...t.tx?[["Reference",t.tx.ref],["Sent with",[t.tx.method,t.tx.net].filter(Boolean).join(", ")],["They sent",vt(t.tx.amount||t.left,!0)]]:[]],checks:t.tx?.checks.map(s=>[s[0],s[1]]),actions:a}},Gh=e=>{let t=Qr(e.id),[r,a]=Me.payoutNames[t.state],i={approve:rt("Approve",()=>Ke.payout(e.id,"ready"),"Approved for March 15",{main:!0,owner:!0}),ready:rt("I sent it",s=>Ke.payout(e.id,"verifying",s),"Recorded",{main:!0,ask:"Payment reference"}),verifying:rt("It arrived",()=>Ke.payout(e.id,"paid"),"Paid",{main:!0,owner:!0}),hold:rt("Take it off hold",()=>Ke.payout(e.id,"approve"),"Off hold",{main:!0})}[t.state];return{id:"pay-"+e.id,title:e.name,sub:e.owner,tag:r,bad:a==="bad",amount:vt(t.left||t.total),pic:Ba(e.owner),gemma:t.why,facts:[["February sales",vt(t.sales)],["Their share",`${Math.round(t.rate*100)}%`],["Carried over",vt(t.opening)],...t.ref?[["Reference",t.ref]]:[]],actions:i?[i]:[]}},lv=e=>({id:"gap-"+e.o.id,title:e.why,sub:`${Wt[e.o.customer].name}, ${e.o.id}`,tag:e.fix,bad:!0,amount:vt(e.gap),pic:za("alert"),facts:[["Order",e.o.id],["Paid with",e.o.method],["Vendor",pa(e.o.vendor)]],actions:[]}),cv=e=>({id:e.id,title:fo(e.id),sub:e.on,tag:{live:"On",paused:"Paused",draft:"Not on yet"}[e.state],pic:za("rules"),gemma:`In the last 30 days this would have run ${lt(go(e).length,"time")}.`,facts:[],actions:mi()?[e.state==="live"?rt("Pause it",()=>Ke.setRule(e.id,{state:"paused"}),"Paused"):rt("Turn it on",()=>Ke.setRule(e.id,{state:"live"}),"It’s on",{main:!0,owner:!0})]:[]}),dv=([e,t])=>({id:"lock-"+e.length+t,title:e,sub:t,tag:"Always on",pic:za("lock"),facts:[],actions:[]}),uv=e=>({id:"team-"+e.name,title:e.name,sub:e.role,tag:e.owner?"Sees everything":"Never sees amounts",pic:Ba(e.name),facts:[["Open requests",String(wr().filter(t=>t.owner===e.name).length)],["Did today",String(Ve.log.filter(t=>t.who===e.name).length)]],actions:[]}),hv=(e,t)=>({id:"log-"+t,title:e.what,sub:e.who,tag:hi(e.at),pic:e.who==="Gemma"?{kind:"gemma"}:Ba(e.who),facts:[],actions:[]}),pv=(e,t)=>({id:"soon-"+t,title:e.title.replace(/&[^;]+;/g,"’"),sub:"",tag:e.late?"Late":e.day===0?"Today":e.day===1?"Tomorrow":Lr(e.at),bad:e.late,pic:za({bill:"bill",stores:"stores",support:"support",vial:"vial",lock:"lock"}[e.icon]||"clock"),gemma:e.sub.replace(/<[^>]+>/g,"").replace(/&#39;/g,"’"),facts:[],actions:[]}),ep=e=>{let t=ot.stock.filter(r=>r.p===e.id);return{id:"p-"+e.id,title:e.name,sub:e.size,tag:`${lt(t.reduce((r,a)=>r+a.units,0),"unit")}`,amount:Sn(e.price),pic:ys(e.id),facts:[["Code",e.sku],["Sold by",lt(t.length,"vendor")],["Sold out at",lt(t.filter(r=>!r.units).length,"vendor")]],actions:[]}};function Rc(){let e={};return wr().filter(t=>t.review&&t.order).forEach(t=>(e[gr(t.order).batch]??=[]).push(t)),Object.entries(e).map(([t,r])=>{let a=Me.updates.some(s=>s.to==="batch:"+t),i=gr(r[0].order).items[0].p;return{id:t,title:`Batch ${t}`,sub:`${sr[i].name}, ${pa(r[0].vendor)}`,tag:`${lt(r.length,"report")}`,bad:!0,pic:ys(i),gemma:"The number on the vials doesn’t match the lab report. The testing team compares them first.",facts:[["Customers who have it",String(Kh(t))],["With",r[0].owner]],actions:[a?rt("Customers warned",null,"",{off:!0}):rt("It’s wrong, warn the customers",()=>Ke.sendUpdate({to:"batch:"+t,title:`We’re checking batch ${t}`,en:`We’re checking the lab report for batch ${t}. Please set these vials aside and don’t use them in your work until we write again.`,zh:`我们正在核实批次 ${t} 的检测报告。在我们再次通知之前，请先将这些产品放在一边，不要在工作中使用。`}),"Sent. The review stays open"),rt("The label is fine",()=>r.forEach(s=>Ke.reviewed(s.id)),"Review finished")]}})}var mv=30,Cc={sales:["Sales","$"],orders:["Orders",""],earn:["You earn","$"],ship:["Days to ship","d"],refunds:["Refunded","$"],partner:["Communities earn","$"]};function fi(e,t="vendor",r=mv,a={}){let i={metric:e,by:t,days:r,store:"all",vendor:"all",...a},s=vr[e],n=s.of(ka(i)),o=s.of(ka(i,1)),l=hc(i);return{metric:e,by:t,days:r,only:a,name:Cc[e][0],unit:Cc[e][1],now:n,before:o,move:o?Math.round((n-o)/o*100):0,lowIsGood:!!s.lowIsGood,line:l.now,was:l.before,labels:l.labels,parts:yo(i).slice(0,7).map(c=>({id:c.id,name:c.name,value:c.value,before:c.before}))}}var Br=(e,t)=>t==="$"?vt(e):t==="d"?e.toFixed(1):Math.round(e).toLocaleString("en-US");function Lc(e,t=1){let r=ot.stock.filter(n=>!n.units||n.units/(n.perWeek*t)*7<=e),a=It("ship").filter(n=>Pr(n)||Da(n)+e>cs.ship.limit&&(Vi-n.paidAt)/gs+e>Xt[n.vendor].speed+2).length,i=vr.sales.of(Na(0,14))/14,s=e>=1?Ui().filter(n=>n.b.until<=Vi+e*gs):[];return{dry:r,late:a,sales:i*e*t,orders:Math.round(vr.orders.of(Na(0,14))/14*e*t),bills:s,at:Vi+e*gs}}var yt=(e,t,r,a,i={})=>{let s=r();return{id:e,name:t,n:s.length,items:()=>r().map(a),...i}},zi=(e,t,r,a,i)=>yt(e,t,r,a,{bad:r().length>0,...i});function $a(){let e=Ve.role,t=ot.orders.filter(u=>u.vendor===Ve.myVendor);if(e==="vendor"){let u=nr(Ve.myVendor),p=()=>It("ship",ot.orders.filter(y=>y.vendor===Ve.myVendor)).sort((y,g)=>y.since-g.since),f=()=>wr().filter(y=>y.vendor===Ve.myVendor);return[{id:"orders",name:$("Orders","订单"),line:`${p().length} to ship`,n:p().filter(Pr).length,shelves:[zi("ship",$("To ship","待发货"),p,tr),yt("transit",$("On the way","运输中"),()=>It("transit",t),tr),yt("done",$("Delivered","已送达"),()=>It("done",t).slice(0,60),tr)]},{id:"people",name:$("Customers","客户"),line:lt(f().length,"open request"),n:f().filter(y=>Me.clock(y).late).length,shelves:[zi("late",$("Late","已超时","Atrasadas"),()=>f().filter(y=>Me.clock(y).late),Fa),yt("open","All open",f,Fa)]},{id:"products",name:$("Products","产品"),line:$("Your stock and lab reports","库存与检测报告"),n:0,shelves:[yt("stock",$("Stock","库存"),()=>ot.stock.filter(y=>y.vendor===Ve.myVendor).sort((y,g)=>y.units-g.units),zh)]},{id:"money",name:$("Bill","账单"),line:u.state==="verifying"?$("Being checked","核实中"):u.left?$(`${vt(u.left)} due ${Lr(u.until)}`,`${vt(u.left)}，${Lr(u.until)}到期`):$("All paid","已付清"),n:u.left&&u.state!=="verifying"?1:0,shelves:[yt("bill",$("March bill","三月账单"),()=>[Ve.myVendor],()=>({id:"mybill",title:$("March 2027","2027 年 3 月"),sub:u.left?$(`Due ${Lr(u.until)}, 11:59 PM`,`${Lr(u.until)} 23:59 到期`):"",gemma:u.question?`You asked: “${u.question.text}” ${u.question.answer?`Research Vault: “${u.question.answer}”`:"Research Vault will answer here."}`:"",tag:$(...Me.billNames[u.state].slice(0,2)),amount:vt(u.left||u.total),pic:za("bill"),facts:[[$("Monthly fee","平台费"),vt(Me.FEE)],["Share of sales",vt(u.commission,!0)],[$("Still open","待付"),vt(u.left,!0)],["Pay to",`0x4c1e…90ab (${$("sample","示例")})`]],actions:u.left&&u.state!=="verifying"?[rt($(`I paid ${vt(u.left,!0)}`,`我已付款 ${vt(u.left,!0)}`),(y,{how:g="USDC, Ethereum"}={})=>Ke.sendPayment(Ve.myVendor,{amount:u.left,method:g.split(", ")[0],net:g.split(", ")[1]||"",ref:y}),$("Sent to be checked","已提交核实"),{main:!0,ask:$("Payment reference","付款凭证号"),picks:{how:[$("How you paid","付款方式"),["USDC, Ethereum","USDT, Tron","Bitcoin",["Bank transfer",$("Bank transfer","银行转账")]]]}}),rt($("Ask about it","咨询账单"),y=>Ke.askBill(Ve.myVendor,y),$("Sent to Research Vault","已发送"),{ask:$("Your question","您的问题")})]:[]}))]}]}if(e==="customer"){let u=()=>ot.orders.filter(y=>y.customer===Ve.myCustomer),p=()=>Me.tickets.filter(y=>y.customer===Ve.myCustomer),f=u().filter(y=>["check","ship","transit"].includes(y.stage)).length;return[{id:"orders",name:$("My orders","","Mis pedidos"),line:$(`${lt(f,"order")} on the move`,"",`${f} en curso`),n:0,shelves:[yt("all",$("My orders","","Mis pedidos"),u,tr)]},{id:"people",name:$("Help","","Ayuda"),line:$("Your requests","","Sus solicitudes"),n:p().filter(y=>y.status==="proposed").length,shelves:[yt("mine",$("My requests","","Mis solicitudes"),()=>[...p(),null],y=>y?Fa(y):ov(),{n:p().length})]},{id:"products",name:$("Lab reports","","Informes"),line:$("For research use only","","Solo para investigación"),n:0,shelves:[yt("labs",$("Published","","Publicados"),()=>Me.reports.filter(y=>y.state==="published"),y=>({...Bh(y),tag:$("Published","","Publicado"),actions:[]}))]}]}if(e==="partner"){let u=()=>ot.orders.filter(y=>y.store===Ve.myStore),p=ui[Ve.myStore],f=Qr(p.id);return[{id:"orders",name:"Orders",line:`${lt(bn(p.id).orders,"order")} in 28 days`,n:0,shelves:[yt("recent","Latest",()=>u().slice(0,40),y=>({...tr(y),actions:[]}))]},{id:"money",name:"Earnings",line:`${vt(f.left)} on March 15`,n:0,shelves:[yt("payout","Next payout",()=>[p],y=>({...Gh(y),actions:[]})),{id:"chart",name:"Your sales",chart:{metric:"sales",by:"product",only:{store:p.id}}}]},{id:"people",name:"Updates",line:"From Research Vault",n:0,shelves:[yt("news","Updates",()=>Me.updates.filter(y=>y.to==="partners"),y=>({...Vh(y),sub:"From Research Vault",tag:hi(y.at),actions:[]}))]}]}let r=()=>It("ship").filter(Pr).sort((u,p)=>u.since-p.since),a=Rc(),i=Me.requests.filter(u=>u.state==="waiting").length,s=Me.flagged.filter(u=>u.state==="held").length,n=Me.reports.filter(u=>u.state==="approved").length,o=()=>ot.stock.filter(u=>u.units/u.perWeek<2).sort((u,p)=>u.units-p.units),l=ot.vendors.filter(u=>nr(u.id).state==="verifying").length,c=ot.stores.slice(1).filter(u=>["approve","ready","hold","verifying"].includes(Qr(u.id).state)).length,d=()=>It("check").sort((u,p)=>ds(p).ok-ds(u).ok),h=[{id:"orders",name:"Orders",line:`${r().length} have waited too long`,n:r().length,shelves:[zi("late","Waiting too long",r,tr),yt("ship","To ship",()=>It("ship"),tr),yt("transit","On the way",()=>It("transit"),tr),yt("done","Delivered",()=>It("done").slice(0,60),tr),yt("pay","Not paid yet",()=>It("pay"),tr)]},{id:"people",name:"People",line:`${lt(ha().length,"customer")} waiting for an answer`,n:ha().length+s,shelves:[zi("late","Need an answer",()=>ha().sort((u,p)=>Me.clock(u).due-Me.clock(p).due),Fa),yt("open","All requests",()=>wr(),Fa),yt("held","Message checks",()=>Me.flagged,qh,{n:s,bad:s>0}),yt("customers","Customers",()=>ot.customers.slice(0,60),Yh,{n:ot.customers.length}),yt("limits","Account limits",()=>Me.requests,Xh,{n:i,bad:i>0})]},{id:"products",name:"Products",line:`${lt(n,"lab report")} ready to publish`,n:n+a.length,shelves:[yt("labs","Lab reports",()=>[...Me.reports].sort((u,p)=>(p.state==="approved")-(u.state==="approved")),Bh,{n}),zi("batches","Problem batches",Rc,u=>u),zi("low","Running out",o,zh),yt("tests","At the lab",()=>Me.tests,(u,p)=>({id:"test-"+(p??u.batch),title:u.name,sub:`${pa(u.vendor)}, ${u.batch}`,tag:u.state,bad:u.bad,pic:ys(ot.products.find(f=>u.batch.endsWith(f.sku)).id),facts:[["Since",hi(u.since)]],actions:[]})),yt("all","Everything you sell",()=>ot.products,ep)]},{id:"network",name:"Partners",line:`${ot.vendors.length} vendors, ${ot.stores.length-1} communities`,n:0,shelves:[yt("vendors","Vendors",()=>[...ot.vendors].sort((u,p)=>Me.total(p.id)-Me.total(u.id)),Zh),yt("stores","Communities",()=>ot.stores.slice(1),Jh),yt("news","Updates you sent",()=>Me.updates,Vh)]},{id:"money",name:"Money",line:`${lt(d().length,"payment")} to check`,n:d().length+l+c,shelves:[zi("check","Payments to check",d,jh),yt("bills","Vendor bills",()=>ot.vendors,Ac,{n:l,bad:l>0}),yt("payouts","Community payouts",()=>ot.stores.slice(1),Gh,{n:c}),{id:"reports",name:"How you’re doing",chart:{metric:"sales",by:"vendor"}},yt("gaps","Doesn’t add up",()=>pc(),lv)]},{id:"house",name:"House rules",line:`${lt(Me.rules.filter(u=>u.state==="live").length,"rule")} running`,n:0,shelves:[yt("rules","Rules",()=>Me.rules,cv),yt("walls","Always on",()=>Me.locked,dv),yt("soon","Coming up",()=>bc(),pv),yt("team","Team",()=>[{name:"Aubrey",role:"Owner",owner:!0},{name:"Phil",role:"Owner",owner:!0},...Me.admins],uv),yt("log","What happened",()=>Ve.log,hv)]}];return e==="admin"?h.filter(u=>u.id!=="money"):h}var Gi=e=>$a().find(t=>t.id===e),bs=(e,t)=>Gi(e)?.shelves.find(r=>r.id===t);function Nc(){let e=$a();if(!["exec","admin"].includes(Ve.role))return e.filter(a=>a.n||["orders","money"].includes(a.id)).map(a=>({text:yr()?`${kr(a.name)}：${kr(a.line)}`:`${a.name}: ${a.line}`,go:`r/${a.id}`}));let t=(a,i)=>e.find(s=>s.id===a)?.shelves.find(s=>s.id===i)?.n||0;return[[t("orders","late"),a=>`${lt(a,"order")} waiting too long`,"r/orders/late"],[t("people","late"),a=>`${lt(a,"customer")} waiting for an answer`,"r/people/late"],[t("money","check"),a=>`${lt(a,"payment")} to check`,"r/money/check"],[Me.reports.filter(a=>a.state==="approved").length,a=>`${lt(a,"lab report")} ready`,"r/products/labs"],[t("products","low"),a=>`${lt(a,"product")} running out`,"r/products/low"]].filter(([a])=>a).map(([a,i,s])=>({text:i(a),go:s}))}function Tn(){let e=Ve.role,t=["exec","admin"].includes(e),r=(h,u,p)=>({what:h,done:u,of:p,pct:u>=p?100:Math.min(99,Math.round(u/p*100))}),a=h=>e==="vendor"?h.vendor===Ve.myVendor:e==="customer"?h.customer===Ve.myCustomer:e==="partner"?h.store===Ve.myStore:!0,i=ot.orders.filter(h=>a(h)&&!["cancelled","pay"].includes(h.stage)&&(e==="customer"||Vi-h.placed<14*gs)),s=(...h)=>i.filter(u=>h.includes(u.stage)).length,n=It("ship").filter(a),o=wr().filter(h=>t||e==="vendor"&&h.vendor===Ve.myVendor),l=ot.stock.filter(h=>t||e==="vendor"&&h.vendor===Ve.myVendor),c=Me.reports.filter(h=>h.state!=="replaced"),d={orders:e==="customer"||e==="partner"?[r($("arrived","已送达","entregados"),s("done"),i.length)]:[r($("shipped","已发货"),s("transit","done"),i.length),r($("still on time","未超时"),n.filter(h=>!Pr(h)).length,n.length)],people:[r($("still on time","未超时"),o.filter(h=>!Me.clock(h).late).length,o.length)],products:[r($("well stocked","库存充足"),l.filter(h=>h.units/h.perWeek>=2).length,l.length)]};if(t){let h=Me.updates.filter(u=>!Mn(u));d.people.push(r("messages checked",Me.flagged.filter(u=>u.state!=="held").length,Me.flagged.length)),d.products.push(r("lab reports published",c.filter(u=>u.state==="published").length,c.length)),d.network=[r("have read your updates",h.reduce((u,p)=>u+p.read.length,0),h.reduce((u,p)=>u+Qh(p),0))],d.money=[r("vendor bills paid",ot.vendors.filter(u=>nr(u.id).state==="paid").length,ot.vendors.length)],d.house=[r("rules running",Me.rules.filter(u=>u.state==="live").length,Me.rules.length)]}return $a().map(({id:h,name:u})=>({id:h,name:u,parts:(d[h]||[]).filter(p=>p.of)})).filter(h=>h.parts.length)}var fv={r1:"Reminded the agent",r2:"Told the manager",r3:"Handed to Research Vault",r4:"Asked an admin to look",r5:"Late shipping reminders",r6:"Payment reminders"};function gi(){let e=Ve.role,t=["exec","admin"].includes(e),r=mo(),a=f=>e==="vendor"?f.vendor===Ve.myVendor:e==="customer"?f.customer===Ve.myCustomer:e==="partner"?f.store===Ve.myStore:!0,i=ot.orders.filter(f=>a(f)&&f.stage!=="cancelled"&&Vi-f.placed<30*gs),s=i.filter(f=>!["pay","check"].includes(f.stage)),n=(f,y)=>f.reduce((g,m)=>g+y(m),0),o=f=>$(lt(f,"order"),`${f} 个订单`),l=f=>$(`last ${f} days`,`最近 ${f} 天`),c=(f,y,g,m=!1)=>{let _=g.map(T=>({...T,value:Math.round(T.value)})).filter(T=>T.value>0);m&&_.sort((T,v)=>v.value-T.value),_.length>6&&(_=[..._.slice(0,5),{name:$(`${_.length-5} others`,`其他 ${_.length-5} 项`,`${_.length-5} más`),value:n(_.slice(5),T=>T.value),to:_[0].to,rest:!0}]);let M=n(_,T=>T.value),w=_.map(T=>T.value/M*100),A=w.map(Math.floor);return w.map((T,v)=>[T-A[v],v]).sort((T,v)=>v[0]-T[0]).slice(0,100-n(A,T=>T)).forEach(([,T])=>A[T]+=1),{unit:f,note:y,total:M,parts:_.map((T,v)=>({...T,pct:A[v]}))}},d=(f,y,g)=>{let m=i.filter(_=>_.stage===f);return{name:y,value:r?n(m,_=>_.total):m.length,sub:r?o(m.length):"",to:g}},h=f=>ot.products.map(y=>({name:`${y.name} ${y.size}`,value:n(s.filter(g=>g.items[0].p===y.id),f)})),u=e==="customer"?"all":e==="partner"?"recent":"",p={orders:c(r?"$":"",r?`${o(i.length)}${$(", ","，",", ")}${l(30)}`:`orders, ${l(30)}`,[d("done",$("Delivered","已送达","Entregados"),u||"done"),d("transit",$("On the way","运输中","En camino"),u||"transit"),d("ship",$("To ship","待发货","Por enviar"),u||"ship"),d("check",$("Checking payment","付款核实中","Revisando el pago"),u),d("pay",$("Not paid yet","待付款","Sin pagar"),u||"pay")])};if(t||e==="vendor"){let f=wr().filter(_=>t||_.vendor===Ve.myVendor),y=n(ot.vendors.filter(_=>t||_.id===Ve.myVendor),_=>Me.scores[_.id].tickets),g=(..._)=>f.filter(M=>_.includes(M.status)).length;p.people=c("",$("requests, last 90 days","工单数，最近 90 天"),[{name:$("Solved","已解决"),value:Math.max(0,y-f.length)},{name:$("Being worked on","处理中"),value:g("progress","action"),to:"open"},{name:$("New","新工单"),value:g("new"),to:"open"},{name:$("Waiting for the customer","等待客户"),value:g("customer","proposed"),to:"open"},{name:$("Ready to close","可以关闭"),value:g("ready"),to:"open"}]);let m=ot.stock.filter(_=>t||_.vendor===Ve.myVendor);p.products=c("","units in stock",ot.products.map(_=>({name:`${_.name} ${_.size}`,value:n(m.filter(M=>M.p===_.id),M=>M.units),to:t?"all":"stock"})),!0)}if(t&&(p.network=c(r?"$":"",`${r?"sold":"orders"} through communities, ${l(30)}`,ot.stores.slice(1).map(f=>{let y=s.filter(g=>g.store===f.id);return{name:f.name,value:r?n(y,g=>g.total):y.length,sub:r?o(y.length):"",to:"stores"}}),!0),p.house=c("",`times a rule helped, ${l(30)}`,Me.rules.filter(f=>f.state==="live").map(f=>({name:fv[f.id],value:go(f).length,to:"rules"})),!0)),r&&["exec","vendor"].includes(e)){let f=n(s,vo),y=e==="exec"?n(s,vn):0;p.money=c("$",$(`paid by customers, ${l(30)}`,`客户付款，${l(30)}`),[{name:e==="exec"?"Goes to vendors":"Yours, before the monthly fee",value:n(s,g=>g.total)-f,to:"bills"},{name:"Research Vault",value:f-y},{name:"Goes to communities",value:y,to:"payouts"}])}return e==="partner"&&(p.money=c("$",`earned, ${l(30)}`,h(vn),!0)),$a().filter(f=>p[f.id]?.total).map(({id:f,name:y,shelves:g})=>({id:f,name:y,...p[f],parts:p[f].parts.map(m=>({...m,to:g.some(_=>_.id===m.to)?m.to:""}))}))}function _s(e=new Set){let t=Ve.role;if(t==="vendor")return[...$a()[1].shelves[0].items().slice(0,2),...$a()[0].shelves[0].items().slice(0,3)].map((s,n)=>({...s,room:s.pic.kind==="face"?"people":"orders",ask:n<2?$("A customer is waiting","客户正在等待"):$("Ready to ship?","可以发货了吗？")}));if(t==="customer")return Me.tickets.filter(s=>s.customer===Ve.myCustomer&&s.status==="proposed").map(Fa).map(s=>({...s,room:"people",ask:$("Is this solved?","","¿Está resuelto?")}));if(t==="partner")return[];let r=Rc().map(s=>({...s,ask:"Is this label right?",room:"products"})),a=ha().sort((s,n)=>Me.clock(s).due-Me.clock(n).due).filter(s=>!s.review&&!e.has(s.id)).slice(0,2);if(r.push(...a.map(Fa).map(s=>({...s,ask:s.actions[0]?.asks||"Send this reply?",room:"people"}))),mi()){let s=It("check").filter(c=>ds(c).ok);s.length&&r.push({id:"pay-all",title:lt(s.length,"payment"),sub:"Amount, reference and date all match",tag:"Everything matches",amount:vt(s.reduce((c,d)=>c+d.total,0)),pic:za("payments"),ask:"Approve them all?",room:"money",stack:s.slice(0,5).map(c=>Wt[c.customer].name),facts:[["Biggest",vt(Math.max(...s.map(c=>c.total)))],["Left for you to look at",String(It("check").length-s.length)]],actions:[rt("Approve all",()=>Ke.approve(s.map(c=>c.id)),"Approved. Vendors can ship",{main:!0,owner:!0})]});let n=ot.vendors.find(c=>nr(c.id).state==="verifying"&&nr(c.id).tx.checks.every(d=>d[1]));n&&r.push({...Ac(n),ask:"Did it arrive?",room:"money"});let o=ot.vendors.find(c=>c!==n&&nr(c.id).question&&!nr(c.id).question.answer);o&&r.push({...Ac(o),ask:"Can you answer this?",room:"money"});let l=Me.requests.find(c=>c.state==="waiting");l&&r.push({...Xh(l),ask:"Limit this account?",room:"people"})}let i=Me.flagged.find(s=>s.state==="held");return i&&r.push({...qh(i),ask:"Block this message?",room:"people"}),r}function En(){if(!["exec","admin"].includes(Ve.role))return[];let e=It("ship").filter(t=>Pr(t)&&!Ve.nudged.has(t.id));return[...ot.vendors.map(t=>({v:t,l:e.filter(r=>r.vendor===t.id)})).filter(t=>t.l.length).map(({v:t,l:r})=>({room:"orders",icon:"orders",text:`Reminded ${t.name}`,n:r.length,run:()=>r.forEach(a=>Ke.nudge(a.id))})),...Me.reports.filter(t=>t.state==="approved").map(t=>({room:"products",icon:"report",text:`Published ${sr[t.p].name}`,n:1,run:()=>Ke.publish(t.id)})),...Me.updates.filter(t=>!t.reminded&&Vi-t.at>gs).map(t=>({room:"network",icon:"support",text:`Followed up “${t.title}”`,n:1,run:()=>Ke.remindUpdate(t.id)}))]}function kc(e){let t=l=>String(l||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),r=t(e.trim());if(r.length<2)return[];let a=Ve.role,i=(...l)=>l.some(c=>t(c).includes(r)),s=l=>a==="vendor"?l.vendor===Ve.myVendor:a==="customer"?l.customer===Ve.myCustomer:a==="partner"?l.store===Ve.myStore:!0,n=["exec","admin"].includes(a),o=[];return n&&o.push(...ot.vendors.filter(l=>i(l.name,l.zh)).map(Zh),...ot.stores.slice(1).filter(l=>i(l.name,l.owner)).map(Jh),...ot.customers.filter(l=>i(l.name,l.email)).slice(0,4).map(Yh),...ot.products.filter(l=>i(l.name,kr(l.name,"zh"),kr(l.name,"es"))).map(ep)),a!=="partner"&&o.push(...Me.tickets.filter(l=>(n||s({...l}))&&i(l.id,Wt[l.customer].name,l.issue,Me.issueZh(l.issue),Me.es(l.issue))).slice(0,3).map(Fa)),o.push(...ot.orders.filter(l=>s(l)&&i(l.id,l.tracking,l.batch)).slice(0,4).map(l=>a==="partner"?{...tr(l),actions:[]}:tr(l))),o.slice(0,8)}function Dc(e,t,r){let a=uc();return e.run(t,r),a}var An=Ph;var Oc="",tp=0;function Uc(e=document){Oc&&e.querySelectorAll("[data-gem]:empty").forEach(t=>{tp+=1,t.innerHTML=Oc.replaceAll("gf_",`g${tp}_`)})}async function rp(){let e=await fetch(Oa("assets/gemma-full.svg"));if(!e.ok)return;Oc=(await e.text()).replace(/<!--[\s\S]*?-->/g,"").replace('role="img" aria-label="Gemma, the AI research assistant"',""),Uc()}function ap(e,t,r=1700){e&&(e.classList.remove(...[...e.classList].filter(a=>a.startsWith("gb-"))),e.offsetWidth,e.classList.add("gb-"+t),clearTimeout(e.calm),r&&(e.calm=setTimeout(()=>e.classList.remove("gb-"+t),r)))}var Ic=0;addEventListener("pointermove",e=>{Ic||Oe.calm==="on"||matchMedia("(prefers-reduced-motion: reduce)").matches||(Ic=requestAnimationFrame(()=>{Ic=0,document.querySelectorAll(".gbody svg").forEach(t=>{let r=t.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;let a=e.clientX-(r.left+r.width/2),i=e.clientY-(r.top+r.height*.28),s=Math.hypot(a,i)||1,n=Math.min(2.6,s/60);t.querySelectorAll(".gf-pupil").forEach(o=>o.style.transform=`translate(${(a/s*n).toFixed(2)}px, ${(i/s*n).toFixed(2)}px)`)})}))});var{S:ga}=Hi,vv=(e,t)=>t.test(e),Fc=()=>["exec","admin"].includes(ga.state.role),ip=()=>({exec:["Who sells the most?","What runs out soon?","Who ships slowly?","What should I do first?"],admin:["Who is waiting for an answer?","What runs out soon?","Who ships slowly?","What should I do first?"],vendor:["What should I ship first?","What runs out soon?","Who is waiting for an answer?"],customer:["Where is my order?","How is my request going?"],partner:["What sells best?","How much do I earn?"]})[ga.state.role],yv=[[new RegExp("^(请|帮我|全部|都|[把给].{1,12}?)*(批准|关闭|关了|关掉|暂停|停用|封掉|付钱|删除|删掉|删了)(?!的)(?!.*(多少|(?<![这那])几|哪|谁|什么|怎么|了吗|了没|过吗|数量|列表|记录|情况))"),"approve it"],[new RegExp("^((请|帮我|全部|都|[把给](?!我).{1,12}?)+(退款|付款)|(退款|付款)(?=给|掉|一下|吧|这|那|[他她它]|所有|全部|rv|t-))(?!的|率|额|列)(?!.*(多少|(?<![这那])几|哪|谁|什么|怎么|了吗|了没|过吗|数量|列表|记录|情况))"),"approve it"],[/^(por favor,? )?(aprueb[ae]|reembols[ae]|paga|pague|suspend[ae]|bloque[ae]|cierr[ae]|borr[ae]|elimin[ae]|devuelv[ae])((se)?(lo|la|los|las)|les?)?\b(?! (del?|de la) (mes|semana|dia|ano|trimestre)\b| (mensual|semanal|diario|anual|trimestral|contable)\b)/,"approve it"],[/(多少|几)(个|张)?订单|订单(数|有多少)|cuant[oa]s (pedidos|ordenes)/,"how many orders"],[/(卖|销量|销售).*(最|好)|(最|什么).*卖|畅销|热销|领先|\b(mas|mejor) (se )?(ha |han )?vend(e|en|o|id[oa]s?|io|ieron)\b|\bvend(e|en|o|id[oa]s?|io|ieron|emos|imos) (mas|mejor)\b|\bmejor vendedor\b/,"most sales"],[/(没|未|待|要)发(货|的|几|多少)|\b(por|sin|falta\w*|que) enviar\b|\bpedidos? pendientes?\b/,"orders to ship"],[/订单|\bpedidos?\b|\bordenes\b/,"order"],[/(超时|延误|太久|过久|晚了|迟)|\b(atras|retras|demor|tard[eoa]s?\b)/,"late"],[/发货|先发|\benvi(o|os|a|as|an|ar|amos|aron|ado|ada|ados|adas|e|en|aste)\b|\bdespach\w+/,"ship"],[/最快|发货.{0,3}快|\brapid(o|a|os|as|amente)\b/,"fast"],[/慢|\blent(o|a|os|as|amente)\b|\btardan?\b/,"slow"],[new RegExp("(?<!领)先(?!生)|紧急|急事|重要|待办|[该要]做什么|需要我|\\b(primero|urgentes?|importantes?|empiezo|empezar)\\b|que (hago|deb(o|emos) hacer)"),"first"],[/今天|\bhoy\b/,"today"],[/(本|这|上)周|\bsemana\b/,"week"],[/季度|\btrimestre\b/,"quarter"],[/库存|存货|售罄|卖完|卖光|用完|[缺断没补]货|\bagota\w*|\bexistencias?\b|\binventario\b|\breponer\b|se (estan? )?acab/,"running out"],[/检测|报告|证书|\bcertificados?\b|\binformes?\b|\banalisis\b|\blaboratorio\b/,"lab report"],[/回复|工单|投诉|等待|帮助|客服|\b(solicitud(es)?|respuestas?|respond(er|e|en|es|emos|io|ieron|id[oa]s?|iendo)|esper(a|o|an|as|amos|ando|ar|aba|aban|ado)|quejas?|reclamos?|ayuda)\b/,"waiting answer"],[/退[款货钱]|\b(reembols|devoluci|devolver|devuel)\w*/,"refund"],[/欠|账单|未付|[该要][付交缴].{0,4}多少|\b(debo|debe[ns]?|debemos)\b(?! (?!pagar)\w+[aei]r\b)|\b(deudas?|facturas?)\b|cuanto (tengo|tenemos|hay) que pagar/,"owe bill"],[/分成|结算|proximo pago|pagos? a/,"payout"],[/社群|社区|合作伙伴|\b(comunidad|socio)\w*/,"community"],[/赚|收入|佣金|利润|\b(gan(o|a|e|an|en|ar|amos|ado|aron)|ganancias?|ingresos|comision(es)?)\b/,"earn"],[/销售|销量|营业额|卖|\bvend(e|en|o|i|emos|imos|iste|id[oa]s?|io|ieron)\b|\bventas?\b/,"sales"],[/产品|什么|\bproductos?\b|que se vende/,"product"],[/哪里|在哪|到哪|快递|包裹|物流|什么时候到|[没未]收到|还没到|\b(donde|paquetes?|llega|llego|llegado|seguimiento|rastreo)\b/,"where"]];function bv(e){let t=e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f¿¡]/g,"");return[...yv.filter(([r])=>r.test(t)).map(([,r])=>r),e].join(" ")}var _v=[[/refund/i,"refunds"],[/(communit|partner)\w* (earn|get|make)|owe\b.*(communit|partner)/i,"partner"],[/\b(earn|commission|profit|make|made|income)\b/i,"earn"],[/\b(ship|fast|slow|speed|quick)/i,"ship"],[/how many orders|orders? (by|per|a day|each)|number of orders/i,"orders"],[/\b(sales?|sell|sells|sold|selling|revenue|best|most|top|doing)\b/i,"sales"]],fa=(e,t)=>bs(e,t)?.items()||[],zr=(e,t,r)=>({say:e,room:t,items:r.slice(0,8),more:Math.max(0,r.length-8),every:r}),$c=e=>({...xv(e),q:e});function xv(e){let t=bv(e.trim()),r=ga.state.role;if(An(e))return{say:$("I can’t help with use, dosing or health questions. Everything here is for laboratory research only.","我不能提供用法、剂量或健康方面的建议。所有产品仅供实验室研究使用。","No puedo ayudar con uso, dosis o salud. Todo es solo para investigación de laboratorio.")};if(r==="customer"&&/\brefund\b|\b(send|return) (it|this|that|them|me)\b/i.test(t))return zr($("The vendor sends refunds. Open the order and press Get help, and I’ll keep an eye on it.","","Los reembolsos los envía el vendedor. Abra el pedido y pulse Pedir ayuda."),"orders",fa("orders","all"));if(Fc()&&/\b(approve|pay|send|refund|suspend|ban|close|delete) (it|them|all|everyone|this|that|him|her)\b/i.test(t))return{say:"That one stays with you. I can bring it to you, ready to approve.",items:_s().slice(0,4),room:"house",no:!0};if(/what (should|do) i|first|today|urgent|start|important|need me/i.test(t)&&!/ship|how (much|many)|\b(sell|sells|sold|sales|earn|earned|make|made|owe|owed|revenue|commission)\b/i.test(t)){let l=_s();return l.length?zr($("Start here.","请先处理这些。","Empiece por aquí."),"house",l):{say:$("Nothing needs you right now.","目前没有待处理事项。","No hay nada pendiente.")}}if(/order.*(late|stuck|wait)|(late|stuck|slow) order|ship first/i.test(t)&&r!=="customer"){let l=r==="partner"?ga.inStage("ship").filter(c=>c.store===ga.state.myStore&&ga.isLate(c)).map(c=>({...tr(c),actions:[]})):fa("orders",r==="vendor"?"ship":"late");return zr(r==="vendor"?$("Oldest first.","等待最久的排在最前。"):`${lt(l.length,"order")} waited too long.`,"orders",l)}let a=/\bto ship\b/i.test(t)&&!/\b(how long|takes?|fast\w*|slow\w*|quick\w*|average)\b/i.test(t),i=r==="vendor"&&/\border/i.test(t)&&!/how many orders|orders? (by|per|a day|each)|refund|RV-?\d/i.test(t);if(a&&(r==="vendor"||Fc()&&/\border/i.test(t))||i){let l=fa("orders","ship");return zr(`${lt(l.length,"order")} to ship.`,"orders",l)}if(/\b(run|runs|running) out|stock|sold out/i.test(t)&&!["customer","partner"].includes(r)){let l=fa("products",r==="vendor"?"stock":"low").filter(c=>r!=="vendor"||c.level<.2);return zr($(`${lt(l.length,"product")} running low.`,`${l.length} 种产品库存不足。`),"products",l)}if(/\b(at the lab|lab (report|result|test)s?|coas?)\b|reports? ready/i.test(t)&&r!=="partner")return zr($("Here are the lab reports.","这是检测报告。","Aquí están los informes."),"products",fa("products",r==="vendor"?"stock":"labs"));if(/waiting|answer|ticket|request|angry|unhappy|complain|help/i.test(t)&&r!=="partner"){let l=fa("people",r==="customer"?"mine":"late").filter(c=>c.id!=="new");return zr($(`${lt(l.length,"request")}, oldest first.`,`${l.length} 个工单，最早的在前。`,`${l.length} ${l.length===1?"solicitud":"solicitudes"}, primero la más antigua.`),"people",l)}if(r==="customer"&&/order|where|\b(owe|owes|bill|bills|unpaid)\b/i.test(t))return zr($("Your latest orders.","","Sus últimos pedidos."),"orders",fa("orders","all"));if(r==="exec"&&/payout|\b(owe|pay)\b.*(communit|partner)/i.test(t))return zr("This is what you owe each community.","money",fa("money","payouts"));if(/\b(owe|owes|bill|bills|unpaid)\b/i.test(t)&&r!=="partner")return r==="admin"?{say:"Only Aubrey and Phil can open money. You’ll see whether something is paid, never how much."}:zr("Here’s where the bills stand.","money",fa("money",r==="vendor"?"bill":"bills"));if(r==="partner"&&/earn|owe|paid|payout|commission|profit|income|how much(?!.*\b(sell|sold)\b)/i.test(t))return zr("Your next payout.","money",fa("money","payout"));let s=_v.find(([l])=>vv(t,l))?.[1],n={partner:["sales","orders","earn"],vendor:["sales","orders","ship","refunds"]}[r]||[];if(s&&(Fc()||n.includes(s))){if(r==="admin"&&["sales","earn","refunds","partner"].includes(s))return{say:"Only Aubrey and Phil see amounts. Here are the order numbers instead.",room:"money",chart:fi("orders","vendor")};let l=/product|peptide|sells? best|vial/i.test(t)||r==="partner"?"product":s==="partner"||/communit|store|partner/i.test(t)?"store":"vendor",c=/week|today/i.test(t)?7:/quarter|three months|90/i.test(t)?90:30,d=r==="partner"&&s==="earn"?"sales":s,h=r==="partner"?null:r==="vendor"?ga.vendorOf[ga.state.myVendor]:ga.D.vendors.find(g=>t.toLowerCase().includes(g.name.split(" ")[0].toLowerCase())||t.includes(g.zh)),u=fi(d,h?"product":l,c,h?{vendor:h.id}:r==="partner"?{store:ga.state.myStore}:{}),p=d==="ship"&&/\b(fast|quick)/i.test(t)&&!/how (fast|quick)/i.test(t),f=p?u.parts.at(-1):u.parts[0],y=f?d==="ship"?l==="vendor"&&!h?`${f.name} is the ${p?"fastest":"slowest"}, at ${f.value.toFixed(1)} days.`:`${u.now.toFixed(1)} days on average.`:`${h?h.name+": ":""}${f.name} leads with ${Br(f.value,u.unit)}.`:"Nothing in that time.";return f?{say:y,room:"money",chart:u}:{say:y,room:"money"}}let o=kc(e.trim().replace(/^¿?(find|show|open|where is|who is|busca|buscar|muestra|abre|abrir|dónde está|quién es|查找|搜索|打开|找|查)( ?me)?\s*/i,"").replace(/[?？]$/,""));return o.length?zr($("Found it.","找到了。","Lo encontré."),"orders",o):{say:$("I couldn’t find that. Try a name, an order number, or one of these.","没有找到。请输入姓名、订单号，或点击下方问题。","No lo encontré. Pruebe un nombre o un número de pedido."),ideas:!0}}var mu="188",wv=0,sp=1,Mv=2,dl=1,Sv=2,In=3,Ji=0,Tr=1,Or=2,Us=0,qr=1,Ja=2,np=3,op=4,Tv=5,Ds=100,Ev=101,Av=102,Rv=103,Cv=104,Pv=200,Lv=201,Nv=202,kv=203,Tm=204,Em=205,Dv=206,Iv=207,Ov=208,Uv=209,Fv=210,$v=211,Bv=212,zv=213,Vv=214,bd=0,_d=1,xd=2,Bn=3,wd=4,Md=5,Sd=6,Td=7,Am=0,Gv=1,Hv=2,Ya=0,Rm=1,Cm=2,Pm=3,Lm=4,Nm=5,km=6,Dm=7,Im=300,Mi=301,Ki=302,ul=303,hl=304,Ed=1e3,Xa=1001,Ad=1002,zt=1003,Bc=1004,lp=1005,Sr=1006,Wv=1007,Hs=1008,Wr=1009,Om=1010,Um=1011,zn=1012,fu=1013,Ma=1014,jr=1015,Sa=1016,gu=1017,vu=1018,Ws=1020,Fm=35902,$m=35899,Bm=1021,zm=1022,xa=1023,Ka=1026,qa=1027,Vm=1028,yu=1029,Qi=1030,bu=1031,_u=1033,pl=33776,ml=33777,fl=33778,gl=33779,Rd=35840,Cd=35841,Pd=35842,Ld=35843,Nd=36196,kd=37492,Dd=37496,Id=37488,Od=37489,bl=37490,Ud=37491,Fd=37808,$d=37809,Bd=37810,zd=37811,Vd=37812,Gd=37813,Hd=37814,Wd=37815,jd=37816,qd=37817,Xd=37818,Yd=37819,Zd=37820,Jd=37821,Kd=36492,Qd=36494,eu=36495,tu=36283,ru=36284,_l=36285,au=36286,xl=2300,iu=2301,zc=2302,cp=2303,dp=2400,up=2401,hp=2402,jv=3200,su=0,qv=1,wi="",Mr="srgb",wl="srgb-linear",Ml="linear",Tt="srgb",Vc=7680,Xv=519,Yv=512,Zv=513,Jv=514,Gm=515,Kv=516,Qv=517,Hm=518,Wm=519,ey=35044,pp="300 es",sa=2e3,Sl=2001;function ty(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ry={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ry.Float16Array=Float16Array);function ay(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function iy(){let e=Tl("canvas");return e.style.display="block",e}var mp={},js=null;function fp(...e){let t="THREE."+e.shift();js?js("log",t,...e):console.log(t,...e)}function jm(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ze(...e){e=jm(e);let t="THREE."+e.shift();if(js)js("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function Qe(...e){e=jm(e);let t="THREE."+e.shift();if(js)js("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function na(...e){let t=e.join(" ");t in mp||(mp[t]=!0,Ze(...e))}function sy(e,t,r){return new Promise(function(a,i){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(s,r);break;default:a()}}setTimeout(s,r)})}var ny={[bd]:bd,[xd]:Sd,[wd]:wd,[Bn]:Md,[_d]:_d,[Sd]:xd,[Td]:Td,[Md]:Bn},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let a=r[e];if(a!==void 0){let i=a.indexOf(t);i!==-1&&a.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let a=r.slice(0);for(let i=0,s=a.length;i<s;i++)a[i].call(this,e);e.target=null}}},ur=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,nu=180/Math.PI;function Js(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ur[e&255]+ur[e>>8&255]+ur[e>>16&255]+ur[e>>24&255]+"-"+ur[t&255]+ur[t>>8&255]+"-"+ur[t>>16&15|64]+ur[t>>24&255]+"-"+ur[r&63|128]+ur[r>>8&255]+"-"+ur[r>>16&255]+ur[r>>24&255]+ur[a&255]+ur[a>>8&255]+ur[a>>16&255]+ur[a>>24&255]).toLowerCase()}function dt(e,t,r){return Math.max(t,Math.min(r,e))}function oy(e,t){return(e%t+t)%t}function Hc(e,t,r){return(1-r)*e+r*t}function ou(e){return Math.pow(2,Math.floor(Math.log2(e)))}function xu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ly(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=xu(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function cy(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=xu(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var $s,pe=($s=class{constructor(t=0,r=0){this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,a=this.y,i=t.elements;return this.x=i[0]*r+i[3]*a+i[6],this.y=i[1]*r+i[4]*a+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=dt(this.x,t.x,r.x),this.y=dt(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=dt(this.x,t,r),this.y=dt(this.y,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(dt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(t)/r;return Math.acos(dt(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,a=this.y-t.y;return r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let a=Math.cos(r),i=Math.sin(r),s=this.x-t.x,n=this.y-t.y;return this.x=s*a-n*i+t.x,this.y=s*i+n*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$s.prototype.isVector2=!0,$s),rs=class{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,i,s,n){let o=r[a+0],l=r[a+1],c=r[a+2],d=r[a+3],h=i[s+0],u=i[s+1],p=i[s+2],f=i[s+3];if(d!==f||o!==h||l!==u||c!==p){let y=o*h+l*u+c*p+d*f;y<0&&(h=-h,u=-u,p=-p,f=-f,y=-y);let g=1-n;if(y<.9995){let m=Math.acos(y),_=Math.sin(m);g=Math.sin(g*m)/_,n=Math.sin(n*m)/_,o=o*g+h*n,l=l*g+u*n,c=c*g+p*n,d=d*g+f*n}else{o=o*g+h*n,l=l*g+u*n,c=c*g+p*n,d=d*g+f*n;let m=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=m,l*=m,c*=m,d*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,r,a,i,s){let n=r[a],o=r[a+1],l=r[a+2],c=r[a+3],d=i[s],h=i[s+1],u=i[s+2],p=i[s+3];return e[t]=n*p+c*d+o*u-l*h,e[t+1]=o*p+c*h+l*d-n*u,e[t+2]=l*p+c*u+n*h-o*d,e[t+3]=c*p-n*d-o*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,a=e._y,i=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(r/2),c=n(a/2),d=n(i/2),h=o(r/2),u=o(a/2),p=o(i/2);switch(s){case"XYZ":this._x=h*c*d+l*u*p,this._y=l*u*d-h*c*p,this._z=l*c*p+h*u*d,this._w=l*c*d-h*u*p;break;case"YXZ":this._x=h*c*d+l*u*p,this._y=l*u*d-h*c*p,this._z=l*c*p-h*u*d,this._w=l*c*d+h*u*p;break;case"ZXY":this._x=h*c*d-l*u*p,this._y=l*u*d+h*c*p,this._z=l*c*p+h*u*d,this._w=l*c*d-h*u*p;break;case"ZYX":this._x=h*c*d-l*u*p,this._y=l*u*d+h*c*p,this._z=l*c*p-h*u*d,this._w=l*c*d+h*u*p;break;case"YZX":this._x=h*c*d+l*u*p,this._y=l*u*d+h*c*p,this._z=l*c*p-h*u*d,this._w=l*c*d-h*u*p;break;case"XZY":this._x=h*c*d-l*u*p,this._y=l*u*d-h*c*p,this._z=l*c*p+h*u*d,this._w=l*c*d+h*u*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],a=t[4],i=t[8],s=t[1],n=t[5],o=t[9],l=t[2],c=t[6],d=t[10],h=r+n+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(c-o)*u,this._y=(i-l)*u,this._z=(s-a)*u}else if(r>n&&r>d){let u=2*Math.sqrt(1+r-n-d);this._w=(c-o)/u,this._x=.25*u,this._y=(a+s)/u,this._z=(i+l)/u}else if(n>d){let u=2*Math.sqrt(1+n-r-d);this._w=(i-l)/u,this._x=(a+s)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+d-r-n);this._w=(s-a)/u,this._x=(i+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,a=e._y,i=e._z,s=e._w,n=t._x,o=t._y,l=t._z,c=t._w;return this._x=r*c+s*n+a*l-i*o,this._y=a*c+s*o+i*n-r*l,this._z=i*c+s*l+r*o-a*n,this._w=s*c-r*n-a*o-i*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,i=e._z,s=e._w,n=this.dot(e);n<0&&(r=-r,a=-a,i=-i,s=-s,n=-n);let o=1-t;if(n<.9995){let l=Math.acos(n),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+r*t,this._y=this._y*o+a*t,this._z=this._z*o+i*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+a*t,this._z=this._z*o+i*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),i=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bs,k=(Bs=class{constructor(t=0,r=0,a=0){this.x=t,this.y=r,this.z=a}set(t,r,a){return a===void 0&&(a=this.z),this.x=t,this.y=r,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(gp.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(gp.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,a=this.y,i=this.z,s=t.elements;return this.x=s[0]*r+s[3]*a+s[6]*i,this.y=s[1]*r+s[4]*a+s[7]*i,this.z=s[2]*r+s[5]*a+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,a=this.y,i=this.z,s=t.elements,n=1/(s[3]*r+s[7]*a+s[11]*i+s[15]);return this.x=(s[0]*r+s[4]*a+s[8]*i+s[12])*n,this.y=(s[1]*r+s[5]*a+s[9]*i+s[13])*n,this.z=(s[2]*r+s[6]*a+s[10]*i+s[14])*n,this}applyQuaternion(t){let r=this.x,a=this.y,i=this.z,s=t.x,n=t.y,o=t.z,l=t.w,c=2*(n*i-o*a),d=2*(o*r-s*i),h=2*(s*a-n*r);return this.x=r+l*c+n*h-o*d,this.y=a+l*d+o*c-s*h,this.z=i+l*h+s*d-n*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,a=this.y,i=this.z,s=t.elements;return this.x=s[0]*r+s[4]*a+s[8]*i,this.y=s[1]*r+s[5]*a+s[9]*i,this.z=s[2]*r+s[6]*a+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=dt(this.x,t.x,r.x),this.y=dt(this.y,t.y,r.y),this.z=dt(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=dt(this.x,t,r),this.y=dt(this.y,t,r),this.z=dt(this.z,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(dt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this.z=t.z+(r.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let a=t.x,i=t.y,s=t.z,n=r.x,o=r.y,l=r.z;return this.x=i*l-s*o,this.y=s*n-a*l,this.z=a*o-i*n,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let a=t.dot(this)/r;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(t)/r;return Math.acos(dt(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,a=this.y-t.y,i=this.z-t.z;return r*r+a*a+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,a){let i=Math.sin(r)*t;return this.x=i*Math.sin(a),this.y=Math.cos(r)*t,this.z=i*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,a){return this.x=t*Math.sin(r),this.y=a,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=a,this.z=i,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,a=Math.sqrt(1-r*r);return this.x=a*Math.cos(t),this.y=r,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bs.prototype.isVector3=!0,Bs),Wc=new k,gp=new rs,zs,at=(zs=class{constructor(t,r,a,i,s,n,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,a,i,s,n,o,l,c)}set(t,r,a,i,s,n,o,l,c){let d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=r,d[4]=s,d[5]=l,d[6]=a,d[7]=n,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],this}extractBasis(t,r,a){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,s=this.elements,n=a[0],o=a[3],l=a[6],c=a[1],d=a[4],h=a[7],u=a[2],p=a[5],f=a[8],y=i[0],g=i[3],m=i[6],_=i[1],M=i[4],w=i[7],A=i[2],T=i[5],v=i[8];return s[0]=n*y+o*_+l*A,s[3]=n*g+o*M+l*T,s[6]=n*m+o*w+l*v,s[1]=c*y+d*_+h*A,s[4]=c*g+d*M+h*T,s[7]=c*m+d*w+h*v,s[2]=u*y+p*_+f*A,s[5]=u*g+p*M+f*T,s[8]=u*m+p*w+f*v,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[1],i=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return r*n*d-r*o*c-a*s*d+a*o*l+i*s*c-i*n*l}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*n-o*c,u=o*l-d*s,p=c*s-n*l,f=r*h+a*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=h*y,t[1]=(i*c-d*a)*y,t[2]=(o*a-i*n)*y,t[3]=u*y,t[4]=(d*r-i*l)*y,t[5]=(i*s-o*r)*y,t[6]=p*y,t[7]=(a*l-c*r)*y,t[8]=(n*r-a*s)*y,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,a,i,s,n,o){let l=Math.cos(s),c=Math.sin(s);return this.set(a*l,a*c,-a*(l*n+c*o)+n+t,-i*c,i*l,-i*(-c*n+l*o)+o+r,0,0,1),this}scale(t,r){return na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,r)),this}rotate(t){return na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,r){return na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,a,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<9;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<9;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zs.prototype.isMatrix3=!0,zs),jc=new at,vp=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dy(){let e={enabled:!0,workingColorSpace:wl,spaces:{},convert:function(i,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===Tt&&(i.r=Za(i.r),i.g=Za(i.g),i.b=Za(i.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Tt&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?Ml:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,n){return i.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[wl]:{primaries:t,whitePoint:a,transfer:Ml,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:Mr},outputColorSpaceConfig:{drawingBufferColorSpace:Mr}},[Mr]:{primaries:t,whitePoint:a,transfer:Tt,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:Mr}}}),e}var mt=dy();function Za(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Fs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var xs,uy=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{xs===void 0&&(xs=Tl("canvas")),xs.width=e.width,xs.height=e.height;let a=xs.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=xs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tl("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let a=r.getImageData(0,0,e.width,e.height),i=a.data;for(let s=0;s<i.length;s++)i[s]=Za(i[s]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Za(t[r]/255)*255):t[r]=Za(t[r]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hy=0,wu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let i;if(Array.isArray(a)){i=[];for(let s=0,n=a.length;s<n;s++)a[s].isDataTexture?i.push(qc(a[s].image)):i.push(qc(a[s]))}else i=qc(a);r.url=i}return t||(e.images[this.uuid]=r),r}};function qc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?uy.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var py=0,Xc=new k,Xr=class vl extends ts{constructor(t=vl.DEFAULT_IMAGE,r=vl.DEFAULT_MAPPING,a=Xa,i=Xa,s=Sr,n=Hs,o=xa,l=Wr,c=vl.DEFAULT_ANISOTROPY,d=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Js(),this.name="",this.source=new wu(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=s,this.minFilter=n,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let a=t[r];if(a===void 0){Ze(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let i=this[r];if(i===void 0){Ze(`Texture.setValues(): property '${r}' does not exist.`);continue}i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[r]=a}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),r||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Im)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ed:t.x=t.x-Math.floor(t.x);break;case Xa:t.x=t.x<0?0:1;break;case Ad:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ed:t.y=t.y-Math.floor(t.y);break;case Xa:t.y=t.y<0?0:1;break;case Ad:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xr.DEFAULT_IMAGE=null;Xr.DEFAULT_MAPPING=Im;Xr.DEFAULT_ANISOTROPY=1;var Vs,Vt=(Vs=class{constructor(t=0,r=0,a=0,i=1){this.x=t,this.y=r,this.z=a,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,a,i){return this.x=t,this.y=r,this.z=a,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,a=this.y,i=this.z,s=this.w,n=t.elements;return this.x=n[0]*r+n[4]*a+n[8]*i+n[12]*s,this.y=n[1]*r+n[5]*a+n[9]*i+n[13]*s,this.z=n[2]*r+n[6]*a+n[10]*i+n[14]*s,this.w=n[3]*r+n[7]*a+n[11]*i+n[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let r=dt(t.w,-1,1);this.w=2*Math.acos(r);let a=Math.sqrt(1-r*r);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let r,a,i,s,n=t.elements,o=n[0],l=n[4],c=n[8],d=n[1],h=n[5],u=n[9],p=n[2],f=n[6],y=n[10];if(Math.abs(l-d)<.01&&Math.abs(c-p)<.01&&Math.abs(u-f)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+p)<.1&&Math.abs(u+f)<.1&&Math.abs(o+h+y-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let m=(o+1)/2,_=(h+1)/2,M=(y+1)/2,w=(l+d)/4,A=(c+p)/4,T=(u+f)/4;return m>_&&m>M?m<.01?(a=0,i=.707106781,s=.707106781):(a=Math.sqrt(m),i=w/a,s=A/a):_>M?_<.01?(a=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),a=w/i,s=T/i):M<.01?(a=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),a=A/s,i=T/s),this.set(a,i,s,r),this}let g=Math.sqrt((f-u)*(f-u)+(c-p)*(c-p)+(d-l)*(d-l));return Math.abs(g)<.001&&(g=1),this.x=(f-u)/g,this.y=(c-p)/g,this.z=(d-l)/g,this.w=Math.acos((o+h+y-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=dt(this.x,t.x,r.x),this.y=dt(this.y,t.y,r.y),this.z=dt(this.z,t.z,r.z),this.w=dt(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=dt(this.x,t,r),this.y=dt(this.y,t,r),this.z=dt(this.z,t,r),this.w=dt(this.w,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(dt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this.z=t.z+(r.z-t.z)*a,this.w=t.w+(r.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vs.prototype.isVector4=!0,Vs),my=class extends ts{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let a=r.count;for(let i=0;i<a;i++)this.textures[i]=new Xr({width:e,height:t,depth:r.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,s=this.textures.length;i<s;i++){let n=this.textures[i],o=n.images?n.images[0]:n.image;o.width=e,o.height=t,o.depth=r,n.isData3DTexture!==!0&&(n.isArrayTexture=o.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new wu(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wa=class extends my{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},qm=class extends Xr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=zt,this.minFilter=zt,this.wrapR=Xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fy=class extends Xr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=zt,this.minFilter=zt,this.wrapR=Xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zi,Ct=(Zi=class{constructor(t,r,a,i,s,n,o,l,c,d,h,u,p,f,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,a,i,s,n,o,l,c,d,h,u,p,f,y,g)}set(t,r,a,i,s,n,o,l,c,d,h,u,p,f,y,g){let m=this.elements;return m[0]=t,m[4]=r,m[8]=a,m[12]=i,m[1]=s,m[5]=n,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=f,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zi().fromArray(this.elements)}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11],r[12]=a[12],r[13]=a[13],r[14]=a[14],r[15]=a[15],this}copyPosition(t){let r=this.elements,a=t.elements;return r[12]=a[12],r[13]=a[13],r[14]=a[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,a){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,r,a){return this.set(t.x,r.x,a.x,0,t.y,r.y,a.y,0,t.z,r.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,a=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),n=1/ws.setFromMatrixColumn(t,2).length();return r[0]=a[0]*i,r[1]=a[1]*i,r[2]=a[2]*i,r[3]=0,r[4]=a[4]*s,r[5]=a[5]*s,r[6]=a[6]*s,r[7]=0,r[8]=a[8]*n,r[9]=a[9]*n,r[10]=a[10]*n,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,a=t.x,i=t.y,s=t.z,n=Math.cos(a),o=Math.sin(a),l=Math.cos(i),c=Math.sin(i),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=n*d,p=n*h,f=o*d,y=o*h;r[0]=l*d,r[4]=-l*h,r[8]=c,r[1]=p+f*c,r[5]=u-y*c,r[9]=-o*l,r[2]=y-u*c,r[6]=f+p*c,r[10]=n*l}else if(t.order==="YXZ"){let u=l*d,p=l*h,f=c*d,y=c*h;r[0]=u+y*o,r[4]=f*o-p,r[8]=n*c,r[1]=n*h,r[5]=n*d,r[9]=-o,r[2]=p*o-f,r[6]=y+u*o,r[10]=n*l}else if(t.order==="ZXY"){let u=l*d,p=l*h,f=c*d,y=c*h;r[0]=u-y*o,r[4]=-n*h,r[8]=f+p*o,r[1]=p+f*o,r[5]=n*d,r[9]=y-u*o,r[2]=-n*c,r[6]=o,r[10]=n*l}else if(t.order==="ZYX"){let u=n*d,p=n*h,f=o*d,y=o*h;r[0]=l*d,r[4]=f*c-p,r[8]=u*c+y,r[1]=l*h,r[5]=y*c+u,r[9]=p*c-f,r[2]=-c,r[6]=o*l,r[10]=n*l}else if(t.order==="YZX"){let u=n*l,p=n*c,f=o*l,y=o*c;r[0]=l*d,r[4]=y-u*h,r[8]=f*h+p,r[1]=h,r[5]=n*d,r[9]=-o*d,r[2]=-c*d,r[6]=p*h+f,r[10]=u-y*h}else if(t.order==="XZY"){let u=n*l,p=n*c,f=o*l,y=o*c;r[0]=l*d,r[4]=-h,r[8]=c*d,r[1]=u*h+y,r[5]=n*d,r[9]=p*h-f,r[2]=f*h-p,r[6]=o*d,r[10]=y*h+u}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gy,t,vy)}lookAt(t,r,a){let i=this.elements;return Dr.subVectors(t,r),Dr.lengthSq()===0&&(Dr.z=1),Dr.normalize(),vi.crossVectors(a,Dr),vi.lengthSq()===0&&(Math.abs(a.z)===1?Dr.x+=1e-4:Dr.z+=1e-4,Dr.normalize(),vi.crossVectors(a,Dr)),vi.normalize(),Co.crossVectors(Dr,vi),i[0]=vi.x,i[4]=Co.x,i[8]=Dr.x,i[1]=vi.y,i[5]=Co.y,i[9]=Dr.y,i[2]=vi.z,i[6]=Co.z,i[10]=Dr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,s=this.elements,n=a[0],o=a[4],l=a[8],c=a[12],d=a[1],h=a[5],u=a[9],p=a[13],f=a[2],y=a[6],g=a[10],m=a[14],_=a[3],M=a[7],w=a[11],A=a[15],T=i[0],v=i[4],S=i[8],P=i[12],I=i[1],L=i[5],U=i[9],O=i[13],F=i[2],G=i[6],te=i[10],z=i[14],re=i[3],j=i[7],Z=i[11],Ee=i[15];return s[0]=n*T+o*I+l*F+c*re,s[4]=n*v+o*L+l*G+c*j,s[8]=n*S+o*U+l*te+c*Z,s[12]=n*P+o*O+l*z+c*Ee,s[1]=d*T+h*I+u*F+p*re,s[5]=d*v+h*L+u*G+p*j,s[9]=d*S+h*U+u*te+p*Z,s[13]=d*P+h*O+u*z+p*Ee,s[2]=f*T+y*I+g*F+m*re,s[6]=f*v+y*L+g*G+m*j,s[10]=f*S+y*U+g*te+m*Z,s[14]=f*P+y*O+g*z+m*Ee,s[3]=_*T+M*I+w*F+A*re,s[7]=_*v+M*L+w*G+A*j,s[11]=_*S+M*U+w*te+A*Z,s[15]=_*P+M*O+w*z+A*Ee,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[4],i=t[8],s=t[12],n=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],f=t[3],y=t[7],g=t[11],m=t[15],_=l*p-c*u,M=o*p-c*h,w=o*u-l*h,A=n*p-c*d,T=n*u-l*d,v=n*h-o*d;return r*(y*_-g*M+m*w)-a*(f*_-g*A+m*T)+i*(f*M-y*A+m*v)-s*(f*w-y*T+g*v)}determinantAffine(){let t=this.elements,r=t[0],a=t[4],i=t[8],s=t[1],n=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return r*(n*d-o*c)-a*(s*d-o*l)+i*(s*c-n*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,a){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=r,i[14]=a),this}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],f=t[12],y=t[13],g=t[14],m=t[15],_=r*o-a*n,M=r*l-i*n,w=r*c-s*n,A=a*l-i*o,T=a*c-s*o,v=i*c-s*l,S=d*y-h*f,P=d*g-u*f,I=d*m-p*f,L=h*g-u*y,U=h*m-p*y,O=u*m-p*g,F=_*O-M*U+w*L+A*I-T*P+v*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(o*O-l*U+c*L)*G,t[1]=(i*U-a*O-s*L)*G,t[2]=(y*v-g*T+m*A)*G,t[3]=(u*T-h*v-p*A)*G,t[4]=(l*I-n*O-c*P)*G,t[5]=(r*O-i*I+s*P)*G,t[6]=(g*w-f*v-m*M)*G,t[7]=(d*v-u*w+p*M)*G,t[8]=(n*U-o*I+c*S)*G,t[9]=(a*I-r*U-s*S)*G,t[10]=(f*T-y*w+m*_)*G,t[11]=(h*w-d*T-p*_)*G,t[12]=(o*P-n*L-l*S)*G,t[13]=(r*L-a*P+i*S)*G,t[14]=(y*M-f*A-g*_)*G,t[15]=(d*A-h*M+u*_)*G,this}scale(t){let r=this.elements,a=t.x,i=t.y,s=t.z;return r[0]*=a,r[4]*=i,r[8]*=s,r[1]*=a,r[5]*=i,r[9]*=s,r[2]*=a,r[6]*=i,r[10]*=s,r[3]*=a,r[7]*=i,r[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,a,i))}makeTranslation(t,r,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,a,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,r,-a,0,0,a,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,0,a,0,0,1,0,0,-a,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,0,a,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let a=Math.cos(r),i=Math.sin(r),s=1-a,n=t.x,o=t.y,l=t.z,c=s*n,d=s*o;return this.set(c*n+a,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+a,d*l-i*n,0,c*l-i*o,d*l+i*n,s*l*l+a,0,0,0,0,1),this}makeScale(t,r,a){return this.set(t,0,0,0,0,r,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,r,a,i,s,n){return this.set(1,a,s,0,t,1,n,0,r,i,1,0,0,0,0,1),this}compose(t,r,a){let i=this.elements,s=r._x,n=r._y,o=r._z,l=r._w,c=s+s,d=n+n,h=o+o,u=s*c,p=s*d,f=s*h,y=n*d,g=n*h,m=o*h,_=l*c,M=l*d,w=l*h,A=a.x,T=a.y,v=a.z;return i[0]=(1-(y+m))*A,i[1]=(p+w)*A,i[2]=(f-M)*A,i[3]=0,i[4]=(p-w)*T,i[5]=(1-(u+m))*T,i[6]=(g+_)*T,i[7]=0,i[8]=(f+M)*v,i[9]=(g-_)*v,i[10]=(1-(u+y))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,r,a){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return a.set(1,1,1),r.identity(),this;let n=ws.set(i[0],i[1],i[2]).length(),o=ws.set(i[4],i[5],i[6]).length(),l=ws.set(i[8],i[9],i[10]).length();s<0&&(n=-n),ta.copy(this);let c=1/n,d=1/o,h=1/l;return ta.elements[0]*=c,ta.elements[1]*=c,ta.elements[2]*=c,ta.elements[4]*=d,ta.elements[5]*=d,ta.elements[6]*=d,ta.elements[8]*=h,ta.elements[9]*=h,ta.elements[10]*=h,r.setFromRotationMatrix(ta),a.x=n,a.y=o,a.z=l,this}makePerspective(t,r,a,i,s,n,o=sa,l=!1){let c=this.elements,d=2*s/(r-t),h=2*s/(a-i),u=(r+t)/(r-t),p=(a+i)/(a-i),f,y;if(l)f=s/(n-s),y=n*s/(n-s);else if(o===sa)f=-(n+s)/(n-s),y=-2*n*s/(n-s);else if(o===Sl)f=-n/(n-s),y=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,r,a,i,s,n,o=sa,l=!1){let c=this.elements,d=2/(r-t),h=2/(a-i),u=-(r+t)/(r-t),p=-(a+i)/(a-i),f,y;if(l)f=1/(n-s),y=n/(n-s);else if(o===sa)f=-2/(n-s),y=-(n+s)/(n-s);else if(o===Sl)f=-1/(n-s),y=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<16;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<16;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t[r+9]=a[9],t[r+10]=a[10],t[r+11]=a[11],t[r+12]=a[12],t[r+13]=a[13],t[r+14]=a[14],t[r+15]=a[15],t}},Zi.prototype.isMatrix4=!0,Zi),ws=new k,ta=new Ct,gy=new k(0,0,0),vy=new k(1,1,1),vi=new k,Co=new k,Dr=new k,bp=new Ct,_p=new rs,qs=class Xm{constructor(t=0,r=0,a=0,i=Xm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=a,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,a,i=this._order){return this._x=t,this._y=r,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,a=!0){let i=t.elements,s=i[0],n=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],p=i[10];switch(r){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-n,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,a){return bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bp,r,a)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return _p.setFromEuler(this),this.setFromQuaternion(_p,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var Ym=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yy=0,xp=new k,Ms=new rs,Va=new Ct,Po=new k,Rn=new k,by=new k,_y=new rs,wp=new k(1,0,0),Mp=new k(0,1,0),Sp=new k(0,0,1),Tp={type:"added"},xy={type:"removed"},Ss={type:"childadded",child:null},Yc={type:"childremoved",child:null},Zc=!0,Jc=!0,Qa=class Zm extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zm.DEFAULT_UP.clone();let t=new k,r=new qs,a=new rs,i=new k(1,1,1);function s(){a.setFromEuler(r,!1)}function n(){r.setFromQuaternion(a,void 0,!1)}r._onChange(s),a._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new at}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Zc,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ym,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ms.setFromAxisAngle(t,r),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,r){return Ms.setFromAxisAngle(t,r),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(wp,t)}rotateY(t){return this.rotateOnAxis(Mp,t)}rotateZ(t){return this.rotateOnAxis(Sp,t)}translateOnAxis(t,r){return xp.copy(t).applyQuaternion(this.quaternion),this.position.add(xp.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(wp,t)}translateY(t){return this.translateOnAxis(Mp,t)}translateZ(t){return this.translateOnAxis(Sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Va.copy(this.matrixWorld).invert())}lookAt(t,r,a){t.isVector3?Po.copy(t):Po.set(t,r,a);let i=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Va.lookAt(Rn,Po,this.up):Va.lookAt(Po,Rn,this.up),this.quaternion.setFromRotationMatrix(Va),i&&(Va.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(Va),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(Qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tp),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(xy),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Va.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Va.multiply(t.parent.matrixWorld)),t.applyMatrix4(Va),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tp),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let a=0,i=this.children.length;a<i;a++){let s=this.children[a].getObjectByProperty(t,r);if(s!==void 0)return s}}getObjectsByProperty(t,r,a=[]){this[t]===r&&a.push(this);let i=this.children;for(let s=0,n=i.length;s<n;s++)i[s].getObjectsByProperty(t,r,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,t,by),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,_y,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,a=t.y,i=t.z,s=this.matrix.elements;s[12]+=r-s[0]*r-s[4]*a-s[8]*i,s[13]+=a-s[1]*r-s[5]*a-s[9]*i,s[14]+=i-s[2]*r-s[6]*a-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].updateMatrixWorld(t)}updateWorldMatrix(t,r,a=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),r===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){let r=t===void 0||typeof t=="string",a={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(r){let o=n(t.geometries),l=n(t.materials),c=n(t.textures),d=n(t.images),h=n(t.shapes),u=n(t.skeletons),p=n(t.animations),f=n(t.nodes);o.length>0&&(a.geometries=o),l.length>0&&(a.materials=l),c.length>0&&(a.textures=c),d.length>0&&(a.images=d),h.length>0&&(a.shapes=h),u.length>0&&(a.skeletons=u),p.length>0&&(a.animations=p),f.length>0&&(a.nodes=f)}return a.object=i,a;function n(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let a=0;a<t.children.length;a++){let i=t.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return na('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){na('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return na('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){na('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};Qa.DEFAULT_UP=new k(0,1,0);var Ur=class extends Qa{constructor(){super(),this.isGroup=!0,this.type="Group"}},wy={type:"move"},Kc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,i=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let f of e.hand.values()){let y=t.getJointPose(f,r),g=this._getHandJoint(l,f);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=c.position.distanceTo(d.position),u=.02,p=.005;l.inputState.pinching&&h>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&i!==null&&(a=i),a!==null&&(n.matrix.fromArray(a.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,a.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(a.linearVelocity)):n.hasLinearVelocity=!1,a.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(a.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return n!==null&&(n.visible=a!==null),o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Ur;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ra={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Qc(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var it=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=mt.workingColorSpace){return this.r=e,this.g=t,this.b=r,mt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=mt.workingColorSpace){if(e=oy(e,1),t=dt(t,0,1),r=dt(r,0,1),t===0)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+t):r+t-r*t,s=2*r-i;this.r=Qc(s,i,e+1/3),this.g=Qc(s,i,e),this.b=Qc(s,i,e-1/3)}return mt.colorSpaceToWorking(this,a),this}setStyle(e,t=Mr){function r(i){i!==void 0&&parseFloat(i)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,s=a[1],n=a[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return r(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return r(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return r(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=a[1],s=i.length;if(s===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(i,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mr){let r=Jm[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mr){return mt.workingToColorSpace(hr.copy(this),e),Math.round(dt(hr.r*255,0,255))*65536+Math.round(dt(hr.g*255,0,255))*256+Math.round(dt(hr.b*255,0,255))}getHexString(e=Mr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(hr.copy(this),t);let r=hr.r,a=hr.g,i=hr.b,s=Math.max(r,a,i),n=Math.min(r,a,i),o,l,c=(n+s)/2;if(n===s)o=0,l=0;else{let d=s-n;switch(l=c<=.5?d/(s+n):d/(2-s-n),s){case r:o=(a-i)/d+(a<i?6:0);break;case a:o=(i-r)/d+2;break;case i:o=(r-a)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(hr.copy(this),t),e.r=hr.r,e.g=hr.g,e.b=hr.b,e}getStyle(e=Mr){mt.workingToColorSpace(hr.copy(this),e);let t=hr.r,r=hr.g,a=hr.b;return e!==Mr?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(ra),this.setHSL(ra.h+e,ra.s+t,ra.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(ra),e.getHSL(Wi),ra.s===0&&(ra.h=Wi.h),Wi.s===0&&(Wi.h=ra.h);let r=Hc(ra.h,Wi.h,t),a=Hc(ra.s,Wi.s,t),i=Hc(ra.l,Wi.l,t);return this.setHSL(r,a,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,a=this.b,i=e.elements;return this.r=i[0]*t+i[3]*r+i[6]*a,this.g=i[1]*t+i[4]*r+i[7]*a,this.b=i[2]*t+i[5]*r+i[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hr=new it;it.NAMES=Jm;var Km=class extends Qa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},aa=new k,Ga=new k,ed=new k,Ha=new k,Ts=new k,Es=new k,Ep=new k,td=new k,rd=new k,ad=new k,id=new Vt,sd=new Vt,nd=new Vt,lu=class Is{constructor(t=new k,r=new k,a=new k){this.a=t,this.b=r,this.c=a}static getNormal(t,r,a,i){i.subVectors(a,r),aa.subVectors(t,r),i.cross(aa);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,r,a,i,s){aa.subVectors(i,r),Ga.subVectors(a,r),ed.subVectors(t,r);let n=aa.dot(aa),o=aa.dot(Ga),l=aa.dot(ed),c=Ga.dot(Ga),d=Ga.dot(ed),h=n*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,p=(c*l-o*d)*u,f=(n*d-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(t,r,a,i){return this.getBarycoord(t,r,a,i,Ha)===null?!1:Ha.x>=0&&Ha.y>=0&&Ha.x+Ha.y<=1}static getInterpolation(t,r,a,i,s,n,o,l){return this.getBarycoord(t,r,a,i,Ha)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ha.x),l.addScaledVector(n,Ha.y),l.addScaledVector(o,Ha.z),l)}static getInterpolatedAttribute(t,r,a,i,s,n){return id.setScalar(0),sd.setScalar(0),nd.setScalar(0),id.fromBufferAttribute(t,r),sd.fromBufferAttribute(t,a),nd.fromBufferAttribute(t,i),n.setScalar(0),n.addScaledVector(id,s.x),n.addScaledVector(sd,s.y),n.addScaledVector(nd,s.z),n}static isFrontFacing(t,r,a,i){return aa.subVectors(a,r),Ga.subVectors(t,r),aa.cross(Ga).dot(i)<0}set(t,r,a){return this.a.copy(t),this.b.copy(r),this.c.copy(a),this}setFromPointsAndIndices(t,r,a,i){return this.a.copy(t[r]),this.b.copy(t[a]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,r,a,i){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return aa.subVectors(this.c,this.b),Ga.subVectors(this.a,this.b),aa.cross(Ga).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Is.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Is.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,a,i,s){return Is.getInterpolation(t,this.a,this.b,this.c,r,a,i,s)}containsPoint(t){return Is.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Is.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let a=this.a,i=this.b,s=this.c,n,o;Ts.subVectors(i,a),Es.subVectors(s,a),td.subVectors(t,a);let l=Ts.dot(td),c=Es.dot(td);if(l<=0&&c<=0)return r.copy(a);rd.subVectors(t,i);let d=Ts.dot(rd),h=Es.dot(rd);if(d>=0&&h<=d)return r.copy(i);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return n=l/(l-d),r.copy(a).addScaledVector(Ts,n);ad.subVectors(t,s);let p=Ts.dot(ad),f=Es.dot(ad);if(f>=0&&p<=f)return r.copy(s);let y=p*c-l*f;if(y<=0&&c>=0&&f<=0)return o=c/(c-f),r.copy(a).addScaledVector(Es,o);let g=d*f-p*h;if(g<=0&&h-d>=0&&p-f>=0)return Ep.subVectors(s,i),o=(h-d)/(h-d+(p-f)),r.copy(i).addScaledVector(Ep,o);let m=1/(g+y+u);return n=y*m,o=u*m,r.copy(a).addScaledVector(Ts,n).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ks=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(ia.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(ia.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=ia.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let i=r.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=i.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,ia):ia.fromBufferAttribute(i,s),ia.applyMatrix4(e.matrixWorld),this.expandByPoint(ia);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Lo.copy(r.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let a=e.children;for(let i=0,s=a.length;i<s;i++)this.expandByObject(a[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ia),ia.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cn),No.subVectors(this.max,Cn),As.subVectors(e.a,Cn),Rs.subVectors(e.b,Cn),Cs.subVectors(e.c,Cn),!od(My,As,Rs,Cs,No)))return!1;yi.subVectors(Rs,As),bi.subVectors(Cs,Rs),ji.subVectors(As,Cs);let t=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-ji.z,ji.y,yi.z,0,-yi.x,bi.z,0,-bi.x,ji.z,0,-ji.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-ji.y,ji.x,0];return od(t,As,Rs,Cs,No)?(ko.crossVectors(yi,bi),t=[ko.x,ko.y,ko.z],od(t,As,Rs,Cs,No)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ia).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ia).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wa=[new k,new k,new k,new k,new k,new k,new k,new k],ia=new k,Lo=new Ks,As=new k,Rs=new k,Cs=new k,yi=new k,bi=new k,ji=new k,Cn=new k,No=new k,ko=new k,qi=new k,My=[1,0,0,0,1,0,0,0,1];function od(e,t,r,a,i){for(let s=0,n=e.length-3;s<=n;s+=3){qi.fromArray(e,s);let o=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=t.dot(qi),c=r.dot(qi),d=a.dot(qi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var qt=new k,Do=new pe,Sy=0,Er=class extends ts{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=ey,this.updateRanges=[],this.gpuType=jr,this.version=0,this._normalizationScale=e!==void 0?xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,i=this.itemSize;a<i;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ly(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cy(e,this.array)}},Qm=class extends Er{constructor(e,t,r){super(new Uint16Array(e),t,r)}},ef=class extends Er{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Nt=class extends Er{constructor(e,t,r){super(new Float32Array(e),t,r)}},Ty=new Ks,Pn=new k,ld=new k,Qs=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Ty.setFromPoints(e).getCenter(r);let a=0;for(let i=0,s=e.length;i<s;i++)a=Math.max(a,r.distanceToSquared(e[i]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pn.subVectors(e,this.center);let t=Pn.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Pn,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pn.copy(e.center).add(ld)),this.expandByPoint(Pn.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ey=0,Vr=new Ct,cd=new Qa,Ps=new k,Ir=new Ks,Ln=new Ks,va=new k,Io=new k,Oo=new k,Gt=class tf extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ty(t)?ef:Qm)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,a=0){this.groups.push({start:t,count:r,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let s=new at().getNormalMatrix(t);a.applyNormalMatrix(s),a.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vr.makeRotationFromQuaternion(t),this.applyMatrix4(Vr),this}rotateX(t){return Vr.makeRotationX(t),this.applyMatrix4(Vr),this}rotateY(t){return Vr.makeRotationY(t),this.applyMatrix4(Vr),this}rotateZ(t){return Vr.makeRotationZ(t),this.applyMatrix4(Vr),this}translate(t,r,a){return Vr.makeTranslation(t,r,a),this.applyMatrix4(Vr),this}scale(t,r,a){return Vr.makeScale(t,r,a),this.applyMatrix4(Vr),this}lookAt(t){return cd.lookAt(t),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let a=[];for(let i=0,s=t.length;i<s;i++){let n=t[i];a.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Nt(a,3))}else{let a=Math.min(t.length,r.count);for(let i=0;i<a;i++){let s=t[i];r.setXYZ(i,s.x,s.y,s.z||0)}t.length>r.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let a=0,i=r.length;a<i;a++){let s=r[a];Ir.setFromBufferAttribute(s),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Ir.min),Oo.addVectors(this.boundingBox.max,Ir.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Oo)):(this.boundingBox.expandByPoint(Ir.min),this.boundingBox.expandByPoint(Ir.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let a=this.boundingSphere.center;if(Ir.setFromBufferAttribute(t),r)for(let s=0,n=r.length;s<n;s++){let o=r[s];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(Io.addVectors(Ir.min,Ln.min),Oo.addVectors(Ir.max,Ln.max),Ir.expandByPoint(Io),Ir.expandByPoint(Oo)):(Ir.expandByPoint(Ln.min),Ir.expandByPoint(Ln.max))}Ir.getCenter(a);let i=0;for(let s=0,n=t.count;s<n;s++)va.fromBufferAttribute(t,s),i=Math.max(i,a.distanceToSquared(va));if(r)for(let s=0,n=r.length;s<n;s++){let o=r[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)va.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),va.add(Ps)),i=Math.max(i,a.distanceToSquared(va))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=r.position,i=r.normal,s=r.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==a.count)&&(n=new Er(new Float32Array(4*a.count),4),this.setAttribute("tangent",n));let o=[],l=[],c=new Uint8Array(a.count);for(let P=0;P<a.count;P++)o[P]=new k,l[P]=new k;let d=new k,h=new k,u=new k,p=new pe,f=new pe,y=new pe,g=new k,m=new k;function _(P,I,L){c[P]=c[I]=c[L]=1,d.fromBufferAttribute(a,P),h.fromBufferAttribute(a,I),u.fromBufferAttribute(a,L),p.fromBufferAttribute(s,P),f.fromBufferAttribute(s,I),y.fromBufferAttribute(s,L),h.sub(d),u.sub(d),f.sub(p),y.sub(p);let U=1/(f.x*y.y-y.x*f.y);isFinite(U)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(U),o[P].add(g),o[I].add(g),o[L].add(g),l[P].add(m),l[I].add(m),l[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,I=M.length;P<I;++P){let L=M[P],U=L.start,O=L.count;for(let F=U,G=Math.min(t.count,U+O);F<G;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new k,A=new k,T=new k,v=new k;function S(P){T.fromBufferAttribute(i,P),v.copy(T);let I=o[P];w.copy(I),w.sub(T.multiplyScalar(T.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),A.crossVectors(v,I);let L=A.dot(l[P])<0?-1:1;n.setXYZW(P,w.x,w.y,w.z,L)}for(let P=0,I=a.count;P<I;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==r.count)a=new Er(new Float32Array(r.count*3),3),this.setAttribute("normal",a);else for(let u=0,p=a.count;u<p;u++)a.setXYZ(u,0,0,0);let i=new k,s=new k,n=new k,o=new k,l=new k,c=new k,d=new k,h=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(r,f),s.fromBufferAttribute(r,y),n.fromBufferAttribute(r,g),d.subVectors(n,s),h.subVectors(i,s),d.cross(h),o.fromBufferAttribute(a,f),l.fromBufferAttribute(a,y),c.fromBufferAttribute(a,g),o.add(d),l.add(d),c.add(d),a.setXYZ(f,o.x,o.y,o.z),a.setXYZ(y,l.x,l.y,l.z),a.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=r.count;u<p;u+=3)i.fromBufferAttribute(r,u+0),s.fromBufferAttribute(r,u+1),n.fromBufferAttribute(r,u+2),d.subVectors(n,s),h.subVectors(i,s),d.cross(h),a.setXYZ(u+0,d.x,d.y,d.z),a.setXYZ(u+1,d.x,d.y,d.z),a.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,a=t.count;r<a;r++)va.fromBufferAttribute(t,r),va.normalize(),t.setXYZ(r,va.x,va.y,va.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),p=0,f=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*d;for(let m=0;m<d;m++)u[f++]=c[p++]}return new Er(u,d,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new tf,a=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,a);r.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],p=t(u,a);l.push(p)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let c=n[o];r.addGroup(c.start,c.count,c.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let a=this.attributes;for(let l in a){let c=a[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let i=t.attributes;for(let c in i){let d=i[c];this.setAttribute(c,d.clone(r))}let s=t.morphAttributes;for(let c in s){let d=[],h=s[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(r));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let c=0,d=n.length;c<d;c++){let h=n[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new k,Ay=new k,Ry=new at,xi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let a=dd.subVectors(r,t).cross(Ay.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let a=e.delta(dd),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return r===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Ry.getNormalMatrix(e),a=this.coplanarPoint(dd).applyMatrix4(e),i=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cy=0,as=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=qr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tm,this.blendDst=Em,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(i){let s=[];for(let n in i){let o=i[n];delete o.metadata,s.push(o)}return s}if(t){let i=a(e.textures),s=a(e.images);i.length>0&&(r.textures=i),s.length>0&&(r.images=s)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new xi().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new pe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let a=t.length;r=new Array(a);for(let i=0;i!==a;++i)r[i]=t[i].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ja=new k,ud=new k,Uo=new k,Fo=new k,Mu=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ja)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ja.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ja.copy(this.origin).addScaledVector(this.direction,t),ja.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){ud.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Fo.copy(this.origin).sub(ud);let i=e.distanceTo(t)*.5,s=-this.direction.dot(Uo),n=Fo.dot(this.direction),o=-Fo.dot(Uo),l=Fo.lengthSq(),c=Math.abs(1-s*s),d,h,u,p;if(c>0)if(d=s*o-n,h=s*n-o,p=i*c,d>=0)if(h>=-p)if(h<=p){let f=1/c;d*=f,h*=f,u=d*(d+s*h+2*n)+h*(s*d+h+2*o)+l}else h=i,d=Math.max(0,-(s*h+n)),u=-d*d+h*(h+2*o)+l;else h=-i,d=Math.max(0,-(s*h+n)),u=-d*d+h*(h+2*o)+l;else h<=-p?(d=Math.max(0,-(-s*i+n)),h=d>0?-i:Math.min(Math.max(-i,-o),i),u=-d*d+h*(h+2*o)+l):h<=p?(d=0,h=Math.min(Math.max(-i,-o),i),u=h*(h+2*o)+l):(d=Math.max(0,-(s*i+n)),h=d>0?i:Math.min(Math.max(-i,-o),i),u=-d*d+h*(h+2*o)+l);else h=s>0?-i:i,d=Math.max(0,-(s*h+n)),u=-d*d+h*(h+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(ud).addScaledVector(Uo,h),u}intersectSphere(e,t){if(e.radius<0)return null;ja.subVectors(e.center,this.origin);let r=ja.dot(this.direction),a=ja.dot(ja)-r*r,i=e.radius*e.radius;if(a>i)return null;let s=Math.sqrt(i-a),n=r-s,o=r+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,i,s,n,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(r=(e.min.x-h.x)*l,a=(e.max.x-h.x)*l):(r=(e.max.x-h.x)*l,a=(e.min.x-h.x)*l),c>=0?(i=(e.min.y-h.y)*c,s=(e.max.y-h.y)*c):(i=(e.max.y-h.y)*c,s=(e.min.y-h.y)*c),r>s||i>a||((i>r||isNaN(r))&&(r=i),(s<a||isNaN(a))&&(a=s),d>=0?(n=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d):(n=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d),r>o||n>a)||((n>r||r!==r)&&(r=n),(o<a||a!==a)&&(a=o),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,ja)!==null}intersectTriangle(e,t,r,a,i){let s=this.origin,n=this.direction,o=n.x,l=n.y,c=n.z,d=e.x-s.x,h=e.y-s.y,u=e.z-s.z,p=t.x-s.x,f=t.y-s.y,y=t.z-s.z,g=r.x-s.x,m=r.y-s.y,_=r.z-s.z,M=Math.abs(o),w=Math.abs(l),A=Math.abs(c),T,v,S,P,I,L,U,O,F,G,te,z;if(M>=w&&M>=A?(S=o,L=d,F=p,z=g,o>=0?(T=l,v=c,P=h,I=u,U=f,O=y,G=m,te=_):(T=c,v=l,P=u,I=h,U=y,O=f,G=_,te=m)):w>=A?(S=l,L=h,F=f,z=m,l>=0?(T=c,v=o,P=u,I=d,U=y,O=p,G=_,te=g):(T=o,v=c,P=d,I=u,U=p,O=y,G=g,te=_)):(S=c,L=u,F=y,z=_,c>=0?(T=o,v=l,P=d,I=h,U=p,O=f,G=g,te=m):(T=l,v=o,P=h,I=d,U=f,O=p,G=m,te=g)),S===0)return null;let re=T/S,j=v/S,Z=1/S,Ee=P-re*L,Ne=I-j*L,ee=U-re*F,W=O-j*F,se=G-re*z,me=te-j*z,fe=se*W-me*ee,ae=Ee*me-Ne*se,Be=ee*Ne-W*Ee;if(a){if(fe<0||ae<0||Be<0)return null}else if((fe<0||ae<0||Be<0)&&(fe>0||ae>0||Be>0))return null;let ie=fe+ae+Be;if(ie===0)return null;let J=Z*(fe*L+ae*F+Be*z);return(ie>0?J<0:J>0)?null:this.at(J/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Py=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=Am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ap=new Ct,Xi=new Mu,$o=new Qs,Rp=new k,Bo=new k,zo=new k,Vo=new k,Cp=new k,Pp=new k,Lp=new k,Go=new pe,Ho=new pe,Wo=new pe,hd=new Vt,jo=new Vt,Np=new k,qo=new k,_r=class extends Qa{constructor(e=new Gt,t=new Py){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let a=this.geometry,i=a.attributes[e],s=a.morphAttributes[e],n=a.morphTargetsRelative;r.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){jo.setScalar(0);for(let l=0,c=s.length;l<c;l++){let d=o[l];d!==0&&(hd.fromBufferAttribute(s[l],t),n?jo.addScaledVector(hd,d):jo.addScaledVector(hd.sub(r),d))}r.add(jo)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.material,i=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),$o.copy(r.boundingSphere),$o.applyMatrix4(i),Xi.copy(e.ray).recast(e.near),!($o.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere($o,Rp)===null||Xi.origin.distanceToSquared(Rp)>(e.far-e.near)**2))&&(Ap.copy(i).invert(),Xi.copy(e.ray).applyMatrix4(Ap),!(r.boundingBox!==null&&Xi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,r){let a,i=this.geometry,s=this.material,n=i.index,o=i.attributes.position,l=i.attributes.uv,c=i.attributes.uv1,d=i.attributes.normal,h=i.groups,u=i.drawRange;if(n!==null)if(Array.isArray(s))for(let p=0,f=h.length;p<f;p++){let y=h[p],g=s[y.materialIndex],m=Math.max(y.start,u.start),_=Math.min(n.count,Math.min(y.start+y.count,u.start+u.count));for(let M=m,w=_;M<w;M+=3){let A=n.getX(M),T=n.getX(M+1),v=n.getX(M+2);a=Xo(this,g,e,r,l,c,d,A,T,v),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{let p=Math.max(0,u.start),f=Math.min(n.count,u.start+u.count);for(let y=p,g=f;y<g;y+=3){let m=n.getX(y),_=n.getX(y+1),M=n.getX(y+2);a=Xo(this,s,e,r,l,c,d,m,_,M),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,f=h.length;p<f;p++){let y=h[p],g=s[y.materialIndex],m=Math.max(y.start,u.start),_=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let M=m,w=_;M<w;M+=3){let A=M,T=M+1,v=M+2;a=Xo(this,g,e,r,l,c,d,A,T,v),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{let p=Math.max(0,u.start),f=Math.min(o.count,u.start+u.count);for(let y=p,g=f;y<g;y+=3){let m=y,_=y+1,M=y+2;a=Xo(this,s,e,r,l,c,d,m,_,M),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}};function Ly(e,t,r,a,i,s,n,o){let l;if(t.side===Tr?l=a.intersectTriangle(n,s,i,!0,o):l=a.intersectTriangle(i,s,n,t.side===Ji,o),l===null)return null;qo.copy(o),qo.applyMatrix4(e.matrixWorld);let c=r.ray.origin.distanceTo(qo);return c<r.near||c>r.far?null:{distance:c,point:qo.clone(),object:e}}function Xo(e,t,r,a,i,s,n,o,l,c){e.getVertexAttribute("position",o,Bo),e.getVertexAttribute("position",l,zo),e.getVertexAttribute("position",c,Vo);let d=Ly(e,t,r,a,Bo,zo,Vo,Np);if(d){let h=new k;lu.getBarycoord(Np,Bo,zo,Vo,h),i&&(e.getVertexAttribute("uv",o,Go),e.getVertexAttribute("uv",l,Ho),e.getVertexAttribute("uv",c,Wo),d.uv=new pe().addScaledVector(Go,h.x).addScaledVector(Ho,h.y).addScaledVector(Wo,h.z)),s&&(e.getVertexAttribute("uv1",o,Go),e.getVertexAttribute("uv1",l,Ho),e.getVertexAttribute("uv1",c,Wo),d.uv1=new pe().addScaledVector(Go,h.x).addScaledVector(Ho,h.y).addScaledVector(Wo,h.z)),n&&(e.getVertexAttribute("normal",o,Cp),e.getVertexAttribute("normal",l,Pp),e.getVertexAttribute("normal",c,Lp),d.normal=new k().addScaledVector(Cp,h.x).addScaledVector(Pp,h.y).addScaledVector(Lp,h.z),d.normal.dot(a.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};lu.getNormal(Bo,zo,Vo,u.normal),d.face=u,d.barycoord=h}return d}var Ny=class extends Xr{constructor(e=null,t=1,r=1,a,i,s,n,o,l=zt,c=zt,d,h){super(null,s,n,o,l,c,a,i,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _E=new Ct,xE=new Ct;var wE=new Ks,ME=new Ct,SE=new _r,TE=new Qs;var Yi=new Qs,ky=new pe(.5,.5),Yo=new k,El=class{constructor(e=new xi,t=new xi,r=new xi,a=new xi,i=new xi,s=new xi){this.planes=[e,t,r,a,i,s]}set(e,t,r,a,i,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(r),n[3].copy(a),n[4].copy(i),n[5].copy(s),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=sa,r=!1){let a=this.planes,i=e.elements,s=i[0],n=i[1],o=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],p=i[8],f=i[9],y=i[10],g=i[11],m=i[12],_=i[13],M=i[14],w=i[15];if(a[0].setComponents(l-s,u-c,g-p,w-m).normalize(),a[1].setComponents(l+s,u+c,g+p,w+m).normalize(),a[2].setComponents(l+n,u+d,g+f,w+_).normalize(),a[3].setComponents(l-n,u-d,g-f,w-_).normalize(),r)a[4].setComponents(o,h,y,M).normalize(),a[5].setComponents(l-o,u-h,g-y,w-M).normalize();else if(a[4].setComponents(l-o,u-h,g-y,w-M).normalize(),t===sa)a[5].setComponents(l+o,u+h,g+y,w+M).normalize();else if(t===Sl)a[5].setComponents(o,h,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=ky.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,r=e.center,a=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let a=t[r];if(Yo.x=a.normal.x>0?e.max.x:e.min.x,Yo.y=a.normal.y>0?e.max.y:e.min.y,Yo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kp=new Ct,Dy=class rf{constructor(){this.coordinateSystem=sa,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,a=this._frustums;for(let i=0;i<r.length;i++){let s=r[i];kp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),a[i]===void 0&&(a[i]=new El),a[i].setFromProjectionMatrix(kp,s.coordinateSystem,s.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,a=t._frustums;for(let i=0;i<t._count;i++)r[i]===void 0&&(r[i]=new El),r[i].copy(a[i]);return this._count=t._count,this}clone(){return new rf().copy(this)}},Iy=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Al=new k,Rl=new k,Dp=new Ct,Nn=new Mu,Zo=new Qs,pd=new k,Ip=new k,Oy=class extends Qa{constructor(e=new Gt,t=new Iy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let a=1,i=t.count;a<i;a++)Al.fromBufferAttribute(t,a-1),Rl.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=Al.distanceTo(Rl);e.setAttribute("lineDistance",new Nt(r,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.matrixWorld,i=e.params.Line.threshold,s=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Zo.copy(r.boundingSphere),Zo.applyMatrix4(a),Zo.radius+=i,e.ray.intersectsSphere(Zo)===!1)return;Dp.copy(a).invert(),Nn.copy(e.ray).applyMatrix4(Dp);let n=i/a.getMaxScaleOnAxis(),o=n*n,l=this.isLineSegments?2:1,c=r.index,d=r.attributes.position;if(c!==null){let h=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let p=h,f=u-1;p<f;p+=l){let y=c.getX(p),g=c.getX(p+1),m=Jo(this,e,Nn,o,y,g,p);m&&t.push(m)}if(this.isLineLoop){let p=c.getX(u-1),f=c.getX(h),y=Jo(this,e,Nn,o,p,f,u-1);y&&t.push(y)}}else{let h=Math.max(0,s.start),u=Math.min(d.count,s.start+s.count);for(let p=h,f=u-1;p<f;p+=l){let y=Jo(this,e,Nn,o,p,p+1,p);y&&t.push(y)}if(this.isLineLoop){let p=Jo(this,e,Nn,o,u-1,h,u-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function Jo(e,t,r,a,i,s,n){let o=e.geometry.attributes.position;if(Al.fromBufferAttribute(o,i),Rl.fromBufferAttribute(o,s),r.distanceSqToSegment(Al,Rl,pd,Ip)>a)return;pd.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(pd);if(!(l<t.near||l>t.far))return{distance:l,point:Ip.clone().applyMatrix4(e.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:e}}var Op=new k,Up=new k,Su=class extends Oy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let a=0,i=t.count;a<i;a+=2)Op.fromBufferAttribute(t,a),Up.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Op.distanceTo(Up);e.setAttribute("lineDistance",new Nt(r,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uy=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fp=new Ct,cu=new Mu,Ko=new Qs,Qo=new k,Pl=class extends Qa{constructor(e=new Gt,t=new Uy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.matrixWorld,i=e.params.Points.threshold,s=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ko.copy(r.boundingSphere),Ko.applyMatrix4(a),Ko.radius+=i,e.ray.intersectsSphere(Ko)===!1)return;Fp.copy(a).invert(),cu.copy(e.ray).applyMatrix4(Fp);let n=i/a.getMaxScaleOnAxis(),o=n*n,l=r.index,c=r.attributes.position;if(l!==null){let d=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let u=d,p=h;u<p;u++){let f=l.getX(u);Qo.fromBufferAttribute(c,f),$p(Qo,f,o,a,e,t,this)}}else{let d=Math.max(0,s.start),h=Math.min(c.count,s.start+s.count);for(let u=d,p=h;u<p;u++)Qo.fromBufferAttribute(c,u),$p(Qo,u,o,a,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function $p(e,t,r,a,i,s,n){let o=cu.distanceSqToPoint(e);if(o<r){let l=new k;cu.closestPointToPoint(e,l),l.applyMatrix4(a);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:n})}}var af=class extends Xr{constructor(e=[],t=Mi,r,a,i,s,n,o,l,c){super(e,t,r,a,i,s,n,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends Xr{constructor(e,t,r,a,i,s,n,o,l){super(e,t,r,a,i,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xs=class extends Xr{constructor(e,t,r=Ma,a,i,s,n=zt,o=zt,l,c=Ka,d=1){if(c!==Ka&&c!==qa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,a,i,s,n,o,c,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sf=class extends Xs{constructor(e,t=Ma,r=Mi,a,i,s=zt,n=zt,o,l=Ka){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,r,a,i,s,n,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nf=class extends Xr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nl=class of extends Gt{constructor(t=1,r=1,a=1,i=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:a,widthSegments:i,heightSegments:s,depthSegments:n};let o=this;i=Math.floor(i),s=Math.floor(s),n=Math.floor(n);let l=[],c=[],d=[],h=[],u=0,p=0;f("z","y","x",-1,-1,a,r,t,n,s,0),f("z","y","x",1,-1,a,r,-t,n,s,1),f("x","z","y",1,1,t,a,r,i,n,2),f("x","z","y",1,-1,t,a,-r,i,n,3),f("x","y","z",1,-1,t,r,a,i,s,4),f("x","y","z",-1,-1,t,r,-a,i,s,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(h,2));function f(y,g,m,_,M,w,A,T,v,S,P){let I=w/v,L=A/S,U=w/2,O=A/2,F=T/2,G=v+1,te=S+1,z=0,re=0,j=new k;for(let Z=0;Z<te;Z++){let Ee=Z*L-O;for(let Ne=0;Ne<G;Ne++){let ee=Ne*I-U;j[y]=ee*_,j[g]=Ee*M,j[m]=F,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[m]=T>0?1:-1,d.push(j.x,j.y,j.z),h.push(Ne/v),h.push(1-Z/S),z+=1}}for(let Z=0;Z<S;Z++)for(let Ee=0;Ee<v;Ee++){let Ne=u+Ee+G*Z,ee=u+Ee+G*(Z+1),W=u+(Ee+1)+G*(Z+1),se=u+(Ee+1)+G*Z;l.push(Ne,ee,se),l.push(ee,W,se),re+=6}o.addGroup(p,re,P),p+=re,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new of(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ei=class lf extends Gt{constructor(t=1,r=1,a=1,i=32,s=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:a,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let d=[],h=[],u=[],p=[],f=0,y=[],g=a/2,m=0;_(),n===!1&&(t>0&&M(!0),r>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2));function _(){let w=new k,A=new k,T=0,v=(r-t)/a;for(let S=0;S<=s;S++){let P=[],I=S/s,L=I*(r-t)+t;for(let U=0;U<=i;U++){let O=U/i,F=O*l+o,G=Math.sin(F),te=Math.cos(F);A.x=L*G,A.y=-I*a+g,A.z=L*te,h.push(A.x,A.y,A.z),w.set(G,v,te).normalize(),u.push(w.x,w.y,w.z),p.push(O,1-I),P.push(f++)}y.push(P)}for(let S=0;S<i;S++)for(let P=0;P<s;P++){let I=y[P][S],L=y[P+1][S],U=y[P+1][S+1],O=y[P][S+1];(t>0||P!==0)&&(d.push(I,L,O),T+=3),(r>0||P!==s-1)&&(d.push(L,U,O),T+=3)}c.addGroup(m,T,0),m+=T}function M(w){let A=f,T=new pe,v=new k,S=0,P=w===!0?t:r,I=w===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,g*I,0),u.push(0,I,0),p.push(.5,.5),f++;let L=f;for(let U=0;U<=i;U++){let O=U/i*l+o,F=Math.cos(O),G=Math.sin(O);v.x=P*G,v.y=g*I,v.z=P*F,h.push(v.x,v.y,v.z),u.push(0,I,0),T.x=F*.5+.5,T.y=G*.5*I+.5,p.push(T.x,T.y),f++}for(let U=0;U<i;U++){let O=A+U,F=L+U;w===!0?d.push(F,F+1,O):d.push(F+1,F,O),S+=3}c.addGroup(m,S,w===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lf(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,a=this.getPoint(0),i=0;t.push(0);for(let s=1;s<=e;s++)r=this.getPoint(s/e),i+=r.distanceTo(a),t.push(i),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),a=0,i=r.length,s;t?s=t:s=e*r[i-1];let n=0,o=i-1,l;for(;n<=o;)if(a=Math.floor(n+(o-n)/2),l=r[a]-s,l<0)n=a+1;else if(l>0)o=a-1;else{o=a;break}if(a=o,r[a]===s)return a/(i-1);let c=r[a],d=r[a+1]-c,h=(s-c)/d;return(a+h)/(i-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let i=this.getPoint(r),s=this.getPoint(a),n=t||(i.isVector2?new pe:new k);return n.copy(s).sub(i).normalize(),n}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new k,a=[],i=[],s=[],n=new k,o=new Ct;for(let u=0;u<=e;u++){let p=u/e;a[u]=this.getTangentAt(p,new k)}i[0]=new k,s[0]=new k;let l=Number.MAX_VALUE,c=Math.abs(a[0].x),d=Math.abs(a[0].y),h=Math.abs(a[0].z);c<=l&&(l=c,r.set(1,0,0)),d<=l&&(l=d,r.set(0,1,0)),h<=l&&r.set(0,0,1),n.crossVectors(a[0],r).normalize(),i[0].crossVectors(a[0],n),s[0].crossVectors(a[0],i[0]);for(let u=1;u<=e;u++){if(i[u]=i[u-1].clone(),s[u]=s[u-1].clone(),n.crossVectors(a[u-1],a[u]),n.length()>Number.EPSILON){n.normalize();let p=Math.acos(dt(a[u-1].dot(a[u]),-1,1));i[u].applyMatrix4(o.makeRotationAxis(n,p))}s[u].crossVectors(a[u],i[u])}if(t===!0){let u=Math.acos(dt(i[0].dot(i[e]),-1,1));u/=e,a[0].dot(n.crossVectors(i[0],i[e]))>0&&(u=-u);for(let p=1;p<=e;p++)i[p].applyMatrix4(o.makeRotationAxis(a[p],u*p)),s[p].crossVectors(a[p],i[p])}return{tangents:a,normals:i,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tu=class extends Ta{constructor(e=0,t=0,r=1,a=1,i=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=i,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new pe){let r=t,a=Math.PI*2,i=this.aEndAngle-this.aStartAngle,s=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=a;for(;i>a;)i-=a;i<Number.EPSILON&&(s?i=0:i=a),this.aClockwise===!0&&!s&&(i===a?i=-a:i=i-a);let n=this.aStartAngle+e*i,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=o-this.aX,u=l-this.aY;o=h*c-u*d+this.aX,l=h*d+u*c+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fy=class extends Tu{constructor(e,t,r,a,i,s){super(e,t,r,r,a,i,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let e=0,t=0,r=0,a=0;function i(s,n,o,l){e=s,t=o,r=-3*s+3*n-2*o-l,a=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,c){i(n,o,c*(o-s),c*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,c,d,h){let u=(n-s)/c-(o-s)/(c+d)+(o-n)/d,p=(o-n)/d-(l-n)/(d+h)+(l-o)/h;u*=d,p*=d,i(n,o,u,p)},calc:function(s){let n=s*s,o=n*s;return e+t*s+r*n+a*o}}}var Bp=new k,zp=new k,md=new Eu,fd=new Eu,gd=new Eu,$y=class extends Ta{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new k){let r=t,a=this.points,i=a.length,s=(i-(this.closed?0:1))*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/i)+1)*i:o===0&&n===i-1&&(n=i-2,o=1);let l,c;this.closed||n>0?l=a[(n-1)%i]:(zp.subVectors(a[0],a[1]).add(a[0]),l=zp);let d=a[n%i],h=a[(n+1)%i];if(this.closed||n+2<i?c=a[(n+2)%i]:(Bp.subVectors(a[i-1],a[i-2]).add(a[i-1]),c=Bp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(h),u),y=Math.pow(h.distanceToSquared(c),u);f<1e-4&&(f=1),p<1e-4&&(p=f),y<1e-4&&(y=f),md.initNonuniformCatmullRom(l.x,d.x,h.x,c.x,p,f,y),fd.initNonuniformCatmullRom(l.y,d.y,h.y,c.y,p,f,y),gd.initNonuniformCatmullRom(l.z,d.z,h.z,c.z,p,f,y)}else this.curveType==="catmullrom"&&(md.initCatmullRom(l.x,d.x,h.x,c.x,this.tension),fd.initCatmullRom(l.y,d.y,h.y,c.y,this.tension),gd.initCatmullRom(l.z,d.z,h.z,c.z,this.tension));return r.set(md.calc(o),fd.calc(o),gd.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(new k().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vp(e,t,r,a,i){let s=(a-t)*.5,n=(i-r)*.5,o=e*e,l=e*o;return(2*r-2*a+s+n)*l+(-3*r+3*a-2*s-n)*o+s*e+r}function By(e,t){let r=1-e;return r*r*t}function zy(e,t){return 2*(1-e)*e*t}function Vy(e,t){return e*e*t}function Fn(e,t,r,a){return By(e,t)+zy(e,r)+Vy(e,a)}function Gy(e,t){let r=1-e;return r*r*r*t}function Hy(e,t){let r=1-e;return 3*r*r*e*t}function Wy(e,t){return 3*(1-e)*e*e*t}function jy(e,t){return e*e*e*t}function $n(e,t,r,a,i){return Gy(e,t)+Hy(e,r)+Wy(e,a)+jy(e,i)}var cf=class extends Ta{constructor(e=new pe,t=new pe,r=new pe,a=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new pe){let r=t,a=this.v0,i=this.v1,s=this.v2,n=this.v3;return r.set($n(e,a.x,i.x,s.x,n.x),$n(e,a.y,i.y,s.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qy=class extends Ta{constructor(e=new k,t=new k,r=new k,a=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new k){let r=t,a=this.v0,i=this.v1,s=this.v2,n=this.v3;return r.set($n(e,a.x,i.x,s.x,n.x),$n(e,a.y,i.y,s.y,n.y),$n(e,a.z,i.z,s.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},df=class extends Ta{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xy=class extends Ta{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uf=class extends Ta{constructor(e=new pe,t=new pe,r=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new pe){let r=t,a=this.v0,i=this.v1,s=this.v2;return r.set(Fn(e,a.x,i.x,s.x),Fn(e,a.y,i.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yy=class extends Ta{constructor(e=new k,t=new k,r=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new k){let r=t,a=this.v0,i=this.v1,s=this.v2;return r.set(Fn(e,a.x,i.x,s.x),Fn(e,a.y,i.y,s.y),Fn(e,a.z,i.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hf=class extends Ta{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let r=t,a=this.points,i=(a.length-1)*e,s=Math.floor(i),n=i-s,o=a[s===0?s:s-1],l=a[s],c=a[s>a.length-2?a.length-1:s+1],d=a[s>a.length-3?a.length-1:s+2];return r.set(Vp(n,o.x,l.x,c.x,d.x),Vp(n,o.y,l.y,c.y,d.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(new pe().fromArray(a))}return this}},du=Object.freeze({__proto__:null,ArcCurve:Fy,CatmullRomCurve3:$y,CubicBezierCurve:cf,CubicBezierCurve3:qy,EllipseCurve:Tu,LineCurve:df,LineCurve3:Xy,QuadraticBezierCurve:uf,QuadraticBezierCurve3:Yy,SplineCurve:hf}),Zy=class extends Ta{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new du[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),a=this.getCurveLengths(),i=0;for(;i<a.length;){if(a[i]>=r){let s=a[i]-r,n=this.curves[i],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,a=this.curves.length;r<a;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let a=0,i=this.curves;a<i.length;a++){let s=i[a],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let c=o[l];r&&r.equals(c)||(t.push(c),r=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let a=e.curves[t];this.curves.push(new du[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},Gp=class extends Zy{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new df(this.currentPoint.clone(),new pe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,a){let i=new uf(this.currentPoint.clone(),new pe(e,t),new pe(r,a));return this.curves.push(i),this.currentPoint.set(r,a),this}bezierCurveTo(e,t,r,a,i,s){let n=new cf(this.currentPoint.clone(),new pe(e,t),new pe(r,a),new pe(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new hf(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,a,i,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,r,a,i,s),this}absarc(e,t,r,a,i,s){return this.absellipse(e,t,r,r,a,i,s),this}ellipse(e,t,r,a,i,s,n,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,r,a,i,s,n,o),this}absellipse(e,t,r,a,i,s,n,o){let l=new Tu(e,t,r,a,i,s,n,o);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Au=class extends Gp{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,a=this.holes.length;r<a;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let a=e.holes[t];this.holes.push(new Gp().fromJSON(a))}return this}};function Jy(e,t,r=2){let a=t&&t.length,i=a?t[0]*r:e.length,s=pf(e,0,i,r,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,c;if(a&&(s=rb(e,t,s,r)),e.length>80*r){o=e[0],l=e[1];let d=o,h=l;for(let u=r;u<i;u+=r){let p=e[u],f=e[u+1];p<o&&(o=p),f<l&&(l=f),p>d&&(d=p),f>h&&(h=f)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Vn(s,n,r,o,l,c,0),n}function pf(e,t,r,a,i){let s;if(i===pb(e,t,r,a)>0)for(let n=t;n<r;n+=a)s=Hp(n/a|0,e[n],e[n+1],s);else for(let n=r-a;n>=t;n-=a)s=Hp(n/a|0,e[n],e[n+1],s);return s&&Ys(s,s.next)&&(Hn(s),s=s.next),s}function es(e,t){if(!e)return e;t||(t=e);let r=e,a;do if(a=!1,!r.steiner&&(Ys(r,r.next)||Ut(r.prev,r,r.next)===0)){if(Hn(r),r=t=r.prev,r===r.next)break;a=!0}else r=r.next;while(a||r!==t);return t}function Vn(e,t,r,a,i,s,n){if(!e)return;!n&&s&&ob(e,a,i,s);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(s?Qy(e,a,i,s):Ky(e)){t.push(l.i,e.i,c.i),Hn(e),e=c.next,o=c.next;continue}if(e=c,e===o){n?n===1?(e=eb(es(e),t),Vn(e,t,r,a,i,s,2)):n===2&&tb(e,t,r,a,i,s):Vn(es(e),t,r,a,i,s,1);break}}}function Ky(e){let t=e.prev,r=e,a=e.next;if(Ut(t,r,a)>=0)return!1;let i=t.x,s=r.x,n=a.x,o=t.y,l=r.y,c=a.y,d=Math.min(i,s,n),h=Math.min(o,l,c),u=Math.max(i,s,n),p=Math.max(o,l,c),f=a.next;for(;f!==t;){if(f.x>=d&&f.x<=u&&f.y>=h&&f.y<=p&&On(i,o,s,l,n,c,f.x,f.y)&&Ut(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Qy(e,t,r,a){let i=e.prev,s=e,n=e.next;if(Ut(i,s,n)>=0)return!1;let o=i.x,l=s.x,c=n.x,d=i.y,h=s.y,u=n.y,p=Math.min(o,l,c),f=Math.min(d,h,u),y=Math.max(o,l,c),g=Math.max(d,h,u),m=uu(p,f,t,r,a),_=uu(y,g,t,r,a),M=e.prevZ,w=e.nextZ;for(;M&&M.z>=m&&w&&w.z<=_;){if(M.x>=p&&M.x<=y&&M.y>=f&&M.y<=g&&M!==i&&M!==n&&On(o,d,l,h,c,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=p&&w.x<=y&&w.y>=f&&w.y<=g&&w!==i&&w!==n&&On(o,d,l,h,c,u,w.x,w.y)&&Ut(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=y&&M.y>=f&&M.y<=g&&M!==i&&M!==n&&On(o,d,l,h,c,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=_;){if(w.x>=p&&w.x<=y&&w.y>=f&&w.y<=g&&w!==i&&w!==n&&On(o,d,l,h,c,u,w.x,w.y)&&Ut(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function eb(e,t){let r=e;do{let a=r.prev,i=r.next.next;!Ys(a,i)&&ff(a,r,r.next,i)&&Gn(a,i)&&Gn(i,a)&&(t.push(a.i,r.i,i.i),Hn(r),Hn(r.next),r=e=i),r=r.next}while(r!==e);return es(r)}function tb(e,t,r,a,i,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&db(n,o)){let l=gf(n,o);n=es(n,n.next),l=es(l,l.next),Vn(n,t,r,a,i,s,0),Vn(l,t,r,a,i,s,0);return}o=o.next}n=n.next}while(n!==e)}function rb(e,t,r,a){let i=[];for(let s=0,n=t.length;s<n;s++){let o=t[s]*a,l=s<n-1?t[s+1]*a:e.length,c=pf(e,o,l,a,!1);c===c.next&&(c.steiner=!0),i.push(cb(c))}i.sort(ab);for(let s=0;s<i.length;s++)r=ib(i[s],r);return r}function ab(e,t){let r=e.x-t.x;if(r===0&&(r=e.y-t.y,r===0)){let a=(e.next.y-e.y)/(e.next.x-e.x),i=(t.next.y-t.y)/(t.next.x-t.x);r=a-i}return r}function ib(e,t){let r=sb(e,t);if(!r)return t;let a=gf(r,e);return es(a,a.next),es(r,r.next)}function sb(e,t){let r=t,a=e.x,i=e.y,s=-1/0,n;if(Ys(e,r))return r;do{if(Ys(e,r.next))return r.next;if(i<=r.y&&i>=r.next.y&&r.next.y!==r.y){let h=r.x+(i-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(h<=a&&h>s&&(s=h,n=r.x<r.next.x?r:r.next,h===a))return n}r=r.next}while(r!==t);if(!n)return null;let o=n,l=n.x,c=n.y,d=1/0;r=n;do{if(a>=r.x&&r.x>=l&&a!==r.x&&mf(i<c?a:s,i,l,c,i<c?s:a,i,r.x,r.y)){let h=Math.abs(i-r.y)/(a-r.x);Gn(r,e)&&(h<d||h===d&&(r.x>n.x||r.x===n.x&&nb(n,r)))&&(n=r,d=h)}r=r.next}while(r!==o);return n}function nb(e,t){return Ut(e.prev,e,t.prev)<0&&Ut(t.next,e,e.next)<0}function ob(e,t,r,a){let i=e;do i.z===0&&(i.z=uu(i.x,i.y,t,r,a)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,lb(i)}function lb(e){let t,r=1;do{let a=e,i;e=null;let s=null;for(t=0;a;){t++;let n=a,o=0;for(let c=0;c<r&&(o++,n=n.nextZ,!!n);c++);let l=r;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||a.z<=n.z)?(i=a,a=a.nextZ,o--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:e=i,i.prevZ=s,s=i;a=n}s.nextZ=null,r*=2}while(t>1);return e}function uu(e,t,r,a,i){return e=(e-r)*i|0,t=(t-a)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function cb(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function mf(e,t,r,a,i,s,n,o){return(i-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(a-o)>=(r-n)*(t-o)&&(r-n)*(s-o)>=(i-n)*(a-o)}function On(e,t,r,a,i,s,n,o){return!(e===n&&t===o)&&mf(e,t,r,a,i,s,n,o)}function db(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ub(e,t)&&(Gn(e,t)&&Gn(t,e)&&hb(e,t)&&(Ut(e.prev,e,t.prev)||Ut(e,t.prev,t))||Ys(e,t)&&Ut(e.prev,e,e.next)>0&&Ut(t.prev,t,t.next)>0)}function Ut(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function Ys(e,t){return e.x===t.x&&e.y===t.y}function ff(e,t,r,a){let i=tl(Ut(e,t,r)),s=tl(Ut(e,t,a)),n=tl(Ut(r,a,e)),o=tl(Ut(r,a,t));return!!(i!==s&&n!==o||i===0&&el(e,r,t)||s===0&&el(e,a,t)||n===0&&el(r,e,a)||o===0&&el(r,t,a))}function el(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function tl(e){return e>0?1:e<0?-1:0}function ub(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&ff(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function Gn(e,t){return Ut(e.prev,e,e.next)<0?Ut(e,t,e.next)>=0&&Ut(e,e.prev,t)>=0:Ut(e,t,e.prev)<0||Ut(e,e.next,t)<0}function hb(e,t){let r=e,a=!1,i=(e.x+t.x)/2,s=(e.y+t.y)/2;do r.y>s!=r.next.y>s&&r.next.y!==r.y&&i<(r.next.x-r.x)*(s-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==e);return a}function gf(e,t){let r=hu(e.i,e.x,e.y),a=hu(t.i,t.x,t.y),i=e.next,s=t.prev;return e.next=t,t.prev=e,r.next=i,i.prev=r,a.next=r,r.prev=a,s.next=a,a.prev=s,a}function Hp(e,t,r,a){let i=hu(e,t,r);return a?(i.next=a.next,i.prev=a,a.next.prev=i,a.next=i):(i.prev=i,i.next=i),i}function Hn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hu(e,t,r){return{i:e,x:t,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pb(e,t,r,a){let i=0;for(let s=t,n=r-a;s<r;s+=a)i+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return i}var mb=class{static triangulate(e,t,r=2){return Jy(e,t,r)}},rl=class vf{static area(t){let r=t.length,a=0;for(let i=r-1,s=0;s<r;i=s++)a+=t[i].x*t[s].y-t[s].x*t[i].y;return a*.5}static isClockWise(t){return vf.area(t)<0}static triangulateShape(t,r){let a=[],i=[],s=[];Wp(t),jp(a,t);let n=t.length;r.forEach(Wp);for(let l=0;l<r.length;l++)i.push(n),n+=r[l].length,jp(a,r[l]);let o=mb.triangulate(a,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Wp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function jp(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var yf=class bf extends Gt{constructor(t=new Au([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let a=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];n(c)}this.setAttribute("position",new Nt(i,3)),this.setAttribute("uv",new Nt(s,2)),this.computeVertexNormals();function n(o){let l=[],c=r.curveSegments!==void 0?r.curveSegments:12,d=r.steps!==void 0?r.steps:1,h=r.depth!==void 0?r.depth:1,u=r.bevelEnabled!==void 0?r.bevelEnabled:!0,p=r.bevelThickness!==void 0?r.bevelThickness:.2,f=r.bevelSize!==void 0?r.bevelSize:p-.1,y=r.bevelOffset!==void 0?r.bevelOffset:0,g=r.bevelSegments!==void 0?r.bevelSegments:3,m=r.extrudePath,_=r.UVGenerator!==void 0?r.UVGenerator:fb,M,w=!1,A,T,v,S;if(m){M=m.getSpacedPoints(d),w=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(d,K),T=new k,v=new k,S=new k}u||(g=0,p=0,f=0,y=0);let P=o.extractPoints(c),I=P.shape,L=P.holes;!rl.isClockWise(I)&&(I=I.reverse());for(let K=0,X=L.length;K<X;K++){let Y=L[K];rl.isClockWise(Y)&&(L[K]=Y.reverse())}function U(K){let X=10000000000000001e-36,Y=K[0];for(let ne=1;ne<=K.length;ne++){let he=ne%K.length,Ae=K[he],Le=Ae.x-Y.x,Je=Ae.y-Y.y,Fe=Le*Le+Je*Je,Ue=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(Y.x),Math.abs(Y.y)),C=X*Ue*Ue;if(Fe<=C){K.splice(he,1),ne--;continue}Y=Ae}}U(I),L.forEach(U);let O=L.length,F=I;for(let K=0;K<O;K++){let X=L[K];I=I.concat(X)}function G(K,X,Y){return X||Qe("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(X,Y)}let te=I.length;function z(K,X,Y){let ne,he,Ae,Le=K.x-X.x,Je=K.y-X.y,Fe=Y.x-K.x,Ue=Y.y-K.y,C=Le*Le+Je*Je,ft=Le*Ue-Je*Fe;if(Math.abs(ft)>Number.EPSILON){let He=Math.sqrt(C),bt=Math.sqrt(Fe*Fe+Ue*Ue),ge=X.x-Je/He,ht=X.y+Le/He,Ge=Y.x-Ue/bt,Ye=Y.y+Fe/bt,kt=((Ge-ge)*Ue-(Ye-ht)*Fe)/(Le*Ue-Je*Fe);ne=ge+Le*kt-K.x,he=ht+Je*kt-K.y;let E=ne*ne+he*he;if(E<=2)return new pe(ne,he);Ae=Math.sqrt(E/2)}else{let He=!1;Le>Number.EPSILON?Fe>Number.EPSILON&&(He=!0):Le<-Number.EPSILON?Fe<-Number.EPSILON&&(He=!0):Math.sign(Je)===Math.sign(Ue)&&(He=!0),He?(ne=-Je,he=Le,Ae=Math.sqrt(C)):(ne=Le,he=Je,Ae=Math.sqrt(C/2))}return new pe(ne/Ae,he/Ae)}let re=[];for(let K=0,X=F.length,Y=X-1,ne=K+1;K<X;K++,Y++,ne++)Y===X&&(Y=0),ne===X&&(ne=0),re[K]=z(F[K],F[Y],F[ne]);let j=[],Z,Ee=re.concat();for(let K=0,X=O;K<X;K++){let Y=L[K];Z=[];for(let ne=0,he=Y.length,Ae=he-1,Le=ne+1;ne<he;ne++,Ae++,Le++)Ae===he&&(Ae=0),Le===he&&(Le=0),Z[ne]=z(Y[ne],Y[Ae],Y[Le]);j.push(Z),Ee=Ee.concat(Z)}let Ne;if(g===0)Ne=rl.triangulateShape(F,L);else{let K=[],X=[];for(let Y=0;Y<g;Y++){let ne=Y/g,he=p*Math.cos(ne*Math.PI/2),Ae=f*Math.sin(ne*Math.PI/2)+y;for(let Le=0,Je=F.length;Le<Je;Le++){let Fe=G(F[Le],re[Le],Ae);ae(Fe.x,Fe.y,-he),ne===0&&K.push(Fe)}for(let Le=0,Je=O;Le<Je;Le++){let Fe=L[Le];Z=j[Le];let Ue=[];for(let C=0,ft=Fe.length;C<ft;C++){let He=G(Fe[C],Z[C],Ae);ae(He.x,He.y,-he),ne===0&&Ue.push(He)}ne===0&&X.push(Ue)}}Ne=rl.triangulateShape(K,X)}let ee=Ne.length,W=f+y;for(let K=0;K<te;K++){let X=u?G(I[K],Ee[K],W):I[K];w?(v.copy(A.normals[0]).multiplyScalar(X.x),T.copy(A.binormals[0]).multiplyScalar(X.y),S.copy(M[0]).add(v).add(T),ae(S.x,S.y,S.z)):ae(X.x,X.y,0)}for(let K=1;K<=d;K++)for(let X=0;X<te;X++){let Y=u?G(I[X],Ee[X],W):I[X];w?(v.copy(A.normals[K]).multiplyScalar(Y.x),T.copy(A.binormals[K]).multiplyScalar(Y.y),S.copy(M[K]).add(v).add(T),ae(S.x,S.y,S.z)):ae(Y.x,Y.y,h/d*K)}for(let K=g-1;K>=0;K--){let X=K/g,Y=p*Math.cos(X*Math.PI/2),ne=f*Math.sin(X*Math.PI/2)+y;for(let he=0,Ae=F.length;he<Ae;he++){let Le=G(F[he],re[he],ne);ae(Le.x,Le.y,h+Y)}for(let he=0,Ae=L.length;he<Ae;he++){let Le=L[he];Z=j[he];for(let Je=0,Fe=Le.length;Je<Fe;Je++){let Ue=G(Le[Je],Z[Je],ne);w?ae(Ue.x,Ue.y+M[d-1].y,M[d-1].x+Y):ae(Ue.x,Ue.y,h+Y)}}}se(),me();function se(){let K=i.length/3;if(u){let X=0,Y=te*X;for(let ne=0;ne<ee;ne++){let he=Ne[ne];Be(he[2]+Y,he[1]+Y,he[0]+Y)}X=d+g*2,Y=te*X;for(let ne=0;ne<ee;ne++){let he=Ne[ne];Be(he[0]+Y,he[1]+Y,he[2]+Y)}}else{for(let X=0;X<ee;X++){let Y=Ne[X];Be(Y[2],Y[1],Y[0])}for(let X=0;X<ee;X++){let Y=Ne[X];Be(Y[0]+te*d,Y[1]+te*d,Y[2]+te*d)}}a.addGroup(K,i.length/3-K,0)}function me(){let K=i.length/3,X=0;fe(F,X),X+=F.length;for(let Y=0,ne=L.length;Y<ne;Y++){let he=L[Y];fe(he,X),X+=he.length}a.addGroup(K,i.length/3-K,1)}function fe(K,X){let Y=K.length;for(;--Y>=0;){let ne=Y,he=Y-1;he<0&&(he=K.length-1);for(let Ae=0,Le=d+g*2;Ae<Le;Ae++){let Je=te*Ae,Fe=te*(Ae+1),Ue=X+ne+Je,C=X+he+Je,ft=X+he+Fe,He=X+ne+Fe;ie(Ue,C,ft,He)}}}function ae(K,X,Y){l.push(K),l.push(X),l.push(Y)}function Be(K,X,Y){J(K),J(X),J(Y);let ne=i.length/3,he=_.generateTopUV(a,i,ne-3,ne-2,ne-1);be(he[0]),be(he[1]),be(he[2])}function ie(K,X,Y,ne){J(K),J(X),J(ne),J(X),J(Y),J(ne);let he=i.length/3,Ae=_.generateSideWallUV(a,i,he-6,he-3,he-2,he-1);be(Ae[0]),be(Ae[1]),be(Ae[3]),be(Ae[1]),be(Ae[2]),be(Ae[3])}function J(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function be(K){s.push(K.x),s.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,a=this.parameters.options;return gb(r,a,t)}static fromJSON(t,r){let a=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=r[t.shapes[s]];a.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new du[i.type]().fromJSON(i)),new bf(a,t.options)}},fb={generateTopUV:function(e,t,r,a,i){let s=t[r*3],n=t[r*3+1],o=t[a*3],l=t[a*3+1],c=t[i*3],d=t[i*3+1];return[new pe(s,n),new pe(o,l),new pe(c,d)]},generateSideWallUV:function(e,t,r,a,i,s){let n=t[r*3],o=t[r*3+1],l=t[r*3+2],c=t[a*3],d=t[a*3+1],h=t[a*3+2],u=t[i*3],p=t[i*3+1],f=t[i*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-d)<Math.abs(n-c)?[new pe(n,1-l),new pe(c,1-h),new pe(u,1-f),new pe(y,1-m)]:[new pe(o,1-l),new pe(d,1-h),new pe(p,1-f),new pe(g,1-m)]}};function gb(e,t,r){if(r.shapes=[],Array.isArray(e))for(let a=0,i=e.length;a<i;a++){let s=e[a];r.shapes.push(s.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var _f=class xf extends Gt{constructor(t=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],r=12,a=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:a,phiLength:i},r=Math.floor(r),i=dt(i,0,Math.PI*2);let s=[],n=[],o=[],l=[],c=[],d=1/r,h=new k,u=new pe,p=new k,f=new k,y=new k,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(f)}for(let _=0;_<=r;_++){let M=a+_*d*i,w=Math.sin(M),A=Math.cos(M);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*w,h.y=t[T].y,h.z=t[T].x*A,n.push(h.x,h.y,h.z),u.x=_/r,u.y=T/(t.length-1),o.push(u.x,u.y);let v=l[3*T+0]*w,S=l[3*T+1],P=l[3*T+0]*A;c.push(v,S,P)}}for(let _=0;_<r;_++)for(let M=0;M<t.length-1;M++){let w=M+_*t.length,A=w,T=w+t.length,v=w+t.length+1,S=w+1;s.push(A,T,S),s.push(v,S,T)}this.setIndex(s),this.setAttribute("position",new Nt(n,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xf(t.points,t.segments,t.phiStart,t.phiLength)}},kl=class wf extends Gt{constructor(t=1,r=1,a=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:a,heightSegments:i};let s=t/2,n=r/2,o=Math.floor(a),l=Math.floor(i),c=o+1,d=l+1,h=t/o,u=r/l,p=[],f=[],y=[],g=[];for(let m=0;m<d;m++){let _=m*u-n;for(let M=0;M<c;M++){let w=M*h-s;f.push(w,-_,0),y.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,w=_+c*(m+1),A=_+1+c*(m+1),T=_+1+c*m;p.push(M,w,T),p.push(w,A,T)}this.setIndex(p),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(y,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wf(t.width,t.height,t.widthSegments,t.heightSegments)}},en=class Mf extends Gt{constructor(t=1,r=32,a=16,i=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:a,phiStart:i,phiLength:s,thetaStart:n,thetaLength:o},r=Math.max(3,Math.floor(r)),a=Math.max(2,Math.floor(a));let l=Math.min(n+o,Math.PI),c=0,d=[],h=new k,u=new k,p=[],f=[],y=[],g=[];for(let m=0;m<=a;m++){let _=[],M=m/a,w=n+M*o,A=t*Math.cos(w),T=Math.sqrt(t*t-A*A),v=0;m===0&&n===0?v=.5/r:m===a&&l===Math.PI&&(v=-.5/r);for(let S=0;S<=r;S++){let P=S/r,I=i+P*s;h.x=-T*Math.cos(I),h.y=A,h.z=T*Math.sin(I),f.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(P+v,1-M),_.push(c++)}d.push(_)}for(let m=0;m<a;m++)for(let _=0;_<r;_++){let M=d[m][_+1],w=d[m][_],A=d[m+1][_],T=d[m+1][_+1];(m!==0||n>0)&&p.push(M,w,T),(m!==a-1||l<Math.PI)&&p.push(w,A,T)}this.setIndex(p),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(y,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mf(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ti=class Sf extends Gt{constructor(t=1,r=.4,a=12,i=48,s=Math.PI*2,n=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:a,tubularSegments:i,arc:s,thetaStart:n,thetaLength:o},a=Math.floor(a),i=Math.floor(i);let l=[],c=[],d=[],h=[],u=new k,p=new k,f=new k;for(let y=0;y<=a;y++){let g=n+y/a*o;for(let m=0;m<=i;m++){let _=m/i*s;p.x=(t+r*Math.cos(g))*Math.cos(_),p.y=(t+r*Math.cos(g))*Math.sin(_),p.z=r*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(p,u).normalize(),d.push(f.x,f.y,f.z),h.push(m/i),h.push(y/a)}}for(let y=1;y<=a;y++)for(let g=1;g<=i;g++){let m=(i+1)*y+g-1,_=(i+1)*(y-1)+g-1,M=(i+1)*(y-1)+g,w=(i+1)*y+g;l.push(m,_,w),l.push(_,M,w)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Zs(e){let t={};for(let r in e){t[r]={};for(let a in e[r]){let i=e[r][a];if(qp(i))i.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][a]=null):t[r][a]=i.clone();else if(Array.isArray(i))if(qp(i[0])){let s=[];for(let n=0,o=i.length;n<o;n++)s[n]=i[n].clone();t[r][a]=s}else t[r][a]=i.slice();else t[r][a]=i}}return t}function br(e){let t={};for(let r=0;r<e.length;r++){let a=Zs(e[r]);for(let i in a)t[i]=a[i]}return t}function qp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vb(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Tf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mt.workingColorSpace}var yb={clone:Zs,merge:br},bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oa=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bb,this.fragmentShader=_b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=vb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let i=this.uniforms[a].value;i&&i.isTexture?t.uniforms[a]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[a]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[a]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[a]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[a]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[a]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[a]={type:"m4",value:i.toArray()}:t.uniforms[a]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new it().setHex(a.value);break;case"v2":this.uniforms[r].value=new pe().fromArray(a.value);break;case"v3":this.uniforms[r].value=new k().fromArray(a.value);break;case"v4":this.uniforms[r].value=new Vt().fromArray(a.value);break;case"m3":this.uniforms[r].value=new at().fromArray(a.value);break;case"m4":this.uniforms[r].value=new Ct().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xb=class extends oa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return na('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){na('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wb=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mb=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function al(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Wn=class{constructor(e,t,r,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,a=t[r],i=t[r-1];r:{e:{let s;t:{a:if(!(e<a)){for(let n=r+2;;){if(a===void 0){if(e<i)break a;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===n)break;if(i=a,a=t[++r],e<a)break e}s=t.length;break t}if(!(e>=i)){let n=t[1];e<n&&(r=2,i=n);for(let o=r-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(a=i,i=t[--r-1],e>=i)break e}s=r,r=0;break t}break r}for(;r<s;){let n=r+s>>>1;e<t[n]?s=n:r=n+1}if(a=t[r],i=t[r-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,i,a)}return this.interpolate_(r,i,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,a=this.valueSize,i=e*a;for(let s=0;s!==a;++s)t[s]=r[i+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sb=class extends Wn{constructor(e,t,r,a){super(e,t,r,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dp,endingEnd:dp}}intervalChanged_(e,t,r){let a=this.parameterPositions,i=e-2,s=e+1,n=a[i],o=a[s];if(n===void 0)switch(this.getSettings_().endingStart){case up:i=e,n=2*t-r;break;case hp:i=a.length-2,n=t+a[i]-a[i+1];break;default:i=e,n=r}if(o===void 0)switch(this.getSettings_().endingEnd){case up:s=e,o=2*r-t;break;case hp:s=1,o=r+a[1]-a[0];break;default:s=e-1,o=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-r),this._offsetPrev=i*c,this._offsetNext=s*c}interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(r-t)/(a-t),f=p*p,y=f*p,g=-h*y+2*h*f-h*p,m=(1+h)*y+(-1.5-2*h)*f+(-.5+h)*p+1,_=(-1-u)*y+(1.5+u)*f+.5*p,M=u*y-u*f;for(let w=0;w!==n;++w)i[w]=g*s[c+w]+m*s[l+w]+_*s[o+w]+M*s[d+w];return i}},Tb=class extends Wn{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=(r-t)/(a-t),d=1-c;for(let h=0;h!==n;++h)i[h]=s[l+h]*d+s[o+h]*c;return i}},Eb=class extends Wn{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Ab=class extends Wn{interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=this.inTangents,d=this.outTangents;if(!c||!d){let p=(r-t)/(a-t),f=1-p;for(let y=0;y!==n;++y)i[y]=s[l+y]*f+s[o+y]*p;return i}let h=n*2,u=e-1;for(let p=0;p!==n;++p){let f=s[l+p],y=s[o+p],g=u*h+p*2,m=d[g],_=d[g+1],M=e*h+p*2,w=c[M],A=c[M+1],T=Cb(r,t,m,w,a);i[p]=Ef(T,f,_,A,y)}return i}};function Ef(e,t,r,a,i){let s=1-e;return s*s*s*t+3*s*s*e*r+3*s*e*e*a+e*e*e*i}function Rb(e,t,r,a,i){let s=1-e;return 3*s*s*(r-t)+6*s*e*(a-r)+3*e*e*(i-a)}function Cb(e,t,r,a,i){let s=(e-t)/(i-t);for(let n=0;n<8;n++){let o=Ef(s,t,r,a,i)-e;if(Math.abs(o)<1e-10)break;let l=Rb(s,t,r,a,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ea=class{constructor(e,t,r,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(r.interpolation=a),al(e.settings)&&(r.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Eb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ab(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xl:t=this.InterpolantFactoryMethodDiscrete;break;case iu:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break;case cp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Ze("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xl;case this.InterpolantFactoryMethodLinear:return iu;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return cp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]+=e;al(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]*=e;al(this.settings)&&(Yp(this.settings.inTangents,e),Yp(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,a=r.length,i=0,s=a-1;for(;i!==a&&r[i]<e;)++i;for(;s!==-1&&r[s]>t;)--s;if(++s,i!==0||s!==a){i>=s&&(s=Math.max(s,1),i=s-1);let n=this.getValueSize();this.times=r.slice(i,s),this.values=this.values.slice(i*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,a=this.values,i=r.length;i===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==i;n++){let o=r[n];if(typeof o=="number"&&isNaN(o)){Qe("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){Qe("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(a!==void 0&&ay(a))for(let n=0,o=a.length;n!==o;++n){let l=a[n];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),a=this.getInterpolation()===zc,i=e.length-1,s=1;for(let n=1;n<i;++n){let o=!1,l=e[n],c=e[n+1];if(l!==c&&(n!==1||l!==e[0]))if(a)o=!0;else{let d=n*r,h=d-r,u=d+r;for(let p=0;p!==r;++p){let f=t[d+p];if(f!==t[h+p]||f!==t[u+p]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let d=n*r,h=s*r;for(let u=0;u!==r;++u)t[h+u]=t[d+u]}++s}}if(i>0){e[s]=e[i];for(let n=i*r,o=s*r,l=0;l!==r;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,a=new r(this.name,e,t);return a.createInterpolant=this.createInterpolant,al(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Xp(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]+=t}function Yp(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]*=t}Ea.prototype.ValueTypeName="";Ea.prototype.TimeBufferType=Float32Array;Ea.prototype.ValueBufferType=Float32Array;Ea.prototype.DefaultInterpolation=iu;var jn=class extends Ea{constructor(e,t,r){super(e,t,r)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=xl;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pb=class extends Ea{constructor(e,t,r,a){super(e,t,r,a)}};Pb.prototype.ValueTypeName="color";var Lb=class extends Ea{constructor(e,t,r,a){super(e,t,r,a)}};Lb.prototype.ValueTypeName="number";var Nb=class extends Wn{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(r-t)/(a-t),l=e*n;for(let c=l+n;l!==c;l+=4)rs.slerpFlat(i,0,s,l-n,s,l,o);return i}},Af=class extends Ea{constructor(e,t,r,a){super(e,t,r,a)}InterpolantFactoryMethodLinear(e){return new Nb(this.times,this.values,this.getValueSize(),e)}};Af.prototype.ValueTypeName="quaternion";Af.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Ea{constructor(e,t,r){super(e,t,r)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=xl;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var kb=class extends Ea{constructor(e,t,r,a){super(e,t,r,a)}};kb.prototype.ValueTypeName="vector";var Db=class{constructor(e,t,r){let a=this,i=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(c){n++,i===!1&&a.onStart!==void 0&&a.onStart(c,s,n),i=!0},this.itemEnd=function(c){s++,a.onProgress!==void 0&&a.onProgress(c,s,n),s===n&&(i=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=l.length;d<h;d+=2){let u=l[d],p=l[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ib=new Db,Ob=class{constructor(e){this.manager=e!==void 0?e:Ib,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(a,i){r.load(e,a,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ob.DEFAULT_MATERIAL_NAME="__DEFAULT";var EE=new Ct,AE=new k,RE=new k;var il=new k,sl=new rs,ya=new k,Rf=class extends Qa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,ya),ya.x===1&&ya.y===1&&ya.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,ya.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let a=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(il,sl,ya),ya.x===1&&ya.y===1&&ya.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,ya.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},_i=new k,Zp=new pe,Jp=new pe,Hr=class extends Rf{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nu*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,Jp),t.subVectors(Jp,Zp)}setViewOffset(e,t,r,a,i,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gc*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,i=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;i+=s.offsetX*a/o,t-=s.offsetY*r/l,a*=s.width/o,r*=s.height/l}let n=this.filmOffset;n!==0&&(i+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ub=class extends Rf{constructor(e=-1,t=1,r=1,a=-1,i=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=i,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,i,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2,i=r-e,s=r+e,n=a+t,o=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,s=i+l*this.view.width,n-=c*this.view.offsetY,o=n-c*this.view.height}this.projectionMatrix.makeOrthographic(i,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ns=-90,ks=1,Ru=class extends Qa{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Hr(Ns,ks,e,t);a.layers=this.layers,this.add(a);let i=new Hr(Ns,ks,e,t);i.layers=this.layers,this.add(i);let s=new Hr(Ns,ks,e,t);s.layers=this.layers,this.add(s);let n=new Hr(Ns,ks,e,t);n.layers=this.layers,this.add(n);let o=new Hr(Ns,ks,e,t);o.layers=this.layers,this.add(o);let l=new Hr(Ns,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,a,i,s,n,o]=t;for(let l of t)this.remove(l);if(e===sa)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Sl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,s,n,o,l,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let f=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(r,1,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,2,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,3,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.mipmapsAutoUpdate=f,e.setRenderTarget(r,5,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,u),e.xr.enabled=p,r.texture.needsPMREMUpdate=!0}},Fb=class extends Hr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cu="\\[\\]\\.:\\/",$b=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",Bb="[^"+Cu.replace("\\.","")+"]",zb=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Vb=/(WCOD+)?/.source.replace("WCOD",Bb),Gb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),Hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Wb=new RegExp("^"+zb+Vb+Gb+Hb+"$"),jb=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],qb=class{constructor(e,t,r){let a=r||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,i=r.length;a!==i;++a)r[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Bt=class Os{constructor(t,r,a){this.path=r,this.parsedPath=a||Os.parseTrackName(r),this.node=Os.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,a){return t&&t.isAnimationObjectGroup?new Os.Composite(t,r,a):new Os(t,r,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($b,"")}static parseTrackName(t){let r=Wb.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=a.nodeName.substring(i+1);jb.indexOf(s)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=s)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(r);if(a!==void 0)return a}if(t.children){let a=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===r||o.uuid===r)return o;let l=a(o.children);if(l)return l}return null},i=a(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)t[r++]=a[i]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,a=r.objectName,i=r.propertyName,s=r.propertyIndex;if(t||(t=Os.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(a)||nl.includes(r.objectIndex)||nl.includes(i)||nl.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let c=r.objectIndex;switch(a){case"materials":if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(c!==void 0){if(t[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let n=t[i];if(n===void 0){let c=r.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(n[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=qb;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CE=new Float32Array(1),PE=new Ct;var Gs,LE=(Gs=class{constructor(t,r,a,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,r,a,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,r=0){for(let a=0;a<4;a++)this.elements[a]=t[a+r];return this}set(t,r,a,i){let s=this.elements;return s[0]=t,s[2]=r,s[1]=a,s[3]=i,this}},Gs.prototype.isMatrix2=!0,Gs);function Kp(e,t,r,a){let i=Xb(a);switch(r){case Bm:return e*t;case Vm:return e*t/i.components*i.byteLength;case yu:return e*t/i.components*i.byteLength;case Qi:return e*t*2/i.components*i.byteLength;case bu:return e*t*2/i.components*i.byteLength;case zm:return e*t*3/i.components*i.byteLength;case xa:return e*t*4/i.components*i.byteLength;case _u:return e*t*4/i.components*i.byteLength;case pl:case ml:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fl:case gl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cd:case Ld:return Math.max(e,16)*Math.max(t,8)/4;case Rd:case Pd:return Math.max(e,8)*Math.max(t,8)/2;case Nd:case kd:case Id:case Od:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Dd:case bl:case Ud:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $d:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Bd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case zd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Vd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Gd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Hd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Wd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case jd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Xd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Zd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Jd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Kd:case Qd:case eu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tu:case ru:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _l:case au:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Xb(e){switch(e){case Wr:case Om:return{byteLength:1,components:1};case zn:case Um:case Sa:return{byteLength:2,components:1};case gu:case vu:return{byteLength:2,components:4};case Ma:case fu:case jr:return{byteLength:4,components:1};case Fm:case $m:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);function Cf(){let e=null,t=!1,r=null,a=null;function i(s,n){a=e.requestAnimationFrame(i),r(s,n)}return{start:function(){t!==!0&&r!==null&&e!==null&&(a=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(s){r=s},setContext:function(s){e=s}}}function Yb(e){let t=new WeakMap;function r(l,c){let d=l.array,h=l.usage,u=d.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,d,h),l.onUploadCallback();let f;if(d instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=e.HALF_FLOAT;else if(d instanceof Uint16Array)f=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=e.SHORT;else if(d instanceof Uint32Array)f=e.UNSIGNED_INT;else if(d instanceof Int32Array)f=e.INT;else if(d instanceof Int8Array)f=e.BYTE;else if(d instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function a(l,c,d){let h=c.array,u=c.updateRanges;if(e.bindBuffer(d,l),u.length===0)e.bufferSubData(d,0,h);else{u.sort(i);let p=0;for(let f=1;f<u.length;f++){let y=u[p],g=u[f];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,u[p]=g)}u.length=p+1;for(let f=0,y=u.length;f<y;f++){let g=u[f];e.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function n(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,r(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(d.buffer,l,c),d.version=l.version}}return{get:s,remove:n,update:o}}var Zb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,c_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,__=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T_="gl_FragColor = linearToOutputTexel( gl_FragColor );",E_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,z_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,V_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,X_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,s1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,b1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,D1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,H1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,X1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ax=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ix=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_x=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ax=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:Zb,alphahash_pars_fragment:Jb,alphamap_fragment:Kb,alphamap_pars_fragment:Qb,alphatest_fragment:e_,alphatest_pars_fragment:t_,aomap_fragment:r_,aomap_pars_fragment:a_,batching_pars_vertex:i_,batching_vertex:s_,begin_vertex:n_,beginnormal_vertex:o_,bsdfs:l_,iridescence_fragment:c_,bumpmap_pars_fragment:d_,clipping_planes_fragment:u_,clipping_planes_pars_fragment:h_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:f_,color_pars_fragment:g_,color_pars_vertex:v_,color_vertex:y_,common:b_,defaultnormal_vertex:__,displacementmap_pars_vertex:x_,displacementmap_vertex:w_,emissivemap_fragment:M_,emissivemap_pars_fragment:S_,colorspace_fragment:T_,colorspace_pars_fragment:E_,envmap_fragment:A_,envmap_common_pars_fragment:R_,envmap_pars_fragment:C_,envmap_pars_vertex:P_,envmap_physical_pars_fragment:z_,envmap_vertex:L_,fog_vertex:N_,fog_pars_vertex:k_,fog_fragment:D_,fog_pars_fragment:I_,gradientmap_pars_fragment:O_,lightmap_pars_fragment:U_,lights_lambert_fragment:F_,lights_lambert_pars_fragment:$_,lights_pars_begin:B_,lights_toon_fragment:V_,lights_toon_pars_fragment:G_,lights_phong_fragment:H_,lights_phong_pars_fragment:W_,lights_physical_fragment:j_,lights_physical_pars_fragment:q_,lights_fragment_begin:X_,lights_fragment_maps:Y_,lights_fragment_end:Z_,lightprobes_pars_fragment:J_,logdepthbuf_fragment:K_,logdepthbuf_pars_fragment:Q_,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:r1,map_pars_fragment:a1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:o1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:d1,morphtarget_pars_vertex:u1,morphtarget_vertex:h1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:f1,normal_pars_vertex:g1,normal_vertex:v1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:b1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:w1,opaque_fragment:M1,packing:S1,premultiplied_alpha_fragment:T1,project_vertex:E1,dithering_fragment:A1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:N1,shadowmap_vertex:k1,shadowmask_pars_fragment:D1,skinbase_vertex:I1,skinning_pars_vertex:O1,skinning_vertex:U1,skinnormal_vertex:F1,specularmap_fragment:$1,specularmap_pars_fragment:B1,tonemapping_fragment:z1,tonemapping_pars_fragment:V1,transmission_fragment:G1,transmission_pars_fragment:H1,uv_pars_fragment:W1,uv_pars_vertex:j1,uv_vertex:q1,worldpos_vertex:X1,background_vert:Y1,background_frag:Z1,backgroundCube_vert:J1,backgroundCube_frag:K1,cube_vert:Q1,cube_frag:ex,depth_vert:tx,depth_frag:rx,distance_vert:ax,distance_frag:ix,equirect_vert:sx,equirect_frag:nx,linedashed_vert:ox,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:dx,meshlambert_vert:ux,meshlambert_frag:hx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:fx,meshnormal_frag:gx,meshphong_vert:vx,meshphong_frag:yx,meshphysical_vert:bx,meshphysical_frag:_x,meshtoon_vert:xx,meshtoon_frag:wx,points_vert:Mx,points_frag:Sx,shadow_vert:Tx,shadow_frag:Ex,sprite_vert:Ax,sprite_frag:Rx},Lu=class extends wa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new af(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Nl(5,5,5),i=new oa({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Tr,blending:Us});i.uniforms.tEquirect.value=t;let s=new _r(a,i),n=t.minFilter;return t.minFilter===Hs&&(t.minFilter=Sr),new Ru(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){let i=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,r,a);e.setRenderTarget(i)}},Pf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ru(1,10,null),this._boxMesh=new _r(new Nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Mi||e.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){let a=this._boxMesh,i=this._cubeCamera;a.material=r,i.renderTarget=e,i.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),i.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cl(e,t,r){return new Lu(e,{minFilter:Hs,generateMipmaps:t,type:Sa,colorSpace:wl,depthBuffer:r})}function an(e,t,r){return new oa({name:e,uniforms:t,vertexShader:ct.cube_vert,fragmentShader:r,side:Tr,blending:Us,depthTest:!1,depthWrite:!1})}function Qp(e){return an(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function em(e){return an(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cx=256,tm=256,Px=512,Lx=class{constructor(e){this._cubeMapGenerator=new Pf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let a=t*9-1,i=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,s=Math.min(Math.max(ou(6/i),16),Cx),n=Math.min(2*s,tm),o=2/n,l=2/s,c=Math.max(Math.sqrt(Math.max(i*i-l*l/3-o*o/6,0)),.25*l);r!==null&&r.width!==s&&(r.dispose(),r=null),r===null&&(r=Cl(s,!1,!1),r.texture.minFilter=Sr);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Nx());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(d.width/n),h.sourceSize.value=n,h.radius.value=s>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Mi||e.mapping===Ki?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(ou(r),tm),Px);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Nx(){return an("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Te={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},_a={basic:{uniforms:br([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:br([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:br([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:br([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:br([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new it(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:br([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:br([Te.points,Te.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:br([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:br([Te.common,Te.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:br([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:br([Te.sprite,Te.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:br([Te.common,Te.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:br([Te.lights,Te.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};_a.physical={uniforms:br([_a.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var ol={r:0,b:0,g:0},kx=new Ct,Lf=new at;Lf.set(-1,0,0,0,1,0,0,0,1);function Dx(e,t,r,a,i,s){let n=new it(0),o=i===!0?0:1,l,c,d=null,h=0,u=null,p=new WeakMap,f=null;function y(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let v=T.mapping;(v===Mi||v===Ki||v===ul||v===hl)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(A):T=t.get(T)}return T}function g(A){let T=A.background,v=p.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(A,v));let S=A.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==S){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new Lx(e)),v.renderTarget=f.fromTexture(T,S,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(A){let T=!1,v=y(A);v===null?M(n,o):v&&v.isColor&&(M(v,1),T=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?r.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(A,T){let v=y(T);v&&v.isCubeTexture?(c===void 0&&(c=new _r(new Nl(1,1,1),new oa({name:"BackgroundCubeMaterial",uniforms:Zs(_a.backgroundCube.uniforms),vertexShader:_a.backgroundCube.vertexShader,fragmentShader:_a.backgroundCube.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Tt,(d!==v||h!==v.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,u=e.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _r(new kl(2,2),new oa({name:"BackgroundMaterial",uniforms:Zs(_a.background.uniforms),vertexShader:_a.background.vertexShader,fragmentShader:_a.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,d=v,h=v.version,u=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,T){A.getRGB(ol,Tf(e)),r.buffers.color.setClear(ol.r,ol.g,ol.b,T,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return n},setClearColor:function(A,T=1){n.set(A),o=T,M(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(n,o)},render:m,addToRenderList:_,dispose:w}}function Ix(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},i=u(null),s=i,n=!1;function o(L,U,O,F,G){let te=!1,z=h(L,F,O,U);s!==z&&(s=z,c(s.object)),te=p(L,F,O,G),te&&f(L,F,O,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(te||n)&&(n=!1,w(L,U,O,F),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function d(L){return e.deleteVertexArray(L)}function h(L,U,O,F){let G=F.wireframe===!0,te=a[U.id];te===void 0&&(te={},a[U.id]=te);let z=L.isInstancedMesh===!0?L.id:0,re=te[z];re===void 0&&(re={},te[z]=re);let j=re[O.id];j===void 0&&(j={},re[O.id]=j);let Z=j[G];return Z===void 0&&(Z=u(l()),j[G]=Z),Z}function u(L){let U=[],O=[],F=[];for(let G=0;G<r;G++)U[G]=0,O[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:F,object:L,attributes:{},index:null}}function p(L,U,O,F){let G=s.attributes,te=U.attributes,z=0,re=O.getAttributes();for(let j in re)if(re[j].location>=0){let Z=G[j],Ee=te[j];if(Ee===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Ee=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Ee=L.instanceColor)),Z===void 0||Z.attribute!==Ee||Ee&&Z.data!==Ee.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function f(L,U,O,F){let G={},te=U.attributes,z=0,re=O.getAttributes();for(let j in re)if(re[j].location>=0){let Z=te[j];Z===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let Ee={};Ee.attribute=Z,Z&&Z.data&&(Ee.data=Z.data),G[j]=Ee,z++}s.attributes=G,s.attributesNum=z,s.index=F}function y(){let L=s.newAttributes;for(let U=0,O=L.length;U<O;U++)L[U]=0}function g(L){m(L,0)}function m(L,U){let O=s.newAttributes,F=s.enabledAttributes,G=s.attributeDivisors;O[L]=1,F[L]===0&&(e.enableVertexAttribArray(L),F[L]=1),G[L]!==U&&(e.vertexAttribDivisor(L,U),G[L]=U)}function _(){let L=s.newAttributes,U=s.enabledAttributes;for(let O=0,F=U.length;O<F;O++)U[O]!==L[O]&&(e.disableVertexAttribArray(O),U[O]=0)}function M(L,U,O,F,G,te,z){z===!0?e.vertexAttribIPointer(L,U,O,G,te):e.vertexAttribPointer(L,U,O,F,G,te)}function w(L,U,O,F){y();let G=F.attributes,te=O.getAttributes(),z=U.defaultAttributeValues;for(let re in te){let j=te[re];if(j.location>=0){let Z=G[re];if(Z===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let Ee=Z.normalized,Ne=Z.itemSize,ee=t.get(Z);if(ee===void 0)continue;let W=ee.buffer,se=ee.type,me=ee.bytesPerElement,fe=se===e.INT||se===e.UNSIGNED_INT||Z.gpuType===fu;if(Z.isInterleavedBufferAttribute){let ae=Z.data,Be=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ie=Z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let J=0;J<j.locationSize;J++)m(j.location+J,ae.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let J=0;J<j.locationSize;J++)g(j.location+J);e.bindBuffer(e.ARRAY_BUFFER,W);for(let J=0;J<j.locationSize;J++)M(j.location+J,Ne/j.locationSize,se,Ee,Be*me,(ie+Ne/j.locationSize*J)*me,fe)}else{if(Z.isInstancedBufferAttribute){for(let ae=0;ae<j.locationSize;ae++)m(j.location+ae,Z.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ae=0;ae<j.locationSize;ae++)g(j.location+ae);e.bindBuffer(e.ARRAY_BUFFER,W);for(let ae=0;ae<j.locationSize;ae++)M(j.location+ae,Ne/j.locationSize,se,Ee,Ne*me,Ne/j.locationSize*ae*me,fe)}}else if(z!==void 0){let Ee=z[re];if(Ee!==void 0)switch(Ee.length){case 2:e.vertexAttrib2fv(j.location,Ee);break;case 3:e.vertexAttrib3fv(j.location,Ee);break;case 4:e.vertexAttrib4fv(j.location,Ee);break;default:e.vertexAttrib1fv(j.location,Ee)}}}}_()}function A(){P();for(let L in a){let U=a[L];for(let O in U){let F=U[O];for(let G in F){let te=F[G];for(let z in te)d(te[z].object),delete te[z];delete F[G]}}delete a[L]}}function T(L){if(a[L.id]===void 0)return;let U=a[L.id];for(let O in U){let F=U[O];for(let G in F){let te=F[G];for(let z in te)d(te[z].object),delete te[z];delete F[G]}}delete a[L.id]}function v(L){for(let U in a){let O=a[U];for(let F in O){let G=O[F];if(G[L.id]===void 0)continue;let te=G[L.id];for(let z in te)d(te[z].object),delete te[z];delete G[L.id]}}}function S(L){for(let U in a){let O=a[U],F=L.isInstancedMesh===!0?L.id:0,G=O[F];if(G!==void 0){for(let te in G){let z=G[te];for(let re in z)d(z[re].object),delete z[re];delete G[te]}delete O[F],Object.keys(O).length===0&&delete a[U]}}}function P(){I(),n=!0,s!==i&&(s=i,c(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Ox(e,t,r){let a;function i(l){a=l}function s(l,c){e.drawArrays(a,l,c),r.update(c,a,1)}function n(l,c,d){d!==0&&(e.drawArraysInstanced(a,l,c,d),r.update(c,a,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];r.update(h,a,1)}this.setMode=i,this.render=s,this.renderInstances=n,this.renderMultiDraw=o}function Ux(e,t,r,a){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function n(v){return!(v!==xa&&a.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Sa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Wr&&v!==jr&&!S&&a.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=r.precision!==void 0?r.precision:"highp",d=l(c);d!==c&&(Ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=r.logarithmicDepthBuffer===!0&&h===!1;r.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:w,maxSamples:A,samples:T}}function Fx(e){let t=this,r=null,a=0,i=!1,s=!1,n=new xi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||a!==0||i;return i=u,a=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){r=d(h,u,0)},this.setState=function(h,u,p){let f=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=e.get(h);if(!i||f===null||f.length===0||s&&!g)s?d(null):c();else{let _=s?0:a,M=_*4,w=m.clippingState||null;l.value=w,w=d(f,u,M,p);for(let A=0;A!==M;++A)w[A]=r[A];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==r&&(l.value=r,l.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function d(h,u,p,f){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,f!==!0||g===null){let m=p+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,w=p;M!==y;++M,w+=4)n.copy(h[M]).applyMatrix4(_,o),n.normal.toArray(g,w),g[w+3]=n.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var rm=256,$x=3,Bx=20,Nf=256,kf=16,zx=3,Vx=new k,Gx=new it,am=class Df{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,a=.1,i=100,s={}){let{size:n=256,position:o=Vx}=s,l=this._renderer;this._setSize(n);let c=this._allocateTarget(),d=this._getSourceTarget(!0);r>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Gx));let g=new Ru(a,i,d);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=y,r>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,r)),this._applyPMREM(c),c}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(rm,ou(t))}_fromTexture(t,r){t.mapping===Mi||t.mapping===Ki?this._setSize(t.image.length===0?rm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=r||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,r=Cl(t,!1,!1),a=Math.log2(t)-$x;for(let i=0;i<=a;i++)r.texture.mipmaps.push({width:t>>i,height:t>>i});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==r||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Cl(r,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hx(),this._integrationMaterial=Wx());let r=this._cubeSize,a=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(r/kf);for(let n=0;n<=a;n++){let o=Df.lodToRoughness(n,a);if(n>a-zx)s.roughness.value=o,this._cubeMapGenerator.render(t,n,this._integrationMaterial);else{let l=o>0?Math.log2(r)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,n,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=jx());let a=this._blurMaterial,i=a.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,a),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,a)}};function Hx(){return an("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wx(){return an("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jx(){return an("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qx(e){let t=new WeakMap,r=new WeakMap,a=null;function i(u,p=!1){return u==null?null:p?n(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===ul||p===hl)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let y=new Lu(f.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function n(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===ul||p===hl,y=p===Mi||p===Ki;if(f||y){let g=r.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return a===null&&(a=new am(e)),g=f?a.fromEquirectangular(u,g):a.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return f&&_&&_.height>0||y&&_&&l(_)?(a===null&&(a=new am(e)),g=f?a.fromEquirectangular(u):a.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,p){return p===ul?u.mapping=Mi:p===hl&&(u.mapping=Ki),u}function l(u){let p=0,f=6;for(let y=0;y<f;y++)u[y]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let f=r.get(p);f!==void 0&&(r.delete(p),f.dispose())}function h(){t=new WeakMap,r=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:i,dispose:h}}function Xx(e){let t={};function r(a){if(t[a]!==void 0)return t[a];let i=e.getExtension(a);return t[a]=i,i}return{has:function(a){return r(a)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(a){let i=r(a);return i===null&&na("WebGLRenderer: "+a+" extension not supported."),i}}}function Yx(e,t,r,a){let i={},s=new WeakMap,n=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id],n.unregister(f);let y=s.get(f);y&&(t.remove(y),s.delete(f)),a.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,r.memory.geometries--}function c(f,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),n.register(y,y.id,y),r.memory.geometries++),y}function d(f){let y=f.attributes;for(let g in y)t.update(y[g],e.ARRAY_BUFFER)}function h(f){let y=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,M=g.count>=65535?ef:Qm,w=new M(Math.ceil(_/3)*6,1),A=w.array;if(y!==null){let v=y.array;m=y.version;for(let S=0,P=0;S<_;S+=3){let I=v[S+0],L=v[S+1],U=v[S+2];A[P++]=I,A[P++]=L,A[P++]=L,A[P++]=U,A[P++]=U,A[P++]=I}}else{m=g.version;for(let v=0,S=0;v<_;v+=3){let P=v+0,I=v+1,L=v+2;A[S++]=P,A[S++]=I,A[S++]=I,A[S++]=L,A[S++]=L,A[S++]=P}}w.version=m;let T=s.get(f);T&&t.remove(T),s.set(f,w)}function u(f){let y=s.get(f);if(y){let g=f.index;g!==null&&y.version<g.version&&h(f)}else h(f);return s.get(f)}function p(){for(let f in i){let y=i[f].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function Zx(e,t,r){let a;function i(h){a=h}let s,n;function o(h){s=h.type,n=h.bytesPerElement}function l(h,u){e.drawElements(a,u,s,h*n),r.update(u,a,1)}function c(h,u,p){p!==0&&(e.drawElementsInstanced(a,u,s,h*n,p),r.update(u,a,p))}function d(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,u,0,s,h,0,p);let f=0;for(let y=0;y<p;y++)f+=u[y];r.update(f,a,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Jx(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function a(s,n,o){switch(r.calls++,n){case e.TRIANGLES:r.triangles+=o*(s/3);break;case e.LINES:r.lines+=o*(s/2);break;case e.LINE_STRIP:r.lines+=o*(s-1);break;case e.LINE_LOOP:r.lines+=o*s;break;case e.POINTS:r.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",n);break}}function i(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:i,update:a}}function Kx(e,t,r){let a=new WeakMap,i=new Vt;function s(n,o,l){let c=n.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=a.get(o);if(u===void 0||u.count!==h){let p=function(){S.dispose(),a.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),y===!0&&(w=2),g===!0&&(w=3);let A=o.attributes.position.count*w,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let v=new Float32Array(A*T*4*h),S=new qm(v,A,T,h);S.type=jr,S.needsUpdate=!0;let P=w*4;for(let I=0;I<h;I++){let L=m[I],U=_[I],O=M[I],F=A*T*4*I;for(let G=0;G<L.count;G++){let te=G*P;f===!0&&(i.fromBufferAttribute(L,G),v[F+te+0]=i.x,v[F+te+1]=i.y,v[F+te+2]=i.z,v[F+te+3]=0),y===!0&&(i.fromBufferAttribute(U,G),v[F+te+4]=i.x,v[F+te+5]=i.y,v[F+te+6]=i.z,v[F+te+7]=0),g===!0&&(i.fromBufferAttribute(O,G),v[F+te+8]=i.x,v[F+te+9]=i.y,v[F+te+10]=i.z,v[F+te+11]=O.itemSize===4?i.w:1)}}u={count:h,texture:S,size:new pe(A,T)},a.set(o,u),o.addEventListener("dispose",p)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",n.morphTexture,r);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",f),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:s}}function Qx(e,t,r,a,i){let s=new WeakMap;function n(c){let d=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(r.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&r.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return u}function o(){s=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),a.releaseStatesOfObject(d),r.remove(d.instanceMatrix),d.instanceColor!==null&&r.remove(d.instanceColor)}return{update:n,dispose:o}}var ew={[Rm]:"LINEAR_TONE_MAPPING",[Cm]:"REINHARD_TONE_MAPPING",[Pm]:"CINEON_TONE_MAPPING",[Lm]:"ACES_FILMIC_TONE_MAPPING",[km]:"AGX_TONE_MAPPING",[Dm]:"NEUTRAL_TONE_MAPPING",[Nm]:"CUSTOM_TONE_MAPPING"};function tw(e,t,r,a,i,s){let n=new wa(t,r,{type:e,depthBuffer:i,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Gt;d.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let h=new xb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new _r(d,h),p=new Ub(-1,1,1,-1,0,1),f=null,y=null,g=!1,m,_=null,M=[],w=!1,A=performance.now();this.setSize=function(T,v){n.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(T,v)}},this.setEffects=function(T){M=T,w=M.length>0&&M[0].isRenderPass===!0;let v=n.width,S=n.height;M.length>0&&o===null&&(o=new wa(v,S,{type:Sa,depthBuffer:!1,stencilBuffer:!1}),l=new wa(v,S,{type:Sa,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&M.some(I=>I.needsDepthTexture===!0);P!==(n.depthTexture!==null)&&(P===!0&&c===null&&(c=new Xs(v,S),s===!0&&(c.format=qa,c.type=Ws)),n.dispose(),n.depthTexture=P?c:null,n.resolveDepthBuffer=P,n.storeMultisampledDepthBuffer=P);for(let I=0;I<M.length;I++){let L=M[I];L.setSize&&L.setSize(v,S),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,v){if(g||T.toneMapping===Ya&&M.length===0)return!1;if(_=v,v!==null){let S=v.width,P=v.height;(n.width!==S||n.height!==P)&&this.setSize(S,P)}return w===!1&&T.setRenderTarget(n),m=T.toneMapping,T.toneMapping=Ya,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=m,g=!0;let v=performance.now(),S=(v-A)/1e3;A=v;let P=n,I=o;for(let L=0;L<M.length;L++){let U=M[L];U.enabled!==!1&&(U.render(T,I,P,S),U.needsSwap!==!1&&(P=I,I=I===o?l:o))}if(f!==T.outputColorSpace||y!==T.toneMapping){f=T.outputColorSpace,y=T.toneMapping,h.defines={},mt.getTransfer(f)===Tt&&(h.defines.SRGB_TRANSFER="");let L=ew[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(_),T.render(u,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var If=new Xr,Of=new Xs(1,1),Uf=new sf(1),Ff=new qm,$f=new fy,Bf=new af,im=[],sm=[],nm=new Float32Array(16),om=new Float32Array(9),lm=new Float32Array(4);function sn(e,t,r){let a=e[0];if(a<=0||a>0)return e;let i=t*r,s=im[i];if(s===void 0&&(s=new Float32Array(i),im[i]=s),t!==0){a.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=r,e[n].toArray(s,o)}return s}function Yt(e,t){if(e.length!==t.length)return!1;for(let r=0,a=e.length;r<a;r++)if(e[r]!==t[r])return!1;return!0}function Zt(e,t){for(let r=0,a=t.length;r<a;r++)e[r]=t[r]}function Dl(e,t){let r=sm[t];r===void 0&&(r=new Int32Array(t),sm[t]=r);for(let a=0;a!==t;++a)r[a]=e.allocateTextureUnit();return r}function rw(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function aw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Yt(r,t))return;e.uniform2fv(this.addr,t),Zt(r,t)}}function iw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Yt(r,t))return;e.uniform3fv(this.addr,t),Zt(r,t)}}function sw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Yt(r,t))return;e.uniform4fv(this.addr,t),Zt(r,t)}}function nw(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(Yt(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),Zt(r,t)}else{if(Yt(r,a))return;lm.set(a),e.uniformMatrix2fv(this.addr,!1,lm),Zt(r,a)}}function ow(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(Yt(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),Zt(r,t)}else{if(Yt(r,a))return;om.set(a),e.uniformMatrix3fv(this.addr,!1,om),Zt(r,a)}}function lw(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(Yt(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),Zt(r,t)}else{if(Yt(r,a))return;nm.set(a),e.uniformMatrix4fv(this.addr,!1,nm),Zt(r,a)}}function cw(e,t){let r=this.cache;t=Number(t),r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function dw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Yt(r,t))return;e.uniform2iv(this.addr,t),Zt(r,t)}}function uw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Yt(r,t))return;e.uniform3iv(this.addr,t),Zt(r,t)}}function hw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Yt(r,t))return;e.uniform4iv(this.addr,t),Zt(r,t)}}function pw(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function mw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Yt(r,t))return;e.uniform2uiv(this.addr,t),Zt(r,t)}}function fw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Yt(r,t))return;e.uniform3uiv(this.addr,t),Zt(r,t)}}function gw(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Yt(r,t))return;e.uniform4uiv(this.addr,t),Zt(r,t)}}function Il(e){return e.version===0&&(e.compareFunction=Wm,e.needsUpdate=!0),e}function vw(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i);let s;this.type===e.SAMPLER_2D_SHADOW?s=Il(Of):s=If,r.setTexture2D(t||s,i)}function yw(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i),r.setTexture3D(t||$f,i)}function bw(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Il(Uf):s=Bf,r.setTextureCube(t||s,i)}function _w(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i),r.setTexture2DArray(t||Ff,i)}function xw(e){switch(e){case 5126:return rw;case 35664:return aw;case 35665:return iw;case 35666:return sw;case 35674:return nw;case 35675:return ow;case 35676:return lw;case 5124:case 35670:return cw;case 35667:case 35671:return dw;case 35668:case 35672:return uw;case 35669:case 35673:return hw;case 5125:return pw;case 36294:return mw;case 36295:return fw;case 36296:return gw;case 35678:case 36198:case 36298:case 36306:case 35682:return vw;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return bw;case 36289:case 36303:case 36311:case 36292:return _w}}function ww(e,t){e.uniform1fv(this.addr,t)}function Mw(e,t){let r=sn(t,this.size,2);e.uniform2fv(this.addr,r)}function Sw(e,t){let r=sn(t,this.size,3);e.uniform3fv(this.addr,r)}function Tw(e,t){let r=sn(t,this.size,4);e.uniform4fv(this.addr,r)}function Ew(e,t){let r=sn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function Aw(e,t){let r=sn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function Rw(e,t){let r=sn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function Cw(e,t){e.uniform1iv(this.addr,t)}function Pw(e,t){e.uniform2iv(this.addr,t)}function Lw(e,t){e.uniform3iv(this.addr,t)}function Nw(e,t){e.uniform4iv(this.addr,t)}function kw(e,t){e.uniform1uiv(this.addr,t)}function Dw(e,t){e.uniform2uiv(this.addr,t)}function Iw(e,t){e.uniform3uiv(this.addr,t)}function Ow(e,t){e.uniform4uiv(this.addr,t)}function Uw(e,t,r){let a=this.cache,i=t.length,s=Dl(r,i);Yt(a,s)||(e.uniform1iv(this.addr,s),Zt(a,s));let n;this.type===e.SAMPLER_2D_SHADOW?n=Il(Of):n=If;for(let o=0;o!==i;++o)r.setTexture2D(t[o]||n,s[o])}function Fw(e,t,r){let a=this.cache,i=t.length,s=Dl(r,i);Yt(a,s)||(e.uniform1iv(this.addr,s),Zt(a,s));for(let n=0;n!==i;++n)r.setTexture3D(t[n]||$f,s[n])}function $w(e,t,r){let a=this.cache,i=t.length,s=Dl(r,i);Yt(a,s)||(e.uniform1iv(this.addr,s),Zt(a,s));let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Il(Uf):n=Bf;for(let o=0;o!==i;++o)r.setTextureCube(t[o]||n,s[o])}function Bw(e,t,r){let a=this.cache,i=t.length,s=Dl(r,i);Yt(a,s)||(e.uniform1iv(this.addr,s),Zt(a,s));for(let n=0;n!==i;++n)r.setTexture2DArray(t[n]||Ff,s[n])}function zw(e){switch(e){case 5126:return ww;case 35664:return Mw;case 35665:return Sw;case 35666:return Tw;case 35674:return Ew;case 35675:return Aw;case 35676:return Rw;case 5124:case 35670:return Cw;case 35667:case 35671:return Pw;case 35668:case 35672:return Lw;case 35669:case 35673:return Nw;case 5125:return kw;case 36294:return Dw;case 36295:return Iw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return $w;case 36289:case 36303:case 36311:case 36292:return Bw}}var Vw=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=xw(t.type)}},Gw=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zw(t.type)}},Hw=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let a=this.seq;for(let i=0,s=a.length;i!==s;++i){let n=a[i];n.setValue(e,t[n.id],r)}}},vd=/(\w+)(\])?(\[|\.)?/g;function cm(e,t){e.seq.push(t),e.map[t.id]=t}function Ww(e,t,r){let a=e.name,i=a.length;for(vd.lastIndex=0;;){let s=vd.exec(a),n=vd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&n+2===i){cm(r,c===void 0?new Vw(o,e,t):new Gw(o,e,t));break}else{let d=r.map[o];d===void 0&&(d=new Hw(o),cm(r,d)),r=d}}}var yl=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let n=e.getActiveUniform(t,s),o=e.getUniformLocation(t,n.name);Ww(n,o,this)}let a=[],i=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):i.push(s);a.length>0&&(this.seq=a.concat(i))}setValue(e,t,r,a){let i=this.map[t];i!==void 0&&i.setValue(e,r,a)}setOptional(e,t,r){let a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let i=0,s=t.length;i!==s;++i){let n=t[i],o=r[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,a)}}static seqWithValue(e,t){let r=[];for(let a=0,i=e.length;a!==i;++a){let s=e[a];s.id in t&&r.push(s)}return r}};function dm(e,t,r){let a=e.createShader(t);return e.shaderSource(a,r),e.compileShader(a),a}var jw=37297,qw=0;function Xw(e,t){let r=e.split(`
`),a=[],i=Math.max(t-6,0),s=Math.min(t+6,r.length);for(let n=i;n<s;n++){let o=n+1;a.push(`${o===t?">":" "} ${o}: ${r[n]}`)}return a.join(`
`)}var um=new at;function Yw(e){mt._getMatrix(um,mt.workingColorSpace,e);let t=`mat3( ${um.elements.map(r=>r.toFixed(4))} )`;switch(mt.getTransfer(e)){case Ml:return[t,"LinearTransferOETF"];case Tt:return[t,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function hm(e,t,r){let a=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let n=parseInt(s[1]);return r.toUpperCase()+`

`+i+`

`+Xw(e.getShaderSource(t),n)}else return i}function Zw(e,t){let r=Yw(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jw={[Rm]:"Linear",[Cm]:"Reinhard",[Pm]:"Cineon",[Lm]:"ACESFilmic",[km]:"AgX",[Dm]:"Neutral",[Nm]:"Custom"};function Kw(e,t){let r=Jw[t];return r===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var ll=new k;function Qw(){mt.getLuminanceCoefficients(ll);let e=ll.x.toFixed(4),t=ll.y.toFixed(4),r=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Un).join(`
`)}function tM(e){let t=[];for(let r in e){let a=e[r];a!==!1&&t.push("#define "+r+" "+a)}return t.join(`
`)}function rM(e,t){let r={},a=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<a;i++){let s=e.getActiveAttrib(t,i),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),r[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return r}function Un(e){return e!==""}function pm(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(e){return e.replace(aM,iM)}function iM(e,t){let r=ct[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(r)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(e){return e.replace(sM,nM)}function nM(e,t,r,a){let i="";for(let s=parseInt(t);s<parseInt(r);s++)i+=a.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function gm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var oM={[dl]:"SHADOWMAP_TYPE_PCF",[In]:"SHADOWMAP_TYPE_VSM"};function lM(e){return oM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cM={[Ki]:"ENVMAP_MODE_REFRACTION"};function dM(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":cM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uM={[Am]:"ENVMAP_BLENDING_MULTIPLY",[Gv]:"ENVMAP_BLENDING_MIX",[Hv]:"ENVMAP_BLENDING_ADD"};function hM(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":uM[e.combine]||"ENVMAP_BLENDING_NONE"}function pM(e,t,r,a){let i=e.getContext(),s=r.defines,n=r.vertexShader,o=r.fragmentShader,l=lM(r),c=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=dM(r),h=hM(r),u=eM(r),p=tM(s),f=i.createProgram(),y,g,m=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(y=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(Un).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(Un).join(`
`),g.length>0&&(g+=`
`)):(y=[gm(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+d:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Un).join(`
`),g=[gm(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.envMap?"#define "+d:"",r.envMap?"#define "+h:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Ya?"#define TONE_MAPPING":"",r.toneMapping!==Ya?ct.tonemapping_pars_fragment:"",r.toneMapping!==Ya?Kw("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Zw("linearToOutputTexel",r.outputColorSpace),Qw(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Un).join(`
`)),n=pu(n),n=pm(n,r),n=mm(n,r),o=pu(o),o=pm(o,r),o=mm(o,r),n=fm(n),o=fm(o),r.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",r.glslVersion===pp?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===pp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+n,M=m+g+o,w=dm(i,i.VERTEX_SHADER,_),A=dm(i,i.FRAGMENT_SHADER,M);i.attachShader(f,w),i.attachShader(f,A),r.index0AttributeName!==void 0?i.bindAttribLocation(f,0,r.index0AttributeName):r.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function T(I){if(e.debug.checkShaderErrors){let L=i.getProgramInfoLog(f)||"",U=i.getShaderInfoLog(w)||"",O=i.getShaderInfoLog(A)||"",F=L.trim(),G=U.trim(),te=O.trim(),z=!0,re=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,f,w,A);else{let j=hm(i,w,"vertex"),Z=hm(i,A,"fragment");Qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+j+`
`+Z)}else F!==""?Ze("WebGLProgram: Program Info Log:",F):(G===""||te==="")&&(re=!1);re&&(I.diagnostics={runnable:z,programLog:F,vertexShader:{log:G,prefix:y},fragmentShader:{log:te,prefix:g}})}i.deleteShader(w),i.deleteShader(A),v=new yl(i,f),S=rM(i,f)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(f,jw)),P},this.destroy=function(){a.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=qw++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=A,this}var mM=0,fM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new gM(e),t.set(e,r)),r}},gM=class{constructor(e){this.id=mM++,this.code=e,this.usedTimes=0}};function vM(e){return e===Qi||e===bl||e===_l}function yM(e,t,r,a,i,s){let n=new Ym,o=new fM,l=new Set,c=[],d=new Map,h=a.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,S,P,I,L,U){let O=I.fog,F=L.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,te=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||G,te),re=u[v.type],j=a.precision;v.precision!==null&&(j=a.getMaxPrecision(v.precision),j!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ee=Z!==void 0?Z.length:0,Ne=0;F.morphAttributes.position!==void 0&&(Ne=1),F.morphAttributes.normal!==void 0&&(Ne=2),F.morphAttributes.color!==void 0&&(Ne=3);let ee,W,se,me;if(re){let Pe=_a[re];ee=Pe.vertexShader,W=Pe.fragmentShader}else{ee=v.vertexShader,W=v.fragmentShader;let Pe=o.getVertexShaderStage(v),gt=o.getFragmentShaderStage(v);o.update(v,Pe,gt),se=Pe.id,me=gt.id}let fe=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,ie=L.isBatchedMesh===!0,J=!!v.map,be=!!v.matcap,K=!!z,X=K&&z.isPMREMTexture===!0,Y=!!v.aoMap,ne=!!v.lightMap,he=!!v.bumpMap&&v.wireframe===!1,Ae=!!v.normalMap,Le=!!v.displacementMap,Je=!!v.emissiveMap,Fe=!!v.metalnessMap,Ue=!!v.roughnessMap,C=v.anisotropy>0,ft=v.clearcoat>0,He=v.diffuseRoughness>0,bt=v.dispersion>0,ge=v.retroreflectivity>0,ht=v.iridescence>0,Ge=v.sheen>0,Ye=v.transmission>0,kt=C&&!!v.anisotropyMap,E=ft&&!!v.clearcoatMap,b=ft&&!!v.clearcoatNormalMap,V=ft&&!!v.clearcoatRoughnessMap,ce=He&&!!v.diffuseRoughnessMap,Q=ht&&!!v.iridescenceMap,xe=ht&&!!v.iridescenceThicknessMap,_e=Ge&&!!v.sheenColorMap,D=Ge&&!!v.sheenRoughnessMap,de=!!v.specularMap,Ce=!!v.specularColorMap,We=!!v.specularIntensityMap,R=Ye&&!!v.transmissionMap,ue=Ye&&!!v.thicknessMap,oe=!!v.gradientMap,ye=!!v.alphaMap,ke=v.alphaTest>0,Re=!!v.alphaHash,le=!!v.extensions,qe=Ya;v.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(qe=e.toneMapping);let ut=X?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xe={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:W,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:ie,batchingColor:ie&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:fe===null?e.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:J,matcap:be,envMap:K,envMapMode:K&&z.mapping,envMapPMREM:X,envMapMaxLod:X?ut.length-1:null,envMapSize:X?ut[0].width:null,aoMap:Y,lightMap:ne,bumpMap:he,normalMap:Ae,displacementMap:Le,emissiveMap:Je,normalMapObjectSpace:Ae&&v.normalMapType===qv,normalMapTangentSpace:Ae&&v.normalMapType===su,packedNormalMap:Ae&&v.normalMapType===su&&vM(v.normalMap.format),metalnessMap:Fe,roughnessMap:Ue,anisotropy:C,anisotropyMap:kt,clearcoat:ft,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:He,diffuseRoughnessMap:ce,dispersion:bt,retroreflection:ge,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:xe,sheen:Ge,sheenColorMap:_e,sheenRoughnessMap:D,specularMap:de,specularColorMap:Ce,specularIntensityMap:We,transmission:Ye,transmissionMap:R,thicknessMap:ue,gradientMap:oe,opaque:v.transparent===!1&&v.blending===qr&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:ke,alphaHash:Re,combine:v.combine,mapUv:J&&p(v.map.channel),aoMapUv:Y&&p(v.aoMap.channel),lightMapUv:ne&&p(v.lightMap.channel),bumpMapUv:he&&p(v.bumpMap.channel),normalMapUv:Ae&&p(v.normalMap.channel),displacementMapUv:Le&&p(v.displacementMap.channel),emissiveMapUv:Je&&p(v.emissiveMap.channel),metalnessMapUv:Fe&&p(v.metalnessMap.channel),roughnessMapUv:Ue&&p(v.roughnessMap.channel),anisotropyMapUv:kt&&p(v.anisotropyMap.channel),clearcoatMapUv:E&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:D&&p(v.sheenRoughnessMap.channel),specularMapUv:de&&p(v.specularMap.channel),specularColorMapUv:Ce&&p(v.specularColorMap.channel),specularIntensityMapUv:We&&p(v.specularIntensityMap.channel),transmissionMapUv:R&&p(v.transmissionMap.channel),thicknessMapUv:ue&&p(v.thicknessMap.channel),alphaMapUv:ye&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ae||C),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(J||ye),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Ae===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ne,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:qe,decodeVideoTexture:J&&v.map.isVideoTexture===!0&&mt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:Je&&v.emissiveMap.isVideoTexture===!0&&mt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Or,flipSided:v.side===Tr,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:le&&v.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&v.extensions.multiDraw===!0||ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){n.disableAll(),S.instancing&&n.enable(0),S.instancingColor&&n.enable(1),S.instancingMorph&&n.enable(2),S.matcap&&n.enable(3),S.envMap&&n.enable(4),S.normalMapObjectSpace&&n.enable(5),S.normalMapTangentSpace&&n.enable(6),S.clearcoat&&n.enable(7),S.iridescence&&n.enable(8),S.alphaTest&&n.enable(9),S.vertexColors&&n.enable(10),S.vertexAlphas&&n.enable(11),S.vertexUv1s&&n.enable(12),S.vertexUv2s&&n.enable(13),S.vertexUv3s&&n.enable(14),S.vertexTangents&&n.enable(15),S.anisotropy&&n.enable(16),S.alphaHash&&n.enable(17),S.batching&&n.enable(18),S.dispersion&&n.enable(19),S.retroreflection&&n.enable(24),S.diffuseRoughness&&n.enable(25),S.batchingColor&&n.enable(20),S.gradientMap&&n.enable(21),S.packedNormalMap&&n.enable(22),S.vertexNormals&&n.enable(23),v.push(n.mask),n.disableAll(),S.fog&&n.enable(0),S.useFog&&n.enable(1),S.flatShading&&n.enable(2),S.logarithmicDepthBuffer&&n.enable(3),S.reversedDepthBuffer&&n.enable(4),S.skinning&&n.enable(5),S.morphTargets&&n.enable(6),S.morphNormals&&n.enable(7),S.morphColors&&n.enable(8),S.premultipliedAlpha&&n.enable(9),S.shadowMapEnabled&&n.enable(10),S.doubleSided&&n.enable(11),S.flipSided&&n.enable(12),S.useDepthPacking&&n.enable(13),S.dithering&&n.enable(14),S.transmission&&n.enable(15),S.sheen&&n.enable(16),S.opaque&&n.enable(17),S.pointsUvs&&n.enable(18),S.decodeVideoTexture&&n.enable(19),S.decodeVideoTextureEmissive&&n.enable(20),S.alphaToCoverage&&n.enable(21),S.numLightProbeGrids>0&&n.enable(22),S.hasPositionAttribute&&n.enable(23),v.push(n.mask)}function _(v){let S=u[v.type],P;if(S){let I=_a[S];P=yb.clone(I.uniforms)}else P=v.uniforms;return P}function M(v,S){let P=d.get(S);return P!==void 0?++P.usedTimes:(P=new pM(e,S,v,i),c.push(P),d.set(S,P)),P}function w(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function T(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:T}}function bM(){let e=new WeakMap;function t(n){return e.has(n)}function r(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function a(n){e.delete(n)}function i(n,o,l){e.get(n)[o]=l}function s(){e=new WeakMap}return{has:t,get:r,remove:a,update:i,dispose:s}}function _M(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function vm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ym(){let e=[],t=0,r=[],a=[],i=[];function s(){t=0,r.length=0,a.length=0,i.length=0}function n(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,y,g,m){let _=e[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:f,materialVariant:n(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},e[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=f,_.materialVariant=n(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,p,f,y,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(u,p,f,y,g,m);f.transmission>0?a.push(M):f.transparent===!0?i.push(M):r.push(M)}function c(u,p,f,y,g,m){let _=o(u,p,f,y,g,m);f.transmission>0?a.unshift(_):f.transparent===!0?i.unshift(_):r.unshift(_)}function d(u,p){r.length>1&&r.sort(u||_M),a.length>1&&a.sort(p||vm),i.length>1&&i.sort(p||vm)}function h(){for(let u=t,p=e.length;u<p;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:r,transmissive:a,transparent:i,init:s,push:l,unshift:c,finish:h,sort:d}}function xM(){let e=new WeakMap;function t(a,i){let s=e.get(a),n;return s===void 0?(n=new ym,e.set(a,[n])):i>=s.length?(n=new ym,s.push(n)):n=s[i],n}function r(){e=new WeakMap}return{get:t,dispose:r}}function wM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new k,color:new it};break;case"SpotLight":r={position:new k,direction:new k,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new k,color:new it,distance:0,decay:0};break;case"HemisphereLight":r={direction:new k,skyColor:new it,groundColor:new it};break;case"RectAreaLight":r={color:new it,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=r,r}}}function MM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var SM=0;function TM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function EM(e){let t=new wM,r=MM(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,s=new Ct,n=new Ct;function o(c){let d=0,h=0,u=0,p=0,f=0,y=0,g=0,m=0,_=0,M=0,w=0,A=0,T=0,v=0,S=0,P=0;c.sort(TM);for(let L=0,U=c.length;L<U;L++){let O=c[L],F=O.color,G=O.intensity,te=O.distance,z=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Qi?z=O.shadow.map.texture:z=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=F.r*G,h+=F.g*G,u+=F.b*G;else if(O.isSunLight){let re=t.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,Z=r.get(O);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),a.sunShadow[f]=Z,a.sunShadowMap[f]=z;let Ee=j.getViewportCount();for(let Ne=0;Ne<Ee;Ne++)a.sunShadowMatrix[y+Ne]=j.getMatrix(Ne),a.sunShadowCascade[y+Ne]=j._cascadeData[Ne];y+=Ee,f++}a.sun[p]=re,p++}else if(O.isDirectionalLight){let re=t.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,Z=r.get(O);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,a.directionalShadow[g]=Z,a.directionalShadowMap[g]=z,a.directionalShadowMatrix[g]=O.shadow.matrix,A++}a.directional[g]=re,g++}else if(O.isSpotLight){let re=t.get(O);re.position.setFromMatrixPosition(O.matrixWorld),re.color.copy(F).multiplyScalar(G),re.distance=te,re.coneCos=Math.cos(O.angle),re.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),re.decay=O.decay,a.spot[_]=re;let j=O.shadow;if(O.map&&(a.spotLightMap[S]=O.map,S++,j.updateMatrices(O),O.castShadow&&P++),a.spotLightMatrix[_]=j.matrix,O.castShadow){let Z=r.get(O);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,a.spotShadow[_]=Z,a.spotShadowMap[_]=z,v++}_++}else if(O.isRectAreaLight){let re=t.get(O);re.color.copy(F).multiplyScalar(G),re.halfWidth.set(O.width*.5,0,0),re.halfHeight.set(0,O.height*.5,0),a.rectArea[M]=re,M++}else if(O.isPointLight){let re=t.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),re.distance=O.distance,re.decay=O.decay,O.castShadow){let j=O.shadow,Z=r.get(O);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,a.pointShadow[m]=Z,a.pointShadowMap[m]=z,a.pointShadowMatrix[m]=O.shadow.matrix,T++}a.point[m]=re,m++}else if(O.isHemisphereLight){let re=t.get(O);re.skyColor.copy(O.color).multiplyScalar(G),re.groundColor.copy(O.groundColor).multiplyScalar(G),a.hemi[w]=re,w++}}M>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Te.LTC_FLOAT_1,a.rectAreaLTC2=Te.LTC_FLOAT_2):(a.rectAreaLTC1=Te.LTC_HALF_1,a.rectAreaLTC2=Te.LTC_HALF_2)),a.ambient[0]=d,a.ambient[1]=h,a.ambient[2]=u;let I=a.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==M||I.hemiLength!==w||I.numSunShadows!==f||I.numDirectionalShadows!==A||I.numPointShadows!==T||I.numSpotShadows!==v||I.numSpotMaps!==S)&&(a.sun.length=p,a.directional.length=g,a.spot.length=_,a.rectArea.length=M,a.point.length=m,a.hemi.length=w,a.sunShadow.length=f,a.sunShadowMap.length=f,a.sunShadowMatrix.length=y,a.sunShadowCascade.length=y,a.directionalShadow.length=A,a.directionalShadowMap.length=A,a.directionalShadowMatrix.length=A,a.pointShadow.length=T,a.pointShadowMap.length=T,a.pointShadowMatrix.length=T,a.spotShadow.length=v,a.spotShadowMap.length=v,a.spotLightMatrix.length=v+S-P,a.spotLightMap.length=S,a.numSpotLightShadowsWithMaps=P,I.sunLength=p,I.directionalLength=g,I.pointLength=m,I.spotLength=_,I.rectAreaLength=M,I.hemiLength=w,I.numSunShadows=f,I.numDirectionalShadows=A,I.numPointShadows=T,I.numSpotShadows=v,I.numSpotMaps=S,a.version=SM++)}function l(c,d){let h=0,u=0,p=0,f=0,y=0,g=0,m=d.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let w=c[_];if(w.isSunLight){let A=a.sun[h];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),h++}else if(w.isDirectionalLight){let A=a.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(w.isSpotLight){let A=a.spot[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let A=a.rectArea[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),n.identity(),s.copy(w.matrixWorld),s.premultiply(m),n.extractRotation(s),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(n),A.halfHeight.applyMatrix4(n),y++}else if(w.isPointLight){let A=a.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let A=a.hemi[g];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:a}}function bm(e){let t=new EM(e),r=[],a=[],i=[];function s(h){d.camera=h,r.length=0,a.length=0,i.length=0}function n(h){h.isLightProbeGrid?i.push(h):r.push(h)}function o(h){a.push(h)}function l(){t.setup(r),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(r,h)}let d={lightsArray:r,shadowsArray:a,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:n,pushShadow:o}}function AM(e){let t=new WeakMap;function r(i,s=0){let n=t.get(i),o;return n===void 0?(o=new bm(e),t.set(i,[o])):s>=n.length?(o=new bm(e),n.push(o)):o=n[s],o}function a(){t=new WeakMap}return{get:r,dispose:a}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,PM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],LM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],_m=new Ct,kn=new k,yd=new k;function NM(e,t,r){let a=new El,i=new pe,s=new pe,n=new Vt,o=new wb,l=new Mb,c={},d=r.maxTextureSize,h={[Ji]:Tr,[Tr]:Ji,[Or]:Or},u=new oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Gt;f.setAttribute("position",new Er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _r(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let m=this.type;this.render=function(T,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Sv&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dl);let P=e.getRenderTarget(),I=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),U=e.state;U.setBlending(Us),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=m!==this.type;O&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=T.length;F<G;F++){let te=T[F],z=te.shadow;if(z===void 0){Ze("WebGLShadowMap:",te,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let re=z.getFrameExtents();i.multiply(re),s.copy(z.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/re.x),i.x=s.x*re.x,z.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/re.y),i.y=s.y*re.y,z.mapSize.y=s.y));let j=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=j,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===In){if(te.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new wa(i.x,i.y,{format:Qi,type:Sa,minFilter:Sr,magFilter:Sr,generateMipmaps:!1}),z.map.texture.name=te.name+".shadowMap",z.map.depthTexture=new Xs(i.x,i.y,jr),z.map.depthTexture.name=te.name+".shadowMapDepth",z.map.depthTexture.format=Ka,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt}else te.isPointLight?(z.map=new Lu(i.x),z.map.depthTexture=new sf(i.x,Ma)):(z.map=new wa(i.x,i.y),z.map.depthTexture=new Xs(i.x,i.y,Ma)),z.map.depthTexture.name=te.name+".shadowMap",z.map.depthTexture.format=Ka,this.type===dl?(z.map.depthTexture.compareFunction=j?Hm:Gm,z.map.depthTexture.minFilter=Sr,z.map.depthTexture.magFilter=Sr):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();te.isPointLight!==!0&&z.updateMatrices(te,S);let Ee=z.camera.layers.mask&4294967294?z.camera.layers:S.layers;for(let Ne=0;Ne<Z;Ne++){let ee=z.getCamera(Ne);if(te.isPointLight){let W=z.camera,se=z.matrix,me=te.distance||W.far;me!==W.far&&(W.far=me,W.updateProjectionMatrix()),kn.setFromMatrixPosition(te.matrixWorld),W.position.copy(kn),yd.copy(W.position),yd.add(PM[Ne]),W.up.copy(LM[Ne]),W.lookAt(yd),W.updateMatrixWorld(),se.makeTranslation(-kn.x,-kn.y,-kn.z),_m.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_m,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Ne),e.clear();else{Ne===0&&(e.setRenderTarget(z.map),e.clear());let W=z.getViewport(Ne);n.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),U.viewport(n)}a=z.getFrustum(Ne),w(v,S,ee,te,Ee,this.type)}z.isPointLightShadow!==!0&&this.type===In&&_(z,S),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(P,I,L)};function _(T,v){let S=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new wa(i.x,i.y,{format:Qi,type:Sa}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(v,null,S,u,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(v,null,S,p,y,null)}function M(T,v,S,P){let I=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)I=L;else if(I=S.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=I.uuid,O=v.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let G=F[O];G===void 0&&(G=I.clone(),F[O]=G,v.addEventListener("dispose",A)),I=G}if(I.visible=v.visible,I.wireframe=v.wireframe,P===In?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:h[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=e.properties.get(I);U.light=S}return I}function w(T,v,S,P,I,L){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===In)&&(!T.frustumCulled||T.intersectsFrustum(a))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let O=t.update(T),F=T.material;if(Array.isArray(F)){let G=O.groups;for(let te=0,z=G.length;te<z;te++){let re=G[te],j=F[re.materialIndex];if(j&&j.visible){let Z=M(T,j,P,L);T.onBeforeShadow(e,T,v,S,O,Z,re),e.renderBufferDirect(S,null,O,Z,T,re),T.onAfterShadow(e,T,v,S,O,Z,re)}}}else if(F.visible){let G=M(T,F,P,L);T.onBeforeShadow(e,T,v,S,O,G,null),e.renderBufferDirect(S,null,O,G,T,null),T.onAfterShadow(e,T,v,S,O,G,null)}}let U=T.children;for(let O=0,F=U.length;O<F;O++)w(U[O],v,S,P,I,L)}function A(T){T.target.removeEventListener("dispose",A);for(let v in c){let S=c[v],P=T.target.uuid;P in S&&(S[P].dispose(),delete S[P])}}}function kM(e,t){function r(){let R=!1,ue=new Vt,oe=null,ye=new Vt(0,0,0,0);return{setMask:function(ke){oe!==ke&&!R&&(e.colorMask(ke,ke,ke,ke),oe=ke)},setLocked:function(ke){R=ke},setClear:function(ke,Re,le,qe,ut){ut===!0&&(ke*=qe,Re*=qe,le*=qe),ue.set(ke,Re,le,qe),ye.equals(ue)===!1&&(e.clearColor(ke,Re,le,qe),ye.copy(ue))},reset:function(){R=!1,oe=null,ye.set(-1,0,0,0)}}}function a(){let R=!1,ue=!1,oe=null,ye=null,ke=null;return{setReversed:function(Re){if(ue!==Re){let le=t.get("EXT_clip_control");Re?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ue=Re;let qe=ke;ke=null,this.setClear(qe)}},getReversed:function(){return ue},setTest:function(Re){Re?ae(e.DEPTH_TEST):Be(e.DEPTH_TEST)},setMask:function(Re){oe!==Re&&!R&&(e.depthMask(Re),oe=Re)},setFunc:function(Re){if(ue&&(Re=ny[Re]),ye!==Re){switch(Re){case bd:e.depthFunc(e.NEVER);break;case _d:e.depthFunc(e.ALWAYS);break;case xd:e.depthFunc(e.LESS);break;case Bn:e.depthFunc(e.LEQUAL);break;case wd:e.depthFunc(e.EQUAL);break;case Md:e.depthFunc(e.GEQUAL);break;case Sd:e.depthFunc(e.GREATER);break;case Td:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ye=Re}},setLocked:function(Re){R=Re},setClear:function(Re){ke!==Re&&(ke=Re,ue&&(Re=1-Re),e.clearDepth(Re))},reset:function(){R=!1,oe=null,ye=null,ke=null,ue=!1}}}function i(){let R=!1,ue=null,oe=null,ye=null,ke=null,Re=null,le=null,qe=null,ut=null;return{setTest:function(Xe){R||(Xe?ae(e.STENCIL_TEST):Be(e.STENCIL_TEST))},setMask:function(Xe){ue!==Xe&&!R&&(e.stencilMask(Xe),ue=Xe)},setFunc:function(Xe,Pe,gt){(oe!==Xe||ye!==Pe||ke!==gt)&&(e.stencilFunc(Xe,Pe,gt),oe=Xe,ye=Pe,ke=gt)},setOp:function(Xe,Pe,gt){(Re!==Xe||le!==Pe||qe!==gt)&&(e.stencilOp(Xe,Pe,gt),Re=Xe,le=Pe,qe=gt)},setLocked:function(Xe){R=Xe},setClear:function(Xe){ut!==Xe&&(e.clearStencil(Xe),ut=Xe)},reset:function(){R=!1,ue=null,oe=null,ye=null,ke=null,Re=null,le=null,qe=null,ut=null}}}let s=new r,n=new a,o=new i,l={},c=new WeakMap,d={},h={},u={},p=new WeakMap,f=[],y=null,g=!1,m=null,_=null,M=null,w=null,A=null,T=null,v=null,S=new it(0,0,0),P=0,I=!1,L=null,U=null,O=null,F=null,G=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,re=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=re>=1):j.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=re>=2);let Z=null,Ee={},Ne=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),W=new Vt().fromArray(Ne),se=new Vt().fromArray(ee);function me(R,ue,oe,ye){let ke=new Uint8Array(4),Re=e.createTexture();e.bindTexture(R,Re),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let le=0;le<oe;le++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(ue,0,e.RGBA,1,1,ye,0,e.RGBA,e.UNSIGNED_BYTE,ke):e.texImage2D(ue+le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ke);return Re}let fe={};fe[e.TEXTURE_2D]=me(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),o.setClear(0),ae(e.DEPTH_TEST),n.setFunc(Bn),Ae(!1),Le(sp),ae(e.CULL_FACE),ne(Us);function ae(R){d[R]!==!0&&(e.enable(R),d[R]=!0)}function Be(R){d[R]!==!1&&(e.disable(R),d[R]=!1)}function ie(R,ue){return R===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===ue&&u[e.READ_FRAMEBUFFER]===ue?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ue),u[e.DRAW_FRAMEBUFFER]=ue,u[e.READ_FRAMEBUFFER]=ue,!0):u[R]===ue?!1:(e.bindFramebuffer(R,ue),u[R]=ue,!0)}function J(R){return R===e.FRAMEBUFFER&&(R=e.DRAW_FRAMEBUFFER),u[R]||null}function be(R,ue){let oe=f,ye=!1;if(R){oe=p.get(ue),oe===void 0&&(oe=[],p.set(ue,oe));let ke=R.textures;if(oe.length!==ke.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let Re=0,le=ke.length;Re<le;Re++)oe[Re]=e.COLOR_ATTACHMENT0+Re;oe.length=ke.length,ye=!0}}else oe[0]!==e.BACK&&(oe[0]=e.BACK,ye=!0);ye&&e.drawBuffers(oe)}function K(R){return y!==R?(e.useProgram(R),y=R,!0):!1}let X={[Ds]:e.FUNC_ADD,[Ev]:e.FUNC_SUBTRACT,[Av]:e.FUNC_REVERSE_SUBTRACT};X[Rv]=e.MIN,X[Cv]=e.MAX;let Y={[Pv]:e.ZERO,[Lv]:e.ONE,[Nv]:e.SRC_COLOR,[Tm]:e.SRC_ALPHA,[Fv]:e.SRC_ALPHA_SATURATE,[Ov]:e.DST_COLOR,[Dv]:e.DST_ALPHA,[kv]:e.ONE_MINUS_SRC_COLOR,[Em]:e.ONE_MINUS_SRC_ALPHA,[Uv]:e.ONE_MINUS_DST_COLOR,[Iv]:e.ONE_MINUS_DST_ALPHA,[$v]:e.CONSTANT_COLOR,[Bv]:e.ONE_MINUS_CONSTANT_COLOR,[zv]:e.CONSTANT_ALPHA,[Vv]:e.ONE_MINUS_CONSTANT_ALPHA};function ne(R,ue,oe,ye,ke,Re,le,qe,ut,Xe){if(R===Us){g===!0&&(Be(e.BLEND),g=!1);return}if(g===!1&&(ae(e.BLEND),g=!0),R!==Tv){if(R!==m||Xe!==I){if((_!==Ds||A!==Ds)&&(e.blendEquation(e.FUNC_ADD),_=Ds,A=Ds),Xe)switch(R){case qr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ja:e.blendFunc(e.ONE,e.ONE);break;case np:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case op:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",R);break}else switch(R){case qr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ja:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case np:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case op:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",R);break}M=null,w=null,T=null,v=null,S.set(0,0,0),P=0,m=R,I=Xe}return}ke=ke||ue,Re=Re||oe,le=le||ye,(ue!==_||ke!==A)&&(e.blendEquationSeparate(X[ue],X[ke]),_=ue,A=ke),(oe!==M||ye!==w||Re!==T||le!==v)&&(e.blendFuncSeparate(Y[oe],Y[ye],Y[Re],Y[le]),M=oe,w=ye,T=Re,v=le),(qe.equals(S)===!1||ut!==P)&&(e.blendColor(qe.r,qe.g,qe.b,ut),S.copy(qe),P=ut),m=R,I=!1}function he(R,ue){R.side===Or?Be(e.CULL_FACE):ae(e.CULL_FACE);let oe=R.side===Tr;ue&&(oe=!oe),Ae(oe),R.blending===qr&&R.transparent===!1?ne(Us):ne(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),n.setFunc(R.depthFunc),n.setTest(R.depthTest),n.setMask(R.depthWrite),s.setMask(R.colorWrite);let ye=R.stencilWrite;o.setTest(ye),ye&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Fe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):Be(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(R){L!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),L=R)}function Le(R){R!==wv?(ae(e.CULL_FACE),R!==U&&(R===sp?e.cullFace(e.BACK):R===Mv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Be(e.CULL_FACE),U=R}function Je(R){R!==O&&(z&&e.lineWidth(R),O=R)}function Fe(R,ue,oe){R?(ae(e.POLYGON_OFFSET_FILL),(F!==ue||G!==oe)&&(F=ue,G=oe,n.getReversed()&&(ue=-ue,oe=-oe),e.polygonOffset(ue,oe))):Be(e.POLYGON_OFFSET_FILL)}function Ue(R){R?ae(e.SCISSOR_TEST):Be(e.SCISSOR_TEST)}function C(R){R===void 0&&(R=e.TEXTURE0+te-1),Z!==R&&(e.activeTexture(R),Z=R)}function ft(R,ue,oe){oe===void 0&&(Z===null?oe=e.TEXTURE0+te-1:oe=Z);let ye=Ee[oe];ye===void 0&&(ye={type:void 0,texture:void 0},Ee[oe]=ye),(ye.type!==R||ye.texture!==ue)&&(Z!==oe&&(e.activeTexture(oe),Z=oe),e.bindTexture(R,ue||fe[R]),ye.type=R,ye.texture=ue)}function He(){let R=Ee[Z];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function bt(){try{e.compressedTexImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ge(){try{e.compressedTexImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ht(){try{e.texSubImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function Ge(){try{e.texSubImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function Ye(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function E(){try{e.texStorage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function b(){try{e.texStorage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function V(){try{e.texImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ce(){try{e.texImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function Q(R){return h[R]!==void 0?h[R]:e.getParameter(R)}function xe(R,ue){h[R]!==ue&&(e.pixelStorei(R,ue),h[R]=ue)}function _e(R){W.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),W.copy(R))}function D(R){se.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),se.copy(R))}function de(R,ue){let oe=c.get(ue);oe===void 0&&(oe=new WeakMap,c.set(ue,oe));let ye=oe.get(R);ye===void 0&&(ye=e.getUniformBlockIndex(ue,R.name),e.uniformBlockBinding(ue,ye,ye),oe.set(R,ye))}function Ce(R,ue,oe){let ye=c.get(ue).get(R);l[ye]!==oe&&(e.bindBufferBase(e.UNIFORM_BUFFER,ye,oe),l[ye]=oe)}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},h={},Z=null,Ee={},u={},l={},p=new WeakMap,f=[],y=null,g=!1,m=null,_=null,M=null,w=null,A=null,T=null,v=null,S=new it(0,0,0),P=0,I=!1,L=null,U=null,O=null,F=null,G=null,W.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),o.reset()}return{buffers:{color:s,depth:n,stencil:o},enable:ae,disable:Be,bindFramebuffer:ie,getBoundFramebuffer:J,drawBuffers:be,useProgram:K,setBlending:ne,setMaterial:he,setFlipSided:Ae,setCullFace:Le,setLineWidth:Je,setPolygonOffset:Fe,setScissorTest:Ue,activeTexture:C,bindTexture:ft,unbindTexture:He,compressedTexImage2D:bt,compressedTexImage3D:ge,texImage2D:V,texImage3D:ce,pixelStorei:xe,getParameter:Q,updateUBOMapping:de,uniformBlockBinding:Ce,texStorage2D:E,texStorage3D:b,texSubImage2D:ht,texSubImage3D:Ge,compressedTexSubImage2D:Ye,compressedTexSubImage3D:kt,scissor:_e,viewport:D,reset:We}}function DM(e,t,r,a,i,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,d=new WeakMap,h=new Set,u,p=new WeakMap,f=new Set,y=new FinalizationRegistry(E=>f.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return g?new OffscreenCanvas(E,b):Tl("canvas")}function _(E,b,V){let ce=1,Q=kt(E);if((Q.width>V||Q.height>V)&&(ce=V/Math.max(Q.width,Q.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let xe=Math.floor(ce*Q.width),_e=Math.floor(ce*Q.height);u===void 0&&(u=m(xe,_e));let D=b?m(xe,_e):u;return D.width=xe,D.height=_e,D.getContext("2d").drawImage(E,0,0,xe,_e),Ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+xe+"x"+_e+")."),D}else return"data"in E&&Ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function M(E){return E.type===jr&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){e.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(E,b,V,ce,Q,xe=!1){if(E!==null){if(e[E]!==void 0)return e[E];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let _e;ce&&(_e=t.get("EXT_texture_norm16"),_e||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=b;if(b===e.RED&&(V===e.FLOAT&&(D=e.R32F),V===e.HALF_FLOAT&&(D=e.R16F),V===e.UNSIGNED_BYTE&&(D=e.R8),V===e.UNSIGNED_SHORT&&_e&&(D=_e.R16_EXT),V===e.SHORT&&_e&&(D=_e.R16_SNORM_EXT)),b===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(D=e.R8UI),V===e.UNSIGNED_SHORT&&(D=e.R16UI),V===e.UNSIGNED_INT&&(D=e.R32UI),V===e.BYTE&&(D=e.R8I),V===e.SHORT&&(D=e.R16I),V===e.INT&&(D=e.R32I)),b===e.RG&&(V===e.FLOAT&&(D=e.RG32F),V===e.HALF_FLOAT&&(D=e.RG16F),V===e.UNSIGNED_BYTE&&(D=e.RG8),V===e.UNSIGNED_SHORT&&_e&&(D=_e.RG16_EXT),V===e.SHORT&&_e&&(D=_e.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(D=e.RG8UI),V===e.UNSIGNED_SHORT&&(D=e.RG16UI),V===e.UNSIGNED_INT&&(D=e.RG32UI),V===e.BYTE&&(D=e.RG8I),V===e.SHORT&&(D=e.RG16I),V===e.INT&&(D=e.RG32I)),b===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(D=e.RGB8UI),V===e.UNSIGNED_SHORT&&(D=e.RGB16UI),V===e.UNSIGNED_INT&&(D=e.RGB32UI),V===e.BYTE&&(D=e.RGB8I),V===e.SHORT&&(D=e.RGB16I),V===e.INT&&(D=e.RGB32I)),b===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(D=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(D=e.RGBA16UI),V===e.UNSIGNED_INT&&(D=e.RGBA32UI),V===e.BYTE&&(D=e.RGBA8I),V===e.SHORT&&(D=e.RGBA16I),V===e.INT&&(D=e.RGBA32I)),b===e.RGB&&(V===e.UNSIGNED_SHORT&&_e&&(D=_e.RGB16_EXT),V===e.SHORT&&_e&&(D=_e.RGB16_SNORM_EXT),V===e.UNSIGNED_INT_5_9_9_9_REV&&(D=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(D=e.R11F_G11F_B10F)),b===e.RGBA){let de=xe?Ml:mt.getTransfer(Q);V===e.FLOAT&&(D=e.RGBA32F),V===e.HALF_FLOAT&&(D=e.RGBA16F),V===e.UNSIGNED_BYTE&&(D=de===Tt?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT&&_e&&(D=_e.RGBA16_EXT),V===e.SHORT&&_e&&(D=_e.RGBA16_SNORM_EXT),V===e.UNSIGNED_SHORT_4_4_4_4&&(D=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(D=e.RGB5_A1)}return(D===e.R16F||D===e.R32F||D===e.RG16F||D===e.RG32F||D===e.RGBA16F||D===e.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function v(E,b){let V;return E?b===null||b===Ma||b===Ws?V=e.DEPTH24_STENCIL8:b===jr?V=e.DEPTH32F_STENCIL8:b===zn&&(V=e.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ma||b===Ws?V=e.DEPTH_COMPONENT24:b===jr?V=e.DEPTH_COMPONENT32F:b===zn&&(V=e.DEPTH_COMPONENT16),V}function S(E,b){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==zt&&E.minFilter!==Sr?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function P(E){let b=new WeakRef(E);a.get(E).__ref=b,f.add(b),y.register(E,b,b)}function I(E){let b=a.get(E).__ref;b!==void 0&&(f.delete(b),y.unregister(b))}function L(E){O(E.target)}function U(E){F(E.target)}function O(E){E.removeEventListener("dispose",L),I(E),te(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&h.delete(E)}function F(E){E.removeEventListener("dispose",U),I(E),re(E)}function G(){for(let E of f){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):O(b))}f.clear(),h.clear()}function te(E){let b=a.get(E);if(b.__webglInit===void 0)return;let V=E.source,ce=p.get(V);if(ce){let Q=ce[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(E),Object.keys(ce).length===0&&p.delete(V)}a.remove(E)}function z(E){let b=a.get(E);e.deleteTexture(b.__webglTexture);let V=E.source,ce=p.get(V);delete ce[b.__cacheKey],n.memory.textures--}function re(E){let b=a.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&O(V),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let xe=0;xe<b.__webglFramebuffer[Q].length;xe++)e.deleteFramebuffer(b.__webglFramebuffer[Q][xe]);else e.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)e.deleteFramebuffer(b.__webglFramebuffer[Q]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ce=E.textures;for(let Q=0,xe=ce.length;Q<xe;Q++){let _e=a.get(ce[Q]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),n.memory.textures--),a.remove(ce[Q])}a.remove(E)}let j=0;function Z(){j=0}function Ee(){return j}function Ne(E){j=E}function ee(){let E=j;return E>=i.maxTextures&&Ze("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,E}function W(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function se(E,b){let V=a.get(E);if(E.isVideoTexture&&Ge(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ce=E.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(V,E,b);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+b)}function me(E,b){let V=a.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ne(V,E,b);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+b)}function fe(E,b){let V=a.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ne(V,E,b);return}r.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+b)}function ae(E,b){let V=a.get(E);if(E.version>0&&V.__version!==E.version){he(V,E,b);return}r.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+b)}let Be={[Ed]:e.REPEAT,[Xa]:e.CLAMP_TO_EDGE,[Ad]:e.MIRRORED_REPEAT},ie={[zt]:e.NEAREST,[Bc]:e.NEAREST_MIPMAP_NEAREST,[lp]:e.NEAREST_MIPMAP_LINEAR,[Sr]:e.LINEAR,[Wv]:e.LINEAR_MIPMAP_NEAREST,[Hs]:e.LINEAR_MIPMAP_LINEAR},J={[Yv]:e.NEVER,[Wm]:e.ALWAYS,[Zv]:e.LESS,[Gm]:e.LEQUAL,[Jv]:e.EQUAL,[Hm]:e.GEQUAL,[Kv]:e.GREATER,[Qv]:e.NOTEQUAL};function be(E,b){let V=b.magFilter,ce=b.minFilter;if(b.type===jr&&b.format!==Ka&&b.format!==qa&&t.has("OES_texture_float_linear")===!1&&((V!==zt||ce!==zt&&ce!==Bc)&&na("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=zt,ce=ce!==zt&&ce!==Sr&&b.mipmaps.length>0?Bc:zt),e.texParameteri(E,e.TEXTURE_WRAP_S,Be[b.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Be[b.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,Be[b.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,ie[V]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,ie[ce]),b.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zt||b.minFilter!==lp&&b.minFilter!==Hs||b.type===jr&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||a.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),a.get(b).__currentAnisotropy=b.anisotropy}}}function K(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",L),P(b));let ce=b.source,Q=p.get(ce);Q===void 0&&(Q={},p.set(ce,Q));let xe=W(b);if(xe!==E.__cacheKey){Q[xe]===void 0&&(Q[xe]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,V=!0),Q[xe].usedTimes++;let _e=Q[E.__cacheKey];_e!==void 0&&(Q[E.__cacheKey].usedTimes--,_e.usedTimes===0&&z(b)),E.__cacheKey=xe,E.__webglTexture=Q[xe].texture}return V}function X(E,b,V){return Math.floor(Math.floor(E/V)/b)}function Y(E,b,V,ce){let Q=E.updateRanges;if(Q.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,V,ce,b.data);else{Q.sort((Ce,We)=>Ce.start-We.start);let xe=0;for(let Ce=1;Ce<Q.length;Ce++){let We=Q[xe],R=Q[Ce],ue=We.start+We.count,oe=X(R.start,b.width,4),ye=X(We.start,b.width,4);R.start<=ue+1&&oe===ye&&X(R.start+R.count-1,b.width,4)===oe?We.count=Math.max(We.count,R.start+R.count-We.start):(++xe,Q[xe]=R)}Q.length=xe+1;let _e=r.getParameter(e.UNPACK_ROW_LENGTH),D=r.getParameter(e.UNPACK_SKIP_PIXELS),de=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Ce=0,We=Q.length;Ce<We;Ce++){let R=Q[Ce],ue=Math.floor(R.start/4),oe=Math.ceil(R.count/4),ye=ue%b.width,ke=Math.floor(ue/b.width),Re=oe;r.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),r.pixelStorei(e.UNPACK_SKIP_ROWS,ke),r.texSubImage2D(e.TEXTURE_2D,0,ye,ke,Re,1,V,ce,b.data)}E.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,_e),r.pixelStorei(e.UNPACK_SKIP_PIXELS,D),r.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function ne(E,b,V){let ce=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=e.TEXTURE_3D);let Q=K(E,b),xe=b.source;r.bindTexture(ce,E.__webglTexture,e.TEXTURE0+V);let _e=a.get(xe);if(xe.version!==_e.__version||Q===!0){if(r.activeTexture(e.TEXTURE0+V),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let le=mt.getPrimaries(mt.workingColorSpace),qe=b.colorSpace===wi?null:mt.getPrimaries(b.colorSpace),ut=b.colorSpace===wi||le===qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let D=_(b.image,!1,i.maxTextureSize);D=Ye(b,D);let de=s.convert(b.format,b.colorSpace),Ce=s.convert(b.type),We=T(b.internalFormat,de,Ce,b.normalized,b.colorSpace,b.isVideoTexture);be(ce,b);let R,ue=b.mipmaps,oe=b.isVideoTexture!==!0,ye=_e.__version===void 0||Q===!0,ke=xe.dataReady,Re=S(b,D);if(b.isDepthTexture)We=v(b.format===qa,b.type),ye&&(oe?r.texStorage2D(e.TEXTURE_2D,1,We,D.width,D.height):r.texImage2D(e.TEXTURE_2D,0,We,D.width,D.height,0,de,Ce,null));else if(b.isDataTexture)if(ue.length>0){oe&&ye&&r.texStorage2D(e.TEXTURE_2D,Re,We,ue[0].width,ue[0].height);for(let le=0,qe=ue.length;le<qe;le++)R=ue[le],oe?ke&&r.texSubImage2D(e.TEXTURE_2D,le,0,0,R.width,R.height,de,Ce,R.data):r.texImage2D(e.TEXTURE_2D,le,We,R.width,R.height,0,de,Ce,R.data);b.generateMipmaps=!1}else oe?(ye&&r.texStorage2D(e.TEXTURE_2D,Re,We,D.width,D.height),ke&&Y(b,D,de,Ce)):r.texImage2D(e.TEXTURE_2D,0,We,D.width,D.height,0,de,Ce,D.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){oe&&ye&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Re,We,ue[0].width,ue[0].height,D.depth);for(let le=0,qe=ue.length;le<qe;le++)if(R=ue[le],b.format!==xa)if(de!==null)if(oe){if(ke)if(b.layerUpdates.size>0){let ut=Kp(R.width,R.height,b.format,b.type);for(let Xe of b.layerUpdates){let Pe=R.data.subarray(Xe*ut/R.data.BYTES_PER_ELEMENT,(Xe+1)*ut/R.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,Xe,R.width,R.height,1,de,Pe)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,R.width,R.height,D.depth,de,R.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,We,R.width,R.height,D.depth,0,R.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ke&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,R.width,R.height,D.depth,de,Ce,R.data):r.texImage3D(e.TEXTURE_2D_ARRAY,le,We,R.width,R.height,D.depth,0,de,Ce,R.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{oe&&ye&&r.texStorage2D(e.TEXTURE_2D,Re,We,ue[0].width,ue[0].height);for(let le=0,qe=ue.length;le<qe;le++)R=ue[le],b.format!==xa?de!==null?oe?ke&&r.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,R.width,R.height,de,R.data):r.compressedTexImage2D(e.TEXTURE_2D,le,We,R.width,R.height,0,R.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ke&&r.texSubImage2D(e.TEXTURE_2D,le,0,0,R.width,R.height,de,Ce,R.data):r.texImage2D(e.TEXTURE_2D,le,We,R.width,R.height,0,de,Ce,R.data)}else if(b.isDataArrayTexture)if(oe){if(ye&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Re,We,D.width,D.height,D.depth),ke)if(b.layerUpdates.size>0){let le=Kp(D.width,D.height,b.format,b.type);for(let qe of b.layerUpdates){let ut=D.data.subarray(qe*le/D.data.BYTES_PER_ELEMENT,(qe+1)*le/D.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,qe,D.width,D.height,1,de,Ce,ut)}b.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,de,Ce,D.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,We,D.width,D.height,D.depth,0,de,Ce,D.data);else if(b.isData3DTexture)oe?(ye&&r.texStorage3D(e.TEXTURE_3D,Re,We,D.width,D.height,D.depth),ke&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,de,Ce,D.data)):r.texImage3D(e.TEXTURE_3D,0,We,D.width,D.height,D.depth,0,de,Ce,D.data);else if(b.isFramebufferTexture){if(ye)if(oe)r.texStorage2D(e.TEXTURE_2D,Re,We,D.width,D.height);else{let le=D.width,qe=D.height;for(let ut=0;ut<Re;ut++)r.texImage2D(e.TEXTURE_2D,ut,We,le,qe,0,de,Ce,null),le>>=1,qe>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let le=e.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),D.hasAttribute("drawable")||D.setAttribute("drawable",""),D.parentNode!==le){le.appendChild(D),h.add(b),le.onpaint=Pe=>{let gt=Pe.changedElements;for(let Et of h)gt.includes(Et.image)&&(Et.needsUpdate=!0)},le.requestPaint();return}let qe;try{qe=le.getElementImageDefaultSize(D)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;le.requestPaint();return}let ut=Math.ceil(qe.width),Xe=Math.ceil(qe.height);if(ut===0||Xe===0)return;(ye||E.__width!==ut||E.__height!==Xe)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ut,Xe,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=ut,E.__height=Xe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,D,{width:ut,height:Xe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&ye){let le=kt(ue[0]);r.texStorage2D(e.TEXTURE_2D,Re,We,le.width,le.height)}for(let le=0,qe=ue.length;le<qe;le++)R=ue[le],oe?ke&&r.texSubImage2D(e.TEXTURE_2D,le,0,0,de,Ce,R):r.texImage2D(e.TEXTURE_2D,le,We,de,Ce,R);b.generateMipmaps=!1}else if(oe){if(ye){let le=kt(D);r.texStorage2D(e.TEXTURE_2D,Re,We,le.width,le.height)}ke&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Ce,D)}else r.texImage2D(e.TEXTURE_2D,0,We,de,Ce,D);M(b)&&b.mipmapsAutoUpdate===!0&&w(ce),_e.__version=xe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function he(E,b,V){if(b.image.length!==6)return;let ce=K(E,b),Q=b.source;r.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+V);let xe=a.get(Q);if(Q.version!==xe.__version||ce===!0){r.activeTexture(e.TEXTURE0+V);let _e=mt.getPrimaries(mt.workingColorSpace),D=b.colorSpace===wi?null:mt.getPrimaries(b.colorSpace),de=b.colorSpace===wi||_e===D?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ce=b.isCompressedTexture||b.image[0].isCompressedTexture,We=b.image[0]&&b.image[0].isDataTexture,R=[];for(let Pe=0;Pe<6;Pe++)!Ce&&!We?R[Pe]=_(b.image[Pe],!0,i.maxCubemapSize):R[Pe]=We?b.image[Pe].image:b.image[Pe],R[Pe]=Ye(b,R[Pe]);let ue=R[0],oe=s.convert(b.format,b.colorSpace),ye=s.convert(b.type),ke=T(b.internalFormat,oe,ye,b.normalized,b.colorSpace),Re=b.isVideoTexture!==!0,le=xe.__version===void 0||ce===!0,qe=Q.dataReady,ut=S(b,ue);be(e.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(ke=v(b.format===qa,b.type),le)if(Re)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,ke,ue.width,ue.height);else for(let Pe=0;Pe<6;Pe++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ke,ue.width,ue.height,0,oe,ye,null)}else if(Ce){Re&&le&&r.texStorage2D(e.TEXTURE_CUBE_MAP,ut,ke,ue.width,ue.height);for(let Pe=0;Pe<6;Pe++){Xe=R[Pe].mipmaps;for(let gt=0;gt<Xe.length;gt++){let Et=Xe[gt];b.format!==xa?oe!==null?Re?qe&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt,0,0,Et.width,Et.height,oe,Et.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt,ke,Et.width,Et.height,0,Et.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?qe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt,0,0,Et.width,Et.height,oe,ye,Et.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt,ke,Et.width,Et.height,0,oe,ye,Et.data)}}}else{if(Xe=b.mipmaps,Re&&le){Xe.length>0&&ut++;let Pe=kt(R[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,ut,ke,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(We){Re?qe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,R[Pe].width,R[Pe].height,oe,ye,R[Pe].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ke,R[Pe].width,R[Pe].height,0,oe,ye,R[Pe].data);for(let gt=0;gt<Xe.length;gt++){let Et=Xe[gt].image[Pe].image;Re?qe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt+1,0,0,Et.width,Et.height,oe,ye,Et.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt+1,ke,Et.width,Et.height,0,oe,ye,Et.data)}}else{Re?qe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,oe,ye,R[Pe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ke,oe,ye,R[Pe]);for(let gt=0;gt<Xe.length;gt++){let Et=Xe[gt];Re?qe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt+1,0,0,oe,ye,Et.image[Pe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,gt+1,ke,oe,ye,Et.image[Pe])}}}M(b)&&b.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),xe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ae(E,b,V,ce,Q,xe){let _e=s.convert(V.format,V.colorSpace),D=s.convert(V.type),de=T(V.internalFormat,_e,D,V.normalized,V.colorSpace),Ce=a.get(b),We=a.get(V);if(We.__renderTarget=b,!Ce.__hasExternalTextures){let R=Math.max(1,b.width>>xe),ue=Math.max(1,b.height>>xe);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?r.texImage3D(Q,xe,de,R,ue,b.depth,0,_e,D,null):r.texImage2D(Q,xe,de,R,ue,0,_e,D,null)}r.bindFramebuffer(e.FRAMEBUFFER,E),ht(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,Q,We.__webglTexture,0,ge(b)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,Q,We.__webglTexture,xe),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(E,b,V){if(e.bindRenderbuffer(e.RENDERBUFFER,E),b.depthBuffer){let ce=b.depthTexture,Q=ce&&ce.isDepthTexture?ce.type:null,xe=v(b.stencilBuffer,Q),_e=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ht(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(b),xe,b.width,b.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(b),xe,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,xe,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,E)}else{let ce=b.textures;for(let Q=0;Q<ce.length;Q++){let xe=ce[Q],_e=s.convert(xe.format,xe.colorSpace),D=s.convert(xe.type),de=T(xe.internalFormat,_e,D,xe.normalized,xe.colorSpace);ht(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(b),de,b.width,b.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(b),de,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,de,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Je(E,b,V){let ce=b.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=a.get(b.depthTexture);Q.__renderTarget=b;let xe=ce?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),ce?ae(b.depthTexture,0):se(b.depthTexture,0);let _e=Q.__webglTexture,D=ge(b),de=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,Ce=b.depthTexture.format===qa?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ka)ht(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ce,de,_e,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,Ce,de,_e,0);else if(b.depthTexture.format===qa)ht(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ce,de,_e,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,Ce,de,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(E){let b=a.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",Q)};ce.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=ce}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)Je(b.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?Je(b.__webglFramebuffer[0],E,0):Je(b.__webglFramebuffer,E,0);else if(V){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=e.createRenderbuffer(),Le(b.__webglDepthbuffer[ce],E,!1);else{let Q=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,xe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,xe)}}else if(E.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Le(b.__webglDepthbuffer,E,!1);else{let ce=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,Q)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(E,b,V){let ce=a.get(E);b!==void 0&&Ae(ce.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Fe(E)}function C(E){let b=E.texture,V=a.get(E),ce=a.get(b);E.addEventListener("dispose",U),P(E);let Q=E.textures,xe=E.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(_e||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=b.version,n.memory.textures++),xe){V.__webglFramebuffer=[];for(let D=0;D<6;D++)if(b.mipmaps.length>0){V.__webglFramebuffer[D]=[];for(let de=0;de<b.mipmaps.length;de++)V.__webglFramebuffer[D][de]=e.createFramebuffer()}else V.__webglFramebuffer[D]=e.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let D=0;D<b.mipmaps.length;D++)V.__webglFramebuffer[D]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(_e)for(let D=0,de=Q.length;D<de;D++){let Ce=a.get(Q[D]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=e.createTexture(),n.memory.textures++)}if(E.samples>0&&ht(E)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let D=0;D<Q.length;D++){let de=Q[D];V.__webglColorRenderbuffer[D]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[D]);let Ce=s.convert(de.format,de.colorSpace),We=s.convert(de.type),R=T(de.internalFormat,Ce,We,de.normalized,de.colorSpace,E.isXRRenderTarget===!0),ue=ge(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,R,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,V.__webglColorRenderbuffer[D])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(V.__webglDepthRenderbuffer,E,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(xe){r.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),be(e.TEXTURE_CUBE_MAP,b);for(let D=0;D<6;D++)if(b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Ae(V.__webglFramebuffer[D][de],E,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,de);else Ae(V.__webglFramebuffer[D],E,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);M(b)?w(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),r.unbindTexture()}else if(_e){for(let D=0,de=Q.length;D<de;D++){let Ce=Q[D],We=a.get(Ce),R=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(R=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(R,We.__webglTexture),be(R,Ce),Ae(V.__webglFramebuffer,E,Ce,e.COLOR_ATTACHMENT0+D,R,0),M(Ce)&&w(R)}r.unbindTexture()}else{let D=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(D,ce.__webglTexture),be(D,b),b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Ae(V.__webglFramebuffer[de],E,b,e.COLOR_ATTACHMENT0,D,de);else Ae(V.__webglFramebuffer,E,b,e.COLOR_ATTACHMENT0,D,0);M(b)?w(D):b.mipmaps.length>0&&e.texParameteri(D,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),r.unbindTexture()}E.depthBuffer&&Fe(E)}function ft(E){let b=E.textures;for(let V=0,ce=b.length;V<ce;V++){let Q=b[V];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let xe=A(E),_e=a.get(Q).__webglTexture;r.bindTexture(xe,_e),w(xe),r.unbindTexture()}}}let He=[];function bt(E){if(E.samples>0){if(ht(E)===!1){let b=E.textures,V=E.width,ce=E.height,Q=e.COLOR_BUFFER_BIT,xe=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=a.get(E),D=b.length>1;if(D)for(let de=0;de<b.length;de++)r.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let de=0;de<b.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),D){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);let Ce=a.get(b[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0)}e.blitFramebuffer(0,0,V,ce,0,0,V,ce,Q,e.NEAREST),l===!0&&(He.length=0,He.push(e.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&He.push(xe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,He))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),D)for(let de=0;de<b.length;de++){r.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);let Ce=a.get(b[de]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,Ce,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function ge(E){return Math.min(i.maxSamples,E.samples)}function ht(E){let b=a.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ge(E){let b=n.render.frame;d.get(E)!==b&&(d.set(E,b),E.update())}function Ye(E,b){let V=E.colorSpace,ce=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==wl&&V!==wi&&(mt.getTransfer(V)===Tt?(ce!==xa||Q!==Wr)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),b}function kt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=Z,this.getTextureUnits=Ee,this.setTextureUnits=Ne,this.setTexture2D=se,this.setTexture2DArray=me,this.setTexture3D=fe,this.setTextureCube=ae,this.rebindTextures=Ue,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ht,this.dispose=G}function IM(e,t){function r(a,i=wi){let s,n=mt.getTransfer(i);if(a===Wr)return e.UNSIGNED_BYTE;if(a===gu)return e.UNSIGNED_SHORT_4_4_4_4;if(a===vu)return e.UNSIGNED_SHORT_5_5_5_1;if(a===Fm)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===$m)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===Om)return e.BYTE;if(a===Um)return e.SHORT;if(a===zn)return e.UNSIGNED_SHORT;if(a===fu)return e.INT;if(a===Ma)return e.UNSIGNED_INT;if(a===jr)return e.FLOAT;if(a===Sa)return e.HALF_FLOAT;if(a===Bm)return e.ALPHA;if(a===zm)return e.RGB;if(a===xa)return e.RGBA;if(a===Ka)return e.DEPTH_COMPONENT;if(a===qa)return e.DEPTH_STENCIL;if(a===Vm)return e.RED;if(a===yu)return e.RED_INTEGER;if(a===Qi)return e.RG;if(a===bu)return e.RG_INTEGER;if(a===_u)return e.RGBA_INTEGER;if(a===pl||a===ml||a===fl||a===gl)if(n===Tt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(a===pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(a===pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===gl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Rd||a===Cd||a===Pd||a===Ld)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(a===Rd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Pd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Ld)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Nd||a===kd||a===Dd||a===Id||a===Od||a===bl||a===Ud)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(a===Nd||a===kd)return n===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(a===Dd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(a===Id)return s.COMPRESSED_R11_EAC;if(a===Od)return s.COMPRESSED_SIGNED_R11_EAC;if(a===bl)return s.COMPRESSED_RG11_EAC;if(a===Ud)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Fd||a===$d||a===Bd||a===zd||a===Vd||a===Gd||a===Hd||a===Wd||a===jd||a===qd||a===Xd||a===Yd||a===Zd||a===Jd)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(a===Fd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===$d)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Bd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===zd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Vd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Gd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Hd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Wd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===jd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===qd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Xd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Yd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Zd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Jd)return n===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Kd||a===Qd||a===eu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(a===Kd)return n===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Qd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===eu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===tu||a===ru||a===_l||a===au)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(a===tu)return s.COMPRESSED_RED_RGTC1_EXT;if(a===ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===_l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Ws?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:r}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,FM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new nf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new oa({vertexShader:OM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _r(new kl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$M=class extends ts{constructor(e,t){super();let r=this,a=null,i=1,s=null,n="local-floor",o=1,l=null,c=null,d=null,h=null,u=null,p=null,f=typeof XRWebGLBinding<"u",y=new FM,g={},m=t.getContextAttributes(),_=null,M=null,w=[],A=[],T=new pe,v=null,S=null,P=new Hr;P.viewport=new Vt;let I=new Hr;I.viewport=new Vt;let L=[P,I],U=new Fb,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let W=w[ee];return W===void 0&&(W=new Kc,w[ee]=W),W.getTargetRaySpace()},this.getControllerGrip=function(ee){let W=w[ee];return W===void 0&&(W=new Kc,w[ee]=W),W.getGripSpace()},this.getHand=function(ee){let W=w[ee];return W===void 0&&(W=new Kc,w[ee]=W),W.getHandSpace()};function G(ee){let W=A.indexOf(ee.inputSource);if(W===-1)return;let se=w[W];se!==void 0&&(se.update(ee.inputSource,ee.frame,l||s),se.dispatchEvent({type:ee.type,data:ee.inputSource}))}function te(){a.removeEventListener("select",G),a.removeEventListener("selectstart",G),a.removeEventListener("selectend",G),a.removeEventListener("squeeze",G),a.removeEventListener("squeezestart",G),a.removeEventListener("squeezeend",G),a.removeEventListener("end",te),a.removeEventListener("inputsourceschange",z);for(let ee=0;ee<w.length;ee++){let W=A[ee];W!==null&&(A[ee]=null,w[ee].disconnect(W))}O=null,F=null,y.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(_),u=null,h=null,d=null,a=null,M=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(v),e.setSize(T.width,T.height,!1),S!==null){let ee=S.camera;ee.fov=S.fov,ee.zoom=S.zoom,ee.updateProjectionMatrix(),S=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){i=ee,r.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){n=ee,r.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&f&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(ee){if(a=ee,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",G),a.addEventListener("selectstart",G),a.addEventListener("selectend",G),a.addEventListener("squeeze",G),a.addEventListener("squeezestart",G),a.addEventListener("squeezeend",G),a.addEventListener("end",te),a.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(T),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,se=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=m.stencil?qa:Ka,se=m.stencil?Ws:Ma);let fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:i};d=this.getBinding(),h=d.createProjectionLayer(fe),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new wa(h.textureWidth,h.textureHeight,{format:xa,type:Wr,depthTexture:new Xs(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};u=new XRWebGLLayer(a,t,W),a.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new wa(u.framebufferWidth,u.framebufferHeight,{format:xa,type:Wr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await a.requestReferenceSpace(n),Ne.setContext(a),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(ee){for(let W=0;W<ee.removed.length;W++){let se=ee.removed[W],me=A.indexOf(se);me>=0&&(A[me]=null,w[me].disconnect(se))}for(let W=0;W<ee.added.length;W++){let se=ee.added[W],me=A.indexOf(se);if(me===-1){for(let ae=0;ae<w.length;ae++)if(ae>=A.length){A.push(se),me=ae;break}else if(A[ae]===null){A[ae]=se,me=ae;break}if(me===-1)break}let fe=w[me];fe&&fe.connect(se)}}function re(ee,W){W===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(W.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(a===null)return;let W=ee.near,se=ee.far;y.texture!==null&&(y.depthNear>0&&(W=y.depthNear),y.depthFar>0&&(se=y.depthFar)),U.near=I.near=P.near=W,U.far=I.far=P.far=se,(O!==U.near||F!==U.far)&&(a.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,F=U.far),U.layers.mask=ee.layers.mask|6,P.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let me=ee.parent,fe=U.cameras;re(U,me);for(let ae=0;ae<fe.length;ae++)re(fe[ae],me);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),S===null&&ee.isPerspectiveCamera&&(S={camera:ee,fov:ee.fov,zoom:ee.zoom}),j(ee,U,me)};function j(ee,W,se){se===null?ee.matrix.copy(W.matrixWorld):(ee.matrix.copy(se.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(W.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(W.projectionMatrix),ee.projectionMatrixInverse.copy(W.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=nu*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return o},this.setFoveation=function(ee){o=ee,h!==null&&(h.fixedFoveation=ee),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(ee){return g[ee]};let Z=null;function Ee(ee,W){if(c=W.getViewerPose(l||s),p=W,c!==null){let se=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let me=!1;se.length!==U.cameras.length&&(U.cameras.length=0,me=!0);for(let ae=0;ae<se.length;ae++){let Be=se[ae],ie=null;if(u!==null)ie=u.getViewport(Be);else{let be=d.getViewSubImage(h,Be);ie=be.viewport,ae===0&&(e.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(M))}let J=L[ae];J===void 0&&(J=new Hr,J.layers.enable(ae),J.viewport=new Vt,L[ae]=J),J.matrix.fromArray(Be.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Be.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ie.x,ie.y,ie.width,ie.height),ae===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),me===!0&&U.cameras.push(J)}let fe=a.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&f){d=r.getBinding();let ae=d.getDepthInformation(se[0]);ae&&ae.isValid&&ae.texture&&y.init(ae,a.renderState)}if(fe&&fe.includes("camera-access")&&f){e.state.unbindTexture(),d=r.getBinding();for(let ae=0;ae<se.length;ae++){let Be=se[ae].camera;if(Be){let ie=g[Be];ie||(ie=new nf,g[Be]=ie);let J=d.getCameraImage(Be);ie.sourceTexture=J}}}}for(let se=0;se<w.length;se++){let me=A[se],fe=w[se];me!==null&&fe!==void 0&&fe.update(me,W,l||s)}Z&&Z(ee,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),p=null}let Ne=new Cf;Ne.setAnimationLoop(Ee),this.setAnimationLoop=function(ee){Z=ee},this.dispose=function(){}}},BM=new Ct,zf=new at;zf.set(-1,0,0,0,1,0,0,0,1);function zM(e,t){function r(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function a(g,m){m.color.getRGB(g.fogColor.value,Tf(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,w)):m.isMeshMatcapMaterial?(s(g,m),f(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(n(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,r(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Tr&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,r(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Tr&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,r(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,r(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,r(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,w=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,r(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,r(m.aoMap,g.aoMapTransform))}function n(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,r(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,r(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,r(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,r(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,r(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,r(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,r(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,r(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,r(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tr&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,r(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,r(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,r(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,r(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,r(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,r(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,r(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:i}}function VM(e,t,r,a){let i={},s={};function n(_,M){let w=M.program;a.uniformBlockBinding(_,w,i[_.id])}function o(_,M){let w=i[_.id];w===void 0&&(f(_),w=l(_),i[_.id]=w,_.addEventListener("dispose",g));let A=M.program;a.updateUBOMapping(_,A);let T=t.render.frame;s[_.id]!==T&&(c(_),s[_.id]=T)}function l(_){let M=e.createBuffer(),w=_.__size,A=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,w,A),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],w=_.uniforms,A=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let T=0,v=w.length;T<v;T++){let S=w[T];if(Array.isArray(S))for(let P=0,I=S.length;P<I;P++)d(S[P],T,P,A);else d(S,T,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(_,M,w,A){if(u(_,M,w,A)===!0){let T=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let I=v[P],L=y(I,!0);h(I,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,_.__data)}}function h(_,M,w){typeof _=="number"||typeof _=="boolean"?M[w]=_:_.isMatrix3?(M[w]=_.elements[0],M[w+1]=_.elements[1],M[w+2]=_.elements[2],M[w+3]=0,M[w+4]=_.elements[3],M[w+5]=_.elements[4],M[w+6]=_.elements[5],M[w+7]=0,M[w+8]=_.elements[6],M[w+9]=_.elements[7],M[w+10]=_.elements[8],M[w+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-w),w):_.toArray(M,w)}function u(_,M,w,A){let T=_.value,v=M+"_"+w;if(Array.isArray(T)){A[v]===void 0&&(A[v]=[]);let S=A[v],P=!1;for(let I=0;I<T.length;I++)p(T[I],S,I)===!0&&(P=!0);return P}return p(T,A,v)}function p(_,M,w){if(M[w]===void 0)return typeof _=="number"||typeof _=="boolean"?M[w]=_:ArrayBuffer.isView(_)?M[w]=_.slice():M[w]=_.clone(),!0;{let A=M[w];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function f(_){let M=_.uniforms,w=0,A=16;for(let v=0,S=M.length;v<S;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let I=0,L=P.length;I<L;I++){let U=P[I],O=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(M[v])||Array.isArray(U.value),G=w;for(let z=0,re=O.length;z<re;z++){let j=O[z],Z=y(j,F),Ee=w%A,Ne=Ee%Z.boundary,ee=Ee+Ne;w+=Ne,ee!==0&&A-ee<Z.storage&&(w+=A-ee),z===0&&(G=w),w+=Z.storage}let te=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new te((w-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let T=w%A;return T>0&&(w+=A-T),_.__size=w,_.__cache={},this}function y(_,M){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let M=_.target;M.removeEventListener("dispose",g),e.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function m(){for(let _ in i)e.deleteBuffer(i[_]);i={},s={}}return{bind:n,update:o,dispose:m}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ba=null;function HM(){return ba===null&&(ba=new Ny(GM,16,16,Qi,Sa),ba.name="DFG_LUT",ba.minFilter=Sr,ba.magFilter=Sr,ba.wrapS=Xa,ba.wrapT=Xa,ba.generateMipmaps=!1,ba.needsUpdate=!0),ba}var Vf=class{constructor(e={}){let{canvas:t=iy(),context:r=null,depth:a=!0,stencil:i=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=Wr}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=s;let f=u,y=new Set([_u,bu,yu]),g=new Set([Wr,Ma,zn,Ws,gu,vu]),m=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,A=null,T=[],v=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ya,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,L=null,U=null,O=null,F=null;this._outputColorSpace=Mr;let G=0,te=0,z=null,re=-1,j=null,Z=new Vt,Ee=new Vt,Ne=null,ee=new it(0),W=0,se=t.width,me=t.height,fe=1,ae=null,Be=null,ie=new Vt(0,0,se,me),J=new Vt(0,0,se,me),be=!1,K=new El,X=new Dy,Y=!1,ne=!1,he=new Ct,Ae=new k,Le=new Vt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ue(){return z===null?fe:1}let C=r;function ft(x,N){return t.getContext(x,N)}let He,bt,ge,ht,Ge,Ye,kt,E,b,V,ce,Q,xe,_e,D,de,Ce,We,R,ue,oe,ye,ke;try{let x={alpha:!0,depth:a,stencil:i,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mu}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),C===null){let N="webgl2";if(C=ft(N,x),C===null)throw ft(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(x){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Qe("WebGLRenderer: "+x.message),x}function Re(){He=new Xx(C),He.init(),oe=new IM(C,He),bt=new Ux(C,He,e,oe),ge=new kM(C,He),bt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),U=C.createFramebuffer(),O=C.createFramebuffer(),F=C.createFramebuffer(),ht=new Jx(C),Ge=new bM,Ye=new DM(C,He,ge,Ge,bt,oe,ht),kt=new qx(P),E=new Yb(C),ye=new Ix(C,E),b=new Yx(C,E,ht,ye),V=new Qx(C,b,E,ye,ht),We=new Kx(C,bt,Ye),D=new Fx(Ge),ce=new yM(P,kt,He,bt,ye,D),Q=new zM(P,Ge),xe=new xM,_e=new AM(He),Ce=new Dx(P,kt,ge,V,p,o),de=new NM(P,V,bt),ke=new VM(C,ht,bt,ge),R=new Ox(C,He,ht),ue=new Zx(C,He,ht),ht.programs=ce.programs,P.capabilities=bt,P.extensions=He,P.properties=Ge,P.renderLists=xe,P.shadowMap=de,P.state=ge,P.info=ht}f!==Wr&&(S=new tw(f,t.width,t.height,n,a,i));let le=new $M(P,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let x=He.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=He.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(x){x===void 0||x===fe||(fe=x,this.setSize(se,me,!1))},this.getSize=function(x){return x.set(se,me)},this.setSize=function(x,N,q=!0){if(le.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}se=x,me=N,t.width=Math.floor(x*fe),t.height=Math.floor(N*fe),q===!0&&(t.style.width=x+"px",t.style.height=N+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(se*fe,me*fe).floor()},this.setDrawingBufferSize=function(x,N,q){se=x,me=N,fe=q,t.width=Math.floor(x*q),t.height=Math.floor(N*q),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,x,N)},this.setEffects=function(x){if(f===Wr){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let N=0;N<x.length;N++)if(x[N].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Z)},this.getViewport=function(x){return x.copy(ie)},this.setViewport=function(x,N,q,H){x.isVector4?ie.set(x.x,x.y,x.z,x.w):ie.set(x,N,q,H),ge.viewport(Z.copy(ie).multiplyScalar(Ue()).round())},this.getScissor=function(x){return x.copy(J)},this.setScissor=function(x,N,q,H){x.isVector4?J.set(x.x,x.y,x.z,x.w):J.set(x,N,q,H),ge.scissor(Ee.copy(J).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(x){ge.setScissorTest(be=x)},this.setOpaqueSort=function(x){ae=x},this.setTransparentSort=function(x){Be=x},this.getClearColor=function(x){return x.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(x=!0,N=!0,q=!0){let H=0;if(x){let B=!1;if(z!==null){let ve=z.texture.format;B=y.has(ve)}if(B){let ve=z.texture.type,Se=g.has(ve),we=Ce.getClearColor(),De=Ce.getClearAlpha(),et=we.r,st=we.g,_t=we.b;Se?(m[0]=et,m[1]=st,m[2]=_t,m[3]=De,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=et,_[1]=st,_[2]=_t,_[3]=De,C.clearBufferiv(C.COLOR,0,_))}else H|=C.COLOR_BUFFER_BIT}N&&(H|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),L=x},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),S!==null&&S.dispose(),Ce.dispose(),xe.dispose(),_e.dispose(),Ye.dispose(),Ge.dispose(),kt.dispose(),V.dispose(),b.dispose(),ye.dispose(),ke.dispose(),ce.dispose(),le.dispose(),le.removeEventListener("sessionstart",Xu),le.removeEventListener("sessionend",Yu),Ai.stop()};function qe(x){x.preventDefault(),fp("WebGLRenderer: Context Lost."),I=!0}function ut(){fp("WebGLRenderer: Context Restored."),I=!1;let x=ht.autoReset,N=de.enabled,q=de.autoUpdate,H=de.needsUpdate,B=de.type;Re(),ht.autoReset=x,de.enabled=N,de.autoUpdate=q,de.needsUpdate=H,de.type=B}function Xe(x){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Pe(x){let N=x.target;N.removeEventListener("dispose",Pe),gt(N)}function gt(x){Et(x),Ge.remove(x)}function Et(x){let N=Ge.get(x).programs;N!==void 0&&(N.forEach(function(q){ce.releaseProgram(q)}),(x.isShaderMaterial||x.isNodeMaterial)&&ce.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,q,H,B,ve){N===null&&(N=Je);let Se=B.isMesh&&B.matrixWorld.determinantAffine()<0,we=Rg(x,N,q,H,B);ge.setMaterial(H,Se);let De=q.index,et=1;if(H.wireframe===!0){if(De=b.getWireframeAttribute(q),De===void 0)return;et=2}let st=q.drawRange,_t=q.attributes.position,$e=st.start*et,wt=(st.start+st.count)*et;ve!==null&&($e=Math.max($e,ve.start*et),wt=Math.min(wt,(ve.start+ve.count)*et)),De!==null?($e=Math.max($e,0),wt=Math.min(wt,De.count)):_t!=null&&($e=Math.max($e,0),wt=Math.min(wt,_t.count));let Ft=wt-$e;if(Ft<0||Ft===1/0)return;ye.setup(B,H,we,q,De);let At,Lt=R;if(De!==null&&(At=E.get(De),Lt=ue,Lt.setIndex(At)),B.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*Ue()),Lt.setMode(C.LINES)):Lt.setMode(C.TRIANGLES);else if(B.isLine){let $t=H.linewidth;$t===void 0&&($t=1),ge.setLineWidth($t*Ue()),B.isLineSegments?Lt.setMode(C.LINES):B.isLineLoop?Lt.setMode(C.LINE_LOOP):Lt.setMode(C.LINE_STRIP)}else B.isPoints?Lt.setMode(C.POINTS):B.isSprite&&Lt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(He.get("WEBGL_multi_draw"))Lt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let $t=B._multiDrawStarts,ze=B._multiDrawCounts,mr=B._multiDrawCount,Ri=De?E.get(De).bytesPerElement:1,Ci=Ge.get(H).currentProgram.getUniforms();for(let lr=0;lr<mr;lr++)Ci.setValue(C,"_gl_DrawID",lr),Lt.render($t[lr]/Ri,ze[lr])}else if(B.isInstancedMesh)Lt.renderInstances($e,Ft,B.count);else if(q.isInstancedBufferGeometry){let $t=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ze=Math.min(q.instanceCount,$t);Lt.renderInstances($e,Ft,ze)}else Lt.render($e,Ft)};function qu(x,N,q,H){L!==null&&x.isNodeMaterial&&L.setObject(H,x),Y===!0&&D.setState(x,q,!1),x.transparent===!0&&x.side===Or&&x.forceSinglePass===!1?(x.side=Tr,x.needsUpdate=!0,cn(x,N,H),x.side=Ji,x.needsUpdate=!0,cn(x,N,H),x.side=Or):cn(x,N,H)}this.compile=function(x,N,q=null){q===null&&(q=x),L!==null&&L.renderStart(x,N,q),A=_e.get(q),A.init(N),v.push(A),q.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),x!==q&&x.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),ne=this.localClippingEnabled,Y=D.init(this.clippingPlanes,ne),Y===!0&&D.setGlobalState(this.clippingPlanes,N),L!==null&&de.render(A.state.shadowsArray,q,N);let H=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ve=B.material;if(ve)if(Array.isArray(ve))for(let Se=0;Se<ve.length;Se++){let we=ve[Se];qu(we,q,N,B),H.add(we)}else qu(ve,q,N,B),H.add(ve)}),A=v.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(x,N,q=null){let H=this.compile(x,N,q);return new Promise(B=>{function ve(){if(H.forEach(function(Se){let we=Ge.get(Se).currentProgram;(we===void 0||we.isReady())&&H.delete(Se)}),H.size===0){B(x);return}setTimeout(ve,10)}He.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Zl=null;function Eg(x){Zl&&Zl(x)}function Xu(){Ai.stop()}function Yu(){Ai.start()}let Ai=new Cf;Ai.setAnimationLoop(Eg),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(x){Zl=x,le.setAnimationLoop(x),x===null?Ai.stop():Ai.start()},le.addEventListener("sessionstart",Xu),le.addEventListener("sessionend",Yu),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(x,N);let q=le.enabled===!0&&le.isPresenting===!0,H=S!==null&&(z===null||q)&&S.begin(P,z);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),x.isScene===!0&&x.onBeforeRender(P,x,N,z),A=_e.get(x,v.length),A.init(N),A.state.textureUnits=Ye.getTextureUnits(),v.push(A),he.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?X.setFromArrayCamera(N):K.setFromProjectionMatrix(he,sa,N.reversedDepth),ne=this.localClippingEnabled,Y=D.init(this.clippingPlanes,ne),w=xe.get(x,T.length),w.init(),T.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let ve=P.xr.getDepthSensingMesh();ve!==null&&Jl(ve,N,-1/0,P.sortObjects)}Jl(x,N,0,P.sortObjects),w.finish(),L!==null&&L.updateLights(A.state.lightsArray),P.sortObjects===!0&&w.sort(ae,Be),Fe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Fe&&Ce.addToRenderList(w,x),this.info.autoReset===!0&&this.info.reset(),Y===!0&&D.beginShadows();let B=A.state.shadowsArray;if(de.render(B,x,N),Y===!0&&D.endShadows(),(H&&S.hasRenderPass())===!1){let ve=w.opaque,Se=w.transmissive;if(A.setupLights(),N.isArrayCamera){let we=N.cameras;if(Se.length>0)for(let De=0,et=we.length;De<et;De++){let st=we[De];Ju(ve,Se,x,st)}Fe&&Ce.render(x);for(let De=0,et=we.length;De<et;De++){let st=we[De];Zu(w,x,st,st.viewport)}}else Se.length>0&&Ju(ve,Se,x,N),Fe&&Ce.render(x),Zu(w,x,N)}z!==null&&te===0&&(Ye.updateMultisampleRenderTarget(z),Ye.updateRenderTargetMipmap(z)),H&&S.end(P),x.isScene===!0&&x.onAfterRender(P,x,N),ye.resetDefaultState(),re=-1,j=null,v.pop(),v.length>0?(A=v[v.length-1],Ye.setTextureUnits(A.state.textureUnits),Y===!0&&D.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,T.pop(),T.length>0?w=T[T.length-1]:w=null,L!==null&&L.renderEnd()};function Jl(x,N,q,H){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)q=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)A.pushLight(x),x.castShadow&&A.pushShadow(x);else if(x.isSprite){let ve=N.isArrayCamera?X:K;if(!x.frustumCulled||x.intersectsFrustum(ve)){H&&Le.setFromMatrixPosition(x.matrixWorld).applyMatrix4(he);let Se=V.update(x),we=x.material;we.visible&&w.push(x,Se,we,q,Le.z,null,N)}}else if(x.isMesh||x.isLine||x.isPoints){let ve=N.isArrayCamera?X:K;if(!x.frustumCulled||x.intersectsFrustum(ve)){let Se=V.update(x),we=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Le.copy(x.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Le.copy(Se.boundingSphere.center)),Le.applyMatrix4(x.matrixWorld).applyMatrix4(he)),Array.isArray(we)){let De=Se.groups;for(let et=0,st=De.length;et<st;et++){let _t=De[et],$e=we[_t.materialIndex];$e&&$e.visible&&w.push(x,Se,$e,q,Le.z,_t,N)}}else we.visible&&w.push(x,Se,we,q,Le.z,null,N)}}}let B=x.children;for(let ve=0,Se=B.length;ve<Se;ve++)Jl(B[ve],N,q,H)}function Zu(x,N,q,H){let{opaque:B,transmissive:ve,transparent:Se}=x;A.setupLightsView(q),Y===!0&&D.setGlobalState(P.clippingPlanes,q),H&&ge.viewport(Z.copy(H)),B.length>0&&ao(B,N,q),ve.length>0&&ao(ve,N,q),Se.length>0&&ao(Se,N,q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ju(x,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let _t=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new wa(1,1,{generateMipmaps:!0,type:_t?Sa:Wr,minFilter:Hs,samples:Math.max(4,bt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let B=A.state.transmissionRenderTarget[H.id],ve=H.viewport||Z;B.setSize(ve.z*P.transmissionResolutionScale,ve.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),we=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(B),P.getClearColor(ee),W=P.getClearAlpha(),W<1&&P.setClearColor(16777215,.5),P.clear(),Fe&&Ce.render(q);let et=P.toneMapping;P.toneMapping=Ya;let st=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Y===!0&&D.setGlobalState(P.clippingPlanes,H),ao(x,q,H),Ye.updateMultisampleRenderTarget(B),Ye.updateRenderTargetMipmap(B),He.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let $e=0,wt=N.length;$e<wt;$e++){let Ft=N[$e],{object:At,geometry:Lt,material:$t,group:ze}=Ft;if($t.side===Or&&At.layers.test(H.layers)){let mr=$t.side;$t.side=Tr,$t.needsUpdate=!0,Ku(At,q,H,Lt,$t,ze),$t.side=mr,$t.needsUpdate=!0,_t=!0}}_t===!0&&(Ye.updateMultisampleRenderTarget(B),Ye.updateRenderTargetMipmap(B))}P.setRenderTarget(Se,we,De),P.setClearColor(ee,W),st!==void 0&&(H.viewport=st),P.toneMapping=et}function ao(x,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ve=x.length;B<ve;B++){let Se=x[B],{object:we,geometry:De,group:et}=Se,st=Se.material;st.allowOverride===!0&&H!==null&&(st=H),we.layers.test(q.layers)&&Ku(we,N,q,De,st,et)}}function Ku(x,N,q,H,B,ve){L!==null&&B.isNodeMaterial&&L.setObject(x,B),x.onBeforeRender(P,N,q,H,B,ve),x.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(P,N,q,H,x,ve),B.transparent===!0&&B.side===Or&&B.forceSinglePass===!1?(B.side=Tr,B.needsUpdate=!0,P.renderBufferDirect(q,N,H,B,x,ve),B.side=Ji,B.needsUpdate=!0,P.renderBufferDirect(q,N,H,B,x,ve),B.side=Or):P.renderBufferDirect(q,N,H,B,x,ve),x.onAfterRender(P,N,q,H,B,ve)}function Qu(x){let N=0;for(let q of x)q.texture!==null&&N++;return N}function cn(x,N,q){N.isScene!==!0&&(N=Je);let H=Ge.get(x),B=A.state.lights,ve=A.state.shadowsArray,Se=B.state.version,we=ce.getParameters(x,B.state,ve,N,q,A.state.lightProbeGridArray),De=ce.getProgramCacheKey(we),et=H.programs;H.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let st=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;H.envMap=kt.get(x.envMap||H.environment,st),H.envMapRotation=H.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,et===void 0&&(x.addEventListener("dispose",Pe),et=new Map,H.programs=et,H.programVariants=new Map);let _t=et.get(De);if(_t!==void 0){if(H.currentProgram===_t&&H.lightsStateVersion===Se)return th(x,we),_t}else we.uniforms=ce.getUniforms(x),L!==null&&x.isNodeMaterial&&L.build(x,q,we),x.onBeforeCompile(we,P),_t=ce.acquireProgram(we,De),et.set(De,_t),H.uniforms=we.uniforms;let $e=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&($e.clippingPlanes=D.uniform),th(x,we),H.needsLights=Pg(x),H.lightsStateVersion=Se,H.needsLights&&($e.ambientLightColor.value=B.state.ambient,$e.sunLights.value=B.state.sun,$e.sunLightShadows.value=B.state.sunShadow,$e.directionalLights.value=B.state.directional,$e.directionalLightShadows.value=B.state.directionalShadow,$e.spotLights.value=B.state.spot,$e.spotLightShadows.value=B.state.spotShadow,$e.rectAreaLights.value=B.state.rectArea,$e.ltc_1.value=B.state.rectAreaLTC1,$e.ltc_2.value=B.state.rectAreaLTC2,$e.pointLights.value=B.state.point,$e.pointLightShadows.value=B.state.pointShadow,$e.hemisphereLights.value=B.state.hemi,$e.sunShadowMatrix.value=B.state.sunShadowMatrix,$e.sunShadowCascade.value=B.state.sunShadowCascade,$e.directionalShadowMatrix.value=B.state.directionalShadowMatrix,$e.spotLightMatrix.value=B.state.spotLightMatrix,$e.spotLightMap.value=B.state.spotLightMap,$e.pointShadowMatrix.value=B.state.pointShadowMatrix),H.numLightProbeGrids=Qu(A.state.lightProbeGridArray),H.currentProgram=_t,H.uniformsList=null,_t}function Ag(x,N,q,H,B){let ve=Ge.get(x),Se=ve.currentProgram.id+","+H+","+B,we=ve.programVariants.get(Se);return we===void 0?(we=cn(x,N,q),ve.programVariants.set(Se,we)):(ve.currentProgram=we,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=B),we}function eh(x){if(x.uniformsList===null){let N=x.currentProgram.getUniforms();x.uniformsList=yl.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function th(x,N){let q=Ge.get(x);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Rg(x,N,q,H,B){N.isScene!==!0&&(N=Je),Ye.resetTextureUnits();let ve=N.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,we=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:mt.workingColorSpace,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,et=kt.get(H.envMap||Se,De),st=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,_t=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),$e=!!q.morphAttributes.position,wt=!!q.morphAttributes.normal,Ft=!!q.morphAttributes.color,At=Ya;H.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(At=P.toneMapping);let Lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,$t=Lt!==void 0?Lt.length:0,ze=Ge.get(H),mr=A.state.lights;if(Y===!0&&(ne===!0||x!==j)){let Rt=x===j&&H.id===re;D.setState(H,x,Rt)}let Ri=!1,Ci=!1;H.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==mr.state.version||B.isBatchedMesh&&ze.batching===!1||!B.isBatchedMesh&&ze.batching===!0||B.isBatchedMesh&&ze.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&ze.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&ze.instancing===!1||!B.isInstancedMesh&&ze.instancing===!0||B.isSkinnedMesh&&ze.skinning===!1||!B.isSkinnedMesh&&ze.skinning===!0||B.isInstancedMesh&&ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ze.instancingMorph===!1&&B.morphTexture!==null||ze.envMap!==et||H.fog===!0&&ze.fog!==ve||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==D.numPlanes||ze.numIntersection!==D.numIntersection)||ze.vertexAlphas!==st||ze.vertexTangents!==_t||ze.morphTargets!==$e||ze.morphNormals!==wt||ze.morphColors!==Ft||ze.morphTargetsCount!==$t||ze.numLightProbeGrids!==Qu(A.state.lightProbeGridArray)?Ri=!0:(ze.outputColorSpace!==we||ze.toneMapping!==At)&&(Ci=!0):(Ri=!0,ze.__version=H.version);let lr=ze.currentProgram;(Ri===!0||Ci===!0)&&(lr=Ci===!0?Ag(H,N,B,we,At):cn(H,N,B),L&&H.isNodeMaterial&&L.onUpdateProgram(H,lr,ze));let io=!1,oi=!1,Pi=!1,xt=lr.getUniforms(),Kt=ze.uniforms;if(ge.useProgram(lr.program)&&(io=!0,oi=!0,Pi=!0),H.id!==re&&(re=H.id,oi=!0),io||j!==x){ge.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),xt.setValue(C,"projectionMatrix",x.projectionMatrix),xt.setValue(C,"viewMatrix",x.matrixWorldInverse);let Rt=xt.map.cameraPosition;Rt!==void 0&&Rt.setValue(C,Ae.setFromMatrixPosition(x.matrixWorld)),bt.logarithmicDepthBuffer&&xt.setValue(C,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xt.setValue(C,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,oi=!0,Pi=!0)}if(ze.needsLights&&(mr.state.sunShadowMap.length>0&&xt.setValue(C,"sunShadowMap",mr.state.sunShadowMap,Ye),mr.state.directionalShadowMap.length>0&&xt.setValue(C,"directionalShadowMap",mr.state.directionalShadowMap,Ye),mr.state.spotShadowMap.length>0&&xt.setValue(C,"spotShadowMap",mr.state.spotShadowMap,Ye),mr.state.pointShadowMap.length>0&&xt.setValue(C,"pointShadowMap",mr.state.pointShadowMap,Ye)),B.isSkinnedMesh){xt.setOptional(C,B,"bindMatrix"),xt.setOptional(C,B,"bindMatrixInverse");let Rt=B.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),xt.setValue(C,"boneTexture",Rt.boneTexture,Ye))}B.isBatchedMesh&&(xt.setOptional(C,B,"batchingTexture"),xt.setValue(C,"batchingTexture",B._matricesTexture,Ye),xt.setOptional(C,B,"batchingIdTexture"),xt.setValue(C,"batchingIdTexture",B._indirectTexture,Ye),xt.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&xt.setValue(C,"batchingColorTexture",B._colorsTexture,Ye));let Jr=q.morphAttributes;if((Jr.position!==void 0||Jr.normal!==void 0||Jr.color!==void 0)&&We.update(B,q,lr),(oi||ze.receiveShadow!==B.receiveShadow)&&(ze.receiveShadow=B.receiveShadow,xt.setValue(C,"receiveShadow",B.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Kt.envMapIntensity.value=N.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=HM()),oi){if(xt.setValue(C,"toneMappingExposure",P.toneMappingExposure),ze.needsLights&&Cg(Kt,Pi),ve&&H.fog===!0&&Q.refreshFogUniforms(Kt,ve),Q.refreshMaterialUniforms(Kt,H,fe,me,A.state.transmissionRenderTarget[x.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Rt=M,cr=0;for(let la of A.state.lightProbeGridArray)la.texture!==null&&(Rt.textures[cr]=la.texture,Rt.min[cr]=la.boundingBox.min,Rt.max[cr]=la.boundingBox.max,Rt.resolution[cr]=la.resolution,Rt.intensity[cr]=la.intensity,cr++);for(let la in Rt)Rt[la].length=cr;Kt.probesSH.value=Rt.textures,Kt.probesMin.value=Rt.min,Kt.probesMax.value=Rt.max,Kt.probesResolution.value=Rt.resolution,Kt.probesIntensity.value=Rt.intensity}yl.upload(C,eh(ze),Kt,Ye)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yl.upload(C,eh(ze),Kt,Ye),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xt.setValue(C,"center",B.center),xt.setValue(C,"modelViewMatrix",B.modelViewMatrix),xt.setValue(C,"normalMatrix",B.normalMatrix),xt.setValue(C,"modelMatrix",B.matrixWorld),H.uniformsGroups!==void 0){let Rt=H.uniformsGroups;for(let cr=0,la=Rt.length;cr<la;cr++){let ah=Rt[cr];ke.update(ah,lr),ke.bind(ah,lr)}}return lr}function Cg(x,N){x.ambientLightColor.needsUpdate=N,x.sunLights.needsUpdate=N,x.sunLightShadows.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function Pg(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(x,N,q){let H=Ge.get(x);H.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ge.get(x.texture).__webglTexture=N,Ge.get(x.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,N){let q=Ge.get(x);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,q=0){z=x,G=N,te=q;let H=null,B=!1,ve=!1;if(x){let Se=Ge.get(x);if(Se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(C.FRAMEBUFFER,Se.__webglFramebuffer),Z.copy(x.viewport),Ee.copy(x.scissor),Ne=x.scissorTest,ge.viewport(Z),ge.scissor(Ee),ge.setScissorTest(Ne),re=-1;return}else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(x);else if(Se.__hasExternalTextures)Ye.rebindTextures(x,Ge.get(x.texture).__webglTexture,Ge.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let et=x.depthTexture;if(Se.__boundDepthTexture!==et){if(et!==null&&Ge.has(et)&&(x.width!==et.image.width||x.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(x)}}let we=x.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let De=Ge.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(De[N])?H=De[N][q]:H=De[N],B=!0):x.samples>0&&Ye.useMultisampledRTT(x)===!1?H=Ge.get(x).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[q]:H=De,Z.copy(x.viewport),Ee.copy(x.scissor),Ne=x.scissorTest}else Z.copy(ie).multiplyScalar(fe).round(),Ee.copy(J).multiplyScalar(fe).round(),Ne=be;if(q!==0&&(H=U),ge.bindFramebuffer(C.FRAMEBUFFER,H)&&ge.drawBuffers(x,H),ge.viewport(Z),ge.scissor(Ee),ge.setScissorTest(Ne),B){let Se=Ge.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,q)}else if(ve){let Se=N;for(let we=0;we<x.textures.length;we++){let De=Ge.get(x.textures[we]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+we,De.__webglTexture,q,Se)}}else if(x!==null&&q!==0){let Se=Ge.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,q)}re=-1};function rh(x){let N=Ge.get(x);return(N.__readFormat!==x.format||N.__readType!==x.type)&&(N.__readFormat=x.format,N.__readType=x.type,N.__formatReadable=bt.textureFormatReadable(x.format),N.__typeReadable=bt.textureTypeReadable(x.type)),N}this.readRenderTargetPixels=function(x,N,q,H,B,ve,Se,we=0){if(!(x&&x.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ge.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Se!==void 0&&(De=De[Se]),Array.isArray(De)&&(De=De[0]),De){let et=ge.getBoundFramebuffer(C.READ_FRAMEBUFFER);ge.bindFramebuffer(C.READ_FRAMEBUFFER,De);try{let st=x.textures[we],_t=st.format,$e=st.type;x.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we);let wt=rh(st);if(wt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-H&&q>=0&&q<=x.height-B&&C.readPixels(N,q,H,B,oe.convert(_t),oe.convert($e),ve)}finally{ge.bindFramebuffer(C.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(x,N,q,H,B,ve,Se,we=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ge.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Se!==void 0&&(De=De[Se]),Array.isArray(De)&&(De=De[0]),De)if(N>=0&&N<=x.width-H&&q>=0&&q<=x.height-B){let et=ge.getBoundFramebuffer(C.READ_FRAMEBUFFER);ge.bindFramebuffer(C.READ_FRAMEBUFFER,De);let st=x.textures[we],_t=st.format,$e=st.type;x.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we);let wt=rh(st);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.bufferData(C.PIXEL_PACK_BUFFER,ve.byteLength,C.STREAM_READ),C.readPixels(N,q,H,B,oe.convert(_t),oe.convert($e),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(C.READ_FRAMEBUFFER,et);let At=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await sy(C,At,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ve),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ft),C.deleteSync(At),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,N=null,q=0){let H=Math.pow(2,-q),B=Math.floor(x.image.width*H),ve=Math.floor(x.image.height*H),Se=N!==null?N.x:0,we=N!==null?N.y:0;Ye.setTexture2D(x,0),ge.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,q,0,0,Se,we,B,ve),ge.unbindTexture()},this.copyTextureToTexture=function(x,N,q=null,H=null,B=0,ve=0){let Se,we,De,et,st,_t,$e,wt,Ft,At=x.isCompressedTexture?x.mipmaps[ve]:x.image;if(q!==null)Se=q.max.x-q.min.x,we=q.max.y-q.min.y,De=q.isBox3?q.max.z-q.min.z:1,et=q.min.x,st=q.min.y,_t=q.isBox3?q.min.z:0;else{let xt=Math.pow(2,-B);Se=Math.floor(x.width*xt),we=Math.floor(x.height*xt),x.isDataArrayTexture?De=At.depth:x.isData3DTexture?De=Math.floor(At.depth*xt):De=1,et=0,st=0,_t=0}H!==null?($e=H.x,wt=H.y,Ft=H.z):($e=0,wt=0,Ft=0);let Lt=oe.convert(N.format),$t=oe.convert(N.type),ze;N.isData3DTexture?(Ye.setTexture3D(N,0),ze=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ye.setTexture2DArray(N,0),ze=C.TEXTURE_2D_ARRAY):(Ye.setTexture2D(N,0),ze=C.TEXTURE_2D),ge.activeTexture(C.TEXTURE0),ge.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let mr=ge.getParameter(C.UNPACK_ROW_LENGTH),Ri=ge.getParameter(C.UNPACK_IMAGE_HEIGHT),Ci=ge.getParameter(C.UNPACK_SKIP_PIXELS),lr=ge.getParameter(C.UNPACK_SKIP_ROWS),io=ge.getParameter(C.UNPACK_SKIP_IMAGES);ge.pixelStorei(C.UNPACK_ROW_LENGTH,At.width),ge.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At.height),ge.pixelStorei(C.UNPACK_SKIP_PIXELS,et),ge.pixelStorei(C.UNPACK_SKIP_ROWS,st),ge.pixelStorei(C.UNPACK_SKIP_IMAGES,_t);let oi=x.isDataArrayTexture||x.isData3DTexture,Pi=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){let xt=Ge.get(x),Kt=Ge.get(N),Jr=Ge.get(xt.__renderTarget),Rt=Ge.get(Kt.__renderTarget);ge.bindFramebuffer(C.READ_FRAMEBUFFER,Jr.__webglFramebuffer),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let cr=0;cr<De;cr++)oi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.get(x).__webglTexture,B,_t+cr),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,ve,Ft+cr)),C.blitFramebuffer(et,st,et+Se,st+we,$e,wt,$e+Se,wt+we,C.DEPTH_BUFFER_BIT,C.NEAREST);ge.bindFramebuffer(C.READ_FRAMEBUFFER,null),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||Ge.has(x)){let xt=Ge.get(x),Kt=Ge.get(N);ge.bindFramebuffer(C.READ_FRAMEBUFFER,O),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,F);for(let Jr=0;Jr<De;Jr++)oi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xt.__webglTexture,B,_t+Jr):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xt.__webglTexture,B),Pi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,ve,Ft+Jr):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,ve),B!==0?C.blitFramebuffer(et,st,et+Se,st+we,$e,wt,$e+Se,wt+we,C.COLOR_BUFFER_BIT,C.NEAREST):Pi?C.copyTexSubImage3D(ze,ve,$e,wt,Ft+Jr,et,st,Se,we):C.copyTexSubImage2D(ze,ve,$e,wt,et,st,Se,we);ge.bindFramebuffer(C.READ_FRAMEBUFFER,null),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Pi?x.isDataTexture||x.isData3DTexture?C.texSubImage3D(ze,ve,$e,wt,Ft,Se,we,De,Lt,$t,At.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(ze,ve,$e,wt,Ft,At.width,At.height,De,Lt,At.data):C.texSubImage3D(ze,ve,$e,wt,Ft,Se,we,De,Lt,$t,At):x.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ve,$e,wt,Se,we,Lt,$t,At.data):x.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ve,$e,wt,At.width,At.height,Lt,At.data):C.texSubImage2D(C.TEXTURE_2D,ve,$e,wt,Se,we,Lt,$t,At);ge.pixelStorei(C.UNPACK_ROW_LENGTH,mr),ge.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ri),ge.pixelStorei(C.UNPACK_SKIP_PIXELS,Ci),ge.pixelStorei(C.UNPACK_SKIP_ROWS,lr),ge.pixelStorei(C.UNPACK_SKIP_IMAGES,io),ve===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&C.generateMipmap(ze),ge.unbindTexture()},this.initRenderTarget=function(x){Ge.get(x).__webglFramebuffer===void 0&&Ye.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ye.setTextureCube(x,0):x.isData3DTexture?Ye.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ye.setTexture2DArray(x,0):Ye.setTexture2D(x,0),ge.unbindTexture()},this.resetState=function(){G=0,te=0,z=null,ge.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Dn=new k;function Gr(e,t,r,a,i,s){let n=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Dn.copy(t),Dn[a]=0,Dn.normalize();let c=.5*n/(n+o),d=1-Dn.angleTo(e)/l;return Math.sign(Dn[r])===1?d*c:o/(n+o)+c+c*(1-d)}var ri=class Gf extends Nl{constructor(t=1,r=1,a=1,i=2,s=.1){let n=i*2+1;if(s=Math.min(t/2,r/2,a/2,s),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:r,depth:a,segments:i,radius:s},n===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,d=new k(t,r,a).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,y=new k,g=.5/n;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=d.x*Math.sign(l.x)+c.x*s,h[m+1]=d.y*Math.sign(l.y)+c.y*s,h[m+2]=d.z*Math.sign(l.z)+c.z*s,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/f)){case 0:y.set(1,0,0),p[_+0]=Gr(y,c,"z","y",s,a),p[_+1]=1-Gr(y,c,"y","z",s,r);break;case 1:y.set(-1,0,0),p[_+0]=1-Gr(y,c,"z","y",s,a),p[_+1]=1-Gr(y,c,"y","z",s,r);break;case 2:y.set(0,1,0),p[_+0]=1-Gr(y,c,"x","z",s,t),p[_+1]=Gr(y,c,"z","x",s,a);break;case 3:y.set(0,-1,0),p[_+0]=1-Gr(y,c,"x","z",s,t),p[_+1]=1-Gr(y,c,"z","x",s,a);break;case 4:y.set(0,0,1),p[_+0]=1-Gr(y,c,"x","y",s,t),p[_+1]=1-Gr(y,c,"y","x",s,r);break;case 5:y.set(0,0,-1),p[_+0]=Gr(y,c,"x","y",s,t),p[_+1]=1-Gr(y,c,"y","x",s,r);break}}static fromJSON(t){return new Gf(t.width,t.height,t.depth,t.segments,t.radius)}},Ot=new lu,cl=new k,xm=new pe,wm=new pe,Mm=new pe,Hf=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,r=this.weightAttribute,a=e?e.count/3:t.count/3,i=new Float32Array(a);for(let o=0;o<a;o++){let l=1,c=3*o,d=3*o+1,h=3*o+2;e&&(c=e.getX(c),d=e.getX(d),h=e.getX(h)),r&&(l=r.getX(c)+r.getX(d)+r.getX(h)),Ot.a.fromBufferAttribute(t,c),Ot.b.fromBufferAttribute(t,d),Ot.c.fromBufferAttribute(t,h),l*=Ot.getArea(),i[o]=l}let s=new Float32Array(a),n=0;for(let o=0;o<a;o++)n+=i[o],s[o]=n;return this.distribution=s,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,r,a){let i=this._sampleFaceIndex();return this._sampleFace(i,e,t,r,a)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,r=0,a=t.length-1,i=-1;for(;r<=a;){let s=Math.ceil((r+a)/2);if(s===0||t[s-1]<=e&&t[s]>e){i=s;break}else e<t[s]?a=s-1:r=s+1}return i}_sampleFace(e,t,r,a,i){let s=this.randomFunction(),n=this.randomFunction();s+n>1&&(s=1-s,n=1-n);let o=this.indexAttribute,l=e*3,c=e*3+1,d=e*3+2;return o&&(l=o.getX(l),c=o.getX(c),d=o.getX(d)),Ot.a.fromBufferAttribute(this.positionAttribute,l),Ot.b.fromBufferAttribute(this.positionAttribute,c),Ot.c.fromBufferAttribute(this.positionAttribute,d),t.set(0,0,0).addScaledVector(Ot.a,s).addScaledVector(Ot.b,n).addScaledVector(Ot.c,1-(s+n)),r!==void 0&&(this.normalAttribute!==void 0?(Ot.a.fromBufferAttribute(this.normalAttribute,l),Ot.b.fromBufferAttribute(this.normalAttribute,c),Ot.c.fromBufferAttribute(this.normalAttribute,d),r.set(0,0,0).addScaledVector(Ot.a,s).addScaledVector(Ot.b,n).addScaledVector(Ot.c,1-(s+n)).normalize()):Ot.getNormal(r)),a!==void 0&&this.colorAttribute!==void 0&&(Ot.a.fromBufferAttribute(this.colorAttribute,l),Ot.b.fromBufferAttribute(this.colorAttribute,c),Ot.c.fromBufferAttribute(this.colorAttribute,d),cl.set(0,0,0).addScaledVector(Ot.a,s).addScaledVector(Ot.b,n).addScaledVector(Ot.c,1-(s+n)),a.r=cl.x,a.g=cl.y,a.b=cl.z),i!==void 0&&this.uvAttribute!==void 0&&(xm.fromBufferAttribute(this.uvAttribute,l),wm.fromBufferAttribute(this.uvAttribute,c),Mm.fromBufferAttribute(this.uvAttribute,d),i.set(0,0).addScaledVector(xm,s).addScaledVector(wm,n).addScaledVector(Mm,1-(s+n))),this}};function Wf(e,t=!1){let r=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),s={},n={},o=e[0].morphTargetsRelative,l=new Gt;l.morphTargetsRelative=o;let c=0;for(let d=0;d<e.length;++d){let h=e[d],u=0,p=0;if(r!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),u++}if(u!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[f].length!==e[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(h.morphAttributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(r)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(r){let d=0,h=[];for(let u=0;u<e.length;++u){let p=e[u].index;for(let f=0;f<p.count;++f)h.push(p.getX(f)+d);d+=e[u].attributes.position.count}l.setIndex(h)}for(let d in s){let h=Sm(s[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(let d in n){let h=n[d][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<h;++u){let p=[];for(let y=0;y<n[d].length;++y)p.push(n[d][y][u]);let f=Sm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(f)}}}return l}function Sm(e){let t,r,a,i=-1,s=0;for(let c=0;c<e.length;++c){let d=e[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=d.itemSize),r!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=d.normalized),a!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=d.isInterleavedBufferAttribute?jr:d.gpuType;if(i===-1&&(i=h),i!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*r}let n=new t(s),o=new Er(n,r,a),l=0;for(let c=0;c<e.length;++c){let d=e[c];if(d.isInterleavedBufferAttribute){let h=l/r;for(let u=0,p=d.count;u<p;u++)for(let f=0;f<r;f++){let y=d.getComponent(u,f);o.setComponent(u+h,f,y)}}else n.set(d.array,l);l+=d.count*r}return i!==void 0&&(o.gpuType=i),o}var WM=new Float64Array(1),NE=new Int32Array(WM.buffer);var Ol=1.5,ai=Math.PI*2,ku=[[2.08,-.36,.3],[2.5,-.31,.25],[2.94,-.26,.2]],nn=260;function jM(e,t){let[r,a,i]=ku[e],[s,n,o]=[Math.cos(t)*r,Math.sin(t)*r*Math.sin(a),Math.sin(t)*r*Math.cos(a)];return[s*Math.cos(i)-n*Math.sin(i),s*Math.sin(i)+n*Math.cos(i),o]}var jf=[.05,.036,.026],Ul=`
uniform vec3 mid; uniform float rad, day;
float seen(vec3 v) {
  vec3 ray = normalize(v);
  float along = dot(mid, ray);
  float off = length(mid - ray * along);
  return v.z < mid.z ? mix(mix(0.1, 0.34, day), 1.0, smoothstep(rad * 0.97, rad * 1.03, off)) : 1.0;
}`,qM=`
attribute float u, w, strand; attribute vec3 ax, bx; attribute vec4 wave;
uniform float time, show; ${Ul}
varying vec3 c; varying float a;
void main() {
  float t = u * ${ai.toFixed(5)};
  vec3 cx = cross(ax, bx);
  float sway = wave.x * sin(wave.y * t + wave.z + time * 0.22) + 0.07 * sin(3.0 * t - time * 0.17 + wave.w);
  float open = 0.05 + 0.3 * pow(sin(t + wave.w + time * 0.09), 2.0);
  vec3 p = normalize(cos(t) * ax + sin(t) * bx + (sway + w * open) * cx);
  p *= ${Ol.toFixed(2)} * (1.012 + 0.05 * (0.5 + 0.5 * sin(2.0 * t + wave.z + w * 1.6 + time * 0.2)));
  vec4 v = modelViewMatrix * vec4(p, 1.0);
  float face = dot(normalize(normalMatrix * p), normalize(-v.xyz));
  float glint = pow(fract(u - time * 0.045 + strand), 22.0);
  vec3 ice = vec3(0.86, 0.93, 0.95), lilac = vec3(0.79, 0.79, 0.81), rose = vec3(0.98, 0.90, 0.87); // platinum, warm on one side
  float k = 0.5 + 0.5 * sin(t + wave.w + w * 0.8);
  /* by day the same silk is dyed: petrol, clear blue, a breath of mauve */
  ice = mix(ice, vec3(0.03, 0.30, 0.40), day); lilac = mix(lilac, vec3(0.28, 0.58, 0.70), day); rose = mix(rose, vec3(0.56, 0.50, 0.70), day);
  c = mix(mix(ice, lilac, smoothstep(0.0, 0.55, k)), rose, smoothstep(0.55, 1.0, k));
  c = mix(c, mix(vec3(1.0), vec3(0.0, 0.52, 0.62), day), glint * 0.9);
  float edge = 1.0 - abs(w) * 0.75;
  float front = smoothstep(-0.05, 0.3, face);
  float brim = smoothstep(0.0, 0.5, face); // threads bunch up at the edge: thin them out there
  a = show * (mix(0.035, 0.34, front) * edge * mix(0.45, 1.0, brim) + glint * mix(0.05, 0.7, front));
  gl_Position = projectionMatrix * v;
}`,XM="varying vec3 c; varying float a; void main() { gl_FragColor = vec4(c, a); }",YM=`
varying vec3 n, e;
void main() { vec4 v = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); e = normalize(-v.xyz); gl_Position = projectionMatrix * v; }`,ZM=`
uniform float show, soft, day; varying vec3 n, e;
void main() {
  vec3 m = normalize(n);
  float f = 1.0 - max(dot(m, normalize(e)), 0.0);
  float rim = pow(f, 3.2);
  vec3 body = mix(vec3(0.040, 0.041, 0.044), vec3(0.23, 0.235, 0.245), smoothstep(-0.9, 1.0, m.y + m.x * -0.35));
  float turn = 0.5 + 0.5 * sin(atan(m.y, m.x) + 0.9);
  vec3 sheen = mix(vec3(0.88, 0.96, 0.99), vec3(1.0, 0.92, 0.89), turn);
  float window = smoothstep(0.90, 0.985, dot(m, normalize(vec3(-0.46, 0.62, 0.64))));
  float glow = pow(max(dot(m, normalize(vec3(-0.35, 0.75, 0.55))), 0.0), 5.0);
  vec3 col = body + sheen * rim * 0.95 * soft + vec3(0.86, 0.88, 0.92) * glow * 0.22 + vec3(1.0) * window * 0.16;
  /* by day: clear crystal, darker toward its edge, with the light gathering at the foot */
  float foot = pow(max(dot(m, normalize(vec3(0.38, -0.74, 0.55))), 0.0), 4.0);
  vec3 crystal = mix(vec3(0.77, 0.86, 0.90), vec3(0.985, 0.995, 1.0), smoothstep(-0.9, 0.9, m.y - m.x * 0.35));
  crystal = mix(crystal, mix(vec3(0.36, 0.58, 0.68), vec3(0.62, 0.60, 0.76), turn), pow(f, 2.4) * 0.8 * soft);
  crystal += vec3(1.0) * (foot * 0.28 + window * 0.5);
  gl_FragColor = vec4(mix(col, crystal, day), show * mix(mix(0.86, 1.0, rim), mix(0.62, 0.96, pow(f, 1.6)), day));
}`,JM="varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",KM=`
uniform float show, day; varying vec2 q;
float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  float d = length(q) / 4.2;
  float g = pow(max(1.0 - d, 0.0), 2.6);
  vec3 col = mix(vec3(0.58, 0.60, 0.63), vec3(0.72, 0.68, 0.67), smoothstep(-2.0, 2.4, q.x - q.y));
  float noise = (grain(gl_FragCoord.xy) - 0.5) * 0.012;
  /* by day a soft shadow under the globe instead of a glow around it */
  float under = pow(max(1.0 - length((q - vec2(0.0, -1.86)) / vec2(1.75, 0.34)), 0.0), 1.5);
  gl_FragColor = mix(vec4(col, show * (g * 0.4 + noise * step(d, 1.0))), vec4(0.13, 0.27, 0.35, show * max(under * 0.34 + noise * step(0.01, under), 0.0)), day);
}`,qf=`
vec3 ring(vec3 k, float a) {
  vec3 p = vec3(cos(a) * k.x, sin(a) * k.x * sin(k.y), sin(a) * k.x * cos(k.y));
  return vec3(p.x * cos(k.z) - p.y * sin(k.z), p.x * sin(k.z) + p.y * cos(k.z), p.z);
}`,QM=`
attribute float u; attribute vec3 k; uniform float time, show; ${Ul} ${qf}
varying float a;
void main() {
  vec4 v = modelViewMatrix * vec4(ring(k, u * ${ai.toFixed(5)}), 1.0);
  a = show * seen(v.xyz) * (0.2 + 0.55 * pow(0.5 + 0.5 * sin(u * ${ai.toFixed(5)} - time * 0.25 + k.x * 2.0), 6.0));
  gl_Position = projectionMatrix * v;
}`,eS="uniform float day; varying float a; void main() { gl_FragColor = vec4(mix(vec3(0.91, 0.91, 0.92), vec3(0.34, 0.47, 0.55), day), a); }",tS=`
attribute vec3 k, tint; attribute vec2 go; attribute float big; uniform float time, show, size; ${Ul} ${qf}
varying vec3 c; varying float a, late;
void main() {
  vec4 v = modelViewMatrix * vec4(ring(k, go.x + time * go.y), 1.0);
  c = tint; late = big;
  a = show * seen(v.xyz);
  float beat = big > 0.5 ? 1.62 + 0.12 * sin(time * 2.0 + go.x * 3.0) : 1.0;
  gl_PointSize = size * beat / -v.z;
  gl_Position = projectionMatrix * v;
}`,rS=`
uniform float day; varying vec3 c; varying float a, late;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = length(q);
  if (d > 1.0) discard;
  float core = 0.56;
  vec2 s = q / core;
  float r = min(dot(s, s), 1.0);
  vec3 m = vec3(s.x, -s.y, sqrt(1.0 - r));
  float lit = max(dot(m, normalize(vec3(-0.5, 0.65, 0.6))), 0.0);
  vec3 col = c * (0.5 + 0.55 * lit) + vec3(1.0) * pow(lit, 18.0) * 0.9 + vec3(0.80, 0.80, 0.84) * pow(1.0 - m.z, 2.0) * 0.25;
  /* on white a pearl needs its shaded side, and a shadow instead of a glow */
  vec3 onWhite = mix(c * (0.72 + 0.36 * lit), vec3(0.38, 0.50, 0.58), pow(1.0 - m.z, 1.5) * mix(0.75, 0.3, late)) + vec3(1.0) * pow(lit, 22.0) * 0.8;
  col = mix(col, onWhite, day);
  float ball = smoothstep(core + 0.07, core - 0.05, d);
  float halo = pow(1.0 - d, 2.2) * mix(0.16, 0.6, late);
  vec3 around = mix(c, mix(vec3(0.12, 0.26, 0.34), c, late), day);
  gl_FragColor = vec4(mix(around, col, ball), a * max(ball, halo * mix(1.0, 0.9, day)));
}`,or={r:1.79,lean:-.17,roll:.25,speed:.105},aS=`
attribute vec2 uvw; uniform float time, show, from, tall; ${Ul}
varying vec2 q; varying float a, face;
vec3 roll(vec3 p) { return vec3(p.x * cos(${or.roll}) - p.y * sin(${or.roll}), p.x * sin(${or.roll}) + p.y * cos(${or.roll}), p.z); }
void main() {
  float t = from - uvw.x * ${ai.toFixed(5)} + time * ${or.speed};
  float s = sin(${or.lean}), c = cos(${or.lean});
  vec3 out_ = roll(vec3(cos(t), sin(t) * s, sin(t) * c));
  vec3 up = roll(vec3(0.0, c, -s));
  vec4 v = modelViewMatrix * vec4(out_ * ${or.r} + up * uvw.y * tall, 1.0);
  face = dot(normalize(normalMatrix * out_), normalize(-v.xyz));
  q = vec2(uvw.x, uvw.y * 0.5 + 0.5);
  a = show * seen(v.xyz);
  gl_Position = projectionMatrix * v;
}`,iS=`
uniform sampler2D words; uniform float day; varying vec2 q; varying float a, face;
void main() {
  vec4 w = texture2D(words, q);
  float front = smoothstep(0.02, 0.42, face);
  float brim = smoothstep(0.90, 0.97, abs(q.y * 2.0 - 1.0));
  vec3 strip = mix(vec3(0.15, 0.152, 0.16), vec3(1.0), day);
  vec3 ink = mix(mix(vec3(0.97), vec3(0.80, 0.81, 0.84), w.g), mix(vec3(0.03, 0.27, 0.36), vec3(0.12, 0.24, 0.31), w.g), day);
  vec3 line = mix(vec3(0.86), vec3(0.42, 0.60, 0.69), day);
  float ground = mix(0.60, 0.80, day) * front;
  float edge = brim * mix(0.16, 0.75, front);
  vec3 col = mix(mix(strip, line, brim), ink, w.r * front);
  gl_FragColor = vec4(col, a * max(max(ground, edge), w.r * front));
}`;function Xf(e){let t=new Ur,r={time:{value:0},show:{value:0},size:{value:60},mid:{value:new k},rad:{value:Ol},soft:{value:1},day:{value:0}},a={value:1},i=[],s=(W,se,me={},fe=Ja)=>{let ae=new oa({uniforms:{...r,...me},vertexShader:W,fragmentShader:se,transparent:!0,depthWrite:!1,depthTest:!1,blending:fe});return fe===Ja&&i.push(ae),ae},n=(W,se,me,fe)=>{let ae=new W(se,me);return ae.renderOrder=fe,ae.frustumCulled=!1,t.add(ae),ae},o=(W,se)=>new Er(new Float32Array(W),se);n(_r,new kl(8.4,8.4),s(JM,KM),0);let l=220,c={u:[],k:[]};ku.forEach(W=>{for(let se=0;se<l;se+=1)c.u.push(se/l,(se+1)/l),c.k.push(...W,...W)});let d=new Gt;d.setAttribute("position",o(new Array(c.u.length*3).fill(0),3)),d.setAttribute("u",o(c.u,1)),d.setAttribute("k",o(c.k,3)),n(_r,new en(Ol,96,64),s(YM,ZM,{},qr),1),n(Su,d,s(QM,eS),3);let[h,u,p]=e?[7,26,130]:[8,38,180],f=h*u*(p+1),y={position:new Float32Array(f*3),u:new Float32Array(f),w:new Float32Array(f),strand:new Float32Array(f),ax:new Float32Array(f*3),bx:new Float32Array(f*3),wave:new Float32Array(f*4)},g=[],m=0;for(let W=0;W<h;W+=1){let se=1-(W+.5)/h,me=Math.sqrt(1-se*se),fe=new k(Math.cos(W*2.4)*me,se,Math.sin(W*2.4)*me),ae=new k(.3,.1,1).cross(fe).normalize(),Be=fe.clone().cross(ae).normalize(),ie=[.2+.1*Math.sin(W*5),2,W*1.9,W*2.7];for(let J=0;J<u;J+=1){let be=Math.sin((W*37+J)*12.9898)*43758.5453%1;for(let K=0;K<=p;K+=1)y.u[m]=K/p,y.w[m]=J/(u-1)*2-1,y.strand[m]=Math.abs(be),ae.toArray(y.ax,m*3),Be.toArray(y.bx,m*3),y.wave.set(ie,m*4),K<p&&g.push(m,m+1),m+=1}}let _=new Gt;Object.entries(y).forEach(([W,se])=>_.setAttribute(W,new Er(se,se.length/f))),_.setIndex(new Er(new Uint32Array(g),1));let M=n(Su,_,s(qM,XM,{show:a}),2),w={position:o(new Array(nn*3).fill(0),3),k:o(new Array(nn*3).fill(0),3),tint:o(new Array(nn*3).fill(1),3),go:o(new Array(nn*2).fill(0),2),big:o(new Array(nn).fill(0),1)},A=new Gt;Object.entries(w).forEach(([W,se])=>A.setAttribute(W,se)),A.setDrawRange(0,0),n(Pl,A,s(tS,rS,{},qr),4);let T=[];function v(W){let se=W.slice(0,nn);T=[1,2,3].flatMap(me=>{let fe=se.filter(J=>J.ring===me&&J.big),ae=se.filter(J=>J.ring===me&&!J.big),Be=fe.length+ae.length,ie=J=>Math.floor(J*fe.length/Be);return Array.from({length:Be},(J,be)=>({...(ie(be+1)>ie(be)?fe:ae).shift(),k:me-1,from:be/Be*ai}))}),T.forEach((me,fe)=>{w.k.array.set(ku[me.k],fe*3),w.tint.array.set(new it(me.hue).convertLinearToSRGB().toArray(),fe*3),w.go.array.set([me.from,jf[me.k]],fe*2),w.big.array[fe]=me.big?1:0}),Object.values(w).forEach(me=>me.needsUpdate=!0),A.setDrawRange(0,T.length)}let S=document.createElement("canvas");S.width=4096,S.height=e?150:112;let P={value:new Ll(S)};P.value.anisotropy=8;let I={value:0},L={value:or.r*ai*S.height/S.width/2},U={value:0},O=240,F={at:[],index:[]};for(let W=0;W<=O;W+=1)F.at.push(W/O,-1,W/O,1),W<O&&F.index.push(W*2,W*2+2,W*2+1,W*2+1,W*2+2,W*2+3);let G=new Gt;G.setAttribute("position",o(new Array((O+1)*6).fill(0),3)),G.setAttribute("uvw",o(F.at,2)),G.setIndex(F.index);let te=n(_r,G,s(aS,iS,{words:P,from:I,tall:L,show:U},qr),5);te.material.side=Or;let z=[],re=[];function j(W){re=W;let se=S.getContext("2d"),[me,fe]=[S.width,S.height],ae=Math.round(fe*.5),Be=Y=>`${Y.go?400:600} ${ae}px Geologica, 'PingFang SC', system-ui, sans-serif`,ie={text:"Research Vault"},J=[],be=0;for(let Y=W.length;Y>=0;Y-=1){let ne=Math.ceil(Y/2);if(J=[ie,...W.slice(0,ne),ie,...W.slice(ne,Y)].map(he=>(se.font=Be(he),{...he,w:se.measureText(he.text).width})),be=J.reduce((he,Ae)=>he+Ae.w,0),be+J.length*ae*1.5<me)break}let K=(me-be)/J.length;se.fillStyle="#000",se.fillRect(0,0,me,fe),se.textBaseline="middle";let X=K/2;z=J.map(Y=>{se.font=Be(Y),se.fillStyle=Y.go?"#ff0":"#f00",se.fillText(Y.text,X,fe*.53),se.beginPath(),se.arc(X+Y.w+K/2,fe/2,ae*.09,0,ai),se.fill();let ne={go:Y.go,from:X/me,to:(X+Y.w)/me};return X+=Y.w+K,ne}),P.value.needsUpdate=!0,I.value=Math.PI/2+(z[0].from+z[0].to)/2*ai}document.fonts?.ready.then(()=>j(re));function Z(W,se,me){if(U.value<.5)return"";for(let fe of z.filter(ae=>ae.go))for(let ae=fe.from;ae<=fe.to;ae+=.004){let Be=I.value-ae*ai+r.time.value*or.speed;if(Math.sin(Be)<.25)continue;let ie=K=>{let[X,Y,ne,he]=[Math.sin(or.lean),Math.cos(or.lean),Math.sin(or.roll),Math.cos(or.roll)],[Ae,Le,Je]=[Math.cos(Be)*or.r,Math.sin(Be)*X*or.r+Y*K,Math.sin(Be)*Y*or.r-X*K];return W([Ae*he-Le*ne,Ae*ne+Le*he,Je],t)},[J,be]=[ie(0),ie(L.value)];if(Math.hypot(J[0]-se,J[1]-me)<Math.max(18,Math.hypot(J[0]-be[0],J[1]-be[1])))return fe.go}return""}function Ee(W,se,me,fe,ae){r.time.value=se,r.show.value=me,a.value=me*fe,U.value=me*Math.max(0,fe*2-1),r.soft.value=.3+.7*fe,r.size.value=ae,t.visible=me>.004&&t.scale.x>.05,M.rotation.y=se*.05,r.mid.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(W.matrixWorldInverse),r.rad.value=Ol*t.scale.x}let Ne=()=>T.map(W=>({id:W.id,big:W.big,at:jM(W.k,W.from+r.time.value*jf[W.k])}));function ee(W){r.day.value=W?1:0,i.forEach(se=>{se.blending=W?qr:Ja,se.needsUpdate=!0})}return{root:t,pearls:v,print:j,newsAt:Z,frame:Ee,where:Ne,tone:ee}}var Du={base:"#0e3f33",accent:"#7d1d3f",clear:!0,bow:!0},Aa=Du,Xn=e=>new rn({color:e,roughness:.32,metalness:.1,clearcoat:1,clearcoatRoughness:.08}),Si=(e=.2)=>new tn({color:"#e6ebe8",metalness:1,roughness:e}),Zf=()=>Aa.clear?new rn({color:"#e6fbf3",roughness:.02,transmission:1,thickness:.7,ior:1.5,attenuationColor:new it("#5fa58d"),attenuationDistance:1.6,specularIntensity:1,envMapIntensity:1.5}):new rn({color:Aa.base,roughness:.05,transparent:!0,opacity:.5,clearcoat:1,envMapIntensity:2}),Mt=(e,t,r,a=[0,0,0],i=[0,0,0])=>{let s=new _r(t,r);return s.position.set(...a),s.rotation.set(...i),e.add(s),s};function sS(e){Mt(e,new ri(2.1,1.5,1.7,6,.07),Xn(Aa.base));let t=Si(.28);if(!Aa.bow){Mt(e,new ri(.34,1.52,1.72,3,.05),t),Mt(e,new ri(.62,.44,.03,3,.012),new tn({color:"#f6f8f8",roughness:.7}),[.62,-.3,.86]);return}Mt(e,new ri(.2,1.53,1.73,3,.05),t),Mt(e,new ri(2.13,1.53,.2,3,.05),t),[-1,1].forEach(r=>Mt(e,new ti(.26,.045,16,48),t,[r*.27,.86,0],[.5,0,r*1.05]).scale.set(1.25,.72,2.4)),Mt(e,new en(.11,24,24),t,[0,.82,0]).scale.set(1.1,.8,1.3)}function nS(e){let t=new rn({color:"#f1f3ee",roughness:.62,clearcoat:.15});Mt(e,new ri(2.7,1.8,.1,4,.05),t);let r=new Au;r.moveTo(-1.28,.84),r.lineTo(1.28,.84),r.quadraticCurveTo(.2,-.1,.09,-.16),r.quadraticCurveTo(0,-.21,-.09,-.16),r.quadraticCurveTo(-.2,-.1,-1.28,.84),Mt(e,new yf(r,{depth:.025,bevelEnabled:!0,bevelSize:.015,bevelThickness:.012,bevelSegments:3}),new rn({color:"#dfe7e0",roughness:.55,clearcoat:.2}),[0,0,.06]);let a=Xn(Aa.accent);Mt(e,new ei(.27,.29,.07,48),a,[0,-.08,.13],[Math.PI/2,0,0]),Mt(e,new ti(.19,.022,12,48),a,[0,-.08,.17]),Mt(e,new en(.06,20,20),a,[0,-.08,.165])}function oS(){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#f7f9f6",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle=Aa.base,t.lineWidth=7,t.beginPath(),t.arc(512,170,78,.75,Math.PI*2-.75),t.stroke();for(let a=.75;a<=Math.PI*2-.74;a+=.4)t.beginPath(),t.arc(512+Math.cos(a)*78,170+Math.sin(a)*78,11,0,7),t.fill();t.textAlign="center",t.font='54px "Tenor Sans", Georgia, serif',t.fillText("Research Vault",512,340),t.font='32px "Tenor Sans", Georgia, serif',t.fillText("For research use only",512,402);let r=new Ll(e);return r.colorSpace=Mr,r.anisotropy=8,r}function lS(e){let r=(s,n,o,l,c,d=14)=>Array.from({length:d+1},(h,u)=>new pe(s+Math.cos(l+(c-l)*u/d)*o,n+Math.sin(l+(c-l)*u/d)*o)),a=[new pe(0,-1.28),...r(.58,-1.14,.14,-Math.PI/2,0),...r(.36,.44,.36,0,Math.PI/2-.12,20),...r(.47,.9,.1,Math.PI*1.5,Math.PI,8),new pe(.37,1.06),new pe(.44,1.08),new pe(.44,1.16)];Mt(e,new _f(a,96),Zf()),Mt(e,new ei(.72-.09,.72-.09,.36,64),new tn({color:"#f6f2ff",roughness:.95}),[0,-1.02,0]);let i=new tn({map:oS(),roughness:.6,side:Or});Mt(e,new ei(.72+.012,.72+.012,.98,96,1,!0,-1.32,2.64),i,[0,-.32,0]),Mt(e,new ei(.47,.47,.26,64),Si(.24),[0,1.18,0]),Mt(e,new ei(.47,.5,.05,64),Si(.24),[0,1.04,0]),Mt(e,new ei(.4,.44,.13,64),Xn(Aa.accent),[0,1.37,0])}function cS(e){let t=()=>new ti(.82,.115,40,140);Mt(e,t(),Si(.12),[-.72,.28,0],[.35,.45,0]),Mt(e,t(),Xn(Aa.base),[.72,.28,0],[-.4,-.5,0]),Mt(e,t(),Zf(),[0,-.62,0],[1.05,.1,.2])}function dS(e){let t=(r,a)=>{let i=new Ur;Mt(i,new ei(.86,.86,.17,96),Si(.22)),[.088,-.088].forEach(s=>{Mt(i,new ti(.78,.028,12,96),Si(.12),[0,s,0],[Math.PI/2,0,0]),Mt(i,new ti(.4,.03,12,64,Math.PI*1.55),Si(.12),[0,s,0],[Math.PI/2,0,.7])}),i.position.set(...r),i.rotation.set(...a),e.add(i)};[0,1,2,3,4].forEach(r=>t([-.42+[0,.05,-.04,.03,-.02][r],-.98+r*.185,0],[0,r,0])),t([.78,-.24,.36],[Math.PI/2,0,-.5])}function uS(e){let t=Si(.16),r=new Ur;Mt(r,new ti(.46,.085,24,96),t,[0,1,0]),[[-.33,1.38],[.33,1.38],[0,.68]].forEach(([a,i])=>Mt(r,new ti(.17,.055,20,64),t,[a,i,0])),Mt(r,new en(.2,48,48),Xn(Aa.base),[0,1,0]).scale.set(1,1,.7),Mt(r,new ei(.085,.085,1.95,32),t,[0,-.42,0]),[.42,-1.36].forEach(a=>Mt(r,new ti(.1,.05,16,48),t,[0,a,0],[Math.PI/2,0,0])),Mt(r,new ri(.42,.16,.1,3,.02),t,[.25,-.86,0]),Mt(r,new ri(.52,.2,.1,3,.02),t,[.3,-1.13,0]),r.rotation.z=-.42,e.add(r)}var hS={orders:sS,people:nS,products:lS,network:cS,money:dS,house:uS},Yf={orders:[.32,-.62],people:[-.05,-.38],products:[.1,-.2],network:[.15,.2],money:[.42,.1],house:[.05,-.35]};function pS(e,t=Du){let r=new Ur;Aa=t,hS[e](r),r.rotation.set(...Yf[e],0);let a=new Ur;return a.add(r),a.userData={id:e,body:r,pose:Yf[e]},a}function Iu(e,t){let r=pS(e,{...Du,bow:!1});r.updateMatrixWorld(!0);let a=[];r.traverse(o=>{if(!o.isMesh)return;let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),c=new Gt().setAttribute("position",l.attributes.position);l.dispose(),l=c.applyMatrix4(o.matrixWorld),a.push(l)});let i=new Hf(new _r(Wf(a))).build(),s=new Float32Array(t*3),n=new k;for(let o=0;o<t;o+=1)i.sample(n),n.toArray(s,o*3);return a.forEach(o=>o.dispose()),s}var{S:Ou}=Hi;var tt=(e,t=document)=>t.querySelector(e),Yr=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Qf=()=>Promise.all([...document.querySelectorAll('link[rel=stylesheet]:not([href^="http"])')].filter(e=>!e.sheet).map(e=>new Promise(t=>["load","error"].forEach(r=>e.addEventListener(r,t))))),Jf=[262,200,338,158,24,222,300,178],mS=e=>Jf[[...e].reduce((t,r)=>t*31+r.charCodeAt(0)>>>0,7)%Jf.length],Jn=e=>{let t=mS(e),r=e.split(" ");return`<span class="face" style="--h:${t}" aria-hidden="true">${Ie((r[0][0]+(r[1]?.[0]||"")).toUpperCase())}</span>`},Uu=(e,t)=>`<span class="vial" aria-hidden="true"><img src="${Oa(`assets/icons/vial-${e}.webp`)}" alt="" decoding="async">${t===void 0?"":`<i style="--l:${Math.round(Math.max(0,Math.min(1,t))*100)}%"></i>`}</span>`,Fl=e=>e.pic.kind==="face"?Jn(e.pic.name):e.pic.kind==="vial"?Uu(e.pic.p):e.pic.kind==="gemma"?`<img class="gface" src="${Oa("assets/gemma-head.svg")}" alt="">`:`<span class="sign">${dr(e.pic.icon)}</span>`,Yn,eg="rv-next-sound",fS=()=>{try{let e=localStorage.getItem(eg);return e?e==="on":Ou.state.voice!=="off"}catch{return!0}},Zn=fS(),$l=()=>Zn;function tg(){Zn=!Zn,Yn?.pause();try{localStorage.setItem(eg,Zn?"on":"off")}catch{}}function on(e){!Zn||Ou.state.lang!=="en"||(Yn?.pause(),Yn=new Audio(Oa(`assets/voice/${e}.mp3`)),Yn.volume=.8,Yn.play().catch(()=>{}))}var Kf;function Kn(e,t,r){let a=tt("#toast");clearTimeout(Kf),a.innerHTML=`<span>${Ie(e)}</span>${t?`<button type="button">${$("Undo","撤销","Deshacer")}</button>`:""}`,a.classList.add("on");let i=tt("button",a);i&&(i.onclick=()=>{t(),a.classList.remove("on"),r()}),Kf=setTimeout(()=>a.classList.remove("on"),t?9e3:4e3)}function rg(e,t=-1){if(!e.actions.length)return"";if(t>=0){let r=e.actions[t],a=r.draft?r.draft():r.sample||"",i=Object.entries(r.picks||{}).map(([s,[n,o]])=>`<label>${Ie(n)}<select name="${s}" required><option value="">${$("Choose one","请选择","Elija una opción")}</option>${o.map(l=>[l].flat()).map(([l,c=l])=>`<option value="${Ie(l)}">${Ie(c)}</option>`).join("")}</select></label>`).join("");return`<form class="ask" data-i="${t}">${i}<label>${Ie(r.ask)}${r.draft||!r.sample?`<textarea name="text" rows="${r.draft?6:3}" required minlength="4">${Ie(a)}</textarea>`:`<input name="text" required minlength="6" value="${Ie(a)}">`}</label><p class="no" role="alert"></p><div class="acts"><button class="btn main" type="submit">${Ie(r.label)}</button><button class="btn" type="button" data-do="cancel">${$("Cancel","取消","Cancelar")}</button></div></form>`}return`<div class="acts">${e.actions.map((r,a)=>`<button type="button" class="btn ${r.main?"main":""}" data-do="act" data-i="${a}" ${r.off?"disabled":""}>${Ie(r.label)}</button>`).join("")}</div>`}function ag(e,t){if(!e.screened||!t)return"";let r=Ou.C.screen(t);return r.verdict==="ok"?"":$(`This can’t be sent: ${r.rule.toLowerCase()}. Contact details stay on the platform.`,`无法发送：${r.zh}。请勿留下联系方式。`,"No se puede enviar: los datos de contacto no salen de la plataforma.")}var ig=e=>e?`<ul class="checks">${e.map(([t,r])=>`<li class="${r?"ok":"no"}">${dr(r?"check":"close")}${Ie(t)}</li>`).join("")}</ul>`:"",sg=e=>e.talk?`<div class="talk">${e.talk.slice(-4).map(t=>`<div class="${t.mine?"mine":""}"><small>${Ie(t.who)}</small><p${t.typed?` lang="${t.typed}"`:""}>${Ie(t.text)}</p>${t.other?`<details><summary>${yr()?"原文":"中文"}</summary><p lang="${yr()?"en":"zh"}">${Ie(t.other)}</p></details>`:""}</div>`).join("")}</div>`:"";var gS=`
attribute vec3 to; attribute vec3 tint; attribute vec3 tintTo; attribute float seed;
uniform float mixv, time, size, burst, live, dust;
varying vec3 c; varying float a;
void main() {
  float m = clamp(mixv * 1.55 - seed * 0.55, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  vec3 p = mix(position, to, m);
  float mid = sin(m * 3.14159);
  p += mid * 0.9 * vec3(sin(seed * 91.0 + p.y * 2.0), cos(seed * 47.0 + p.x * 2.0), sin(seed * 23.0 + p.z));
  float w = sin(time * 0.9 + p.x * 2.1 + p.y * 1.7) * cos(time * 0.7 + p.z * 2.3);
  p *= 1.0 + live * w * 0.09;
  p += normalize(p + 0.001) * burst * (0.4 + seed * 1.5);
  c = mix(tint, tintTo, m);
  a = (0.34 + 0.4 * (0.5 + 0.5 * sin(time * 1.4 + seed * 60.0))) * dust;
  vec4 v = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = size * (0.55 + seed * 0.9) / -v.z;
  gl_Position = projectionMatrix * v;
}`,vS=`
varying vec3 c; varying float a;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(c, smoothstep(0.5, 0.08, d) * a);
}`,Ti=e=>new it(e).convertLinearToSRGB().toArray(),Ra=(e,t,r)=>e.map((a,i)=>a+(t[i]-a)*r);function ng(e,{onLight:t,onNews:r,look:a}){let i;try{i=new Vf({canvas:e,antialias:!0,alpha:!0})}catch{return{shape(){},bars:()=>[],slices:()=>[],rings:()=>[],tone(){},lights(){},news(){},glow(){},burst(){},stand(){},onFrame(){}}}let s=innerWidth<860?9e3:18e3,n=new Km,o=new Hr(34,1,.1,80),l=new Ur;n.add(l);let c=new Gt,d=ie=>new Er(new Float32Array(s*ie),ie),h={position:d(3),to:d(3),tint:d(3),tintTo:d(3),seed:d(1)};for(let ie=0;ie<s;ie+=1)h.seed.array[ie]=Math.random();Object.entries(h).forEach(([ie,J])=>c.setAttribute(ie,J));let u={mixv:{value:1},time:{value:0},size:{value:60},burst:{value:0},live:{value:1},dust:{value:0}},p=new Pl(c,new oa({uniforms:u,vertexShader:gS,fragmentShader:vS,transparent:!0,depthWrite:!1,blending:Ja}));p.frustumCulled=!1,l.add(p);let f={},y=60,g="spin",m={x:0,y:0,s:1},_={x:0,y:0,s:1,r:0},M=0,w=()=>{},A=0,T=0,v=!1,S=1;function P(){let ie=new Float32Array(s*3);for(let J=0;J<s;J+=1){let be=1-2*(J+.5)/s,K=Math.sqrt(1-be*be),X=J*2.399963,ne=1.62*(J%5===0?.35+Math.random()*.55:1)*(1+.05*Math.sin(X*.02+be*9));ie.set([Math.cos(X)*K*ne,be*ne,Math.sin(X)*K*ne],J*3)}return ie}function I(ie,J,be){let K=u.mixv.value;v||h.to.array.set(ie),v=!0;for(let X=0;X<s;X+=1){let Y=Math.max(0,Math.min(1,K*1.55-h.seed.array[X]*.55));Y=Y*Y*(3-2*Y);for(let ne=X*3;ne<X*3+3;ne+=1)h.position.array[ne]+=(h.to.array[ne]-h.position.array[ne])*Y,h.tint.array[ne]+=(h.tintTo.array[ne]-h.tint.array[ne])*Y;h.tintTo.array.set(J(X,ie[X*3],ie[X*3+1],ie[X*3+2]),X*3)}h.to.array.set(ie),["position","to","tint","tintTo"].forEach(X=>h[X].needsUpdate=!0),u.mixv.value=Yr()?1:0,u.live.value=be}let L="",U=1,O=ie=>{U=innerWidth<860?1+(ie-1)*.3:ie,u.size.value=y*U,p.material.blending=j||ie>1?qr:Ja,p.material.needsUpdate=!0};function F(ie,J="#7fe3ff",be=""){if(L===ie+J+be)return;L=ie+J+be;let K=j?[.05,.16,.22]:[1,1,1],X=Ti(j?"#7f9fb5":"#a9abb2");if(g="spin",O(1),ie==="core"){let[ne,he,Ae]=(j?["#3f8fa8","#7f9fb5","#a58fb8"]:["#dfe8ea","#b9bac0","#eadcd8"]).map(Ti);return I(f.core||=P(),(Le,Je,Fe)=>Ra(Fe>0?Ra(he,ne,Math.min(1,Fe/1.5)):Ra(he,Ae,Math.min(1,-Fe/1.5)),K,Le%9===0?.7:.08),1)}let Y=Ti(J);I(f[ie]||=Iu(ie,s).map(ne=>ne*1.12),(ne,he,Ae)=>Ra(Ra(Y,K,ne%6===0?.6:.08),X,Math.max(0,-Ae*.35)),.08)}function G(ie,J){let be=ie.map((C,ft)=>(J?2.12:2.3)-ft*(J?.34:.33)),K=be.map(C=>[0,C,0]),X=`rings${J||""}${JSON.stringify(ie)}`;if(L===X)return K;L=X,g="sway",O(1.35);let Y=new Float32Array(s*3),ne=[],he=j?[.8,.86,.89]:[.17,.17,.18],Ae=j?[.05,.16,.22]:[1,1,1],Le=J?Math.round(s*.42):0,Je=be.reduce((C,ft)=>C+ft,0),Fe=J&&(f[J]||=Iu(J,s).map(C=>C*1.12)),Ue=J&&Ti(a(J));for(let C=0;C<s;C+=1){if(C<Le){Y.set([Fe[C*3]*.58,Fe[C*3+1]*.58,Fe[C*3+2]*.58],C*3),ne.push(Ra(Ue,Ae,C%6===0?.6:.08));continue}let ft=Math.random()*Je,He=0;for(;He<ie.length-1&&ft>be[He];)ft-=be[He++];let{pct:bt,hue:ge}=ie[He],ht=bt>=100||bt>0&&Math.random()<bt/(bt+(100-bt)*.42),Ge=ht?Math.random()*bt:bt+1.2+Math.random()*Math.max(0,97.6-bt),Ye=Math.PI/2-Ge/100*Math.PI*2,kt=(ht?.088:.04)*Math.sqrt(Math.random()),E=Math.random()*Math.PI*2,b=be[He]+Math.cos(E)*kt;Y.set([Math.cos(Ye)*b,Math.sin(Ye)*b,Math.sin(E)*kt],C*3),ne.push(ht?Ra(Ti(ge),Ae,C%7===0?.45:.04):Ra(Ti(ge),he,.82))}return I(Y,C=>ne[C],0),K}function te(ie,J){let be=ie.length>1?.3:0,K=Math.PI*2,X=ie.map(Ue=>Math.max(Ue/ie.reduce((C,ft)=>C+ft,0),.012)*K+be),Y=K/X.reduce((Ue,C)=>Ue+C,0),ne=X.map((Ue,C)=>X.slice(0,C).reduce((ft,He)=>ft+He,0)*Y),he=X.map((Ue,C)=>Math.PI/2-ne[C]-Ue*Y/2).map(Ue=>[Math.cos(Ue)*2.3,Math.sin(Ue)*2.3,0]),Ae=`slices${ie}${J}`;if(L===Ae)return he;L=Ae,g="sway",O(1.8);let Le=new Float32Array(s*3),Je=new Uint8Array(s);for(let Ue=0;Ue<s;Ue+=1){let C=Math.random()*X.reduce((Ye,kt)=>Ye+kt-be,0),ft=0,He=C;for(;ft<X.length-1&&He>X[ft]-be;)He-=X[ft++]-be;Je[Ue]=ft;let bt=Math.PI/2-(ne[ft]+(He+be/2)*Y),ge=Math.random()*K,ht=.3*(Ue%3?.86+Math.random()*.14:Math.sqrt(Math.random())),Ge=2+Math.cos(ge)*ht;Le.set([Math.cos(bt)*Ge,Math.sin(bt)*Ge,Math.sin(ge)*ht],Ue*3)}let Fe=j?[.05,.16,.22]:[1,1,1];return I(Le,Ue=>Ra(Ti(J[Je[Ue]]),Fe,Ue%8===0?.4:.03),0),he}function z(ie,J,be=6.2){if(!ie.length)return[];L="bars",O(1.3),g="still";let K=Math.max(...ie,1),X=ie.length,Y=be/X,ne=Math.min(.95,Y*.62),he=ie.map(Fe=>.08+Fe/K*3),Ae=he.reduce((Fe,Ue)=>Fe+Ue,0),Le=[];for(he.forEach((Fe,Ue)=>{for(let C=Math.round(Fe/Ae*s);C>0&&Le.length<s;C-=1)Le.push(Ue)});Le.length<s;)Le.push(0);let Je=new Float32Array(s*3);return Le.forEach((Fe,Ue)=>Je.set([(Fe-(X-1)/2)*Y+(Math.random()-.5)*ne,-1.5+Math.random()**.8*he[Fe],(Math.random()-.5)*.4],Ue*3)),I(Je,Fe=>Ra(Ti(J[Le[Fe]%J.length]),j?[.05,.16,.22]:[1,1,1],Fe%7===0?.5:.05),0),ie.map((Fe,Ue)=>({foot:[(Ue-(X-1)/2)*Y,-1.62,0],head:[(Ue-(X-1)/2)*Y,-1.38+he[Ue],0]}))}let re=Xf(innerWidth<860);n.add(re.root);let j=!1,Z=1,[Ee,Ne]=[0,0];function ee(){[Ee,Ne]=[e.clientWidth,e.clientHeight];let[ie,J]=[Ee,Ne],be=Math.max(1.5,Math.min(devicePixelRatio,2));i.setPixelRatio(be),i.setSize(ie,J,!1),o.aspect=ie/J,o.position.z=14,o.updateProjectionMatrix(),y=J*be/21,u.size.value=y*U}let W=new k,se=(ie,J=l)=>(W.set(...ie).applyMatrix4(J.matrixWorld).project(o),[(W.x+1)/2*Ee,(1-W.y)/2*Ne]);function me(ie){let J=Math.min(60,ie-A||16);A=ie;let be=Yr()?1:1-Math.exp(-J/260);Yr()||(u.time.value+=J/1e3),u.mixv.value=Math.min(1,u.mixv.value+J/1500),u.burst.value*=Math.exp(-J/240),["x","y","s"].forEach(Y=>_[Y]+=(m[Y]-_[Y])*be),M+=((g!=="spin"||Yr()?0:22e-5)-M)*be,g==="spin"?_.r=(_.r+M*J)%(Math.PI*2):(_.r>Math.PI&&(_.r-=Math.PI*2),_.r+=((g==="sway"&&!Yr()?Math.sin(u.time.value*.55)*.2:0)-_.r)*be);let K=14*Math.tan(17*Math.PI/180);l.position.set(_.x*K*o.aspect,_.y*K,0),l.scale.setScalar(_.s),l.rotation.set(g==="still"?.04:g==="sway"?-.16:.12,_.r,0),l.updateMatrixWorld();let X=L.startsWith("core")||!L;T+=((X?1:0)-T)*(Yr()?1:1-Math.exp(-J/(X?420:170))),S+=(Z-S)*be,u.dust.value=Math.max(1-T,Math.min(1,u.burst.value*1.4),0),re.root.position.copy(l.position),re.root.scale.setScalar(_.s),re.root.updateMatrixWorld(),re.frame(o,u.time.value,T,S,Ne*i.getPixelRatio()*_.s/4.9),i.render(n,o),w(se),document.hidden||ae()}let fe=0,ae=()=>{cancelAnimationFrame(fe),fe=requestAnimationFrame(me)};document.addEventListener("visibilitychange",()=>!document.hidden&&ae()),addEventListener("resize",ee),e.addEventListener("click",ie=>{if(T<.5||_.s<.05)return;let J=24,be=null;if(re.where().forEach(X=>{let[Y,ne]=se(X.at,re.root),he=Math.hypot(Y-ie.offsetX,ne-ie.offsetY)-(X.big?6:0);he<J&&([J,be]=[he,X])}),be)return t(be.id);let K=re.newsAt(se,ie.offsetX,ie.offsetY);K&&r(K)}),ee(),ae();function Be(ie){j=ie,L="",re.tone(ie)}return{shape:F,bars:z,slices:te,rings:G,tone:Be,lights:re.pearls,news:re.print,glow:ie=>Z=ie,burst:(ie=1)=>!Yr()&&(u.burst.value=ie),stand:(ie,J,be)=>m={x:ie,y:J,s:be},onFrame:ie=>w=ie}}var Fu=Math.log(1.3),yS=36,bS=220,_S=900,og=1200,xS=500,wS=()=>[...document.querySelectorAll("textarea, .ask input, #panel [data-form=gemma] input")].some(e=>e.value.trim()!==e.defaultValue.trim())||[...document.querySelectorAll(".ask select")].some(e=>e.value),MS=()=>(window.visualViewport?.scale??1)>1.02;function lg(e,t){let r=document.documentElement,a=!1,i=!1,s=-og,n=M=>{r.classList.toggle("pinching",M>0),r.style.setProperty("--pinch",M.toFixed(3))},o=()=>{i=!e(),a=(!i||performance.now()-s<og)&&!MS()&&!wS()},l=M=>{if(!(!a||i)){if(M<1)return n(M);i=!0,s=performance.now(),n(0),t()}},c=()=>{n(0),a=!1},d=0,h=0,u=([M,w])=>Math.hypot(M.clientX-w.clientX,M.clientY-w.clientY),p=M=>a&&M.cancelable&&M.preventDefault();addEventListener("touchstart",M=>{if((M.touches.length===1||!h)&&(h=M.timeStamp),M.touches.length!==2)return d&&(d=0,c());if(!(!M.cancelable||M.timeStamp-h>xS)){d=u(M.touches)||1,o(),p(M);for(let w of M.touches)["touchend","touchcancel"].forEach(A=>w.target.addEventListener(A,f,{once:!0}))}},{passive:!1}),addEventListener("touchmove",M=>{if(!d||M.touches.length!==2)return;p(M);let w=u(M.touches)||1;l(Math.min(Math.abs(Math.log(w/d))/Fu,Math.abs(w-d)/yS))},{passive:!1});let f=M=>{M.touches.length||(h=0),!(!d||M.touches.length>1)&&(d=0,c())};addEventListener("touchend",f),addEventListener("touchcancel",f),addEventListener("gesturestart",M=>{d||o(),p(M)},{passive:!1}),addEventListener("gesturechange",M=>{p(M),d||l(Math.abs(Math.log(M.scale))/Fu)},{passive:!1}),addEventListener("gestureend",()=>!d&&c());let y=!1,g=0,m=0,_=0;addEventListener("keydown",M=>y=M.ctrlKey),addEventListener("keyup",M=>y=M.ctrlKey),addEventListener("contextmenu",()=>y=!1),addEventListener("blur",()=>y=!1),addEventListener("wheel",M=>{if(!M.ctrlKey||y)return;if(!m){if(Math.abs(M.deltaY)>60)return;g=0,o(),Math.sign(M.deltaY)===_&&performance.now()-s<_S&&(a=i=!0)}p(M),g+=M.deltaY*(M.deltaMode?16:1);let w=!i;l(Math.abs(g)/100/Fu),w&&i&&(_=-Math.sign(g)),clearTimeout(m),m=setTimeout(()=>(m=0,c()),bS)},{passive:!1})}var SS=["your layout","your Figma","luxury","your colors today","the calm one","Gemma runs it"].map((e,t)=>({id:String(t+1),name:e,fresh:t>3})),cg="index.html",TS=({id:e,fresh:t})=>t?`look${e}.html`:`${cg}?look=${e}`,ES=(e,t,r,a)=>t&&!e.fresh?`<button data-act="look" data-id="${e.id}" ${r}>${a}</button>`:`<a href="${TS(e)}" ${r}>${a}</a>`;function AS(e,t=!1){let r=i=>i===e?'aria-current="page"':"";return`<nav class="six" aria-label="The six looks">${t?`<button data-act="looks" ${r("all")}>All</button>`:`<a href="${cg}">All</a>`}${SS.map(i=>ES(i,t,`aria-label="Look ${i.id}" ${r(i.id)}`,i.id)).join("")}</nav>`}var $u=e=>document.getElementById("six").innerHTML=`${AS(e)}<span>Mock-up with sample data</span>`;var{S:Pt}=Hi,RS={day:{bar:"#f7fafb",page:"#eef3f6",word:"#0e2a38",hue:{orders:"#0f6a86",people:"#86699c",products:"#3a8f86",network:"#6f8390",money:"#5563a0",house:"#5a90b4"},part:["#006f98","#a86fc4","#0f9a80","#4f5ac6","#3b95cc","#8a99a3"],pearls:["#e3dff0","#d3e9f1","#ffffff","#14475a"]},night:{bar:"#2e2f32",page:"#3c3d41",word:"#f6f6f4",hue:{orders:"#9fd6e6",people:"#d7b3e6",products:"#a6dcbf",network:"#efc2b0",money:"#b5b0ee",house:"#a9c4ee"},part:["#1f9ec9","#8f6fe0","#1fa88a","#c07fd6","#2a72d4","#8b8e95"],pearls:["#85878d","#9a9ca2","#b4b6bb","#ffffff"]}},gg=document.documentElement,ql=()=>gg.dataset.tone==="night"?"night":"day",xr=()=>RS[ql()],CS={vendor:["vendors","Vendors"],store:["stores","Communities"],product:["vial","Products"]},Xl=e=>`<img src="${Oa(`assets/icons/${ql()}-${e}.webp`)}" alt="" decoding="async">`,je=null,si=!1,Rr=-1,Vl=!1,ln=7,Gl=1,ni=[],Zr=null,Qn=new Set,eo=new Set,Hl=null,Ei=()=>matchMedia("(max-width: 960px) and (max-height: 480px)").matches,pr=()=>innerWidth<=860||Ei();function vg(){let[e,t,r]=[58,tt(".hub").offsetTop,tt(".frame").clientHeight],a=t-e<40?.001:Math.min(.62,Math.max(.34,1.85*(t-e)/r));return[1-(e+t)/r,a]}var Cr=()=>decodeURIComponent(location.hash.slice(2)).split("/").filter(Boolean),Jt=(...e)=>location.hash="#/"+e.map(encodeURIComponent).join("/"),to=()=>_s(eo).filter(e=>!eo.has(e.id)),Yl=()=>to().filter(e=>!Qn.has(e.id)&&(!Hl||Hl.includes(e.id))),Bl=()=>["exec","admin"].includes(Pt.state.role);await Qf();var St=ng(tt("#field"),{onLight:e=>!Cr().length&&Jt("light",e),onNews:e=>!Cr().length&&Jt(...e.split("/")),look:e=>xr().hue[e]});St.onFrame(e=>{if(!ni.length)return;let t=tt("#names").children,[r,a]=e([0,0,0]);ni.forEach((i,s)=>{let[n,o]=e(i.at);if(i.out){let l=Math.hypot(n-r,o-a)||1,[c,d]=[(n-r)/l,(o-a)/l];i.half??=[t[s].offsetWidth/2,t[s].offsetHeight/2];let h=(pr()?4:8)+Math.abs(c)*i.half[0]+Math.abs(d)*i.half[1];[n,o]=[n+c*h,o+d*h]}t[s].style.transform=`translate(${n}px, ${o}px)`})});function PS(e){gg.dataset.tone=e,tt("meta[name=theme-color]").content=xr().bar,St.tone(e==="day")}St.tone(ql()==="day");tt("meta[name=theme-color]").content=xr().bar;function zl(){let e=!Cr().length;tt("#top").innerHTML=`${e?'<button class="brand" data-go="" aria-label="Research Vault"><img src="assets/mark.svg" alt=""><span>Research Vault</span></button>':`<button class="round" style="margin-right:auto" data-do="back" aria-label="${$("Back","返回","Atrás")}">${dr("back")}</button>`}
    <span class="tone" role="group" aria-label="${$("Color","颜色","Color")}">${[["day",kS,$("White","白色","Blanco")],["night",DS,$("Graphite","石墨色","Grafito")]].map(([t,r,a])=>`<button data-tone="${t}" aria-pressed="${t===ql()}" aria-label="${a}" title="${a}">${r}</button>`).join("")}</span>
    <span class="tongue"><button class="round" data-do="tongues" aria-expanded="${si}" aria-label="Language" title="Language"><b lang="${Pt.state.lang}">${Eo.find(([t])=>t===Pt.state.lang)[2]}</b></button>${si?`<span class="list" role="group" aria-label="Language">${Eo.map(([t,r])=>`<button data-lang="${t}" lang="${t}" aria-pressed="${t===Pt.state.lang}">${r}</button>`).join("")}</span>`:""}</span>
    <button class="round" data-do="sound" aria-label="${$l()?"Mute Gemma":"Unmute Gemma"}" aria-pressed="${!$l()}">${$l()?LS:NS}</button>
    <button data-go="me" aria-label="${Ie(ma().name)}">${Jn(ma().name)}</button>`}var ss=e=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e}"/></svg>`,LS=ss("M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"),NS=ss("M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"),kS=ss("M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"),DS=ss("M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"),IS=ss("M12 3.500a3 3 0 0 0-3 3V12a3 3 0 0 0 6 0V6.500a3 3 0 0 0-3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"),OS=ss("M12 3.500a8.500 8.500 0 1 0 8.500 8.500M12 8a4 4 0 1 0 4 4M15.500 3.800a8.500 8.500 0 0 1 4.700 4.700"),yg=ss("M13 3L5 13.500h6L10 21l8.500-11h-6z"),bg=window.SpeechRecognition||window.webkitSpeechRecognition;function zu(){tt("#bar").innerHTML=`<span class="gbody" data-gem aria-hidden="true"></span><button type="button" class="gem-tap" data-do="hi" aria-label="Gemma"></button>
    <input name="q" aria-label="${$("Ask Gemma","向 Gemma 提问","Pregunte a Gemma")}" placeholder="${$("Ask me anything","有什么可以帮您？","Pregúnteme")}">
    ${bg?`<button type="button" class="round" data-do="mic" aria-label="${$("Speak","语音","Hablar")}">${IS}</button>`:""}<button class="round go" aria-label="${$("Ask","提问","Preguntar")}">${dr("send")}</button>`,Uc()}var is=e=>ap(tt("#bar .gbody"),e),US=e=>e.tag?`<span class="tag ${e.bad?"bad":""}">${Ie(e.tag)}</span>`:"",FS=(e,t,r)=>`<button class="tile pop" style="--i:${r}" data-go="${Ie(t)}"><span class="pics">${Fl(e)}</span>${e.score?`<span class="n ${e.bad?"bad":""}">${e.score}</span>`:""}<b>${Ie(e.title)}</b><small class="${e.bad?"bad":""}">${Ie(e.tag||e.sub)}</small></button>`,dg=(e,t,r=0)=>`<div class="tiles">${e.map((a,i)=>FS(a,`${t}/${a.id}`,i)).join("")}${r?`<button class="tile rest pop" data-do="all">+${r}</button>`:""}</div>`,$S=e=>{let t=e.map((a,i)=>e.slice(Math.max(0,i-3),i+1).reduce((s,n)=>s+n,0)/Math.min(4,i+1)),r=Math.max(...t,1);return`<svg class="wave" viewBox="0 0 150 58" preserveAspectRatio="none" aria-hidden="true"><path d="${t.map((a,i)=>`${i?"L":"M"}${(i/(t.length-1)*150).toFixed(1)} ${(54-a/r*50).toFixed(1)}`).join("")}"/></svg>`};function BS(e,t,r){let a=t.chart&&fi(t.chart.metric,t.chart.by,30,t.chart.only),i=a?$S(a.line):t.items().slice(0,t.n>99?2:3).map(Fl).join("");return`<button class="tile pop" style="--i:${r}" data-go="r/${e.id}/${t.id}"><span class="pics">${i}</span>${t.n===void 0?"":`<span class="n ${t.bad?"bad":""}">${t.n}</span>`}<b>${Ie(t.name)}</b>${a?`<small>${Br(a.now,a.unit)}, ${$("last 30 days","最近 30 天","últimos 30 días")}</small>`:""}</button>`}function _g(e,t=e.title){let r=e.facts.length||e.talk;return`<article class="card pop">${e.proof?'<div class="receipt" aria-hidden="true"><i></i><i></i><i></i><i></i></div>':Fl(e)}${e.amount?`<span class="amt">${e.amount}</span>`:""}
    <h1 class="${t.length>34?"long":""}">${Ie(t)}</h1><p class="sub">${t===e.title?Ie(e.sub):yr()?`${Ie(kr(e.title))}：${Ie(kr(e.sub))}`:`${Ie(e.title)}. ${Ie(e.sub)}`}</p>${US(e)}
    ${e.stack?`<div class="faces">${e.stack.map(Jn).join("")}</div>`:""}${e.gemma?`<div class="gem"><img src="assets/gemma-head.svg" alt="Gemma"><p>${Ie(e.gemma)}</p></div>`:""}${ig(e.checks)}${rg(e,Rr)}
    ${r?`<details class="all" ${Rr>=0||!e.actions.length?"open":""}><summary>${$("Show me more","查看详情","Ver más")}</summary>${sg(e)}<dl class="facts">${e.facts.map(([a,i])=>`<dt>${Ie(a)}</dt><dd>${Ie(i)}</dd>`).join("")}</dl></details>`:""}</article>`}var Ca=[[17,27],[12.5,50],[17,73],[83,27],[87.5,50],[83,73]];function zS(){let e=$a(),t=to().length,r=En().reduce((i,s)=>i+s.n,0);document.body.classList.toggle("few",e.length<4);let a=e.length===6?Ca:e.length===5?[Ca[0],Ca[2],Ca[3],Ca[4],Ca[5]]:e.length===3?[[15,32],[15,68],[85,50]]:[Ca[0],Ca[2],Ca[3],Ca[5]];return`<nav class="orbs" aria-label="${$("Rooms","栏目","Secciones")}">${e.map((i,s)=>`<button class="orb pop" style="--i:${s};--x:${a[s][0]}%;--y:${a[s][1]-4}%" data-go="r/${i.id}"><span>${Xl(i.id)}${i.n?`<i>${i.n}</i>`:""}</span>${Ie(i.name)}</button>`).join("")}</nav>
    <div class="hub"><h1>${t?$(`Hi ${Ie(ma().name)}. ${t} need${t===1?"s":""} you.`,`${Ie(ma().name)}，您好。${t} 件事需要您处理`,`Hola, ${Ie(ma().name)}. ${t} por resolver.`):$(`Hi ${Ie(ma().name)}. All clear.`,`${Ie(ma().name)}，您好。一切正常。`,`Hola, ${Ie(ma().name)}. Todo en orden.`)}</h1>
    <div class="big">${t?`<button class="pill main" data-go="decide">${dr("check")}${$("Show me","开始处理","Ver")}</button>`:""}${r?`<button class="pill" data-go="auto" aria-label="Let Gemma do ${r}">${yg}<span class="w">You do the other ${r}</span></button>`:""}${Bl()?`<button class="pill" data-go="ahead" aria-label="Look ahead">${dr("clock")}<span class="w">Look ahead</span></button>`:""}${gi().length>1?`<button class="pill named" data-go="chart">${OS}${$("Chart","图表","Gráfico")}</button>`:""}</div></div>`}function VS(){let e=Yl(),t=e[0],r=to().length;return!t&&r?`<div class="solo"><h1 style="font-size:clamp(38px,6vw,72px)">${$(`${r} for later.`,`还有 ${r} 件稍后处理`,`${r} para después.`)}</h1><div class="acts"><button class="pill main" data-go="">${$("Done for now","先到这里","Por ahora, listo")}</button><button class="pill" data-go="decide">${$("Show me","开始处理","Ver")}</button></div></div>`:t?`<div class="solo">${_g(t,t.ask)}<div class="under"><span class="pips" aria-label="${$(`${e.length} left`,`还剩 ${e.length} 件`,`${e.length===1?"Queda":"Quedan"} ${e.length}`)}">${e.map(()=>"<i></i>").join("")}</span><button class="pill" data-do="later">${$("Later","稍后","Después")}</button></div></div>`:`<div class="solo"><h1 style="font-size:clamp(38px,6vw,72px)">${$("All clear.","全部完成。","Todo listo.")}</h1><div class="acts"><button class="pill main" data-go="">${$("Nice","好的","Bien")}</button></div></div>`}function GS(){let e=Tn();return`<div class="sheet"><div><div class="title pop"><h1>${$("Chart","图表","Gráfico")}</h1></div><div class="tiles">${gi().map((t,r)=>{let a=e.find(i=>i.id===t.id)?.parts[0];return`<button class="tile pop" style="--i:${r}" data-go="chart/${t.id}"><span class="pics">${Xl(t.id)}</span><b class="sum">${Br(t.total,t.unit)}</b><span><i class="dot" style="background:${xr().hue[t.id]}"></i>${Ie(t.name)}</span><small>${a?Ie(`${a.pct}% ${a.what}`):Ie(t.note)}</small></button>`}).join("")}</div></div></div>`}function HS(e){let t=(r,a)=>{let i=`<i class="dot" style="background:${xr().part[r.rest?5:a]}"></i><span>${Ie(r.name)}${r.sub?`<small>${Ie(r.sub)}</small>`:""}</span><b>${Br(r.value,e.unit)}<small>${r.pct}%</small></b>`;return`<li>${r.to?`<button data-go="r/${e.id}/${r.to}">${i}</button>`:`<div>${i}</div>`}</li>`};return`<div class="sheet"><div><nav class="which pop" aria-label="${$("Chart","图表","Gráfico")}">${gi().map(r=>`<button data-go="chart/${r.id}" aria-label="${Ie(r.name)}" ${r.id===e.id?'aria-current="page"':""}>${Xl(r.id)}</button>`).join("")}</nav>
    <div class="title pop"><h1>${Ie(e.name)}</h1></div>
    <ul class="parts pop">${e.parts.map(t).join("")}<li class="all"><div><span>${$("Total","合计","Total")}<small>${Ie(e.note)}</small></span><b>${Br(e.total,e.unit)}</b></div></li></ul></div></div>`}function WS(e){let t=Object.values(xr().hue),r=Object.keys(xr().hue).indexOf(e);return(Tn().find(a=>a.id===e)?.parts||[]).map((a,i)=>({...a,hue:t[(r+i*3)%t.length]}))}var jS=e=>e.length?`<ul class="score pop">${e.map(t=>`<li><i class="dot" style="background:${t.hue}"></i><b>${t.pct}%</b> ${Ie(t.what)}<small>${$(`${t.done} of ${t.of}`,`${t.done}/${t.of}`,`${t.done} de ${t.of}`)}</small></li>`).join("")}</ul>`:"";function qS(){let e=En();if(Zr)return`<div class="auto"><h1>${Zr.over?"Done.":"On it."}</h1><div class="count" id="count">${Zr.done}</div><div class="what" id="what">${Zr.over?`${to().length} left, and those are yours.`:""}</div><div class="big" ${Zr.over?"":'style="visibility:hidden"'}><button class="pill main" data-go="decide">Show me mine</button><button class="pill" data-do="unauto">Undo it all</button></div></div>`;let t=r=>e.filter(a=>a.room===r).reduce((a,i)=>a+i.n,0);return e.length?`<div class="auto"><h1>I can take these.</h1><div class="kinds">${[["orders","reminders"],["products","lab reports"],["network","follow-ups"]].filter(([r])=>t(r)).map(([r,a],i)=>`<div class="pop" style="--i:${i}">${Xl(r)}<b>${t(r)}</b>${a}</div>`).join("")}</div><p class="keep">${dr("lock")}Money, limits and closing stay with you.</p><div class="big"><button class="pill main" data-do="auto">${yg}Go ahead</button></div></div>`:'<div class="auto"><h1 style="margin:auto">I’ve done everything I can.</h1><div class="big"><button class="pill main" data-go="decide">Show me mine</button></div></div>'}function Gu(){let e=Lc(ln,Gl),t=[...Pt.D.stock].filter(r=>r.units).sort((r,a)=>r.units/r.perWeek-a.units/a.perWeek).slice(0,6);return`<h1>${ln===0?"Today":ln===1?"Tomorrow":new Date(e.at).toLocaleDateString({zh:"zh-CN",es:"es-ES"}[Pt.state.lang]||"en-US",{weekday:"long",month:"long",day:"numeric",timeZone:"UTC"})}</h1>
    <div class="shelfy">${t.map(r=>{let a=Math.max(0,r.units-r.perWeek*Gl*ln/7);return`<div class="${a<1?"dry":""}">${Uu(r.p,a/Math.max(r.units,10))}${Ie(Pt.productOf[r.p].name)}<small>${a<1?"Sold out":`${Math.round(a)} left`}</small></div>`}).join("")}</div>
    <div class="gauges"><div><b>${e.late}</b><span>orders late</span></div>${Pt.seesMoney()?`<div><b>$${Ao(e.sales)}</b><span>new sales</span></div>`:`<div><b>${e.orders}</b><span>new orders</span></div>`}<div><b>${e.dry.length}</b><span>sold out</span></div></div>`}var XS=()=>`<div class="solo"><div class="title"><h1>Who’s looking?</h1></div><div class="tiles" style="width:min(720px,100%)">${Ro.map((e,t)=>`<button class="tile pop" style="--i:${t}" data-role="${e.id}"><span class="pics">${Jn(e.name)}</span><b>${Ie(e.name)}</b><small>${e.what}${e.id===Pt.state.role?", here now":""}</small></button>`).join("")}</div>
  <p class="note">A mock-up with sample data</p></div>`,xg=e=>({vendor:e.vendor===Pt.state.myVendor,customer:e.customer===Pt.state.myCustomer,partner:e.store===Pt.state.myStore})[Pt.state.role]??!0;function ro(){let[e,t,r,a]=Cr();if(e==="decide")return Yl()[0];if(e==="light"){let i=Pt.orderOf(t);return i&&xg(i)?Pt.state.role==="partner"?{...tr(i),actions:[]}:tr(i):null}return e==="a"?je?.items?.find(i=>i.id===t):e==="r"&&a?bs(t,r)?.items?.().find(i=>i.id===a):null}var YS=()=>`<div class="solo"><h1>${$("This one is done.","已处理。","Esto ya está.")}</h1></div>`,Bu=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),ug=e=>e.map(t=>t/255).map(t=>t>.04045?((t+.055)/1.055)**2.4:t/12.92).reduce((t,r,a)=>t+r*[.2126,.7152,.0722][a],0);function ZS(e){let{page:t,word:r}=xr(),a=ug(Bu(t));for(let i=0;i<1;i+=.05){let s=Bu(e).map((l,c)=>Math.round(l+(Bu(r)[c]-l)*i)),[n,o]=[ug(s),a].sort((l,c)=>c-l);if((n+.05)/(o+.05)>=4.5)return`rgb(${s})`}return r}var Hu=(e,t,r="")=>`<b class="num ${r}" style="color:${ZS(t)}" ${r==="bar"?"":'aria-hidden="true"'}>${e}</b>`,Vu=(e,t,r=e)=>t==="$"?"$"+(r>=5e4&&e>=1e3?`${Math.round(e/1e3)}k`:Ao(e)):Br(e,t),Wl=()=>tt("#view").clientHeight/(28*Math.tan(17*Math.PI/180));function wg(e){let t=e.parts.slice(0,pr()?5:7),r=Object.values(xr().hue).concat("#8a99a3"),a=tt("#names");a.innerHTML=t.map((l,c)=>`<span>${Ie(l.name.replace(/ \d+m[gl]$/,""))}</span>${Hu(Vu(l.value,e.unit),r[c%r.length],"bar")}`).join("");let[i,s,n,o]=[.44,.1,.62,15];if(!Ei()){let[l,c,d]=[tt("#view").clientWidth,tt("#view").clientHeight,tt("#view").getBoundingClientRect().top],h=Math.min((l-28)/t.length,pr()?92:132);a.style.setProperty("--slot",`${h-6}px`);let u=tt(".said").getBoundingClientRect().bottom-d+34,p=tt("#bar").getBoundingClientRect().top-d-Math.max(...[...a.querySelectorAll("span")].map(f=>f.offsetHeight))-(pr()?26:14);n=Math.max(.2,Math.min((p-u)/(3.3*Wl()),1)),o=h*t.length/(Wl()*n),[i,s]=[0,1-(u+p)/c]}ni=St.bars(t.map(l=>l.value),r,o).flatMap(l=>[{at:l.foot},{at:l.head}]),a.classList.toggle("flat",!ni.length),St.stand(i,s,n),jl=()=>wg(e)}function hg(e,t){ni=St.rings(e,t).map(r=>({at:r})),ni.length&&(tt("#names").innerHTML=e.map(r=>Hu(r.word||`${r.pct}%`,r.hue,"start")).join(""))}var pg=null,jl=null;function Ht(e=!1){let[t,r,a,i]=Cr();if(["ahead","auto"].includes(t)&&!Bl())return history.replaceState(null,"","#/"),Ht();let s=tt("#view");document.documentElement.lang=Pt.state.lang,zl(),ni=[],tt("#names").innerHTML="",document.body.classList.remove("rings","all-rings"),tt("#names").classList.remove("flat","tight"),jl=null,t!=="auto"&&(Zr=null),t&&St.lights([]),St.glow(t?.42:1);let n=()=>St.stand(...Ei()?[-.56,0,.95]:pr()?[0,.68,.5]:[-.52,.04,1.12]),o=([c,d]=[6,6])=>{let[h,u,p]=[s.clientWidth,s.clientHeight,tt(".sheet")],f=pr()&&!Ei(),[y,g,m]=f?[h,60,p.offsetTop+4]:[p.offsetLeft,Ei()?50:88,Ei()?u-6:u-116],_=(A,T)=>Math.min(y/2-A,(m-g)/2-T,2.6*Wl()),M=_(c,d)<50,w=M?_(6,6):_(c,d);St.stand(y/h-1,1-(g+m)/u,w/2.3/Wl()),tt("#names").style.setProperty("--next",`${(w*.33/2.3).toFixed(1)}px`),tt("#names").style.setProperty("--hole",`${(w*3.4/2.3).toFixed(1)}px`),tt("#names").classList.toggle("tight",M),jl=()=>{o([c,d]),ni.forEach(A=>A.half=null)}},l=c=>{St.shape(pr()||!c?"core":c,xr().hue[c]),pr()?St.stand(0,0,2.7):St.stand(-.56,.05,1)};if(!t)s.innerHTML=zS(),St.shape("core"),St.news(Nc().map(c=>({...c,text:kr(c.text)}))),St.stand(0,...pr()?vg():[.25,1.06]),St.lights(["check","ship","transit"].flatMap((c,d)=>Pt.inStage(c).filter(xg).map(h=>({id:h.id,ring:d+1,big:c==="ship"&&Pt.isLate(h),hue:xr().pearls[c==="ship"&&Pt.isLate(h)?3:d]}))));else if(t==="decide"){s.innerHTML=VS();let c=Yl()[0]?.room;l(c)}else if(t==="auto")s.innerHTML=qS(),St.shape("core"),St.stand(0,pr()?.04:.02,pr()?1.22:1.62);else if(t==="ahead")s.innerHTML=`<div class="ahead"><div id="fc" style="display:contents">${Gu()}</div><div class="slide"><input type="range" min="0" max="14" value="${ln}" aria-label="Days ahead"><div class="grow" role="group" aria-label="If orders grow">${[1,1.5,2].map(c=>`<button data-grow="${c}" aria-pressed="${c===Gl}">${c===1?"As now":`×${c}`}</button>`).join("")}</div></div><p class="note">An estimate, from the last two weeks.</p></div>`,St.shape("core"),St.stand(0,.06,2.7);else if(t==="chart"){let c=gi().find(d=>d.id===r);if(s.innerHTML=c?HS(c):GS(),document.body.classList.add("all-rings"),c){let d=c.parts.map((u,p)=>xr().part[u.rest?5:p]),h=St.slices(c.parts.map(u=>u.value),d);h.length&&(tt("#names").innerHTML=`<span class="mid"><strong>${Br(c.total,c.unit)}</strong>${Ie(c.note)}</span>${c.parts.map((u,p)=>Hu(Vu(u.value,c.unit,c.total),d[p])).join("")}`),ni=h.length?[{at:[0,0,0]},...h.map(u=>({at:u,out:!0}))]:[],o(Ei()?[58,22]:pr()?[46,20]:[92,34])}else hg(gi().map(d=>{let h=Tn().find(u=>u.id===d.id)?.parts[0];return{hue:xr().hue[d.id],...h?{pct:h.pct}:{pct:100,word:Vu(d.total,d.unit)}}})),o()}else if(t==="me")s.innerHTML=XS(),St.shape("core"),St.stand(0,0,2.7);else if(t==="a"&&!r){if(!je)return Jt("");s.innerHTML=`<div class="said"><h1 class="pop">${Ie(je.say)}</h1>${je.chart?`<p>${je.chart.name}${je.chart.only.vendor&&Bl()?`, ${Pt.vendorOf[je.chart.only.vendor].name}`:""}, last ${je.chart.days} days</p>${Bl()?`<div class="picks" role="group" aria-label="Split by">${Object.entries(CS).map(([c,[d,h]])=>`<button data-by="${c}" aria-pressed="${c===je.chart.by}" aria-label="${h}" title="${h}">${dr(d)}</button>`).join("")}</div>`:""}`:""}</div>
      ${je.items?.length?`<div class="answers">${dg(je.items,"a",je.more)}</div>`:""}${je.ideas?`<div class="ideas">${ip().map((c,d)=>`<button class="pill pop" style="--i:${d}" data-idea="${Ie(c)}">${Ie(c)}</button>`).join("")}</div>`:""}`,je.chart?wg(je.chart):(St.shape(je.room||"core",xr().hue[je.room]),St.stand(...Ei()?[-.6,-.3,.6]:[0,0,pr()?.8:1.35]))}else if(t==="r"&&Gi(r)&&!i){let c=Gi(r),d=a?bs(r,a):c.shelves.length===1?c.shelves[0]:null;if(d?.chart){let f=Pt.state.role;return je={say:"",from:c.shelves.length>1?r:"",chart:fi(d.chart.metric,d.chart.by,30,d.chart.only)},je.say=`${Br(je.chart.now,je.chart.unit)} in ${f==="exec"?"sales":"your community"}`,history.replaceState(null,"","#/a"),Ht()}let h=d?.items(),u=pr()?7:8,p=WS(r);s.innerHTML=`<div class="sheet"><div><div class="title pop"><h1>${Ie(d?d.name:c.name)}</h1></div>${a?"":jS(p)}${d?h.length?dg(Vl?h:h.slice(0,u),`r/${r}/${d.id}`,Vl?0:Math.max(0,h.length-u)):`<p>${$("Nothing here. All clear.","暂无内容。","No hay nada.")}</p>`:`<div class="tiles">${c.shelves.map((f,y)=>BS(c,f,y)).join("")}</div>`}</div></div>`,p.length&&!a?(document.body.classList.add("rings"),hg(p.map(({pct:f,hue:y})=>({pct:f,hue:y})),r),o()):(St.shape(r,xr().hue[r]),n())}else{let c=ro();s.innerHTML=c?`<div class="solo ${t==="r"?"side":""}">${_g(c)}</div>`:YS();let d=t==="r"?r:t==="light"?"orders":je?.room;l(d),t==="r"&&!pr()&&n()}e?s.querySelectorAll(".pop").forEach(c=>c.classList.remove("pop")):pg!==null&&s.focus({preventScroll:!0}),tt("#names").classList.toggle("kept",e),pg=location.hash}function Wu(e,t,r,a){let i=e.actions[t],s=Dc(i,r,a),n=je,o=je?.items;Rr=-1,St.burst(1.3),is("cheer"),(i.draft||i.safe)&&on("gotthis"),Kn(i.said,()=>{s(),eo.delete(e.id),n&&(n.items=o)},()=>{Rr=-1,Ht()});let l=Cr();if(l[0]==="decide")return Yl()[0]?.id===e.id&&eo.add(e.id),Ht();l[0]==="a"&&(je.items=je.items.filter(c=>c.id!==e.id)),l[0]==="light"?Jt(""):l[0]==="r"&&Gi(l[1]).shelves.length===1?Jt("r",l[1]):Jt(...l.slice(0,-1))}var JS=/^\W*(show me )?(the |a |my )?charts?\W*$|图表|gr[aá]fico|\bprogress|percent|how (far|are we|is it|’s it|'s it)|what('s| is|’s)? (been )?done\b|进度|progreso|c[oó]mo va(mos)?( todo| esto| hoy| (el|este) (negocio|mes|d[ií]a|trabajo)| (la|esta) semana)?\W*$/i;function ju(e){if(JS.test(e)&&gi().length>1&&!An(e))return tt("#bar input").value="",on("c-look"),is("proud"),Jt("chart");je=$c(e),tt("#bar input").value="",(je.chart||je.items?.length&&!je.no)&&on(je.chart?"r6":"found"),is(je.chart?"proud":"look"),Cr().join()==="a"?Ht():Jt("a")}async function KS(){let e=En(),t=Pt.snapshot(),r=Zr={done:0,back:t,over:!1};on("onit"),is("jump"),Ht();let a=()=>{Pt.log(`Did ${lt(r.done,"thing")} on autopilot`,"Gemma"),Kn(`Gemma did ${lt(r.done,"thing")}`,t,()=>(Zr=null,Ht()))};for(let[i,s]of e.entries()){if(await new Promise(c=>setTimeout(c,Yr()?60:520)),Zr!==r)return r.done&&a();let n=Pt.state.log.length;if(s.run(),Pt.state.log.slice(0,Pt.state.log.length-n).forEach(c=>c.who="Gemma"),r.done+=s.n,tt("#count").textContent=r.done,tt("#what").textContent=s.text,St.burst(.5),Yr())continue;let o=document.createElement("div"),l=i*2.4;o.className="chip",o.style.cssText=`--dx:${Math.cos(l)*innerWidth*.3}px;--dy:${Math.sin(l)*innerHeight*.3}px`,o.innerHTML=`${dr("check")}${Ie(s.text)}`,tt("#view").append(o),setTimeout(()=>o.remove(),1500)}a(),await new Promise(i=>setTimeout(i,Yr()?0:900)),Zr===r&&(r.over=!0,St.burst(1.6),is("cheer"),Ht(!0))}function mg(){let e=tt("#bar input").value,t=Rr>=0?ro()?.actions[Rr]:null,r=t?.draft?t.draft():t?.sample||"",a=[...document.querySelectorAll(".ask [name]")].map(i=>[i.name,i.value]).filter(([i,s])=>i!=="text"||s!==r);return()=>{tt("#bar input").value=e,a.forEach(([i,s])=>{let n=tt(`.ask [name="${i}"]`);n&&(n.value=s)})}}var Mg=()=>$("What would you like to see?","您想看什么？","¿Qué quiere ver?");function Sg(e){je.chart=fi(je.chart.metric,e,je.chart.days,je.chart.only);let t=je.chart.parts[0];je.say=`${t.name}: ${Br(t.value,je.chart.unit)}${je.chart.unit==="d"?" days":""}`}function QS(){let e=je;e?.q?(je=$c(e.q),e.items&&!e.more&&je.more&&Object.assign(je,{items:je.every,more:0}),e.chart&&je.chart&&e.chart.by!==je.chart.by&&Sg(e.chart.by)):e?.ideas&&(e.say=Mg())}var ii;function eT(e){if(ii)return ii.stop();ii=new bg,ii.lang={zh:"zh-CN",es:"es-ES"}[Pt.state.lang]||"en-US",e.classList.add("on"),ii.onresult=t=>ju(t.results[0][0].transcript),ii.onerror=()=>Kn($("I couldn’t hear you. You can type instead.","没有听清，请输入文字。","No le oí. Puede escribir.")),ii.onend=()=>{e.classList.remove("on"),ii=null},ii.start()}document.addEventListener("click",e=>{let t=e.target.closest("button");if(si&&!e.target.closest(".tongue")&&(si=!1,zl()),!t)return;let r=t.dataset;if(r.lang){let s=mg();return Tc(r.lang),$u("6"),si=!1,QS(),zu(),Ht(!0),s(),tt(".tongue .round").focus()}if(r.tone){let s=mg();return PS(r.tone),Ht(!0),s()}if(r.role)return Pc(r.role),Qn.clear(),eo.clear(),Hl=null,je=null,tt("#toast").classList.remove("on"),zu(),Jt("");if(r.idea)return ju(r.idea);if(r.by)return Sg(r.by),Ht(!0);if(r.grow)return Gl=Number(r.grow),t.parentNode.querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",s===t)),tt("#fc").innerHTML=Gu();if("go"in r)return Rr=-1,Vl=!1,r.go==="decide"&&(Qn.clear(),Hl=to().map(s=>s.id)),Jt(...r.go.split("/"));let a=ro(),i={back:()=>{let s=Cr();if(s[0]==="r")return Gi(s[1])?.shelves.length===1?Jt(...s.length>3?["r",s[1]]:[""]):s.length>2?Jt(...s.slice(0,-1)):Jt("");if(s[0]==="chart"&&s[1])return Jt("chart");if(s[0]==="a")return s[1]?Jt("a"):je?.from?Jt("r",je.from):Jt("");Jt("")},sound:()=>(tg(),zl()),hi:()=>(is("wave"),on("r1"),je={say:Mg(),ideas:!0},Cr().join()==="a"?Ht():Jt("a")),mic:()=>eT(t),all:()=>{Vl=!0,Cr()[0]==="a"&&Object.assign(je,{items:je.every,more:0}),Ht(!0)},later:()=>(Qn.add(a.id),Rr=-1,Ht()),cancel:()=>(Rr=-1,Ht(!0)),act:()=>{if(!a.actions[Number(r.i)].ask)return Wu(a,Number(r.i));Rr=Number(r.i),Ht(!0),tt(".ask select, .ask textarea, .ask input")?.focus()},auto:KS,unauto:()=>(Zr.back(),Zr=null,Kn("Everything is back as it was."),Ht()),tongues:()=>(si=!si,zl(),tt(si?".tongue .list [aria-pressed=true]":".tongue .round").focus())}[r.do];i?.()});document.addEventListener("submit",e=>{if(e.preventDefault(),e.target.id==="bar"){let s=e.target.elements.q.value.trim();return s&&ju(s)}let t=ro(),r=e.target.elements.text.value.trim(),a=Number(e.target.dataset.i),i=ag(t.actions[a],r);i?tt(".no",e.target).textContent=i:Wu(t,a,r,Object.fromEntries(new FormData(e.target)))});document.addEventListener("input",e=>{e.target.type==="range"&&(ln=Number(e.target.value),tt("#fc").innerHTML=Gu())});document.addEventListener("keydown",e=>{if(e.isComposing)return;let t=e.target.matches("textarea, input:not([type=range]), select");if(e.key==="Escape"&&si)return tt("[data-do=tongues]").click(),t&&e.target.focus();t||e.key==="Escape"&&Cr().length&&tt("[data-do=back]")?.click()});var Ar=null;document.addEventListener("pointerdown",e=>{if(!e.isPrimary&&Ar&&(Ar.c.style.transform="",Ar=null),e.pointerType==="mouse"||!e.isPrimary)return;let t=e.target.closest(".card");t&&Cr()[0]==="decide"&&Rr<0&&!e.target.closest("button, a, summary, form")&&(Ar={c:t,x:e.clientX,y:e.clientY,d:0})});document.addEventListener("pointermove",e=>{Ar&&(Ar.d=e.clientX-Ar.x,Math.abs(Ar.d)>6&&Object.assign(Ar.c.style,{animation:"none",transform:`translateX(${Ar.d}px) rotate(${Ar.d*.03}deg)`}))});var Tg=e=>{if(!Ar)return;let{c:t,d:r}=Ar;Ar=null;let a=ro(),i=a.actions.findIndex(s=>s.main);if(e.type==="pointerup"&&r<-110)Qn.add(a.id),Ht();else if(e.type==="pointerup"&&r>110&&i>=0){if(!a.actions[i].ask)return Wu(a,i);Rr=i,Ht(!0)}else t.style.transform=""};document.addEventListener("pointerup",Tg);document.addEventListener("pointercancel",Tg);lg(()=>Cr().length>0,()=>tt("[data-do=back]")?.click());addEventListener("hashchange",()=>{Rr=-1,Ht()});var fg=innerWidth;addEventListener("resize",()=>{fg!==innerWidth&&Rr<0?Ht(!0):pr()&&!Cr().length?St.stand(0,...vg()):jl?.(),fg=innerWidth});Uh();$h(document.body);$u("6");zu();Ht();rp().then(()=>is("wave"));
