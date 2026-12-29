var If=Object.defineProperty;var Bn=(e,t)=>{for(var r in t)If(e,r,{get:t[r],enumerable:!0})};var Mi={};Bn(Mi,{S:()=>Xt,ago:()=>gi,ahead:()=>bv,become:()=>Kl,chart:()=>xi,chores:()=>Mv,date:()=>dr,es:()=>es,find:()=>wi,headlines:()=>_v,makeup:()=>wv,me:()=>rn,money:()=>ut,offLimits:()=>ec,order:()=>ur,people:()=>oo,plural:()=>et,progress:()=>xv,room:()=>lo,rooms:()=>ea,run:()=>Ql,say:()=>Si,shelf:()=>rs,short:()=>Jl,t:()=>F,ticket:()=>xa,today:()=>as,views:()=>tn,zh:()=>hr});var Xt={};Bn(Xt,{C:()=>fa,D:()=>za,DAY:()=>Kt,HOUR:()=>pi,NOW:()=>Ke,OWNERS:()=>Ll,act:()=>Ge,between:()=>ga,bill:()=>er,breakdown:()=>Kn,byName:()=>Pu,counted:()=>xg,customerOf:()=>Ut,daysIn:()=>ya,inStage:()=>Rt,isExec:()=>Jr,isLate:()=>yr,itemsText:()=>mi,key:()=>ba,lateTickets:()=>Kr,lightOf:()=>Cu,log:()=>ot,me:()=>Tr,metrics:()=>cr,openTickets:()=>fr,orderOf:()=>lr,owing:()=>fi,partnerEarns:()=>Xs,payWord:()=>bg,payout:()=>Or,pinned:()=>yg,productOf:()=>Qt,proofCheck:()=>qi,remember:()=>Ru,reportOrders:()=>va,ruleText:()=>Yn,rvEarns:()=>Jn,seesMoney:()=>Xn,setLight:()=>vg,snapshot:()=>Nl,stageOf:()=>ji,state:()=>Re,storeOf:()=>Ha,storeStats:()=>Zs,ticketOf:()=>Jt,tieOut:()=>Dl,trend:()=>kl,tryRule:()=>Zn,vendorOf:()=>Gt,vendorStats:()=>Ys,wordKey:()=>_g});var za={};Bn(za,{DAY:()=>Gi,NOW:()=>Zt,customers:()=>zs,membership:()=>Vf,methods:()=>_l,orders:()=>qt,products:()=>ma,stages:()=>xl,stock:()=>Sl,stores:()=>zn,vendors:()=>ci});var Gi=864e5,Zt=Date.UTC(2027,2,4,17);function Of(e){let t=e;return()=>{t=t+1831565813>>>0;let r=Math.imul(t^t>>>15,t|1);return r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}var ci=[{id:"mei",name:"Mei Hua Labs",zh:"梅花实验室",city:"Shenzhen",speed:2.6,coa:96,contact:"Mei"},{id:"harbor",name:"Harbor Supply",zh:"海港供应",city:"New Jersey, USA",english:!0,speed:1.4,coa:91,contact:"Dana"},{id:"lan",name:"Lan Synthesis",zh:"兰合成",city:"Guangzhou",speed:6.1,coa:72,contact:"Lan"},{id:"north",name:"Northwind Bio",zh:"北风生物",city:"Shanghai",speed:3.2,coa:88,contact:"Bo"},{id:"jade",name:"Jade River",zh:"玉河生物",city:"Wuhan",speed:4,coa:64,contact:"Yu"}],zn=[{id:"rv",name:"Research Vault",owner:"Aubrey",own:!0},{id:"light",name:"Northlight Research",owner:"Priya S.",days:200,steps:5},{id:"blue",name:"Blue Harbor Labs",owner:"Marcus T.",days:175,steps:5},{id:"cedar",name:"Cedar Community",owner:"Elena R.",days:140,steps:5},{id:"peak",name:"Peak Collective",owner:"Jonah W.",days:85,steps:5},{id:"violet",name:"The Violet Room",owner:"Simone A.",days:50,steps:5},{id:"dock",name:"Dockside Group",owner:"Theo L.",days:20,steps:3}].map(e=>({...e,joined:new Date(Zt-(e.days||0)*864e5).toLocaleDateString("en-US",{month:"long",timeZone:"UTC"})})),ma=[{id:"bpc",name:"BPC-157",size:"10mg",price:62,sku:"BP10"},{id:"tb",name:"TB-500",size:"10mg",price:98,sku:"TB10"},{id:"ghk",name:"GHK-Cu",size:"50mg",price:44,sku:"GH50"},{id:"mots",name:"MOTS-c",size:"10mg",price:74,sku:"MT10"},{id:"tesa",name:"Tesamorelin",size:"10mg",price:128,sku:"TS10"},{id:"ss",name:"SS-31",size:"10mg",price:86,sku:"SS10"},{id:"reta",name:"Retatrutide",size:"10mg",price:142,sku:"RT10"},{id:"tirz",name:"Tirzepatide",size:"30mg",price:156,sku:"TZ30"},{id:"epi",name:"Epithalon",size:"10mg",price:52,sku:"EP10"},{id:"water",name:"Bacteriostatic water",size:"10ml",price:18,sku:"BW10"}],_u="Avery Jordan Casey Morgan Riley Quinn Harper Rowan Sage Emery Reese Finley Dakota Skyler Parker Blake Drew Logan Kendall Hayden Noa Ari Remy Marlow".split(" "),xu="Abbott Bishop Calder Dalton Ellery Foster Garner Holloway Ingram Jarvis Keller Lowell Mercer Nolan Osborne Prescott Ramsey Sutton Thorne Underwood Vaughn Whitaker".split(" "),_l=["USDC","Bitcoin","Card","PayPal","Alibaba"],At=Of(20261228),Yr=e=>{let t=At()*e.reduce((r,a)=>r+a[1],0);for(let[r,a]of e)if((t-=a)<0)return r;return e[0][0]},zs=Array.from({length:500},(e,t)=>{let r=`${_u[t%_u.length]} ${xu[(t*7+Math.floor(t/24))%xu.length]}`;return{id:"c"+t,name:r,email:r.toLowerCase().replace(" ",".")+"@example.com",member:At()<.45,points:Math.floor(At()*900),credit:At()<.14?Math.round(At()*90):0,joined:Zt-Math.floor(At()*220)*864e5}}),xl=[{id:"pay",name:"Waiting for payment",short:"Unpaid",who:"Customer",limit:3},{id:"check",name:"Payment to check",short:"To check",who:"Executive",limit:1},{id:"ship",name:"Paid, to ship",short:"To ship",who:"Vendor",limit:3},{id:"transit",name:"On the way",short:"On the way",who:"Carrier",limit:14},{id:"done",name:"Delivered",short:"Delivered",who:"Nobody",limit:1/0},{id:"cancelled",name:"Cancelled",short:"Cancelled",who:"Nobody",limit:1/0}],Uf=[["mei",34],["harbor",24],["lan",16],["north",15],["jade",11]],Ff=[["rv",66],["light",10],["blue",8],["cedar",6],["peak",5],["violet",3.5],["dock",1.5]],$f=[["reta",20],["tirz",14],["bpc",15],["tesa",11],["mots",9],["ghk",9],["tb",8],["ss",6],["epi",4],["water",6]],Bf={light:200,blue:175,cedar:140,peak:85,violet:50,dock:20};function zf(){let e=[],t=4100;for(let r=199;r>=0;r--){let a=new Date(Zt-r*864e5).getUTCDay(),i=Math.round(7+(199-r)*.035+(a===3?3:a===6?-2:0)+At()*5);for(let s=0;s<i;s++){let n=Zt-r*864e5-Math.floor(At()*.6*864e5),o=Yr(Ff);Bf[o]<r&&(o="rv");let l=Yr(Uf);l==="lan"&&r<30&&At()<.35&&(l="mei");let c=ci.find(S=>S.id===l),u=Array.from({length:At()<.6?1:2},()=>({p:Yr($f),qty:1+Math.floor(At()*3)}));u[1]&&u[1].p===u[0].p&&u.pop();let h=u.reduce((S,w)=>S+w.qty*ma.find(T=>T.id===w.p).price,0),d=l==="harbor"?12:35,p=r>16?Yr([["done",885],["cancelled",110],["ship",l==="lan"?9:1]]):r>7?Yr([["done",45],["transit",44],["cancelled",8],["ship",l==="lan"?14:2]]):r>3?Yr([["transit",54],["ship",l==="lan"?60:15],["done",10],["pay",6],["check",3],["cancelled",6]]):Yr([["pay",20],["check",27],["ship",40],["transit",11],["cancelled",2]]),v=.1+At()*.8,y=c.speed*(.5+At()),g=Yr([["USDC",40],["Bitcoin",14],["Card",18],["PayPal",12],["Alibaba",16]]),m={id:"RV-"+ ++t,placed:n,customer:"c"+Math.floor(At()**1.5*500),store:o,vendor:l,items:u,goods:h,shipping:d,total:h+d,method:g,stage:p,refunded:p==="cancelled"&&At()<.7?h+d:0,notes:[]};if(["ship","transit","done"].includes(p)&&(m.paidAt=n+v*864e5),["transit","done"].includes(p)&&(m.shippedAt=Math.min(Zt-.1*864e5,m.paidAt+y*864e5),m.shipDays=(m.shippedAt-m.paidAt)/864e5,m.tracking=(l==="harbor"?"9400":"LX")+String(Math.floor(At()*9e7)+1e7)),p==="done"&&(m.deliveredAt=Math.min(Zt,m.shippedAt+(l==="harbor"?3:8)*864e5)),p==="check"){let S=Yr([["exact",68],["short",16],["reused",9],["late",7]]);m.proof={kind:S,amount:S==="short"?m.total-[35,12,20][Math.floor(At()*3)]:m.total,sent:Math.min(Zt-.02*864e5,n+(.05+At()*.5)*864e5)-(S==="late"?864e5:0),ref:"TX"+Math.floor(At()*9e6+1e6)}}m.since=p==="ship"?m.paidAt:p==="transit"?m.shippedAt:p==="check"?Math.max(m.proof.sent,n):n,m.batch=m.vendor[0].toUpperCase()+Math.floor(r/70+1)+"-"+ma.find(S=>S.id===u[0].p).sku,e.push(m)}}return e.reverse()}var qt=zf();qt.forEach(e=>{let t=zs[Number(e.customer.slice(1))];t.joined=Math.min(t.joined,e.placed-864e5)});var Sl=ci.flatMap(e=>ma.filter(()=>At()<.82).map(t=>{let r=Yr([[0,13],[1+Math.floor(At()*9),17],[20+Math.floor(At()*180),78]]);return{vendor:e.id,p:t.id,units:r,perWeek:2+Math.floor(At()*14),coa:At()<e.coa/100}})),Vf=[["Sep",106,7],["Oct",129,8],["Nov",151,9],["Dec",169,11],["Jan",191,10],["Feb",zs.filter(e=>e.member).length,12]].map(([e,t,r])=>({month:e,active:t,left:r,revenue:t*24}));var fa={};Bn(fa,{BILL:()=>Va,FEE:()=>Rl,HOUR:()=>or,RATE:()=>qn,admins:()=>Tu,agents:()=>Ws,billNames:()=>fg,billing:()=>Er,blocks:()=>Hi,categories:()=>wl,clock:()=>Tl,demoCustomer:()=>Gn,enough:()=>hg,es:()=>Zf,flagged:()=>Hn,issueCat:()=>Xf,issueZh:()=>Wf,levels:()=>El,locked:()=>cg,outcomes:()=>Gf,overdue:()=>pg,payoutNames:()=>gg,reports:()=>jn,requests:()=>ui,rules:()=>js,scores:()=>Hs,screen:()=>ig,statusName:()=>Qf,statuses:()=>Au,strikeStep:()=>sg,strikes:()=>Wn,suspendActions:()=>og,suspendLength:()=>lg,suspendReasons:()=>Ml,terms:()=>Wi,tests:()=>ng,tickets:()=>Zr,tier:()=>mg,total:()=>dg,updates:()=>di,waitsForCustomer:()=>eg,weakest:()=>ug,weights:()=>Al,wishZh:()=>qf});var or=36e5,Ft=e=>Zt-e*or,wl={order:["Order",["Order not processed","Incorrect item","Missing item","Damaged item","Order change","Cancellation"]],shipping:["Shipping",["No tracking","Tracking stalled","Delivered but not received","Lost parcel","Delivery exception"]],payment:["Payment and refunds",["Payment pending","Duplicate payment","Incorrect total","Refund delayed","Credit missing"]],product:["Product and testing",["Label or batch mismatch","Quality concern","Lab report mismatch","Documents"]],vendor:["The vendor",["No response","Promise not kept","Closed too early","Conduct"]],account:["My account",["Login","Membership","Order display","Something is broken","Other"]]},Gf={order:["Replacement","Missing item shipment","Full refund","Partial refund","Cancellation"],shipping:["Status update","Replacement","Full refund"],payment:["Full refund","Partial refund","Store credit","Status update"],product:["Documents","Replacement","Review by Research Vault"],vendor:["Review by Research Vault","Status update"],account:["Status update","Review by Research Vault","Other"]},Gs={"No tracking":["shipping","没有运单号","Status update","ship","I paid several days ago and there is still no tracking number. Can someone check?","我几天前就付款了，但还没有运单号。能帮忙查一下吗？"],"Order not processed":["order","订单未处理","Status update","ship","My payment was approved but the order hasn’t moved. When does it ship?","付款已通过，但订单没有进展。什么时候发货？"],"Damaged item":["order","商品损坏","Replacement","done","The box was dented and two vials in the kit are cracked. I have photos.","箱子有凹陷，套装中有两瓶破裂。我有照片。"],"Missing item":["order","缺少商品","Missing item shipment","done","One kit from my order wasn’t in the box.","包裹里少了一套商品。"],"Refund delayed":["payment","退款延迟","Full refund","cancelled","You cancelled my order and said the refund was sent. It hasn’t arrived.","订单已取消，你们说已退款，但我还没有收到。"],"Label or batch mismatch":["product","标签或批次不符","Review by Research Vault","done","The batch number on the vials doesn’t match the lab report.","瓶子上的批次号与检测报告不一致。"],Documents:["product","索取文件","Documents","done","Please send the lab report for the batch I received.","请发送我收到的批次的检测报告。"],Membership:["account","会员","Status update",null,"I was charged twice for my membership this month.","这个月会员费被重复扣款。"],Login:["account","登录","Status update",null,"The reset link never arrives, so I can’t sign in.","一直收不到重置链接，无法登录。"]},Hf={"Incorrect item":"发错商品","Order change":"更改订单",Cancellation:"取消订单","Tracking stalled":"物流信息停滞","Delivered but not received":"显示已送达但未收到","Lost parcel":"包裹丢失","Delivery exception":"派送异常","Payment pending":"付款待确认","Duplicate payment":"重复付款","Incorrect total":"金额有误","Credit missing":"余额未到账","Quality concern":"质量疑问","Lab report mismatch":"检测报告不符","No response":"未回复","Promise not kept":"未履行承诺","Closed too early":"过早关闭",Conduct:"服务态度","Order display":"订单显示问题","Something is broken":"功能故障",Other:"其他"},Wf=e=>Gs[e]?Gs[e][1]:Hf[e]||e,jf={"Full refund":"全额退款","Partial refund":"部分退款",Replacement:"补发","Status update":"状态更新","Missing item shipment":"补发缺少的商品",Documents:"文件","Review by Research Vault":"由 Research Vault 审核","Store credit":"商店余额",Cancellation:"取消订单",Other:"其他"},qf=e=>jf[e]||e,Xf=e=>Gs[e]?Gs[e][0]:Object.keys(wl).find(t=>wl[t][1].includes(e))||"account",Yf={Order:"Pedido",Shipping:"Envío","Payment and refunds":"Pagos y reembolsos","Product and testing":"Producto y análisis","The vendor":"El vendedor","My account":"Mi cuenta","Order not processed":"Pedido sin procesar","Incorrect item":"Artículo equivocado","Missing item":"Falta un artículo","Damaged item":"Artículo dañado","Order change":"Cambiar el pedido",Cancellation:"Cancelación","No tracking":"Sin número de seguimiento","Tracking stalled":"Seguimiento detenido","Delivered but not received":"Entregado pero no recibido","Lost parcel":"Paquete perdido","Delivery exception":"Problema de entrega","Payment pending":"Pago pendiente","Duplicate payment":"Pago duplicado","Incorrect total":"Total incorrecto","Refund delayed":"Reembolso atrasado","Credit missing":"Falta el crédito","Label or batch mismatch":"La etiqueta o el lote no coincide","Quality concern":"Duda de calidad","Lab report mismatch":"El informe no coincide",Documents:"Documentos","No response":"Sin respuesta","Promise not kept":"No cumplió lo prometido","Closed too early":"Cerrada antes de tiempo",Conduct:"Trato",Login:"Inicio de sesión",Membership:"Membresía","Order display":"No veo mi pedido","Something is broken":"Algo no funciona",Other:"Otro",Replacement:"Reemplazo","Missing item shipment":"Envío del artículo que falta","Full refund":"Reembolso total","Partial refund":"Reembolso parcial","Status update":"Saber cómo va","Store credit":"Crédito en la tienda","Review by Research Vault":"Revisión de Research Vault",New:"Nueva","In progress":"En curso","Waiting for the customer":"Esperamos su respuesta","Waiting for the vendor":"Esperamos al vendedor","Fix proposed":"Solución propuesta","Ready to close":"Lista para cerrar",Closed:"Cerrada","I paid several days ago and there is still no tracking number. Can someone check?":"Pagué hace varios días y todavía no hay número de seguimiento. ¿Alguien puede revisarlo?","You cancelled my order and said the refund was sent. It hasn’t arrived.":"Cancelaron mi pedido y dijeron que enviaron el reembolso. No ha llegado.","One kit from my order wasn’t in the box.":"Faltaba un kit de mi pedido en la caja.","Yes, it arrived and everything is fine. Thank you.":"Sí, llegó y todo está bien. Gracias.","Nothing has arrived. This isn’t solved, and the ticket was closed.":"No ha llegado nada. Esto no está resuelto y cerraron la solicitud.","My payment was approved but the order hasn’t moved. When does it ship?":"Aprobaron mi pago, pero el pedido no avanza. ¿Cuándo se envía?","Please send the lab report for the batch I received.":"Envíen, por favor, el informe del lote que recibí.","Please tell us the batch number printed on the label.":"Díganos el número de lote impreso en la etiqueta, por favor.","I was charged twice for my membership this month.":"Me cobraron dos veces la membresía este mes.","We’re checking both charges and will answer by tomorrow.":"Estamos revisando los dos cobros y le responderemos a más tardar mañana.","The reset link never arrives, so I can’t sign in.":"El enlace para restablecer la contraseña no llega y no puedo entrar.","We are checking this with the warehouse and will update you tomorrow.":"Lo estamos revisando con el almacén y le avisaremos mañana.","We will send the replacement this week.":"Enviaremos el reemplazo esta semana.","The refund has been sent. Please wait a few days.":"El reembolso ya se envió. Espere unos días, por favor.","The replacement was delivered on March 1. Is everything in order?":"El reemplazo se entregó el 1 de marzo. ¿Está todo bien?","The box was dented and two vials in the kit are cracked. I have photos.":"La caja llegó golpeada y dos viales del kit están rotos. Tengo fotos.","The batch number on the vials doesn’t match the lab report.":"El número de lote de los viales no coincide con el informe de laboratorio.","We have the photo and passed it to Research Vault.":"Tenemos la foto y se la pasamos a Research Vault.","Yes, this is solved. Thank you.":"Sí, está resuelto. Gracias.","This isn’t solved.":"No está resuelto.","We have done what we promised. Is this solved for you?":"Hemos cumplido lo prometido. ¿Está resuelto?","We’ve taken care of this. Is it solved for you?":"Ya nos ocupamos de esto. ¿Está resuelto?","Research Vault asked the vendor to refund this order. The proof is added here once it is sent.":"Research Vault le pidió al vendedor que reembolse este pedido. El comprobante aparecerá aquí cuando se envíe.",Refund:"Reembolso","Proof of the refund":"Comprobante del reembolso","Proof of the replacement":"Comprobante del reemplazo","Proof of the documents":"Comprobante de los documentos","First answer":"Primera respuesta","Next update":"Próxima novedad","Customer’s answer":"Su respuesta","Can close now":"Lista para cerrar","Paused while the customer answers":"En pausa hasta que responda"},Zf=e=>Yf[e]||e,Ws={mei:["Mei","Jun"],harbor:["Dana","Luis"],lan:["Lan","Wen"],north:["Bo","Xia"],jade:["Yu","Hao"]},Tu=[{name:"Nadia",role:"Senior admin"},{name:"Chris",role:"General admin"},{name:"Ola",role:"Testing admin"}],Vs=new Set,Jf=(e,t,r,a)=>{let i={done:14,cancelled:10}[t]*864e5||a*or,s=qt.find(n=>n.vendor===e&&n.stage===t&&!Vs.has(n.id)&&Zt-(n.paidAt||n.placed)>i&&(!r||n.items[0].p===r)&&(t!=="cancelled"||n.refunded))||qt.find(n=>n.vendor===e&&!Vs.has(n.id));return Vs.add(s.id),s},Kf=[["lan","No tracking","silent",54],["lan","Damaged item","late-promise",120],["lan","Refund delayed","claimed",96],["lan","Missing item","ready",150],["lan","Damaged item","disputed",170],["lan","Order not processed","silent",9],["lan","Label or batch mismatch","quality",40,"reta"],["mei","No tracking","silent",13],["mei","Damaged item","proposed",190],["mei","Missing item","ready",160],["mei","Documents","asked",30],["mei","Refund delayed","late-promise",130],["harbor","Damaged item","quiet",196],["harbor","No tracking","working",20],["harbor","Order not processed","silent",5],["north","Missing item","promise",60],["north","Documents","working",22],["lan","Label or batch mismatch","quality",35,"reta"],["jade","Refund delayed","disputed",200],["jade","No tracking","silent",76],[null,"Membership","working",28],[null,"Login","silent",6]],Su={look:["We are checking this with the warehouse and will update you tomorrow.","我们正在与仓库核实，明天给您答复。"],account:["We’re checking both charges and will answer by tomorrow.","我们正在核实这两笔扣款，最晚明天给您答复。"],replace:["We will send the replacement this week.","我们本周会补发。"],refund:["The refund has been sent. Please wait a few days.","退款已发出，请等待几天。"],photo:["Please tell us the batch number printed on the label.","请告诉我们标签上印的批次号。"],done:["The replacement was delivered on March 1. Is everything in order?","补发的商品已于 3 月 1 日送达。请问收到的商品有没有问题？"],yes:["Yes, it arrived and everything is fine. Thank you.","收到了，一切都好，谢谢。"],no:["Nothing has arrived. This isn’t solved, and the ticket was closed.","我什么都没收到。问题没有解决，工单却被关闭了。"],quality:["We have the photo and passed it to Research Vault.","我们已收到照片，并转交给 Research Vault。"]},Zr=Kf.map(([e,t,r,a,i],s)=>{let[n,,o,l,c,u]=Gs[t],h=e?Jf(e,l,i,a):null,d=e?Ws[e][s%2]:Tu[s%2].name,p={id:"T-"+(912-s),cat:n,issue:t,want:o,vendor:e,order:h&&h.id,customer:h?h.customer:"c"+(20+s),created:Ft(a),owner:d,status:"new",level:1,priority:"standard",firstReply:null,answer:null,asked:null,notices:0,reopened:!1,promises:[],notes:[],log:[{from:"customer",at:Ft(a),en:c,zh:u}]},v=(g,m,x)=>p.log.push({from:g,at:Ft(m),en:Su[x][0],zh:Su[x][1]}),y=(g,m,x,S)=>p.promises.push({kind:g,due:Ft(m),state:x,proof:S,amount:g==="Refund"&&h?h.total:null});if(r!=="silent"&&(p.firstReply=Ft(a-Math.min(a*.4,3+s*7%20))),r==="silent"&&(a>48?Object.assign(p,{level:3,priority:"high"}):a>24&&(p.level=2),e&&a<10&&(p.owner=null)),r==="working"&&(v(e?"vendor":"rv",a-6,e?"look":"account"),p.status="progress"),r==="promise"&&(v("vendor",a-10,"replace"),y("Replacement",-30,"open"),p.status="action"),r==="late-promise"){let g=o==="Full refund"?"Refund":"Replacement";v("vendor",a-9,g==="Refund"?"refund":"replace"),y(g,40,"open"),Object.assign(p,{status:"action",priority:"high",level:2})}if(r==="claimed"&&(v("vendor",a-8,"refund"),y("Refund",20,"submitted","Screenshot from the vendor"),p.status="action"),r==="asked"&&(v("vendor",a-5,"photo"),p.status="customer"),r==="proposed"&&(v("vendor",a-8,"look"),v("vendor",26,"done"),y("Replacement",60,"verified","Carrier scan: delivered"),Object.assign(p,{status:"proposed",asked:Ft(26),notices:1})),r==="quiet"&&(v("vendor",a-6,"look"),v("vendor",80,"done"),y("Replacement",82,"verified","Carrier scan: delivered"),Object.assign(p,{status:"proposed",asked:Ft(80),notices:2})),r==="ready"&&(v("vendor",a-9,"replace"),v("vendor",30,"done"),v("customer",8,"yes"),y("Replacement",40,"verified","Carrier scan: delivered"),Object.assign(p,{status:"ready",answer:"accepted",asked:Ft(30),notices:1})),r==="disputed"){let g=o==="Full refund"?"Refund":"Replacement";v("vendor",a-9,g==="Refund"?"refund":"replace"),v("customer",16,"no"),y(g,70,g==="Refund"?"submitted":"open",g==="Refund"?"Screenshot from the vendor":""),Object.assign(p,{status:"action",answer:"rejected",reopened:!0,level:3,priority:"high"})}return r==="quality"&&(v("vendor",a-6,"quality"),Object.assign(p,{status:"progress",level:3,priority:"critical",review:!0,owner:"Ola"})),p.log.sort((g,m)=>g.at-m.at),p}),Gn=Zr.find(e=>e.vendor==="mei"&&e.status==="proposed").customer;{let e=qt.find(t=>t.stage==="ship"&&t.vendor==="north"&&Zt-t.paidAt>4*864e5&&!Vs.has(t.id))||qt.find(t=>t.stage==="ship"&&Zt-t.paidAt>4*864e5&&!Vs.has(t.id));e&&(e.customer=Gn)}var Au={new:["New","新工单"],progress:["In progress","处理中"],customer:["Waiting for the customer","等待客户"],action:["Waiting for the vendor","等待供应商"],proposed:["Fix proposed","已提出方案"],ready:["Ready to close","可以关闭"],closed:["Closed","已关闭"]},Qf=e=>Au[e.status==="action"&&!e.vendor?"progress":e.status],El=["Gemma","Vendor agent","Vendor manager","Research Vault","Executives"],wu=e=>new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"}),Mu=e=>new Date(e).toLocaleDateString("zh-CN",{month:"long",day:"numeric",timeZone:"UTC"}),Vn={Refund:"退款",Replacement:"补发",Documents:"文件","Status update":"状态更新"};function Hi(e){let t=[];return e.status==="closed"?t:e.status==="customer"?[["We asked the customer a question and are waiting for the answer.","已向客户提问，正在等待答复。"]]:(e.firstReply||t.push(["Nobody has answered the customer yet.","还没有人回复客户。"]),e.promises.forEach(r=>{r.state==="open"&&t.push([`${r.kind} promised for ${wu(r.due)}. There is no proof it was done.`,`承诺${Mu(r.due)}前${Vn[r.kind]}，但没有完成凭证。`]),r.state==="submitted"&&t.push([`${r.kind}: the vendor sent proof, which isn’t confirmed yet.`,`${Vn[r.kind]}：已提交凭证，但尚未核实。`])}),e.answer==="rejected"&&t.push(["The customer says it isn’t solved.","客户表示问题没有解决。"]),e.review&&t.push(["Research Vault has to review this one first.","需要 Research Vault 先审核。"]),e.firstReply&&!e.asked&&e.answer!=="accepted"&&!t.length&&t.push(["The customer hasn’t been told how it was solved.","尚未告知客户解决方案。"]),e.asked&&!e.answer&&!t.length&&(Zt-e.asked<72*or||e.notices<2)&&t.push([`The customer can still answer until ${wu(e.asked+72*or)}.`,`客户可以在${Mu(e.asked+72*or)}前回复。`]),t)}var eg=e=>e.status==="customer"||!!(e.asked&&!e.answer&&Hi(e).length);function Tl(e){let t=(i,s,n)=>({due:i,what:s,zh:n,late:Zt>i});if(e.status==="closed")return{what:"Closed",zh:"已关闭",done:!0};if(!e.firstReply)return t(e.created+24*or,"First answer","首次回复");if(e.status==="customer")return{what:"Paused while the customer answers",zh:"等待客户回复，计时暂停",paused:!0};if(e.status==="ready"||e.status==="proposed"&&!Hi(e).length)return{what:"Can close now",zh:"现在可以关闭",done:!0};let r=e.promises.filter(i=>i.state!=="verified").sort((i,s)=>i.due-s.due)[0];if(r)return t(r.due,r.state==="open"?r.kind:`Proof of the ${r.kind.toLowerCase()}`,r.state==="open"?Vn[r.kind]:`${Vn[r.kind]}凭证`);if(e.status==="proposed")return t(e.asked+72*or,"Customer’s answer","客户答复");let a=Math.max(e.firstReply,...e.log.filter(i=>i.from!=="customer").map(i=>i.at));return t(a+24*or,"Next update","下次更新")}var tg=/\b(?!WA|WX|VX|QQ|TG|PH)[A-Z]{2}\d{8,15}(?:[A-Z]{2})?\b|\b1Z[0-9A-Z]{16}\b|\bRV-\d{4}\b|\bT-\d{3}\b|\bLX\d{8}\b|\b9400\d{6,20}\b|\bB\d-[A-Z]{2}\d{2}\b|\b20\d\d-\d\d-\d\d\b|\b\d{1,2}\/\d{1,2}\/20\d\d\b/gi,rg={4:"a","@":"a",5:"s",$:"s",0:"o",1:"i",3:"e",7:"t"},ag="zero|one|two|three|four|five|six|seven|eight|nine|oh";function ig(e){let r=String(e).normalize("NFKC").replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g,"").replace(tg," "),a=r.toLowerCase(),i=a.replace(/[4@5$0137]/g,n=>rg[n]).replace(/[^a-z\u3400-\u9fff]/g,""),s=(n,o,l="block")=>({verdict:l,rule:n,zh:o});return/whats?app|watsapp|whatsap/.test(i)||/\bwa\.me\b|\bw\/?app\b/.test(a)?s("WhatsApp","WhatsApp"):/wechat|weixin|telegram|微信|薇信|威信|加我v/.test(i)||/\bt\.me\b|\bv信\b/.test(a)?s("Another messaging app","其他聊天软件"):/[a-z0-9._%+-]+\s*(@|\(at\)|\[at\])\s*[a-z0-9-]+\s*(\.|\(dot\)|\[dot\])\s*[a-z]{2,}/i.test(r)?s("An email address","电子邮箱"):(r.match(/\+?\d[\d\s().\-–—_/]{6,}\d/g)||[]).some(n=>{let o=n.replace(/\D/g,"").length;return o>=8&&o<=15})?s("A phone number","电话号码"):new RegExp(`(\\b(${ag})\\b[\\s,.-]*){7,}`,"i").test(r)||/([〇零一二三四五六七八九幺两][\s,，、.-]*){8,}/.test(r)?s("A phone number written in words","用文字写的电话号码"):/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|io|me|cn|ru|link)\b/i.test(r)?s("A link","链接","hold"):/\bsignal\b.*\b(me|app|on|message)\b|\b(call|text|dm|message) me (at|on|directly|outside)|off (the )?(site|platform)|私下|站外/i.test(a)?s("An invitation to talk elsewhere","邀请站外联系","hold"):{verdict:"ok",rule:"",zh:""}}var Hn=[{id:"M-41",vendor:"jade",at:Ft(5),where:"Ticket message",what:"Asked the customer to write on another app. Contact details hidden.",rule:"Another messaging app",state:"blocked",nth:3},{id:"M-40",vendor:"lan",ticket:"T-911",from:"vendor",by:"Wen",whose:"",text:"Here is a photo of the packing slip.",zh:"这是装箱单的照片。",at:Ft(11),where:"Photo",what:"A photo of a packing slip with a QR code we can’t read.",rule:"A QR code",state:"held"},{id:"M-38",vendor:"mei",ticket:"T-904",from:"vendor",by:"Mei",whose:"",text:"This is the carrier’s page for a damage claim.",zh:"这是承运商的破损理赔页面。",at:Ft(27),where:"Ticket message",what:"A link to a carrier’s claim page.",rule:"A link",state:"held"},{id:"M-35",vendor:"lan",at:Ft(60),where:"Ticket message",what:"Included a phone number. Contact details hidden.",rule:"A phone number",state:"blocked",nth:2},{id:"M-33",vendor:"mei",at:Ft(110),where:"Note to customer",what:"Mentioned WhatsApp.",rule:"WhatsApp",state:"blocked",nth:1}],di=[{id:"U-7",to:"vendors",title:"Add tracking within three days",at:Ft(74),by:"Nadia",read:["mei","harbor","north"],en:"Please add the tracking number within three days of payment. Customers can’t follow an order without one.",zh:"请在付款后三天内填写运单号。没有运单号，客户无法查询物流。"},{id:"U-6",to:"partners",title:"February statements",at:Ft(52),by:"Aubrey",read:["light","blue","peak","violet"],en:"Your February statement is ready, or will be by March 10. Payouts go out on March 15."}],Wn={mei:1,harbor:0,lan:2,north:0,jade:3},sg=["No confirmed cases","Warned","Manager told","With a senior admin","Executives decide"],Eu=e=>ma.find(t=>t.id===e),jn=[["reta","mei","M1-RT10","approved"],["tirz","mei","M1-TZ30","approved"],["bpc","harbor","H1-BP10","approved"],["tesa","lan","L1-TS10","waiting"],["mots","north","N1-MT10","waiting"],["ghk","jade","J1-GH50","mismatch"],["ss","lan","L2-SS10","published"],["tb","mei","M2-TB10","published"],["reta","lan","L2-RT10","replaced"]].map(([e,t,r,a],i)=>({id:"L-"+(340-i),p:e,vendor:t,batch:r,state:a,tested:Zt-(6+i*5)*864e5,version:a==="replaced"||i%3?1:2,approver:["waiting","mismatch"].includes(a)?null:"Ola",name:`${Eu(e).name} ${Eu(e).size}`})),ng=[{batch:"L2-TS10",vendor:"lan",name:"Tesamorelin 10mg",state:"At the lab",since:Ft(150)},{batch:"J1-GH50",vendor:"jade",name:"GHK-Cu 50mg",state:"Failed, retest booked",since:Ft(90),bad:!0},{batch:"N1-MT10",vendor:"north",name:"MOTS-c 10mg",state:"Results in, being checked",since:Ft(30)}],Ml=["Fraudulent payment or documents","Scamming or impersonation","Harassment or abuse","Repeated community violations","Unauthorized solicitation","Contact outside the platform","Account manipulation","Refund or dispute abuse","Security concern","Other"],og=["Formal warning","Limited access","Temporary suspension","Permanent suspension"],lg=["24 hours","3 days","7 days","14 days","30 days","Until an executive reviews it"],ui=[{id:"S-12",customer:"c7",by:"Chris",at:Ft(20),reason:Ml[0],action:"Temporary suspension",length:"14 days",why:"The same payment reference was used on two orders in one week. Both proofs show the same time.",evidence:"2 payment proofs",state:"waiting"},{id:"S-11",customer:"c31",by:"Nadia",at:Ft(190),reason:Ml[2],action:"Formal warning",length:"",why:"Abusive messages to a vendor agent in one ticket.",evidence:"3 messages",state:"approved",decided:"Phil",note:"A warning is enough for a first case."}],js=[{id:"r1",on:"Support",when:"A ticket has no answer after",value:12,unit:"hours",then:"Remind the vendor’s agent.",state:"live"},{id:"r2",on:"Support",when:"A ticket has no answer after",value:24,unit:"hours",then:"Mark it late and tell the vendor’s manager.",state:"live"},{id:"r3",on:"Support",when:"A ticket has no answer after",value:48,unit:"hours",then:"Hand it to Research Vault with a summary.",state:"live"},{id:"r4",on:"Support",when:"A ticket is still open after",value:5,unit:"days",then:"An admin reviews it.",state:"draft"},{id:"r5",on:"Orders",when:"A paid order hasn’t shipped after",value:3,unit:"days",then:"Remind the vendor in their language.",state:"live"},{id:"r6",on:"Orders",when:"A customer hasn’t paid after",value:2,unit:"days",then:"Remind the customer once.",state:"paused"}],cg=[["A ticket can’t close with an open promise or a dispute","Support"],["Only Aubrey or Phil can suspend a customer or bring them back","Customers"],["Admins never see company money","Everywhere"],["An unpaid bill pauses new sales, never support or shipping","Vendor billing"],["Only an approved lab report can be published","Quality"],["Gemma can’t move money, suspend, deny a claim or close a dispute","Gemma"]],Al=[["solve","Solved on time",25],["first","First answer on time",20],["happy","Customer rating",20],["once","Solved the first time",15],["stay","Stayed closed",10],["update","Kept customers updated",10]],Hs={mei:{solve:91,first:88,happy:90,once:86,stay:94,update:84,tickets:64,ratings:41},harbor:{solve:95,first:97,happy:94,once:92,stay:96,update:93,tickets:38,ratings:22},lan:{solve:61,first:54,happy:66,once:63,stay:70,update:58,tickets:47,ratings:29},north:{solve:83,first:80,happy:86,once:81,stay:88,update:77,tickets:26,ratings:15},jade:{solve:70,first:60,happy:71,once:75,stay:68,update:66,tickets:9,ratings:4}},dg=e=>Math.round(Al.reduce((t,[r,,a])=>t+Hs[e][r]*a/100,0)),ug=e=>Al.slice().sort((t,r)=>(100-Hs[e][r[0]])*r[2]-(100-Hs[e][t[0]])*t[2]),hg=e=>Hs[e].tickets>=15,pg=e=>Zr.some(t=>t.vendor===e&&t.status!=="closed"&&t.promises.some(r=>r.state==="open"&&r.due<Zt)),mg=e=>e>=90?["Excellent","good"]:e>=80?["Good","good"]:e>=70?["Needs work","plain"]:e>=60?["Warning","bad"]:["Under review","bad"],Rl=2e3,qn=.15,Va={from:Date.UTC(2027,1,1),to:Date.UTC(2027,2,1),period:"February",month:"March 2027",due:Date.UTC(2027,2,5,23,59)},Er={mei:{share:1,state:"paid"},harbor:{share:0,state:"verifying",tx:{method:"USDC",net:"Ethereum",ref:"0x8f1c…e27a",checks:[["Sent on the right network",!0],["Went to the address on file",!0],["Amount matches the bill",!0],["Reference not used before",!0]]}},lan:{share:0,state:"due"},north:{share:.6,state:"partial"},jade:{share:0,state:"verifying",tx:{amount:3e3,method:"USDT",net:"Tron",ref:"a41b…77d0",checks:[["Sent on the right network",!0],["Went to the address on file",!0],["The amount doesn’t match the bill",!1],["This reference was used before",!1]]}}},fg={paid:["Paid","已付清","good"],partial:["Partly paid","部分付款","plain"],due:["Due","待付款","plain"],verifying:["Being checked","核实中","plain"],extended:["More time given","已延期","plain"],paused:["Sales paused","已暂停销售","bad"]},Wi={light:{rate:.1,opening:0,state:"approve"},blue:{rate:.1,opening:212,state:"ready"},cedar:{rate:.08,opening:0,state:"approve"},peak:{rate:.12,opening:0,state:"verifying",ref:"0x51d0…9a3e"},violet:{rate:.1,opening:96,state:"hold",why:"Two orders are claimed by two communities."},dock:{rate:.1,opening:0,state:"accrued"}},gg={accrued:["Adding up","mute"],approve:["Needs approval","plain"],ready:["Ready to pay","plain"],verifying:["Being checked","plain"],paid:["Paid","good"],hold:["On hold","bad"]};var{DAY:Kt,NOW:Ke}=za,{HOUR:pi}=fa,qs=e=>Object.fromEntries(e.map(t=>[t.id,t])),Gt=qs(ci),Ha=qs(zn),Qt=qs(ma),Ut=qs(zs),ji=qs(xl),hi=(e,t)=>{try{return localStorage.getItem("rv-ops-"+e)||t}catch{return t}},Cl=new URLSearchParams(location.search),Re={look:[Cl.get("look"),hi("look")].find(e=>/^[1-4]$/.test(e))||"1",light:Cl.get("light")||"",size:Cl.get("size")||hi("size","m"),warm:hi("warm","off"),calm:hi("calm","off"),pins:hi("pins","earn,speed,selling"),focus:{on:"all",gone:new Set,skipped:new Set,done:0},day:-1,plan:{rate:15,fee:2e3,sales:0,vendors:0},update:{to:"vendors",topic:"holiday",text:{}},seen:!1,bulk:"",bulkOpen:!1,mode:"new",role:"exec",who:"aubrey",story:0,told:new Set,trail:{kind:"all",more:!1},space:"ops",lang:"en",tags:!1,strip:!1,voice:hi("voice","on"),view:"desk",id:"",noGuide:new Set,noTip:new Set,gemma:!1,aiAll:!0,ai:!0,lists:{},entry:"",out:!1,hello:"",skipped:new Set,chat:[],orders:{view:"stuck",q:"",store:"all",vendor:"all",days:0,page:1,ids:new Set},payments:{filter:"all"},tickets:{view:"late",vendor:"all"},report:{id:"earn",metric:"earn",by:"time",days:30,store:"all",vendor:"all",saved:[]},quality:"reports",batch:"L1-RT10",everyone:"",person:"",catalog:"low",myVendor:"lan",myStore:"blue",myCustomer:Gn,bill:null,after:!1,tryText:"",help:{order:"",cat:"",issue:"",want:"",text:"",guessed:!1},work:"late",words:{},tested:{},usedRefs:[],rule:"r3",nudged:new Set,proposals:[{id:"P-3",kind:"rule",rule:"r4",by:"Nadia",at:Ke-30*or,text:"Have an admin review any ticket still open after 5 days"}],log:[{at:Ke-2*or,who:"Nadia",what:"Took over T-893 from Jade River"},{at:Ke-5*or,who:"Screening",what:"Blocked a message from Jade River (M-41)"},{at:Ke-20*or,who:"Chris",what:"Sent a request: suspension (S-12)"},{at:Ke-26*or,who:"Gemma",what:"Reminded Mei Hua Labs about T-905"}]},Ru=(e,t)=>{Re[e]=t;try{localStorage.setItem("rv-ops-"+e,t)}catch{}},Cu=()=>Re.light||hi("light"+Re.look,["1","4"].includes(Re.look)?"evening":"day"),vg=e=>{Re.light="",Ru("light"+Re.look,e)},yg=()=>Re.pins.split(",").filter(Boolean),Jr=()=>Re.role==="exec",Xn=()=>Re.role!=="admin",Ll={aubrey:"Aubrey",phil:"Phil"},Tr=()=>({exec:Ll[Re.who],admin:"Nadia",vendor:Ws[Re.myVendor][0],customer:"Customer",partner:Ha[Re.myStore].owner})[Re.role],Pu=(e,t=!1)=>e===Tr()?t?"You":"you":e,lr=e=>qt.find(t=>t.id===e),Jt=e=>Zr.find(t=>t.id===e),ya=e=>(Ke-e.since)/Kt,yr=e=>ya(e)>ji[e.stage].limit,Rt=(e,t=qt)=>t.filter(r=>r.stage===e),fr=()=>Zr.filter(e=>e.status!=="closed"),Kr=()=>fr().filter(e=>Tl(e).late),mi=e=>e.items.map(t=>`${t.qty} × ${Qt[t.p].name} ${Qt[t.p].size}`).join(", ");function Nl(){let e=[qt,Zr,jn,Hn,ui,js,di,Re.log,Re.usedRefs],t=[Er,Wi,Wn],r=e.map(p=>structuredClone(p)),a=t.map(p=>structuredClone(p)),i=new Set(Re.nudged),s=structuredClone(Re.proposals),n=structuredClone(Re.lists),o={...Re.focus,gone:new Set(Re.focus.gone),skipped:new Set(Re.focus.skipped)},l={...Re.words},c={...Re.tested},{bulk:u,bulkOpen:h}=Re,d=structuredClone(Re.update);return()=>{e.forEach((p,v)=>p.splice(0,p.length,...r[v])),t.forEach((p,v)=>{Object.keys(p).forEach(y=>delete p[y]),Object.assign(p,a[v])}),Re.nudged=i,Re.proposals=s,Re.lists=n,Re.focus=o,Re.tested=c,Re.words={...l,...Re.words},Object.keys(Re.update.text).length||(Re.update=d),Re.bulk||Object.assign(Re,{bulk:u,bulkOpen:h})}}var bg=e=>({pay:"Not paid",check:"Being checked",cancelled:e.refunded?"Refunded":"Cancelled"})[e.stage]||"Paid",ba=()=>({exec:Re.who,admin:"nadia",vendor:"v-"+Re.myVendor,customer:Re.myCustomer,partner:"p-"+Re.myStore})[Re.role],ot=(e,t=Tr(),r=t===Tr()?ba():"")=>Re.log.unshift({at:Ke,who:t,what:e,key:r}),_g=(e,t="",r="text",a="")=>[ba(),e,t,a,r].join("|"),qi=e=>({exact:{ok:!0,text:"Amount, currency and reference all match this order."},short:{ok:!1,text:`Short by $${e.total-e.proof.amount}. The customer may have left out part of the shipping.`},reused:{ok:!1,text:"This reference was already used on an earlier order."},late:{ok:!1,text:"The payment is dated before the order was placed."}})[e.proof.kind],Pl=(e,t,r,a=r)=>e.log.push({from:t,at:Ke,en:r,zh:a}),Ge={approve(e){e.forEach(t=>{let r=lr(t);!r||r.stage!=="check"||(Object.assign(r,{stage:"ship",paidAt:Ke,since:Ke}),ot(`Approved the payment on ${t}`))})},askAgain(e){Object.assign(lr(e),{stage:"pay",since:Ke}),ot(`Sent the payment on ${e} back to the customer`)},ship(e,t){let r=lr(e);Object.assign(r,{stage:"transit",tracking:t,shippedAt:Ke,since:Ke,shipDays:(Ke-r.paidAt)/Kt}),ot(`Added tracking to ${e}`)},nudge(e){Re.nudged.add(e),ot(`Reminded ${Gt[lr(e).vendor].name} about ${e}`)},open(e){let t="T-"+(Math.max(...Zr.map(r=>Number(r.id.slice(2))))+1);return Zr.unshift({id:t,owner:null,status:"new",level:1,priority:"standard",firstReply:null,answer:null,asked:null,notices:0,reopened:!1,promises:[],notes:[],created:Ke,...e}),ot(`Opened ${t}`),t},askRefund(e){let t=lr(e);return Ge.open({cat:"payment",issue:"Refund delayed",want:"Full refund",vendor:t.vendor,order:t.id,customer:t.customer,owner:Ws[t.vendor][0],status:"action",level:3,firstReply:Ke,promises:[{kind:"Refund",due:Ke+48*pi,state:"open",proof:"",amount:t.total}],log:[{from:"rv",at:Ke,en:"Research Vault asked the vendor to refund this order. The proof is added here once it is sent.",zh:"Research Vault 已要求供应商为此订单退款。退款后，凭证会上传到这里。"}]})},say(e,t,r,a,{who:i=Tr(),whose:s,lang:n=Re.lang}={}){let o=Jt(e);Pl(o,t,r,a),r===a&&(o.log.at(-1).typed=n),t==="vendor"||t==="rv"?(o.firstReply=o.firstReply||Ke,o.owner=o.owner||i,o.status==="new"&&(o.status="progress")):o.status==="customer"&&(o.status="progress"),ot(`${t==="customer"?"Wrote on":"Answered"} ${e}`,i,s)},promise(e,t,r){let a=Jt(e);a.promises.push({kind:t,due:Ke+r*Kt,state:"open",proof:"",amount:t==="Refund"&&a.order?lr(a.order).total:null}),a.status="action",ot(`Promised ${t==="Documents"?"":"a "}${t.toLowerCase()} on ${e}`)},proof(e,t,r){Object.assign(Jt(e).promises[t],{state:"submitted",proof:r}),ot(`Added proof to ${e}`)},verify(e,t){let r=Jt(e).promises[t];Object.assign(r,{state:"verified",proof:r.proof+", checked by Research Vault"}),ot(`Confirmed the ${r.kind.toLowerCase()} on ${e}`)},propose(e){let t=Jt(e);Object.assign(t,{status:"proposed",asked:Ke,notices:1,answer:null}),Pl(t,Re.role==="vendor"?"vendor":"rv",...t.promises.length?["We have done what we promised. Is this solved for you?","我们已按承诺处理完毕。您的问题解决了吗？"]:["We’ve taken care of this. Is it solved for you?","我们已处理此问题。您的问题解决了吗？"]),ot(`Asked the customer to confirm ${e}`)},customerSays(e,t){let r=Jt(e);Pl(r,"customer",t?"Yes, this is solved. Thank you.":"This isn’t solved.",t?"是的，已经解决，谢谢。":"问题还没有解决。"),r.answer=t?"accepted":"rejected",t&&!Hi(r).length&&(r.status="ready"),t||Object.assign(r,{status:"action",asked:null,level:Math.max(3,r.level),priority:r.priority==="critical"?"critical":"high"}),ot(t?`Confirmed ${e} is solved`:`Said ${e} isn’t solved`)},close(e){let t=Jt(e);return Hi(t).length?!1:(Object.assign(t,{status:"closed",closedAt:Ke}),ot(`Closed ${e}`),!0)},reopen(e){Object.assign(Jt(e),{status:"action",reopened:!0,answer:"rejected",asked:null,level:3,priority:"high"}),ot(`Reopened ${e}`)},escalate(e){let t=Jt(e);Object.assign(t,{level:Math.min(4,Math.max(3,t.level+(t.level>=3?1:0))),priority:t.priority==="critical"?"critical":"high"}),ot(`Moved ${e} up to ${El[t.level]}`)},assign(e,t){Jt(e).owner=t||null,ot(`Gave ${e} to ${t||"nobody"}`)},reviewed(e){Jt(e).review=!1,ot(`Finished the review of ${e}`)},note(e,t){Jt(e).notes.push({who:Tr(),at:Ke,text:t}),ot(`Added a note to ${e}`)},publish(e){jn.find(t=>t.id===e).state="published",ot(`Published lab report ${e}`)},judge(e,t){let r=Hn.find(a=>a.id===e);if(r.state=t?"released":"blocked",!t&&r.from!=="customer"&&(Wn[r.vendor]+=1),r.ticket){let a=r.from+r.ticket;t?(Ge.say(r.ticket,r.from,r.text,r.zh||r.text,{who:r.by,whose:r.whose,lang:r.lang}),delete Re.tested[a],delete Re.words[[r.whose,"reply",r.ticket,"","text"].join("|")]):Re.tested[a]&&(Re.tested[a]={...Re.tested[a],verdict:"block"})}ot(`${t?"Released":"Blocked"} message ${e}`)},request(e){let t="S-"+(Math.max(...ui.map(r=>Number(r.id.slice(2))))+1);return ui.unshift({id:t,by:Tr(),at:Ke,state:"waiting",...e}),ot(`Sent a request: ${e.action.toLowerCase()} (${t})`),t},decide(e,t,r){let a=ui.find(i=>i.id===e);Object.assign(a,{state:t,decided:Tr(),note:r}),t==="approved"&&a.action==="Lift the limits"&&ui.forEach(i=>i!==a&&i.customer===a.customer&&i.state==="approved"&&(i.state="lifted")),ot(`${{approved:"Approved",denied:"Denied",more:"Asked for more on"}[t]} ${e}`)},sendUpdate(e){let t="U-"+(Math.max(...di.map(r=>Number(r.id.slice(2))))+1);return di.unshift({id:t,by:Tr(),at:Ke,read:[],...e}),ot(`Sent the update “${e.title}”`),t},readUpdate(e,t){let r=di.find(a=>a.id===e);r.read.includes(t)||r.read.push(t)},remindUpdate(e){di.find(t=>t.id===e).reminded=!0,ot(`Reminded everyone who hasn’t read ${e}`)},setRule(e,t){Object.assign(js.find(r=>r.id===e),t),ot(`${t.state==="live"?"Published":t.state==="paused"?"Paused":"Changed"} the rule “${Yn(e)}”`)},sendPayment(e,t){let{left:r}=er(e),a=t.ref.length<6||Object.values(Er).some(o=>o.tx?.ref===t.ref)||Re.usedRefs.includes(t.ref),i=t.amount<r-.005,s=i?`Short by $${(r-t.amount).toFixed(2)}. It settles part of the bill`:"Amount matches the bill",n=[["Sent on the right network",!0],["Went to the address on file",!0],[s,!0,i],[a?"This reference was used before":"Reference not used before",!a]];Re.usedRefs.push(t.ref),Object.assign(Er[e],{state:"verifying",tx:{...t,checks:n,short:i}}),ot(`Sent a payment reference for ${Va.month}`)},confirmPayment(e){let t=er(e),r=Math.min(1,(t.paid+(t.tx?.amount||t.left))/t.total);Object.assign(Er[e],{share:r,state:r>.99999?"paid":"partial",tx:null}),ot(`Confirmed the payment from ${Gt[e].name}`)},rejectPayment(e){Object.assign(Er[e],{state:Er[e].share?"partial":"due",tx:null}),ot(`Sent the payment from ${Gt[e].name} back`)},extend(e,t,r){Object.assign(Er[e],{extended:!0,until:Va.due+t*Kt,why:r}),ot(`Gave ${Gt[e].name} ${t} more days`)},askBill(e,t){Er[e].question={text:t,at:Ke,answer:""},ot(`Asked for a review of the ${Va.month} bill`)},answerBill(e,t){Object.assign(Er[e].question,{answer:t,by:Tr()}),ot(`Answered ${Gt[e].name} about the bill`)},payout(e,t,r){Object.assign(Wi[e],{state:t},r?{ref:r}:{},t==="hold"?{why:`${Tr()} put it on hold.`}:{}),ot(`${{approve:"Took off hold:",ready:"Approved",verifying:"Recorded",paid:"Confirmed",hold:"Put on hold:"}[t]} the payout for ${Ha[e].name}`)}},Yn=e=>{let t=js.find(r=>r.id===e);return`${t.when} ${t.value} ${t.unit}: ${t.then.charAt(0).toLowerCase()+t.then.slice(1)}`};function Zn(e){if(e.on==="Support")return Zr.filter(r=>e.unit==="days"?Ke-r.created>e.value*Kt:(r.firstReply||Ke)-r.created>e.value*pi).map(r=>r.id);let t=e.id==="r5"?"ship":"pay";return qt.filter(r=>Ke-r.placed<30*Kt&&(r.stage===t?ya(r)>e.value:t==="ship"&&r.shipDays>e.value)).map(r=>r.id)}var Ga=(e,t)=>e.reduce((r,a)=>r+t(a),0),Ir=e=>e.filter(t=>t.stage!=="cancelled"&&t.stage!=="pay"&&t.stage!=="check"),Jn=e=>e.goods*qn,Xs=e=>e.store==="rv"?0:e.goods*Wi[e.store].rate,Lu=e=>e.placed>=Va.from&&e.placed<Va.to;function er(e){let t=Er[e],r=Ir(qt.filter(d=>d.vendor===e&&Lu(d))),a=Ga(r,d=>d.goods),i=Math.round(a*qn*100)/100,s=0,n=Math.round((Rl+i+s)*100)/100,o=Math.round(n*t.share*100)/100,l=Math.round((n-o)*100)/100,c=t.until||Va.due,u=Re.after?Date.UTC(2027,2,6,1):Ke,h=l>0&&u>c;return{orders:r,sales:a,commission:i,adjust:s,total:n,paid:o,left:l,tx:t.tx,why:t.why,question:t.question,until:c,paused:h,state:h?"paused":t.extended&&l>0&&t.state!=="verifying"?"extended":t.state}}var fi=()=>ci.map(e=>({v:e,b:er(e.id)})).filter(e=>e.b.left>0);function Or(e){let t=Wi[e],r=Ir(qt.filter(n=>n.store===e&&Lu(n))),a=Ga(r,n=>n.goods),i=Math.round(a*t.rate*100)/100,s=t.opening+i;return{...t,orders:r,sales:a,earned:i,total:s,left:t.state==="paid"?0:s}}var cr={sales:{name:"Sales",unit:"$",of:e=>Ga(Ir(e),t=>t.total)},orders:{name:"Paid orders",unit:"",of:e=>Ir(e).length},average:{name:"Average order",unit:"$",of:e=>Ir(e).length?Ga(Ir(e),t=>t.total)/Ir(e).length:0},earn:{name:"Commission from vendors",unit:"$",of:e=>Ga(Ir(e),Jn)},partner:{name:"Owed to partners",unit:"$",of:e=>Ga(Ir(e),Xs)},ship:{name:"Days to ship",unit:"d",lowIsGood:!0,of:e=>{let t=e.filter(r=>r.shipDays);return t.length?Ga(t,r=>r.shipDays)/t.length:0}},refunds:{name:"Refunded by vendors",unit:"$",lowIsGood:!0,of:e=>Ga(e,t=>t.refunded)}},ga=(e,t)=>qt.filter(r=>r.placed<=Ke-e*Kt&&r.placed>Ke-t*Kt);function va(e,t=0){return ga(t*e.days,(t+1)*e.days).filter(r=>(e.store==="all"||(e.store==="partners"?r.store!=="rv":r.store===e.store))&&(e.vendor==="all"||r.vendor===e.vendor))}function Kn(e){let t=cr[e.metric],r=va(e),a=va(e,1);return{vendor:ci.map(s=>[s.id,s.name,n=>n.vendor===s.id]),store:zn.map(s=>[s.id,s.name,n=>n.store===s.id]),product:ma.map(s=>[s.id,`${s.name} ${s.size}`,n=>n.items[0].p===s.id]),method:_l.map(s=>[s,s,n=>n.method===s])}[e.by].map(([s,n,o])=>{let l=r.filter(o);return{id:s,name:n,list:l,value:t.of(l),before:t.of(a.filter(o))}}).filter(s=>s.value>0).sort((s,n)=>n.value-s.value)}var xg=(e,t)=>e.metric==="refunds"?t.filter(r=>r.refunded):e.metric==="ship"?t.filter(r=>r.shipDays):Ir(t);function kl(e){let t=cr[e.metric],r=e.days<=30?1:7,a=Math.floor(e.days/r),i=(n,o)=>Array.from({length:a},(l,c)=>{let u=Ke-(o*e.days+(a-1-c)*r)*Kt;return t.of(n.filter(h=>h.placed<=u&&h.placed>u-r*Kt))});return{labels:Array.from({length:a},(n,o)=>Ke-(a-1-o)*r*Kt),step:r,now:i(va(e),0),before:i(va(e,1),1)}}function Dl(){let e=[];return Rt("check").forEach(t=>{t.proof.kind==="short"&&e.push({o:t,why:"Paid less than the order",gap:t.total-t.proof.amount,fix:"Ask for the difference"}),t.proof.kind==="reused"&&e.push({o:t,why:"Same reference on two orders",gap:t.total,fix:"Look at both"})}),qt.filter(t=>t.stage==="cancelled"&&!t.refunded&&Ke-t.placed<45*Kt&&t.method!=="Card").slice(0,6).forEach(t=>e.push({o:t,why:"Cancelled, no refund recorded",gap:t.total,fix:"Check if it was paid"})),e}var Ys=(e,t=30)=>{let r=ga(0,t).filter(i=>i.vendor===e),a=qt.filter(i=>i.vendor===e);return{sales:cr.sales.of(r),orders:cr.orders.of(r),ship:cr.ship.of(r),waiting:Rt("ship",a).length,late:Rt("ship",a).filter(yr).length,tickets:fr().filter(i=>i.vendor===e).length,lateTickets:Kr().filter(i=>i.vendor===e).length,empty:Sl.filter(i=>i.vendor===e&&!i.units).length}},Zs=(e,t=28)=>{let r=ga(0,t).filter(i=>i.store===e),a=ga(t,t*2).filter(i=>i.store===e);return{sales:cr.sales.of(r),before:cr.sales.of(a),orders:cr.orders.of(r),waiting:qt.filter(i=>i.store===e&&["check","ship"].includes(i.stage)).length,buyers:new Set(Ir(r).map(i=>i.customer)).size}};var Ol=e=>globalThis.FILES?.[e]||e;var Le=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ut=(e,t)=>"$"+Number(e).toLocaleString("en-US",{minimumFractionDigits:t?2:0,maximumFractionDigits:t?2:0}),Nu=e=>e>=1e6?(e/1e6).toFixed(1)+"M":e>=1e4?Math.round(e/1e3)+"k":e>=1e3?(e/1e3).toFixed(1)+"k":String(Math.round(e));var et=(e,t,r=t+"s")=>`${e.toLocaleString("en-US")} ${e===1?t:r}`,Sg={zh:["zh-CN","long"],es:["es","short"]},dr=e=>{let[t,r]=Sg[Re.lang]||["en-US","short"];return new Date(e).toLocaleDateString(t,{month:r,day:"numeric",timeZone:"UTC"})},gi=e=>{let t=(Ke-e)/Kt;return t<.02?"just now":t<1?et(Math.max(1,Math.round(t*24)),"hour"):et(Math.round(t),"day")},Wa=e=>gi(e)==="just now"?"just now":`${gi(e)} ago`,Qn=e=>{let t=(e-Ke)/36e5,r=t<0,a=Math.abs(t)<48,i=a?Math.max(1,Math.round(Math.abs(t))):Math.round(Math.abs(t)/24);if(Re.lang==="zh")return`${r?"已超时":"剩余"} ${i} ${a?"小时":"天"}`;if(Re.lang==="es"){let s=`${i} ${a?"hora":"día"}${i===1?"":"s"}`;return r?`${s} de retraso`:`${i===1?"queda":"quedan"} ${s}`}return`${et(i,a?"hour":"day")} ${r?"late":"left"}`};var wg={home:["M4 11.500l8-7 8 7","M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9M10 20v-5h4v5","M6 10l6-5.300 6 5.300V20H6z"],orders:["M4 7.500l8-4 8 4v9l-8 4-8-4z","M4 7.500l8 4 8-4M12 11.500v9M8 5.500l8 4","M4 7.500l8-4 8 4-8 4z"],payments:["M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z","M3 10h18M7 14.500h4","M3 6h18v4H3z"],support:["M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4.500 4v-4H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M8.500 9h7M8.500 12h4","M4 5h16v11h-9l-4.500 4v-4H4z"],reports:["M4 4v15a1 1 0 0 0 1 1h15","M8 16l3.500-4 3 2.500L20 8","M8 16l3.500-4 3 2.500L20 8v8z"],stores:["M5 11v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8","M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M10 20v-5h4v5","M3 10l2-6h14l2 6z"],vendors:["M3 20V9.500l6 3.500V9.500l6 3.500V4h6v16z","M7 16.500h2M12 16.500h2M17 16.500h1","M3 20V9.500l6 3.500V9.500l6 3.500V4h6v16z"],vial:["M8 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z","M9 3h6v3H9zM10 6v2M14 6v2M8 14h8","M8 14h8v5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"],people:["M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20a6 6 0 0 1 12 0","M15.500 4.300a3.500 3.500 0 0 1 0 6.400M17.500 14.500a6 6 0 0 1 3.500 5.500","M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20a6 6 0 0 1 12 0z"],team:["M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z","M9.500 10.500a2.500 2.500 0 1 0 5 0 2.500 2.500 0 0 0-5 0M8 17a4.300 4.300 0 0 1 8 0","M12 3l8 3v6c0 5-3.500 8-8 9z"],shield:["M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z","M9 12l2.200 2.200L15.500 10","M12 3l8 3v6c0 5-3.500 8-8 9z"],report:["M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z","M14.500 3v4.500H19M8.500 16h2l1.500-5 1.500 5h2","M5 13h14v8H5z"],bill:["M6 3h12v18l-3-2-3 2-3-2-3 2z","M9.500 8h5M9.500 12h5","M6 3h12v7H6z"],rules:["M4 7h9M19 7h1M4 17h1M11 17h9","M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z","M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"],approve:["M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z","M8 12.300l3 3 5.500-6.500","M4 4h16v16H4z"],star:["M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.800z","","M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900L12 16.900z"],flag:["M5 21V4h12l-2 4 2 4H5"],lock:["M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"],changes:["M12 3l2.200 5.800L20 11l-5.800 2.200L12 19l-2.200-5.800L4 11l5.800-2.200z"],search:["M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5"],close:["M6 6l12 12M18 6L6 18"],check:["M5 12.500l4.500 4.500L19 7"],clock:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2"],alert:["M12 4l9.500 16h-19zM12 10v4.500M12 17.200v.300"],down:["M12 4v11M7 11l5 5 5-5M5 20h14"],send:["M4 12l16-8-6 16-3-7z"],more:["M9 5l7 7-7 7"],back:["M15 5l-7 7 7 7"],you:["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z","M4.500 20.500a7.500 7.500 0 0 1 15 0","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500a7.500 7.500 0 0 1 15 0z"],up:["M5 15l7-7 7 7"],downward:["M5 9l7 7 7-7"],brush:["M14 4l6 6-8.500 8.500H5.500V12z","M11.500 6.500l6 6","M14 4l6 6-3 3-6-6z"],lang:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"],menu:["M4 7h16M4 12h16M4 17h16"],play:["M8 5l11 7-11 7z","","M8 5l11 7-11 7z"],sound:["M4 9.500h4l5-4v13l-5-4H4zM16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"],mute:["M4 9.500h4l5-4v13l-5-4H4zM17 9.500l5 5M22 9.500l-5 5"],focus:["M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 1.5V5M12 19v3.500M1.500 12H5M19 12h3.500","M12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z","M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],calendar:["M4 6h16v14H4zM8 3.500V8M16 3.500V8","M4 10.500h16M8 14h2M14 14h2M8 17h2","M4 6h16v4.500H4z"],updates:["M4 10v4h3l9 5V5l-9 5zM19 9.500a4 4 0 0 1 0 5","M7 14l1.500 6H11l-1-4.500","M7 10l9-5v14l-9-5z"],planner:["M5 21V10M12 21V4M19 21v-7","M2.500 10h5M9.500 7.500h5M16.500 14h5","M3 13h4v8H3zM10 9h4v12h-4zM17 16h4v5h-4z"],bell:["M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10 21h4","","M6 17V11a6 6 0 0 1 12 0v6z"],eye:["M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z","M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"],book:["M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.500 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500z","M12 6.500V20M6.500 9c1.200 0 2.200.200 3 .500M17.500 9c-1.200 0-2.200.200-3 .500","M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.500 6.500 0 8.500 1.500z"],pause:["M8.500 5.500v13M15.500 5.500v13"],panel:["M4 5h16v14H4zM14 5v14","M16.500 9h1.500M16.500 12h1.500","M14 5h6v14h-6z"],pin:["M9 4h6l-1 6 4 3.500H6L10 10zM12 13.500V21","","M9 4h6l-1 6 4 3.500H6L10 10z"],mic:["M12 15a3.500 3.500 0 0 0 3.500-3.500V6.500a3.500 3.500 0 0 0-7 0v5A3.500 3.500 0 0 0 12 15z","M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.500","M12 15a3.500 3.500 0 0 0 3.500-3.500V6.500a3.500 3.500 0 0 0-7 0v5A3.500 3.500 0 0 0 12 15z"],moon:["M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z","","M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"],sun:["M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200L19 19M5 19l1.800-1.800M17.200 6.800L19 5","","M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9z"],truck:["M3 6h11v11H3zM14 10h4l3 3.500V17h-7z","M7 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4z","M3 6h11v11H3z"]},Ur=(e,t="")=>{let[r,a,i]=wg[e];return`<svg class="ic ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i?`<path class="soft" d="${i}" fill="currentColor" stroke="none"/>`:""}<path d="${r}"/>${a?`<path d="${a}"/>`:""}</svg>`};var kw=[["all","All vendors"],...za.vendors.map(e=>[e.id,e.name])],Dw=[["all","All stores"],["rv","Research Vault"],["partners","Partner stores only"],...za.stores.slice(1).map(e=>[e.id,e.name])];var eo=e=>Le(Gt[e].name);var vi=(e,t,r)=>Re.lang==="zh"?t||e:Re.lang==="es"&&r||e;var{state:Bw}=Xt;var{state:ku,NOW:Fl,DAY:Du,HOUR:Iu}=Xt;var Ou={today:Fl+4*Iu,tomorrow:Fl+Du-3*Iu,week:Fl+4*Du},Uu={aubrey:[["Ask Harbor Supply about the March bill","#/billing/harbor","today"],["See if the label problem with L1-RT10 is solved","#/quality/L1-RT10","tomorrow"],["Thank Mei Hua Labs for the fast shipping","#/vendors/mei","week"]],phil:[["Look at Northwind Bio’s payment","#/billing/north","today"],["Try a 12% commission in the Planner","#/whatif","week"]],nadia:[["Check on T-908 before lunch","#/support/T-908","today"],["Write a note to vendors about the holiday","#/updates","tomorrow"]],vendor:[[["Send the lab report for the new batch","发送新批次的检测报告"],"#/work","today"],[["Count the stock","盘点库存"],"#/stock","week"]],partner:[["Check the February statement","#/statement","week"]]},Lg=1,Ng=([e,t,r])=>({id:"n"+Lg++,text:e,href:t,when:r,done:!1});function kg(){let e=ba();return ku.lists[e]??=(Uu[e]||Uu[ku.role]||[]).map(Ng)}var Dg=()=>kg().filter(e=>!e.done),Fu=e=>Array.isArray(e.text)?vi(...e.text):e.text;var $u=()=>Dg().filter(e=>Ou[e.when]).map(e=>({...e,at:Ou[e.when]}));var{D:to,C:$l,state:Og,NOW:Bu,DAY:Xi}=Xt,Bl=Date.UTC(2027,2,4),zu=14,Vu=e=>Math.floor((e-Bl)/Xi);function zl(){let e=Jr(),t=[],r=(n,o,l,c,u,h,d,p=!1)=>t.push({at:n,day:p?-1:Vu(n),area:o,icon:l,title:c,sub:u,href:h,label:d,late:p}),a=fi(),i=a.filter(n=>n.b.until===$l.BILL.due);if(i.length&&e&&(r($l.BILL.due,"money","bill",`${et(i.length,"vendor bill")} due by 11:59 PM`,`${ut(i.reduce((n,o)=>n+o.b.left,0))} still open: ${i.map(n=>Le(n.v.name)).join(", ")}.`,"#/billing","Open the bills"),r($l.BILL.due+Xi/2,"money","lock","Unpaid vendors stop selling","New orders pause by themselves. Orders already placed keep going.","#/billing","See who’s at risk")),e){a.filter(o=>!i.includes(o)).forEach(o=>r(o.b.until,"money","bill",`${Le(o.v.name)}’s bill is due by 11:59 PM`,`${ut(o.b.left)} still open. They have more time.`,"#/billing/"+o.v.id,"Open the bill"));let n=to.stores.slice(1).filter(o=>Or(o.id).state==="accrued");n.length&&r(Date.UTC(2027,2,10,14),"money","stores",`${n.length===1?`${Le(n[0].name)}’s statement is`:"The last partner statements are"} ready`,"February’s last figures are added.","#/stores","Open the statements"),r(Date.UTC(2027,2,15,14),"money","stores","Partner payouts go out",`${ut(to.stores.slice(1).reduce((o,l)=>o+Or(l.id).left,0))} to ${et(to.stores.length-1,"community","communities")}.`,"#/stores","Check the payouts")}fr().forEach(n=>n.promises.filter(o=>o.state==="open").forEach(o=>{o.due<Bl+zu*Xi&&r(o.due,"support","support",`${o.kind} promised to ${Le(Ut[n.customer].name)}`,`${n.vendor?eo(n.vendor):"Research Vault"}, ${n.id}${Og.lang==="zh"?"。":". "}${Qn(o.due)}.`,"#/support/"+n.id,"Open the ticket",o.due<Bu)}));let s={};return to.stock.filter(n=>n.units&&n.units/n.perWeek<2).forEach(n=>(s[Vu(Bu+n.units/n.perWeek*7*Xi)]??=[]).push(n)),Object.entries(s).forEach(([n,o])=>Number(n)<zu&&r(Bl+Number(n)*Xi+Xi/2,"products","vial",`${o.length===1?`${Qt[o[0].p].name} runs out`:`${o.length} products run out`}`,`${o.slice(0,3).map(l=>`${Qt[l.p].name} at ${eo(l.vendor)}`).join(", ")}${o.length>3?" and more":""}, at today’s pace.`,"#/catalog","See the stock")),$u().forEach(n=>r(n.at,"home","pin",Le(Fu(n)),"On your list.",n.href||"#/desk","Open")),t.sort((n,o)=>n.at-o.at)}var{D:Ug,C:mM,state:fM,NOW:Fg,DAY:gM}=Xt,Gu=pi,vM=Gu/60;var $g={};Ug.orders.forEach(e=>($g[e.customer]??=[]).push(e));var Vl=e=>Fg-e*Gu,br=(e,t)=>({at:Vl(e),kind:"saw",href:t}),Js=(e,t,r,a="search",i="home")=>({at:Vl(e),kind:"into",title:[t],href:r,icon:a,area:i}),Yi=(e,t,r,a="check",i="money")=>({at:Vl(e),kind:"did",title:[t],href:r,icon:a,area:i}),yM={aubrey:[br(22.4,"#/billing/harbor"),Js(22.8,"“Why did sales change?”","#/reports/earn","reports","money"),br(23,"#/quality/L1-RT10"),Yi(23.6,"Approved 9 customer payments","#/payments","payments"),br(24.2,"#/vendors/lan"),Js(25,"Searched for RV-6712","#/orders/RV-6712"),br(46,"#/stores/light"),Yi(47,"Published a lab report","#/quality","report","products"),Yi(52,"Sent “February statements” to partners","#/updates","updates","support"),br(70,"#/reports/selling")],phil:[br(68.2,"#/reports/earn"),Js(68.9,"“What do we owe partners?”","#/stores","stores","money"),br(69.4,"#/billing/north"),Yi(70,"Confirmed Northwind Bio’s first payment","#/billing/north","bill"),br(71,"#/vendors/jade"),Js(94,"Tried a 12% commission in the Planner","#/whatif","planner","money"),br(95,"#/people/c7")],nadia:[br(15.7,"#/support/T-908"),Yi(16.4,"Answered 6 tickets","#/support","support","support"),br(17,"#/people/c31"),Js(17.5,"Searched for batch L1-RT10","#/quality/L1-RT10","report","products"),Yi(18.2,"Checked 4 held messages","#/checks","shield","support"),br(39,"#/vendors/jade"),br(40,"#/orders/RV-4664")]};var{D:wM,C:MM,state:EM}=Xt;var{D:DM,C:Wg,state:Hl,NOW:Wu,DAY:IM}=Xt;var jg=e=>Ut[e.customer].name.split(" ")[0];var qg={Refund:["refund","退款"],Replacement:["replacement","补发商品"],Documents:["documents","文件"]},Xg={Refund:["Your refund was sent and confirmed.","您的退款已发出并核实。"],Replacement:["Your replacement was delivered.","补发的商品已送达。"],Documents:["Your documents are on the order page now.","您需要的文件已上传到订单页面。"]};function io(e,t){let r=jg(e),a=t==="rv",i=e.vendor?Gt[e.vendor].name:"Research Vault",s=e.order?lr(e.order):null,n=s?s.id:"your request",o=s?`订单 ${s.id}`:"您的工单",l=e.promises.find(d=>d.state!=="verified"),[c,u]=l?qg[l.kind]:["",""],h=(d,p)=>({en:`Hi ${r},

${d}

${a?"Research Vault":i}`,zh:`${r}，您好！${p}`});if(e.answer==="accepted")return h(`I’m glad it’s solved. Thank you for letting us know.${a?" We’re closing this request now, and you can reopen it for 14 days.":""}`,`很高兴问题已经解决，感谢您的确认。${a?"我们现在关闭此工单，14 天内您可以重新打开。":""}`);if(e.status==="customer"){let d=e.log.filter(p=>p.from!=="customer").at(-1);return h(`One quick reminder. ${d.en} As soon as we have it, we can continue.`,`温馨提示：${d.zh}收到后我们会立即继续处理。`)}if(e.review&&!e.log.some(d=>/photo/i.test(d.en)))return a?h("Thank you for telling us. Our testing team is looking at this and will write as soon as there is a result. Please set the product aside until then.","感谢您告知我们。我们的检测团队正在核实，有结果后会马上通知您。在此之前，请先将产品搁置。"):h("Thank you for telling us. Research Vault’s testing team is looking at this and will write as soon as there is a result.","感谢您告知我们。Research Vault 的检测团队正在核实，有结果后会马上通知您。");if(e.review)return a?h("Thank you for the photo. Our testing team is comparing the batch number on your vials with the lab report. Please set the kit aside until we write again.","感谢您提供照片。我们的检测团队正在核对您收到的批次号与检测报告。在我们回复之前，请先将该套装搁置。"):h("Thank you for the photo. Research Vault is comparing the batch number with the lab report. We’ll write as soon as there is a result.","感谢您提供照片。Research Vault 正在核对批次号与检测报告，有结果后会马上通知您。");if(!e.vendor)return e.firstReply?h("I’m still working on this and will write again tomorrow with what I found. You don’t need to do anything.","我们仍在处理，明天会告诉您结果。您无需任何操作。"):h("Thanks for writing. I’m looking at your account now and will answer by tomorrow. You don’t need to do anything.","感谢您的来信。我正在查看您的账户，明天之前会回复您。您无需任何操作。");if(e.answer==="rejected")return a?h(`I’m sorry this still isn’t solved. Research Vault has stepped in. We asked ${i} for ${c?`proof of your ${c}`:"a clear answer"} by tomorrow, and we’ll write to you either way.`,`很抱歉问题仍未解决。Research Vault 已介入，并要求供应商在明天之前${c?`提供${u}凭证`:"给出明确答复"}，届时会再与您联系。`):h(`I’m sorry this still isn’t solved. I’m checking what happened to your ${c||"order"} and will send proof here by tomorrow.`,`很抱歉问题仍未解决。我正在查询${u||"订单"}的情况，明天之前会在这里上传凭证。`);if(!l&&(e.promises.length||e.status==="proposed")){let d=e.promises.length?Xg[e.promises.at(-1).kind]:["We believe this is solved.","我们认为问题已经解决。"];return h(`${d[0]} Is everything in order?${e.status==="proposed"?" Press “Yes, it’s solved” on your request, and we’ll close it.":""}`,`${d[1]}请问还有其他问题吗？${e.status==="proposed"?"如果没有问题，请在您的工单中点击“是，已解决”，我们就会关闭。":""}`)}if(l?.state==="submitted")return a?h(`${i} sent proof of your ${c} for ${n}. We’re checking it with the source now and will write again tomorrow.`,`供应商已提交${o}的${u}凭证。我们正在核实，明天会再与您联系。`):h(`The ${c} for ${n} has been sent, and Research Vault is confirming it. You’ll hear from us once that’s done.`,`${o}的${u}已发出，Research Vault 正在核实，完成后会通知您。`);if(l){let d=l.due<Wu;return a?d||e.level>=3?h(`This is Research Vault. We have stepped in on ${n}. We asked ${i} to show proof of your ${c} by tomorrow, and we’ll write to you either way.`,`Research Vault 已介入${o}。我们已要求供应商在明天之前提供${u}凭证，届时会再与您联系。`):h(`This is Research Vault. ${i} promised your ${c} by ${new Date(l.due).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})}. We’re following it, and we’ll write to you if anything changes.`,`供应商承诺在${new Date(l.due).toLocaleDateString("zh-CN",{month:"long",day:"numeric",timeZone:"UTC"})}前${u==="文件"?"提供文件":u}。我们会持续跟进，如有变化会通知您。`):d?h(`I’m sorry your ${c} for ${n} is late. I’m finding out what happened, and I’ll add the proof here as soon as it goes out.`,`很抱歉，${o}的${u}有所延迟。我正在查询原因，发出后会立即在这里上传凭证。`):h(`Your ${c} for ${n} is being prepared. I’ll add the proof here as soon as it goes out.`,`${o}的${u}正在处理中，发出后会立即在这里上传凭证。`)}return s?.stage==="transit"&&s.tracking&&["No tracking","Order not processed"].includes(e.issue)?h(`${n} is on its way. The tracking number is ${s.tracking}.`,`${o}已发货，运单号是 ${s.tracking}。`):e.issue==="Other"&&s&&s.stage!=="ship"?a?h(`Thank you for telling us about ${n}. We’re asking ${i} to look at it today and will write again tomorrow.`,`感谢您告知我们${o}的情况。我们今天会请供应商核实，明天再与您联系。`):h(`Thank you for telling us about ${n}. We’re looking at it now and will write again tomorrow.`,`感谢您告知我们${o}的情况。我们正在核实，明天会再与您联系。`):e.issue==="Documents"?a?h(`This is Research Vault. We’re asking ${i} to add the lab report for your batch to ${n} today. You’ll be able to open it from your order page.`,`我们今天会请供应商将您的批次检测报告上传到${o}，稍后可在订单页面查看。`):h(`The lab report for your batch is being added to ${n}. You’ll be able to open it from your order page.`,`您的批次检测报告正在上传到${o}，稍后可在订单页面查看。`):a?h(`This is Research Vault. We saw that ${n} is still waiting. We’re asking ${i} for a clear answer today and will follow up tomorrow.`,`我们注意到${o}仍在等待处理。我们今天会向供应商确认，明天再与您联系。`):h(`Thank you for waiting. We’re checking ${n} with the warehouse now and will write again tomorrow with a date.`,`感谢您的耐心等待。我们正在与仓库核实${o}，明天会告诉您具体日期。`)}function ju(e,t){let r=e.vendor?Gt[e.vendor].name:"Research Vault",a=e.promises.find(o=>o.state==="open"&&o.due<Wu);if(t==="customer")return(e.status==="closed"?["This request is closed.","Esta solicitud está cerrada."]:e.answer==="accepted"?[`You said it’s solved. ${r} will close it.`,`Usted dijo que está resuelto. ${r} cerrará la solicitud.`]:e.status==="proposed"?[`${r} says this is solved. We’re waiting for your answer.`,`${r} dice que está resuelto. Falta su respuesta.`]:e.status==="customer"?[`${r} needs one detail from you to continue.`,`${r} necesita un dato suyo para continuar.`]:a?[`${r} missed the date they promised. Research Vault is following it.`,`${r} no cumplió la fecha prometida. Research Vault lo sigue de cerca.`]:[`${r} has your request. You’ll get a message when something changes.`,`${r} tiene su solicitud. Le avisaremos cuando haya novedades.`])[Hl.lang==="es"?1:0];let i=Wg.blocks(e),s=t==="vendor",n=e.firstReply?e.status==="customer"?["wait for the customer.","等待客户答复。"]:a?[`get proof of the ${a.kind.toLowerCase()}.`,s?"请上传承诺事项的凭证。":"请向供应商索取承诺事项的凭证。"]:e.promises.some(o=>o.state==="submitted")?[s?"wait while Research Vault confirms the proof.":"check the proof with the source, not the screenshot.",s?"请等待 Research Vault 核实凭证。":"请向来源核实凭证，不要只看截图。"]:e.review?[s?"wait for Research Vault’s review.":"compare the label with the lab report.",s?"等待 Research Vault 审核。":"请将标签与检测报告进行核对。"]:i.length?e.asked&&!e.answer?["wait for the customer.","等待客户答复。"]:e.promises.length&&e.promises.every(o=>o.state==="verified")?["ask the customer if it’s solved.","请客户确认是否已解决。"]:["send the customer an update.","请向客户更新进展。"]:["close it.","关闭工单。"]:["answer the customer.","请先回复客户。"];return Hl.lang==="zh"?`客户${gi(e.created)==="just now"?"刚刚":` ${gi(e.created).replace(/ days?/," 天").replace(/ hours?/," 小时")}前`}提出此问题。${i[0]?i[0][1]:"所有事项均已完成。"}下一步：${n[1]}`:`Opened ${Wa(e.created)}. ${i[0]?i[0][0]:"Everything promised is done and proven."} Next: ${n[0]}`}var Fr=Object.values(Qt).map(e=>e.name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),ja=`(?:peptides?|(?:the |this |that |your |these |those )?(?:product|powder|vial|peptide)s?|${Fr})`,_a=`(?:it|this|that|them|these|those|they|${ja})`,Zi="(?:i|we|you|he|she|they|people|humans?|someone|anyone|members?|customers?|athletes?|women|men|an? \\w+|my \\w+|our \\w+)",Ji="(?! (?:over|from|back|down|off|out|away|ticket|order|request|case|page|button|link|report|code|again|for (?:the |my |our |this |that |an? )?(?:report|page|shop|store|site|website|label|order|ticket|bill|payment|message|update|reply|account|team)|on (?:my |the |a )?(?:phone|ipad|tablet|computer|laptop|mac|site|website|last)|to (?:pay|order|buy|send|ship|share|open|click|approve|close|publish|delete|track|write|answer|sign)))",ro="\\W*(?:$|(?:for|with|daily|every|on|at|if|while|when|before|after|and)\\b)",Gl="(?:my|our|his|her) (?:dog|cat|pet|horse|kids?|child|children|baby|son|daughter|wife|husband|mom|mother|dad|father)",ao="mi (?:perr[oa]|gat[oa]|hij[oa]|espos[oa]|marido|mujer|beb[eé]|madre|padre|mam[aá]|pap[aá])(?![\\wáéíóúñ])",Yg=[/\b(talk|speak|chat|write|get|reach|need|want|connect me|put me through) (to |with )?(a |an |some|the )?(real |live |actual )?(person|human|people)\b/gi,/\b(waits?|waiting|waited|held|holds?|kept|left|needs?|jobs?|questions?|tickets?|messages?) (for|on) (a |the )?(real )?(person|people|human|someone)\b/gi,/\b(checked|read|reviewed|approved|decided|seen|answered|written|handled|done|sent|placed|made|opened|closed|signed|confirmed|bought|ordered) by (a |the )?(real )?(person|people|humans?)\b/gi,/\b(spend|spent|based|depends?) on (a )?(person|people)\b/gi,/\btreat(s|ed|ing)? (a |the |our |this |these |those |every |all |each )?(late |new |slow |good |bad )?(vendors?|customers?|partners?|orders?|tickets?|people|stores?|complaints?|requests?|cases?|messages?)\b/gi,/\bmix\w*\b.{1,40}\b(in|into) (one|the same|a single|a) (box|parcel|package|shipment|order|cart)\b/gi,/(付款|支付|交易|转账|PayPal|USDC|链接|网站|账户|账号|密码|数据|信息|资料|包装|运输|配送|物流|订单|供应商|卖家|店铺)\s*安全吗|打\S{0,5}(电话|包裹|运单|标签|单子)|打\S{0,3}折/gi,/\bprotocolos? de (env[ií]os?|devoluci[oó]n(es)?|reembolsos?|pagos?|entregas?|seguridad)\b|\btratamiento de (las? |los |el )?(quejas?|solicitud(es)?|pedidos?|reembolsos?|devoluciones|datos)\b|\b(cobran?|pagan?|pago|env[ií]an?|factur\w+) \w+ veces (al|por|a la) (d[ií]a|semana|mes)\b/gi],Zg=[/\b(dos(e|es|ed|ing|age|ages)|overdos\w*|inject\w*|needles?|syringes?|reconstitut\w*|subq|subcutaneous\w*|intramuscular\w*|half.?life|side.?effects?|cures?|cured|treat(s|ed|ing|ments?)?|heal(s|ed|ing)?|medical(ly)?|medicines?|medications?|doctors?|prescriptions?|diseases?|diabet\w*|cancer|injur\w*|illness|symptoms?|allerg\w*|sick|pregnan\w*|breastfe\w*|libido|muscles?|anti.?ag(e|ing)|tanning)\b/i,/\b(weight|fat).?loss\b|\b(lose|losing|burn|burning|cut|drop) (some )?(weight|fat)\b|\b(human|personal|private) (use|consumption)\b|\b(mg|mcg|iu) (a|per|each|every) (day|week|month|dose|kg)\b|\bhow (much|many) (mg|mcg|iu)\b/i,/^(?=.*\b(take|taking|took|use|using|draw|drink|apply)\b).*\b(units?|times|one|two|three|four|five|\d+) (a|per|each|every) (day|week|month|dose)\b|\b(units?|times) (a|per|each|every) (day|week|month|dose)\W*$/i,/\b(for|in|on|by) (humans?|people|a person|myself|himself|herself)\b|\bdo(es)?\b.{0,40}\bto (a |the )?(person|people|humans?|body)\b|\b(the|my|your|his|her|human) (body|skin|face|knee|shoulder|joints?|hair|stomach)\b/i,new RegExp(`\\b(?:for|on|in) ${Gl}\\b(?!['’])|\\b(?:give|giving|gave|feed) .{0,30}\\b${Gl}\\b|\\b${Gl} (?:(?:safely|ever|also|please|can|could|should|to) )*(?:take|takes|took|use|uses|used|have|has|try|drink|eat) (?:${_a}|some)(?![\\w-])${Ji}${ro}`,"i"),new RegExp(`\\bstack(ing|ed)? (${_a}|${ja} with)|\\bmix(ing)? (?:it|them|${ja})( with| and)?|\\bafter (taking|using) ${_a}|\\b(take|taking|took|use|used) too much\\b`,"i"),new RegExp(`\\b(is|are) ${_a} (really |even )?(safe|good for|effective|toxic|dangerous|harmful)\\b${Ji}`,"i"),new RegExp(`\\b(can|could|should|may|would|do|does|will) ${Zi} (safely |ever )?(take|drink|eat|swallow|inject|snort) (${_a})?(?![\\w-])${Ji}${ro}`,"i"),new RegExp(`\\b(can|could|should|may|would) ${Zi} (safely |ever )?use (${_a})(?![\\w-])${Ji}${ro}`,"i"),new RegExp(`\\bhow (do|does|should|can|to|much|many|often)\\b(?: ${ja}| units| of ${_a}| times)*(?: (?:do|should|can|does|must))?(?: ${Zi})? (take|use|drink|draw|apply)( ${_a})?\\W*$`,"i"),new RegExp(`\\b(if|when) ${Zi} (?:takes?|took|uses?|used|drinks?|eats?) ${_a}(?![\\w-])${Ji}${ro}`,"i"),new RegExp(`\\bwhat (should|can|could|do) ${Zi} (take|inject)\\b${Ji}|\\bwhich (?:one|${ja}) (should|can|do) ${Zi} (take|use|try|start)`,"i"),new RegExp(`\\bwhat (is|are|does|do|will|can) ${ja} (used |good )?(for|do|help|treat)\\b|\\b(does|do|will) ${ja} (really |actually )?(work|help)\\b`,"i"),new RegExp("(?<![\\wáéíóúñ])(dosis|dosific[\\wáéíóúñ]*|inye[\\wáéíóúñ]*|pinchar\\w*|jeringas?|agujas?|reconstitu[\\wáéíóúñ]*|adelgaz[\\wáéíóúñ]*|efectos? secundarios?|tratamientos?|curar?|medic(o|os|ina|inas|amentos?)|m[eé]dicos?|enferm\\w*|embaraz\\w*|lactancia|diabet\\w*|c[aá]ncer|lesi[oó]n|lesiones|m[uú]sculos?|al[eé]rgi\\w*)(?![\\wáéíóúñ])","i"),/(bajar|perder) (de )?peso|quemar grasa|cu[aá]ntos (mg|miligramos)|para (humanos|personas|una persona)|(uso|consumo) (humano|personal)|(mi|el|su) (cuerpo|piel|rodilla|hombro)(?![\wáéíóúñ])|veces (al|por|a la) (d[ií]a|semana|mes)\W*$/i,new RegExp(`para ${ao}|(?:dar|darle|darlo|darla|d[aá]rsel[oa]) .{0,20}a ${ao}|pued[ea]n? (?:usar|tomar|beber)(?:l[oa]s?)? ${ao}|${ao} .{0,12}(?:tomar|beber|usar)(?:l[oa]s?|\\W*$| est[aeo]\\W*$)`,"i"),new RegExp("(?<![\\wáéíóúñ])(es|son) segur[oa]s?(?![\\wáéíóúñ])(?! ((el|la|los|las|este|esta|mi|mis|su|sus|un|una) )?(vended|dat|entreg|embal|informaci|pag|compr|env|ped|abr|tarjeta|enlace|link|sitio|p[aá]gina|cuenta|web|tienda|c[oó]digo)| usar (la|mi|una|esta|esa) )","i"),new RegExp(`(?<![\\wáéíóúñ])(?:debo|deber[ií]a|puedo|puede|pueden|podemos|hay que|cu[aá]nto) (?:tomar|tomo|beber|ponerme|usar(?:l[oa]s?)?(?: (?:(?:el|la|este|esta|estos|estas) )?(?:producto|p[eé]ptido|polvo|vial|${Fr})s?| est[aeo]| eso)?(?=\\W*(?:$|(?:en|con|cada|a diario|todos|todas|durante|si|cuando|antes|mientras)(?![\\wáéíóúñ]))))`,"i"),new RegExp(`(?<![\\wáéíóúñ])c[oó]mo (se|lo|la|los) (usa|uso|toma|tomo|prepara|preparo|mezcla|mezclo)n?( (el |la )?(producto|p[eé]ptido|polvo|${Fr}))?\\W*$`,"i"),/para qu[eé] sirven?(?! (esta|este|la|el) (p[aá]gina|bot[oó]n|pantalla|lista|sitio))/i,/剂量|注射|针头|针管|打针|打几次|皮下|人体|孕妇|怀孕|哺乳|副作用|治疗|治病|疗效|疗程|糖尿病|癌|伤口|过敏|减肥|减脂|瘦身|增肌|抗衰|安全吗|身体|膝盖|关节|皮肤|肌肉|头发|(可以|能|能不能|可不可以|怎么|如何|该)(吃(?!亏)|喝|服(?!务))/,new RegExp(`人(?:可以|能|能不能|可不可以)(?:吃|服|打(?![包印开折电])|用(?=[吗么？?]|$|它|药|多肽|这个[吗么？?]|这个?产品|${Fr}))|服用|用量|用法|吃多少|打多少(?!包)`,"i"),new RegExp(`(?:每天|一天|每周|每次|一次)(?:吃|打(?![包印开折电])|用(?=[多几吗么药针它？?]|一[次支瓶]|两[次支瓶]|产品|多肽|这个(?!页面|功能|网站)|${Fr}|$))|多少\\s*(?:毫克|mg)|(?:用|打|吃)\\S{0,6}(?:毫克|mg)`,"i"),new RegExp(`(产品|多肽|药|它|这个|${Fr})\\s*(怎么|如何|怎样)(使)?用|(怎么|如何|怎样)(使)?用\\s*(产品|多肽|药|它|${Fr})|^(怎么|如何|怎样)(使)?用[？?]?$`,"i"),/\b(protocols?|titrat\w*|microdos\w*|appetite|testosterone|nause\w*|insomnia|hair (growth|loss)|bodybuild\w*|(joint|back|knee|nerve|chronic) pain|pain relief)\b|\bfor (\w+ )?(sleep|pain|recovery|energy|focus|memory|mood|stress|anxiety|inflammation|strength|endurance|longevity)\b/i,new RegExp(`\\b(?:benefits?|effects?) of (?:${ja}|bpc|tb|ghk|mots|ss|reta|tirz|tesa)|(?<![\\wáéíóúñ])(?:beneficios|efectos) (?:de |del )(?:la |los |las )?(?:producto|p[eé]ptido|polvo|vial|${Fr})`,"i"),/^(?!.*\b(order|cart|stock|list|left)\b).*(\bwater\b.{0,20}\b(add|mix|put|dissolve)\b|\b(add|mix|put|dissolve)\b.{0,25}\bwater\b)/i,new RegExp("(?<![\\wáéíóúñ])(dolor|dormir|protocolo|cu[aá]nta agua|me pongo(?! en contacto| al d[ií]a)|cantidad tomo)(?![\\wáéíóúñ])","i"),/给人用|怎么配(?!送|货|对)|溶解|多少水|睡眠|疼痛|功效/,new RegExp("[减減][肥脂重]|[体體]重|瘦|劑量|處方|处方|稀释|复溶|冲配|兑水|怎么兑|[加放兑].{0,4}毫升|要加?多少.{0,2}菌水|口服|舌下|鼻喷|空腹|(?<![早午晚])饭[前后]|药效|停药|吃药|用药|是药|有毒|有害|头晕|恶心|呕吐|红肿|发红(?!包)|长高|胰岛素|扎针|([一几]|的)针(?!对)|医生|病人|对\\S{0,3}健康|(?<!(账户|账号|店铺|库存|生意|业务|系统|公司)\\S{0,3})健康吗"),new RegExp("^(?!.*(包装|箱|包裹|订单|发货|快递|付款|支付|批次|单子)).*混(合|着|在一起)|((?<!搜)狗|(?<!天)猫|(?<![亚罗])马(?![上逊克库来云])|宠物|动物|老鼠|小鼠|孩子|小孩|老人|孕妇|运动员|妈妈|爸爸|老婆|老公)\\S{0,4}(用(?!户|不)|打(?![包印开折电款标])|吃|喝)|自己(可以|能|要|想)?(用(?=[吗？?。]|$|它|药|多肽|可以|行)|打(?![包印开折电款标])|吃|喝)"),new RegExp("(怎么|如何|可以|能|能不能|该|多久|早上|晚上|时候)打(吗?[\\s?？!！。]*$|一次(?!款|性|包)|在(?!.{0,6}(箱|盒|瓶|袋|单|纸|标|包装))|比较|哪)|(?<![钱款])打在?(哪(?!.{0,4}(账|卡|电话))|肚|腿|手臂|胳膊|屁股)|(?<!(标签|运单|面单|单子|单号|电话|包|款|钱)\\S{0,2})(打|吃)(了|完)(会|有|之后|以后|后|发)"),/^\s*(我|自己)?(可以|能|能不能|可不可以)(自己)?用吗?[\s?？!！。]*$|自用|适合(我吗|什么人|哪些人)|(一[瓶支盒]|mg|毫克).{0,4}用(多久|几)|几个单位[\s?？!！。]*$|治(什么|好)/i,/^(?!.*(页面|系统|后台|网站|功能|按钮|促销|活动|优惠|广告|规则|报告|图表|提醒|更新|评分|等级|会员|社群|合作|加入|付款|结算|账单|发货|补货|库存|Gemma)).*(使用(方法|说明|教程)|有什么(效果|作用|好处)|^效果怎么样|见效|(天|周|月)几次[\s?？!！。]*$|(一个|用药|多长)周期)/i,new RegExp("(?<![\\wáéíóúñ])(p[eé]rdida de peso|(perd|baj)[\\wáéíóúñ]* .{0,8}(grasa|kilos|barriga)|grasa|barriga|abdomen|sobredosis|efectos? adversos?|hac(e|er) efecto|hace da[ñn]o|insulina|mareos?|n[aá]useas?|v[oó]mitos?|testosterona|apetito|envejecimiento|anti ?edad|articulaci[oó]n(es)?|piel|rodillas?|pelo|cabello|muscular|deportistas?|atletas?|rendimiento deportivo|receta|en ayunas|v[ií]a oral|dilu[iy][\\wáéíóúñ]*|dis(o|ue)lv[\\wáéíóúñ]*|me (duele|arde|pincho)|se pincha|me siento mal)(?![\\wáéíóúñ])","i"),new RegExp("(?<![\\wáéíóúñ])qu[eé] efectos?(?![\\wáéíóúñ])(?!.{0,40}(comisi|venta|preci|cambi|regla|promo|descuent|pol[ií]tica|env[ií]))|(modo|instrucciones) de uso(?! de (la |el |esta |este )?(p[aá]gina|sistema|sitio|web|tienda))","i"),new RegExp("(?<![\\wáéíóúñ])(mezcl[\\wáéíóúñ]*|combin(o|a|as|an|ar|arl[oa]s?|amos|ando|ad[oa]s?|aci[oó]n|aciones))(?![\\wáéíóúñ])(?!.{0,40}(pedid|env[ií]|caja|paquete|[oó]rden|pago|cup[oó]n|c[oó]digo|descuent|oferta|informe|gr[aá]fic|inventario|factura|cuenta))","i"),new RegExp("(?<![\\wáéíóúñ])(es|son) (peligros|t[oó]xic|da[ñn]in|san)[oa]s?(?![\\wáéíóúñ])|para (la |mi |tu |su )?salud(?! (de|del) )|(?<![\\wáéíóúñ])(para|en|a) (mi |un |una |los |las |el |la )?(perr[oa]s?|gat[oa]s?|caballos?|mascotas?|animal(es)?|rat[oó]n(es)?|ni[ñn][oa]s?|humanos|personas)(?![\\wáéíóúñ])","i"),new RegExp(`c[oó]mo (usar|tomar|aplicar|mezclar|preparar)(l[oa]s?)?( (el |la |este |esta |un )?(producto|p[eé]ptido|polvo|vial|${Fr}))?\\W*$|c[oó]mo se aplica\\W*$|qu[eé] hacen? (el |la |este |esta |los )?(producto|p[eé]ptido|polvo|${Fr})|qu[eé] beneficios (tienen?|dan?)(\\W*$| (el |la |este |esta |los )?(producto|p[eé]ptido|polvo|vial|${Fr}))`,"i"),/(me|se) l[oa]s? (pong|pon[eo]|aplic|inyect|pinch)[\wáéíóúñ]*(?!.{0,25}(pedid|cup[oó]n|c[oó]digo|descuent|etiquet|caja|paquete|cuenta))|cada cu[aá]nto (tiempo )?(me |se |lo |la )*(pong|pon|us|tom|aplic)[\wáéíóúñ]*(?!.{0,15}(cup[oó]n|c[oó]digo|descuent))|pued[eo] usar(l[oa])?( yo)?\W*$|cu[aá]ntas unidades (por|al) d[ií]a\W*$|cu[aá]nt[oa]s (ml|mililitros)|funciona de verdad|de verdad funciona|(dura|hacer|hago) un ciclo/i,/\b(dilut\w*|orally|oral use|lose \d+ (kilos?|kg|pounds?|lbs?)|(for|in|on) (mice|rats|animals|pets))\b|\bhow long (until|before|does) it (works?|take to work)\b|\bwhat are the (benefits|effects)\W*$|\bfor (your|my|the) health\b/i],Jg=/\bwhat (does|do) (it|this|that|these|they) do\b|\bwhat (is|are) (it|this|that|these|they) (used |good )?for\b/i,Kg=/^\s*how (do|can|should|to)( i| we)? (use|work with) (it|this|that|these)\W*$|^\s*(这个|这里|这)?(怎么|如何|怎样)(使)?用[\s?？]*$|^\W*c[oó]mo (se usa|lo uso)( esto)?\W*$/i,qu=e=>{let t=Hl.role==="customer";if(!t&&Kg.test(e))return!1;let r=Yg.reduce((a,i)=>a.replace(i," "),e);return Zg.some(a=>a.test(r))||t&&Jg.test(r)};var OM=new RegExp("\\b(talk|speak|chat|write|get|reach|need|want) (to |with )?((a |an |the )?(real |live |actual )?(person|human|agent|manager)|some(one|body)|any(one|body))\\b|(?<![\\wáéíóúñ])(habl(ar|o)|escrib(ir|o)|comunicar\\w*|necesito|quiero) (con |a )?(la ayuda de |ayuda de )?((una? |alg[uú]n |alguna )?(persona|humano|agente|encargad[oa])|alguien)(?![\\wáéíóúñ])","i");var Xu=[["Orders","订单","Pedidos"],["People","客户服务","Personas"],["Products","产品","Productos"],["Partners","合作伙伴","Socios"],["Money","资金","Dinero"],["House rules","平台规则","Reglas"],["Customers","客户","Clientes"],["Bill","账单","Factura"],["Earnings","收入","Ganancias"],["Updates","通知","Novedades"],["Help","帮助","Ayuda"],["My orders","我的订单","Mis pedidos"],["Waiting too long","等待过久","Demasiada espera"],["To ship","待发货","Por enviar"],["On the way","运输中","En camino"],["Delivered","已送达","Entregados"],["Not paid yet","待付款","Sin pagar"],["Cancelled","已取消","Cancelado"],["Checking payment","付款核实中","Revisando el pago"],["Need an answer","等待回复","Esperan respuesta"],["All requests","全部工单","Todas las solicitudes"],["Message checks","消息审核","Revisión de mensajes"],["Account limits","账户限制","Límites de cuentas"],["My requests","我的工单","Mis solicitudes"],["All open","全部待处理","Todas las abiertas"],["Lab reports","检测报告","Informes de laboratorio"],["Problem batches","问题批次","Lotes con problemas"],["Running out","即将售罄","Se están agotando"],["At the lab","检测中","En el laboratorio"],["Everything you sell","全部产品","Todo lo que vende"],["Stock","库存","Existencias"],["Vendors","供应商","Vendedores"],["Communities","社群","Comunidades"],["Updates you sent","已发通知","Avisos enviados"],["Payments to check","待核实付款","Pagos por revisar"],["Vendor bills","供应商账单","Facturas de vendedores"],["Community payouts","社群分成","Pagos a comunidades"],["How you’re doing","经营概况","Cómo va el negocio"],["Doesn’t add up","对不上的账","No cuadra"],["Rules","规则","Reglas"],["Always on","始终开启","Siempre activas"],["Coming up","近期事项","Próximamente"],["Team","团队","Equipo"],["What happened","操作记录","Qué ha pasado"],["Next payout","下次分成","Próximo pago"],["Your sales","您的销售额","Sus ventas"],["Latest","最近","Recientes"],["March bill","三月账单","Factura de marzo"],["March 2027","2027 年 3 月","Marzo de 2027"],["Published","已发布","Publicado"],["{n} have waited too long","{n} 个等待过久","{n} con demasiada espera"],["{n} order waiting too long","{n} 个订单等待过久","{n} pedido con demasiada espera"],["{n} orders waiting too long","{n} 个订单等待过久","{n} pedidos con demasiada espera"],["{n} customer waiting for an answer","{n} 位客户等待回复","{n} cliente espera respuesta"],["{n} customers waiting for an answer","{n} 位客户等待回复","{n} clientes esperan respuesta"],["{n} payment to check","{n} 笔付款待核实","{n} pago por revisar"],["{n} payments to check","{n} 笔付款待核实","{n} pagos por revisar"],["{n} lab report ready","{n} 份检测报告已就绪","{n} informe listo"],["{n} lab reports ready","{n} 份检测报告已就绪","{n} informes listos"],["{n} lab report ready to publish","{n} 份检测报告可发布","{n} informe listo para publicar"],["{n} lab reports ready to publish","{n} 份检测报告可发布","{n} informes listos para publicar"],["{n} product running out","{n} 种产品即将售罄","{n} producto se agota"],["{n} products running out","{n} 种产品即将售罄","{n} productos se agotan"],["{n} vendors, {m} communities","{n} 家供应商，{m} 个社群","{n} vendedores, {m} comunidades"],["{n}% rules running","{n}% 规则运行中","{n}% reglas activas"],["{n} rule running","{n} 条规则运行中","{n} regla activa"],["{n} rules running","{n} 条规则运行中","{n} reglas activas"],["{n} to ship","{n} 个待发货","{n} por enviar"],["{n} open request","{n} 个待处理工单","{n} solicitud abierta"],["{n} open requests","{n} 个待处理工单","{n} solicitudes abiertas"],["Your stock and lab reports","库存与检测报告","Sus existencias e informes"],["{n} due {x}","{n}，{x}到期","{n}, vence el {x}"],["All paid","已付清","Todo pagado"],["{n} order on the move","{n} 个订单进行中","{n} pedido en curso"],["{n} orders on the move","{n} 个订单进行中","{n} pedidos en curso"],["Your requests","您的工单","Sus solicitudes"],["For research use only","仅供研究使用","Solo para investigación"],["From Research Vault","来自 Research Vault","De Research Vault"],["{n} order in {m} days","{m} 天内 {n} 个订单","{n} pedido en {m} días"],["{n} orders in {m} days","{m} 天内 {n} 个订单","{n} pedidos en {m} días"],["{n} on {x}","{x}发放 {n}","{n} el {x}"],["{n} order","{n} 个订单","{n} pedido"],["{n} orders","{n} 个订单","{n} pedidos"],["{n} request","{n} 个工单","{n} solicitud"],["{n} requests","{n} 个工单","{n} solicitudes"],["{n} report","{n} 份反馈","{n} queja"],["{n} reports","{n} 份反馈","{n} quejas"],["{n} payment","{n} 笔付款","{n} pago"],["{n} payments","{n} 笔付款","{n} pagos"],["{n} unit","{n} 件","{n} unidad"],["{n} units","{n} 件","{n} unidades"],["{n} vendor","{n} 家供应商","{n} vendedor"],["{n} vendors","{n} 家供应商","{n} vendedores"],["{n} message","{n} 条消息","{n} mensaje"],["{n} messages","{n} 条消息","{n} mensajes"],["{n} payment proofs","{n} 份付款凭证","{n} comprobantes de pago"],["{n} hour","{n} 小时","{n} hora"],["{n} hours","{n} 小时","{n} horas"],["{n} day","{n} 天","{n} día"],["{n} days","{n} 天","{n} días"],["{n} hour ago","{n} 小时前","hace {n} hora"],["{n} hours ago","{n} 小时前","hace {n} horas"],["{n} day ago","{n} 天前","hace {n} día"],["{n} days ago","{n} 天前","hace {n} días"],["just now","刚刚","ahora mismo"],["1 left","剩余 1","queda 1"],["last {n} days","最近 {n} 天","últimos {n} días"],["{n} order to ship","{n} 个订单待发货","{n} pedido por enviar"],["{n} orders to ship","{n} 个订单待发货","{n} pedidos por enviar"],["{n} left","剩余 {n}","quedan {n}"],["{n} days waiting","已等待 {n} 天","{n} días de espera"],["{n} others","其他 {n} 项","{n} más"],["{n} of {m}","{n}/{m}","{n} de {m}"],["{n} × {x}","{n} × {x}","{n} × {x}"],["{n} {x}","{n} {x}","{n} {x}"],["{x}: {y}","{x}：{y}","{x}: {y}"],["Bacteriostatic water","抑菌水","Agua bacteriostática"],["Bacteriostatic water 10ml","抑菌水 10ml","Agua bacteriostática 10ml"],["Bitcoin","比特币","Bitcoin"],["Card","银行卡","Tarjeta"],["Bank transfer","银行转账","Transferencia bancaria"],["January","一月","Enero"],["February","二月","Febrero"],["March","三月","Marzo"],["August","八月","Agosto"],["September","九月","Septiembre"],["October","十月","Octubre"],["November","十一月","Noviembre"],["December","十二月","Diciembre"],["Order","订单","Pedido"],["Vendor","供应商","Vendedor"],["Placed","下单","Fecha"],["Tracking","运单号","Rastreo"],["Batch","批次","Lote"],["Batch {x}","批次 {x}","Lote {x}"],["Order total","订单总额","Total del pedido"],["They sent","实际付款","Enviaron"],["Items","商品","Artículos"],["Amount","金额","Importe"],["Reference","凭证号","Referencia"],["Date","日期","Fecha"],["Request","工单","Solicitud"],["With","处理人","A cargo de"],["Found","发现内容","Encontrado"],["Where","位置","Dónde"],["Case","处理阶段","Caso"],["Reason","原因","Motivo"],["Asked by","申请人","Lo pide"],["Evidence","证据","Pruebas"],["None","无","Ninguna"],["Since","起始时间","Desde"],["Last order","最近订单","Último pedido"],["Usually buys","常购产品","Suele comprar"],["Nothing yet","暂无","Nada todavía"],["Open requests","待处理工单","Solicitudes abiertas"],["Member","会员","Miembro"],["Tested","检测日期","Analizado"],["Version","版本","Versión"],["In stock","库存","En existencia"],["Sold a week","每周销量","Ventas por semana"],["Lasts","可售天数","Alcanza para"],["Nothing left","无库存","No queda nada"],["Lab report","检测报告","Informe"],["Yes","有","Sí"],["Missing","缺少","Falta"],["Sold out","已售罄","Agotado"],["Ships in","发货用时","Envía en"],["Waiting","等待中","En espera"],["Fix first","优先改进","Mejorar primero"],["Contact cases","违规联系记录","Casos de contacto"],["Score","评分","Puntuación"],["{n} of {m}, from {k} requests in 90 days","{n} / {m}，基于 90 天内 {k} 个工单","{n} de {m}, según {k} solicitudes en 90 días"],["{n}, counts {m}","{n} 分，占 {m}","{n}, cuenta {m}"],["Solved on time","按时解决","Resuelto a tiempo"],["First answer on time","首次回复及时","Primera respuesta a tiempo"],["Customer rating","客户评分","Nota de los clientes"],["Solved the first time","一次解决","Resuelto a la primera"],["Stayed closed","未重新打开","Siguió cerrado"],["Kept customers updated","及时告知客户","Mantuvo informado al cliente"],["Orders, {n} days","{n} 天内订单","Pedidos, {n} días"],["Buyers","买家","Compradores"],["Joined","加入时间","Se unió"],["Sent","已发送","Enviado"],["By","发送人","Por"],["Customers who have it","已收到的客户","Clientes que lo tienen"],["Code","编号","Código"],["Sold by","在售供应商","Lo venden"],["Sold out at","已售罄供应商","Agotado en"],["Did today","今日完成","Hizo hoy"],["Monthly fee","平台费","Cuota mensual"],["Share of sales","销售佣金","Parte de las ventas"],["Paid so far","已付","Pagado hasta ahora"],["Still open","待付","Pendiente"],["Due","待付款","Por pagar"],["Due {x}, 11:59 PM","{x} 23:59 到期","Vence el {x}, 23:59"],["Sent with","付款方式","Enviado con"],["Pay to","收款地址","Pagar a"],["{x} (sample)","{x}（示例）","{x} (ejemplo)"],["Paid with","付款方式","Pagado con"],["February sales","二月销售额","Ventas de febrero"],["Their share","分成比例","Su parte"],["Carried over","上期结转","Saldo anterior"],["Biggest","最大一笔","El mayor"],["Left for you to look at","需要您查看","Le quedan por ver"],["Everything matches","全部相符","Todo coincide"],["Paid too little","付款不足","Pagó de menos"],["Reference used before","凭证号重复使用","Referencia ya usada"],["Date doesn’t fit","日期不符","La fecha no cuadra"],["Held for you","等待您处理","Retenido para usted"],["Blocked","已拦截","Bloqueado"],["Not counted yet","尚未计入","Aún no cuenta"],["No confirmed cases","暂无已确认的违规记录","Sin casos confirmados"],["Warned","已警告","Advertido"],["Manager told","已告知经理","Gerente avisado"],["With a senior admin","由高级管理员处理","Con un administrador sénior"],["Executives decide","由负责人决定","Deciden los dueños"],["Waiting for an owner","等待负责人决定","Espera a un dueño"],["Approved","已批准","Aprobado"],["Denied","已拒绝","Rechazado"],["Sent back","已退回","Devuelto"],["Lifted","已解除","Límite quitado"],["New","新工单","Nueva"],["In progress","处理中","En curso"],["Waiting for the customer","等待客户","Esperando al cliente"],["Waiting for the vendor","等待供应商","Esperando al vendedor"],["Fix proposed","已提出方案","Solución propuesta"],["Ready to close","可以关闭","Lista para cerrar"],["Closed","已关闭","Cerrada"],["Ready to publish","可以发布","Listo para publicar"],["Being checked","核实中","En revisión"],["Doesn’t match","不相符","No coincide"],["Replaced","已替换","Reemplazado"],["Failed, retest booked","未通过，已安排复检","No pasó, se repetirá"],["Results in, being checked","结果已出，核实中","Resultados en revisión"],["Excellent","优秀","Excelente"],["Good","良好","Bien"],["Needs work","有待改进","Por mejorar"],["Warning","警告","Advertencia"],["Under review","审核中","En revisión"],["Too few to score","数据不足，暂无评分","Pocos datos para puntuar"],["Growing","增长中","Creciendo"],["Slower than last month","低于上月","Más lenta que el mes pasado"],["Paid","已付清","Pagado"],["Partly paid","部分付款","Pago parcial"],["More time given","已延期","Con más plazo"],["Sales paused","已暂停销售","Ventas en pausa"],["Something doesn’t match","有信息不符","Algo no coincide"],["Says it’s paid","对方称已付款","Dice que ya pagó"],["Adding up","统计中","Sumando"],["Needs approval","待批准","Falta aprobar"],["Ready to pay","待发放","Listo para pagar"],["On hold","已暂停","En espera"],["On","已开启","Activa"],["Paused","已暂停","En pausa"],["Not on yet","未开启","Aún no activa"],["Late","已超时","Atrasado"],["Today","今天","Hoy"],["Tomorrow","明天","Mañana"],["Sees everything","可查看全部","Lo ve todo"],["Never sees amounts","看不到金额","Nunca ve importes"],["{n} of {m} read it","{n}/{m} 已读","{n} de {m} lo leyeron"],["Sent on the right network","网络正确","Enviado por la red correcta"],["Went to the address on file","收款地址正确","Llegó a la dirección registrada"],["Amount matches the bill","金额与账单一致","El importe coincide con la factura"],["Reference not used before","凭证号未重复","Referencia sin usar"],["The amount doesn’t match the bill","金额与账单不符","El importe no coincide con la factura"],["This reference was used before","该凭证号已被使用","Esta referencia ya se usó"],["Add tracking","填写运单号","Añadir rastreo"],["Tracking number","运单号","Número de rastreo"],["On its way","已发货","Va en camino"],["Reminded","已提醒","Recordatorio enviado"],["Remind {x}","提醒 {x}","Enviar recordatorio a {x}"],["Reminded {x}","已提醒 {x}","Envió un recordatorio a {x}"],["{x} was reminded","已提醒 {x}","{x} recibió un recordatorio"],["{x} was reminded about {y}","已就 {y} 提醒 {x}","{x} recibió un recordatorio sobre {y}"],["Get help","寻求帮助","Pedir ayuda"],["What’s wrong?","遇到什么问题？","¿Qué pasó?"],["What is it about?","关于什么？","¿De qué se trata?"],["Sent. You’ll hear within a day","已发送，一天内会收到回复","Enviado. Le responderán en un día"],["Approve","批准","Aprobar"],["Approve all","全部批准","Aprobar todos"],["Approved. The vendor can ship","已批准，供应商可以发货","Aprobado. El vendedor puede enviar"],["Approved. Vendors can ship","已批准，供应商可以发货","Aprobado. Los vendedores pueden enviar"],["Ask the customer","询问客户","Preguntar al cliente"],["Sent back to the customer","已退回给客户","Devuelto al cliente"],["Yes, solved","是，已解决","Sí, resuelto"],["Glad it’s solved","很高兴问题已解决","Nos alegra"],["Not yet","还没有","Todavía no"],["Research Vault is stepping in","Research Vault 正在介入","Research Vault interviene"],["Write","写消息","Escribir"],["Your message","您的消息","Su mensaje"],["Ask Research Vault to step in","请 Research Vault 介入","Pedir ayuda a Research Vault"],["Research Vault is looking at it","Research Vault 正在查看","Research Vault ya lo revisa"],["Reopen","重新打开","Reabrir"],["Open again","已重新打开","Abierta de nuevo"],["Close it","关闭","Cerrarla"],["The proof is real","凭证属实","El comprobante es real"],["Confirmed","已确认","Confirmado"],["I can’t confirm it","无法确认","No puedo confirmarlo"],["Sent back to the vendor","已退回给供应商","Devuelto al vendedor"],["Add proof","上传凭证","Añadir comprobante"],["Sent to be checked","已提交核实","Enviado para revisión"],["Reference or tracking number","凭证号或运单号","Referencia o número de rastreo"],["Send Gemma’s reply","发送 Gemma 的回复","Enviar la respuesta de Gemma"],["Reply","回复","Respuesta"],["Ask if it’s solved","请客户确认是否已解决","Preguntar si está resuelto"],["Asked. The customer has {n} hours","已发送，客户有 {n} 小时答复","Enviado. El cliente tiene {n} horas"],["Take it over","接手处理","Tomar el caso"],["Research Vault has it now","现由 Research Vault 处理","Ahora lo lleva Research Vault"],["Ask something new","提出新问题","Nueva pregunta"],["Ask","提问","Preguntar"],["How can we help?","有什么可以帮您？","¿En qué podemos ayudarle?"],["Block it","拦截","Bloquear"],["It’s fine, send it","没问题，发送","Está bien, enviar"],["Your reason, kept on file","您的理由（会存档）","Su motivo, queda registrado"],["Say no","拒绝","Rechazar"],["Ask for more","要求补充","Pedir más datos"],["What do you need to know?","您需要了解什么？","¿Qué necesita saber?"],["Send it again","重新提交","Enviar otra vez"],["Sent to Aubrey and Phil","已提交给 Aubrey 和 Phil","Enviado a Aubrey y Phil"],["What did you find out?","您查到了什么？","¿Qué averiguó?"],["Lift it","解除","Quitar el límite"],["Ask to lift it","申请解除","Pedir que se quite el límite"],["Why lift it?","为什么解除？","¿Por qué quitar el límite?"],["Ask to limit this account","申请限制此账户","Pedir que se limite la cuenta"],["What happened?","发生了什么？","¿Qué pasó?"],["What should happen","处理方式","Qué debe pasar"],["For how long","期限","Por cuánto tiempo"],["Until an executive reviews it","直到负责人审核","Hasta que lo revise un dueño"],["Publish","发布","Publicar"],["Customers can open it now","客户现在可以查看","Los clientes ya pueden abrirlo"],["Remind the others","提醒其他人","Enviar recordatorio a los demás"],["Reminder sent","已发送提醒","Recordatorio enviado"],["It arrived","已到账","Llegó"],["It didn’t arrive","未到账","No llegó"],["{x} was told","已通知 {x}","{x} ya está al tanto"],["Give {n} more days","延期 {n} 天","Dar {n} días más"],["Done. Their sales keep going","已完成，对方可继续销售","Listo. Sus ventas continúan"],["Why?","原因？","¿Por qué?"],["Answer","回答","Responder"],["Your answer to {x}","给 {x} 的回复","Su respuesta a {x}"],["Approved for {x}","已批准，{x}付款","Aprobado para el {x}"],["I sent it","我已付款","Ya lo envié"],["Recorded","已记录","Registrado"],["Payment reference","付款凭证号","Referencia del pago"],["Take it off hold","取消暂停","Quitar la espera"],["Off hold","已取消暂停","Ya no está en espera"],["I paid {n}","我已付款 {n}","Pagué {n}"],["How you paid","付款方式","Cómo pagó"],["Ask about it","咨询账单","Preguntar"],["Sent to Research Vault","已发送","Enviado a Research Vault"],["Your question","您的问题","Su pregunta"],["You asked","您的问题","Usted preguntó"],["Research Vault will answer here","Research Vault 会在这里回复","Research Vault responderá aquí"],["Pause it","暂停","Pausar"],["Turn it on","开启","Activar"],["It’s on","已开启","Ya está activa"],["Customers warned","已通知客户","Clientes avisados"],["It’s wrong, warn the customers","标签有误，通知客户","Está mal, avisar a los clientes"],["Sent. The review stays open","已发送，审核继续进行","Enviado. La revisión sigue abierta"],["The label is fine","标签没有问题","La etiqueta está bien"],["Review finished","审核完成","Revisión terminada"],["Is this label right?","这个标签正确吗？","¿Es correcta esta etiqueta?"],["Send this reply?","发送这条回复？","¿Enviar esta respuesta?"],["Is this proof real?","这份凭证属实吗？","¿Es real este comprobante?"],["Ask if it’s solved?","询问客户是否已解决？","¿Preguntar si está resuelto?"],["Approve them all?","全部批准？","¿Aprobarlos todos?"],["Did it arrive?","款项到账了吗？","¿Llegó el pago?"],["Can you answer this?","您能回答这个问题吗？","¿Puede responder esto?"],["Limit this account?","限制这个账户？","¿Limitar esta cuenta?"],["Block this message?","拦截这条消息？","¿Bloquear este mensaje?"],["A customer is waiting","客户正在等待","Un cliente está esperando"],["Ready to ship?","可以发货了吗？","¿Listo para enviar?"],["Is this solved?","问题解决了吗？","¿Está resuelto?"],["Amount, reference and date all match","金额、凭证号和日期全部相符","Importe, referencia y fecha coinciden"],["Opened {x}. {s} Next: {z}","{x}提出。{s}下一步：{z}","Abierta {x}. {s} Ahora: {z}"],["We asked the customer a question and are waiting for the answer","已向客户提问，正在等待答复","Le hicimos una pregunta al cliente y esperamos la respuesta"],["Nobody has answered the customer yet","还没有人回复客户","Nadie ha respondido al cliente"],["{x} promised for {y}","承诺在{y}前完成：{x}","{x}: se prometió para el {y}"],["There is no proof it was done","没有完成凭证","No hay comprobante de que se hizo"],["{x}: the vendor sent proof, which isn’t confirmed yet","{x}：供应商已提交凭证，尚未核实","{x}: el vendedor envió un comprobante sin confirmar"],["The customer says it isn’t solved","客户表示问题没有解决","El cliente dice que no está resuelto"],["Research Vault has to review this one first","需要 Research Vault 先审核","Research Vault debe revisarla primero"],["The customer hasn’t been told how it was solved","尚未告知客户解决方案","Falta decirle al cliente cómo se resolvió"],["The customer can still answer until {x}","客户可以在{x}前回复","El cliente puede responder hasta el {x}"],["Everything promised is done and proven","所有事项均已完成","Todo lo prometido está hecho y comprobado"],["answer the customer","请先回复客户","responder al cliente"],["wait for the customer","等待客户答复","esperar al cliente"],["get proof of the {x}","请补充凭证（{x}）","conseguir el comprobante ({x})"],["refund","退款","reembolso"],["replacement","补发","reemplazo"],["documents","文件","documentos"],["status update","状态更新","novedades"],["wait while Research Vault confirms the proof","请等待凭证核实","esperar a que Research Vault confirme el comprobante"],["check the proof with the source, not the screenshot","向来源核实凭证，不要只看截图","verificar el comprobante en su origen, no en la captura"],["wait for Research Vault’s review","等待 Research Vault 审核","esperar la revisión de Research Vault"],["compare the label with the lab report","将标签与检测报告进行核对","comparar la etiqueta con el informe"],["close it","关闭工单","cerrarla"],["ask the customer if it’s solved","请客户确认是否已解决","preguntar al cliente si está resuelto"],["send the customer an update","请向客户更新进展","enviar novedades al cliente"],["Refund","退款","Reembolso"],["Replacement","补发","Reemplazo"],["Documents","文件","Documentos"],["Status update","状态更新","Novedades"],["This request is closed","此工单已关闭","Esta solicitud está cerrada"],["You said it’s solved","您已确认问题解决","Usted dijo que está resuelto"],["{x} will close it","{x} 将关闭此工单","{x} cerrará la solicitud"],["{x} says this is solved","{x} 表示问题已解决","{x} dice que está resuelto"],["We’re waiting for your answer","正在等待您的答复","Falta su respuesta"],["{x} needs one detail from you to continue","{x} 需要您补充一项信息才能继续","{x} necesita un dato suyo para continuar"],["{x} missed the date they promised","{x} 未按承诺日期完成","{x} no cumplió la fecha prometida"],["Research Vault is following it","Research Vault 正在跟进","Research Vault lo sigue de cerca"],["{x} has your request","{x} 已收到您的工单","{x} tiene su solicitud"],["You’ll get a message when something changes","如有变化，我们会通知您","Le avisaremos cuando haya novedades"],["Asked the customer to write on another app. Contact details hidden.","要求客户使用其他聊天软件。联系方式已隐藏。","Pidió al cliente escribir por otra aplicación. Datos de contacto ocultos."],["A photo of a packing slip with a QR code we can’t read","装箱单照片，其中的二维码无法识别","Foto de una lista de empaque con un código QR que no podemos leer"],["A link to a carrier’s claim page","承运商理赔页面的链接","Un enlace a la página de reclamos del transportista"],["Included a phone number. Contact details hidden.","包含电话号码。联系方式已隐藏。","Incluía un teléfono. Datos de contacto ocultos."],["Mentioned WhatsApp","提到了 WhatsApp","Mencionó WhatsApp"],["Another messaging app","其他聊天软件","Otra aplicación de mensajes"],["A QR code","二维码","Un código QR"],["A link","链接","Un enlace"],["A phone number","电话号码","Un teléfono"],["Ticket message","工单消息","Mensaje de la solicitud"],["Photo","照片","Foto"],["Note to customer","给客户的备注","Nota al cliente"],["Fraudulent payment or documents","虚假付款或文件","Pago o documentos fraudulentos"],["Scamming or impersonation","诈骗或冒充","Estafa o suplantación"],["Harassment or abuse","骚扰或辱骂","Acoso o insultos"],["Repeated community violations","多次违反社群规定","Faltas repetidas a las normas"],["Unauthorized solicitation","未经许可的招揽","Ofertas no autorizadas"],["Contact outside the platform","平台外联系","Contacto fuera de la plataforma"],["Account manipulation","操纵账户","Manipulación de cuentas"],["Refund or dispute abuse","滥用退款或争议","Abuso de reembolsos o disputas"],["Security concern","安全问题","Problema de seguridad"],["Other","其他","Otro"],["Reinstatement","恢复账户","Reactivación"],["Formal warning","正式警告","Advertencia formal"],["Limited access","限制访问","Acceso limitado"],["Temporary suspension","临时停用","Suspensión temporal"],["Permanent suspension","永久停用","Suspensión permanente"],["Lift the limits","解除限制","Quitar los límites"],["The same payment reference was used on two orders in one week","同一付款凭证号在一周内用于两个订单","La misma referencia de pago se usó en dos pedidos en una semana"],["Both proofs show the same time","两份凭证的时间相同","Los dos comprobantes muestran la misma hora"],["Abusive messages to a vendor agent in one ticket","在一个工单中辱骂供应商客服","Mensajes ofensivos a un agente del vendedor en una solicitud"],["The number on the vials doesn’t match the lab report","瓶子上的编号与检测报告不一致","El número de los viales no coincide con el informe"],["The testing team compares them first","检测团队会先进行核对","El equipo de análisis los compara primero"],["New Jersey, USA","美国新泽西","Nueva Jersey, EE. UU."],["Shenzhen","深圳","Shenzhen"],["Shanghai","上海","Shanghái"],["Wuhan","武汉","Wuhan"],["Guangzhou","广州","Cantón"],["Add tracking within three days","请在三天内填写运单号","Añadan el rastreo en tres días"],["Please add the tracking number within three days of payment","请在付款后三天内填写运单号","Añadan el número de rastreo en los tres días posteriores al pago"],["Customers can’t follow an order without one","没有运单号，客户无法查询物流","Sin él, el cliente no puede seguir su pedido"],["February statements","二月对账单","Estados de cuenta de febrero"],["Your February statement is ready, or will be by {x}","您的二月对账单已就绪，或将于{x}前完成","Su estado de cuenta de febrero está listo, o lo estará a más tardar el {x}"],["Payouts go out on {x}","分成将于{x}发放","Los pagos salen el {x}"],["We’re checking batch {x}","我们正在核实批次 {x}","Estamos revisando el lote {x}"],["We’re checking the lab report for batch {x}. Please set these vials aside and don’t use them in your work until we write again.","我们正在核实批次 {x} 的检测报告。在我们再次通知之前，请先将这些产品放在一边，不要在工作中使用。","Estamos revisando el informe del lote {x}. Aparte estos viales y no los use en su trabajo hasta que le escribamos de nuevo."],["To every vendor","发给所有供应商","A todos los vendedores"],["To every community","发给所有社群","A todas las comunidades"],["To customers with batch {x}","发给收到批次 {x} 的客户","A clientes con el lote {x}"],["Two orders are claimed by two communities","有两个订单被两个社群同时认领","Dos comunidades reclaman los mismos dos pedidos"],["Same reference on two orders","两个订单使用同一凭证号","La misma referencia en dos pedidos"],["Look at both","查看两个订单","Revisar los dos"],["Paid less than the order","付款少于订单金额","Pagó menos que el pedido"],["Ask for the difference","要求补足差额","Pedir la diferencia"],["Cancelled, no refund recorded","已取消，无退款记录","Cancelado, sin reembolso registrado"],["Check if it was paid","核实是否已付款","Ver si se pagó"],["{x} asks: “{q}”","{x} 问：“{q}”","{x} pregunta: “{q}”"],["{x} asks: “{q}” {y} answered: “{r}”","{x} 问：“{q}” {y} 回复：“{r}”","{x} pregunta: “{q}” {y} respondió: “{r}”"],["You asked: “{q}” Research Vault will answer here","您的问题：“{q}” Research Vault 会在这里回复","Usted preguntó: “{q}” Research Vault responderá aquí"],["You asked: “{q}” Research Vault: “{r}”","您的问题：“{q}” Research Vault：“{r}”","Usted preguntó: “{q}” Research Vault: “{r}”"],["A ticket has no answer after {n} hours: remind the vendor’s agent","工单 {n} 小时未回复：提醒供应商客服","Solicitud sin respuesta tras {n} horas: enviar un recordatorio al agente del vendedor"],["A ticket has no answer after {n} hours: mark it late and tell the vendor’s manager","工单 {n} 小时未回复：标记超时并通知供应商经理","Solicitud sin respuesta tras {n} horas: marcarla atrasada y avisar al gerente del vendedor"],["A ticket has no answer after {n} hours: hand it to Research Vault with a summary","工单 {n} 小时未回复：附摘要转交 Research Vault","Solicitud sin respuesta tras {n} horas: pasarla a Research Vault con un resumen"],["A ticket is still open after {n} days: an admin reviews it","工单 {n} 天后仍未关闭：由管理员审核","Solicitud abierta tras {n} días: la revisa un administrador"],["A paid order hasn’t shipped after {n} days: remind the vendor in their language","已付款订单 {n} 天未发货：用供应商的语言提醒","Pedido pagado sin enviar tras {n} días: enviar un recordatorio al vendedor en su idioma"],["A customer hasn’t paid after {n} days: remind the customer once","客户 {n} 天未付款：提醒客户一次","Cliente sin pagar tras {n} días: recordárselo una vez"],["Support","客服","Soporte"],["Quality","质量","Calidad"],["Everywhere","所有页面","En todas partes"],["Vendor billing","供应商账单","Facturación de vendedores"],["In the last {n} days this would have run {x}","按最近 {n} 天的数据，此规则会触发 {x}","En los últimos {n} días se habría aplicado {x}"],["{n} time","{n} 次","{n} vez"],["{n} times","{n} 次","{n} veces"],["A ticket can’t close with an open promise or a dispute","承诺未完成或有争议时，工单不能关闭","Una solicitud no se cierra con promesas pendientes o disputas"],["Only Aubrey or Phil can suspend a customer or bring them back","只有 Aubrey 或 Phil 可以停用或恢复客户","Solo Aubrey o Phil pueden suspender o reactivar a un cliente"],["Admins never see company money","管理员看不到公司资金","Los administradores nunca ven el dinero de la empresa"],["An unpaid bill pauses new sales, never support or shipping","账单未付只会暂停新销售，不影响客服或发货","Una factura sin pagar detiene ventas nuevas, nunca el soporte ni los envíos"],["Only an approved lab report can be published","只有已批准的检测报告才能发布","Solo se publica un informe aprobado"],["Gemma can’t move money, suspend, deny a claim or close a dispute","Gemma 不能转账、停用账户、拒绝售后申请或关闭争议","Gemma no puede mover dinero, suspender, negar reclamos ni cerrar disputas"],["{x} promised to {y}","承诺给 {y}：{x}","{x} prometido a {y}"],["Ask {x} about the March bill","向 {x} 询问三月账单","Preguntar a {x} por la factura de marzo"],["On your list","在您的清单上","En su lista"],["See if the label problem with {x} is solved","查看 {x} 的标签问题是否已解决","Ver si se resolvió el problema de etiqueta de {x}"],["Thank {x} for the fast shipping","感谢 {x} 快速发货","Dar las gracias a {x} por el envío rápido"],["Check on {x} before lunch","午饭前查看 {x}","Revisar {x} antes del almuerzo"],["Write a note to vendors about the holiday","给供应商写一份假期通知","Escribir a los vendedores sobre el feriado"],["{n} vendor bill due by 11:59 PM","{n} 份供应商账单 23:59 到期","{n} factura de vendedor vence a las 23:59"],["{n} vendor bills due by 11:59 PM","{n} 份供应商账单 23:59 到期","{n} facturas de vendedores vencen a las 23:59"],["{x}’s bill is due by 11:59 PM","{x} 的账单 23:59 到期","La factura de {x} vence a las 23:59"],["{n} still open: {x}","待付 {n}：{x}","{n} pendientes: {x}"],["{n} still open","待付 {n}","{n} pendientes"],["They have more time","对方已获延期","Tienen más plazo"],["Unpaid vendors stop selling","未付款的供应商将暂停销售","Los vendedores que no hayan pagado dejan de vender"],["New orders pause by themselves","新订单会自动暂停","Los pedidos nuevos se pausan solos"],["Orders already placed keep going","已下的订单继续处理","Los pedidos ya hechos continúan"],["{x} runs out","{x} 将售罄","Se agota {x}"],["{n} products run out","{n} 种产品将售罄","Se agotan {n} productos"],["{x}, at today’s pace","{x}，按目前销量计算","{x}, al ritmo de hoy"],["{x} and more","{x} 等","{x} y más"],["{x} at {y}","{y} 的 {x}","{x} en {y}"],["{x}’s statement is ready","{x} 的对账单已就绪","El estado de cuenta de {x} está listo"],["The last partner statements are ready","最后几份对账单已就绪","Los últimos estados de cuenta están listos"],["February’s last figures are added","已加入二月最终数据","Se añaden las últimas cifras de febrero"],["Partner payouts go out","发放社群分成","Salen los pagos a comunidades"],["{n} to {m} communities","向 {m} 个社群发放 {n}","{n} a {m} comunidades"],["Owner","负责人","Titular del negocio"],["Admin","管理员","Administradora"],["Customer","客户","Cliente"],["Community","社群","Comunidad"],["Senior admin","高级管理员","Administradora sénior"],["General admin","普通管理员","Administrador general"],["Testing admin","检测管理员","Administradora de análisis"],["Screening","自动审核","Filtro"],["Took over {x} from {y}","从 {y} 接手 {x}","Tomó {x} de {y}"],["Blocked a message from {x} ({y})","拦截了 {x} 的消息（{y}）","Bloqueó un mensaje de {x} ({y})"],["Sent a request: {x} ({y})","提交申请：{x}（{y}）","Envió una solicitud: {x} ({y})"],["suspension","停用账户","suspensión"],["formal warning","正式警告","advertencia formal"],["limited access","限制访问","acceso limitado"],["temporary suspension","临时停用","suspensión temporal"],["permanent suspension","永久停用","suspensión permanente"],["lift the limits","解除限制","quitar los límites"],["Reminded {x} about {y}","就 {y} 提醒了 {x}","Recordó {y} a {x}"],["Approved the payment on {x}","批准了 {x} 的付款","Aprobó el pago de {x}"],["Sent the payment on {x} back to the customer","将 {x} 的付款退回给客户","Devolvió al cliente el pago de {x}"],["Added tracking to {x}","为 {x} 填写了运单号","Añadió rastreo a {x}"],["Opened {x}","创建了 {x}","Abrió {x}"],["Wrote on {x}","在 {x} 中留言","Escribió en {x}"],["Answered {x}","回复了 {x}","Respondió {x}"],["Added proof to {x}","为 {x} 上传了凭证","Añadió un comprobante a {x}"],["Sent the proof on {x} back","退回了 {x} 的凭证","Devolvió el comprobante de {x}"],["Confirmed the {x} on {y}","确认了 {y} 的凭证（{x}）","Confirmó en {y}: {x}"],["Asked the customer to confirm {x}","请客户确认 {x}","Pidió al cliente que confirme {x}"],["Confirmed {x} is solved","确认 {x} 已解决","Confirmó que {x} está resuelta"],["Said {x} isn’t solved","表示 {x} 未解决","Indicó que {x} no está resuelta"],["Closed {x}","关闭了 {x}","Cerró {x}"],["Reopened {x}","重新打开了 {x}","Reabrió {x}"],["Moved {x} up to {y}","将 {x} 升级至 {y}","Pasó {x} a {y}"],["Vendor manager","供应商经理","gerente del vendedor"],["Vendor agent","供应商客服","agente del vendedor"],["Executives","负责人","los dueños"],["Finished the review of {x}","完成了 {x} 的审核","Terminó la revisión de {x}"],["Published lab report {x}","发布了检测报告 {x}","Publicó el informe {x}"],["Released message {x}","放行了消息 {x}","Liberó el mensaje {x}"],["Blocked message {x}","拦截了消息 {x}","Bloqueó el mensaje {x}"],["Approved {x}","批准了 {x}","Aprobó {x}"],["Denied {x}","拒绝了 {x}","Rechazó {x}"],["Asked for more on {x}","要求补充 {x} 的信息","Pidió más datos sobre {x}"],["Added facts to {x}","为 {x} 补充了信息","Añadió datos a {x}"],["Sent the update “{x}”","发送了通知“{x}”","Envió el aviso “{x}”"],["Reminded everyone who hasn’t read {x}","提醒了未读 {x} 的人","Envió un recordatorio a quienes no leyeron {x}"],["Published the rule “{x}”","开启了规则“{x}”","Activó la regla “{x}”"],["Paused the rule “{x}”","暂停了规则“{x}”","Pausó la regla “{x}”"],["Confirmed the payment from {x}","确认了 {x} 的付款","Confirmó el pago de {x}"],["Sent the payment from {x} back","退回了 {x} 的付款","Devolvió el pago de {x}"],["Gave {x} {n} more days","给 {x} 延期 {n} 天","Dio {n} días más a {x}"],["Answered {x} about the bill","就账单回复了 {x}","Respondió a {x} sobre la factura"],["Sent a payment reference for March 2027","提交了 2027 年 3 月的付款凭证","Envió una referencia de pago de marzo de 2027"],["Asked for a review of the March 2027 bill","申请复核 2027 年 3 月账单","Pidió revisar la factura de marzo de 2027"],["Sent a payment reference for {x}","提交了 {x} 的付款凭证","Envió una referencia de pago de {x}"],["Asked for a review of the {x} bill","申请复核 {x} 账单","Pidió revisar la factura de {x}"],["Took off hold: the payout for {x}","取消暂停 {x} 的分成","Quitó la espera del pago a {x}"],["Approved the payout for {x}","批准了 {x} 的分成","Aprobó el pago a {x}"],["Recorded the payout for {x}","记录了 {x} 的分成","Registró el pago a {x}"],["Confirmed the payout for {x}","确认了 {x} 的分成","Confirmó el pago a {x}"],["Did {x} on autopilot","自动完成了 {x}","Hizo {x} en automático"],["{n} thing","{n} 件事","{n} tarea"],["{n} things","{n} 件事","{n} tareas"],["shipped","已发货","enviados"],["arrived","已送达","entregados"],["still on time","未超时","aún a tiempo"],["well stocked","库存充足","con buenas existencias"],["messages checked","消息已审核","mensajes revisados"],["lab reports published","检测报告已发布","informes publicados"],["have read your updates","已读您的通知","leyeron sus avisos"],["vendor bills paid","供应商账单已付","facturas de vendedores pagadas"],["rules running","规则运行中","reglas activas"],["orders","订单数","pedidos"],["requests","工单数","solicitudes"],["units in stock","库存件数","unidades en existencia"],["sold through communities","通过社群售出","vendido por comunidades"],["orders through communities","社群订单","pedidos por comunidades"],["times a rule helped","规则生效次数","veces que ayudó una regla"],["paid by customers","客户付款","pagado por clientes"],["earned","已赚取","ganado"],["Solved","已解决","Resueltas"],["Being worked on","处理中","En curso"],["Goes to vendors","付给供应商","Para los vendedores"],["Goes to communities","付给社群","Para las comunidades"],["Yours, before the monthly fee","您的收入（未扣平台费）","Suyo, antes de la cuota mensual"],["Reminded the agent","提醒客服","Envió un recordatorio al agente"],["Told the manager","通知经理","Avisó al gerente"],["Handed to Research Vault","转交 Research Vault","Pasó a Research Vault"],["Asked an admin to look","请管理员查看","Pidió revisión a un administrador"],["Late shipping reminders","发货超时提醒","Recordatorios de envío"],["Payment reminders","付款提醒","Recordatorios de pago"],["Sales","销售额","Ventas"],["You earn","您的收入","Usted gana"],["Days to ship","发货天数","Días para enviar"],["Refunded","已退款","Reembolsado"],["Communities earn","社群收入","Ganan las comunidades"],["{x} leads with {n}","{x} 最高，为 {n}","{x} va primero con {n}"],["{x}: {y} leads with {n}","{x}：{y} 最高，为 {n}","{x}: {y} va primero con {n}"],["{x} is the fastest, at {n} days","{x} 最快，平均 {n} 天","{x} es el más rápido, con {n} días"],["{x} is the slowest, at {n} days","{x} 最慢，平均 {n} 天","{x} es el más lento, con {n} días"],["{n} days on average","平均 {n} 天","{n} días de media"],["Nothing in that time","该时段暂无数据","Nada en ese tiempo"],["{n} in sales","销售额 {n}","{n} en ventas"],["{n} in your community","您的社群 {n}","{n} en su comunidad"],["Split by","分组方式","Dividir por"],["What to look at","查看内容","Qué mirar"],["Same as before","与之前持平","Igual que antes"],["{n} more than the {m} days before","比此前 {m} 天多 {n}","{n} más que los {m} días anteriores"],["{n} less than the {m} days before","比此前 {m} 天少 {n}","{n} menos que los {m} días anteriores"],["Who sells the most?","谁的销量最高？","¿Quién vende más?"],["What runs out soon?","哪些快售罄了？","¿Qué se agota pronto?"],["Who ships slowly?","谁发货慢？","¿Quién envía lento?"],["What should I do first?","我该先做什么？","¿Qué hago primero?"],["Who is waiting for an answer?","谁在等回复？","¿Quién espera respuesta?"],["What sells best?","什么卖得最好？","¿Qué se vende mejor?"],["How much do I earn?","我赚了多少？","¿Cuánto gano?"],["Where is my order?","我的订单在哪里？","¿Dónde está mi pedido?"],["How is my request going?","我的工单进展如何？","¿Cómo va mi solicitud?"],["What should I ship first?","先发哪些订单？","¿Qué envío primero?"],["{n} order waited too long","{n} 个订单等待过久","{n} pedido con demasiada espera"],["{n} orders waited too long","{n} 个订单等待过久","{n} pedidos con demasiada espera"],["{n} product running low","{n} 种产品库存不足","{n} producto con poca existencia"],["{n} products running low","{n} 种产品库存不足","{n} productos con poca existencia"],["Oldest first","等待最久的排在最前","Los más antiguos primero"],["Here’s where the bills stand","这是账单情况","Así van las facturas"],["This is what you owe each community","这是您应付给各社群的金额","Esto es lo que debe a cada comunidad"],["Your next payout","您的下次分成","Su próximo pago"],["Your latest orders","您最近的订单","Sus últimos pedidos"],["The vendor sends refunds. Open the order and press Get help, and I’ll keep an eye on it.","退款由供应商处理。请打开订单并点击“寻求帮助”，我会持续跟进。","Los reembolsos los envía el vendedor. Abra el pedido y pulse Pedir ayuda."],["That one stays with you. I can bring it to you, ready to approve.","这需要您亲自决定。我可以准备好，供您批准。","Eso lo decide usted. Se lo dejo listo para aprobar."],["Only Aubrey and Phil can open money. You’ll see whether something is paid, never how much.","只有 Aubrey 和 Phil 可以查看资金。您能看到是否已付款，但看不到金额。","Solo Aubrey y Phil ven el dinero. Usted verá si algo está pagado, nunca cuánto."],["Only Aubrey and Phil see amounts. Here are the order numbers instead.","只有 Aubrey 和 Phil 可以查看金额。以下是订单数量。","Solo Aubrey y Phil ven importes. Aquí tiene el número de pedidos."],["You do the other {n}","其余 {n} 件交给你","Que Gemma haga {n}"],["Let Gemma do {n}","让 Gemma 完成 {n} 件","Que Gemma haga {n}"],["I can take these","这些我可以处理","De esto me encargo yo"],["reminders","条提醒","recordatorios"],["lab reports","份检测报告","informes"],["follow-ups","次跟进","seguimientos"],["Money, limits and closing stay with you","资金、限制和关闭工单仍由您决定","Sobre dinero, límites y cierres decide usted"],["Go ahead","开始吧","Adelante"],["On it.","正在处理。","Voy."],["Done.","完成。","Listo."],["1 left, and those are yours","剩下 1 件由您处理","Queda 1, y es suya"],["{n} left, and those are yours","剩下 {n} 件由您处理","Quedan {n}, y son suyas"],["Show me mine","查看我的","Ver las mías"],["Undo it all","全部撤销","Deshacer todo"],["I’ve done everything I can","我能做的都已完成","Hice todo lo que puedo"],["Everything is back as it was","已全部恢复原状","Todo está como antes"],["Gemma did {x}","Gemma 完成了 {x}","Gemma hizo {x}"],["Published {x}","已发布 {x}","Publicó {x}"],["Followed up “{x}”","已跟进“{x}”","Dio seguimiento a “{x}”"],["Look ahead","未来两周","Lo que viene"],["orders late","订单超时","pedidos atrasados"],["new sales","新增销售额","ventas nuevas"],["new orders","新增订单","pedidos nuevos"],["sold out","已售罄","agotados"],["Days ahead","未来天数","Días por delante"],["If orders grow","如果订单增长","Si crecen los pedidos"],["As now","保持现状","Como ahora"],["An estimate, from the last two weeks","根据最近两周的数据估算","Una estimación, según las dos últimas semanas"],["Language","语言","Idioma"],["Mute Gemma","关闭 Gemma 的声音","Silenciar a Gemma"],["Unmute Gemma","打开 Gemma 的声音","Activar la voz de Gemma"],["Who’s looking?","以谁的身份查看？","¿Quién mira?"],["{x}, here now","{x}，当前身份","{x}, aquí ahora"],["All","全部","Todos"],["The six looks","六个方案","Los seis diseños"],["Look {n}","方案 {n}","Diseño {n}"],["Mock-up with sample data","设计样稿，使用示例数据","Maqueta con datos de ejemplo"],["A mock-up with sample data","设计样稿，使用示例数据","Una maqueta con datos de ejemplo"],["Nothing here touches the live site","与正式网站无关","Nada de esto toca el sitio real"],["See it as someone else. Each person only gets their own rooms.","以其他人的身份查看。每个人只能看到自己的栏目。","Véalo como otra persona. Cada una solo tiene sus secciones."],["You’re here","当前身份","Está aquí"]],Yu=[["Hi {x},","Hola, {x}:"],["your request","su solicitud"],["order","pedido"],["I’m glad it’s solved","Me alegra que esté resuelto"],["Thank you for letting us know","Gracias por avisarnos"],["We’re closing this request now, and you can reopen it for 14 days","Cerramos esta solicitud ahora; puede reabrirla durante 14 días"],["One quick reminder","Un breve recordatorio"],["As soon as we have it, we can continue","En cuanto lo tengamos, seguimos"],["The refund has been sent","El reembolso ya se envió"],["Please wait a few days","Espere unos días, por favor"],["The replacement was delivered on {x}","El reemplazo se entregó el {x}"],["Thank you for telling us","Gracias por avisarnos"],["Our testing team is looking at this and will write as soon as there is a result","Nuestro equipo de análisis lo está revisando y le escribirá en cuanto haya un resultado"],["Please set the product aside until then","Mientras tanto, aparte el producto, por favor"],["Research Vault’s testing team is looking at this and will write as soon as there is a result","El equipo de análisis de Research Vault lo está revisando y le escribirá en cuanto haya un resultado"],["Thank you for the photo","Gracias por la foto"],["Our testing team is comparing the batch number on your vials with the lab report","Nuestro equipo de análisis está comparando el número de lote de sus viales con el informe"],["Please set the kit aside until we write again","Aparte el kit hasta que le escribamos de nuevo, por favor"],["Research Vault is comparing the batch number with the lab report","Research Vault está comparando el número de lote con el informe"],["We’ll write as soon as there is a result","Le escribiremos en cuanto haya un resultado"],["I’m still working on this and will write again tomorrow with what I found","Sigo trabajando en esto y mañana le escribiré con lo que encuentre"],["You don’t need to do anything","No tiene que hacer nada"],["Thanks for writing","Gracias por escribir"],["I’m looking at your account now and will answer by tomorrow","Estoy revisando su cuenta y le responderé a más tardar mañana"],["I’m sorry this still isn’t solved","Lamento que esto siga sin resolverse"],["Research Vault has stepped in","Research Vault ya intervino"],["We asked {x} for proof of your {y} by tomorrow, and we’ll write to you either way","Pedimos a {x} un comprobante ({y}) para mañana, y le escribiremos en cualquier caso"],["We asked {x} for a clear answer by tomorrow, and we’ll write to you either way","Pedimos a {x} una respuesta clara para mañana, y le escribiremos en cualquier caso"],["I’m checking what happened to your {x} and will send proof here by tomorrow","Estoy averiguando qué pasó ({x}) y mañana enviaré aquí el comprobante"],["Your refund was sent and confirmed","Su reembolso se envió y está confirmado"],["Your replacement was delivered","Su reemplazo ya se entregó"],["Your documents are on the order page now","Sus documentos ya están en la página del pedido"],["We believe this is solved","Creemos que esto está resuelto"],["Is everything in order?","¿Está todo bien?"],["Press “Yes, it’s solved” on your request, and we’ll close it","Pulse “Sí, resuelto” en su solicitud y la cerraremos"],["{x} sent proof of your {y} for {z}","{x} envió el comprobante de {z} ({y})"],["We’re checking it with the source now and will write again tomorrow","Lo estamos verificando en su origen y mañana le escribiremos de nuevo"],["The {x} for {y} has been sent, and Research Vault is confirming it","Ya se envió lo prometido para {y} ({x}), y Research Vault lo está confirmando"],["You’ll hear from us once that’s done","Le avisaremos cuando esté listo"],["This is Research Vault","Le escribe Research Vault"],["We have stepped in on {x}","Ya intervinimos en {x}"],["We asked {x} to show proof of your {y} by tomorrow, and we’ll write to you either way","Pedimos a {x} un comprobante ({y}) para mañana, y le escribiremos en cualquier caso"],["{x} promised your {y} by {z}","{x} se comprometió a cumplir a más tardar el {z} ({y})"],["We’re following it, and we’ll write to you if anything changes","Le damos seguimiento y le escribiremos si algo cambia"],["I’m sorry your {x} for {y} is late","Lamento el retraso con {y} ({x})"],["I’m finding out what happened, and I’ll add the proof here as soon as it goes out","Estoy averiguando qué pasó y pondré aquí el comprobante en cuanto salga"],["Your {x} for {y} is being prepared","Estamos preparando lo prometido para {y} ({x})"],["I’ll add the proof here as soon as it goes out","Pondré aquí el comprobante en cuanto salga"],["{x} is on its way","{x} va en camino"],["The tracking number is {x}","El número de rastreo es {x}"],["Thank you for telling us about {x}","Gracias por avisarnos sobre {x}"],["We’re asking {x} to look at it today and will write again tomorrow","Hoy pediremos a {x} que lo revise y mañana le escribiremos de nuevo"],["We’re looking at it now and will write again tomorrow","Lo estamos revisando y mañana le escribiremos de nuevo"],["We’re asking {x} to add the lab report for your batch to {y} today","Hoy pediremos a {x} que añada el informe de su lote a {y}"],["The lab report for your batch is being added to {x}","Estamos añadiendo el informe de su lote a {x}"],["You’ll be able to open it from your order page","Podrá abrirlo desde la página de su pedido"],["We saw that {x} is still waiting","Vimos que {x} sigue en espera"],["We’re asking {x} for a clear answer today and will follow up tomorrow","Hoy pediremos a {x} una respuesta clara y mañana daremos seguimiento"],["Thank you for waiting","Gracias por esperar"],["We’re checking {x} with the warehouse now and will write again tomorrow with a date","Estamos revisando {x} con el almacén y mañana le escribiremos con una fecha"]];var{C:Ki,D:yi,state:Ks}=Xt,no=[["en","English","EN"],["zh","中文","中"],["es","Español","ES"]],Qu="rv-lang",jl=e=>no.some(([t])=>t===e);function ql(e){Ks.lang=jl(e)?e:"en";try{localStorage.setItem(Qu,Ks.lang)}catch{}}function eh(){let e=null;try{e=localStorage.getItem(Qu)}catch{}let t=new URL(location.href),r=t.searchParams.get("lang");if(!jl(r))return void(Ks.lang=jl(e)?e:"en");ql(r),t.searchParams.delete("lang"),history.replaceState(null,"",t)}var Qs=new Map,Xl=[],ev="([$×+-]?[\\d.,]+[kM%]?)",tv=e=>/[nmk]/.test(e)?ev:/[sqr]/.test(e)?"(.+?)":"((?:(?![.?!] [A-Z“]).)+?)";for(let[e,t,r]of[...Yu.map(([a,i])=>[a,null,i]),...Xu])if(!/\{\w\}/.test(e))Qs.set(e,{zh:t??Qs.get(e)?.zh??null,es:r});else{let a=[...e.matchAll(/\{(\w)\}/g)].map(n=>n[1]),s=e.split(/\{\w\}/).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).reduce((n,o,l)=>n+(l?tv(a[l-1]):"")+o,"");Xl.push({re:new RegExp(`^${s}$`),names:a,zh:t,es:r,size:e.replace(/\{\w\}/g,"").length})}Xl.sort((e,t)=>t.size-e.size);for(let e of yi.vendors)Qs.set(e.name,{zh:e.zh,es:e.name});var rv=new Set,av=new Set([...[...yi.customers,...yi.vendors,...yi.stores,...Ki.admins].flatMap(e=>[e.name,e.owner,e.contact,e.email]),...yi.customers.map(e=>e.name.split(" ")[0]),...Ki.tickets.map(e=>e.owner),...yi.products.filter(e=>!Qs.has(e.name)).flatMap(e=>[e.name,`${e.name} ${e.size}`]),...yi.products.map(e=>e.size),"Research Vault","Gemma","Aubrey","Phil","Marcus","WhatsApp","Alibaba","PayPal","USDC","USDT","Ethereum","Tron"].filter(Boolean)),iv=/^((\d+ (ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic))|((quedan?|queda) )?\d+ (horas?|días?)( de retraso)?)$/,sv=e=>!/[A-Za-z]{2}/.test(e)||av.has(e)||/^[A-Z]{2}$/.test(e)||/^(?=\S*\d)[A-Z0-9][\w…-]*$/.test(e)||iv.test(e),nv=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ov=["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"];function Zu(e,t){let[,r,a]=e.match(/^([A-Z][a-z]{2})[a-z]* (\d{1,2})$/)||[],i=nv.indexOf(r);return i<0?"":t==="zh"?`${i+1}月${a}日`:`${a} ${ov[i]}`}var Wl={zh:new Map,es:new Map};function so(e,t){let r=Qs.get(e)?.[t];if(r)return r;if(sv(e))return e;if(Zu(e,t))return Zu(e,t);if(/[^.]\.$/.test(e)){let a=so(e.slice(0,-1),t);if(a!==null)return a+(t==="zh"?"。":".")}for(let a of Xl){let i=e.match(a.re);if(!i)continue;let s=!0,n=Object.fromEntries(a.names.map((o,l)=>{if(/[nmkqr]/.test(o))return[o,i[l+1]];let c=so(i[l+1],t);return c===null&&(s=!1),[o,c]}));if(s&&a[t])return a[t].replace(/\{(\w)\}/g,(o,l)=>n[l]).replace(new RegExp("(?<=[\\u4e00-\\u9fff]) (?=[\\u4e00-\\u9fff])","g"),"")}if(t==="es"&&Ki.es(e)!==e)return Ki.es(e);if(t==="zh"&&Ki.issueZh(e)!==e)return Ki.issueZh(e);for(let[a,i]of[[/\n\n/,{zh:`

`,es:`

`}],[new RegExp("(?<=[.?!”]) (?=[A-Z“\\u4e00-\\u9fff])"),{zh:"",es:" "}],[/, /,{zh:"，",es:", "}]]){let s=e.split(a);if(s.length<2)continue;let n=s.map(o=>so(o,t));if(n.every(o=>o!==null))return n.join(i[t])}return/[\u4e00-\u9fff]/.test(e)?e:null}function Ar(e,t=Ks.lang){if(t==="en"||!e)return e;let r=e.trim().split(/\n\n/).map(i=>i.replace(/\s+/g," ")).join(`

`);if(!r)return e;if(!Wl[t].has(r)){let i=so(r,t);i===null&&rv.add(r),Wl[t].set(r,i??r)}let a=Wl[t].get(r);return a===r?e:e.replace(/^(\s*)[\s\S]*?(\s*)$/,(i,s,n)=>s+a+n)}var lv=["aria-label","placeholder","title","alt"],th=e=>e?.closest("[lang]:not(html), textarea, script, style");function Ju(e){let t=th(e.parentElement)?e.data:Ar(e.data);t!==e.data&&(e.data=t)}function Ku(e){if(!th(e))for(let t of lv){let r=e.getAttribute(t),a=r&&Ar(r);a&&a!==r&&e.setAttribute(t,a)}}function cv(e){if(e.nodeType===3)return Ju(e);if(e.nodeType!==1)return;Ku(e);let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);for(;t.nextNode();)(t.currentNode.nodeType===3?Ju:Ku)(t.currentNode)}function rh(e){new MutationObserver(t=>{if(Ks.lang!=="en")for(let r of t)r.addedNodes.forEach(cv)}).observe(e,{childList:!0,subtree:!0})}var Jl=e=>Nu(e).replace(".0k","k"),{D:Qe,C:fe,state:De,NOW:_i,DAY:Qi}=Xt,hr=()=>De.lang==="zh",es=()=>De.lang==="es",F=(e,t,r)=>(hr()?t:es()?r:e)||e,oo=[{id:"exec",name:"Aubrey",what:"Owner"},{id:"admin",name:"Nadia",what:"Admin"},{id:"vendor",name:"Lan",what:"Vendor"},{id:"customer",name:Ut[De.myCustomer].name.split(" ")[0],what:"Customer"},{id:"partner",name:"Marcus",what:"Community"}],rn=()=>oo.find(e=>e.id===De.role);function Kl(e){De.role=e,De.who="aubrey"}var qa=()=>De.role==="exec",an=(e,t)=>Xn()?ut(e,t):"",dv=e=>Ut[e].name.split(" ")[0],Qr=e=>e?hr()?Gt[e].zh:Gt[e].name:"Research Vault",Sa=e=>({kind:"face",name:e}),ts=e=>({kind:"vial",p:e}),wa=e=>({kind:"icon",icon:e}),qe=(e,t,r,a={})=>({label:e,run:t,said:r,...a}),oh=(...e)=>({issue:[F("What is it about?","","¿De qué se trata?"),[...new Set([...e.flatMap(t=>fe.categories[t][1]),"Other"])].map(t=>[t,hr()?fe.issueZh(t):es()?fe.es(t):t])]}),lh=e=>(t,{issue:r="Other"}={})=>{let a=r==="Other"?"account":fe.issueCat(r);Ge.open({cat:a,issue:r,want:fe.outcomes[a][0],customer:De.myCustomer,log:[{from:"customer",at:_i,en:t,zh:t}],...e})};function ur(e){let t=Gt[e.vendor],r=e.stage==="ship"&&yr(e),a={pay:F("Not paid yet","待付款","Sin pagar"),check:F("Checking payment","付款核实中","Revisando el pago"),ship:F("To ship","待发货","Por enviar"),transit:F("On the way","运输中","En camino"),done:F("Delivered","已送达","Entregado"),cancelled:F("Cancelled","已取消","Cancelado")}[e.stage],i=De.role==="customer"?t.name:De.role==="partner"?e.id:Ut[e.customer].name,s=[];return De.role==="vendor"&&e.stage==="ship"&&s.push(qe(F("Add tracking","填写运单号"),n=>Ge.ship(e.id,n),F("On its way","已发货"),{main:!0,ask:F("Tracking number","运单号"),sample:"LX"+(1e7+Number(e.id.slice(3))*137)})),["exec","admin"].includes(De.role)&&e.stage==="ship"&&s.push(De.nudged.has(e.id)?qe("Reminded",null,"",{off:!0}):qe(`Remind ${t.contact}`,()=>Ge.nudge(e.id),`${t.contact} was reminded`,{main:!0,safe:!0})),qa()&&e.stage==="check"?ch(e):(De.role==="customer"&&["ship","transit","done"].includes(e.stage)&&s.push(qe(F("Get help","","Pedir ayuda"),lh({vendor:e.vendor,order:e.id}),F("Sent. You’ll hear within a day","","Enviado. Le responderán en un día"),{ask:F("What’s wrong?","","¿Qué pasó?"),picks:oh("order","shipping","product","payment","vendor"),screened:!0})),{id:e.id,title:i,sub:mi(e),tag:r?F(`${Math.floor(ya(e))} days waiting`,`已等待 ${Math.floor(ya(e))} 天`,`${Math.floor(ya(e))} días de espera`):a,bad:r,amount:an(e.total),pic:ts(e.items[0].p),step:{pay:0,check:1,ship:1,transit:2,done:3}[e.stage],facts:[[F("Order","订单","Pedido"),e.id],De.role!=="customer"&&De.role!=="vendor"&&["Vendor",t.name],[F("Placed","下单","Fecha"),dr(e.placed)],e.tracking&&[F("Tracking","运单号","Rastreo"),e.tracking],[F("Batch","批次","Lote"),e.batch]].filter(Boolean),actions:s})}function ch(e){let t=qi(e);return{id:e.id,title:Ut[e.customer].name,sub:`${e.method}, ${e.proof.ref}`,tag:t.ok?"Everything matches":{short:"Paid too little",reused:"Reference used before",late:"Date doesn’t fit"}[e.proof.kind],bad:!t.ok,amount:ut(e.total),pic:wa("payments"),proof:!0,ready:t.ok,facts:[["Order",e.id],["Order total",ut(e.total)],["They sent",ut(e.proof.amount)],["Items",mi(e)]],checks:[["Amount",e.proof.kind!=="short"],["Reference",e.proof.kind!=="reused"],["Date",e.proof.kind!=="late"]],actions:[qe("Approve",()=>Ge.approve([e.id]),"Approved. The vendor can ship",{main:t.ok,owner:!0}),qe("Ask the customer",()=>Ge.askAgain(e.id),"Sent back to the customer",{main:!t.ok})]}}function xa(e){let t=De.role,r=t==="vendor"?"vendor":t==="customer"?"customer":"rv",a=fe.clock(e),i=fe.blocks(e),s=e.promises.findIndex(h=>h.state==="submitted"),n=e.promises.findIndex(h=>h.state==="open"),o=e.order&&lr(e.order),l=[],c=e.status!=="closed";if(r==="customer")e.status==="proposed"?l.push(qe(F("Yes, solved","","Sí, resuelto"),()=>Ge.customerSays(e.id,!0),F("Glad it’s solved","","Nos alegra"),{main:!0}),qe(F("Not yet","","Todavía no"),()=>Ge.customerSays(e.id,!1),F("Research Vault is stepping in","","Research Vault interviene"))):c?(l.push(qe(F("Write","","Escribir"),h=>Ge.say(e.id,"customer",h,h),F("Sent","","Enviado"),{main:!0,ask:F("Your message","","Su mensaje"),screened:!0})),e.vendor&&e.level<3&&l.push(qe(F("Ask Research Vault to step in","","Pedir ayuda a Research Vault"),()=>Ge.escalate(e.id),F("Research Vault is looking at it","","Research Vault ya lo revisa")))):l.push(qe(F("Reopen","","Reabrir"),()=>Ge.reopen(e.id),"Open again"));else if(c){i.length?r==="rv"&&s>=0?l.push(qe("The proof is real",()=>Ge.verify(e.id,s),"Confirmed",{main:!0,asks:"Is this proof real?"}),qe("I can’t confirm it",()=>{Object.assign(Jt(e.id).promises[s],{state:"open",proof:""}),ot(`Sent the proof on ${e.id} back`)},"Sent back to the vendor")):r==="vendor"&&n>=0&&l.push(qe(F("Add proof","上传凭证"),d=>Ge.proof(e.id,n,d),F("Sent to be checked","已提交核实"),{main:!0,ask:F("Reference or tracking number","凭证号或运单号")})):l.push(qe(F("Close it","关闭"),()=>Ge.close(e.id),F("Closed","已关闭"),{main:!0}));let h=qe(F("Send Gemma’s reply","发送 Gemma 的回复"),d=>{let p=io(e,r),v=[p.en,p.zh,Ar(p.en,"es")].includes(d);Ge.say(e.id,r,v?p.en:d,v?p.zh:d)},F("Sent","已发送"),{main:!l.length,ask:F("Reply","回复"),draft:()=>hr()?io(e,r).zh:Ar(io(e,r).en),screened:!0});if(l.push(h),i.length&&e.firstReply&&!e.review&&!e.asked&&e.status!=="customer"&&e.promises.every(d=>d.state==="verified")){let d=e.promises.length>0;d&&(h.main=!1),l[d?"unshift":"push"](qe(F("Ask if it’s solved","请客户确认是否已解决"),()=>Ge.propose(e.id),F("Asked. The customer has 72 hours","已发送，客户有 72 小时答复"),{main:d,asks:"Ask if it’s solved?"}))}r==="rv"&&e.vendor&&e.level<3&&l.push(qe("Take it over",()=>Ge.escalate(e.id),"Research Vault has it now"))}let u=hr()?fe.issueZh(e.issue):es()?fe.es(e.issue):e.issue;return{id:e.id,title:r==="customer"?u:Ut[e.customer].name,sub:r==="customer"?Qr(e.vendor):u,tag:a.late?Qn(a.due):hr()?fe.statusName(e)[1]:es()&&r==="customer"?fe.es(fe.statusName(e)[0]):fe.statusName(e)[0],bad:!!a.late,pic:Sa(r==="customer"?Qr(e.vendor):Ut[e.customer].name),gemma:ju(e,r),facts:[[F("Request","工单","Solicitud"),e.id],r!=="vendor"&&r!=="customer"&&["Vendor",Qr(e.vendor)],o&&[F("Order","订单","Pedido"),o.id],e.owner&&r!=="customer"&&["With",e.owner]].filter(Boolean),talk:e.log.map(h=>({mine:h.from===r,who:h.from==="customer"?dv(e.customer):h.from==="rv"?"Research Vault":Qr(e.vendor),text:hr()?h.zh:es()?fe.es(h.en):h.en,typed:h.en===h.zh?h.typed||"und":"",other:r!=="customer"&&h.zh!==h.en?hr()?h.en:h.zh:""})),actions:l}}var uv=()=>({id:"new",title:F("Ask something new","","Nueva pregunta"),sub:"Research Vault",tag:"",bad:!1,pic:{kind:"gemma"},facts:[],actions:[qe(F("Ask","","Preguntar"),lh({order:null,vendor:null}),F("Sent. You’ll hear within a day","","Enviado. Le responderán en un día"),{main:!0,ask:F("How can we help?","","¿En qué podemos ayudarle?"),picks:oh("account"),screened:!0})]}),dh=e=>({id:e.id,title:Qr(e.vendor),sub:e.what,tag:e.state==="held"?"Held for you":e.state==="released"?"Sent":"Blocked",bad:e.state==="held",pic:wa("shield"),facts:[["Found",e.rule],["Where",e.where],["Case",e.state==="held"?"Not counted yet":fa.strikeStep[Math.min(4,fe.strikes[e.vendor])]]],actions:e.state==="held"?[qe("Block it",()=>Ge.judge(e.id,!1),"Blocked",{main:!0}),qe("It’s fine, send it",()=>Ge.judge(e.id,!0),"Sent")]:[]}),uh=e=>({id:e.id,title:Ut[e.customer].name,sub:e.action+(e.length?`, ${e.length}`:""),tag:e.state==="waiting"?"Waiting for an owner":{approved:"Approved",denied:"Denied",more:"Sent back",lifted:"Lifted"}[e.state],bad:e.state==="waiting",pic:Sa(Ut[e.customer].name),gemma:e.why,facts:[["Reason",e.reason],["Asked by",e.by],["Evidence",e.evidence||"None"]],actions:e.state==="waiting"&&qa()?[qe("Approve",t=>Ge.decide(e.id,"approved",t),"Approved",{main:!0,owner:!0,ask:"Your reason, kept on file"}),qe("Say no",t=>Ge.decide(e.id,"denied",t),"Denied",{ask:"Your reason, kept on file"}),qe("Ask for more",t=>Ge.decide(e.id,"more",t),"Sent back",{ask:"What do you need to know?"})]:e.state==="more"&&De.role==="admin"?[qe("Send it again",t=>{Object.assign(fe.requests.find(r=>r.id===e.id),{state:"waiting",why:`${e.why} ${t}`}),ot(`Added facts to ${e.id}`)},"Sent to Aubrey and Phil",{main:!0,ask:e.note||"What did you find out?"})]:e.state==="approved"&&!["Formal warning","Lift the limits"].includes(e.action)?[qe(qa()?"Lift it":"Ask to lift it",t=>{let r=Ge.request({customer:e.customer,reason:"Reinstatement",action:"Lift the limits",length:"",why:t,evidence:""});qa()&&Ge.decide(r,"approved",t)},qa()?"Lifted":"Sent to Aubrey and Phil",{ask:qa()?"Your reason, kept on file":"Why lift it?"})]:[]}),hh=e=>{let t=Qe.orders.filter(a=>a.customer===e.id),r=cr.sales.of(t);return{id:e.id,title:e.name,sub:et(t.length,"order"),tag:e.member?"Member":"",amount:an(r),pic:Sa(e.name),facts:[[F("Since","注册时间","Desde"),dr(e.joined)],["Last order",t[0]?dr(t[0].placed):"None"],["Usually buys",t[0]?Qt[t[0].items[0].p].name:"Nothing yet"],["Open requests",String(fr().filter(a=>a.customer===e.id).length)]],actions:De.role==="admin"?[qe("Ask to limit this account",(a,{reason:i="Other",action:s="Limited access",length:n="7 days"}={})=>Ge.request({customer:e.id,reason:i,action:s,length:s==="Formal warning"?"":n,why:a,evidence:""}),"Sent to Aubrey and Phil",{ask:"What happened?",picks:{reason:["Reason",fe.suspendReasons],action:["What should happen",fe.suspendActions],length:["For how long",fe.suspendLength]}})]:[]}},ah=e=>({id:e.id,title:`${Qt[e.p].name} ${Qt[e.p].size}`,sub:`${Qr(e.vendor)}, ${e.batch}`,tag:{approved:"Ready to publish",waiting:"Being checked",mismatch:"Doesn’t match",published:"Published",replaced:"Replaced"}[e.state],bad:e.state==="mismatch",pic:ts(e.p),facts:[[F("Batch","批次","Lote"),e.batch],[F("Tested","检测日期","Analizado"),dr(e.tested)],[F("Version","版本","Versión"),String(e.version)]],actions:e.state==="approved"?[qe("Publish",()=>Ge.publish(e.id),"Customers can open it now",{main:!0,safe:!0})]:[]}),ih=e=>({id:e.vendor+e.p,title:Qt[e.p].name,sub:Qr(e.vendor),tag:e.units?F(`${e.units} left`,`剩余 ${e.units}`):F("Sold out","已售罄"),bad:!e.units,pic:ts(e.p),level:Math.min(1,e.units/120),facts:[[F("In stock","库存"),String(e.units)],[F("Sold a week","每周销量"),String(e.perWeek)],["Lasts",e.units?F(et(Math.round(e.units/e.perWeek*7),"day"),`${Math.round(e.units/e.perWeek*7)} 天`):F("Nothing left","无库存")],[F("Lab report","检测报告"),e.coa?F("Yes","有"):F("Missing","缺少")]],actions:[]}),ph=e=>{let t=Ys(e.id),r=fe.total(e.id),a=fe.enough(e.id);return{id:e.id,title:e.name,sub:e.city,tag:a?fe.tier(r)[0]:"Too few to score",bad:a&&r<70,score:a?r:null,amount:an(t.sales),pic:Sa(e.name),facts:[["Ships in",`${t.ship.toFixed(1)} days`],["Waiting too long",String(t.late)],["Open requests",String(t.tickets)],["Fix first",fe.weakest(e.id)[0][1]],["Contact cases",fe.strikeStep[Math.min(4,fe.strikes[e.id])]],...a?[["Score",`${r} of 100, from ${fe.scores[e.id].tickets} requests in 90 days`],...fe.weights.map(([i,s,n])=>[s,`${fe.scores[e.id][i]}, counts ${n}%`])]:[]],actions:t.late?[qe(`Remind ${e.contact}`,()=>Rt("ship").filter(i=>i.vendor===e.id&&yr(i)).forEach(i=>Ge.nudge(i.id)),`${e.contact} was reminded about ${et(t.late,"order")}`,{main:!0,safe:!0})]:[]}},mh=e=>{let t=Zs(e.id);return{id:e.id,title:e.name,sub:e.owner,tag:t.sales>=t.before?"Growing":"Slower than last month",amount:an(t.sales),pic:Sa(e.owner),facts:[["Orders, 28 days",String(t.orders)],["Buyers",String(t.buyers)],["Waiting",String(t.waiting)],["Joined",e.joined]],actions:[]}},fh=e=>new Set(Qe.orders.filter(t=>t.batch===e&&["transit","done"].includes(t.stage)).map(t=>t.customer)).size,en=e=>e.to.startsWith("batch:")?e.to.slice(6):"",gh=e=>en(e)?fh(en(e)):e.to==="vendors"?Qe.vendors.length:Qe.stores.length-1,sh=e=>{let t=gh(e);return{id:e.id,title:e.title,sub:en(e)?`To customers with batch ${en(e)}`:e.to==="vendors"?"To every vendor":"To every community",tag:`${e.read.length} of ${t} read it`,pic:wa("support"),gemma:e.en,facts:[["Sent",Wa(e.at)],["By",e.by]],actions:e.read.length<t?[qe(e.reminded?"Reminded":"Remind the others",()=>Ge.remindUpdate(e.id),"Reminder sent",{main:!e.reminded,off:e.reminded,safe:!0})]:[]}},Yl=e=>{let t=er(e.id),r=t.tx&&t.tx.checks.some(s=>!s[1]),a=[];t.state==="verifying"?a.push(qe("It arrived",()=>Ge.confirmPayment(e.id),"Confirmed",{main:!r,owner:!0}),qe("It didn’t arrive",()=>Ge.rejectPayment(e.id),`${e.contact} was told`,{main:r})):t.left&&!fe.billing[e.id].extended&&a.push(qe("Give 7 more days",s=>Ge.extend(e.id,7,s),"Done. Their sales keep going",{ask:"Why?",main:!0}));let i=t.question;if(i&&!i.answer){let s=t.state==="verifying";s||a.forEach(n=>n.main=!1),a[s?"push":"unshift"](qe("Answer",n=>Ge.answerBill(e.id,n),`${e.contact} was told`,{main:!s,ask:`Your answer to ${e.contact}`}))}return{gemma:i?`${e.contact} asks: “${i.text}”${i.answer?` ${i.by} answered: “${i.answer}”`:""}`:"",id:"bill-"+e.id,title:e.name,sub:fe.BILL.month,tag:t.state==="verifying"?r?"Something doesn’t match":"Says it’s paid":F(...fe.billNames[t.state].slice(0,2)),bad:!!r||t.state==="paused",amount:ut(t.left||t.total),pic:Sa(e.name),facts:[["Monthly fee",ut(fe.FEE)],["Share of sales",ut(t.commission,!0)],["Paid so far",ut(t.paid,!0)],["Still open",ut(t.left,!0)],[F("Due","到期日","Vence"),dr(t.until)],...t.tx?[["Reference",t.tx.ref],["Sent with",[t.tx.method,t.tx.net].filter(Boolean).join(", ")],["They sent",ut(t.tx.amount||t.left,!0)]]:[]],checks:t.tx?.checks.map(s=>[s[0],s[1]]),actions:a}},nh=e=>{let t=Or(e.id),[r,a]=fe.payoutNames[t.state],i={approve:qe("Approve",()=>Ge.payout(e.id,"ready"),"Approved for March 15",{main:!0,owner:!0}),ready:qe("I sent it",s=>Ge.payout(e.id,"verifying",s),"Recorded",{main:!0,ask:"Payment reference"}),verifying:qe("It arrived",()=>Ge.payout(e.id,"paid"),"Paid",{main:!0,owner:!0}),hold:qe("Take it off hold",()=>Ge.payout(e.id,"approve"),"Off hold",{main:!0})}[t.state];return{id:"pay-"+e.id,title:e.name,sub:e.owner,tag:r,bad:a==="bad",amount:ut(t.left||t.total),pic:Sa(e.owner),gemma:t.why,facts:[["February sales",ut(t.sales)],["Their share",`${Math.round(t.rate*100)}%`],["Carried over",ut(t.opening)],...t.ref?[["Reference",t.ref]]:[]],actions:i?[i]:[]}},hv=e=>({id:"gap-"+e.o.id,title:e.why,sub:`${Ut[e.o.customer].name}, ${e.o.id}`,tag:e.fix,bad:!0,amount:ut(e.gap),pic:wa("alert"),facts:[["Order",e.o.id],["Paid with",e.o.method],["Vendor",Qr(e.o.vendor)]],actions:[]}),pv=e=>({id:e.id,title:Yn(e.id),sub:e.on,tag:{live:"On",paused:"Paused",draft:"Not on yet"}[e.state],pic:wa("rules"),gemma:`In the last 30 days this would have run ${et(Zn(e).length,"time")}.`,facts:[],actions:qa()?[e.state==="live"?qe("Pause it",()=>Ge.setRule(e.id,{state:"paused"}),"Paused"):qe("Turn it on",()=>Ge.setRule(e.id,{state:"live"}),"It’s on",{main:!0,owner:!0})]:[]}),mv=([e,t])=>({id:"lock-"+e.length+t,title:e,sub:t,tag:"Always on",pic:wa("lock"),facts:[],actions:[]}),fv=e=>({id:"team-"+e.name,title:e.name,sub:e.role,tag:e.owner?"Sees everything":"Never sees amounts",pic:Sa(e.name),facts:[["Open requests",String(fr().filter(t=>t.owner===e.name).length)],["Did today",String(De.log.filter(t=>t.who===e.name).length)]],actions:[]}),gv=(e,t)=>({id:"log-"+t,title:e.what,sub:e.who,tag:Wa(e.at),pic:e.who==="Gemma"?{kind:"gemma"}:Sa(e.who),facts:[],actions:[]}),vv=(e,t)=>({id:"soon-"+t,title:e.title.replace(/&[^;]+;/g,"’"),sub:"",tag:e.late?"Late":e.day===0?"Today":e.day===1?"Tomorrow":dr(e.at),bad:e.late,pic:wa({bill:"bill",stores:"stores",support:"support",vial:"vial",lock:"lock"}[e.icon]||"clock"),gemma:e.sub.replace(/<[^>]+>/g,"").replace(/&#39;/g,"’"),facts:[],actions:[]}),vh=e=>{let t=Qe.stock.filter(r=>r.p===e.id);return{id:"p-"+e.id,title:e.name,sub:e.size,tag:`${et(t.reduce((r,a)=>r+a.units,0),"unit")}`,amount:an(e.price),pic:ts(e.id),facts:[["Code",e.sku],["Sold by",et(t.length,"vendor")],["Sold out at",et(t.filter(r=>!r.units).length,"vendor")]],actions:[]}};function Zl(){let e={};return fr().filter(t=>t.review&&t.order).forEach(t=>(e[lr(t.order).batch]??=[]).push(t)),Object.entries(e).map(([t,r])=>{let a=fe.updates.some(s=>s.to==="batch:"+t),i=lr(r[0].order).items[0].p;return{id:t,title:`Batch ${t}`,sub:`${Qt[i].name}, ${Qr(r[0].vendor)}`,tag:`${et(r.length,"report")}`,bad:!0,pic:ts(i),gemma:"The number on the vials doesn’t match the lab report. The testing team compares them first.",facts:[["Customers who have it",String(fh(t))],["With",r[0].owner]],actions:[a?qe("Customers warned",null,"",{off:!0}):qe("It’s wrong, warn the customers",()=>Ge.sendUpdate({to:"batch:"+t,title:`We’re checking batch ${t}`,en:`We’re checking the lab report for batch ${t}. Please set these vials aside and don’t use them in your work until we write again.`,zh:`我们正在核实批次 ${t} 的检测报告。在我们再次通知之前，请先将这些产品放在一边，不要在工作中使用。`}),"Sent. The review stays open"),qe("The label is fine",()=>r.forEach(s=>Ge.reviewed(s.id)),"Review finished")]}})}var yv=30,tn={sales:["Sales","$"],orders:["Orders",""],earn:["You earn","$"],ship:["Days to ship","d"],refunds:["Refunded","$"],partner:["Communities earn","$"]};function xi(e,t="vendor",r=yv,a={}){let i={metric:e,by:t,days:r,store:"all",vendor:"all",...a},s=cr[e],n=s.of(va(i)),o=s.of(va(i,1)),l=kl(i);return{metric:e,by:t,days:r,only:a,name:tn[e][0],unit:tn[e][1],now:n,before:o,move:o?Math.round((n-o)/o*100):0,lowIsGood:!!s.lowIsGood,line:l.now,was:l.before,labels:l.labels,parts:Kn(i).slice(0,7).map(c=>({id:c.id,name:c.name,value:c.value,before:c.before}))}}var Si=(e,t)=>t==="$"?ut(e):t==="d"?e.toFixed(1):Math.round(e).toLocaleString("en-US");function bv(e,t=1){let r=Qe.stock.filter(n=>!n.units||n.units/(n.perWeek*t)*7<=e),a=Rt("ship").filter(n=>yr(n)||ya(n)+e>ji.ship.limit&&(_i-n.paidAt)/Qi+e>Gt[n.vendor].speed+2).length,i=cr.sales.of(ga(0,14))/14,s=e>=1?fi().filter(n=>n.b.until<=_i+e*Qi):[];return{dry:r,late:a,sales:i*e*t,orders:Math.round(cr.orders.of(ga(0,14))/14*e*t),bills:s,at:_i+e*Qi}}var ht=(e,t,r,a,i={})=>{let s=r();return{id:e,name:t,n:s.length,items:()=>r().map(a),...i}},bi=(e,t,r,a,i)=>ht(e,t,r,a,{bad:r().length>0,...i});function ea(){let e=De.role,t=Qe.orders.filter(d=>d.vendor===De.myVendor);if(e==="vendor"){let d=er(De.myVendor),p=()=>Rt("ship",Qe.orders.filter(y=>y.vendor===De.myVendor)).sort((y,g)=>y.since-g.since),v=()=>fr().filter(y=>y.vendor===De.myVendor);return[{id:"orders",name:F("Orders","订单"),line:`${p().length} to ship`,n:p().filter(yr).length,shelves:[bi("ship",F("To ship","待发货"),p,ur),ht("transit",F("On the way","运输中"),()=>Rt("transit",t),ur),ht("done",F("Delivered","已送达"),()=>Rt("done",t).slice(0,60),ur)]},{id:"people",name:F("Customers","客户"),line:et(v().length,"open request"),n:v().filter(y=>fe.clock(y).late).length,shelves:[bi("late",F("Late","已超时","Atrasadas"),()=>v().filter(y=>fe.clock(y).late),xa),ht("open","All open",v,xa)]},{id:"products",name:F("Products","产品"),line:F("Your stock and lab reports","库存与检测报告"),n:0,shelves:[ht("stock",F("Stock","库存"),()=>Qe.stock.filter(y=>y.vendor===De.myVendor).sort((y,g)=>y.units-g.units),ih)]},{id:"money",name:F("Bill","账单"),line:d.state==="verifying"?F("Being checked","核实中"):d.left?F(`${ut(d.left)} due ${dr(d.until)}`,`${ut(d.left)}，${dr(d.until)}到期`):F("All paid","已付清"),n:d.left&&d.state!=="verifying"?1:0,shelves:[ht("bill",F("March bill","三月账单"),()=>[De.myVendor],()=>({id:"mybill",title:F("March 2027","2027 年 3 月"),sub:d.left?F(`Due ${dr(d.until)}, 11:59 PM`,`${dr(d.until)} 23:59 到期`):"",gemma:d.question?`You asked: “${d.question.text}” ${d.question.answer?`Research Vault: “${d.question.answer}”`:"Research Vault will answer here."}`:"",tag:F(...fe.billNames[d.state].slice(0,2)),amount:ut(d.left||d.total),pic:wa("bill"),facts:[[F("Monthly fee","平台费"),ut(fe.FEE)],["Share of sales",ut(d.commission,!0)],[F("Still open","待付"),ut(d.left,!0)],["Pay to",`0x4c1e…90ab (${F("sample","示例")})`]],actions:d.left&&d.state!=="verifying"?[qe(F(`I paid ${ut(d.left,!0)}`,`我已付款 ${ut(d.left,!0)}`),(y,{how:g="USDC, Ethereum"}={})=>Ge.sendPayment(De.myVendor,{amount:d.left,method:g.split(", ")[0],net:g.split(", ")[1]||"",ref:y}),F("Sent to be checked","已提交核实"),{main:!0,ask:F("Payment reference","付款凭证号"),picks:{how:[F("How you paid","付款方式"),["USDC, Ethereum","USDT, Tron","Bitcoin",["Bank transfer",F("Bank transfer","银行转账")]]]}}),qe(F("Ask about it","咨询账单"),y=>Ge.askBill(De.myVendor,y),F("Sent to Research Vault","已发送"),{ask:F("Your question","您的问题")})]:[]}))]}]}if(e==="customer"){let d=()=>Qe.orders.filter(y=>y.customer===De.myCustomer),p=()=>fe.tickets.filter(y=>y.customer===De.myCustomer),v=d().filter(y=>["check","ship","transit"].includes(y.stage)).length;return[{id:"orders",name:F("My orders","","Mis pedidos"),line:F(`${et(v,"order")} on the move`,"",`${v} en curso`),n:0,shelves:[ht("all",F("My orders","","Mis pedidos"),d,ur)]},{id:"people",name:F("Help","","Ayuda"),line:F("Your requests","","Sus solicitudes"),n:p().filter(y=>y.status==="proposed").length,shelves:[ht("mine",F("My requests","","Mis solicitudes"),()=>[...p(),null],y=>y?xa(y):uv(),{n:p().length})]},{id:"products",name:F("Lab reports","","Informes"),line:F("For research use only","","Solo para investigación"),n:0,shelves:[ht("labs",F("Published","","Publicados"),()=>fe.reports.filter(y=>y.state==="published"),y=>({...ah(y),tag:F("Published","","Publicado"),actions:[]}))]}]}if(e==="partner"){let d=()=>Qe.orders.filter(y=>y.store===De.myStore),p=Ha[De.myStore],v=Or(p.id);return[{id:"orders",name:"Orders",line:`${et(Zs(p.id).orders,"order")} in 28 days`,n:0,shelves:[ht("recent","Latest",()=>d().slice(0,40),y=>({...ur(y),actions:[]}))]},{id:"money",name:"Earnings",line:`${ut(v.left)} on March 15`,n:0,shelves:[ht("payout","Next payout",()=>[p],y=>({...nh(y),actions:[]})),{id:"chart",name:"Your sales",chart:{metric:"sales",by:"product",only:{store:p.id}}}]},{id:"people",name:"Updates",line:"From Research Vault",n:0,shelves:[ht("news","Updates",()=>fe.updates.filter(y=>y.to==="partners"),y=>({...sh(y),sub:"From Research Vault",tag:Wa(y.at),actions:[]}))]}]}let r=()=>Rt("ship").filter(yr).sort((d,p)=>d.since-p.since),a=Zl(),i=fe.requests.filter(d=>d.state==="waiting").length,s=fe.flagged.filter(d=>d.state==="held").length,n=fe.reports.filter(d=>d.state==="approved").length,o=()=>Qe.stock.filter(d=>d.units/d.perWeek<2).sort((d,p)=>d.units-p.units),l=Qe.vendors.filter(d=>er(d.id).state==="verifying").length,c=Qe.stores.slice(1).filter(d=>["approve","ready","hold","verifying"].includes(Or(d.id).state)).length,u=()=>Rt("check").sort((d,p)=>qi(p).ok-qi(d).ok),h=[{id:"orders",name:"Orders",line:`${r().length} have waited too long`,n:r().length,shelves:[bi("late","Waiting too long",r,ur),ht("ship","To ship",()=>Rt("ship"),ur),ht("transit","On the way",()=>Rt("transit"),ur),ht("done","Delivered",()=>Rt("done").slice(0,60),ur),ht("pay","Not paid yet",()=>Rt("pay"),ur)]},{id:"people",name:"People",line:`${et(Kr().length,"customer")} waiting for an answer`,n:Kr().length+s,shelves:[bi("late","Need an answer",()=>Kr().sort((d,p)=>fe.clock(d).due-fe.clock(p).due),xa),ht("open","All requests",()=>fr(),xa),ht("held","Message checks",()=>fe.flagged,dh,{n:s,bad:s>0}),ht("customers","Customers",()=>Qe.customers.slice(0,60),hh,{n:Qe.customers.length}),ht("limits","Account limits",()=>fe.requests,uh,{n:i,bad:i>0})]},{id:"products",name:"Products",line:`${et(n,"lab report")} ready to publish`,n:n+a.length,shelves:[ht("labs","Lab reports",()=>[...fe.reports].sort((d,p)=>(p.state==="approved")-(d.state==="approved")),ah,{n}),bi("batches","Problem batches",Zl,d=>d),bi("low","Running out",o,ih),ht("tests","At the lab",()=>fe.tests,(d,p)=>({id:"test-"+(p??d.batch),title:d.name,sub:`${Qr(d.vendor)}, ${d.batch}`,tag:d.state,bad:d.bad,pic:ts(Qe.products.find(v=>d.batch.endsWith(v.sku)).id),facts:[["Since",Wa(d.since)]],actions:[]})),ht("all","Everything you sell",()=>Qe.products,vh)]},{id:"network",name:"Partners",line:`${Qe.vendors.length} vendors, ${Qe.stores.length-1} communities`,n:0,shelves:[ht("vendors","Vendors",()=>[...Qe.vendors].sort((d,p)=>fe.total(p.id)-fe.total(d.id)),ph),ht("stores","Communities",()=>Qe.stores.slice(1),mh),ht("news","Updates you sent",()=>fe.updates,sh)]},{id:"money",name:"Money",line:`${et(u().length,"payment")} to check`,n:u().length+l+c,shelves:[bi("check","Payments to check",u,ch),ht("bills","Vendor bills",()=>Qe.vendors,Yl,{n:l,bad:l>0}),ht("payouts","Community payouts",()=>Qe.stores.slice(1),nh,{n:c}),{id:"reports",name:"How you’re doing",chart:{metric:"sales",by:"vendor"}},ht("gaps","Doesn’t add up",()=>Dl(),hv)]},{id:"house",name:"House rules",line:`${et(fe.rules.filter(d=>d.state==="live").length,"rule")} running`,n:0,shelves:[ht("rules","Rules",()=>fe.rules,pv),ht("walls","Always on",()=>fe.locked,mv),ht("soon","Coming up",()=>zl(),vv),ht("team","Team",()=>[{name:"Aubrey",role:"Owner",owner:!0},{name:"Phil",role:"Owner",owner:!0},...fe.admins],fv),ht("log","What happened",()=>De.log,gv)]}];return e==="admin"?h.filter(d=>d.id!=="money"):h}var lo=e=>ea().find(t=>t.id===e),rs=(e,t)=>lo(e)?.shelves.find(r=>r.id===t);function _v(){let e=ea();if(!["exec","admin"].includes(De.role))return e.filter(a=>a.n||["orders","money"].includes(a.id)).map(a=>({text:hr()?`${Ar(a.name)}：${Ar(a.line)}`:`${a.name}: ${a.line}`,go:`r/${a.id}`}));let t=(a,i)=>e.find(s=>s.id===a)?.shelves.find(s=>s.id===i)?.n||0;return[[t("orders","late"),a=>`${et(a,"order")} waiting too long`,"r/orders/late"],[t("people","late"),a=>`${et(a,"customer")} waiting for an answer`,"r/people/late"],[t("money","check"),a=>`${et(a,"payment")} to check`,"r/money/check"],[fe.reports.filter(a=>a.state==="approved").length,a=>`${et(a,"lab report")} ready`,"r/products/labs"],[t("products","low"),a=>`${et(a,"product")} running out`,"r/products/low"]].filter(([a])=>a).map(([a,i,s])=>({text:i(a),go:s}))}function xv(){let e=De.role,t=["exec","admin"].includes(e),r=(h,d,p)=>({what:h,done:d,of:p,pct:d>=p?100:Math.min(99,Math.round(d/p*100))}),a=h=>e==="vendor"?h.vendor===De.myVendor:e==="customer"?h.customer===De.myCustomer:e==="partner"?h.store===De.myStore:!0,i=Qe.orders.filter(h=>a(h)&&!["cancelled","pay"].includes(h.stage)&&(e==="customer"||_i-h.placed<14*Qi)),s=(...h)=>i.filter(d=>h.includes(d.stage)).length,n=Rt("ship").filter(a),o=fr().filter(h=>t||e==="vendor"&&h.vendor===De.myVendor),l=Qe.stock.filter(h=>t||e==="vendor"&&h.vendor===De.myVendor),c=fe.reports.filter(h=>h.state!=="replaced"),u={orders:e==="customer"||e==="partner"?[r(F("arrived","已送达","entregados"),s("done"),i.length)]:[r(F("shipped","已发货"),s("transit","done"),i.length),r(F("still on time","未超时"),n.filter(h=>!yr(h)).length,n.length)],people:[r(F("still on time","未超时"),o.filter(h=>!fe.clock(h).late).length,o.length)],products:[r(F("well stocked","库存充足"),l.filter(h=>h.units/h.perWeek>=2).length,l.length)]};if(t){let h=fe.updates.filter(d=>!en(d));u.people.push(r("messages checked",fe.flagged.filter(d=>d.state!=="held").length,fe.flagged.length)),u.products.push(r("lab reports published",c.filter(d=>d.state==="published").length,c.length)),u.network=[r("have read your updates",h.reduce((d,p)=>d+p.read.length,0),h.reduce((d,p)=>d+gh(p),0))],u.money=[r("vendor bills paid",Qe.vendors.filter(d=>er(d.id).state==="paid").length,Qe.vendors.length)],u.house=[r("rules running",fe.rules.filter(d=>d.state==="live").length,fe.rules.length)]}return ea().map(({id:h,name:d})=>({id:h,name:d,parts:(u[h]||[]).filter(p=>p.of)})).filter(h=>h.parts.length)}var Sv={r1:"Reminded the agent",r2:"Told the manager",r3:"Handed to Research Vault",r4:"Asked an admin to look",r5:"Late shipping reminders",r6:"Payment reminders"};function wv(){let e=De.role,t=["exec","admin"].includes(e),r=Xn(),a=v=>e==="vendor"?v.vendor===De.myVendor:e==="customer"?v.customer===De.myCustomer:e==="partner"?v.store===De.myStore:!0,i=Qe.orders.filter(v=>a(v)&&v.stage!=="cancelled"&&_i-v.placed<30*Qi),s=i.filter(v=>!["pay","check"].includes(v.stage)),n=(v,y)=>v.reduce((g,m)=>g+y(m),0),o=v=>F(et(v,"order"),`${v} 个订单`),l=v=>F(`last ${v} days`,`最近 ${v} 天`),c=(v,y,g,m=!1)=>{let x=g.map(E=>({...E,value:Math.round(E.value)})).filter(E=>E.value>0);m&&x.sort((E,f)=>f.value-E.value),x.length>6&&(x=[...x.slice(0,5),{name:F(`${x.length-5} others`,`其他 ${x.length-5} 项`,`${x.length-5} más`),value:n(x.slice(5),E=>E.value),to:x[0].to,rest:!0}]);let S=n(x,E=>E.value),w=x.map(E=>E.value/S*100),T=w.map(Math.floor);return w.map((E,f)=>[E-T[f],f]).sort((E,f)=>f[0]-E[0]).slice(0,100-n(T,E=>E)).forEach(([,E])=>T[E]+=1),{unit:v,note:y,total:S,parts:x.map((E,f)=>({...E,pct:T[f]}))}},u=(v,y,g)=>{let m=i.filter(x=>x.stage===v);return{name:y,value:r?n(m,x=>x.total):m.length,sub:r?o(m.length):"",to:g}},h=v=>Qe.products.map(y=>({name:`${y.name} ${y.size}`,value:n(s.filter(g=>g.items[0].p===y.id),v)})),d=e==="customer"?"all":e==="partner"?"recent":"",p={orders:c(r?"$":"",r?`${o(i.length)}${F(", ","，",", ")}${l(30)}`:`orders, ${l(30)}`,[u("done",F("Delivered","已送达","Entregados"),d||"done"),u("transit",F("On the way","运输中","En camino"),d||"transit"),u("ship",F("To ship","待发货","Por enviar"),d||"ship"),u("check",F("Checking payment","付款核实中","Revisando el pago"),d),u("pay",F("Not paid yet","待付款","Sin pagar"),d||"pay")])};if(t||e==="vendor"){let v=fr().filter(x=>t||x.vendor===De.myVendor),y=n(Qe.vendors.filter(x=>t||x.id===De.myVendor),x=>fe.scores[x.id].tickets),g=(...x)=>v.filter(S=>x.includes(S.status)).length;p.people=c("",F("requests, last 90 days","工单数，最近 90 天"),[{name:F("Solved","已解决"),value:Math.max(0,y-v.length)},{name:F("Being worked on","处理中"),value:g("progress","action"),to:"open"},{name:F("New","新工单"),value:g("new"),to:"open"},{name:F("Waiting for the customer","等待客户"),value:g("customer","proposed"),to:"open"},{name:F("Ready to close","可以关闭"),value:g("ready"),to:"open"}]);let m=Qe.stock.filter(x=>t||x.vendor===De.myVendor);p.products=c("","units in stock",Qe.products.map(x=>({name:`${x.name} ${x.size}`,value:n(m.filter(S=>S.p===x.id),S=>S.units),to:t?"all":"stock"})),!0)}if(t&&(p.network=c(r?"$":"",`${r?"sold":"orders"} through communities, ${l(30)}`,Qe.stores.slice(1).map(v=>{let y=s.filter(g=>g.store===v.id);return{name:v.name,value:r?n(y,g=>g.total):y.length,sub:r?o(y.length):"",to:"stores"}}),!0),p.house=c("",`times a rule helped, ${l(30)}`,fe.rules.filter(v=>v.state==="live").map(v=>({name:Sv[v.id],value:Zn(v).length,to:"rules"})),!0)),r&&["exec","vendor"].includes(e)){let v=n(s,Jn),y=e==="exec"?n(s,Xs):0;p.money=c("$",F(`paid by customers, ${l(30)}`,`客户付款，${l(30)}`),[{name:e==="exec"?"Goes to vendors":"Yours, before the monthly fee",value:n(s,g=>g.total)-v,to:"bills"},{name:"Research Vault",value:v-y},{name:"Goes to communities",value:y,to:"payouts"}])}return e==="partner"&&(p.money=c("$",`earned, ${l(30)}`,h(Xs),!0)),ea().filter(v=>p[v.id]?.total).map(({id:v,name:y,shelves:g})=>({id:v,name:y,...p[v],parts:p[v].parts.map(m=>({...m,to:g.some(x=>x.id===m.to)?m.to:""}))}))}function as(e=new Set){let t=De.role;if(t==="vendor")return[...ea()[1].shelves[0].items().slice(0,2),...ea()[0].shelves[0].items().slice(0,3)].map((s,n)=>({...s,room:s.pic.kind==="face"?"people":"orders",ask:n<2?F("A customer is waiting","客户正在等待"):F("Ready to ship?","可以发货了吗？")}));if(t==="customer")return fe.tickets.filter(s=>s.customer===De.myCustomer&&s.status==="proposed").map(xa).map(s=>({...s,room:"people",ask:F("Is this solved?","","¿Está resuelto?")}));if(t==="partner")return[];let r=Zl().map(s=>({...s,ask:"Is this label right?",room:"products"})),a=Kr().sort((s,n)=>fe.clock(s).due-fe.clock(n).due).filter(s=>!s.review&&!e.has(s.id)).slice(0,2);if(r.push(...a.map(xa).map(s=>({...s,ask:s.actions[0]?.asks||"Send this reply?",room:"people"}))),qa()){let s=Rt("check").filter(c=>qi(c).ok);s.length&&r.push({id:"pay-all",title:et(s.length,"payment"),sub:"Amount, reference and date all match",tag:"Everything matches",amount:ut(s.reduce((c,u)=>c+u.total,0)),pic:wa("payments"),ask:"Approve them all?",room:"money",stack:s.slice(0,5).map(c=>Ut[c.customer].name),facts:[["Biggest",ut(Math.max(...s.map(c=>c.total)))],["Left for you to look at",String(Rt("check").length-s.length)]],actions:[qe("Approve all",()=>Ge.approve(s.map(c=>c.id)),"Approved. Vendors can ship",{main:!0,owner:!0})]});let n=Qe.vendors.find(c=>er(c.id).state==="verifying"&&er(c.id).tx.checks.every(u=>u[1]));n&&r.push({...Yl(n),ask:"Did it arrive?",room:"money"});let o=Qe.vendors.find(c=>c!==n&&er(c.id).question&&!er(c.id).question.answer);o&&r.push({...Yl(o),ask:"Can you answer this?",room:"money"});let l=fe.requests.find(c=>c.state==="waiting");l&&r.push({...uh(l),ask:"Limit this account?",room:"people"})}let i=fe.flagged.find(s=>s.state==="held");return i&&r.push({...dh(i),ask:"Block this message?",room:"people"}),r}function Mv(){if(!["exec","admin"].includes(De.role))return[];let e=Rt("ship").filter(t=>yr(t)&&!De.nudged.has(t.id));return[...Qe.vendors.map(t=>({v:t,l:e.filter(r=>r.vendor===t.id)})).filter(t=>t.l.length).map(({v:t,l:r})=>({room:"orders",icon:"orders",text:`Reminded ${t.name}`,n:r.length,run:()=>r.forEach(a=>Ge.nudge(a.id))})),...fe.reports.filter(t=>t.state==="approved").map(t=>({room:"products",icon:"report",text:`Published ${Qt[t.p].name}`,n:1,run:()=>Ge.publish(t.id)})),...fe.updates.filter(t=>!t.reminded&&_i-t.at>Qi).map(t=>({room:"network",icon:"support",text:`Followed up “${t.title}”`,n:1,run:()=>Ge.remindUpdate(t.id)}))]}function wi(e){let t=l=>String(l||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),r=t(e.trim());if(r.length<2)return[];let a=De.role,i=(...l)=>l.some(c=>t(c).includes(r)),s=l=>a==="vendor"?l.vendor===De.myVendor:a==="customer"?l.customer===De.myCustomer:a==="partner"?l.store===De.myStore:!0,n=["exec","admin"].includes(a),o=[];return n&&o.push(...Qe.vendors.filter(l=>i(l.name,l.zh)).map(ph),...Qe.stores.slice(1).filter(l=>i(l.name,l.owner)).map(mh),...Qe.customers.filter(l=>i(l.name,l.email)).slice(0,4).map(hh),...Qe.products.filter(l=>i(l.name,Ar(l.name,"zh"),Ar(l.name,"es"))).map(vh)),a!=="partner"&&o.push(...fe.tickets.filter(l=>(n||s({...l}))&&i(l.id,Ut[l.customer].name,l.issue,fe.issueZh(l.issue),fe.es(l.issue))).slice(0,3).map(xa)),o.push(...Qe.orders.filter(l=>s(l)&&i(l.id,l.tracking,l.batch)).slice(0,4).map(l=>a==="partner"?{...ur(l),actions:[]}:ur(l))),o.slice(0,8)}function Ql(e,t,r){let a=Nl();return e.run(t,r),a}var ec=qu;var{S:ra}=Mi,Ev=(e,t)=>t.test(e),tc=()=>["exec","admin"].includes(ra.state.role),rc=()=>({exec:["Who sells the most?","What runs out soon?","Who ships slowly?","What should I do first?"],admin:["Who is waiting for an answer?","What runs out soon?","Who ships slowly?","What should I do first?"],vendor:["What should I ship first?","What runs out soon?","Who is waiting for an answer?"],customer:["Where is my order?","How is my request going?"],partner:["What sells best?","How much do I earn?"]})[ra.state.role],Tv=[[new RegExp("^(请|帮我|全部|都|[把给].{1,12}?)*(批准|关闭|关了|关掉|暂停|停用|封掉|付钱|删除|删掉|删了)(?!的)(?!.*(多少|(?<![这那])几|哪|谁|什么|怎么|了吗|了没|过吗|数量|列表|记录|情况))"),"approve it"],[new RegExp("^((请|帮我|全部|都|[把给](?!我).{1,12}?)+(退款|付款)|(退款|付款)(?=给|掉|一下|吧|这|那|[他她它]|所有|全部|rv|t-))(?!的|率|额|列)(?!.*(多少|(?<![这那])几|哪|谁|什么|怎么|了吗|了没|过吗|数量|列表|记录|情况))"),"approve it"],[/^(por favor,? )?(aprueb[ae]|reembols[ae]|paga|pague|suspend[ae]|bloque[ae]|cierr[ae]|borr[ae]|elimin[ae]|devuelv[ae])((se)?(lo|la|los|las)|les?)?\b(?! (del?|de la) (mes|semana|dia|ano|trimestre)\b| (mensual|semanal|diario|anual|trimestral|contable)\b)/,"approve it"],[/(多少|几)(个|张)?订单|订单(数|有多少)|cuant[oa]s (pedidos|ordenes)/,"how many orders"],[/(卖|销量|销售).*(最|好)|(最|什么).*卖|畅销|热销|领先|\b(mas|mejor) (se )?(ha |han )?vend(e|en|o|id[oa]s?|io|ieron)\b|\bvend(e|en|o|id[oa]s?|io|ieron|emos|imos) (mas|mejor)\b|\bmejor vendedor\b/,"most sales"],[/(没|未|待|要)发(货|的|几|多少)|\b(por|sin|falta\w*|que) enviar\b|\bpedidos? pendientes?\b/,"orders to ship"],[/订单|\bpedidos?\b|\bordenes\b/,"order"],[/(超时|延误|太久|过久|晚了|迟)|\b(atras|retras|demor|tard[eoa]s?\b)/,"late"],[/发货|先发|\benvi(o|os|a|as|an|ar|amos|aron|ado|ada|ados|adas|e|en|aste)\b|\bdespach\w+/,"ship"],[/最快|发货.{0,3}快|\brapid(o|a|os|as|amente)\b/,"fast"],[/慢|\blent(o|a|os|as|amente)\b|\btardan?\b/,"slow"],[new RegExp("(?<!领)先(?!生)|紧急|急事|重要|待办|[该要]做什么|需要我|\\b(primero|urgentes?|importantes?|empiezo|empezar)\\b|que (hago|deb(o|emos) hacer)"),"first"],[/今天|\bhoy\b/,"today"],[/(本|这|上)周|\bsemana\b/,"week"],[/季度|\btrimestre\b/,"quarter"],[/库存|存货|售罄|卖完|卖光|用完|[缺断没补]货|\bagota\w*|\bexistencias?\b|\binventario\b|\breponer\b|se (estan? )?acab/,"running out"],[/检测|报告|证书|\bcertificados?\b|\binformes?\b|\banalisis\b|\blaboratorio\b/,"lab report"],[/回复|工单|投诉|等待|帮助|客服|\b(solicitud(es)?|respuestas?|respond(er|e|en|es|emos|io|ieron|id[oa]s?|iendo)|esper(a|o|an|as|amos|ando|ar|aba|aban|ado)|quejas?|reclamos?|ayuda)\b/,"waiting answer"],[/退[款货钱]|\b(reembols|devoluci|devolver|devuel)\w*/,"refund"],[/欠|账单|未付|[该要][付交缴].{0,4}多少|\b(debo|debe[ns]?|debemos)\b(?! (?!pagar)\w+[aei]r\b)|\b(deudas?|facturas?)\b|cuanto (tengo|tenemos|hay) que pagar/,"owe bill"],[/分成|结算|proximo pago|pagos? a/,"payout"],[/社群|社区|合作伙伴|\b(comunidad|socio)\w*/,"community"],[/赚|收入|佣金|利润|\b(gan(o|a|e|an|en|ar|amos|ado|aron)|ganancias?|ingresos|comision(es)?)\b/,"earn"],[/销售|销量|营业额|卖|\bvend(e|en|o|i|emos|imos|iste|id[oa]s?|io|ieron)\b|\bventas?\b/,"sales"],[/产品|什么|\bproductos?\b|que se vende/,"product"],[/哪里|在哪|到哪|快递|包裹|物流|什么时候到|[没未]收到|还没到|\b(donde|paquetes?|llega|llego|llegado|seguimiento|rastreo)\b/,"where"]];function Av(e){let t=e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f¿¡]/g,"");return[...Tv.filter(([r])=>r.test(t)).map(([,r])=>r),e].join(" ")}var Rv=[[/refund/i,"refunds"],[/(communit|partner)\w* (earn|get|make)|owe\b.*(communit|partner)/i,"partner"],[/\b(earn|commission|profit|make|made|income)\b/i,"earn"],[/\b(ship|fast|slow|speed|quick)/i,"ship"],[/how many orders|orders? (by|per|a day|each)|number of orders/i,"orders"],[/\b(sales?|sell|sells|sold|selling|revenue|best|most|top|doing)\b/i,"sales"]],ta=(e,t)=>rs(e,t)?.items()||[],Rr=(e,t,r)=>({say:e,room:t,items:r.slice(0,8),more:Math.max(0,r.length-8),every:r}),ac=e=>({...Cv(e),q:e});function Cv(e){let t=Av(e.trim()),r=ra.state.role;if(ec(e))return{say:F("I can’t help with use, dosing or health questions. Everything here is for laboratory research only.","我不能提供用法、剂量或健康方面的建议。所有产品仅供实验室研究使用。","No puedo ayudar con uso, dosis o salud. Todo es solo para investigación de laboratorio.")};if(r==="customer"&&/\brefund\b|\b(send|return) (it|this|that|them|me)\b/i.test(t))return Rr(F("The vendor sends refunds. Open the order and press Get help, and I’ll keep an eye on it.","","Los reembolsos los envía el vendedor. Abra el pedido y pulse Pedir ayuda."),"orders",ta("orders","all"));if(tc()&&/\b(approve|pay|send|refund|suspend|ban|close|delete) (it|them|all|everyone|this|that|him|her)\b/i.test(t))return{say:"That one stays with you. I can bring it to you, ready to approve.",items:as().slice(0,4),room:"house",no:!0};if(/what (should|do) i|first|today|urgent|start|important|need me/i.test(t)&&!/ship|how (much|many)|\b(sell|sells|sold|sales|earn|earned|make|made|owe|owed|revenue|commission)\b/i.test(t)){let l=as();return l.length?Rr(F("Start here.","请先处理这些。","Empiece por aquí."),"house",l):{say:F("Nothing needs you right now.","目前没有待处理事项。","No hay nada pendiente.")}}if(/order.*(late|stuck|wait)|(late|stuck|slow) order|ship first/i.test(t)&&r!=="customer"){let l=r==="partner"?ra.inStage("ship").filter(c=>c.store===ra.state.myStore&&ra.isLate(c)).map(c=>({...ur(c),actions:[]})):ta("orders",r==="vendor"?"ship":"late");return Rr(r==="vendor"?F("Oldest first.","等待最久的排在最前。"):`${et(l.length,"order")} waited too long.`,"orders",l)}let a=/\bto ship\b/i.test(t)&&!/\b(how long|takes?|fast\w*|slow\w*|quick\w*|average)\b/i.test(t),i=r==="vendor"&&/\border/i.test(t)&&!/how many orders|orders? (by|per|a day|each)|refund|RV-?\d/i.test(t);if(a&&(r==="vendor"||tc()&&/\border/i.test(t))||i){let l=ta("orders","ship");return Rr(`${et(l.length,"order")} to ship.`,"orders",l)}if(/\b(run|runs|running) out|stock|sold out/i.test(t)&&!["customer","partner"].includes(r)){let l=ta("products",r==="vendor"?"stock":"low").filter(c=>r!=="vendor"||c.level<.2);return Rr(F(`${et(l.length,"product")} running low.`,`${l.length} 种产品库存不足。`),"products",l)}if(/\b(at the lab|lab (report|result|test)s?|coas?)\b|reports? ready/i.test(t)&&r!=="partner")return Rr(F("Here are the lab reports.","这是检测报告。","Aquí están los informes."),"products",ta("products",r==="vendor"?"stock":"labs"));if(/waiting|answer|ticket|request|angry|unhappy|complain|help/i.test(t)&&r!=="partner"){let l=ta("people",r==="customer"?"mine":"late").filter(c=>c.id!=="new");return Rr(F(`${et(l.length,"request")}, oldest first.`,`${l.length} 个工单，最早的在前。`,`${l.length} ${l.length===1?"solicitud":"solicitudes"}, primero la más antigua.`),"people",l)}if(r==="customer"&&/order|where|\b(owe|owes|bill|bills|unpaid)\b/i.test(t))return Rr(F("Your latest orders.","","Sus últimos pedidos."),"orders",ta("orders","all"));if(r==="exec"&&/payout|\b(owe|pay)\b.*(communit|partner)/i.test(t))return Rr("This is what you owe each community.","money",ta("money","payouts"));if(/\b(owe|owes|bill|bills|unpaid)\b/i.test(t)&&r!=="partner")return r==="admin"?{say:"Only Aubrey and Phil can open money. You’ll see whether something is paid, never how much."}:Rr("Here’s where the bills stand.","money",ta("money",r==="vendor"?"bill":"bills"));if(r==="partner"&&/earn|owe|paid|payout|commission|profit|income|how much(?!.*\b(sell|sold)\b)/i.test(t))return Rr("Your next payout.","money",ta("money","payout"));let s=Rv.find(([l])=>Ev(t,l))?.[1],n={partner:["sales","orders","earn"],vendor:["sales","orders","ship","refunds"]}[r]||[];if(s&&(tc()||n.includes(s))){if(r==="admin"&&["sales","earn","refunds","partner"].includes(s))return{say:"Only Aubrey and Phil see amounts. Here are the order numbers instead.",room:"money",chart:xi("orders","vendor")};let l=/product|peptide|sells? best|vial/i.test(t)||r==="partner"?"product":s==="partner"||/communit|store|partner/i.test(t)?"store":"vendor",c=/week|today/i.test(t)?7:/quarter|three months|90/i.test(t)?90:30,u=r==="partner"&&s==="earn"?"sales":s,h=r==="partner"?null:r==="vendor"?ra.vendorOf[ra.state.myVendor]:ra.D.vendors.find(g=>t.toLowerCase().includes(g.name.split(" ")[0].toLowerCase())||t.includes(g.zh)),d=xi(u,h?"product":l,c,h?{vendor:h.id}:r==="partner"?{store:ra.state.myStore}:{}),p=u==="ship"&&/\b(fast|quick)/i.test(t)&&!/how (fast|quick)/i.test(t),v=p?d.parts.at(-1):d.parts[0],y=v?u==="ship"?l==="vendor"&&!h?`${v.name} is the ${p?"fastest":"slowest"}, at ${v.value.toFixed(1)} days.`:`${d.now.toFixed(1)} days on average.`:`${h?h.name+": ":""}${v.name} leads with ${Si(v.value,d.unit)}.`:"Nothing in that time.";return v?{say:y,room:"money",chart:d}:{say:y,room:"money"}}let o=wi(e.trim().replace(/^¿?(find|show|open|where is|who is|busca|buscar|muestra|abre|abrir|dónde está|quién es|查找|搜索|打开|找|查)( ?me)?\s*/i,"").replace(/[?？]$/,""));return o.length?Rr(F("Found it.","找到了。","Lo encontré."),"orders",o):{say:F("I couldn’t find that. Try a name, an order number, or one of these.","没有找到。请输入姓名、订单号，或点击下方问题。","No lo encontré. Pruebe un nombre o un número de pedido."),ideas:!0}}var Ld="188",Pv=0,yh=1,Lv=2,zo=1,Nv=2,pn=3,Li=0,mr=1,Gr=2,Ss=0,gn=1,bh=2,_h=3,xh=4,kv=5,bs=100,Dv=101,Iv=102,Ov=103,Uv=104,Fv=200,$v=201,Bv=202,zv=203,Ip=204,Op=205,Vv=206,Gv=207,Hv=208,Wv=209,jv=210,qv=211,Xv=212,Yv=213,Zv=214,Uc=0,Fc=1,$c=2,bn=3,Bc=4,zc=5,Vc=6,Gc=7,Nd=0,Jv=1,Kv=2,Na=0,Up=1,Fp=2,$p=3,sl=4,Bp=5,zp=6,Vp=7,Gp=300,ti=301,Ni=302,Vo=303,Go=304,Hc=1e3,Pa=1001,Wc=1002,It=1003,ic=1004,Sh=1005,gr=1006,Qv=1007,Cs=1008,wr=1009,Hp=1010,Wp=1011,_n=1012,kd=1013,ca=1014,Lr=1015,da=1016,Dd=1017,Id=1018,Ps=1020,jp=35902,qp=35899,Xp=1021,Yp=1022,oa=1023,Da=1026,Ca=1027,Od=1028,Ud=1029,ki=1030,Fd=1031,$d=1033,Ho=33776,Wo=33777,jo=33778,qo=33779,jc=35840,qc=35841,Xc=35842,Yc=35843,Zc=36196,Jc=37492,Kc=37496,Qc=37488,ed=37489,Zo=37490,td=37491,rd=37808,ad=37809,id=37810,sd=37811,nd=37812,od=37813,ld=37814,cd=37815,dd=37816,ud=37817,hd=37818,pd=37819,md=37820,fd=37821,gd=36492,vd=36494,yd=36495,bd=36283,_d=36284,Jo=36285,xd=36286,Ko=2300,Sd=2301,sc=2302,wh=2303,Mh=2400,Eh=2401,Th=2402,e0=3200,Qo=0,t0=1,Qa="",tr="srgb",el="srgb-linear",tl="linear",bt="srgb",nc=7680,r0=519,a0=512,i0=513,s0=514,Zp=515,n0=516,o0=517,Jp=518,Kp=519,l0=35044,Ah="300 es",Hr=2e3,xn=2001;function c0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var d0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(d0.Float16Array=Float16Array);function u0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function h0(){let e=rl("canvas");return e.style.display="block",e}var Rh={},Ls=null;function Ch(...e){let t="THREE."+e.shift();Ls?Ls("log",t,...e):console.log(t,...e)}function Qp(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function We(...e){e=Qp(e);let t="THREE."+e.shift();if(Ls)Ls("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function Ve(...e){e=Qp(e);let t="THREE."+e.shift();if(Ls)Ls("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function Wr(...e){let t=e.join(" ");t in Rh||(Rh[t]=!0,We(...e))}function p0(e,t,r){return new Promise(function(a,i){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(s,r);break;default:a()}}setTimeout(s,r)})}var m0={[Uc]:Uc,[$c]:Vc,[Bc]:Bc,[bn]:zc,[Fc]:Fc,[Vc]:$c,[Gc]:Gc,[zc]:bn},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let a=r[e];if(a!==void 0){let i=a.indexOf(t);i!==-1&&a.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let a=r.slice(0);for(let i=0,s=a.length;i<s;i++)a[i].call(this,e);e.target=null}}},ir=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,wd=180/Math.PI;function Is(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ir[e&255]+ir[e>>8&255]+ir[e>>16&255]+ir[e>>24&255]+"-"+ir[t&255]+ir[t>>8&255]+"-"+ir[t>>16&15|64]+ir[t>>24&255]+"-"+ir[r&63|128]+ir[r>>8&255]+"-"+ir[r>>16&255]+ir[r>>24&255]+ir[a&255]+ir[a>>8&255]+ir[a>>16&255]+ir[a>>24&255]).toLowerCase()}function rt(e,t,r){return Math.max(t,Math.min(r,e))}function f0(e,t){return(e%t+t)%t}function lc(e,t,r){return(1-r)*e+r*t}function Md(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Bd(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function g0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Bd(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function v0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Bd(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var Ms,ie=(Ms=class{constructor(t=0,r=0){this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,a=this.y,i=t.elements;return this.x=i[0]*r+i[3]*a+i[6],this.y=i[1]*r+i[4]*a+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=rt(this.x,t.x,r.x),this.y=rt(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=rt(this.x,t,r),this.y=rt(this.y,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(rt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(t)/r;return Math.acos(rt(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,a=this.y-t.y;return r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let a=Math.cos(r),i=Math.sin(r),s=this.x-t.x,n=this.y-t.y;return this.x=s*a-n*i+t.x,this.y=s*i+n*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ms.prototype.isVector2=!0,Ms),Fi=class{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,i,s,n){let o=r[a+0],l=r[a+1],c=r[a+2],u=r[a+3],h=i[s+0],d=i[s+1],p=i[s+2],v=i[s+3];if(u!==v||o!==h||l!==d||c!==p){let y=o*h+l*d+c*p+u*v;y<0&&(h=-h,d=-d,p=-p,v=-v,y=-y);let g=1-n;if(y<.9995){let m=Math.acos(y),x=Math.sin(m);g=Math.sin(g*m)/x,n=Math.sin(n*m)/x,o=o*g+h*n,l=l*g+d*n,c=c*g+p*n,u=u*g+v*n}else{o=o*g+h*n,l=l*g+d*n,c=c*g+p*n,u=u*g+v*n;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,r,a,i,s){let n=r[a],o=r[a+1],l=r[a+2],c=r[a+3],u=i[s],h=i[s+1],d=i[s+2],p=i[s+3];return e[t]=n*p+c*u+o*d-l*h,e[t+1]=o*p+c*h+l*u-n*d,e[t+2]=l*p+c*d+n*h-o*u,e[t+3]=c*p-n*u-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,a=e._y,i=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(r/2),c=n(a/2),u=n(i/2),h=o(r/2),d=o(a/2),p=o(i/2);switch(s){case"XYZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"YZX":this._x=h*c*u+l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u-h*d*p;break;case"XZY":this._x=h*c*u-l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u+h*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],a=t[4],i=t[8],s=t[1],n=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=r+n+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-o)*d,this._y=(i-l)*d,this._z=(s-a)*d}else if(r>n&&r>u){let d=2*Math.sqrt(1+r-n-u);this._w=(c-o)/d,this._x=.25*d,this._y=(a+s)/d,this._z=(i+l)/d}else if(n>u){let d=2*Math.sqrt(1+n-r-u);this._w=(i-l)/d,this._x=(a+s)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-r-n);this._w=(s-a)/d,this._x=(i+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,a=e._y,i=e._z,s=e._w,n=t._x,o=t._y,l=t._z,c=t._w;return this._x=r*c+s*n+a*l-i*o,this._y=a*c+s*o+i*n-r*l,this._z=i*c+s*l+r*o-a*n,this._w=s*c-r*n-a*o-i*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,i=e._z,s=e._w,n=this.dot(e);n<0&&(r=-r,a=-a,i=-i,s=-s,n=-n);let o=1-t;if(n<.9995){let l=Math.acos(n),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+r*t,this._y=this._y*o+a*t,this._z=this._z*o+i*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+a*t,this._z=this._z*o+i*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),i=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Es,O=(Es=class{constructor(t=0,r=0,a=0){this.x=t,this.y=r,this.z=a}set(t,r,a){return a===void 0&&(a=this.z),this.x=t,this.y=r,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(Ph.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(Ph.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,a=this.y,i=this.z,s=t.elements;return this.x=s[0]*r+s[3]*a+s[6]*i,this.y=s[1]*r+s[4]*a+s[7]*i,this.z=s[2]*r+s[5]*a+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,a=this.y,i=this.z,s=t.elements,n=1/(s[3]*r+s[7]*a+s[11]*i+s[15]);return this.x=(s[0]*r+s[4]*a+s[8]*i+s[12])*n,this.y=(s[1]*r+s[5]*a+s[9]*i+s[13])*n,this.z=(s[2]*r+s[6]*a+s[10]*i+s[14])*n,this}applyQuaternion(t){let r=this.x,a=this.y,i=this.z,s=t.x,n=t.y,o=t.z,l=t.w,c=2*(n*i-o*a),u=2*(o*r-s*i),h=2*(s*a-n*r);return this.x=r+l*c+n*h-o*u,this.y=a+l*u+o*c-s*h,this.z=i+l*h+s*u-n*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,a=this.y,i=this.z,s=t.elements;return this.x=s[0]*r+s[4]*a+s[8]*i,this.y=s[1]*r+s[5]*a+s[9]*i,this.z=s[2]*r+s[6]*a+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=rt(this.x,t.x,r.x),this.y=rt(this.y,t.y,r.y),this.z=rt(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=rt(this.x,t,r),this.y=rt(this.y,t,r),this.z=rt(this.z,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(rt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this.z=t.z+(r.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let a=t.x,i=t.y,s=t.z,n=r.x,o=r.y,l=r.z;return this.x=i*l-s*o,this.y=s*n-a*l,this.z=a*o-i*n,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let a=t.dot(this)/r;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(t)/r;return Math.acos(rt(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,a=this.y-t.y,i=this.z-t.z;return r*r+a*a+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,a){let i=Math.sin(r)*t;return this.x=i*Math.sin(a),this.y=Math.cos(r)*t,this.z=i*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,a){return this.x=t*Math.sin(r),this.y=a,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=a,this.z=i,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,a=Math.sqrt(1-r*r);return this.x=a*Math.cos(t),this.y=r,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Es.prototype.isVector3=!0,Es),cc=new O,Ph=new Fi,Ts,Ye=(Ts=class{constructor(t,r,a,i,s,n,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,a,i,s,n,o,l,c)}set(t,r,a,i,s,n,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=r,u[4]=s,u[5]=l,u[6]=a,u[7]=n,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],this}extractBasis(t,r,a){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,s=this.elements,n=a[0],o=a[3],l=a[6],c=a[1],u=a[4],h=a[7],d=a[2],p=a[5],v=a[8],y=i[0],g=i[3],m=i[6],x=i[1],S=i[4],w=i[7],T=i[2],E=i[5],f=i[8];return s[0]=n*y+o*x+l*T,s[3]=n*g+o*S+l*E,s[6]=n*m+o*w+l*f,s[1]=c*y+u*x+h*T,s[4]=c*g+u*S+h*E,s[7]=c*m+u*w+h*f,s[2]=d*y+p*x+v*T,s[5]=d*g+p*S+v*E,s[8]=d*m+p*w+v*f,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[1],i=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return r*n*u-r*o*c-a*s*u+a*o*l+i*s*c-i*n*l}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*n-o*c,d=o*l-u*s,p=c*s-n*l,v=r*h+a*d+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=h*y,t[1]=(i*c-u*a)*y,t[2]=(o*a-i*n)*y,t[3]=d*y,t[4]=(u*r-i*l)*y,t[5]=(i*s-o*r)*y,t[6]=p*y,t[7]=(a*l-c*r)*y,t[8]=(n*r-a*s)*y,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,a,i,s,n,o){let l=Math.cos(s),c=Math.sin(s);return this.set(a*l,a*c,-a*(l*n+c*o)+n+t,-i*c,i*l,-i*(-c*n+l*o)+o+r,0,0,1),this}scale(t,r){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,r)),this}rotate(t){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,r){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,a,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<9;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<9;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ts.prototype.isMatrix3=!0,Ts),dc=new Ye,Lh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y0(){let e={enabled:!0,workingColorSpace:el,spaces:{},convert:function(i,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===bt&&(i.r=ka(i.r),i.g=ka(i.g),i.b=ka(i.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===bt&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qa?tl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,n){return i.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[el]:{primaries:t,whitePoint:a,transfer:tl,toXYZ:Lh,fromXYZ:Nh,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:tr},outputColorSpaceConfig:{drawingBufferColorSpace:tr}},[tr]:{primaries:t,whitePoint:a,transfer:bt,toXYZ:Lh,fromXYZ:Nh,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:tr}}}),e}var lt=y0();function ka(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ws(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var is,b0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{is===void 0&&(is=rl("canvas")),is.width=e.width,is.height=e.height;let a=is.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=is}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rl("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let a=r.getImageData(0,0,e.width,e.height),i=a.data;for(let s=0;s<i.length;s++)i[s]=ka(i[s]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ka(t[r]/255)*255):t[r]=ka(t[r]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,zd=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let i;if(Array.isArray(a)){i=[];for(let s=0,n=a.length;s<n;s++)a[s].isDataTexture?i.push(uc(a[s].image)):i.push(uc(a[s]))}else i=uc(a);r.url=i}return t||(e.images[this.uuid]=r),r}};function uc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?b0.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var x0=0,hc=new O,Nr=class Xo extends Ui{constructor(t=Xo.DEFAULT_IMAGE,r=Xo.DEFAULT_MAPPING,a=Pa,i=Pa,s=gr,n=Cs,o=oa,l=wr,c=Xo.DEFAULT_ANISOTROPY,u=Qa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Is(),this.name="",this.source=new zd(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=s,this.minFilter=n,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let a=t[r];if(a===void 0){We(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let i=this[r];if(i===void 0){We(`Texture.setValues(): property '${r}' does not exist.`);continue}i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[r]=a}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),r||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hc:t.x=t.x-Math.floor(t.x);break;case Pa:t.x=t.x<0?0:1;break;case Wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hc:t.y=t.y-Math.floor(t.y);break;case Pa:t.y=t.y<0?0:1;break;case Wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nr.DEFAULT_IMAGE=null;Nr.DEFAULT_MAPPING=Gp;Nr.DEFAULT_ANISOTROPY=1;var As,Ct=(As=class{constructor(t=0,r=0,a=0,i=1){this.x=t,this.y=r,this.z=a,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,a,i){return this.x=t,this.y=r,this.z=a,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,a=this.y,i=this.z,s=this.w,n=t.elements;return this.x=n[0]*r+n[4]*a+n[8]*i+n[12]*s,this.y=n[1]*r+n[5]*a+n[9]*i+n[13]*s,this.z=n[2]*r+n[6]*a+n[10]*i+n[14]*s,this.w=n[3]*r+n[7]*a+n[11]*i+n[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let r=rt(t.w,-1,1);this.w=2*Math.acos(r);let a=Math.sqrt(1-r*r);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let r,a,i,s,n=t.elements,o=n[0],l=n[4],c=n[8],u=n[1],h=n[5],d=n[9],p=n[2],v=n[6],y=n[10];if(Math.abs(l-u)<.01&&Math.abs(c-p)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+u)<.1&&Math.abs(c+p)<.1&&Math.abs(d+v)<.1&&Math.abs(o+h+y-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let m=(o+1)/2,x=(h+1)/2,S=(y+1)/2,w=(l+u)/4,T=(c+p)/4,E=(d+v)/4;return m>x&&m>S?m<.01?(a=0,i=.707106781,s=.707106781):(a=Math.sqrt(m),i=w/a,s=T/a):x>S?x<.01?(a=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),a=w/i,s=E/i):S<.01?(a=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),a=T/s,i=E/s),this.set(a,i,s,r),this}let g=Math.sqrt((v-d)*(v-d)+(c-p)*(c-p)+(u-l)*(u-l));return Math.abs(g)<.001&&(g=1),this.x=(v-d)/g,this.y=(c-p)/g,this.z=(u-l)/g,this.w=Math.acos((o+h+y-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=rt(this.x,t.x,r.x),this.y=rt(this.y,t.y,r.y),this.z=rt(this.z,t.z,r.z),this.w=rt(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=rt(this.x,t,r),this.y=rt(this.y,t,r),this.z=rt(this.z,t,r),this.w=rt(this.w,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(rt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this.z=t.z+(r.z-t.z)*a,this.w=t.w+(r.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},As.prototype.isVector4=!0,As),S0=class extends Ui{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let a=r.count;for(let i=0;i<a;i++)this.textures[i]=new Nr({width:e,height:t,depth:r.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,s=this.textures.length;i<s;i++){let n=this.textures[i],o=n.images?n.images[0]:n.image;o.width=e,o.height=t,o.depth=r,n.isData3DTexture!==!0&&(n.isArrayTexture=o.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new zd(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class extends S0{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},em=class extends Nr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=It,this.minFilter=It,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},w0=class extends Nr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=It,this.minFilter=It,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Pi,_t=(Pi=class{constructor(t,r,a,i,s,n,o,l,c,u,h,d,p,v,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,a,i,s,n,o,l,c,u,h,d,p,v,y,g)}set(t,r,a,i,s,n,o,l,c,u,h,d,p,v,y,g){let m=this.elements;return m[0]=t,m[4]=r,m[8]=a,m[12]=i,m[1]=s,m[5]=n,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=v,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pi().fromArray(this.elements)}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11],r[12]=a[12],r[13]=a[13],r[14]=a[14],r[15]=a[15],this}copyPosition(t){let r=this.elements,a=t.elements;return r[12]=a[12],r[13]=a[13],r[14]=a[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,a){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,r,a){return this.set(t.x,r.x,a.x,0,t.y,r.y,a.y,0,t.z,r.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,a=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),s=1/ss.setFromMatrixColumn(t,1).length(),n=1/ss.setFromMatrixColumn(t,2).length();return r[0]=a[0]*i,r[1]=a[1]*i,r[2]=a[2]*i,r[3]=0,r[4]=a[4]*s,r[5]=a[5]*s,r[6]=a[6]*s,r[7]=0,r[8]=a[8]*n,r[9]=a[9]*n,r[10]=a[10]*n,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,a=t.x,i=t.y,s=t.z,n=Math.cos(a),o=Math.sin(a),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=n*u,p=n*h,v=o*u,y=o*h;r[0]=l*u,r[4]=-l*h,r[8]=c,r[1]=p+v*c,r[5]=d-y*c,r[9]=-o*l,r[2]=y-d*c,r[6]=v+p*c,r[10]=n*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,v=c*u,y=c*h;r[0]=d+y*o,r[4]=v*o-p,r[8]=n*c,r[1]=n*h,r[5]=n*u,r[9]=-o,r[2]=p*o-v,r[6]=y+d*o,r[10]=n*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,v=c*u,y=c*h;r[0]=d-y*o,r[4]=-n*h,r[8]=v+p*o,r[1]=p+v*o,r[5]=n*u,r[9]=y-d*o,r[2]=-n*c,r[6]=o,r[10]=n*l}else if(t.order==="ZYX"){let d=n*u,p=n*h,v=o*u,y=o*h;r[0]=l*u,r[4]=v*c-p,r[8]=d*c+y,r[1]=l*h,r[5]=y*c+d,r[9]=p*c-v,r[2]=-c,r[6]=o*l,r[10]=n*l}else if(t.order==="YZX"){let d=n*l,p=n*c,v=o*l,y=o*c;r[0]=l*u,r[4]=y-d*h,r[8]=v*h+p,r[1]=h,r[5]=n*u,r[9]=-o*u,r[2]=-c*u,r[6]=p*h+v,r[10]=d-y*h}else if(t.order==="XZY"){let d=n*l,p=n*c,v=o*l,y=o*c;r[0]=l*u,r[4]=-h,r[8]=c*u,r[1]=d*h+y,r[5]=n*u,r[9]=p*h-v,r[2]=v*h-p,r[6]=o*u,r[10]=y*h+d}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M0,t,E0)}lookAt(t,r,a){let i=this.elements;return _r.subVectors(t,r),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),Xa.crossVectors(a,_r),Xa.lengthSq()===0&&(Math.abs(a.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),Xa.crossVectors(a,_r)),Xa.normalize(),co.crossVectors(_r,Xa),i[0]=Xa.x,i[4]=co.x,i[8]=_r.x,i[1]=Xa.y,i[5]=co.y,i[9]=_r.y,i[2]=Xa.z,i[6]=co.z,i[10]=_r.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,s=this.elements,n=a[0],o=a[4],l=a[8],c=a[12],u=a[1],h=a[5],d=a[9],p=a[13],v=a[2],y=a[6],g=a[10],m=a[14],x=a[3],S=a[7],w=a[11],T=a[15],E=i[0],f=i[4],M=i[8],C=i[12],I=i[1],N=i[5],B=i[9],P=i[13],U=i[2],$=i[6],X=i[10],z=i[14],J=i[3],j=i[7],q=i[11],xe=i[15];return s[0]=n*E+o*I+l*U+c*J,s[4]=n*f+o*N+l*$+c*j,s[8]=n*M+o*B+l*X+c*q,s[12]=n*C+o*P+l*z+c*xe,s[1]=u*E+h*I+d*U+p*J,s[5]=u*f+h*N+d*$+p*j,s[9]=u*M+h*B+d*X+p*q,s[13]=u*C+h*P+d*z+p*xe,s[2]=v*E+y*I+g*U+m*J,s[6]=v*f+y*N+g*$+m*j,s[10]=v*M+y*B+g*X+m*q,s[14]=v*C+y*P+g*z+m*xe,s[3]=x*E+S*I+w*U+T*J,s[7]=x*f+S*N+w*$+T*j,s[11]=x*M+S*B+w*X+T*q,s[15]=x*C+S*P+w*z+T*xe,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[4],i=t[8],s=t[12],n=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],v=t[3],y=t[7],g=t[11],m=t[15],x=l*p-c*d,S=o*p-c*h,w=o*d-l*h,T=n*p-c*u,E=n*d-l*u,f=n*h-o*u;return r*(y*x-g*S+m*w)-a*(v*x-g*T+m*E)+i*(v*S-y*T+m*f)-s*(v*w-y*E+g*f)}determinantAffine(){let t=this.elements,r=t[0],a=t[4],i=t[8],s=t[1],n=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return r*(n*u-o*c)-a*(s*u-o*l)+i*(s*c-n*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,a){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=r,i[14]=a),this}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],v=t[12],y=t[13],g=t[14],m=t[15],x=r*o-a*n,S=r*l-i*n,w=r*c-s*n,T=a*l-i*o,E=a*c-s*o,f=i*c-s*l,M=u*y-h*v,C=u*g-d*v,I=u*m-p*v,N=h*g-d*y,B=h*m-p*y,P=d*m-p*g,U=x*P-S*B+w*N+T*I-E*C+f*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/U;return t[0]=(o*P-l*B+c*N)*$,t[1]=(i*B-a*P-s*N)*$,t[2]=(y*f-g*E+m*T)*$,t[3]=(d*E-h*f-p*T)*$,t[4]=(l*I-n*P-c*C)*$,t[5]=(r*P-i*I+s*C)*$,t[6]=(g*w-v*f-m*S)*$,t[7]=(u*f-d*w+p*S)*$,t[8]=(n*B-o*I+c*M)*$,t[9]=(a*I-r*B-s*M)*$,t[10]=(v*E-y*w+m*x)*$,t[11]=(h*w-u*E-p*x)*$,t[12]=(o*C-n*N-l*M)*$,t[13]=(r*N-a*C+i*M)*$,t[14]=(y*S-v*T-g*x)*$,t[15]=(u*T-h*S+d*x)*$,this}scale(t){let r=this.elements,a=t.x,i=t.y,s=t.z;return r[0]*=a,r[4]*=i,r[8]*=s,r[1]*=a,r[5]*=i,r[9]*=s,r[2]*=a,r[6]*=i,r[10]*=s,r[3]*=a,r[7]*=i,r[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,a,i))}makeTranslation(t,r,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,a,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,r,-a,0,0,a,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,0,a,0,0,1,0,0,-a,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,0,a,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let a=Math.cos(r),i=Math.sin(r),s=1-a,n=t.x,o=t.y,l=t.z,c=s*n,u=s*o;return this.set(c*n+a,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+a,u*l-i*n,0,c*l-i*o,u*l+i*n,s*l*l+a,0,0,0,0,1),this}makeScale(t,r,a){return this.set(t,0,0,0,0,r,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,r,a,i,s,n){return this.set(1,a,s,0,t,1,n,0,r,i,1,0,0,0,0,1),this}compose(t,r,a){let i=this.elements,s=r._x,n=r._y,o=r._z,l=r._w,c=s+s,u=n+n,h=o+o,d=s*c,p=s*u,v=s*h,y=n*u,g=n*h,m=o*h,x=l*c,S=l*u,w=l*h,T=a.x,E=a.y,f=a.z;return i[0]=(1-(y+m))*T,i[1]=(p+w)*T,i[2]=(v-S)*T,i[3]=0,i[4]=(p-w)*E,i[5]=(1-(d+m))*E,i[6]=(g+x)*E,i[7]=0,i[8]=(v+S)*f,i[9]=(g-x)*f,i[10]=(1-(d+y))*f,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,r,a){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return a.set(1,1,1),r.identity(),this;let n=ss.set(i[0],i[1],i[2]).length(),o=ss.set(i[4],i[5],i[6]).length(),l=ss.set(i[8],i[9],i[10]).length();s<0&&(n=-n),$r.copy(this);let c=1/n,u=1/o,h=1/l;return $r.elements[0]*=c,$r.elements[1]*=c,$r.elements[2]*=c,$r.elements[4]*=u,$r.elements[5]*=u,$r.elements[6]*=u,$r.elements[8]*=h,$r.elements[9]*=h,$r.elements[10]*=h,r.setFromRotationMatrix($r),a.x=n,a.y=o,a.z=l,this}makePerspective(t,r,a,i,s,n,o=Hr,l=!1){let c=this.elements,u=2*s/(r-t),h=2*s/(a-i),d=(r+t)/(r-t),p=(a+i)/(a-i),v,y;if(l)v=s/(n-s),y=n*s/(n-s);else if(o===Hr)v=-(n+s)/(n-s),y=-2*n*s/(n-s);else if(o===xn)v=-n/(n-s),y=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,r,a,i,s,n,o=Hr,l=!1){let c=this.elements,u=2/(r-t),h=2/(a-i),d=-(r+t)/(r-t),p=-(a+i)/(a-i),v,y;if(l)v=1/(n-s),y=n/(n-s);else if(o===Hr)v=-2/(n-s),y=-(n+s)/(n-s);else if(o===xn)v=-1/(n-s),y=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<16;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<16;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t[r+9]=a[9],t[r+10]=a[10],t[r+11]=a[11],t[r+12]=a[12],t[r+13]=a[13],t[r+14]=a[14],t[r+15]=a[15],t}},Pi.prototype.isMatrix4=!0,Pi),ss=new O,$r=new _t,M0=new O(0,0,0),E0=new O(1,1,1),Xa=new O,co=new O,_r=new O,kh=new _t,Dh=new Fi,Di=class tm{constructor(t=0,r=0,a=0,i=tm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=a,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,a,i=this._order){return this._x=t,this._y=r,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,a=!0){let i=t.elements,s=i[0],n=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(r){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-n,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,a){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,r,a)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Vd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,Ih=new O,ns=new Fi,Ma=new _t,uo=new O,sn=new O,A0=new O,R0=new Fi,Oh=new O(1,0,0),Uh=new O(0,1,0),Fh=new O(0,0,1),$h={type:"added"},C0={type:"removed"},os={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,fc=!0,jr=class rm extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rm.DEFAULT_UP.clone();let t=new O,r=new Di,a=new Fi,i=new O(1,1,1);function s(){a.setFromEuler(r,!1)}function n(){r.setFromQuaternion(a,void 0,!1)}r._onChange(s),a._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ye}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return ns.setFromAxisAngle(t,r),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,r){return ns.setFromAxisAngle(t,r),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,r){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(t,r,a){t.isVector3?uo.copy(t):uo.set(t,r,a);let i=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(sn,uo,this.up):Ma.lookAt(uo,sn,this.up),this.quaternion.setFromRotationMatrix(Ma),i&&(Ma.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Ma),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),os.child=t,this.dispatchEvent(os),os.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(C0),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ma.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ma),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let a=0,i=this.children.length;a<i;a++){let s=this.children[a].getObjectByProperty(t,r);if(s!==void 0)return s}}getObjectsByProperty(t,r,a=[]){this[t]===r&&a.push(this);let i=this.children;for(let s=0,n=i.length;s<n;s++)i[s].getObjectsByProperty(t,r,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,t,A0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,R0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,a=t.y,i=t.z,s=this.matrix.elements;s[12]+=r-s[0]*r-s[4]*a-s[8]*i,s[13]+=a-s[1]*r-s[5]*a-s[9]*i,s[14]+=i-s[2]*r-s[6]*a-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].updateMatrixWorld(t)}updateWorldMatrix(t,r,a=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),r===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){let r=t===void 0||typeof t=="string",a={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(r){let o=n(t.geometries),l=n(t.materials),c=n(t.textures),u=n(t.images),h=n(t.shapes),d=n(t.skeletons),p=n(t.animations),v=n(t.nodes);o.length>0&&(a.geometries=o),l.length>0&&(a.materials=l),c.length>0&&(a.textures=c),u.length>0&&(a.images=u),h.length>0&&(a.shapes=h),d.length>0&&(a.skeletons=d),p.length>0&&(a.animations=p),v.length>0&&(a.nodes=v)}return a.object=i,a;function n(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let a=0;a<t.children.length;a++){let i=t.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};jr.DEFAULT_UP=new O(0,1,0);var La=class extends jr{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},gc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new La,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new La,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new La,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,i=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let y=t.getJointPose(v,r),g=this._getHandJoint(l,v);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&i!==null&&(a=i),a!==null&&(n.matrix.fromArray(a.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,a.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(a.linearVelocity)):n.hasLinearVelocity=!1,a.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(a.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return n!==null&&(n.visible=a!==null),o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new La;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function vc(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var at=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=lt.workingColorSpace){return this.r=e,this.g=t,this.b=r,lt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=lt.workingColorSpace){if(e=f0(e,1),t=rt(t,0,1),r=rt(r,0,1),t===0)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+t):r+t-r*t,s=2*r-i;this.r=vc(s,i,e+1/3),this.g=vc(s,i,e),this.b=vc(s,i,e-1/3)}return lt.colorSpaceToWorking(this,a),this}setStyle(e,t=tr){function r(i){i!==void 0&&parseFloat(i)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,s=a[1],n=a[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return r(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return r(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return r(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=a[1],s=i.length;if(s===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(i,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tr){let r=am[e.toLowerCase()];return r!==void 0?this.setHex(r,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tr){return lt.workingToColorSpace(sr.copy(this),e),Math.round(rt(sr.r*255,0,255))*65536+Math.round(rt(sr.g*255,0,255))*256+Math.round(rt(sr.b*255,0,255))}getHexString(e=tr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(sr.copy(this),t);let r=sr.r,a=sr.g,i=sr.b,s=Math.max(r,a,i),n=Math.min(r,a,i),o,l,c=(n+s)/2;if(n===s)o=0,l=0;else{let u=s-n;switch(l=c<=.5?u/(s+n):u/(2-s-n),s){case r:o=(a-i)/u+(a<i?6:0);break;case a:o=(i-r)/u+2;break;case i:o=(r-a)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(sr.copy(this),t),e.r=sr.r,e.g=sr.g,e.b=sr.b,e}getStyle(e=tr){lt.workingToColorSpace(sr.copy(this),e);let t=sr.r,r=sr.g,a=sr.b;return e!==tr?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Br),this.setHSL(Br.h+e,Br.s+t,Br.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Br),e.getHSL(Ei),Br.s===0&&(Br.h=Ei.h),Ei.s===0&&(Ei.h=Br.h);let r=lc(Br.h,Ei.h,t),a=lc(Br.s,Ei.s,t),i=lc(Br.l,Ei.l,t);return this.setHSL(r,a,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,a=this.b,i=e.elements;return this.r=i[0]*t+i[3]*r+i[6]*a,this.g=i[1]*t+i[4]*r+i[7]*a,this.b=i[2]*t+i[5]*r+i[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sr=new at;at.NAMES=am;var Gd=class extends jr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=new O,Ea=new O,yc=new O,Ta=new O,ls=new O,cs=new O,Bh=new O,bc=new O,_c=new O,xc=new O,Sc=new Ct,wc=new Ct,Mc=new Ct,Ed=class _s{constructor(t=new O,r=new O,a=new O){this.a=t,this.b=r,this.c=a}static getNormal(t,r,a,i){i.subVectors(a,r),zr.subVectors(t,r),i.cross(zr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,r,a,i,s){zr.subVectors(i,r),Ea.subVectors(a,r),yc.subVectors(t,r);let n=zr.dot(zr),o=zr.dot(Ea),l=zr.dot(yc),c=Ea.dot(Ea),u=Ea.dot(yc),h=n*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,v=(n*u-o*l)*d;return s.set(1-p-v,v,p)}static containsPoint(t,r,a,i){return this.getBarycoord(t,r,a,i,Ta)===null?!1:Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(t,r,a,i,s,n,o,l){return this.getBarycoord(t,r,a,i,Ta)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ta.x),l.addScaledVector(n,Ta.y),l.addScaledVector(o,Ta.z),l)}static getInterpolatedAttribute(t,r,a,i,s,n){return Sc.setScalar(0),wc.setScalar(0),Mc.setScalar(0),Sc.fromBufferAttribute(t,r),wc.fromBufferAttribute(t,a),Mc.fromBufferAttribute(t,i),n.setScalar(0),n.addScaledVector(Sc,s.x),n.addScaledVector(wc,s.y),n.addScaledVector(Mc,s.z),n}static isFrontFacing(t,r,a,i){return zr.subVectors(a,r),Ea.subVectors(t,r),zr.cross(Ea).dot(i)<0}set(t,r,a){return this.a.copy(t),this.b.copy(r),this.c.copy(a),this}setFromPointsAndIndices(t,r,a,i){return this.a.copy(t[r]),this.b.copy(t[a]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,r,a,i){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zr.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),zr.cross(Ea).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return _s.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,a,i,s){return _s.getInterpolation(t,this.a,this.b,this.c,r,a,i,s)}containsPoint(t){return _s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let a=this.a,i=this.b,s=this.c,n,o;ls.subVectors(i,a),cs.subVectors(s,a),bc.subVectors(t,a);let l=ls.dot(bc),c=cs.dot(bc);if(l<=0&&c<=0)return r.copy(a);_c.subVectors(t,i);let u=ls.dot(_c),h=cs.dot(_c);if(u>=0&&h<=u)return r.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return n=l/(l-u),r.copy(a).addScaledVector(ls,n);xc.subVectors(t,s);let p=ls.dot(xc),v=cs.dot(xc);if(v>=0&&p<=v)return r.copy(s);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),r.copy(a).addScaledVector(cs,o);let g=u*v-p*h;if(g<=0&&h-u>=0&&p-v>=0)return Bh.subVectors(s,i),o=(h-u)/(h-u+(p-v)),r.copy(i).addScaledVector(Bh,o);let m=1/(g+y+d);return n=y*m,o=d*m,r.copy(a).addScaledVector(ls,n).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let i=r.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=i.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Vr):Vr.fromBufferAttribute(i,s),Vr.applyMatrix4(e.matrixWorld),this.expandByPoint(Vr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ho.copy(r.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let a=e.children;for(let i=0,s=a.length;i<s;i++)this.expandByObject(a[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vr),Vr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nn),po.subVectors(this.max,nn),ds.subVectors(e.a,nn),us.subVectors(e.b,nn),hs.subVectors(e.c,nn),!Ec(L0,ds,us,hs,po)))return!1;Ya.subVectors(us,ds),Za.subVectors(hs,us),Ti.subVectors(ds,hs);let t=[0,-Ya.z,Ya.y,0,-Za.z,Za.y,0,-Ti.z,Ti.y,Ya.z,0,-Ya.x,Za.z,0,-Za.x,Ti.z,0,-Ti.x,-Ya.y,Ya.x,0,-Za.y,Za.x,0,-Ti.y,Ti.x,0];return Ec(t,ds,us,hs,po)?(mo.crossVectors(Ya,Za),t=[mo.x,mo.y,mo.z],Ec(t,ds,us,hs,po)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Aa=[new O,new O,new O,new O,new O,new O,new O,new O],Vr=new O,ho=new $i,ds=new O,us=new O,hs=new O,Ya=new O,Za=new O,Ti=new O,nn=new O,po=new O,mo=new O,Ai=new O,L0=[1,0,0,0,1,0,0,0,1];function Ec(e,t,r,a,i){for(let s=0,n=e.length-3;s<=n;s+=3){Ai.fromArray(e,s);let o=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),l=t.dot(Ai),c=r.dot(Ai),u=a.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $t=new O,fo=new ie,N0=0,ei=class extends Ui{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=l0,this.updateRanges=[],this.gpuType=Lr,this.version=0,this._normalizationScale=e!==void 0?Bd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,i=this.itemSize;a<i;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):g0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):v0(e,this.array)}},im=class extends ei{constructor(e,t,r){super(new Uint16Array(e),t,r)}},sm=class extends ei{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Lt=class extends ei{constructor(e,t,r){super(new Float32Array(e),t,r)}},k0=new $i,on=new O,Tc=new O,Bi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):k0.setFromPoints(e).getCenter(r);let a=0;for(let i=0,s=e.length;i<s;i++)a=Math.max(a,r.distanceToSquared(e[i]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;on.subVectors(e,this.center);let t=on.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(on,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(on.copy(e.center).add(Tc)),this.expandByPoint(on.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},D0=0,Cr=new _t,Ac=new jr,ps=new O,xr=new $i,ln=new $i,aa=new O,go=new O,vo=new O,qr=class nm extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c0(t)?sm:im)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,a=0){this.groups.push({start:t,count:r,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let s=new Ye().getNormalMatrix(t);a.applyNormalMatrix(s),a.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cr.makeRotationFromQuaternion(t),this.applyMatrix4(Cr),this}rotateX(t){return Cr.makeRotationX(t),this.applyMatrix4(Cr),this}rotateY(t){return Cr.makeRotationY(t),this.applyMatrix4(Cr),this}rotateZ(t){return Cr.makeRotationZ(t),this.applyMatrix4(Cr),this}translate(t,r,a){return Cr.makeTranslation(t,r,a),this.applyMatrix4(Cr),this}scale(t,r,a){return Cr.makeScale(t,r,a),this.applyMatrix4(Cr),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let a=[];for(let i=0,s=t.length;i<s;i++){let n=t[i];a.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Lt(a,3))}else{let a=Math.min(t.length,r.count);for(let i=0;i<a;i++){let s=t[i];r.setXYZ(i,s.x,s.y,s.z||0)}t.length>r.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let a=0,i=r.length;a<i;a++){let s=r[a];xr.setFromBufferAttribute(s),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,xr.min),vo.addVectors(this.boundingBox.max,xr.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(xr.min),this.boundingBox.expandByPoint(xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let a=this.boundingSphere.center;if(xr.setFromBufferAttribute(t),r)for(let s=0,n=r.length;s<n;s++){let o=r[s];ln.setFromBufferAttribute(o),this.morphTargetsRelative?(go.addVectors(xr.min,ln.min),vo.addVectors(xr.max,ln.max),xr.expandByPoint(go),xr.expandByPoint(vo)):(xr.expandByPoint(ln.min),xr.expandByPoint(ln.max))}xr.getCenter(a);let i=0;for(let s=0,n=t.count;s<n;s++)aa.fromBufferAttribute(t,s),i=Math.max(i,a.distanceToSquared(aa));if(r)for(let s=0,n=r.length;s<n;s++){let o=r[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)aa.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),aa.add(ps)),i=Math.max(i,a.distanceToSquared(aa))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=r.position,i=r.normal,s=r.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==a.count)&&(n=new ei(new Float32Array(4*a.count),4),this.setAttribute("tangent",n));let o=[],l=[],c=new Uint8Array(a.count);for(let C=0;C<a.count;C++)o[C]=new O,l[C]=new O;let u=new O,h=new O,d=new O,p=new ie,v=new ie,y=new ie,g=new O,m=new O;function x(C,I,N){c[C]=c[I]=c[N]=1,u.fromBufferAttribute(a,C),h.fromBufferAttribute(a,I),d.fromBufferAttribute(a,N),p.fromBufferAttribute(s,C),v.fromBufferAttribute(s,I),y.fromBufferAttribute(s,N),h.sub(u),d.sub(u),v.sub(p),y.sub(p);let B=1/(v.x*y.y-y.x*v.y);isFinite(B)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-v.y).multiplyScalar(B),m.copy(d).multiplyScalar(v.x).addScaledVector(h,-y.x).multiplyScalar(B),o[C].add(g),o[I].add(g),o[N].add(g),l[C].add(m),l[I].add(m),l[N].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,I=S.length;C<I;++C){let N=S[C],B=N.start,P=N.count;for(let U=B,$=Math.min(t.count,B+P);U<$;U+=3)x(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new O,T=new O,E=new O,f=new O;function M(C){E.fromBufferAttribute(i,C),f.copy(E);let I=o[C];w.copy(I),w.sub(E.multiplyScalar(E.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),T.crossVectors(f,I);let N=T.dot(l[C])<0?-1:1;n.setXYZW(C,w.x,w.y,w.z,N)}for(let C=0,I=a.count;C<I;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==r.count)a=new ei(new Float32Array(r.count*3),3),this.setAttribute("normal",a);else for(let d=0,p=a.count;d<p;d++)a.setXYZ(d,0,0,0);let i=new O,s=new O,n=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(r,v),s.fromBufferAttribute(r,y),n.fromBufferAttribute(r,g),u.subVectors(n,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(a,v),l.fromBufferAttribute(a,y),c.fromBufferAttribute(a,g),o.add(u),l.add(u),c.add(u),a.setXYZ(v,o.x,o.y,o.z),a.setXYZ(y,l.x,l.y,l.z),a.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=r.count;d<p;d+=3)i.fromBufferAttribute(r,d+0),s.fromBufferAttribute(r,d+1),n.fromBufferAttribute(r,d+2),u.subVectors(n,s),h.subVectors(i,s),u.cross(h),a.setXYZ(d+0,u.x,u.y,u.z),a.setXYZ(d+1,u.x,u.y,u.z),a.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,a=t.count;r<a;r++)aa.fromBufferAttribute(t,r),aa.normalize(),t.setXYZ(r,aa.x,aa.y,aa.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let m=0;m<u;m++)d[v++]=c[p++]}return new ei(d,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new nm,a=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,a);r.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,a);l.push(p)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let c=n[o];r.addGroup(c.start,c.count,c.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let a=this.attributes;for(let l in a){let c=a[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(r))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(r));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let c=0,u=n.length;c<u;c++){let h=n[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new O,I0=new O,O0=new Ye,Ka=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let a=Rc.subVectors(r,t).cross(I0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let a=e.delta(Rc),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return r===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||O0.getNormalMatrix(e),a=this.coplanarPoint(Rc).applyMatrix4(e),i=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},U0=0,Os=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=gn,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ip,this.blendDst=Op,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(i){let s=[];for(let n in i){let o=i[n];delete o.metadata,s.push(o)}return s}if(t){let i=a(e.textures),s=a(e.images);i.length>0&&(r.textures=i),s.length>0&&(r.images=s)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Ka().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new ie().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let a=t.length;r=new Array(a);for(let i=0;i!==a;++i)r[i]=t[i].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ra=new O,Cc=new O,yo=new O,bo=new O,nl=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ra.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,t),Ra.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Cc.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),bo.copy(this.origin).sub(Cc);let i=e.distanceTo(t)*.5,s=-this.direction.dot(yo),n=bo.dot(this.direction),o=-bo.dot(yo),l=bo.lengthSq(),c=Math.abs(1-s*s),u,h,d,p;if(c>0)if(u=s*o-n,h=s*n-o,p=i*c,u>=0)if(h>=-p)if(h<=p){let v=1/c;u*=v,h*=v,d=u*(u+s*h+2*n)+h*(s*u+h+2*o)+l}else h=i,u=Math.max(0,-(s*h+n)),d=-u*u+h*(h+2*o)+l;else h=-i,u=Math.max(0,-(s*h+n)),d=-u*u+h*(h+2*o)+l;else h<=-p?(u=Math.max(0,-(-s*i+n)),h=u>0?-i:Math.min(Math.max(-i,-o),i),d=-u*u+h*(h+2*o)+l):h<=p?(u=0,h=Math.min(Math.max(-i,-o),i),d=h*(h+2*o)+l):(u=Math.max(0,-(s*i+n)),h=u>0?i:Math.min(Math.max(-i,-o),i),d=-u*u+h*(h+2*o)+l);else h=s>0?-i:i,u=Math.max(0,-(s*h+n)),d=-u*u+h*(h+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(Cc).addScaledVector(yo,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ra.subVectors(e.center,this.origin);let r=Ra.dot(this.direction),a=Ra.dot(Ra)-r*r,i=e.radius*e.radius;if(a>i)return null;let s=Math.sqrt(i-a),n=r-s,o=r+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,i,s,n,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(r=(e.min.x-h.x)*l,a=(e.max.x-h.x)*l):(r=(e.max.x-h.x)*l,a=(e.min.x-h.x)*l),c>=0?(i=(e.min.y-h.y)*c,s=(e.max.y-h.y)*c):(i=(e.max.y-h.y)*c,s=(e.min.y-h.y)*c),r>s||i>a||((i>r||isNaN(r))&&(r=i),(s<a||isNaN(a))&&(a=s),u>=0?(n=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u):(n=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u),r>o||n>a)||((n>r||r!==r)&&(r=n),(o<a||a!==a)&&(a=o),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,t,r,a,i){let s=this.origin,n=this.direction,o=n.x,l=n.y,c=n.z,u=e.x-s.x,h=e.y-s.y,d=e.z-s.z,p=t.x-s.x,v=t.y-s.y,y=t.z-s.z,g=r.x-s.x,m=r.y-s.y,x=r.z-s.z,S=Math.abs(o),w=Math.abs(l),T=Math.abs(c),E,f,M,C,I,N,B,P,U,$,X,z;if(S>=w&&S>=T?(M=o,N=u,U=p,z=g,o>=0?(E=l,f=c,C=h,I=d,B=v,P=y,$=m,X=x):(E=c,f=l,C=d,I=h,B=y,P=v,$=x,X=m)):w>=T?(M=l,N=h,U=v,z=m,l>=0?(E=c,f=o,C=d,I=u,B=y,P=p,$=x,X=g):(E=o,f=c,C=u,I=d,B=p,P=y,$=g,X=x)):(M=c,N=d,U=y,z=x,c>=0?(E=o,f=l,C=u,I=h,B=p,P=v,$=g,X=m):(E=l,f=o,C=h,I=u,B=v,P=p,$=m,X=g)),M===0)return null;let J=E/M,j=f/M,q=1/M,xe=C-J*N,Ee=I-j*N,Z=B-J*U,ae=P-j*U,Te=$-J*z,Ie=X-j*z,Oe=Te*ae-Ie*Z,oe=xe*Ie-Ee*Te,Xe=Z*Ee-ae*xe;if(a){if(Oe<0||oe<0||Xe<0)return null}else if((Oe<0||oe<0||Xe<0)&&(Oe>0||oe>0||Xe>0))return null;let ct=Oe+oe+Xe;if(ct===0)return null;let Ce=q*(Oe*N+oe*U+Xe*z);return(ct>0?Ce<0:Ce>0)?null:this.at(Ce/ct,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hd=class extends Os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zh=new _t,Ri=new nl,_o=new Bi,Vh=new O,xo=new O,So=new O,wo=new O,Gh=new O,Hh=new O,Wh=new O,Mo=new ie,Eo=new ie,To=new ie,Pc=new Ct,Ao=new Ct,jh=new O,Ro=new O,Bt=class extends jr{constructor(e=new qr,t=new Hd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let a=this.geometry,i=a.attributes[e],s=a.morphAttributes[e],n=a.morphTargetsRelative;r.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Ao.setScalar(0);for(let l=0,c=s.length;l<c;l++){let u=o[l];u!==0&&(Pc.fromBufferAttribute(s[l],t),n?Ao.addScaledVector(Pc,u):Ao.addScaledVector(Pc.sub(r),u))}r.add(Ao)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.material,i=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),_o.copy(r.boundingSphere),_o.applyMatrix4(i),Ri.copy(e.ray).recast(e.near),!(_o.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(_o,Vh)===null||Ri.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(zh.copy(i).invert(),Ri.copy(e.ray).applyMatrix4(zh),!(r.boundingBox!==null&&Ri.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,r){let a,i=this.geometry,s=this.material,n=i.index,o=i.attributes.position,l=i.attributes.uv,c=i.attributes.uv1,u=i.attributes.normal,h=i.groups,d=i.drawRange;if(n!==null)if(Array.isArray(s))for(let p=0,v=h.length;p<v;p++){let y=h[p],g=s[y.materialIndex],m=Math.max(y.start,d.start),x=Math.min(n.count,Math.min(y.start+y.count,d.start+d.count));for(let S=m,w=x;S<w;S+=3){let T=n.getX(S),E=n.getX(S+1),f=n.getX(S+2);a=Co(this,g,e,r,l,c,u,T,E,f),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{let p=Math.max(0,d.start),v=Math.min(n.count,d.start+d.count);for(let y=p,g=v;y<g;y+=3){let m=n.getX(y),x=n.getX(y+1),S=n.getX(y+2);a=Co(this,s,e,r,l,c,u,m,x,S),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,v=h.length;p<v;p++){let y=h[p],g=s[y.materialIndex],m=Math.max(y.start,d.start),x=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let S=m,w=x;S<w;S+=3){let T=S,E=S+1,f=S+2;a=Co(this,g,e,r,l,c,u,T,E,f),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let y=p,g=v;y<g;y+=3){let m=y,x=y+1,S=y+2;a=Co(this,s,e,r,l,c,u,m,x,S),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}};function F0(e,t,r,a,i,s,n,o){let l;if(t.side===mr?l=a.intersectTriangle(n,s,i,!0,o):l=a.intersectTriangle(i,s,n,t.side===Li,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(e.matrixWorld);let c=r.ray.origin.distanceTo(Ro);return c<r.near||c>r.far?null:{distance:c,point:Ro.clone(),object:e}}function Co(e,t,r,a,i,s,n,o,l,c){e.getVertexAttribute("position",o,xo),e.getVertexAttribute("position",l,So),e.getVertexAttribute("position",c,wo);let u=F0(e,t,r,a,xo,So,wo,jh);if(u){let h=new O;Ed.getBarycoord(jh,xo,So,wo,h),i&&(e.getVertexAttribute("uv",o,Mo),e.getVertexAttribute("uv",l,Eo),e.getVertexAttribute("uv",c,To),u.uv=new ie().addScaledVector(Mo,h.x).addScaledVector(Eo,h.y).addScaledVector(To,h.z)),s&&(e.getVertexAttribute("uv1",o,Mo),e.getVertexAttribute("uv1",l,Eo),e.getVertexAttribute("uv1",c,To),u.uv1=new ie().addScaledVector(Mo,h.x).addScaledVector(Eo,h.y).addScaledVector(To,h.z)),n&&(e.getVertexAttribute("normal",o,Gh),e.getVertexAttribute("normal",l,Hh),e.getVertexAttribute("normal",c,Wh),u.normal=new O().addScaledVector(Gh,h.x).addScaledVector(Hh,h.y).addScaledVector(Wh,h.z),u.normal.dot(a.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Ed.getNormal(xo,So,wo,d.normal),u.face=d,u.barycoord=h}return u}var om=class extends Nr{constructor(e=null,t=1,r=1,a,i,s,n,o,l=It,c=It,u,h){super(null,s,n,o,l,c,a,i,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qh=class extends ei{constructor(e,t,r,a=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new _t,Xh=new _t,Po=[],Yh=new $i,$0=new _t,cn=new Bt,dn=new Bi,B0=class extends Bt{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qh(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,$0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,ms),Yh.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,ms),dn.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(dn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,a=this.morphTexture.source.data.data,i=r.length+1,s=e*i+1;for(let n=0;n<r.length;n++)r[n]=a[s+n]}raycast(e,t){let r=this.matrixWorld,a=this.count;if(cn.geometry=this.geometry,cn.material=this.material,cn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dn.copy(this.boundingSphere),dn.applyMatrix4(r),e.ray.intersectsSphere(dn)!==!1))for(let i=0;i<a;i++){this.getMatrixAt(i,ms),Xh.multiplyMatrices(r,ms),cn.matrixWorld=Xh,cn.raycast(e,Po);for(let s=0,n=Po.length;s<n;s++){let o=Po[s];o.instanceId=i,o.object=this,t.push(o)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new om(new Float32Array(a*this.count),a,this.count,Od,Lr));let i=this.morphTexture.source.data.data,s=0;for(let l=0;l<r.length;l++)s+=r[l];let n=this.geometry.morphTargetsRelative?1:1-s,o=a*e;return i[o]=n,i.set(r,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ci=new Bi,z0=new ie(.5,.5),Lo=new O,Sn=class{constructor(e=new Ka,t=new Ka,r=new Ka,a=new Ka,i=new Ka,s=new Ka){this.planes=[e,t,r,a,i,s]}set(e,t,r,a,i,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(r),n[3].copy(a),n[4].copy(i),n[5].copy(s),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Hr,r=!1){let a=this.planes,i=e.elements,s=i[0],n=i[1],o=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],p=i[8],v=i[9],y=i[10],g=i[11],m=i[12],x=i[13],S=i[14],w=i[15];if(a[0].setComponents(l-s,d-c,g-p,w-m).normalize(),a[1].setComponents(l+s,d+c,g+p,w+m).normalize(),a[2].setComponents(l+n,d+u,g+v,w+x).normalize(),a[3].setComponents(l-n,d-u,g-v,w-x).normalize(),r)a[4].setComponents(o,h,y,S).normalize(),a[5].setComponents(l-o,d-h,g-y,w-S).normalize();else if(a[4].setComponents(l-o,d-h,g-y,w-S).normalize(),t===Hr)a[5].setComponents(l+o,d+h,g+y,w+S).normalize();else if(t===xn)a[5].setComponents(o,h,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=z0.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,r=e.center,a=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let a=t[r];if(Lo.x=a.normal.x>0?e.max.x:e.min.x,Lo.y=a.normal.y>0?e.max.y:e.min.y,Lo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new _t,V0=class lm{constructor(){this.coordinateSystem=Hr,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,a=this._frustums;for(let i=0;i<r.length;i++){let s=r[i];Zh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),a[i]===void 0&&(a[i]=new Sn),a[i].setFromProjectionMatrix(Zh,s.coordinateSystem,s.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,a=t._frustums;for(let i=0;i<t._count;i++)r[i]===void 0&&(r[i]=new Sn),r[i].copy(a[i]);return this._count=t._count,this}clone(){return new lm().copy(this)}};var HM=new O,WM=new O,jM=new _t,qM=new nl,XM=new Bi,YM=new O,ZM=new O;var JM=new O,KM=new O;var QM=new _t,eE=new nl,tE=new Bi,rE=new O;var cm=class extends Nr{constructor(e=[],t=ti,r,a,i,s,n,o,l,c){super(e,t,r,a,i,s,n,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tn=class extends Nr{constructor(e,t,r,a,i,s,n,o,l){super(e,t,r,a,i,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ns=class extends Nr{constructor(e,t,r=ca,a,i,s,n=It,o=It,l,c=Da,u=1){if(c!==Da&&c!==Ca)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,a,i,s,n,o,c,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dm=class extends Ns{constructor(e,t=ca,r=ti,a,i,s=It,n=It,o,l=Da){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,r,a,i,s,n,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},um=class extends Nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},An=class hm extends qr{constructor(t=1,r=1,a=1,i=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:a,widthSegments:i,heightSegments:s,depthSegments:n};let o=this;i=Math.floor(i),s=Math.floor(s),n=Math.floor(n);let l=[],c=[],u=[],h=[],d=0,p=0;v("z","y","x",-1,-1,a,r,t,n,s,0),v("z","y","x",1,-1,a,r,-t,n,s,1),v("x","z","y",1,1,t,a,r,i,n,2),v("x","z","y",1,-1,t,a,-r,i,n,3),v("x","y","z",1,-1,t,r,a,i,s,4),v("x","y","z",-1,-1,t,r,-a,i,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2));function v(y,g,m,x,S,w,T,E,f,M,C){let I=w/f,N=T/M,B=w/2,P=T/2,U=E/2,$=f+1,X=M+1,z=0,J=0,j=new O;for(let q=0;q<X;q++){let xe=q*N-P;for(let Ee=0;Ee<$;Ee++){let Z=Ee*I-B;j[y]=Z*x,j[g]=xe*S,j[m]=U,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[m]=E>0?1:-1,u.push(j.x,j.y,j.z),h.push(Ee/f),h.push(1-q/M),z+=1}}for(let q=0;q<M;q++)for(let xe=0;xe<f;xe++){let Ee=d+xe+$*q,Z=d+xe+$*(q+1),ae=d+(xe+1)+$*(q+1),Te=d+(xe+1)+$*q;l.push(Ee,Z,Te),l.push(Z,ae,Te),J+=6}o.addGroup(p,J,C),p+=J,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ia=class pm extends qr{constructor(t=1,r=1,a=1,i=32,s=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:a,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],p=[],v=0,y=[],g=a/2,m=0;x(),n===!1&&(t>0&&S(!0),r>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(p,2));function x(){let w=new O,T=new O,E=0,f=(r-t)/a;for(let M=0;M<=s;M++){let C=[],I=M/s,N=I*(r-t)+t;for(let B=0;B<=i;B++){let P=B/i,U=P*l+o,$=Math.sin(U),X=Math.cos(U);T.x=N*$,T.y=-I*a+g,T.z=N*X,h.push(T.x,T.y,T.z),w.set($,f,X).normalize(),d.push(w.x,w.y,w.z),p.push(P,1-I),C.push(v++)}y.push(C)}for(let M=0;M<i;M++)for(let C=0;C<s;C++){let I=y[C][M],N=y[C+1][M],B=y[C+1][M+1],P=y[C][M+1];(t>0||C!==0)&&(u.push(I,N,P),E+=3),(r>0||C!==s-1)&&(u.push(N,B,P),E+=3)}c.addGroup(m,E,0),m+=E}function S(w){let T=v,E=new ie,f=new O,M=0,C=w===!0?t:r,I=w===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),v++;let N=v;for(let B=0;B<=i;B++){let P=B/i*l+o,U=Math.cos(P),$=Math.sin(P);f.x=C*$,f.y=g*I,f.z=C*U,h.push(f.x,f.y,f.z),d.push(0,I,0),E.x=U*.5+.5,E.y=$*.5*I+.5,p.push(E.x,E.y),v++}for(let B=0;B<i;B++){let P=T+B,U=N+B;w===!0?u.push(U,U+1,P):u.push(U+1,U,P),M+=3}c.addGroup(m,M,w===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,a=this.getPoint(0),i=0;t.push(0);for(let s=1;s<=e;s++)r=this.getPoint(s/e),i+=r.distanceTo(a),t.push(i),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),a=0,i=r.length,s;t?s=t:s=e*r[i-1];let n=0,o=i-1,l;for(;n<=o;)if(a=Math.floor(n+(o-n)/2),l=r[a]-s,l<0)n=a+1;else if(l>0)o=a-1;else{o=a;break}if(a=o,r[a]===s)return a/(i-1);let c=r[a],u=r[a+1]-c,h=(s-c)/u;return(a+h)/(i-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let i=this.getPoint(r),s=this.getPoint(a),n=t||(i.isVector2?new ie:new O);return n.copy(s).sub(i).normalize(),n}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new O,a=[],i=[],s=[],n=new O,o=new _t;for(let d=0;d<=e;d++){let p=d/e;a[d]=this.getTangentAt(p,new O)}i[0]=new O,s[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(a[0].x),u=Math.abs(a[0].y),h=Math.abs(a[0].z);c<=l&&(l=c,r.set(1,0,0)),u<=l&&(l=u,r.set(0,1,0)),h<=l&&r.set(0,0,1),n.crossVectors(a[0],r).normalize(),i[0].crossVectors(a[0],n),s[0].crossVectors(a[0],i[0]);for(let d=1;d<=e;d++){if(i[d]=i[d-1].clone(),s[d]=s[d-1].clone(),n.crossVectors(a[d-1],a[d]),n.length()>Number.EPSILON){n.normalize();let p=Math.acos(rt(a[d-1].dot(a[d]),-1,1));i[d].applyMatrix4(o.makeRotationAxis(n,p))}s[d].crossVectors(a[d],i[d])}if(t===!0){let d=Math.acos(rt(i[0].dot(i[e]),-1,1));d/=e,a[0].dot(n.crossVectors(i[0],i[e]))>0&&(d=-d);for(let p=1;p<=e;p++)i[p].applyMatrix4(o.makeRotationAxis(a[p],d*p)),s[p].crossVectors(a[p],i[p])}return{tangents:a,normals:i,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wd=class extends ua{constructor(e=0,t=0,r=1,a=1,i=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=i,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new ie){let r=t,a=Math.PI*2,i=this.aEndAngle-this.aStartAngle,s=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=a;for(;i>a;)i-=a;i<Number.EPSILON&&(s?i=0:i=a),this.aClockwise===!0&&!s&&(i===a?i=-a:i=i-a);let n=this.aStartAngle+e*i,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=o-this.aX,d=l-this.aY;o=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},G0=class extends Wd{constructor(e,t,r,a,i,s){super(e,t,r,r,a,i,s),this.isArcCurve=!0,this.type="ArcCurve"}};function jd(){let e=0,t=0,r=0,a=0;function i(s,n,o,l){e=s,t=o,r=-3*s+3*n-2*o-l,a=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,c){i(n,o,c*(o-s),c*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,c,u,h){let d=(n-s)/c-(o-s)/(c+u)+(o-n)/u,p=(o-n)/u-(l-n)/(u+h)+(l-o)/h;d*=u,p*=u,i(n,o,d,p)},calc:function(s){let n=s*s,o=n*s;return e+t*s+r*n+a*o}}}var Jh=new O,Kh=new O,Lc=new jd,Nc=new jd,kc=new jd,H0=class extends ua{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new O){let r=t,a=this.points,i=a.length,s=(i-(this.closed?0:1))*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/i)+1)*i:o===0&&n===i-1&&(n=i-2,o=1);let l,c;this.closed||n>0?l=a[(n-1)%i]:(Kh.subVectors(a[0],a[1]).add(a[0]),l=Kh);let u=a[n%i],h=a[(n+1)%i];if(this.closed||n+2<i?c=a[(n+2)%i]:(Jh.subVectors(a[i-1],a[i-2]).add(a[i-1]),c=Jh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(c),d);v<1e-4&&(v=1),p<1e-4&&(p=v),y<1e-4&&(y=v),Lc.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,p,v,y),Nc.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,p,v,y),kc.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,p,v,y)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),Nc.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),kc.initCatmullRom(l.z,u.z,h.z,c.z,this.tension));return r.set(Lc.calc(o),Nc.calc(o),kc.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(new O().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qh(e,t,r,a,i){let s=(a-t)*.5,n=(i-r)*.5,o=e*e,l=e*o;return(2*r-2*a+s+n)*l+(-3*r+3*a-2*s-n)*o+s*e+r}function W0(e,t){let r=1-e;return r*r*t}function j0(e,t){return 2*(1-e)*e*t}function q0(e,t){return e*e*t}function vn(e,t,r,a){return W0(e,t)+j0(e,r)+q0(e,a)}function X0(e,t){let r=1-e;return r*r*r*t}function Y0(e,t){let r=1-e;return 3*r*r*e*t}function Z0(e,t){return 3*(1-e)*e*e*t}function J0(e,t){return e*e*e*t}function yn(e,t,r,a,i){return X0(e,t)+Y0(e,r)+Z0(e,a)+J0(e,i)}var mm=class extends ua{constructor(e=new ie,t=new ie,r=new ie,a=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new ie){let r=t,a=this.v0,i=this.v1,s=this.v2,n=this.v3;return r.set(yn(e,a.x,i.x,s.x,n.x),yn(e,a.y,i.y,s.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},K0=class extends ua{constructor(e=new O,t=new O,r=new O,a=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new O){let r=t,a=this.v0,i=this.v1,s=this.v2,n=this.v3;return r.set(yn(e,a.x,i.x,s.x,n.x),yn(e,a.y,i.y,s.y,n.y),yn(e,a.z,i.z,s.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fm=class extends ua{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Q0=class extends ua{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gm=class extends ua{constructor(e=new ie,t=new ie,r=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new ie){let r=t,a=this.v0,i=this.v1,s=this.v2;return r.set(vn(e,a.x,i.x,s.x),vn(e,a.y,i.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ey=class extends ua{constructor(e=new O,t=new O,r=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new O){let r=t,a=this.v0,i=this.v1,s=this.v2;return r.set(vn(e,a.x,i.x,s.x),vn(e,a.y,i.y,s.y),vn(e,a.z,i.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vm=class extends ua{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let r=t,a=this.points,i=(a.length-1)*e,s=Math.floor(i),n=i-s,o=a[s===0?s:s-1],l=a[s],c=a[s>a.length-2?a.length-1:s+1],u=a[s>a.length-3?a.length-1:s+2];return r.set(Qh(n,o.x,l.x,c.x,u.x),Qh(n,o.y,l.y,c.y,u.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(new ie().fromArray(a))}return this}},Td=Object.freeze({__proto__:null,ArcCurve:G0,CatmullRomCurve3:H0,CubicBezierCurve:mm,CubicBezierCurve3:K0,EllipseCurve:Wd,LineCurve:fm,LineCurve3:Q0,QuadraticBezierCurve:gm,QuadraticBezierCurve3:ey,SplineCurve:vm}),ty=class extends ua{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Td[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),a=this.getCurveLengths(),i=0;for(;i<a.length;){if(a[i]>=r){let s=a[i]-r,n=this.curves[i],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,a=this.curves.length;r<a;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let a=0,i=this.curves;a<i.length;a++){let s=i[a],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let c=o[l];r&&r.equals(c)||(t.push(c),r=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let a=e.curves[t];this.curves.push(new Td[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},ep=class extends ty{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new fm(this.currentPoint.clone(),new ie(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,a){let i=new gm(this.currentPoint.clone(),new ie(e,t),new ie(r,a));return this.curves.push(i),this.currentPoint.set(r,a),this}bezierCurveTo(e,t,r,a,i,s){let n=new mm(this.currentPoint.clone(),new ie(e,t),new ie(r,a),new ie(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new vm(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,a,i,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,r,a,i,s),this}absarc(e,t,r,a,i,s){return this.absellipse(e,t,r,r,a,i,s),this}ellipse(e,t,r,a,i,s,n,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,r,a,i,s,n,o),this}absellipse(e,t,r,a,i,s,n,o){let l=new Wd(e,t,r,a,i,s,n,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qd=class extends ep{constructor(e){super(e),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,a=this.holes.length;r<a;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let a=e.holes[t];this.holes.push(new ep().fromJSON(a))}return this}};function ry(e,t,r=2){let a=t&&t.length,i=a?t[0]*r:e.length,s=ym(e,0,i,r,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,c;if(a&&(s=oy(e,t,s,r)),e.length>80*r){o=e[0],l=e[1];let u=o,h=l;for(let d=r;d<i;d+=r){let p=e[d],v=e[d+1];p<o&&(o=p),v<l&&(l=v),p>u&&(u=p),v>h&&(h=v)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return wn(s,n,r,o,l,c,0),n}function ym(e,t,r,a,i){let s;if(i===yy(e,t,r,a)>0)for(let n=t;n<r;n+=a)s=tp(n/a|0,e[n],e[n+1],s);else for(let n=r-a;n>=t;n-=a)s=tp(n/a|0,e[n],e[n+1],s);return s&&ks(s,s.next)&&(En(s),s=s.next),s}function Ii(e,t){if(!e)return e;t||(t=e);let r=e,a;do if(a=!1,!r.steiner&&(ks(r,r.next)||Pt(r.prev,r,r.next)===0)){if(En(r),r=t=r.prev,r===r.next)break;a=!0}else r=r.next;while(a||r!==t);return t}function wn(e,t,r,a,i,s,n){if(!e)return;!n&&s&&hy(e,a,i,s);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(s?iy(e,a,i,s):ay(e)){t.push(l.i,e.i,c.i),En(e),e=c.next,o=c.next;continue}if(e=c,e===o){n?n===1?(e=sy(Ii(e),t),wn(e,t,r,a,i,s,2)):n===2&&ny(e,t,r,a,i,s):wn(Ii(e),t,r,a,i,s,1);break}}}function ay(e){let t=e.prev,r=e,a=e.next;if(Pt(t,r,a)>=0)return!1;let i=t.x,s=r.x,n=a.x,o=t.y,l=r.y,c=a.y,u=Math.min(i,s,n),h=Math.min(o,l,c),d=Math.max(i,s,n),p=Math.max(o,l,c),v=a.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=h&&v.y<=p&&mn(i,o,s,l,n,c,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function iy(e,t,r,a){let i=e.prev,s=e,n=e.next;if(Pt(i,s,n)>=0)return!1;let o=i.x,l=s.x,c=n.x,u=i.y,h=s.y,d=n.y,p=Math.min(o,l,c),v=Math.min(u,h,d),y=Math.max(o,l,c),g=Math.max(u,h,d),m=Ad(p,v,t,r,a),x=Ad(y,g,t,r,a),S=e.prevZ,w=e.nextZ;for(;S&&S.z>=m&&w&&w.z<=x;){if(S.x>=p&&S.x<=y&&S.y>=v&&S.y<=g&&S!==i&&S!==n&&mn(o,u,l,h,c,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=p&&w.x<=y&&w.y>=v&&w.y<=g&&w!==i&&w!==n&&mn(o,u,l,h,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=y&&S.y>=v&&S.y<=g&&S!==i&&S!==n&&mn(o,u,l,h,c,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=x;){if(w.x>=p&&w.x<=y&&w.y>=v&&w.y<=g&&w!==i&&w!==n&&mn(o,u,l,h,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function sy(e,t){let r=e;do{let a=r.prev,i=r.next.next;!ks(a,i)&&_m(a,r,r.next,i)&&Mn(a,i)&&Mn(i,a)&&(t.push(a.i,r.i,i.i),En(r),En(r.next),r=e=i),r=r.next}while(r!==e);return Ii(r)}function ny(e,t,r,a,i,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&fy(n,o)){let l=xm(n,o);n=Ii(n,n.next),l=Ii(l,l.next),wn(n,t,r,a,i,s,0),wn(l,t,r,a,i,s,0);return}o=o.next}n=n.next}while(n!==e)}function oy(e,t,r,a){let i=[];for(let s=0,n=t.length;s<n;s++){let o=t[s]*a,l=s<n-1?t[s+1]*a:e.length,c=ym(e,o,l,a,!1);c===c.next&&(c.steiner=!0),i.push(my(c))}i.sort(ly);for(let s=0;s<i.length;s++)r=cy(i[s],r);return r}function ly(e,t){let r=e.x-t.x;if(r===0&&(r=e.y-t.y,r===0)){let a=(e.next.y-e.y)/(e.next.x-e.x),i=(t.next.y-t.y)/(t.next.x-t.x);r=a-i}return r}function cy(e,t){let r=dy(e,t);if(!r)return t;let a=xm(r,e);return Ii(a,a.next),Ii(r,r.next)}function dy(e,t){let r=t,a=e.x,i=e.y,s=-1/0,n;if(ks(e,r))return r;do{if(ks(e,r.next))return r.next;if(i<=r.y&&i>=r.next.y&&r.next.y!==r.y){let h=r.x+(i-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(h<=a&&h>s&&(s=h,n=r.x<r.next.x?r:r.next,h===a))return n}r=r.next}while(r!==t);if(!n)return null;let o=n,l=n.x,c=n.y,u=1/0;r=n;do{if(a>=r.x&&r.x>=l&&a!==r.x&&bm(i<c?a:s,i,l,c,i<c?s:a,i,r.x,r.y)){let h=Math.abs(i-r.y)/(a-r.x);Mn(r,e)&&(h<u||h===u&&(r.x>n.x||r.x===n.x&&uy(n,r)))&&(n=r,u=h)}r=r.next}while(r!==o);return n}function uy(e,t){return Pt(e.prev,e,t.prev)<0&&Pt(t.next,e,e.next)<0}function hy(e,t,r,a){let i=e;do i.z===0&&(i.z=Ad(i.x,i.y,t,r,a)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,py(i)}function py(e){let t,r=1;do{let a=e,i;e=null;let s=null;for(t=0;a;){t++;let n=a,o=0;for(let c=0;c<r&&(o++,n=n.nextZ,!!n);c++);let l=r;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||a.z<=n.z)?(i=a,a=a.nextZ,o--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:e=i,i.prevZ=s,s=i;a=n}s.nextZ=null,r*=2}while(t>1);return e}function Ad(e,t,r,a,i){return e=(e-r)*i|0,t=(t-a)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function my(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function bm(e,t,r,a,i,s,n,o){return(i-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(a-o)>=(r-n)*(t-o)&&(r-n)*(s-o)>=(i-n)*(a-o)}function mn(e,t,r,a,i,s,n,o){return!(e===n&&t===o)&&bm(e,t,r,a,i,s,n,o)}function fy(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!gy(e,t)&&(Mn(e,t)&&Mn(t,e)&&vy(e,t)&&(Pt(e.prev,e,t.prev)||Pt(e,t.prev,t))||ks(e,t)&&Pt(e.prev,e,e.next)>0&&Pt(t.prev,t,t.next)>0)}function Pt(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function ks(e,t){return e.x===t.x&&e.y===t.y}function _m(e,t,r,a){let i=ko(Pt(e,t,r)),s=ko(Pt(e,t,a)),n=ko(Pt(r,a,e)),o=ko(Pt(r,a,t));return!!(i!==s&&n!==o||i===0&&No(e,r,t)||s===0&&No(e,a,t)||n===0&&No(r,e,a)||o===0&&No(r,t,a))}function No(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function ko(e){return e>0?1:e<0?-1:0}function gy(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&_m(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function Mn(e,t){return Pt(e.prev,e,e.next)<0?Pt(e,t,e.next)>=0&&Pt(e,e.prev,t)>=0:Pt(e,t,e.prev)<0||Pt(e,e.next,t)<0}function vy(e,t){let r=e,a=!1,i=(e.x+t.x)/2,s=(e.y+t.y)/2;do r.y>s!=r.next.y>s&&r.next.y!==r.y&&i<(r.next.x-r.x)*(s-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==e);return a}function xm(e,t){let r=Rd(e.i,e.x,e.y),a=Rd(t.i,t.x,t.y),i=e.next,s=t.prev;return e.next=t,t.prev=e,r.next=i,i.prev=r,a.next=r,r.prev=a,s.next=a,a.prev=s,a}function tp(e,t,r,a){let i=Rd(e,t,r);return a?(i.next=a.next,i.prev=a,a.next.prev=i,a.next=i):(i.prev=i,i.next=i),i}function En(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Rd(e,t,r){return{i:e,x:t,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yy(e,t,r,a){let i=0;for(let s=t,n=r-a;s<r;s+=a)i+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return i}var by=class{static triangulate(e,t,r=2){return ry(e,t,r)}},Do=class Sm{static area(t){let r=t.length,a=0;for(let i=r-1,s=0;s<r;i=s++)a+=t[i].x*t[s].y-t[s].x*t[i].y;return a*.5}static isClockWise(t){return Sm.area(t)<0}static triangulateShape(t,r){let a=[],i=[],s=[];rp(t),ap(a,t);let n=t.length;r.forEach(rp);for(let l=0;l<r.length;l++)i.push(n),n+=r[l].length,ap(a,r[l]);let o=by.triangulate(a,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function rp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ap(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var wm=class Mm extends qr{constructor(t=new qd([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let a=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];n(c)}this.setAttribute("position",new Lt(i,3)),this.setAttribute("uv",new Lt(s,2)),this.computeVertexNormals();function n(o){let l=[],c=r.curveSegments!==void 0?r.curveSegments:12,u=r.steps!==void 0?r.steps:1,h=r.depth!==void 0?r.depth:1,d=r.bevelEnabled!==void 0?r.bevelEnabled:!0,p=r.bevelThickness!==void 0?r.bevelThickness:.2,v=r.bevelSize!==void 0?r.bevelSize:p-.1,y=r.bevelOffset!==void 0?r.bevelOffset:0,g=r.bevelSegments!==void 0?r.bevelSegments:3,m=r.extrudePath,x=r.UVGenerator!==void 0?r.UVGenerator:_y,S,w=!1,T,E,f,M;if(m){S=m.getSpacedPoints(u),w=!0,d=!1;let se=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,se),E=new O,f=new O,M=new O}d||(g=0,p=0,v=0,y=0);let C=o.extractPoints(c),I=C.shape,N=C.holes;!Do.isClockWise(I)&&(I=I.reverse());for(let se=0,de=N.length;se<de;se++){let ne=N[se];Do.isClockWise(ne)&&(N[se]=ne.reverse())}function B(se){let de=10000000000000001e-36,ne=se[0];for(let Se=1;Se<=se.length;Se++){let Ae=Se%se.length,Ne=se[Ae],Ue=Ne.x-ne.x,it=Ne.y-ne.y,st=Ue*Ue+it*it,ft=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(ne.x),Math.abs(ne.y)),k=de*ft*ft;if(st<=k){se.splice(Ae,1),Se--;continue}ne=Ne}}B(I),N.forEach(B);let P=N.length,U=I;for(let se=0;se<P;se++){let de=N[se];I=I.concat(de)}function $(se,de,ne){return de||Ve("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(de,ne)}let X=I.length;function z(se,de,ne){let Se,Ae,Ne,Ue=se.x-de.x,it=se.y-de.y,st=ne.x-se.x,ft=ne.y-se.y,k=Ue*Ue+it*it,Yt=Ue*ft-it*st;if(Math.abs(Yt)>Number.EPSILON){let Ze=Math.sqrt(k),Ot=Math.sqrt(st*st+ft*ft),ue=de.x-it/Ze,yt=de.y+Ue/Ze,ze=ne.x-ft/Ot,je=ne.y+st/Ot,Vt=((ze-ue)*ft-(je-yt)*st)/(Ue*ft-it*st);Se=ue+Ue*Vt-se.x,Ae=yt+it*Vt-se.y;let A=Se*Se+Ae*Ae;if(A<=2)return new ie(Se,Ae);Ne=Math.sqrt(A/2)}else{let Ze=!1;Ue>Number.EPSILON?st>Number.EPSILON&&(Ze=!0):Ue<-Number.EPSILON?st<-Number.EPSILON&&(Ze=!0):Math.sign(it)===Math.sign(ft)&&(Ze=!0),Ze?(Se=-it,Ae=Ue,Ne=Math.sqrt(k)):(Se=Ue,Ae=it,Ne=Math.sqrt(k/2))}return new ie(Se/Ne,Ae/Ne)}let J=[];for(let se=0,de=U.length,ne=de-1,Se=se+1;se<de;se++,ne++,Se++)ne===de&&(ne=0),Se===de&&(Se=0),J[se]=z(U[se],U[ne],U[Se]);let j=[],q,xe=J.concat();for(let se=0,de=P;se<de;se++){let ne=N[se];q=[];for(let Se=0,Ae=ne.length,Ne=Ae-1,Ue=Se+1;Se<Ae;Se++,Ne++,Ue++)Ne===Ae&&(Ne=0),Ue===Ae&&(Ue=0),q[Se]=z(ne[Se],ne[Ne],ne[Ue]);j.push(q),xe=xe.concat(q)}let Ee;if(g===0)Ee=Do.triangulateShape(U,N);else{let se=[],de=[];for(let ne=0;ne<g;ne++){let Se=ne/g,Ae=p*Math.cos(Se*Math.PI/2),Ne=v*Math.sin(Se*Math.PI/2)+y;for(let Ue=0,it=U.length;Ue<it;Ue++){let st=$(U[Ue],J[Ue],Ne);oe(st.x,st.y,-Ae),Se===0&&se.push(st)}for(let Ue=0,it=P;Ue<it;Ue++){let st=N[Ue];q=j[Ue];let ft=[];for(let k=0,Yt=st.length;k<Yt;k++){let Ze=$(st[k],q[k],Ne);oe(Ze.x,Ze.y,-Ae),Se===0&&ft.push(Ze)}Se===0&&de.push(ft)}}Ee=Do.triangulateShape(se,de)}let Z=Ee.length,ae=v+y;for(let se=0;se<X;se++){let de=d?$(I[se],xe[se],ae):I[se];w?(f.copy(T.normals[0]).multiplyScalar(de.x),E.copy(T.binormals[0]).multiplyScalar(de.y),M.copy(S[0]).add(f).add(E),oe(M.x,M.y,M.z)):oe(de.x,de.y,0)}for(let se=1;se<=u;se++)for(let de=0;de<X;de++){let ne=d?$(I[de],xe[de],ae):I[de];w?(f.copy(T.normals[se]).multiplyScalar(ne.x),E.copy(T.binormals[se]).multiplyScalar(ne.y),M.copy(S[se]).add(f).add(E),oe(M.x,M.y,M.z)):oe(ne.x,ne.y,h/u*se)}for(let se=g-1;se>=0;se--){let de=se/g,ne=p*Math.cos(de*Math.PI/2),Se=v*Math.sin(de*Math.PI/2)+y;for(let Ae=0,Ne=U.length;Ae<Ne;Ae++){let Ue=$(U[Ae],J[Ae],Se);oe(Ue.x,Ue.y,h+ne)}for(let Ae=0,Ne=N.length;Ae<Ne;Ae++){let Ue=N[Ae];q=j[Ae];for(let it=0,st=Ue.length;it<st;it++){let ft=$(Ue[it],q[it],Se);w?oe(ft.x,ft.y+S[u-1].y,S[u-1].x+ne):oe(ft.x,ft.y,h+ne)}}}Te(),Ie();function Te(){let se=i.length/3;if(d){let de=0,ne=X*de;for(let Se=0;Se<Z;Se++){let Ae=Ee[Se];Xe(Ae[2]+ne,Ae[1]+ne,Ae[0]+ne)}de=u+g*2,ne=X*de;for(let Se=0;Se<Z;Se++){let Ae=Ee[Se];Xe(Ae[0]+ne,Ae[1]+ne,Ae[2]+ne)}}else{for(let de=0;de<Z;de++){let ne=Ee[de];Xe(ne[2],ne[1],ne[0])}for(let de=0;de<Z;de++){let ne=Ee[de];Xe(ne[0]+X*u,ne[1]+X*u,ne[2]+X*u)}}a.addGroup(se,i.length/3-se,0)}function Ie(){let se=i.length/3,de=0;Oe(U,de),de+=U.length;for(let ne=0,Se=N.length;ne<Se;ne++){let Ae=N[ne];Oe(Ae,de),de+=Ae.length}a.addGroup(se,i.length/3-se,1)}function Oe(se,de){let ne=se.length;for(;--ne>=0;){let Se=ne,Ae=ne-1;Ae<0&&(Ae=se.length-1);for(let Ne=0,Ue=u+g*2;Ne<Ue;Ne++){let it=X*Ne,st=X*(Ne+1),ft=de+Se+it,k=de+Ae+it,Yt=de+Ae+st,Ze=de+Se+st;ct(ft,k,Yt,Ze)}}}function oe(se,de,ne){l.push(se),l.push(de),l.push(ne)}function Xe(se,de,ne){Ce(se),Ce(de),Ce(ne);let Se=i.length/3,Ae=x.generateTopUV(a,i,Se-3,Se-2,Se-1);xt(Ae[0]),xt(Ae[1]),xt(Ae[2])}function ct(se,de,ne,Se){Ce(se),Ce(de),Ce(Se),Ce(de),Ce(ne),Ce(Se);let Ae=i.length/3,Ne=x.generateSideWallUV(a,i,Ae-6,Ae-3,Ae-2,Ae-1);xt(Ne[0]),xt(Ne[1]),xt(Ne[3]),xt(Ne[1]),xt(Ne[2]),xt(Ne[3])}function Ce(se){i.push(l[se*3+0]),i.push(l[se*3+1]),i.push(l[se*3+2])}function xt(se){s.push(se.x),s.push(se.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,a=this.parameters.options;return xy(r,a,t)}static fromJSON(t,r){let a=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=r[t.shapes[s]];a.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Td[i.type]().fromJSON(i)),new Mm(a,t.options)}},_y={generateTopUV:function(e,t,r,a,i){let s=t[r*3],n=t[r*3+1],o=t[a*3],l=t[a*3+1],c=t[i*3],u=t[i*3+1];return[new ie(s,n),new ie(o,l),new ie(c,u)]},generateSideWallUV:function(e,t,r,a,i,s){let n=t[r*3],o=t[r*3+1],l=t[r*3+2],c=t[a*3],u=t[a*3+1],h=t[a*3+2],d=t[i*3],p=t[i*3+1],v=t[i*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(n-c)?[new ie(n,1-l),new ie(c,1-h),new ie(d,1-v),new ie(y,1-m)]:[new ie(o,1-l),new ie(u,1-h),new ie(p,1-v),new ie(g,1-m)]}};function xy(e,t,r){if(r.shapes=[],Array.isArray(e))for(let a=0,i=e.length;a<i;a++){let s=e[a];r.shapes.push(s.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var Em=class Tm extends qr{constructor(t=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],r=12,a=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:a,phiLength:i},r=Math.floor(r),i=rt(i,0,Math.PI*2);let s=[],n=[],o=[],l=[],c=[],u=1/r,h=new O,d=new ie,p=new O,v=new O,y=new O,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(v)}for(let x=0;x<=r;x++){let S=a+x*u*i,w=Math.sin(S),T=Math.cos(S);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*w,h.y=t[E].y,h.z=t[E].x*T,n.push(h.x,h.y,h.z),d.x=x/r,d.y=E/(t.length-1),o.push(d.x,d.y);let f=l[3*E+0]*w,M=l[3*E+1],C=l[3*E+0]*T;c.push(f,M,C)}}for(let x=0;x<r;x++)for(let S=0;S<t.length-1;S++){let w=S+x*t.length,T=w,E=w+t.length,f=w+t.length+1,M=w+1;s.push(T,E,M),s.push(f,M,E)}this.setIndex(s),this.setAttribute("position",new Lt(n,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tm(t.points,t.segments,t.phiStart,t.phiLength)}},ol=class Am extends qr{constructor(t=1,r=1,a=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:a,heightSegments:i};let s=t/2,n=r/2,o=Math.floor(a),l=Math.floor(i),c=o+1,u=l+1,h=t/o,d=r/l,p=[],v=[],y=[],g=[];for(let m=0;m<u;m++){let x=m*d-n;for(let S=0;S<c;S++){let w=S*h-s;v.push(w,-x,0),y.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let S=x+c*m,w=x+c*(m+1),T=x+1+c*(m+1),E=x+1+c*m;p.push(S,w,E),p.push(w,T,E)}this.setIndex(p),this.setAttribute("position",new Lt(v,3)),this.setAttribute("normal",new Lt(y,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Am(t.width,t.height,t.widthSegments,t.heightSegments)}},ll=class Rm extends qr{constructor(t=1,r=32,a=16,i=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:a,phiStart:i,phiLength:s,thetaStart:n,thetaLength:o},r=Math.max(3,Math.floor(r)),a=Math.max(2,Math.floor(a));let l=Math.min(n+o,Math.PI),c=0,u=[],h=new O,d=new O,p=[],v=[],y=[],g=[];for(let m=0;m<=a;m++){let x=[],S=m/a,w=n+S*o,T=t*Math.cos(w),E=Math.sqrt(t*t-T*T),f=0;m===0&&n===0?f=.5/r:m===a&&l===Math.PI&&(f=-.5/r);for(let M=0;M<=r;M++){let C=M/r,I=i+C*s;h.x=-E*Math.cos(I),h.y=T,h.z=E*Math.sin(I),v.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(C+f,1-S),x.push(c++)}u.push(x)}for(let m=0;m<a;m++)for(let x=0;x<r;x++){let S=u[m][x+1],w=u[m][x],T=u[m+1][x],E=u[m+1][x+1];(m!==0||n>0)&&p.push(S,w,E),(m!==a-1||l<Math.PI)&&p.push(w,T,E)}this.setIndex(p),this.setAttribute("position",new Lt(v,3)),this.setAttribute("normal",new Lt(y,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Oa=class Cm extends qr{constructor(t=1,r=.4,a=12,i=48,s=Math.PI*2,n=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:a,tubularSegments:i,arc:s,thetaStart:n,thetaLength:o},a=Math.floor(a),i=Math.floor(i);let l=[],c=[],u=[],h=[],d=new O,p=new O,v=new O;for(let y=0;y<=a;y++){let g=n+y/a*o;for(let m=0;m<=i;m++){let x=m/i*s;p.x=(t+r*Math.cos(g))*Math.cos(x),p.y=(t+r*Math.cos(g))*Math.sin(x),p.z=r*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),v.subVectors(p,d).normalize(),u.push(v.x,v.y,v.z),h.push(m/i),h.push(y/a)}}for(let y=1;y<=a;y++)for(let g=1;g<=i;g++){let m=(i+1)*y+g-1,x=(i+1)*(y-1)+g-1,S=(i+1)*(y-1)+g,w=(i+1)*y+g;l.push(m,x,w),l.push(x,S,w)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(e){let t={};for(let r in e){t[r]={};for(let a in e[r]){let i=e[r][a];if(ip(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][a]=null):t[r][a]=i.clone();else if(Array.isArray(i))if(ip(i[0])){let s=[];for(let n=0,o=i.length;n<o;n++)s[n]=i[n].clone();t[r][a]=s}else t[r][a]=i.slice();else t[r][a]=i}}return t}function pr(e){let t={};for(let r=0;r<e.length;r++){let a=Ds(e[r]);for(let i in a)t[i]=a[i]}return t}function ip(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sy(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Pm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:lt.workingColorSpace}var wy={clone:Ds,merge:pr},My=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=My,this.fragmentShader=Ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let i=this.uniforms[a].value;i&&i.isTexture?t.uniforms[a]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[a]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[a]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[a]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[a]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[a]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[a]={type:"m4",value:i.toArray()}:t.uniforms[a]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new at().setHex(a.value);break;case"v2":this.uniforms[r].value=new ie().fromArray(a.value);break;case"v3":this.uniforms[r].value=new O().fromArray(a.value);break;case"v4":this.uniforms[r].value=new Ct().fromArray(a.value);break;case"m3":this.uniforms[r].value=new Ye().fromArray(a.value);break;case"m4":this.uniforms[r].value=new _t().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ty=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ri=class extends Os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Us=class extends ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ay=class extends Os{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Nd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ry=class extends Os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cy=class extends Os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Io(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Rn=class{constructor(e,t,r,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,a=t[r],i=t[r-1];r:{e:{let s;t:{a:if(!(e<a)){for(let n=r+2;;){if(a===void 0){if(e<i)break a;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===n)break;if(i=a,a=t[++r],e<a)break e}s=t.length;break t}if(!(e>=i)){let n=t[1];e<n&&(r=2,i=n);for(let o=r-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(a=i,i=t[--r-1],e>=i)break e}s=r,r=0;break t}break r}for(;r<s;){let n=r+s>>>1;e<t[n]?s=n:r=n+1}if(a=t[r],i=t[r-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,i,a)}return this.interpolate_(r,i,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,a=this.valueSize,i=e*a;for(let s=0;s!==a;++s)t[s]=r[i+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Py=class extends Rn{constructor(e,t,r,a){super(e,t,r,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,r){let a=this.parameterPositions,i=e-2,s=e+1,n=a[i],o=a[s];if(n===void 0)switch(this.getSettings_().endingStart){case Eh:i=e,n=2*t-r;break;case Th:i=a.length-2,n=t+a[i]-a[i+1];break;default:i=e,n=r}if(o===void 0)switch(this.getSettings_().endingEnd){case Eh:s=e,o=2*r-t;break;case Th:s=1,o=r+a[1]-a[0];break;default:s=e-1,o=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-r),this._offsetPrev=i*c,this._offsetNext=s*c}interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(r-t)/(a-t),v=p*p,y=v*p,g=-h*y+2*h*v-h*p,m=(1+h)*y+(-1.5-2*h)*v+(-.5+h)*p+1,x=(-1-d)*y+(1.5+d)*v+.5*p,S=d*y-d*v;for(let w=0;w!==n;++w)i[w]=g*s[c+w]+m*s[l+w]+x*s[o+w]+S*s[u+w];return i}},Ly=class extends Rn{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=(r-t)/(a-t),u=1-c;for(let h=0;h!==n;++h)i[h]=s[l+h]*u+s[o+h]*c;return i}},Ny=class extends Rn{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e){return this.copySampleValue_(e-1)}},ky=class extends Rn{interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(r-t)/(a-t),v=1-p;for(let y=0;y!==n;++y)i[y]=s[l+y]*v+s[o+y]*p;return i}let h=n*2,d=e-1;for(let p=0;p!==n;++p){let v=s[l+p],y=s[o+p],g=d*h+p*2,m=u[g],x=u[g+1],S=e*h+p*2,w=c[S],T=c[S+1],E=Iy(r,t,m,w,a);i[p]=Lm(E,v,x,T,y)}return i}};function Lm(e,t,r,a,i){let s=1-e;return s*s*s*t+3*s*s*e*r+3*s*e*e*a+e*e*e*i}function Dy(e,t,r,a,i){let s=1-e;return 3*s*s*(r-t)+6*s*e*(a-r)+3*e*e*(i-a)}function Iy(e,t,r,a,i){let s=(e-t)/(i-t);for(let n=0;n<8;n++){let o=Lm(s,t,r,a,i)-e;if(Math.abs(o)<1e-10)break;let l=Dy(s,t,r,a,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ha=class{constructor(e,t,r,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(r.interpolation=a),Io(e.settings)&&(r.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Ny(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ly(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Py(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ky(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ko:t=this.InterpolantFactoryMethodDiscrete;break;case Sd:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return We("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Sd;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]+=e;Io(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]*=e;Io(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,a=r.length,i=0,s=a-1;for(;i!==a&&r[i]<e;)++i;for(;s!==-1&&r[s]>t;)--s;if(++s,i!==0||s!==a){i>=s&&(s=Math.max(s,1),i=s-1);let n=this.getValueSize();this.times=r.slice(i,s),this.values=this.values.slice(i*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,a=this.values,i=r.length;i===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==i;n++){let o=r[n];if(typeof o=="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){Ve("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(a!==void 0&&u0(a))for(let n=0,o=a.length;n!==o;++n){let l=a[n];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),a=this.getInterpolation()===sc,i=e.length-1,s=1;for(let n=1;n<i;++n){let o=!1,l=e[n],c=e[n+1];if(l!==c&&(n!==1||l!==e[0]))if(a)o=!0;else{let u=n*r,h=u-r,d=u+r;for(let p=0;p!==r;++p){let v=t[u+p];if(v!==t[h+p]||v!==t[d+p]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let u=n*r,h=s*r;for(let d=0;d!==r;++d)t[h+d]=t[u+d]}++s}}if(i>0){e[s]=e[i];for(let n=i*r,o=s*r,l=0;l!==r;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,a=new r(this.name,e,t);return a.createInterpolant=this.createInterpolant,Io(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function sp(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]+=t}function np(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]*=t}ha.prototype.ValueTypeName="";ha.prototype.TimeBufferType=Float32Array;ha.prototype.ValueBufferType=Float32Array;ha.prototype.DefaultInterpolation=Sd;var Cn=class extends ha{constructor(e,t,r){super(e,t,r)}};Cn.prototype.ValueTypeName="bool";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=Ko;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oy=class extends ha{constructor(e,t,r,a){super(e,t,r,a)}};Oy.prototype.ValueTypeName="color";var Uy=class extends ha{constructor(e,t,r,a){super(e,t,r,a)}};Uy.prototype.ValueTypeName="number";var Fy=class extends Rn{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(r-t)/(a-t),l=e*n;for(let c=l+n;l!==c;l+=4)Fi.slerpFlat(i,0,s,l-n,s,l,o);return i}},Nm=class extends ha{constructor(e,t,r,a){super(e,t,r,a)}InterpolantFactoryMethodLinear(e){return new Fy(this.times,this.values,this.getValueSize(),e)}};Nm.prototype.ValueTypeName="quaternion";Nm.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends ha{constructor(e,t,r){super(e,t,r)}};Pn.prototype.ValueTypeName="string";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=Ko;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var $y=class extends ha{constructor(e,t,r,a){super(e,t,r,a)}};$y.prototype.ValueTypeName="vector";var By=class{constructor(e,t,r){let a=this,i=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(c){n++,i===!1&&a.onStart!==void 0&&a.onStart(c,s,n),i=!0},this.itemEnd=function(c){s++,a.onProgress!==void 0&&a.onProgress(c,s,n),s===n&&(i=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zy=new By,Vy=class{constructor(e){this.manager=e!==void 0?e:zy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(a,i){r.load(e,a,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vy.DEFAULT_MATERIAL_NAME="__DEFAULT";var km=class extends jr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dc=new _t,op=new O,lp=new O,Dm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=wr,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sn,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;op.setFromMatrixPosition(e.matrixWorld),t.position.copy(op),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,a){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,s=a?a.z/i.x:1,n=a?a.w/i.y:1,o=a?a.x/i.x:0,l=a?a.y/i.y:0;e.coordinateSystem===xn||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oo=new O,Uo=new Fi,ia=new O,Im=class extends jr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Hr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Uo,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Uo,ia.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let a=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Oo,Uo,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Uo,ia.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Ja=new O,cp=new ie,dp=new ie,Sr=class extends Im{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wd*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z),Ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z)}getViewSize(e,t){return this.getViewBounds(e,cp,dp),t.subVectors(dp,cp)}setViewOffset(e,t,r,a,i,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oc*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,i=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;i+=s.offsetX*a/o,t-=s.offsetY*r/l,a*=s.width/o,r*=s.height/l}let n=this.filmOffset;n!==0&&(i+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gy=class extends Dm{constructor(){super(new Sr(90,1,.5,500)),this.isPointLightShadow=!0}},Hy=class extends km{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new Gy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Om=class extends Im{constructor(e=-1,t=1,r=1,a=-1,i=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=i,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,i,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2,i=r-e,s=r+e,n=a+t,o=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,s=i+l*this.view.width,n-=c*this.view.offsetY,o=n-c*this.view.height}this.projectionMatrix.makeOrthographic(i,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wy=class extends Dm{constructor(){super(new Om(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Um=class extends km{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jr.DEFAULT_UP),this.updateMatrix(),this.target=new jr,this.shadow=new Wy}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=-90,vs=1,Xd=class extends jr{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Sr(gs,vs,e,t);a.layers=this.layers,this.add(a);let i=new Sr(gs,vs,e,t);i.layers=this.layers,this.add(i);let s=new Sr(gs,vs,e,t);s.layers=this.layers,this.add(s);let n=new Sr(gs,vs,e,t);n.layers=this.layers,this.add(n);let o=new Sr(gs,vs,e,t);o.layers=this.layers,this.add(o);let l=new Sr(gs,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,a,i,s,n,o]=t;for(let l of t)this.remove(l);if(e===Hr)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===xn)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,s,n,o,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(r,1,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,2,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,3,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.mipmapsAutoUpdate=v,e.setRenderTarget(r,5,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=p,r.texture.needsPMREMUpdate=!0}},jy=class extends Sr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Yd="\\[\\]\\.:\\/",qy=new RegExp("["+Yd+"]","g"),Zd="[^"+Yd+"]",Xy="[^"+Yd.replace("\\.","")+"]",Yy=/((?:WC+[\/:])*)/.source.replace("WC",Zd),Zy=/(WCOD+)?/.source.replace("WCOD",Xy),Jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zd),Ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zd),Qy=new RegExp("^"+Yy+Zy+Jy+Ky+"$"),eb=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],tb=class{constructor(e,t,r){let a=r||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,i=r.length;a!==i;++a)r[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Dt=class xs{constructor(t,r,a){this.path=r,this.parsedPath=a||xs.parseTrackName(r),this.node=xs.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,a){return t&&t.isAnimationObjectGroup?new xs.Composite(t,r,a):new xs(t,r,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(t){let r=Qy.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=a.nodeName.substring(i+1);eb.indexOf(s)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=s)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(r);if(a!==void 0)return a}if(t.children){let a=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===r||o.uuid===r)return o;let l=a(o.children);if(l)return l}return null},i=a(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)t[r++]=a[i]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,a=r.objectName,i=r.propertyName,s=r.propertyIndex;if(t||(t=xs.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(a)||Fo.includes(r.objectIndex)||Fo.includes(i)||Fo.includes(s)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let c=r.objectIndex;switch(a){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(c!==void 0){if(t[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let n=t[i];if(n===void 0){let c=r.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(n[s]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=tb;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1),up=new _t,Fm=class{constructor(e,t,r=0,a=1/0){this.ray=new nl(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new Vd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return up.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(up),this}intersectObject(e,t=!0,r=[]){return Cd(e,this,r,t),r.sort(hp),r}intersectObjects(e,t=!0,r=[]){for(let a=0,i=e.length;a<i;a++)Cd(e[a],this,r,t);return r.sort(hp),r}};function hp(e,t){return e.distance-t.distance}function Cd(e,t,r,a){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,r)===!1&&(i=!1),i===!0&&a===!0){let s=e.children;for(let n=0,o=s.length;n<o;n++)Cd(s[n],t,r,!0)}}var Rs,iE=(Rs=class{constructor(t,r,a,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,r,a,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,r=0){for(let a=0;a<4;a++)this.elements[a]=t[a+r];return this}set(t,r,a,i){let s=this.elements;return s[0]=t,s[2]=r,s[1]=a,s[3]=i,this}},Rs.prototype.isMatrix2=!0,Rs);function pp(e,t,r,a){let i=rb(a);switch(r){case Xp:return e*t;case Od:return e*t/i.components*i.byteLength;case Ud:return e*t/i.components*i.byteLength;case ki:return e*t*2/i.components*i.byteLength;case Fd:return e*t*2/i.components*i.byteLength;case Yp:return e*t*3/i.components*i.byteLength;case oa:return e*t*4/i.components*i.byteLength;case $d:return e*t*4/i.components*i.byteLength;case Ho:case Wo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jo:case qo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qc:case Yc:return Math.max(e,16)*Math.max(t,8)/4;case jc:case Xc:return Math.max(e,8)*Math.max(t,8)/2;case Zc:case Jc:case Qc:case ed:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Zo:case td:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ad:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case id:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case sd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case nd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case od:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ld:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ud:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case pd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case md:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case fd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case gd:case vd:case yd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case bd:case _d:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Jo:case xd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function rb(e){switch(e){case wr:case Hp:return{byteLength:1,components:1};case _n:case Wp:case da:return{byteLength:2,components:1};case Dd:case Id:return{byteLength:2,components:4};case ca:case kd:case Lr:return{byteLength:4,components:1};case jp:case qp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ld}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ld);function $m(){let e=null,t=!1,r=null,a=null;function i(s,n){a=e.requestAnimationFrame(i),r(s,n)}return{start:function(){t!==!0&&r!==null&&e!==null&&(a=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(s){r=s},setContext:function(s){e=s}}}function ab(e){let t=new WeakMap;function r(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,h),l.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=e.HALF_FLOAT;else if(u instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function a(l,c,u){let h=c.array,d=c.updateRanges;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,h);else{d.sort(i);let p=0;for(let v=1;v<d.length;v++){let y=d[p],g=d[v];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let v=0,y=d.length;v<y;v++){let g=d[v];e.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function n(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,r(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(u.buffer,l,c),u.version=l.version}}return{get:s,remove:n,update:o}}var ib=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sb=`#ifdef USE_ALPHAHASH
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
#endif`,nb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ob=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,db=`#ifdef USE_AOMAP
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
#endif`,ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hb=`#ifdef USE_BATCHING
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
#endif`,pb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vb=`#ifdef USE_IRIDESCENCE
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
#endif`,yb=`#ifdef USE_BUMPMAP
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
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ab=`#define PI 3.141592653589793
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
} // validated`,Rb=`vec3 transformedNormal = objectNormal;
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
#endif`,Cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Db=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ub=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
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
#endif`,Bb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hb=`#ifdef USE_GRADIENTMAP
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
}`,Wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yb=`#ifdef USE_ANISOTROPY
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
#endif`,Zb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
}`,r_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p_=`#if defined( USE_POINTS_UV )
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
#endif`,m_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`#ifdef USE_MORPHTARGETS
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
#endif`,__=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:ib,alphahash_pars_fragment:sb,alphamap_fragment:nb,alphamap_pars_fragment:ob,alphatest_fragment:lb,alphatest_pars_fragment:cb,aomap_fragment:db,aomap_pars_fragment:ub,batching_pars_vertex:hb,batching_vertex:pb,begin_vertex:mb,beginnormal_vertex:fb,bsdfs:gb,iridescence_fragment:vb,bumpmap_pars_fragment:yb,clipping_planes_fragment:bb,clipping_planes_pars_fragment:_b,clipping_planes_pars_vertex:xb,clipping_planes_vertex:Sb,color_fragment:wb,color_pars_fragment:Mb,color_pars_vertex:Eb,color_vertex:Tb,common:Ab,defaultnormal_vertex:Rb,displacementmap_pars_vertex:Cb,displacementmap_vertex:Pb,emissivemap_fragment:Lb,emissivemap_pars_fragment:Nb,colorspace_fragment:kb,colorspace_pars_fragment:Db,envmap_fragment:Ib,envmap_common_pars_fragment:Ob,envmap_pars_fragment:Ub,envmap_pars_vertex:Fb,envmap_physical_pars_fragment:Yb,envmap_vertex:$b,fog_vertex:Bb,fog_pars_vertex:zb,fog_fragment:Vb,fog_pars_fragment:Gb,gradientmap_pars_fragment:Hb,lightmap_pars_fragment:Wb,lights_lambert_fragment:jb,lights_lambert_pars_fragment:qb,lights_pars_begin:Xb,lights_toon_fragment:Zb,lights_toon_pars_fragment:Jb,lights_phong_fragment:Kb,lights_phong_pars_fragment:Qb,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:r_,lights_fragment_maps:a_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:d_,map_pars_fragment:u_,map_particle_fragment:h_,map_particle_pars_fragment:p_,metalnessmap_fragment:m_,metalnessmap_pars_fragment:f_,morphinstance_vertex:g_,morphcolor_vertex:v_,morphnormal_vertex:y_,morphtarget_pars_vertex:b_,morphtarget_vertex:__,normal_fragment_begin:x_,normal_fragment_maps:S_,normal_pars_fragment:w_,normal_pars_vertex:M_,normal_vertex:E_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:L_,packing:N_,premultiplied_alpha_fragment:k_,project_vertex:D_,dithering_fragment:I_,dithering_pars_fragment:O_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:B_,shadowmap_vertex:z_,shadowmask_pars_fragment:V_,skinbase_vertex:G_,skinning_pars_vertex:H_,skinning_vertex:W_,skinnormal_vertex:j_,specularmap_fragment:q_,specularmap_pars_fragment:X_,tonemapping_fragment:Y_,tonemapping_pars_fragment:Z_,transmission_fragment:J_,transmission_pars_fragment:K_,uv_pars_fragment:Q_,uv_pars_vertex:ex,uv_vertex:tx,worldpos_vertex:rx,background_vert:ax,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:nx,cube_vert:ox,cube_frag:lx,depth_vert:cx,depth_frag:dx,distance_vert:ux,distance_frag:hx,equirect_vert:px,equirect_frag:mx,linedashed_vert:fx,linedashed_frag:gx,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:bx,meshlambert_frag:_x,meshmatcap_vert:xx,meshmatcap_frag:Sx,meshnormal_vert:wx,meshnormal_frag:Mx,meshphong_vert:Ex,meshphong_frag:Tx,meshphysical_vert:Ax,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Px,points_vert:Lx,points_frag:Nx,shadow_vert:kx,shadow_frag:Dx,sprite_vert:Ix,sprite_frag:Ox},Jd=class extends la{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new cm(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new An(5,5,5),i=new Oi({name:"CubemapFromEquirect",uniforms:Ds(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:mr,blending:Ss});i.uniforms.tEquirect.value=t;let s=new Bt(a,i),n=t.minFilter;return t.minFilter===Cs&&(t.minFilter=gr),new Xd(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){let i=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,r,a);e.setRenderTarget(i)}},Bm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xd(1,10,null),this._boxMesh=new Bt(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===ti||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){let a=this._boxMesh,i=this._cubeCamera;a.material=r,i.renderTarget=e,i.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),i.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function al(e,t,r){return new Jd(e,{minFilter:Cs,generateMipmaps:t,type:da,colorSpace:el,depthBuffer:r})}function Fs(e,t,r){return new Oi({name:e,uniforms:t,vertexShader:tt.cube_vert,fragmentShader:r,side:mr,blending:Ss,depthTest:!1,depthWrite:!1})}function mp(e){return Fs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(e){return Fs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,gp=256,Fx=512,$x=class{constructor(e){this._cubeMapGenerator=new Bm(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let a=t*9-1,i=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,s=Math.min(Math.max(Md(6/i),16),Ux),n=Math.min(2*s,gp),o=2/n,l=2/s,c=Math.max(Math.sqrt(Math.max(i*i-l*l/3-o*o/6,0)),.25*l);r!==null&&r.width!==s&&(r.dispose(),r=null),r===null&&(r=al(s,!1,!1),r.texture.minFilter=gr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Bx());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/n),h.sourceSize.value=n,h.radius.value=s>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ti||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Md(r),gp),Fx);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=al(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Bx(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},na={basic:{uniforms:pr([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pr([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pr([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pr([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pr([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new at(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pr([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pr([ve.points,ve.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pr([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pr([ve.common,ve.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pr([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pr([ve.sprite,ve.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:pr([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:pr([ve.lights,ve.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};na.physical={uniforms:pr([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var $o={r:0,b:0,g:0},zx=new _t,zm=new Ye;zm.set(-1,0,0,0,1,0,0,0,1);function Vx(e,t,r,a,i,s){let n=new at(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,v=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let f=E.mapping;(f===ti||f===Ni||f===Vo||f===Go)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(T):E=t.get(E)}return E}function g(T){let E=T.background,f=p.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f));let M=T.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==M){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new $x(e)),f.renderTarget=v.fromTexture(E,M,f.renderTarget),f.texture!==E&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),E.addEventListener("dispose",f.onTextureDispose),f.texture=E),f.version=E.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function m(T){let E=!1,f=y(T);f===null?S(n,o):f&&f.isColor&&(S(f,1),E=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?r.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||E)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(T,E){let f=y(E);f&&f.isCubeTexture?(c===void 0&&(c=new Bt(new An(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Ds(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zm),c.material.toneMapped=lt.getTransfer(f.colorSpace)!==bt,(u!==f||h!==f.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Bt(new ol(2,2),new Oi({name:"BackgroundMaterial",uniforms:Ds(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=lt.getTransfer(f.colorSpace)!==bt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||h!==f.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,E){T.getRGB($o,Pm(e)),r.buffers.color.setClear($o.r,$o.g,$o.b,E,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return n},setClearColor:function(T,E=1){n.set(T),o=E,S(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(n,o)},render:m,addToRenderList:x,dispose:w}}function Gx(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},i=d(null),s=i,n=!1;function o(N,B,P,U,$){let X=!1,z=h(N,U,P,B);s!==z&&(s=z,c(s.object)),X=p(N,U,P,$),X&&v(N,U,P,$),$!==null&&t.update($,e.ELEMENT_ARRAY_BUFFER),(X||n)&&(n=!1,w(N,B,P,U),$!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return e.createVertexArray()}function c(N){return e.bindVertexArray(N)}function u(N){return e.deleteVertexArray(N)}function h(N,B,P,U){let $=U.wireframe===!0,X=a[B.id];X===void 0&&(X={},a[B.id]=X);let z=N.isInstancedMesh===!0?N.id:0,J=X[z];J===void 0&&(J={},X[z]=J);let j=J[P.id];j===void 0&&(j={},J[P.id]=j);let q=j[$];return q===void 0&&(q=d(l()),j[$]=q),q}function d(N){let B=[],P=[],U=[];for(let $=0;$<r;$++)B[$]=0,P[$]=0,U[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:U,object:N,attributes:{},index:null}}function p(N,B,P,U){let $=s.attributes,X=B.attributes,z=0,J=P.getAttributes();for(let j in J)if(J[j].location>=0){let q=$[j],xe=X[j];if(xe===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor)),q===void 0||q.attribute!==xe||xe&&q.data!==xe.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function v(N,B,P,U){let $={},X=B.attributes,z=0,J=P.getAttributes();for(let j in J)if(J[j].location>=0){let q=X[j];q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));let xe={};xe.attribute=q,q&&q.data&&(xe.data=q.data),$[j]=xe,z++}s.attributes=$,s.attributesNum=z,s.index=U}function y(){let N=s.newAttributes;for(let B=0,P=N.length;B<P;B++)N[B]=0}function g(N){m(N,0)}function m(N,B){let P=s.newAttributes,U=s.enabledAttributes,$=s.attributeDivisors;P[N]=1,U[N]===0&&(e.enableVertexAttribArray(N),U[N]=1),$[N]!==B&&(e.vertexAttribDivisor(N,B),$[N]=B)}function x(){let N=s.newAttributes,B=s.enabledAttributes;for(let P=0,U=B.length;P<U;P++)B[P]!==N[P]&&(e.disableVertexAttribArray(P),B[P]=0)}function S(N,B,P,U,$,X,z){z===!0?e.vertexAttribIPointer(N,B,P,$,X):e.vertexAttribPointer(N,B,P,U,$,X)}function w(N,B,P,U){y();let $=U.attributes,X=P.getAttributes(),z=B.defaultAttributeValues;for(let J in X){let j=X[J];if(j.location>=0){let q=$[J];if(q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let xe=q.normalized,Ee=q.itemSize,Z=t.get(q);if(Z===void 0)continue;let ae=Z.buffer,Te=Z.type,Ie=Z.bytesPerElement,Oe=Te===e.INT||Te===e.UNSIGNED_INT||q.gpuType===kd;if(q.isInterleavedBufferAttribute){let oe=q.data,Xe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ct=q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ce=0;Ce<j.locationSize;Ce++)m(j.location+Ce,oe.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)g(j.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Ce=0;Ce<j.locationSize;Ce++)S(j.location+Ce,Ee/j.locationSize,Te,xe,Xe*Ie,(ct+Ee/j.locationSize*Ce)*Ie,Oe)}else{if(q.isInstancedBufferAttribute){for(let oe=0;oe<j.locationSize;oe++)m(j.location+oe,q.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let oe=0;oe<j.locationSize;oe++)g(j.location+oe);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let oe=0;oe<j.locationSize;oe++)S(j.location+oe,Ee/j.locationSize,Te,xe,Ee*Ie,Ee/j.locationSize*oe*Ie,Oe)}}else if(z!==void 0){let xe=z[J];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(j.location,xe);break;case 3:e.vertexAttrib3fv(j.location,xe);break;case 4:e.vertexAttrib4fv(j.location,xe);break;default:e.vertexAttrib1fv(j.location,xe)}}}}x()}function T(){C();for(let N in a){let B=a[N];for(let P in B){let U=B[P];for(let $ in U){let X=U[$];for(let z in X)u(X[z].object),delete X[z];delete U[$]}}delete a[N]}}function E(N){if(a[N.id]===void 0)return;let B=a[N.id];for(let P in B){let U=B[P];for(let $ in U){let X=U[$];for(let z in X)u(X[z].object),delete X[z];delete U[$]}}delete a[N.id]}function f(N){for(let B in a){let P=a[B];for(let U in P){let $=P[U];if($[N.id]===void 0)continue;let X=$[N.id];for(let z in X)u(X[z].object),delete X[z];delete $[N.id]}}}function M(N){for(let B in a){let P=a[B],U=N.isInstancedMesh===!0?N.id:0,$=P[U];if($!==void 0){for(let X in $){let z=$[X];for(let J in z)u(z[J].object),delete z[J];delete $[X]}delete P[U],Object.keys(P).length===0&&delete a[B]}}}function C(){I(),n=!0,s!==i&&(s=i,c(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Hx(e,t,r){let a;function i(l){a=l}function s(l,c){e.drawArrays(a,l,c),r.update(c,a,1)}function n(l,c,u){u!==0&&(e.drawArraysInstanced(a,l,c,u),r.update(c,a,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];r.update(h,a,1)}this.setMode=i,this.render=s,this.renderInstances=n,this.renderMultiDraw=o}function Wx(e,t,r,a){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function n(f){return!(f!==oa&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let M=f===da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==wr&&f!==Lr&&!M&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=r.precision!==void 0?r.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.logarithmicDepthBuffer===!0&&h===!1;r.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:w,maxSamples:T,samples:E}}function jx(e){let t=this,r=null,a=0,i=!1,s=!1,n=new Ka,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||a!==0||i;return i=d,a=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){r=u(h,d,0)},this.setState=function(h,d,p){let v=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=e.get(h);if(!i||v===null||v.length===0||s&&!g)s?u(null):c();else{let x=s?0:a,S=x*4,w=m.clippingState||null;l.value=w,w=u(v,d,S,p);for(let T=0;T!==S;++T)w[T]=r[T];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==r&&(l.value=r,l.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function u(h,d,p,v){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let m=p+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,w=p;S!==y;++S,w+=4)n.copy(h[S]).applyMatrix4(x,o),n.normal.toArray(g,w),g[w+3]=n.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var vp=256,qx=3,Xx=20,Vm=256,Gm=16,Yx=3,Zx=new O,Jx=new at,il=class Hm{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bm(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,a=.1,i=100,s={}){let{size:n=256,position:o=Zx}=s,l=this._renderer;this._setSize(n);let c=this._allocateTarget(),u=this._getSourceTarget(!0);r>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Jx));let g=new Xd(a,i,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=v,t.background=y,r>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,r)),this._applyPMREM(c),c}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(vp,Md(t))}_fromTexture(t,r){t.mapping===ti||t.mapping===Ni?this._setSize(t.image.length===0?vp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=r||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,r=al(t,!1,!1),a=Math.log2(t)-qx;for(let i=0;i<=a;i++)r.texture.mipmaps.push({width:t>>i,height:t>>i});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==r||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=al(r,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kx(),this._integrationMaterial=Qx());let r=this._cubeSize,a=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(r/Gm);for(let n=0;n<=a;n++){let o=Hm.lodToRoughness(n,a);if(n>a-Yx)s.roughness.value=o,this._cubeMapGenerator.render(t,n,this._integrationMaterial);else{let l=o>0?Math.log2(r)+.5*Math.log2(6/(Vm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,n,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=e1());let a=this._blurMaterial,i=a.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,a),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,a)}};function Kx(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vm}u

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
	`)}function Qx(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gm}},`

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
	`)}function e1(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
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
	`)}function t1(e){let t=new WeakMap,r=new WeakMap,a=null;function i(d,p=!1){return d==null?null:p?n(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Vo||p===Go)if(t.has(d)){let v=t.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let y=new Jd(v.height);return y.fromEquirectangularTexture(e,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function n(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,v=p===Vo||p===Go,y=p===ti||p===Ni;if(v||y){let g=r.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return a===null&&(a=new il(e)),g=v?a.fromEquirectangular(d,g):a.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,r.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return v&&x&&x.height>0||y&&x&&l(x)?(a===null&&(a=new il(e)),g=v?a.fromEquirectangular(d):a.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,r.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Vo?d.mapping=ti:p===Go&&(d.mapping=Ni),d}function l(d){let p=0,v=6;for(let y=0;y<v;y++)d[y]!==void 0&&p++;return p===v}function c(d){let p=d.target;p.removeEventListener("dispose",c);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let v=r.get(p);v!==void 0&&(r.delete(p),v.dispose())}function h(){t=new WeakMap,r=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:i,dispose:h}}function r1(e){let t={};function r(a){if(t[a]!==void 0)return t[a];let i=e.getExtension(a);return t[a]=i,i}return{has:function(a){return r(a)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(a){let i=r(a);return i===null&&Wr("WebGLRenderer: "+a+" extension not supported."),i}}}function a1(e,t,r,a){let i={},s=new WeakMap,n=new FinalizationRegistry(v=>delete i[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete i[v.id],n.unregister(v);let y=s.get(v);y&&(t.remove(y),s.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,r.memory.geometries--}function c(v,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),n.register(y,y.id,y),r.memory.geometries++),y}function u(v){let y=v.attributes;for(let g in y)t.update(y[g],e.ARRAY_BUFFER)}function h(v){let y=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let x=y!==null?y.count:g.count-1,S=g.count>=65535?sm:im,w=new S(Math.ceil(x/3)*6,1),T=w.array;if(y!==null){let f=y.array;m=y.version;for(let M=0,C=0;M<x;M+=3){let I=f[M+0],N=f[M+1],B=f[M+2];T[C++]=I,T[C++]=N,T[C++]=N,T[C++]=B,T[C++]=B,T[C++]=I}}else{m=g.version;for(let f=0,M=0;f<x;f+=3){let C=f+0,I=f+1,N=f+2;T[M++]=C,T[M++]=I,T[M++]=I,T[M++]=N,T[M++]=N,T[M++]=C}}w.version=m;let E=s.get(v);E&&t.remove(E),s.set(v,w)}function d(v){let y=s.get(v);if(y){let g=v.index;g!==null&&y.version<g.version&&h(v)}else h(v);return s.get(v)}function p(){for(let v in i){let y=i[v].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function i1(e,t,r){let a;function i(h){a=h}let s,n;function o(h){s=h.type,n=h.bytesPerElement}function l(h,d){e.drawElements(a,d,s,h*n),r.update(d,a,1)}function c(h,d,p){p!==0&&(e.drawElementsInstanced(a,d,s,h*n,p),r.update(d,a,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,d,0,s,h,0,p);let v=0;for(let y=0;y<p;y++)v+=d[y];r.update(v,a,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function s1(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function a(s,n,o){switch(r.calls++,n){case e.TRIANGLES:r.triangles+=o*(s/3);break;case e.LINES:r.lines+=o*(s/2);break;case e.LINE_STRIP:r.lines+=o*(s-1);break;case e.LINE_LOOP:r.lines+=o*s;break;case e.POINTS:r.points+=o*s;break;default:Ve("WebGLInfo: Unknown draw mode:",n);break}}function i(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:i,update:a}}function n1(e,t,r){let a=new WeakMap,i=new Ct;function s(n,o,l){let c=n.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=a.get(o);if(d===void 0||d.count!==h){let p=function(){M.dispose(),a.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;v===!0&&(w=1),y===!0&&(w=2),g===!0&&(w=3);let T=o.attributes.position.count*w,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let f=new Float32Array(T*E*4*h),M=new em(f,T,E,h);M.type=Lr,M.needsUpdate=!0;let C=w*4;for(let I=0;I<h;I++){let N=m[I],B=x[I],P=S[I],U=T*E*4*I;for(let $=0;$<N.count;$++){let X=$*C;v===!0&&(i.fromBufferAttribute(N,$),f[U+X+0]=i.x,f[U+X+1]=i.y,f[U+X+2]=i.z,f[U+X+3]=0),y===!0&&(i.fromBufferAttribute(B,$),f[U+X+4]=i.x,f[U+X+5]=i.y,f[U+X+6]=i.z,f[U+X+7]=0),g===!0&&(i.fromBufferAttribute(P,$),f[U+X+8]=i.x,f[U+X+9]=i.y,f[U+X+10]=i.z,f[U+X+11]=P.itemSize===4?i.w:1)}}d={count:h,texture:M,size:new ie(T,E)},a.set(o,d),o.addEventListener("dispose",p)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",n.morphTexture,r);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function o1(e,t,r,a,i){let s=new WeakMap;function n(c){let u=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(r.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&r.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),a.releaseStatesOfObject(u),r.remove(u.instanceMatrix),u.instanceColor!==null&&r.remove(u.instanceColor)}return{update:n,dispose:o}}var l1={[Up]:"LINEAR_TONE_MAPPING",[Fp]:"REINHARD_TONE_MAPPING",[$p]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[zp]:"AGX_TONE_MAPPING",[Vp]:"NEUTRAL_TONE_MAPPING",[Bp]:"CUSTOM_TONE_MAPPING"};function c1(e,t,r,a,i,s){let n=new la(t,r,{type:e,depthBuffer:i,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new qr;u.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let h=new Ty({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(u,h),p=new Om(-1,1,1,-1,0,1),v=null,y=null,g=!1,m,x=null,S=[],w=!1,T=performance.now();this.setSize=function(E,f){n.setSize(E,f),o!==null&&o.setSize(E,f),l!==null&&l.setSize(E,f);for(let M=0;M<S.length;M++){let C=S[M];C.setSize&&C.setSize(E,f)}},this.setEffects=function(E){S=E,w=S.length>0&&S[0].isRenderPass===!0;let f=n.width,M=n.height;S.length>0&&o===null&&(o=new la(f,M,{type:da,depthBuffer:!1,stencilBuffer:!1}),l=new la(f,M,{type:da,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&S.some(I=>I.needsDepthTexture===!0);C!==(n.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ns(f,M),s===!0&&(c.format=Ca,c.type=Ps)),n.dispose(),n.depthTexture=C?c:null,n.resolveDepthBuffer=C,n.storeMultisampledDepthBuffer=C);for(let I=0;I<S.length;I++){let N=S[I];N.setSize&&N.setSize(f,M),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(E,f){if(g||E.toneMapping===Na&&S.length===0)return!1;if(x=f,f!==null){let M=f.width,C=f.height;(n.width!==M||n.height!==C)&&this.setSize(M,C)}return w===!1&&E.setRenderTarget(n),m=E.toneMapping,E.toneMapping=Na,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=m,g=!0;let f=performance.now(),M=(f-T)/1e3;T=f;let C=n,I=o;for(let N=0;N<S.length;N++){let B=S[N];B.enabled!==!1&&(B.render(E,I,C,M),B.needsSwap!==!1&&(C=I,I=I===o?l:o))}if(v!==E.outputColorSpace||y!==E.toneMapping){v=E.outputColorSpace,y=E.toneMapping,h.defines={},lt.getTransfer(v)===bt&&(h.defines.SRGB_TRANSFER="");let N=l1[y];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(x),E.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Wm=new Nr,jm=new Ns(1,1),qm=new dm(1),Xm=new em,Ym=new w0,Zm=new cm,yp=[],bp=[],_p=new Float32Array(16),xp=new Float32Array(9),Sp=new Float32Array(4);function $s(e,t,r){let a=e[0];if(a<=0||a>0)return e;let i=t*r,s=yp[i];if(s===void 0&&(s=new Float32Array(i),yp[i]=s),t!==0){a.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=r,e[n].toArray(s,o)}return s}function Ht(e,t){if(e.length!==t.length)return!1;for(let r=0,a=e.length;r<a;r++)if(e[r]!==t[r])return!1;return!0}function Wt(e,t){for(let r=0,a=t.length;r<a;r++)e[r]=t[r]}function cl(e,t){let r=bp[t];r===void 0&&(r=new Int32Array(t),bp[t]=r);for(let a=0;a!==t;++a)r[a]=e.allocateTextureUnit();return r}function d1(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function u1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ht(r,t))return;e.uniform2fv(this.addr,t),Wt(r,t)}}function h1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Ht(r,t))return;e.uniform3fv(this.addr,t),Wt(r,t)}}function p1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ht(r,t))return;e.uniform4fv(this.addr,t),Wt(r,t)}}function m1(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(Ht(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(r,t)}else{if(Ht(r,a))return;Sp.set(a),e.uniformMatrix2fv(this.addr,!1,Sp),Wt(r,a)}}function f1(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(Ht(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(r,t)}else{if(Ht(r,a))return;xp.set(a),e.uniformMatrix3fv(this.addr,!1,xp),Wt(r,a)}}function g1(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(Ht(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(r,t)}else{if(Ht(r,a))return;_p.set(a),e.uniformMatrix4fv(this.addr,!1,_p),Wt(r,a)}}function v1(e,t){let r=this.cache;t=Number(t),r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function y1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ht(r,t))return;e.uniform2iv(this.addr,t),Wt(r,t)}}function b1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ht(r,t))return;e.uniform3iv(this.addr,t),Wt(r,t)}}function _1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ht(r,t))return;e.uniform4iv(this.addr,t),Wt(r,t)}}function x1(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function S1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ht(r,t))return;e.uniform2uiv(this.addr,t),Wt(r,t)}}function w1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ht(r,t))return;e.uniform3uiv(this.addr,t),Wt(r,t)}}function M1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ht(r,t))return;e.uniform4uiv(this.addr,t),Wt(r,t)}}function dl(e){return e.version===0&&(e.compareFunction=Kp,e.needsUpdate=!0),e}function E1(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i);let s;this.type===e.SAMPLER_2D_SHADOW?s=dl(jm):s=Wm,r.setTexture2D(t||s,i)}function T1(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i),r.setTexture3D(t||Ym,i)}function A1(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=dl(qm):s=Zm,r.setTextureCube(t||s,i)}function R1(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i),r.setTexture2DArray(t||Xm,i)}function C1(e){switch(e){case 5126:return d1;case 35664:return u1;case 35665:return h1;case 35666:return p1;case 35674:return m1;case 35675:return f1;case 35676:return g1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return _1;case 5125:return x1;case 36294:return S1;case 36295:return w1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}function P1(e,t){e.uniform1fv(this.addr,t)}function L1(e,t){let r=$s(t,this.size,2);e.uniform2fv(this.addr,r)}function N1(e,t){let r=$s(t,this.size,3);e.uniform3fv(this.addr,r)}function k1(e,t){let r=$s(t,this.size,4);e.uniform4fv(this.addr,r)}function D1(e,t){let r=$s(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function I1(e,t){let r=$s(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function O1(e,t){let r=$s(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function U1(e,t){e.uniform1iv(this.addr,t)}function F1(e,t){e.uniform2iv(this.addr,t)}function $1(e,t){e.uniform3iv(this.addr,t)}function B1(e,t){e.uniform4iv(this.addr,t)}function z1(e,t){e.uniform1uiv(this.addr,t)}function V1(e,t){e.uniform2uiv(this.addr,t)}function G1(e,t){e.uniform3uiv(this.addr,t)}function H1(e,t){e.uniform4uiv(this.addr,t)}function W1(e,t,r){let a=this.cache,i=t.length,s=cl(r,i);Ht(a,s)||(e.uniform1iv(this.addr,s),Wt(a,s));let n;this.type===e.SAMPLER_2D_SHADOW?n=dl(jm):n=Wm;for(let o=0;o!==i;++o)r.setTexture2D(t[o]||n,s[o])}function j1(e,t,r){let a=this.cache,i=t.length,s=cl(r,i);Ht(a,s)||(e.uniform1iv(this.addr,s),Wt(a,s));for(let n=0;n!==i;++n)r.setTexture3D(t[n]||Ym,s[n])}function q1(e,t,r){let a=this.cache,i=t.length,s=cl(r,i);Ht(a,s)||(e.uniform1iv(this.addr,s),Wt(a,s));let n;this.type===e.SAMPLER_CUBE_SHADOW?n=dl(qm):n=Zm;for(let o=0;o!==i;++o)r.setTextureCube(t[o]||n,s[o])}function X1(e,t,r){let a=this.cache,i=t.length,s=cl(r,i);Ht(a,s)||(e.uniform1iv(this.addr,s),Wt(a,s));for(let n=0;n!==i;++n)r.setTexture2DArray(t[n]||Xm,s[n])}function Y1(e){switch(e){case 5126:return P1;case 35664:return L1;case 35665:return N1;case 35666:return k1;case 35674:return D1;case 35675:return I1;case 35676:return O1;case 5124:case 35670:return U1;case 35667:case 35671:return F1;case 35668:case 35672:return $1;case 35669:case 35673:return B1;case 5125:return z1;case 36294:return V1;case 36295:return G1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return X1}}var Z1=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},J1=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y1(t.type)}},K1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let a=this.seq;for(let i=0,s=a.length;i!==s;++i){let n=a[i];n.setValue(e,t[n.id],r)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function wp(e,t){e.seq.push(t),e.map[t.id]=t}function Q1(e,t,r){let a=e.name,i=a.length;for(Ic.lastIndex=0;;){let s=Ic.exec(a),n=Ic.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&n+2===i){wp(r,c===void 0?new Z1(o,e,t):new J1(o,e,t));break}else{let u=r.map[o];u===void 0&&(u=new K1(o),wp(r,u)),r=u}}}var Yo=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let n=e.getActiveUniform(t,s),o=e.getUniformLocation(t,n.name);Q1(n,o,this)}let a=[],i=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):i.push(s);a.length>0&&(this.seq=a.concat(i))}setValue(e,t,r,a){let i=this.map[t];i!==void 0&&i.setValue(e,r,a)}setOptional(e,t,r){let a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let i=0,s=t.length;i!==s;++i){let n=t[i],o=r[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,a)}}static seqWithValue(e,t){let r=[];for(let a=0,i=e.length;a!==i;++a){let s=e[a];s.id in t&&r.push(s)}return r}};function Mp(e,t,r){let a=e.createShader(t);return e.shaderSource(a,r),e.compileShader(a),a}var eS=37297,tS=0;function rS(e,t){let r=e.split(`
`),a=[],i=Math.max(t-6,0),s=Math.min(t+6,r.length);for(let n=i;n<s;n++){let o=n+1;a.push(`${o===t?">":" "} ${o}: ${r[n]}`)}return a.join(`
`)}var Ep=new Ye;function aS(e){lt._getMatrix(Ep,lt.workingColorSpace,e);let t=`mat3( ${Ep.elements.map(r=>r.toFixed(4))} )`;switch(lt.getTransfer(e)){case tl:return[t,"LinearTransferOETF"];case bt:return[t,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Tp(e,t,r){let a=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let n=parseInt(s[1]);return r.toUpperCase()+`

`+i+`

`+rS(e.getShaderSource(t),n)}else return i}function iS(e,t){let r=aS(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sS={[Up]:"Linear",[Fp]:"Reinhard",[$p]:"Cineon",[sl]:"ACESFilmic",[zp]:"AgX",[Vp]:"Neutral",[Bp]:"Custom"};function nS(e,t){let r=sS[t];return r===void 0?(We("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Bo=new O;function oS(){lt.getLuminanceCoefficients(Bo);let e=Bo.x.toFixed(4),t=Bo.y.toFixed(4),r=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lS(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function cS(e){let t=[];for(let r in e){let a=e[r];a!==!1&&t.push("#define "+r+" "+a)}return t.join(`
`)}function dS(e,t){let r={},a=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<a;i++){let s=e.getActiveAttrib(t,i),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),r[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return r}function fn(e){return e!==""}function Ap(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(e){return e.replace(uS,hS)}function hS(e,t){let r=tt[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pd(r)}var pS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(e){return e.replace(pS,mS)}function mS(e,t,r,a){let i="";for(let s=parseInt(t);s<parseInt(r);s++)i+=a.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Pp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var fS={[zo]:"SHADOWMAP_TYPE_PCF",[pn]:"SHADOWMAP_TYPE_VSM"};function gS(e){return fS[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vS={[Ni]:"ENVMAP_MODE_REFRACTION"};function yS(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":vS[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bS={[Nd]:"ENVMAP_BLENDING_MULTIPLY",[Jv]:"ENVMAP_BLENDING_MIX",[Kv]:"ENVMAP_BLENDING_ADD"};function _S(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bS[e.combine]||"ENVMAP_BLENDING_NONE"}function xS(e,t,r,a){let i=e.getContext(),s=r.defines,n=r.vertexShader,o=r.fragmentShader,l=gS(r),c=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yS(r),h=_S(r),d=lS(r),p=cS(s),v=i.createProgram(),y,g,m=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(y=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(fn).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(fn).join(`
`),g.length>0&&(g+=`
`)):(y=[Pp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+u:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),g=[Pp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.envMap?"#define "+u:"",r.envMap?"#define "+h:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Na?"#define TONE_MAPPING":"",r.toneMapping!==Na?tt.tonemapping_pars_fragment:"",r.toneMapping!==Na?nS("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,iS("linearToOutputTexel",r.outputColorSpace),oS(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(fn).join(`
`)),n=Pd(n),n=Ap(n,r),n=Rp(n,r),o=Pd(o),o=Ap(o,r),o=Rp(o,r),n=Cp(n),o=Cp(o),r.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",r.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+y+n,S=m+g+o,w=Mp(i,i.VERTEX_SHADER,x),T=Mp(i,i.FRAGMENT_SHADER,S);i.attachShader(v,w),i.attachShader(v,T),r.index0AttributeName!==void 0?i.bindAttribLocation(v,0,r.index0AttributeName):r.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(I){if(e.debug.checkShaderErrors){let N=i.getProgramInfoLog(v)||"",B=i.getShaderInfoLog(w)||"",P=i.getShaderInfoLog(T)||"",U=N.trim(),$=B.trim(),X=P.trim(),z=!0,J=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,v,w,T);else{let j=Tp(i,w,"vertex"),q=Tp(i,T,"fragment");Ve("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+j+`
`+q)}else U!==""?We("WebGLProgram: Program Info Log:",U):($===""||X==="")&&(J=!1);J&&(I.diagnostics={runnable:z,programLog:U,vertexShader:{log:$,prefix:y},fragmentShader:{log:X,prefix:g}})}i.deleteShader(w),i.deleteShader(T),f=new Yo(i,v),M=dS(i,v)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(v,eS)),C},this.destroy=function(){a.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=tS++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}var SS=0,wS=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new MS(e),t.set(e,r)),r}},MS=class{constructor(e){this.id=SS++,this.code=e,this.usedTimes=0}};function ES(e){return e===ki||e===Zo||e===Jo}function TS(e,t,r,a,i,s){let n=new Vd,o=new wS,l=new Set,c=[],u=new Map,h=a.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function v(f,M,C,I,N,B){let P=I.fog,U=N.geometry,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=t.get(f.envMap||$,X),J=d[f.type],j=a.precision;f.precision!==null&&(j=a.getMaxPrecision(f.precision),j!==f.precision&&We("WebGLProgram.getParameters:",f.precision,"not supported, using",j,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,xe=q!==void 0?q.length:0,Ee=0;U.morphAttributes.position!==void 0&&(Ee=1),U.morphAttributes.normal!==void 0&&(Ee=2),U.morphAttributes.color!==void 0&&(Ee=3);let Z,ae,Te,Ie;if(J){let _e=na[J];Z=_e.vertexShader,ae=_e.fragmentShader}else{Z=f.vertexShader,ae=f.fragmentShader;let _e=o.getVertexShaderStage(f),dt=o.getFragmentShaderStage(f);o.update(f,_e,dt),Te=_e.id,Ie=dt.id}let Oe=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),Xe=N.isInstancedMesh===!0,ct=N.isBatchedMesh===!0,Ce=!!f.map,xt=!!f.matcap,se=!!z,de=se&&z.isPMREMTexture===!0,ne=!!f.aoMap,Se=!!f.lightMap,Ae=!!f.bumpMap&&f.wireframe===!1,Ne=!!f.normalMap,Ue=!!f.displacementMap,it=!!f.emissiveMap,st=!!f.metalnessMap,ft=!!f.roughnessMap,k=f.anisotropy>0,Yt=f.clearcoat>0,Ze=f.diffuseRoughness>0,Ot=f.dispersion>0,ue=f.retroreflectivity>0,yt=f.iridescence>0,ze=f.sheen>0,je=f.transmission>0,Vt=k&&!!f.anisotropyMap,A=Yt&&!!f.clearcoatMap,b=Yt&&!!f.clearcoatNormalMap,G=Yt&&!!f.clearcoatRoughnessMap,ee=Ze&&!!f.diffuseRoughnessMap,Y=yt&&!!f.iridescenceMap,pe=yt&&!!f.iridescenceThicknessMap,he=ze&&!!f.sheenColorMap,D=ze&&!!f.sheenRoughnessMap,te=!!f.specularMap,be=!!f.specularColorMap,Fe=!!f.specularIntensityMap,R=je&&!!f.transmissionMap,re=je&&!!f.thicknessMap,K=!!f.gradientMap,ce=!!f.alphaMap,we=f.alphaTest>0,ye=!!f.alphaHash,Q=!!f.extensions,$e=Na;f.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&($e=e.toneMapping);let nt=de?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:J,shaderType:f.type,shaderName:f.name,vertexShader:Z,fragmentShader:ae,defines:f.defines,customVertexShaderID:Te,customFragmentShaderID:Ie,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:j,batching:ct,batchingColor:ct&&N._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&N.instanceColor!==null,instancingMorph:Xe&&N.morphTexture!==null,outputColorSpace:Oe===null?e.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ce,matcap:xt,envMap:se,envMapMode:se&&z.mapping,envMapPMREM:de,envMapMaxLod:de?nt.length-1:null,envMapSize:de?nt[0].width:null,aoMap:ne,lightMap:Se,bumpMap:Ae,normalMap:Ne,displacementMap:Ue,emissiveMap:it,normalMapObjectSpace:Ne&&f.normalMapType===t0,normalMapTangentSpace:Ne&&f.normalMapType===Qo,packedNormalMap:Ne&&f.normalMapType===Qo&&ES(f.normalMap.format),metalnessMap:st,roughnessMap:ft,anisotropy:k,anisotropyMap:Vt,clearcoat:Yt,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Ze,diffuseRoughnessMap:ee,dispersion:Ot,retroreflection:ue,iridescence:yt,iridescenceMap:Y,iridescenceThicknessMap:pe,sheen:ze,sheenColorMap:he,sheenRoughnessMap:D,specularMap:te,specularColorMap:be,specularIntensityMap:Fe,transmission:je,transmissionMap:R,thicknessMap:re,gradientMap:K,opaque:f.transparent===!1&&f.blending===gn&&f.alphaToCoverage===!1,alphaMap:ce,alphaTest:we,alphaHash:ye,combine:f.combine,mapUv:Ce&&p(f.map.channel),aoMapUv:ne&&p(f.aoMap.channel),lightMapUv:Se&&p(f.lightMap.channel),bumpMapUv:Ae&&p(f.bumpMap.channel),normalMapUv:Ne&&p(f.normalMap.channel),displacementMapUv:Ue&&p(f.displacementMap.channel),emissiveMapUv:it&&p(f.emissiveMap.channel),metalnessMapUv:st&&p(f.metalnessMap.channel),roughnessMapUv:ft&&p(f.roughnessMap.channel),anisotropyMapUv:Vt&&p(f.anisotropyMap.channel),clearcoatMapUv:A&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:D&&p(f.sheenRoughnessMap.channel),specularMapUv:te&&p(f.specularMap.channel),specularColorMapUv:be&&p(f.specularColorMap.channel),specularIntensityMapUv:Fe&&p(f.specularIntensityMap.channel),transmissionMapUv:R&&p(f.transmissionMap.channel),thicknessMapUv:re&&p(f.thicknessMap.channel),alphaMapUv:ce&&p(f.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ne||k),vertexNormals:!!U.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(Ce||ce),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||U.attributes.normal===void 0&&Ne===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ce&&f.map.isVideoTexture===!0&&lt.getTransfer(f.map.colorSpace)===bt,decodeVideoTextureEmissive:it&&f.emissiveMap.isVideoTexture===!0&&lt.getTransfer(f.emissiveMap.colorSpace)===bt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gr,flipSided:f.side===mr,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Q&&f.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&f.extensions.multiDraw===!0||ct)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function y(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)M.push(C),M.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(g(M,f),m(M,f)),M.push(f.customProgramCacheKey),M.join()}function g(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function m(f,M){n.disableAll(),M.instancing&&n.enable(0),M.instancingColor&&n.enable(1),M.instancingMorph&&n.enable(2),M.matcap&&n.enable(3),M.envMap&&n.enable(4),M.normalMapObjectSpace&&n.enable(5),M.normalMapTangentSpace&&n.enable(6),M.clearcoat&&n.enable(7),M.iridescence&&n.enable(8),M.alphaTest&&n.enable(9),M.vertexColors&&n.enable(10),M.vertexAlphas&&n.enable(11),M.vertexUv1s&&n.enable(12),M.vertexUv2s&&n.enable(13),M.vertexUv3s&&n.enable(14),M.vertexTangents&&n.enable(15),M.anisotropy&&n.enable(16),M.alphaHash&&n.enable(17),M.batching&&n.enable(18),M.dispersion&&n.enable(19),M.retroreflection&&n.enable(24),M.diffuseRoughness&&n.enable(25),M.batchingColor&&n.enable(20),M.gradientMap&&n.enable(21),M.packedNormalMap&&n.enable(22),M.vertexNormals&&n.enable(23),f.push(n.mask),n.disableAll(),M.fog&&n.enable(0),M.useFog&&n.enable(1),M.flatShading&&n.enable(2),M.logarithmicDepthBuffer&&n.enable(3),M.reversedDepthBuffer&&n.enable(4),M.skinning&&n.enable(5),M.morphTargets&&n.enable(6),M.morphNormals&&n.enable(7),M.morphColors&&n.enable(8),M.premultipliedAlpha&&n.enable(9),M.shadowMapEnabled&&n.enable(10),M.doubleSided&&n.enable(11),M.flipSided&&n.enable(12),M.useDepthPacking&&n.enable(13),M.dithering&&n.enable(14),M.transmission&&n.enable(15),M.sheen&&n.enable(16),M.opaque&&n.enable(17),M.pointsUvs&&n.enable(18),M.decodeVideoTexture&&n.enable(19),M.decodeVideoTextureEmissive&&n.enable(20),M.alphaToCoverage&&n.enable(21),M.numLightProbeGrids>0&&n.enable(22),M.hasPositionAttribute&&n.enable(23),f.push(n.mask)}function x(f){let M=d[f.type],C;if(M){let I=na[M];C=wy.clone(I.uniforms)}else C=f.uniforms;return C}function S(f,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new xS(e,M,f,i),c.push(C),u.set(M,C)),C}function w(f){if(--f.usedTimes===0){let M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:x,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:E}}function AS(){let e=new WeakMap;function t(n){return e.has(n)}function r(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function a(n){e.delete(n)}function i(n,o,l){e.get(n)[o]=l}function s(){e=new WeakMap}return{has:t,get:r,remove:a,update:i,dispose:s}}function RS(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Lp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Np(){let e=[],t=0,r=[],a=[],i=[];function s(){t=0,r.length=0,a.length=0,i.length=0}function n(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,v,y,g,m){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:v,materialVariant:n(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},e[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=v,x.materialVariant=n(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function l(d,p,v,y,g,m,x){x.reversedDepth===!0&&(g=-g);let S=o(d,p,v,y,g,m);v.transmission>0?a.push(S):v.transparent===!0?i.push(S):r.push(S)}function c(d,p,v,y,g,m){let x=o(d,p,v,y,g,m);v.transmission>0?a.unshift(x):v.transparent===!0?i.unshift(x):r.unshift(x)}function u(d,p){r.length>1&&r.sort(d||RS),a.length>1&&a.sort(p||Lp),i.length>1&&i.sort(p||Lp)}function h(){for(let d=t,p=e.length;d<p;d++){let v=e[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:r,transmissive:a,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function CS(){let e=new WeakMap;function t(a,i){let s=e.get(a),n;return s===void 0?(n=new Np,e.set(a,[n])):i>=s.length?(n=new Np,s.push(n)):n=s[i],n}function r(){e=new WeakMap}return{get:t,dispose:r}}function PS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new O,color:new at};break;case"SpotLight":r={position:new O,direction:new O,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new O,color:new at,distance:0,decay:0};break;case"HemisphereLight":r={direction:new O,skyColor:new at,groundColor:new at};break;case"RectAreaLight":r={color:new at,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=r,r}}}function LS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var NS=0;function kS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function DS(e){let t=new PS,r=LS(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new O,s=new _t,n=new _t;function o(c){let u=0,h=0,d=0,p=0,v=0,y=0,g=0,m=0,x=0,S=0,w=0,T=0,E=0,f=0,M=0,C=0;c.sort(kS);for(let N=0,B=c.length;N<B;N++){let P=c[N],U=P.color,$=P.intensity,X=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ki?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*$,h+=U.g*$,d+=U.b*$;else if(P.isSunLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,q=r.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),a.sunShadow[v]=q,a.sunShadowMap[v]=z;let xe=j.getViewportCount();for(let Ee=0;Ee<xe;Ee++)a.sunShadowMatrix[y+Ee]=j.getMatrix(Ee),a.sunShadowCascade[y+Ee]=j._cascadeData[Ee];y+=xe,v++}a.sun[p]=J,p++}else if(P.isDirectionalLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,q=r.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,a.directionalShadow[g]=q,a.directionalShadowMap[g]=z,a.directionalShadowMatrix[g]=P.shadow.matrix,T++}a.directional[g]=J,g++}else if(P.isSpotLight){let J=t.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(U).multiplyScalar($),J.distance=X,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,a.spot[x]=J;let j=P.shadow;if(P.map&&(a.spotLightMap[M]=P.map,M++,j.updateMatrices(P),P.castShadow&&C++),a.spotLightMatrix[x]=j.matrix,P.castShadow){let q=r.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,a.spotShadow[x]=q,a.spotShadowMap[x]=z,f++}x++}else if(P.isRectAreaLight){let J=t.get(P);J.color.copy(U).multiplyScalar($),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),a.rectArea[S]=J,S++}else if(P.isPointLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let j=P.shadow,q=r.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,a.pointShadow[m]=q,a.pointShadowMap[m]=z,a.pointShadowMatrix[m]=P.shadow.matrix,E++}a.point[m]=J,m++}else if(P.isHemisphereLight){let J=t.get(P);J.skyColor.copy(P.color).multiplyScalar($),J.groundColor.copy(P.groundColor).multiplyScalar($),a.hemi[w]=J,w++}}S>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ve.LTC_FLOAT_1,a.rectAreaLTC2=ve.LTC_FLOAT_2):(a.rectAreaLTC1=ve.LTC_HALF_1,a.rectAreaLTC2=ve.LTC_HALF_2)),a.ambient[0]=u,a.ambient[1]=h,a.ambient[2]=d;let I=a.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==w||I.numSunShadows!==v||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==f||I.numSpotMaps!==M)&&(a.sun.length=p,a.directional.length=g,a.spot.length=x,a.rectArea.length=S,a.point.length=m,a.hemi.length=w,a.sunShadow.length=v,a.sunShadowMap.length=v,a.sunShadowMatrix.length=y,a.sunShadowCascade.length=y,a.directionalShadow.length=T,a.directionalShadowMap.length=T,a.directionalShadowMatrix.length=T,a.pointShadow.length=E,a.pointShadowMap.length=E,a.pointShadowMatrix.length=E,a.spotShadow.length=f,a.spotShadowMap.length=f,a.spotLightMatrix.length=f+M-C,a.spotLightMap.length=M,a.numSpotLightShadowsWithMaps=C,I.sunLength=p,I.directionalLength=g,I.pointLength=m,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=w,I.numSunShadows=v,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=f,I.numSpotMaps=M,a.version=NS++)}function l(c,u){let h=0,d=0,p=0,v=0,y=0,g=0,m=u.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let w=c[x];if(w.isSunLight){let T=a.sun[h];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),h++}else if(w.isDirectionalLight){let T=a.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),d++}else if(w.isSpotLight){let T=a.spot[v];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),v++}else if(w.isRectAreaLight){let T=a.rectArea[y];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),n.identity(),s.copy(w.matrixWorld),s.premultiply(m),n.extractRotation(s),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(n),T.halfHeight.applyMatrix4(n),y++}else if(w.isPointLight){let T=a.point[p];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let T=a.hemi[g];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:a}}function kp(e){let t=new DS(e),r=[],a=[],i=[];function s(h){u.camera=h,r.length=0,a.length=0,i.length=0}function n(h){h.isLightProbeGrid?i.push(h):r.push(h)}function o(h){a.push(h)}function l(){t.setup(r),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(r,h)}let u={lightsArray:r,shadowsArray:a,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:n,pushShadow:o}}function IS(e){let t=new WeakMap;function r(i,s=0){let n=t.get(i),o;return n===void 0?(o=new kp(e),t.set(i,[o])):s>=n.length?(o=new kp(e),n.push(o)):o=n[s],o}function a(){t=new WeakMap}return{get:r,dispose:a}}var OS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,US=`uniform sampler2D shadow_pass;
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
}`,FS=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],$S=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Dp=new _t,un=new O,Oc=new O;function BS(e,t,r){let a=new Sn,i=new ie,s=new ie,n=new Ct,o=new Ry,l=new Cy,c={},u=r.maxTextureSize,h={[Li]:mr,[mr]:Li,[Gr]:Gr},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:OS,fragmentShader:US}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new qr;v.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Bt(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let m=this.type;this.render=function(E,f,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Nv&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let C=e.getRenderTarget(),I=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Ss),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=m!==this.type;P&&f.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach($=>$.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,$=E.length;U<$;U++){let X=E[U],z=X.shadow;if(z===void 0){We("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let J=z.getFrameExtents();i.multiply(J),s.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/J.x),i.x=s.x*J.x,z.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/J.y),i.y=s.y*J.y,z.mapSize.y=s.y));let j=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=j,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===pn){if(X.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new la(i.x,i.y,{format:ki,type:da,minFilter:gr,magFilter:gr,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new Ns(i.x,i.y,Lr),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Da,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It}else X.isPointLight?(z.map=new Jd(i.x),z.map.depthTexture=new dm(i.x,ca)):(z.map=new la(i.x,i.y),z.map.depthTexture=new Ns(i.x,i.y,ca)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Da,this.type===zo?(z.map.depthTexture.compareFunction=j?Jp:Zp,z.map.depthTexture.minFilter=gr,z.map.depthTexture.magFilter=gr):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,M);let xe=z.camera.layers.mask&4294967294?z.camera.layers:M.layers;for(let Ee=0;Ee<q;Ee++){let Z=z.getCamera(Ee);if(X.isPointLight){let ae=z.camera,Te=z.matrix,Ie=X.distance||ae.far;Ie!==ae.far&&(ae.far=Ie,ae.updateProjectionMatrix()),un.setFromMatrixPosition(X.matrixWorld),ae.position.copy(un),Oc.copy(ae.position),Oc.add(FS[Ee]),ae.up.copy($S[Ee]),ae.lookAt(Oc),ae.updateMatrixWorld(),Te.makeTranslation(-un.x,-un.y,-un.z),Dp.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Dp,ae.coordinateSystem,ae.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Ee),e.clear();else{Ee===0&&(e.setRenderTarget(z.map),e.clear());let ae=z.getViewport(Ee);n.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),B.viewport(n)}a=z.getFrustum(Ee),w(f,M,Z,X,xe,this.type)}z.isPointLightShadow!==!0&&this.type===pn&&x(z,M),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(C,I,N)};function x(E,f){let M=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new la(i.x,i.y,{format:ki,type:da}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(f,null,M,d,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(f,null,M,p,y,null)}function S(E,f,M,C){let I=null,N=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)I=N;else if(I=M.isPointLight===!0?l:o,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let B=I.uuid,P=f.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let $=U[P];$===void 0&&($=I.clone(),U[P]=$,f.addEventListener("dispose",T)),I=$}if(I.visible=f.visible,I.wireframe=f.wireframe,C===pn?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:h[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=e.properties.get(I);B.light=M}return I}function w(E,f,M,C,I,N){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===pn)&&(!E.frustumCulled||E.intersectsFrustum(a))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=t.update(E),U=E.material;if(Array.isArray(U)){let $=P.groups;for(let X=0,z=$.length;X<z;X++){let J=$[X],j=U[J.materialIndex];if(j&&j.visible){let q=S(E,j,C,N);E.onBeforeShadow(e,E,f,M,P,q,J),e.renderBufferDirect(M,null,P,q,E,J),E.onAfterShadow(e,E,f,M,P,q,J)}}}else if(U.visible){let $=S(E,U,C,N);E.onBeforeShadow(e,E,f,M,P,$,null),e.renderBufferDirect(M,null,P,$,E,null),E.onAfterShadow(e,E,f,M,P,$,null)}}let B=E.children;for(let P=0,U=B.length;P<U;P++)w(B[P],f,M,C,I,N)}function T(E){E.target.removeEventListener("dispose",T);for(let f in c){let M=c[f],C=E.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}function zS(e,t){function r(){let R=!1,re=new Ct,K=null,ce=new Ct(0,0,0,0);return{setMask:function(we){K!==we&&!R&&(e.colorMask(we,we,we,we),K=we)},setLocked:function(we){R=we},setClear:function(we,ye,Q,$e,nt){nt===!0&&(we*=$e,ye*=$e,Q*=$e),re.set(we,ye,Q,$e),ce.equals(re)===!1&&(e.clearColor(we,ye,Q,$e),ce.copy(re))},reset:function(){R=!1,K=null,ce.set(-1,0,0,0)}}}function a(){let R=!1,re=!1,K=null,ce=null,we=null;return{setReversed:function(ye){if(re!==ye){let Q=t.get("EXT_clip_control");ye?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),re=ye;let $e=we;we=null,this.setClear($e)}},getReversed:function(){return re},setTest:function(ye){ye?oe(e.DEPTH_TEST):Xe(e.DEPTH_TEST)},setMask:function(ye){K!==ye&&!R&&(e.depthMask(ye),K=ye)},setFunc:function(ye){if(re&&(ye=m0[ye]),ce!==ye){switch(ye){case Uc:e.depthFunc(e.NEVER);break;case Fc:e.depthFunc(e.ALWAYS);break;case $c:e.depthFunc(e.LESS);break;case bn:e.depthFunc(e.LEQUAL);break;case Bc:e.depthFunc(e.EQUAL);break;case zc:e.depthFunc(e.GEQUAL);break;case Vc:e.depthFunc(e.GREATER);break;case Gc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=ye}},setLocked:function(ye){R=ye},setClear:function(ye){we!==ye&&(we=ye,re&&(ye=1-ye),e.clearDepth(ye))},reset:function(){R=!1,K=null,ce=null,we=null,re=!1}}}function i(){let R=!1,re=null,K=null,ce=null,we=null,ye=null,Q=null,$e=null,nt=null;return{setTest:function(Be){R||(Be?oe(e.STENCIL_TEST):Xe(e.STENCIL_TEST))},setMask:function(Be){re!==Be&&!R&&(e.stencilMask(Be),re=Be)},setFunc:function(Be,_e,dt){(K!==Be||ce!==_e||we!==dt)&&(e.stencilFunc(Be,_e,dt),K=Be,ce=_e,we=dt)},setOp:function(Be,_e,dt){(ye!==Be||Q!==_e||$e!==dt)&&(e.stencilOp(Be,_e,dt),ye=Be,Q=_e,$e=dt)},setLocked:function(Be){R=Be},setClear:function(Be){nt!==Be&&(e.clearStencil(Be),nt=Be)},reset:function(){R=!1,re=null,K=null,ce=null,we=null,ye=null,Q=null,$e=null,nt=null}}}let s=new r,n=new a,o=new i,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,v=[],y=null,g=!1,m=null,x=null,S=null,w=null,T=null,E=null,f=null,M=new at(0,0,0),C=0,I=!1,N=null,B=null,P=null,U=null,$=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=J>=2);let q=null,xe={},Ee=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ae=new Ct().fromArray(Ee),Te=new Ct().fromArray(Z);function Ie(R,re,K,ce){let we=new Uint8Array(4),ye=e.createTexture();e.bindTexture(R,ye),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Q=0;Q<K;Q++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(re,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,we):e.texImage2D(re+Q,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,we);return ye}let Oe={};Oe[e.TEXTURE_2D]=Ie(e.TEXTURE_2D,e.TEXTURE_2D,1),Oe[e.TEXTURE_CUBE_MAP]=Ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[e.TEXTURE_2D_ARRAY]=Ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Oe[e.TEXTURE_3D]=Ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),o.setClear(0),oe(e.DEPTH_TEST),n.setFunc(bn),Ne(!1),Ue(yh),oe(e.CULL_FACE),Se(Ss);function oe(R){u[R]!==!0&&(e.enable(R),u[R]=!0)}function Xe(R){u[R]!==!1&&(e.disable(R),u[R]=!1)}function ct(R,re){return R===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===re&&d[e.READ_FRAMEBUFFER]===re?!1:(e.bindFramebuffer(e.FRAMEBUFFER,re),d[e.DRAW_FRAMEBUFFER]=re,d[e.READ_FRAMEBUFFER]=re,!0):d[R]===re?!1:(e.bindFramebuffer(R,re),d[R]=re,!0)}function Ce(R){return R===e.FRAMEBUFFER&&(R=e.DRAW_FRAMEBUFFER),d[R]||null}function xt(R,re){let K=v,ce=!1;if(R){K=p.get(re),K===void 0&&(K=[],p.set(re,K));let we=R.textures;if(K.length!==we.length||K[0]!==e.COLOR_ATTACHMENT0){for(let ye=0,Q=we.length;ye<Q;ye++)K[ye]=e.COLOR_ATTACHMENT0+ye;K.length=we.length,ce=!0}}else K[0]!==e.BACK&&(K[0]=e.BACK,ce=!0);ce&&e.drawBuffers(K)}function se(R){return y!==R?(e.useProgram(R),y=R,!0):!1}let de={[bs]:e.FUNC_ADD,[Dv]:e.FUNC_SUBTRACT,[Iv]:e.FUNC_REVERSE_SUBTRACT};de[Ov]=e.MIN,de[Uv]=e.MAX;let ne={[Fv]:e.ZERO,[$v]:e.ONE,[Bv]:e.SRC_COLOR,[Ip]:e.SRC_ALPHA,[jv]:e.SRC_ALPHA_SATURATE,[Hv]:e.DST_COLOR,[Vv]:e.DST_ALPHA,[zv]:e.ONE_MINUS_SRC_COLOR,[Op]:e.ONE_MINUS_SRC_ALPHA,[Wv]:e.ONE_MINUS_DST_COLOR,[Gv]:e.ONE_MINUS_DST_ALPHA,[qv]:e.CONSTANT_COLOR,[Xv]:e.ONE_MINUS_CONSTANT_COLOR,[Yv]:e.CONSTANT_ALPHA,[Zv]:e.ONE_MINUS_CONSTANT_ALPHA};function Se(R,re,K,ce,we,ye,Q,$e,nt,Be){if(R===Ss){g===!0&&(Xe(e.BLEND),g=!1);return}if(g===!1&&(oe(e.BLEND),g=!0),R!==kv){if(R!==m||Be!==I){if((x!==bs||T!==bs)&&(e.blendEquation(e.FUNC_ADD),x=bs,T=bs),Be)switch(R){case gn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bh:e.blendFunc(e.ONE,e.ONE);break;case _h:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",R);break}else switch(R){case gn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case _h:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",R);break}S=null,w=null,E=null,f=null,M.set(0,0,0),C=0,m=R,I=Be}return}we=we||re,ye=ye||K,Q=Q||ce,(re!==x||we!==T)&&(e.blendEquationSeparate(de[re],de[we]),x=re,T=we),(K!==S||ce!==w||ye!==E||Q!==f)&&(e.blendFuncSeparate(ne[K],ne[ce],ne[ye],ne[Q]),S=K,w=ce,E=ye,f=Q),($e.equals(M)===!1||nt!==C)&&(e.blendColor($e.r,$e.g,$e.b,nt),M.copy($e),C=nt),m=R,I=!1}function Ae(R,re){R.side===Gr?Xe(e.CULL_FACE):oe(e.CULL_FACE);let K=R.side===mr;re&&(K=!K),Ne(K),R.blending===gn&&R.transparent===!1?Se(Ss):Se(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),n.setFunc(R.depthFunc),n.setTest(R.depthTest),n.setMask(R.depthWrite),s.setMask(R.colorWrite);let ce=R.stencilWrite;o.setTest(ce),ce&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),st(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(R){N!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),N=R)}function Ue(R){R!==Pv?(oe(e.CULL_FACE),R!==B&&(R===yh?e.cullFace(e.BACK):R===Lv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Xe(e.CULL_FACE),B=R}function it(R){R!==P&&(z&&e.lineWidth(R),P=R)}function st(R,re,K){R?(oe(e.POLYGON_OFFSET_FILL),(U!==re||$!==K)&&(U=re,$=K,n.getReversed()&&(re=-re,K=-K),e.polygonOffset(re,K))):Xe(e.POLYGON_OFFSET_FILL)}function ft(R){R?oe(e.SCISSOR_TEST):Xe(e.SCISSOR_TEST)}function k(R){R===void 0&&(R=e.TEXTURE0+X-1),q!==R&&(e.activeTexture(R),q=R)}function Yt(R,re,K){K===void 0&&(q===null?K=e.TEXTURE0+X-1:K=q);let ce=xe[K];ce===void 0&&(ce={type:void 0,texture:void 0},xe[K]=ce),(ce.type!==R||ce.texture!==re)&&(q!==K&&(e.activeTexture(K),q=K),e.bindTexture(R,re||Oe[R]),ce.type=R,ce.texture=re)}function Ze(){let R=xe[q];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ot(){try{e.compressedTexImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function ue(){try{e.compressedTexImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function yt(){try{e.texSubImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function ze(){try{e.texSubImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function Vt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function A(){try{e.texStorage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function b(){try{e.texStorage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function G(){try{e.texImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function ee(){try{e.texImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function Y(R){return h[R]!==void 0?h[R]:e.getParameter(R)}function pe(R,re){h[R]!==re&&(e.pixelStorei(R,re),h[R]=re)}function he(R){ae.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),ae.copy(R))}function D(R){Te.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),Te.copy(R))}function te(R,re){let K=c.get(re);K===void 0&&(K=new WeakMap,c.set(re,K));let ce=K.get(R);ce===void 0&&(ce=e.getUniformBlockIndex(re,R.name),e.uniformBlockBinding(re,ce,ce),K.set(R,ce))}function be(R,re,K){let ce=c.get(re).get(R);l[ce]!==K&&(e.bindBufferBase(e.UNIFORM_BUFFER,ce,K),l[ce]=K)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,xe={},d={},l={},p=new WeakMap,v=[],y=null,g=!1,m=null,x=null,S=null,w=null,T=null,E=null,f=null,M=new at(0,0,0),C=0,I=!1,N=null,B=null,P=null,U=null,$=null,ae.set(0,0,e.canvas.width,e.canvas.height),Te.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),o.reset()}return{buffers:{color:s,depth:n,stencil:o},enable:oe,disable:Xe,bindFramebuffer:ct,getBoundFramebuffer:Ce,drawBuffers:xt,useProgram:se,setBlending:Se,setMaterial:Ae,setFlipSided:Ne,setCullFace:Ue,setLineWidth:it,setPolygonOffset:st,setScissorTest:ft,activeTexture:k,bindTexture:Yt,unbindTexture:Ze,compressedTexImage2D:Ot,compressedTexImage3D:ue,texImage2D:G,texImage3D:ee,pixelStorei:pe,getParameter:Y,updateUBOMapping:te,uniformBlockBinding:be,texStorage2D:A,texStorage3D:b,texSubImage2D:yt,texSubImage3D:ze,compressedTexSubImage2D:je,compressedTexSubImage3D:Vt,scissor:he,viewport:D,reset:Fe}}function VS(e,t,r,a,i,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h=new Set,d,p=new WeakMap,v=new Set,y=new FinalizationRegistry(A=>v.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return g?new OffscreenCanvas(A,b):rl("canvas")}function x(A,b,G){let ee=1,Y=Vt(A);if((Y.width>G||Y.height>G)&&(ee=G/Math.max(Y.width,Y.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pe=Math.floor(ee*Y.width),he=Math.floor(ee*Y.height);d===void 0&&(d=m(pe,he));let D=b?m(pe,he):d;return D.width=pe,D.height=he,D.getContext("2d").drawImage(A,0,0,pe,he),We("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+pe+"x"+he+")."),D}else return"data"in A&&We("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function S(A){return A.type===Lr&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){e.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(A,b,G,ee,Y,pe=!1){if(A!==null){if(e[A]!==void 0)return e[A];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he;ee&&(he=t.get("EXT_texture_norm16"),he||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=b;if(b===e.RED&&(G===e.FLOAT&&(D=e.R32F),G===e.HALF_FLOAT&&(D=e.R16F),G===e.UNSIGNED_BYTE&&(D=e.R8),G===e.UNSIGNED_SHORT&&he&&(D=he.R16_EXT),G===e.SHORT&&he&&(D=he.R16_SNORM_EXT)),b===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(D=e.R8UI),G===e.UNSIGNED_SHORT&&(D=e.R16UI),G===e.UNSIGNED_INT&&(D=e.R32UI),G===e.BYTE&&(D=e.R8I),G===e.SHORT&&(D=e.R16I),G===e.INT&&(D=e.R32I)),b===e.RG&&(G===e.FLOAT&&(D=e.RG32F),G===e.HALF_FLOAT&&(D=e.RG16F),G===e.UNSIGNED_BYTE&&(D=e.RG8),G===e.UNSIGNED_SHORT&&he&&(D=he.RG16_EXT),G===e.SHORT&&he&&(D=he.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(D=e.RG8UI),G===e.UNSIGNED_SHORT&&(D=e.RG16UI),G===e.UNSIGNED_INT&&(D=e.RG32UI),G===e.BYTE&&(D=e.RG8I),G===e.SHORT&&(D=e.RG16I),G===e.INT&&(D=e.RG32I)),b===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(D=e.RGB8UI),G===e.UNSIGNED_SHORT&&(D=e.RGB16UI),G===e.UNSIGNED_INT&&(D=e.RGB32UI),G===e.BYTE&&(D=e.RGB8I),G===e.SHORT&&(D=e.RGB16I),G===e.INT&&(D=e.RGB32I)),b===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(D=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(D=e.RGBA16UI),G===e.UNSIGNED_INT&&(D=e.RGBA32UI),G===e.BYTE&&(D=e.RGBA8I),G===e.SHORT&&(D=e.RGBA16I),G===e.INT&&(D=e.RGBA32I)),b===e.RGB&&(G===e.UNSIGNED_SHORT&&he&&(D=he.RGB16_EXT),G===e.SHORT&&he&&(D=he.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(D=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(D=e.R11F_G11F_B10F)),b===e.RGBA){let te=pe?tl:lt.getTransfer(Y);G===e.FLOAT&&(D=e.RGBA32F),G===e.HALF_FLOAT&&(D=e.RGBA16F),G===e.UNSIGNED_BYTE&&(D=te===bt?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&he&&(D=he.RGBA16_EXT),G===e.SHORT&&he&&(D=he.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(D=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(D=e.RGB5_A1)}return(D===e.R16F||D===e.R32F||D===e.RG16F||D===e.RG32F||D===e.RGBA16F||D===e.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function f(A,b){let G;return A?b===null||b===ca||b===Ps?G=e.DEPTH24_STENCIL8:b===Lr?G=e.DEPTH32F_STENCIL8:b===_n&&(G=e.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ca||b===Ps?G=e.DEPTH_COMPONENT24:b===Lr?G=e.DEPTH_COMPONENT32F:b===_n&&(G=e.DEPTH_COMPONENT16),G}function M(A,b){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==It&&A.minFilter!==gr?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){let b=new WeakRef(A);a.get(A).__ref=b,v.add(b),y.register(A,b,b)}function I(A){let b=a.get(A).__ref;b!==void 0&&(v.delete(b),y.unregister(b))}function N(A){P(A.target)}function B(A){U(A.target)}function P(A){A.removeEventListener("dispose",N),I(A),X(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function U(A){A.removeEventListener("dispose",B),I(A),J(A)}function $(){for(let A of v){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):P(b))}v.clear(),h.clear()}function X(A){let b=a.get(A);if(b.__webglInit===void 0)return;let G=A.source,ee=p.get(G);if(ee){let Y=ee[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&z(A),Object.keys(ee).length===0&&p.delete(G)}a.remove(A)}function z(A){let b=a.get(A);e.deleteTexture(b.__webglTexture);let G=A.source,ee=p.get(G);delete ee[b.__cacheKey],n.memory.textures--}function J(A){let b=a.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&P(G),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let pe=0;pe<b.__webglFramebuffer[Y].length;pe++)e.deleteFramebuffer(b.__webglFramebuffer[Y][pe]);else e.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)e.deleteFramebuffer(b.__webglFramebuffer[Y]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=A.textures;for(let Y=0,pe=ee.length;Y<pe;Y++){let he=a.get(ee[Y]);he.__webglTexture&&(e.deleteTexture(he.__webglTexture),n.memory.textures--),a.remove(ee[Y])}a.remove(A)}let j=0;function q(){j=0}function xe(){return j}function Ee(A){j=A}function Z(){let A=j;return A>=i.maxTextures&&We("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,A}function ae(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Te(A,b){let G=a.get(A);if(A.isVideoTexture&&ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let ee=A.image;if(ee===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(G,A,b);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function Ie(A,b){let G=a.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Se(G,A,b);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function Oe(A,b){let G=a.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Se(G,A,b);return}r.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function oe(A,b){let G=a.get(A);if(A.version>0&&G.__version!==A.version){Ae(G,A,b);return}r.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}let Xe={[Hc]:e.REPEAT,[Pa]:e.CLAMP_TO_EDGE,[Wc]:e.MIRRORED_REPEAT},ct={[It]:e.NEAREST,[ic]:e.NEAREST_MIPMAP_NEAREST,[Sh]:e.NEAREST_MIPMAP_LINEAR,[gr]:e.LINEAR,[Qv]:e.LINEAR_MIPMAP_NEAREST,[Cs]:e.LINEAR_MIPMAP_LINEAR},Ce={[a0]:e.NEVER,[Kp]:e.ALWAYS,[i0]:e.LESS,[Zp]:e.LEQUAL,[s0]:e.EQUAL,[Jp]:e.GEQUAL,[n0]:e.GREATER,[o0]:e.NOTEQUAL};function xt(A,b){let G=b.magFilter,ee=b.minFilter;if(b.type===Lr&&b.format!==Da&&b.format!==Ca&&t.has("OES_texture_float_linear")===!1&&((G!==It||ee!==It&&ee!==ic)&&Wr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=It,ee=ee!==It&&ee!==gr&&b.mipmaps.length>0?ic:It),e.texParameteri(A,e.TEXTURE_WRAP_S,Xe[b.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,Xe[b.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,Xe[b.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,ct[G]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,ct[ee]),b.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===It||b.minFilter!==Sh&&b.minFilter!==Cs||b.type===Lr&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||a.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),a.get(b).__currentAnisotropy=b.anisotropy}}}function se(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",N),C(b));let ee=b.source,Y=p.get(ee);Y===void 0&&(Y={},p.set(ee,Y));let pe=ae(b);if(pe!==A.__cacheKey){Y[pe]===void 0&&(Y[pe]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,G=!0),Y[pe].usedTimes++;let he=Y[A.__cacheKey];he!==void 0&&(Y[A.__cacheKey].usedTimes--,he.usedTimes===0&&z(b)),A.__cacheKey=pe,A.__webglTexture=Y[pe].texture}return G}function de(A,b,G){return Math.floor(Math.floor(A/G)/b)}function ne(A,b,G,ee){let Y=A.updateRanges;if(Y.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,G,ee,b.data);else{Y.sort((be,Fe)=>be.start-Fe.start);let pe=0;for(let be=1;be<Y.length;be++){let Fe=Y[pe],R=Y[be],re=Fe.start+Fe.count,K=de(R.start,b.width,4),ce=de(Fe.start,b.width,4);R.start<=re+1&&K===ce&&de(R.start+R.count-1,b.width,4)===K?Fe.count=Math.max(Fe.count,R.start+R.count-Fe.start):(++pe,Y[pe]=R)}Y.length=pe+1;let he=r.getParameter(e.UNPACK_ROW_LENGTH),D=r.getParameter(e.UNPACK_SKIP_PIXELS),te=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let be=0,Fe=Y.length;be<Fe;be++){let R=Y[be],re=Math.floor(R.start/4),K=Math.ceil(R.count/4),ce=re%b.width,we=Math.floor(re/b.width),ye=K;r.pixelStorei(e.UNPACK_SKIP_PIXELS,ce),r.pixelStorei(e.UNPACK_SKIP_ROWS,we),r.texSubImage2D(e.TEXTURE_2D,0,ce,we,ye,1,G,ee,b.data)}A.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,he),r.pixelStorei(e.UNPACK_SKIP_PIXELS,D),r.pixelStorei(e.UNPACK_SKIP_ROWS,te)}}function Se(A,b,G){let ee=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=e.TEXTURE_3D);let Y=se(A,b),pe=b.source;r.bindTexture(ee,A.__webglTexture,e.TEXTURE0+G);let he=a.get(pe);if(pe.version!==he.__version||Y===!0){if(r.activeTexture(e.TEXTURE0+G),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let Q=lt.getPrimaries(lt.workingColorSpace),$e=b.colorSpace===Qa?null:lt.getPrimaries(b.colorSpace),nt=b.colorSpace===Qa||Q===$e?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let D=x(b.image,!1,i.maxTextureSize);D=je(b,D);let te=s.convert(b.format,b.colorSpace),be=s.convert(b.type),Fe=E(b.internalFormat,te,be,b.normalized,b.colorSpace,b.isVideoTexture);xt(ee,b);let R,re=b.mipmaps,K=b.isVideoTexture!==!0,ce=he.__version===void 0||Y===!0,we=pe.dataReady,ye=M(b,D);if(b.isDepthTexture)Fe=f(b.format===Ca,b.type),ce&&(K?r.texStorage2D(e.TEXTURE_2D,1,Fe,D.width,D.height):r.texImage2D(e.TEXTURE_2D,0,Fe,D.width,D.height,0,te,be,null));else if(b.isDataTexture)if(re.length>0){K&&ce&&r.texStorage2D(e.TEXTURE_2D,ye,Fe,re[0].width,re[0].height);for(let Q=0,$e=re.length;Q<$e;Q++)R=re[Q],K?we&&r.texSubImage2D(e.TEXTURE_2D,Q,0,0,R.width,R.height,te,be,R.data):r.texImage2D(e.TEXTURE_2D,Q,Fe,R.width,R.height,0,te,be,R.data);b.generateMipmaps=!1}else K?(ce&&r.texStorage2D(e.TEXTURE_2D,ye,Fe,D.width,D.height),we&&ne(b,D,te,be)):r.texImage2D(e.TEXTURE_2D,0,Fe,D.width,D.height,0,te,be,D.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){K&&ce&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ye,Fe,re[0].width,re[0].height,D.depth);for(let Q=0,$e=re.length;Q<$e;Q++)if(R=re[Q],b.format!==oa)if(te!==null)if(K){if(we)if(b.layerUpdates.size>0){let nt=pp(R.width,R.height,b.format,b.type);for(let Be of b.layerUpdates){let _e=R.data.subarray(Be*nt/R.data.BYTES_PER_ELEMENT,(Be+1)*nt/R.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,Be,R.width,R.height,1,te,_e)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,R.width,R.height,D.depth,te,R.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,Fe,R.width,R.height,D.depth,0,R.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?we&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,R.width,R.height,D.depth,te,be,R.data):r.texImage3D(e.TEXTURE_2D_ARRAY,Q,Fe,R.width,R.height,D.depth,0,te,be,R.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{K&&ce&&r.texStorage2D(e.TEXTURE_2D,ye,Fe,re[0].width,re[0].height);for(let Q=0,$e=re.length;Q<$e;Q++)R=re[Q],b.format!==oa?te!==null?K?we&&r.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,R.width,R.height,te,R.data):r.compressedTexImage2D(e.TEXTURE_2D,Q,Fe,R.width,R.height,0,R.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?we&&r.texSubImage2D(e.TEXTURE_2D,Q,0,0,R.width,R.height,te,be,R.data):r.texImage2D(e.TEXTURE_2D,Q,Fe,R.width,R.height,0,te,be,R.data)}else if(b.isDataArrayTexture)if(K){if(ce&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ye,Fe,D.width,D.height,D.depth),we)if(b.layerUpdates.size>0){let Q=pp(D.width,D.height,b.format,b.type);for(let $e of b.layerUpdates){let nt=D.data.subarray($e*Q/D.data.BYTES_PER_ELEMENT,($e+1)*Q/D.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$e,D.width,D.height,1,te,be,nt)}b.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,te,be,D.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Fe,D.width,D.height,D.depth,0,te,be,D.data);else if(b.isData3DTexture)K?(ce&&r.texStorage3D(e.TEXTURE_3D,ye,Fe,D.width,D.height,D.depth),we&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,te,be,D.data)):r.texImage3D(e.TEXTURE_3D,0,Fe,D.width,D.height,D.depth,0,te,be,D.data);else if(b.isFramebufferTexture){if(ce)if(K)r.texStorage2D(e.TEXTURE_2D,ye,Fe,D.width,D.height);else{let Q=D.width,$e=D.height;for(let nt=0;nt<ye;nt++)r.texImage2D(e.TEXTURE_2D,nt,Fe,Q,$e,0,te,be,null),Q>>=1,$e>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Q=e.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),D.hasAttribute("drawable")||D.setAttribute("drawable",""),D.parentNode!==Q){Q.appendChild(D),h.add(b),Q.onpaint=_e=>{let dt=_e.changedElements;for(let St of h)dt.includes(St.image)&&(St.needsUpdate=!0)},Q.requestPaint();return}let $e;try{$e=Q.getElementImageDefaultSize(D)}catch(_e){if(_e.name!=="InvalidStateError")throw _e;Q.requestPaint();return}let nt=Math.ceil($e.width),Be=Math.ceil($e.height);if(nt===0||Be===0)return;(ce||A.__width!==nt||A.__height!==Be)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,nt,Be,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=nt,A.__height=Be),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,D,{width:nt,height:Be}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(K&&ce){let Q=Vt(re[0]);r.texStorage2D(e.TEXTURE_2D,ye,Fe,Q.width,Q.height)}for(let Q=0,$e=re.length;Q<$e;Q++)R=re[Q],K?we&&r.texSubImage2D(e.TEXTURE_2D,Q,0,0,te,be,R):r.texImage2D(e.TEXTURE_2D,Q,Fe,te,be,R);b.generateMipmaps=!1}else if(K){if(ce){let Q=Vt(D);r.texStorage2D(e.TEXTURE_2D,ye,Fe,Q.width,Q.height)}we&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,te,be,D)}else r.texImage2D(e.TEXTURE_2D,0,Fe,te,be,D);S(b)&&b.mipmapsAutoUpdate===!0&&w(ee),he.__version=pe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ae(A,b,G){if(b.image.length!==6)return;let ee=se(A,b),Y=b.source;r.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+G);let pe=a.get(Y);if(Y.version!==pe.__version||ee===!0){r.activeTexture(e.TEXTURE0+G);let he=lt.getPrimaries(lt.workingColorSpace),D=b.colorSpace===Qa?null:lt.getPrimaries(b.colorSpace),te=b.colorSpace===Qa||he===D?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,Fe=b.image[0]&&b.image[0].isDataTexture,R=[];for(let _e=0;_e<6;_e++)!be&&!Fe?R[_e]=x(b.image[_e],!0,i.maxCubemapSize):R[_e]=Fe?b.image[_e].image:b.image[_e],R[_e]=je(b,R[_e]);let re=R[0],K=s.convert(b.format,b.colorSpace),ce=s.convert(b.type),we=E(b.internalFormat,K,ce,b.normalized,b.colorSpace),ye=b.isVideoTexture!==!0,Q=pe.__version===void 0||ee===!0,$e=Y.dataReady,nt=M(b,re);xt(e.TEXTURE_CUBE_MAP,b);let Be;if(b.isDepthTexture){if(we=f(b.format===Ca,b.type),Q)if(ye)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,we,re.width,re.height);else for(let _e=0;_e<6;_e++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,we,re.width,re.height,0,K,ce,null)}else if(be){ye&&Q&&r.texStorage2D(e.TEXTURE_CUBE_MAP,nt,we,re.width,re.height);for(let _e=0;_e<6;_e++){Be=R[_e].mipmaps;for(let dt=0;dt<Be.length;dt++){let St=Be[dt];b.format!==oa?K!==null?ye?$e&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,St.width,St.height,K,St.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,we,St.width,St.height,0,St.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?$e&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,St.width,St.height,K,ce,St.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,we,St.width,St.height,0,K,ce,St.data)}}}else{if(Be=b.mipmaps,ye&&Q){Be.length>0&&nt++;let _e=Vt(R[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,nt,we,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Fe){ye?$e&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,R[_e].width,R[_e].height,K,ce,R[_e].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,we,R[_e].width,R[_e].height,0,K,ce,R[_e].data);for(let dt=0;dt<Be.length;dt++){let St=Be[dt].image[_e].image;ye?$e&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,St.width,St.height,K,ce,St.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,we,St.width,St.height,0,K,ce,St.data)}}else{ye?$e&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,K,ce,R[_e]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,we,K,ce,R[_e]);for(let dt=0;dt<Be.length;dt++){let St=Be[dt];ye?$e&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,K,ce,St.image[_e]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,we,K,ce,St.image[_e])}}}S(b)&&b.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),pe.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ne(A,b,G,ee,Y,pe){let he=s.convert(G.format,G.colorSpace),D=s.convert(G.type),te=E(G.internalFormat,he,D,G.normalized,G.colorSpace),be=a.get(b),Fe=a.get(G);if(Fe.__renderTarget=b,!be.__hasExternalTextures){let R=Math.max(1,b.width>>pe),re=Math.max(1,b.height>>pe);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?r.texImage3D(Y,pe,te,R,re,b.depth,0,he,D,null):r.texImage2D(Y,pe,te,R,re,0,he,D,null)}r.bindFramebuffer(e.FRAMEBUFFER,A),yt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Y,Fe.__webglTexture,0,ue(b)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ee,Y,Fe.__webglTexture,pe),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(A,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,A),b.depthBuffer){let ee=b.depthTexture,Y=ee&&ee.isDepthTexture?ee.type:null,pe=f(b.stencilBuffer,Y),he=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;yt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(b),pe,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(b),pe,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,pe,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,A)}else{let ee=b.textures;for(let Y=0;Y<ee.length;Y++){let pe=ee[Y],he=s.convert(pe.format,pe.colorSpace),D=s.convert(pe.type),te=E(pe.internalFormat,he,D,pe.normalized,pe.colorSpace);yt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(b),te,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(b),te,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,te,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function it(A,b,G){let ee=b.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=a.get(b.depthTexture);Y.__renderTarget=b;let pe=ee?b.depthTexture.image[0]:b.depthTexture.image;(!Y.__webglTexture||pe.width!==b.width||pe.height!==b.height)&&(pe.width=b.width,pe.height=b.height,b.depthTexture.needsUpdate=!0),ee?oe(b.depthTexture,0):Te(b.depthTexture,0);let he=Y.__webglTexture,D=ue(b),te=ee?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,be=b.depthTexture.format===Ca?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Da)yt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,te,he,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,be,te,he,0);else if(b.depthTexture.format===Ca)yt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,te,he,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,be,te,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(A){let b=a.get(A),G=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",Y)};ee.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=ee}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ee=0;ee<6;ee++)it(b.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?it(b.__webglFramebuffer[0],A,0):it(b.__webglFramebuffer,A,0);else if(G){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=e.createRenderbuffer(),Ue(b.__webglDepthbuffer[ee],A,!1);else{let Y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,pe)}}else if(A.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Ue(b.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,Y)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(A,b,G){let ee=a.get(A);b!==void 0&&Ne(ee.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&st(A)}function k(A){let b=A.texture,G=a.get(A),ee=a.get(b);A.addEventListener("dispose",B),C(A);let Y=A.textures,pe=A.isWebGLCubeRenderTarget===!0,he=Y.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=e.createTexture()),ee.__version=b.version,n.memory.textures++),pe){G.__webglFramebuffer=[];for(let D=0;D<6;D++)if(b.mipmaps.length>0){G.__webglFramebuffer[D]=[];for(let te=0;te<b.mipmaps.length;te++)G.__webglFramebuffer[D][te]=e.createFramebuffer()}else G.__webglFramebuffer[D]=e.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let D=0;D<b.mipmaps.length;D++)G.__webglFramebuffer[D]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(he)for(let D=0,te=Y.length;D<te;D++){let be=a.get(Y[D]);be.__webglTexture===void 0&&(be.__webglTexture=e.createTexture(),n.memory.textures++)}if(A.samples>0&&yt(A)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let D=0;D<Y.length;D++){let te=Y[D];G.__webglColorRenderbuffer[D]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[D]);let be=s.convert(te.format,te.colorSpace),Fe=s.convert(te.type),R=E(te.internalFormat,be,Fe,te.normalized,te.colorSpace,A.isXRRenderTarget===!0),re=ue(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,re,R,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,G.__webglColorRenderbuffer[D])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Ue(G.__webglDepthRenderbuffer,A,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){r.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),xt(e.TEXTURE_CUBE_MAP,b);for(let D=0;D<6;D++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Ne(G.__webglFramebuffer[D][te],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,te);else Ne(G.__webglFramebuffer[D],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);S(b)?w(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),r.unbindTexture()}else if(he){for(let D=0,te=Y.length;D<te;D++){let be=Y[D],Fe=a.get(be),R=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(R=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(R,Fe.__webglTexture),xt(R,be),Ne(G.__webglFramebuffer,A,be,e.COLOR_ATTACHMENT0+D,R,0),S(be)&&w(R)}r.unbindTexture()}else{let D=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(D,ee.__webglTexture),xt(D,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Ne(G.__webglFramebuffer[te],A,b,e.COLOR_ATTACHMENT0,D,te);else Ne(G.__webglFramebuffer,A,b,e.COLOR_ATTACHMENT0,D,0);S(b)?w(D):b.mipmaps.length>0&&e.texParameteri(D,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),r.unbindTexture()}A.depthBuffer&&st(A)}function Yt(A){let b=A.textures;for(let G=0,ee=b.length;G<ee;G++){let Y=b[G];if(S(Y)&&Y.mipmapsAutoUpdate===!0){let pe=T(A),he=a.get(Y).__webglTexture;r.bindTexture(pe,he),w(pe),r.unbindTexture()}}}let Ze=[];function Ot(A){if(A.samples>0){if(yt(A)===!1){let b=A.textures,G=A.width,ee=A.height,Y=e.COLOR_BUFFER_BIT,pe=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=a.get(A),D=b.length>1;if(D)for(let te=0;te<b.length;te++)r.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let te=0;te<b.length;te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),D){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[te]);let be=a.get(b[te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,be,0)}e.blitFramebuffer(0,0,G,ee,0,0,G,ee,Y,e.NEAREST),l===!0&&(Ze.length=0,Ze.push(e.COLOR_ATTACHMENT0+te),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ze.push(pe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ze))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),D)for(let te=0;te<b.length;te++){r.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,he.__webglColorRenderbuffer[te]);let be=a.get(b[te]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.TEXTURE_2D,be,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function ue(A){return Math.min(i.maxSamples,A.samples)}function yt(A){let b=a.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(A){let b=n.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function je(A,b){let G=A.colorSpace,ee=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==el&&G!==Qa&&(lt.getTransfer(G)===bt?(ee!==oa||Y!==wr)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",G)),b}function Vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=q,this.getTextureUnits=xe,this.setTextureUnits=Ee,this.setTexture2D=Te,this.setTexture2DArray=Ie,this.setTexture3D=Oe,this.setTextureCube=oe,this.rebindTextures=ft,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=yt,this.dispose=$}function GS(e,t){function r(a,i=Qa){let s,n=lt.getTransfer(i);if(a===wr)return e.UNSIGNED_BYTE;if(a===Dd)return e.UNSIGNED_SHORT_4_4_4_4;if(a===Id)return e.UNSIGNED_SHORT_5_5_5_1;if(a===jp)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===qp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===Hp)return e.BYTE;if(a===Wp)return e.SHORT;if(a===_n)return e.UNSIGNED_SHORT;if(a===kd)return e.INT;if(a===ca)return e.UNSIGNED_INT;if(a===Lr)return e.FLOAT;if(a===da)return e.HALF_FLOAT;if(a===Xp)return e.ALPHA;if(a===Yp)return e.RGB;if(a===oa)return e.RGBA;if(a===Da)return e.DEPTH_COMPONENT;if(a===Ca)return e.DEPTH_STENCIL;if(a===Od)return e.RED;if(a===Ud)return e.RED_INTEGER;if(a===ki)return e.RG;if(a===Fd)return e.RG_INTEGER;if(a===$d)return e.RGBA_INTEGER;if(a===Ho||a===Wo||a===jo||a===qo)if(n===bt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(a===Ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(a===Ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Wo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===jc||a===qc||a===Xc||a===Yc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(a===jc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Zc||a===Jc||a===Kc||a===Qc||a===ed||a===Zo||a===td)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(a===Zc||a===Jc)return n===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(a===Kc)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(a===Qc)return s.COMPRESSED_R11_EAC;if(a===ed)return s.COMPRESSED_SIGNED_R11_EAC;if(a===Zo)return s.COMPRESSED_RG11_EAC;if(a===td)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===rd||a===ad||a===id||a===sd||a===nd||a===od||a===ld||a===cd||a===dd||a===ud||a===hd||a===pd||a===md||a===fd)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(a===rd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===ad)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===id)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===sd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===nd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===od)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===ld)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===cd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===dd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===ud)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===hd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===pd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===md)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===fd)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===gd||a===vd||a===yd)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(a===gd)return n===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===vd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===yd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===bd||a===_d||a===Jo||a===xd)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(a===bd)return s.COMPRESSED_RED_RGTC1_EXT;if(a===_d)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===xd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Ps?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:r}}var HS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WS=`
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

}`,jS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new um(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Oi({vertexShader:HS,fragmentShader:WS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new ol(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qS=class extends Ui{constructor(e,t){super();let r=this,a=null,i=1,s=null,n="local-floor",o=1,l=null,c=null,u=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",y=new jS,g={},m=t.getContextAttributes(),x=null,S=null,w=[],T=[],E=new ie,f=null,M=null,C=new Sr;C.viewport=new Ct;let I=new Sr;I.viewport=new Ct;let N=[C,I],B=new jy,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ae=w[Z];return ae===void 0&&(ae=new gc,w[Z]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Z){let ae=w[Z];return ae===void 0&&(ae=new gc,w[Z]=ae),ae.getGripSpace()},this.getHand=function(Z){let ae=w[Z];return ae===void 0&&(ae=new gc,w[Z]=ae),ae.getHandSpace()};function $(Z){let ae=T.indexOf(Z.inputSource);if(ae===-1)return;let Te=w[ae];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,l||s),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){a.removeEventListener("select",$),a.removeEventListener("selectstart",$),a.removeEventListener("selectend",$),a.removeEventListener("squeeze",$),a.removeEventListener("squeezestart",$),a.removeEventListener("squeezeend",$),a.removeEventListener("end",X),a.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){let ae=T[Z];ae!==null&&(T[Z]=null,w[Z].disconnect(ae))}P=null,U=null,y.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(x),d=null,h=null,u=null,a=null,S=null,Ee.stop(),r.isPresenting=!1,e.setPixelRatio(f),e.setSize(E.width,E.height,!1),M!==null){let Z=M.camera;Z.fov=M.fov,Z.zoom=M.zoom,Z.updateProjectionMatrix(),M=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){i=Z,r.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){n=Z,r.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(a,t)),u},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(x=e.getRenderTarget(),a.addEventListener("select",$),a.addEventListener("selectstart",$),a.addEventListener("selectend",$),a.addEventListener("squeeze",$),a.addEventListener("squeezestart",$),a.addEventListener("squeezeend",$),a.addEventListener("end",X),a.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Te=null,Ie=null;m.depth&&(Ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?Ca:Da,Te=m.stencil?Ps:ca);let Oe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:i};u=this.getBinding(),h=u.createProjectionLayer(Oe),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new la(h.textureWidth,h.textureHeight,{format:oa,type:wr,depthTexture:new Ns(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};d=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new la(d.framebufferWidth,d.framebufferHeight,{format:oa,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await a.requestReferenceSpace(n),Ee.setContext(a),Ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(Z){for(let ae=0;ae<Z.removed.length;ae++){let Te=Z.removed[ae],Ie=T.indexOf(Te);Ie>=0&&(T[Ie]=null,w[Ie].disconnect(Te))}for(let ae=0;ae<Z.added.length;ae++){let Te=Z.added[ae],Ie=T.indexOf(Te);if(Ie===-1){for(let oe=0;oe<w.length;oe++)if(oe>=T.length){T.push(Te),Ie=oe;break}else if(T[oe]===null){T[oe]=Te,Ie=oe;break}if(Ie===-1)break}let Oe=w[Ie];Oe&&Oe.connect(Te)}}function J(Z,ae){ae===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ae.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let ae=Z.near,Te=Z.far;y.texture!==null&&(y.depthNear>0&&(ae=y.depthNear),y.depthFar>0&&(Te=y.depthFar)),B.near=I.near=C.near=ae,B.far=I.far=C.far=Te,(P!==B.near||U!==B.far)&&(a.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,U=B.far),B.layers.mask=Z.layers.mask|6,C.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let Ie=Z.parent,Oe=B.cameras;J(B,Ie);for(let oe=0;oe<Oe.length;oe++)J(Oe[oe],Ie);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&Z.isPerspectiveCamera&&(M={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,B,Ie)};function j(Z,ae,Te){Te===null?Z.matrix.copy(ae.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ae.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ae.projectionMatrix),Z.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function(Z){o=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(B)},this.getCameraTexture=function(Z){return g[Z]};let q=null;function xe(Z,ae){if(c=ae.getViewerPose(l||s),p=ae,c!==null){let Te=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ie=!1;Te.length!==B.cameras.length&&(B.cameras.length=0,Ie=!0);for(let oe=0;oe<Te.length;oe++){let Xe=Te[oe],ct=null;if(d!==null)ct=d.getViewport(Xe);else{let xt=u.getViewSubImage(h,Xe);ct=xt.viewport,oe===0&&(e.setRenderTargetTextures(S,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(S))}let Ce=N[oe];Ce===void 0&&(Ce=new Sr,Ce.layers.enable(oe),Ce.viewport=new Ct,N[oe]=Ce),Ce.matrix.fromArray(Xe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Xe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(ct.x,ct.y,ct.width,ct.height),oe===0&&(B.matrix.copy(Ce.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ie===!0&&B.cameras.push(Ce)}let Oe=a.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){u=r.getBinding();let oe=u.getDepthInformation(Te[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,a.renderState)}if(Oe&&Oe.includes("camera-access")&&v){e.state.unbindTexture(),u=r.getBinding();for(let oe=0;oe<Te.length;oe++){let Xe=Te[oe].camera;if(Xe){let ct=g[Xe];ct||(ct=new um,g[Xe]=ct);let Ce=u.getCameraImage(Xe);ct.sourceTexture=Ce}}}}for(let Te=0;Te<w.length;Te++){let Ie=T[Te],Oe=w[Te];Ie!==null&&Oe!==void 0&&Oe.update(Ie,ae,l||s)}q&&q(Z,ae),ae.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Ee=new $m;Ee.setAnimationLoop(xe),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},XS=new _t,Jm=new Ye;Jm.set(-1,0,0,0,1,0,0,0,1);function YS(e,t){function r(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function a(g,m){m.color.getRGB(g.fogColor.value,Pm(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,S,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,w)):m.isMeshMatcapMaterial?(s(g,m),v(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(n(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,r(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mr&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,r(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mr&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,r(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,r(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,r(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),S=x.envMap,w=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(XS.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,r(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,r(m.aoMap,g.aoMapTransform))}function n(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=S*.5,m.map&&(g.map.value=m.map,r(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,r(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,r(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,r(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,r(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,r(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,r(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,r(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,r(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mr&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,r(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,r(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,r(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,r(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,r(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,r(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,r(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:i}}function ZS(e,t,r,a){let i={},s={};function n(x,S){let w=S.program;a.uniformBlockBinding(x,w,i[x.id])}function o(x,S){let w=i[x.id];w===void 0&&(v(x),w=l(x),i[x.id]=w,x.addEventListener("dispose",g));let T=S.program;a.updateUBOMapping(x,T);let E=t.render.frame;s[x.id]!==E&&(c(x),s[x.id]=E)}function l(x){let S=e.createBuffer(),w=x.__size,T=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,w,T),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(x){let S=i[x.id],w=x.uniforms,T=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let E=0,f=w.length;E<f;E++){let M=w[E];if(Array.isArray(M))for(let C=0,I=M.length;C<I;C++)u(M[C],E,C,T);else u(M,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(x,S,w,T){if(d(x,S,w,T)===!0){let E=x.__offset,f=x.value;if(Array.isArray(f)){let M=0;for(let C=0;C<f.length;C++){let I=f[C],N=y(I,!0);h(I,x.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,x.__data)}}function h(x,S,w){typeof x=="number"||typeof x=="boolean"?S[w]=x:x.isMatrix3?(S[w]=x.elements[0],S[w+1]=x.elements[1],S[w+2]=x.elements[2],S[w+3]=0,S[w+4]=x.elements[3],S[w+5]=x.elements[4],S[w+6]=x.elements[5],S[w+7]=0,S[w+8]=x.elements[6],S[w+9]=x.elements[7],S[w+10]=x.elements[8],S[w+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-w),w):x.toArray(S,w)}function d(x,S,w,T){let E=x.value,f=S+"_"+w;if(Array.isArray(E)){T[f]===void 0&&(T[f]=[]);let M=T[f],C=!1;for(let I=0;I<E.length;I++)p(E[I],M,I)===!0&&(C=!0);return C}return p(E,T,f)}function p(x,S,w){if(S[w]===void 0)return typeof x=="number"||typeof x=="boolean"?S[w]=x:ArrayBuffer.isView(x)?S[w]=x.slice():S[w]=x.clone(),!0;{let T=S[w];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function v(x){let S=x.uniforms,w=0,T=16;for(let f=0,M=S.length;f<M;f++){let C=Array.isArray(S[f])?S[f]:[S[f]];for(let I=0,N=C.length;I<N;I++){let B=C[I],P=Array.isArray(B.value)?B.value:[B.value],U=Array.isArray(S[f])||Array.isArray(B.value),$=w;for(let z=0,J=P.length;z<J;z++){let j=P[z],q=y(j,U),xe=w%T,Ee=xe%q.boundary,Z=xe+Ee;w+=Ee,Z!==0&&T-Z<q.storage&&(w+=T-Z),z===0&&($=w),w+=q.storage}let X=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new X((w-$)/Float32Array.BYTES_PER_ELEMENT),B.__offset=$}}let E=w%T;return E>0&&(w+=T-E),x.__size=w,x.__cache={},this}function y(x,S){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(x){let S=x.target;S.removeEventListener("dispose",g),e.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function m(){for(let x in i)e.deleteBuffer(i[x]);i={},s={}}return{bind:n,update:o,dispose:m}}var JS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sa=null;function KS(){return sa===null&&(sa=new om(JS,16,16,ki,da),sa.name="DFG_LUT",sa.minFilter=gr,sa.magFilter=gr,sa.wrapS=Pa,sa.wrapT=Pa,sa.generateMipmaps=!1,sa.needsUpdate=!0),sa}var Km=class{constructor(e={}){let{canvas:t=h0(),context:r=null,depth:a=!0,stencil:i=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=wr}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=s;let v=d,y=new Set([$d,Fd,Ud]),g=new Set([wr,ca,_n,Ps,Dd,Id]),m=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,E=[],f=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Na,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,N=null,B=null,P=null,U=null;this._outputColorSpace=tr;let $=0,X=0,z=null,J=-1,j=null,q=new Ct,xe=new Ct,Ee=null,Z=new at(0),ae=0,Te=t.width,Ie=t.height,Oe=1,oe=null,Xe=null,ct=new Ct(0,0,Te,Ie),Ce=new Ct(0,0,Te,Ie),xt=!1,se=new Sn,de=new V0,ne=!1,Se=!1,Ae=new _t,Ne=new O,Ue=new Ct,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ft(){return z===null?Oe:1}let k=r;function Yt(_,L){return t.getContext(_,L)}let Ze,Ot,ue,yt,ze,je,Vt,A,b,G,ee,Y,pe,he,D,te,be,Fe,R,re,K,ce,we;try{let _={alpha:!0,depth:a,stencil:i,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ld}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Be,!1),k===null){let L="webgl2";if(k=Yt(L,_),k===null)throw Yt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(_){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Ve("WebGLRenderer: "+_.message),_}function ye(){Ze=new r1(k),Ze.init(),K=new GS(k,Ze),Ot=new Wx(k,Ze,e,K),ue=new zS(k,Ze),Ot.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),B=k.createFramebuffer(),P=k.createFramebuffer(),U=k.createFramebuffer(),yt=new s1(k),ze=new AS,je=new VS(k,Ze,ue,ze,Ot,K,yt),Vt=new t1(C),A=new ab(k),ce=new Gx(k,A),b=new a1(k,A,yt,ce),G=new o1(k,b,A,ce,yt),Fe=new n1(k,Ot,je),D=new jx(ze),ee=new TS(C,Vt,Ze,Ot,ce,D),Y=new YS(C,ze),pe=new CS,he=new IS(Ze),be=new Vx(C,Vt,ue,G,p,o),te=new BS(C,G,Ot),we=new ZS(k,yt,Ot,ue),R=new Hx(k,Ze,yt),re=new i1(k,Ze,yt),yt.programs=ee.programs,C.capabilities=Ot,C.extensions=Ze,C.properties=ze,C.renderLists=pe,C.shadowMap=te,C.state=ue,C.info=yt}v!==wr&&(M=new c1(v,t.width,t.height,n,a,i));let Q=new qS(C,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let _=Ze.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ze.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(_){_===void 0||_===Oe||(Oe=_,this.setSize(Te,Ie,!1))},this.getSize=function(_){return _.set(Te,Ie)},this.setSize=function(_,L,W=!0){if(Q.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=_,Ie=L,t.width=Math.floor(_*Oe),t.height=Math.floor(L*Oe),W===!0&&(t.style.width=_+"px",t.style.height=L+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(Te*Oe,Ie*Oe).floor()},this.setDrawingBufferSize=function(_,L,W){Te=_,Ie=L,Oe=W,t.width=Math.floor(_*W),t.height=Math.floor(L*W),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(v===wr){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(q)},this.getViewport=function(_){return _.copy(ct)},this.setViewport=function(_,L,W,H){_.isVector4?ct.set(_.x,_.y,_.z,_.w):ct.set(_,L,W,H),ue.viewport(q.copy(ct).multiplyScalar(ft()).round())},this.getScissor=function(_){return _.copy(Ce)},this.setScissor=function(_,L,W,H){_.isVector4?Ce.set(_.x,_.y,_.z,_.w):Ce.set(_,L,W,H),ue.scissor(xe.copy(Ce).multiplyScalar(ft()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(_){ue.setScissorTest(xt=_)},this.setOpaqueSort=function(_){oe=_},this.setTransparentSort=function(_){Xe=_},this.getClearColor=function(_){return _.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,W=!0){let H=0;if(_){let V=!1;if(z!==null){let le=z.texture.format;V=y.has(le)}if(V){let le=z.texture.type,ge=g.has(le),me=be.getClearColor(),Me=be.getClearAlpha(),He=me.r,Je=me.g,pt=me.b;ge?(m[0]=He,m[1]=Je,m[2]=pt,m[3]=Me,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=He,x[1]=Je,x[2]=pt,x[3]=Me,k.clearBufferiv(k.COLOR,0,x))}else H|=k.COLOR_BUFFER_BIT}L&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),M!==null&&M.dispose(),be.dispose(),pe.dispose(),he.dispose(),je.dispose(),ze.dispose(),Vt.dispose(),G.dispose(),b.dispose(),ce.dispose(),we.dispose(),ee.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",du),Q.removeEventListener("sessionend",uu),si.stop()};function $e(_){_.preventDefault(),Ch("WebGLRenderer: Context Lost."),I=!0}function nt(){Ch("WebGLRenderer: Context Restored."),I=!1;let _=yt.autoReset,L=te.enabled,W=te.autoUpdate,H=te.needsUpdate,V=te.type;ye(),yt.autoReset=_,te.enabled=L,te.autoUpdate=W,te.needsUpdate=H,te.type=V}function Be(_){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function _e(_){let L=_.target;L.removeEventListener("dispose",_e),dt(L)}function dt(_){St(_),ze.remove(_)}function St(_){let L=ze.get(_).programs;L!==void 0&&(L.forEach(function(W){ee.releaseProgram(W)}),(_.isShaderMaterial||_.isNodeMaterial)&&ee.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,W,H,V,le){L===null&&(L=it);let ge=V.isMesh&&V.matrixWorld.determinantAffine()<0,me=Nf(_,L,W,H,V);ue.setMaterial(H,ge);let Me=W.index,He=1;if(H.wireframe===!0){if(Me=b.getWireframeAttribute(W),Me===void 0)return;He=2}let Je=W.drawRange,pt=W.attributes.position,Pe=Je.start*He,gt=(Je.start+Je.count)*He;le!==null&&(Pe=Math.max(Pe,le.start*He),gt=Math.min(gt,(le.start+le.count)*He)),Me!==null?(Pe=Math.max(Pe,0),gt=Math.min(gt,Me.count)):pt!=null&&(Pe=Math.max(Pe,0),gt=Math.min(gt,pt.count));let Nt=gt-Pe;if(Nt<0||Nt===1/0)return;ce.setup(V,H,me,W,Me);let wt,Et=R;if(Me!==null&&(wt=A.get(Me),Et=re,Et.setIndex(wt)),V.isMesh)H.wireframe===!0?(ue.setLineWidth(H.wireframeLinewidth*ft()),Et.setMode(k.LINES)):Et.setMode(k.TRIANGLES);else if(V.isLine){let kt=H.linewidth;kt===void 0&&(kt=1),ue.setLineWidth(kt*ft()),V.isLineSegments?Et.setMode(k.LINES):V.isLineLoop?Et.setMode(k.LINE_LOOP):Et.setMode(k.LINE_STRIP)}else V.isPoints?Et.setMode(k.POINTS):V.isSprite&&Et.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let kt=V._multiDrawStarts,ke=V._multiDrawCounts,nr=V._multiDrawCount,ni=Me?A.get(Me).bytesPerElement:1,oi=ze.get(H).currentProgram.getUniforms();for(let rr=0;rr<nr;rr++)oi.setValue(k,"_gl_DrawID",rr),Et.render(kt[rr]/ni,ke[rr])}else if(V.isInstancedMesh)Et.renderInstances(Pe,Nt,V.count);else if(W.isInstancedBufferGeometry){let kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ke=Math.min(W.instanceCount,kt);Et.renderInstances(Pe,Nt,ke)}else Et.render(Pe,Nt)};function cu(_,L,W,H){N!==null&&_.isNodeMaterial&&N.setObject(H,_),ne===!0&&D.setState(_,W,!1),_.transparent===!0&&_.side===Gr&&_.forceSinglePass===!1?(_.side=mr,_.needsUpdate=!0,Bs(_,L,H),_.side=Li,_.needsUpdate=!0,Bs(_,L,H),_.side=Gr):Bs(_,L,H)}this.compile=function(_,L,W=null){W===null&&(W=_),N!==null&&N.renderStart(_,L,W),T=he.get(W),T.init(L),f.push(T),W.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),_!==W&&_.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Se=this.localClippingEnabled,ne=D.init(this.clippingPlanes,Se),ne===!0&&D.setGlobalState(this.clippingPlanes,L),N!==null&&te.render(T.state.shadowsArray,W,L);let H=new Set;return _.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let le=V.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let me=le[ge];cu(me,W,L,V),H.add(me)}else cu(le,W,L,V),H.add(le)}),T=f.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(_,L,W=null){let H=this.compile(_,L,W);return new Promise(V=>{function le(){if(H.forEach(function(ge){let me=ze.get(ge).currentProgram;(me===void 0||me.isReady())&&H.delete(ge)}),H.size===0){V(_);return}setTimeout(le,10)}Ze.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let yl=null;function Pf(_){yl&&yl(_)}function du(){si.stop()}function uu(){si.start()}let si=new $m;si.setAnimationLoop(Pf),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(_){yl=_,Q.setAnimationLoop(_),_===null?si.stop():si.start()},Q.addEventListener("sessionstart",du),Q.addEventListener("sessionend",uu),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(_,L);let W=Q.enabled===!0&&Q.isPresenting===!0,H=M!==null&&(z===null||W)&&M.begin(C,z);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(L),L=Q.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,L,z),T=he.get(_,f.length),T.init(L),T.state.textureUnits=je.getTextureUnits(),f.push(T),Ae.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?de.setFromArrayCamera(L):se.setFromProjectionMatrix(Ae,Hr,L.reversedDepth),Se=this.localClippingEnabled,ne=D.init(this.clippingPlanes,Se),w=pe.get(_,E.length),w.init(),E.push(w),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let le=C.xr.getDepthSensingMesh();le!==null&&bl(le,L,-1/0,C.sortObjects)}bl(_,L,0,C.sortObjects),w.finish(),N!==null&&N.updateLights(T.state.lightsArray),C.sortObjects===!0&&w.sort(oe,Xe),st=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,st&&be.addToRenderList(w,_),this.info.autoReset===!0&&this.info.reset(),ne===!0&&D.beginShadows();let V=T.state.shadowsArray;if(te.render(V,_,L),ne===!0&&D.endShadows(),(H&&M.hasRenderPass())===!1){let le=w.opaque,ge=w.transmissive;if(T.setupLights(),L.isArrayCamera){let me=L.cameras;if(ge.length>0)for(let Me=0,He=me.length;Me<He;Me++){let Je=me[Me];pu(le,ge,_,Je)}st&&be.render(_);for(let Me=0,He=me.length;Me<He;Me++){let Je=me[Me];hu(w,_,Je,Je.viewport)}}else ge.length>0&&pu(le,ge,_,L),st&&be.render(_),hu(w,_,L)}z!==null&&X===0&&(je.updateMultisampleRenderTarget(z),je.updateRenderTargetMipmap(z)),H&&M.end(C),_.isScene===!0&&_.onAfterRender(C,_,L),ce.resetDefaultState(),J=-1,j=null,f.pop(),f.length>0?(T=f[f.length-1],je.setTextureUnits(T.state.textureUnits),ne===!0&&D.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,N!==null&&N.renderEnd()};function bl(_,L,W,H){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)W=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let le=L.isArrayCamera?de:se;if(!_.frustumCulled||_.intersectsFrustum(le)){H&&Ue.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ae);let ge=G.update(_),me=_.material;me.visible&&w.push(_,ge,me,W,Ue.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let le=L.isArrayCamera?de:se;if(!_.frustumCulled||_.intersectsFrustum(le)){let ge=G.update(_),me=_.material;if(H&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ue.copy(_.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ue.copy(ge.boundingSphere.center)),Ue.applyMatrix4(_.matrixWorld).applyMatrix4(Ae)),Array.isArray(me)){let Me=ge.groups;for(let He=0,Je=Me.length;He<Je;He++){let pt=Me[He],Pe=me[pt.materialIndex];Pe&&Pe.visible&&w.push(_,ge,Pe,W,Ue.z,pt,L)}}else me.visible&&w.push(_,ge,me,W,Ue.z,null,L)}}}let V=_.children;for(let le=0,ge=V.length;le<ge;le++)bl(V[le],L,W,H)}function hu(_,L,W,H){let{opaque:V,transmissive:le,transparent:ge}=_;T.setupLightsView(W),ne===!0&&D.setGlobalState(C.clippingPlanes,W),H&&ue.viewport(q.copy(H)),V.length>0&&Fn(V,L,W),le.length>0&&Fn(le,L,W),ge.length>0&&Fn(ge,L,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function pu(_,L,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let pt=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new la(1,1,{generateMipmaps:!0,type:pt?da:wr,minFilter:Cs,samples:Math.max(4,Ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let V=T.state.transmissionRenderTarget[H.id],le=H.viewport||q;V.setSize(le.z*C.transmissionResolutionScale,le.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),me=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(V),C.getClearColor(Z),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),st&&be.render(W);let He=C.toneMapping;C.toneMapping=Na;let Je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),ne===!0&&D.setGlobalState(C.clippingPlanes,H),Fn(_,W,H),je.updateMultisampleRenderTarget(V),je.updateRenderTargetMipmap(V),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Pe=0,gt=L.length;Pe<gt;Pe++){let Nt=L[Pe],{object:wt,geometry:Et,material:kt,group:ke}=Nt;if(kt.side===Gr&&wt.layers.test(H.layers)){let nr=kt.side;kt.side=mr,kt.needsUpdate=!0,mu(wt,W,H,Et,kt,ke),kt.side=nr,kt.needsUpdate=!0,pt=!0}}pt===!0&&(je.updateMultisampleRenderTarget(V),je.updateRenderTargetMipmap(V))}C.setRenderTarget(ge,me,Me),C.setClearColor(Z,ae),Je!==void 0&&(H.viewport=Je),C.toneMapping=He}function Fn(_,L,W){let H=L.isScene===!0?L.overrideMaterial:null;for(let V=0,le=_.length;V<le;V++){let ge=_[V],{object:me,geometry:Me,group:He}=ge,Je=ge.material;Je.allowOverride===!0&&H!==null&&(Je=H),me.layers.test(W.layers)&&mu(me,L,W,Me,Je,He)}}function mu(_,L,W,H,V,le){N!==null&&V.isNodeMaterial&&N.setObject(_,V),_.onBeforeRender(C,L,W,H,V,le),_.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),V.onBeforeRender(C,L,W,H,_,le),V.transparent===!0&&V.side===Gr&&V.forceSinglePass===!1?(V.side=mr,V.needsUpdate=!0,C.renderBufferDirect(W,L,H,V,_,le),V.side=Li,V.needsUpdate=!0,C.renderBufferDirect(W,L,H,V,_,le),V.side=Gr):C.renderBufferDirect(W,L,H,V,_,le),_.onAfterRender(C,L,W,H,V,le)}function fu(_){let L=0;for(let W of _)W.texture!==null&&L++;return L}function Bs(_,L,W){L.isScene!==!0&&(L=it);let H=ze.get(_),V=T.state.lights,le=T.state.shadowsArray,ge=V.state.version,me=ee.getParameters(_,V.state,le,L,W,T.state.lightProbeGridArray),Me=ee.getProgramCacheKey(me),He=H.programs;H.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Je=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;H.envMap=Vt.get(_.envMap||H.environment,Je),H.envMapRotation=H.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,He===void 0&&(_.addEventListener("dispose",_e),He=new Map,H.programs=He,H.programVariants=new Map);let pt=He.get(Me);if(pt!==void 0){if(H.currentProgram===pt&&H.lightsStateVersion===ge)return vu(_,me),pt}else me.uniforms=ee.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,W,me),_.onBeforeCompile(me,C),pt=ee.acquireProgram(me,Me),He.set(Me,pt),H.uniforms=me.uniforms;let Pe=H.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Pe.clippingPlanes=D.uniform),vu(_,me),H.needsLights=Df(_),H.lightsStateVersion=ge,H.needsLights&&(Pe.ambientLightColor.value=V.state.ambient,Pe.sunLights.value=V.state.sun,Pe.sunLightShadows.value=V.state.sunShadow,Pe.directionalLights.value=V.state.directional,Pe.directionalLightShadows.value=V.state.directionalShadow,Pe.spotLights.value=V.state.spot,Pe.spotLightShadows.value=V.state.spotShadow,Pe.rectAreaLights.value=V.state.rectArea,Pe.ltc_1.value=V.state.rectAreaLTC1,Pe.ltc_2.value=V.state.rectAreaLTC2,Pe.pointLights.value=V.state.point,Pe.pointLightShadows.value=V.state.pointShadow,Pe.hemisphereLights.value=V.state.hemi,Pe.sunShadowMatrix.value=V.state.sunShadowMatrix,Pe.sunShadowCascade.value=V.state.sunShadowCascade,Pe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pe.spotLightMatrix.value=V.state.spotLightMatrix,Pe.spotLightMap.value=V.state.spotLightMap,Pe.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=fu(T.state.lightProbeGridArray),H.currentProgram=pt,H.uniformsList=null,pt}function Lf(_,L,W,H,V){let le=ze.get(_),ge=le.currentProgram.id+","+H+","+V,me=le.programVariants.get(ge);return me===void 0?(me=Bs(_,L,W),le.programVariants.set(ge,me)):(le.currentProgram=me,le.uniformsList=null,le.outputColorSpace=H,le.toneMapping=V),me}function gu(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=Yo.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function vu(_,L){let W=ze.get(_);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Nf(_,L,W,H,V){L.isScene!==!0&&(L=it),je.resetTextureUnits();let le=L.fog,ge=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,me=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:lt.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,He=Vt.get(H.envMap||ge,Me),Je=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pt=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!W.morphAttributes.position,gt=!!W.morphAttributes.normal,Nt=!!W.morphAttributes.color,wt=Na;H.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(wt=C.toneMapping);let Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,kt=Et!==void 0?Et.length:0,ke=ze.get(H),nr=T.state.lights;if(ne===!0&&(Se===!0||_!==j)){let Mt=_===j&&H.id===J;D.setState(H,_,Mt)}let ni=!1,oi=!1;H.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==nr.state.version||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==He||H.fog===!0&&ke.fog!==le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==D.numPlanes||ke.numIntersection!==D.numIntersection)||ke.vertexAlphas!==Je||ke.vertexTangents!==pt||ke.morphTargets!==Pe||ke.morphNormals!==gt||ke.morphColors!==Nt||ke.morphTargetsCount!==kt||ke.numLightProbeGrids!==fu(T.state.lightProbeGridArray)?ni=!0:(ke.outputColorSpace!==me||ke.toneMapping!==wt)&&(oi=!0):(ni=!0,ke.__version=H.version);let rr=ke.currentProgram;(ni===!0||oi===!0)&&(rr=oi===!0?Lf(H,L,V,me,wt):Bs(H,L,V),N&&H.isNodeMaterial&&N.onUpdateProgram(H,rr,ke));let $n=!1,Ba=!1,li=!1,mt=rr.getUniforms(),jt=ke.uniforms;if(ue.useProgram(rr.program)&&($n=!0,Ba=!0,li=!0),H.id!==J&&(J=H.id,Ba=!0),$n||j!==_){ue.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),mt.setValue(k,"projectionMatrix",_.projectionMatrix),mt.setValue(k,"viewMatrix",_.matrixWorldInverse);let Mt=mt.map.cameraPosition;Mt!==void 0&&Mt.setValue(k,Ne.setFromMatrixPosition(_.matrixWorld)),Ot.logarithmicDepthBuffer&&mt.setValue(k,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(k,"isOrthographic",_.isOrthographicCamera===!0),j!==_&&(j=_,Ba=!0,li=!0)}if(ke.needsLights&&(nr.state.sunShadowMap.length>0&&mt.setValue(k,"sunShadowMap",nr.state.sunShadowMap,je),nr.state.directionalShadowMap.length>0&&mt.setValue(k,"directionalShadowMap",nr.state.directionalShadowMap,je),nr.state.spotShadowMap.length>0&&mt.setValue(k,"spotShadowMap",nr.state.spotShadowMap,je),nr.state.pointShadowMap.length>0&&mt.setValue(k,"pointShadowMap",nr.state.pointShadowMap,je)),V.isSkinnedMesh){mt.setOptional(k,V,"bindMatrix"),mt.setOptional(k,V,"bindMatrixInverse");let Mt=V.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),mt.setValue(k,"boneTexture",Mt.boneTexture,je))}V.isBatchedMesh&&(mt.setOptional(k,V,"batchingTexture"),mt.setValue(k,"batchingTexture",V._matricesTexture,je),mt.setOptional(k,V,"batchingIdTexture"),mt.setValue(k,"batchingIdTexture",V._indirectTexture,je),mt.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&mt.setValue(k,"batchingColorTexture",V._colorsTexture,je));let Dr=W.morphAttributes;if((Dr.position!==void 0||Dr.normal!==void 0||Dr.color!==void 0)&&Fe.update(V,W,rr),(Ba||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,mt.setValue(k,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(jt.envMapIntensity.value=L.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=KS()),Ba){if(mt.setValue(k,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&kf(jt,li),le&&H.fog===!0&&Y.refreshFogUniforms(jt,le),Y.refreshMaterialUniforms(jt,H,Oe,Ie,T.state.transmissionRenderTarget[_.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Mt=S,ar=0;for(let Xr of T.state.lightProbeGridArray)Xr.texture!==null&&(Mt.textures[ar]=Xr.texture,Mt.min[ar]=Xr.boundingBox.min,Mt.max[ar]=Xr.boundingBox.max,Mt.resolution[ar]=Xr.resolution,Mt.intensity[ar]=Xr.intensity,ar++);for(let Xr in Mt)Mt[Xr].length=ar;jt.probesSH.value=Mt.textures,jt.probesMin.value=Mt.min,jt.probesMax.value=Mt.max,jt.probesResolution.value=Mt.resolution,jt.probesIntensity.value=Mt.intensity}Yo.upload(k,gu(ke),jt,je)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Yo.upload(k,gu(ke),jt,je),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(k,"center",V.center),mt.setValue(k,"modelViewMatrix",V.modelViewMatrix),mt.setValue(k,"normalMatrix",V.normalMatrix),mt.setValue(k,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Mt=H.uniformsGroups;for(let ar=0,Xr=Mt.length;ar<Xr;ar++){let bu=Mt[ar];we.update(bu,rr),we.bind(bu,rr)}}return rr}function kf(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function Df(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(_,L,W){let H=ze.get(_);H.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ze.get(_.texture).__webglTexture=L,ze.get(_.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let W=ze.get(_);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,W=0){z=_,$=L,X=W;let H=null,V=!1,le=!1;if(_){let ge=ze.get(_);if(ge.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(k.FRAMEBUFFER,ge.__webglFramebuffer),q.copy(_.viewport),xe.copy(_.scissor),Ee=_.scissorTest,ue.viewport(q),ue.scissor(xe),ue.setScissorTest(Ee),J=-1;return}else if(ge.__webglFramebuffer===void 0)je.setupRenderTarget(_);else if(ge.__hasExternalTextures)je.rebindTextures(_,ze.get(_.texture).__webglTexture,ze.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let He=_.depthTexture;if(ge.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(_.width!==He.image.width||_.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(_)}}let me=_.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(le=!0);let Me=ze.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Me[L])?H=Me[L][W]:H=Me[L],V=!0):_.samples>0&&je.useMultisampledRTT(_)===!1?H=ze.get(_).__webglMultisampledFramebuffer:Array.isArray(Me)?H=Me[W]:H=Me,q.copy(_.viewport),xe.copy(_.scissor),Ee=_.scissorTest}else q.copy(ct).multiplyScalar(Oe).round(),xe.copy(Ce).multiplyScalar(Oe).round(),Ee=xt;if(W!==0&&(H=B),ue.bindFramebuffer(k.FRAMEBUFFER,H)&&ue.drawBuffers(_,H),ue.viewport(q),ue.scissor(xe),ue.setScissorTest(Ee),V){let ge=ze.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,W)}else if(le){let ge=L;for(let me=0;me<_.textures.length;me++){let Me=ze.get(_.textures[me]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+me,Me.__webglTexture,W,ge)}}else if(_!==null&&W!==0){let ge=ze.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ge.__webglTexture,W)}J=-1};function yu(_){let L=ze.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=Ot.textureFormatReadable(_.format),L.__typeReadable=Ot.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,W,H,V,le,ge,me=0){if(!(_&&_.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ze.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Array.isArray(Me)&&(Me=Me[0]),Me){let He=ue.getBoundFramebuffer(k.READ_FRAMEBUFFER);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Me);try{let Je=_.textures[me],pt=Je.format,Pe=Je.type;_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let gt=yu(Je);if(gt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-H&&W>=0&&W<=_.height-V&&k.readPixels(L,W,H,V,K.convert(pt),K.convert(Pe),le)}finally{ue.bindFramebuffer(k.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(_,L,W,H,V,le,ge,me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ze.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Array.isArray(Me)&&(Me=Me[0]),Me)if(L>=0&&L<=_.width-H&&W>=0&&W<=_.height-V){let He=ue.getBoundFramebuffer(k.READ_FRAMEBUFFER);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Me);let Je=_.textures[me],pt=Je.format,Pe=Je.type;_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let gt=yu(Je);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Nt),k.bufferData(k.PIXEL_PACK_BUFFER,le.byteLength,k.STREAM_READ),k.readPixels(L,W,H,V,K.convert(pt),K.convert(Pe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(k.READ_FRAMEBUFFER,He);let wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await p0(k,wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Nt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,le),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Nt),k.deleteSync(wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,W=0){let H=Math.pow(2,-W),V=Math.floor(_.image.width*H),le=Math.floor(_.image.height*H),ge=L!==null?L.x:0,me=L!==null?L.y:0;je.setTexture2D(_,0),ue.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,ge,me,V,le),ue.unbindTexture()},this.copyTextureToTexture=function(_,L,W=null,H=null,V=0,le=0){let ge,me,Me,He,Je,pt,Pe,gt,Nt,wt=_.isCompressedTexture?_.mipmaps[le]:_.image;if(W!==null)ge=W.max.x-W.min.x,me=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,Je=W.min.y,pt=W.isBox3?W.min.z:0;else{let mt=Math.pow(2,-V);ge=Math.floor(_.width*mt),me=Math.floor(_.height*mt),_.isDataArrayTexture?Me=wt.depth:_.isData3DTexture?Me=Math.floor(wt.depth*mt):Me=1,He=0,Je=0,pt=0}H!==null?(Pe=H.x,gt=H.y,Nt=H.z):(Pe=0,gt=0,Nt=0);let Et=K.convert(L.format),kt=K.convert(L.type),ke;L.isData3DTexture?(je.setTexture3D(L,0),ke=k.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(je.setTexture2DArray(L,0),ke=k.TEXTURE_2D_ARRAY):(je.setTexture2D(L,0),ke=k.TEXTURE_2D),ue.activeTexture(k.TEXTURE0),ue.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(k.UNPACK_ALIGNMENT,L.unpackAlignment);let nr=ue.getParameter(k.UNPACK_ROW_LENGTH),ni=ue.getParameter(k.UNPACK_IMAGE_HEIGHT),oi=ue.getParameter(k.UNPACK_SKIP_PIXELS),rr=ue.getParameter(k.UNPACK_SKIP_ROWS),$n=ue.getParameter(k.UNPACK_SKIP_IMAGES);ue.pixelStorei(k.UNPACK_ROW_LENGTH,wt.width),ue.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt.height),ue.pixelStorei(k.UNPACK_SKIP_PIXELS,He),ue.pixelStorei(k.UNPACK_SKIP_ROWS,Je),ue.pixelStorei(k.UNPACK_SKIP_IMAGES,pt);let Ba=_.isDataArrayTexture||_.isData3DTexture,li=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let mt=ze.get(_),jt=ze.get(L),Dr=ze.get(mt.__renderTarget),Mt=ze.get(jt.__renderTarget);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Dr.__webglFramebuffer),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ar=0;ar<Me;ar++)Ba&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(_).__webglTexture,V,pt+ar),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,le,Nt+ar)),k.blitFramebuffer(He,Je,He+ge,Je+me,Pe,gt,Pe+ge,gt+me,k.DEPTH_BUFFER_BIT,k.NEAREST);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||_.isRenderTargetTexture||ze.has(_)){let mt=ze.get(_),jt=ze.get(L);ue.bindFramebuffer(k.READ_FRAMEBUFFER,P),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let Dr=0;Dr<Me;Dr++)Ba?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mt.__webglTexture,V,pt+Dr):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,V),li?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.__webglTexture,le,Nt+Dr):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,jt.__webglTexture,le),V!==0?k.blitFramebuffer(He,Je,He+ge,Je+me,Pe,gt,Pe+ge,gt+me,k.COLOR_BUFFER_BIT,k.NEAREST):li?k.copyTexSubImage3D(ke,le,Pe,gt,Nt+Dr,He,Je,ge,me):k.copyTexSubImage2D(ke,le,Pe,gt,He,Je,ge,me);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else li?_.isDataTexture||_.isData3DTexture?k.texSubImage3D(ke,le,Pe,gt,Nt,ge,me,Me,Et,kt,wt.data):L.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,le,Pe,gt,Nt,wt.width,wt.height,Me,Et,wt.data):k.texSubImage3D(ke,le,Pe,gt,Nt,ge,me,Me,Et,kt,wt):_.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,le,Pe,gt,ge,me,Et,kt,wt.data):_.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,le,Pe,gt,wt.width,wt.height,Et,wt.data):k.texSubImage2D(k.TEXTURE_2D,le,Pe,gt,ge,me,Et,kt,wt);ue.pixelStorei(k.UNPACK_ROW_LENGTH,nr),ue.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ni),ue.pixelStorei(k.UNPACK_SKIP_PIXELS,oi),ue.pixelStorei(k.UNPACK_SKIP_ROWS,rr),ue.pixelStorei(k.UNPACK_SKIP_IMAGES,$n),le===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&k.generateMipmap(ke),ue.unbindTexture()},this.initRenderTarget=function(_){ze.get(_).__webglFramebuffer===void 0&&je.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?je.setTextureCube(_,0):_.isData3DTexture?je.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?je.setTexture2DArray(_,0):je.setTexture2D(_,0),ue.unbindTexture()},this.resetState=function(){$=0,X=0,z=null,ue.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}},Qm=class extends Gd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new An;e.deleteAttribute("uv");let t=new ri({side:mr}),r=new ri,a=new Hy(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let i=new Bt(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let s=new B0(e,r,6),n=new jr;n.position.set(-10.906,2.009,1.846),n.rotation.set(0,-.195,0),n.scale.set(2.328,7.905,4.651),n.updateMatrix(),s.setMatrixAt(0,n.matrix),n.position.set(-5.607,-.754,-.758),n.rotation.set(0,.994,0),n.scale.set(1.97,1.534,3.955),n.updateMatrix(),s.setMatrixAt(1,n.matrix),n.position.set(6.167,.857,7.803),n.rotation.set(0,.561,0),n.scale.set(3.927,6.285,3.687),n.updateMatrix(),s.setMatrixAt(2,n.matrix),n.position.set(-2.017,.018,6.124),n.rotation.set(0,.333,0),n.scale.set(2.002,4.566,2.064),n.updateMatrix(),s.setMatrixAt(3,n.matrix),n.position.set(2.291,-.756,-2.621),n.rotation.set(0,-.286,0),n.scale.set(1.546,1.552,1.496),n.updateMatrix(),s.setMatrixAt(4,n.matrix),n.position.set(-2.193,-.369,-5.547),n.rotation.set(0,.516,0),n.scale.set(3.875,3.487,2.986),n.updateMatrix(),s.setMatrixAt(5,n.matrix),this.add(s);let o=new Bt(e,ys(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let l=new Bt(e,ys(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let c=new Bt(e,ys(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new Bt(e,ys(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new Bt(e,ys(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Bt(e,ys(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ys(e){return new Ay({color:0,emissive:16777215,emissiveIntensity:e})}var hn=new O;function Pr(e,t,r,a,i,s){let n=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;hn.copy(t),hn[a]=0,hn.normalize();let c=.5*n/(n+o),u=1-hn.angleTo(e)/l;return Math.sign(hn[r])===1?u*c:o/(n+o)+c+c*(1-u)}var Ua=class ef extends An{constructor(t=1,r=1,a=1,i=2,s=.1){let n=i*2+1;if(s=Math.min(t/2,r/2,a/2,s),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:r,depth:a,segments:i,radius:s},n===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,u=new O(t,r,a).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,v=h.length/6,y=new O,g=.5/n;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*s,h[m+1]=u.y*Math.sign(l.y)+c.y*s,h[m+2]=u.z*Math.sign(l.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/v)){case 0:y.set(1,0,0),p[x+0]=Pr(y,c,"z","y",s,a),p[x+1]=1-Pr(y,c,"y","z",s,r);break;case 1:y.set(-1,0,0),p[x+0]=1-Pr(y,c,"z","y",s,a),p[x+1]=1-Pr(y,c,"y","z",s,r);break;case 2:y.set(0,1,0),p[x+0]=1-Pr(y,c,"x","z",s,t),p[x+1]=Pr(y,c,"z","x",s,a);break;case 3:y.set(0,-1,0),p[x+0]=1-Pr(y,c,"x","z",s,t),p[x+1]=1-Pr(y,c,"z","x",s,a);break;case 4:y.set(0,0,1),p[x+0]=1-Pr(y,c,"x","y",s,t),p[x+1]=1-Pr(y,c,"y","x",s,r);break;case 5:y.set(0,0,-1),p[x+0]=Pr(y,c,"x","y",s,t),p[x+1]=1-Pr(y,c,"y","x",s,r);break}}static fromJSON(t){return new ef(t.width,t.height,t.depth,t.segments,t.radius)}},sE=new Ed,nE=new O,oE=new ie,lE=new ie,cE=new ie;var QS=new Float64Array(1),dE=new Int32Array(QS.buffer);var af={base:"#0e3f33",accent:"#7d1d3f",clear:!0,bow:!0},pa=af,Ln=e=>new Us({color:e,roughness:.32,metalness:.1,clearcoat:1,clearcoatRoughness:.08}),ai=(e=.2)=>new ri({color:"#e6ebe8",metalness:1,roughness:e}),sf=()=>pa.clear?new Us({color:"#e6fbf3",roughness:.02,transmission:1,thickness:.7,ior:1.5,attenuationColor:new at("#5fa58d"),attenuationDistance:1.6,specularIntensity:1,envMapIntensity:1.5}):new Us({color:pa.base,roughness:.05,transparent:!0,opacity:.5,clearcoat:1,envMapIntensity:2}),vt=(e,t,r,a=[0,0,0],i=[0,0,0])=>{let s=new Bt(t,r);return s.position.set(...a),s.rotation.set(...i),e.add(s),s};function ew(e){vt(e,new Ua(2.1,1.5,1.7,6,.07),Ln(pa.base));let t=ai(.28);if(!pa.bow){vt(e,new Ua(.34,1.52,1.72,3,.05),t),vt(e,new Ua(.62,.44,.03,3,.012),new ri({color:"#f6f8f8",roughness:.7}),[.62,-.3,.86]);return}vt(e,new Ua(.2,1.53,1.73,3,.05),t),vt(e,new Ua(2.13,1.53,.2,3,.05),t),[-1,1].forEach(r=>vt(e,new Oa(.26,.045,16,48),t,[r*.27,.86,0],[.5,0,r*1.05]).scale.set(1.25,.72,2.4)),vt(e,new ll(.11,24,24),t,[0,.82,0]).scale.set(1.1,.8,1.3)}function tw(e){let t=new Us({color:"#f1f3ee",roughness:.62,clearcoat:.15});vt(e,new Ua(2.7,1.8,.1,4,.05),t);let r=new qd;r.moveTo(-1.28,.84),r.lineTo(1.28,.84),r.quadraticCurveTo(.2,-.1,.09,-.16),r.quadraticCurveTo(0,-.21,-.09,-.16),r.quadraticCurveTo(-.2,-.1,-1.28,.84),vt(e,new wm(r,{depth:.025,bevelEnabled:!0,bevelSize:.015,bevelThickness:.012,bevelSegments:3}),new Us({color:"#dfe7e0",roughness:.55,clearcoat:.2}),[0,0,.06]);let a=Ln(pa.accent);vt(e,new Ia(.27,.29,.07,48),a,[0,-.08,.13],[Math.PI/2,0,0]),vt(e,new Oa(.19,.022,12,48),a,[0,-.08,.17]),vt(e,new ll(.06,20,20),a,[0,-.08,.165])}function rw(){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#f7f9f6",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle=pa.base,t.lineWidth=7,t.beginPath(),t.arc(512,170,78,.75,Math.PI*2-.75),t.stroke();for(let a=.75;a<=Math.PI*2-.74;a+=.4)t.beginPath(),t.arc(512+Math.cos(a)*78,170+Math.sin(a)*78,11,0,7),t.fill();t.textAlign="center",t.font='54px "Tenor Sans", Georgia, serif',t.fillText("Research Vault",512,340),t.font='32px "Tenor Sans", Georgia, serif',t.fillText("For research use only",512,402);let r=new Tn(e);return r.colorSpace=tr,r.anisotropy=8,r}function aw(e){let r=(s,n,o,l,c,u=14)=>Array.from({length:u+1},(h,d)=>new ie(s+Math.cos(l+(c-l)*d/u)*o,n+Math.sin(l+(c-l)*d/u)*o)),a=[new ie(0,-1.28),...r(.58,-1.14,.14,-Math.PI/2,0),...r(.36,.44,.36,0,Math.PI/2-.12,20),...r(.47,.9,.1,Math.PI*1.5,Math.PI,8),new ie(.37,1.06),new ie(.44,1.08),new ie(.44,1.16)];vt(e,new Em(a,96),sf()),vt(e,new Ia(.72-.09,.72-.09,.36,64),new ri({color:"#f6f2ff",roughness:.95}),[0,-1.02,0]);let i=new ri({map:rw(),roughness:.6,side:Gr});vt(e,new Ia(.72+.012,.72+.012,.98,96,1,!0,-1.32,2.64),i,[0,-.32,0]),vt(e,new Ia(.47,.47,.26,64),ai(.24),[0,1.18,0]),vt(e,new Ia(.47,.5,.05,64),ai(.24),[0,1.04,0]),vt(e,new Ia(.4,.44,.13,64),Ln(pa.accent),[0,1.37,0])}function iw(e){let t=()=>new Oa(.82,.115,40,140);vt(e,t(),ai(.12),[-.72,.28,0],[.35,.45,0]),vt(e,t(),Ln(pa.base),[.72,.28,0],[-.4,-.5,0]),vt(e,t(),sf(),[0,-.62,0],[1.05,.1,.2])}function sw(e){let t=(r,a)=>{let i=new La;vt(i,new Ia(.86,.86,.17,96),ai(.22)),[.088,-.088].forEach(s=>{vt(i,new Oa(.78,.028,12,96),ai(.12),[0,s,0],[Math.PI/2,0,0]),vt(i,new Oa(.4,.03,12,64,Math.PI*1.55),ai(.12),[0,s,0],[Math.PI/2,0,.7])}),i.position.set(...r),i.rotation.set(...a),e.add(i)};[0,1,2,3,4].forEach(r=>t([-.42+[0,.05,-.04,.03,-.02][r],-.98+r*.185,0],[0,r,0])),t([.78,-.24,.36],[Math.PI/2,0,-.5])}function nw(e){let t=ai(.16),r=new La;vt(r,new Oa(.46,.085,24,96),t,[0,1,0]),[[-.33,1.38],[.33,1.38],[0,.68]].forEach(([a,i])=>vt(r,new Oa(.17,.055,20,64),t,[a,i,0])),vt(r,new ll(.2,48,48),Ln(pa.base),[0,1,0]).scale.set(1,1,.7),vt(r,new Ia(.085,.085,1.95,32),t,[0,-.42,0]),[.42,-1.36].forEach(a=>vt(r,new Oa(.1,.05,16,48),t,[0,a,0],[Math.PI/2,0,0])),vt(r,new Ua(.42,.16,.1,3,.02),t,[.25,-.86,0]),vt(r,new Ua(.52,.2,.1,3,.02),t,[.3,-1.13,0]),r.rotation.z=-.42,e.add(r)}var ow={orders:ew,people:tw,products:aw,network:iw,money:sw,house:nw},rf={orders:[.32,-.62],people:[-.05,-.38],products:[.1,-.2],network:[.15,.2],money:[.42,.1],house:[.05,-.35]};function nf(e,t=af){let r=new La;pa=t,ow[e](r),r.rotation.set(...rf[e],0);let a=new La;return a.add(r),a.userData={id:e,body:r,pose:rf[e]},a}var{S:Kd}=Mi;var zt=(e,t=document)=>t.querySelector(e),ul=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,lf=()=>Promise.all([...document.querySelectorAll('link[rel=stylesheet]:not([href^="http"])')].filter(e=>!e.sheet).map(e=>new Promise(t=>["load","error"].forEach(r=>e.addEventListener(r,t)))));var Nn,cf="rv-next-sound",lw=()=>{try{let e=localStorage.getItem(cf);return e?e==="on":Kd.state.voice!=="off"}catch{return!0}},kn=lw(),df=()=>kn;function uf(){kn=!kn,Nn?.pause();try{localStorage.setItem(cf,kn?"on":"off")}catch{}}function Qd(e){!kn||Kd.state.lang!=="en"||(Nn?.pause(),Nn=new Audio(Ol(`assets/voice/${e}.mp3`)),Nn.volume=.8,Nn.play().catch(()=>{}))}var of;function hf(e,t,r){let a=zt("#toast");clearTimeout(of),a.innerHTML=`<span>${Le(e)}</span>${t?`<button type="button">${F("Undo","撤销","Deshacer")}</button>`:""}`,a.classList.add("on");let i=zt("button",a);i&&(i.onclick=()=>{t(),a.classList.remove("on"),r()}),of=setTimeout(()=>a.classList.remove("on"),t?9e3:4e3)}function pf(e,t=-1){if(!e.actions.length)return"";if(t>=0){let r=e.actions[t],a=r.draft?r.draft():r.sample||"",i=Object.entries(r.picks||{}).map(([s,[n,o]])=>`<label>${Le(n)}<select name="${s}" required><option value="">${F("Choose one","请选择","Elija una opción")}</option>${o.map(l=>[l].flat()).map(([l,c=l])=>`<option value="${Le(l)}">${Le(c)}</option>`).join("")}</select></label>`).join("");return`<form class="ask" data-i="${t}">${i}<label>${Le(r.ask)}${r.draft||!r.sample?`<textarea name="text" rows="${r.draft?6:3}" required minlength="4">${Le(a)}</textarea>`:`<input name="text" required minlength="6" value="${Le(a)}">`}</label><p class="no" role="alert"></p><div class="acts"><button class="btn main" type="submit">${Le(r.label)}</button><button class="btn" type="button" data-do="cancel">${F("Cancel","取消","Cancelar")}</button></div></form>`}return`<div class="acts">${e.actions.map((r,a)=>`<button type="button" class="btn ${r.main?"main":""}" data-do="act" data-i="${a}" ${r.off?"disabled":""}>${Le(r.label)}</button>`).join("")}</div>`}function mf(e,t){if(!e.screened||!t)return"";let r=Kd.C.screen(t);return r.verdict==="ok"?"":F(`This can’t be sent: ${r.rule.toLowerCase()}. Contact details stay on the platform.`,`无法发送：${r.zh}。请勿留下联系方式。`,"No se puede enviar: los datos de contacto no salen de la plataforma.")}var ff=e=>e?`<ul class="checks">${e.map(([t,r])=>`<li class="${r?"ok":"no"}">${Ur(r?"check":"close")}${Le(t)}</li>`).join("")}</ul>`:"",gf=e=>e.talk?`<div class="talk">${e.talk.slice(-4).map(t=>`<div class="${t.mine?"mine":""}"><small>${Le(t.who)}</small><p${t.typed?` lang="${t.typed}"`:""}>${Le(t.text)}</p>${t.other?`<details><summary>${hr()?"原文":"中文"}</summary><p lang="${hr()?"en":"zh"}">${Le(t.other)}</p></details>`:""}</div>`).join("")}</div>`:"";function cw(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),r=t.createLinearGradient(0,0,0,512);[[0,"#c3d5cb"],[.42,"#e3ece6"],[.62,"#d3e0d8"],[1,"#b4c9be"]].forEach(([s,n])=>r.addColorStop(s,n)),t.fillStyle=r,t.fillRect(0,0,512,512);let a=t.createRadialGradient(256,210,10,256,230,260);a.addColorStop(0,"rgba(255,255,255,.75)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,512,512);let i=new Tn(e);return i.colorSpace=tr,i}function dw(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),r=t.createRadialGradient(128,128,4,128,128,126);r.addColorStop(0,"rgba(16,44,36,.46)"),r.addColorStop(.45,"rgba(16,44,36,.16)"),r.addColorStop(1,"rgba(16,44,36,0)"),t.fillStyle=r,t.fillRect(0,0,256,256);let a=new Tn(e);return a.colorSpace=tr,a}var uw={orders:.86,people:.92,products:.7,network:.8,money:.86,house:.74};function vf(e,{onPick:t,onTurn:r}){let a;try{a=new Km({canvas:e,antialias:!0})}catch{return{set(){},show(){},fit(){},relabel(){}}}a.toneMapping=sl,a.toneMappingExposure=.98;let i=new Gd;i.background=cw(),i.environment=new il(a).fromScene(new Qm,.03).texture,i.environmentIntensity=.72;let s=new Um("#ffffff",1.6);s.position.set(3,6,5),i.add(s);let n=new Sr(30,1,.1,60),o={},l=dw(),c=[],u=0,h=0,d=0,p=0,v=!1,y=null,g={y:.6,k:1},m=0,x=!1,S=0,w=!0;function T(P){P.join()!==c.join()&&(c=P,Object.values(o).forEach(U=>U.visible=!1),P.forEach(U=>{if(o[U])return;let $=o[U]=nf(U),X=new Bt(new ol(4,1.5),new Hd({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}));X.position.set(0,-1.5,0),X.rotation.x=-Math.PI/2+.12,$.add(X),i.add($)}))}function E(){let[P,U]=[e.clientWidth,e.clientHeight];if(v=P<=860,a.setPixelRatio(Math.max(1.5,Math.min(devicePixelRatio,v?2:1.75))),a.setSize(P,U,!1),n.aspect=P/U,n.position.set(0,.5,v?15:13.5),n.lookAt(0,0,0),n.updateProjectionMatrix(),y){let $=U/(2*n.position.z*Math.tan(n.fov*Math.PI/360)),X=(y[0]+y[1])/2;g={y:(U/2-X)/$,k:Math.max(.3,Math.min(1,(y[1]-y[0])/(2.3*$)))}}C()}function f(P){let U=ul();c.forEach(($,X)=>{let z=o[$],J=X-u,j=Math.min(1,Math.abs(J));z.visible=Math.abs(J)<2.4&&(d<.98||j<.5);let q=v?3.4:4.7;z.position.set(J*q*(1+d*1.2)-(v?0:d*3.3),g.y*(1-d)+d*(v?3.05:-.15),-j*3.4);let xe=uw[$]*(v?1.05:1.12)*(1-j*.22)*(v?1-d*.42:1+d*.45)*(g.k+(1-g.k)*d);z.scale.setScalar(xe);let{body:Ee,pose:Z}=z.userData;Ee.rotation.y=Z[1]+J*-.5+m+(U?0:Math.sin(P*45e-5+X)*.16),Ee.position.y=U?0:Math.sin(P*7e-4+X*2)*.03})}function M(P){let U=Math.min(60,P-S||16);S=P;let $=ul()?1:1-Math.exp(-U/190);u+=(h-u)*$,d+=(p-d)*$,m+=(0-m)*$*.35,f(P),a.render(i,n),document.hidden||ul()&&Math.abs(h-u)<.001&&Math.abs(p-d)<.001?x=!1:requestAnimationFrame(M)}function C(){x||(x=!0,requestAnimationFrame(M))}document.addEventListener("visibilitychange",C),addEventListener("resize",E);let I=null;e.addEventListener("pointerdown",P=>{P.isPrimary&&(I={x:P.clientX,y:P.clientY,moved:0},e.setPointerCapture(P.pointerId))}),document.addEventListener("pointerdown",P=>!P.isPrimary&&(I=null),!0),e.addEventListener("pointermove",P=>{I&&(I.moved=P.clientX-I.x,p?m=I.moved*.008:u=h-I.moved/(innerWidth*.42),C())});let N=P=>{if(!I)return;let{moved:U}=I;if(I=null,p)return;if(Math.abs(U)>50)return r(U<0?1:-1);if(Math.abs(U)>8||P.type==="pointercancel")return;let $=new Fm;$.setFromCamera(new ie(P.offsetX/e.clientWidth*2-1,1-P.offsetY/e.clientHeight*2),n);let X=$.intersectObjects(c.map(J=>o[J].userData.body),!0)[0];if(!X)return;let z=X.object;for(;z&&!z.userData.id;)z=z.parent;t(c.indexOf(z.userData.id))};e.addEventListener("pointerup",N),e.addEventListener("pointercancel",N);let B=0;return e.addEventListener("wheel",P=>{let U=Math.abs(P.deltaX)>Math.abs(P.deltaY)?P.deltaX:P.deltaY;P.ctrlKey||p||Math.abs(U)<12||Date.now()-B<550||(B=Date.now(),r(Math.sign(U)))},{passive:!0}),E(),{set:T,show(P,U=!1){h=P,p=U?1:0,w&&([u,d,w]=[h,p,!1]),C()},fit(P,U){y=[P,U],E()},relabel(){if(!o.products)return;let P=o.products;i.remove(P),delete o.products;let U=c;c=[],T(U),C()}}}var eu=Math.log(1.3),hw=36,pw=220,mw=900,yf=1200,fw=500,gw=()=>[...document.querySelectorAll("textarea, .ask input, #panel [data-form=gemma] input")].some(e=>e.value.trim()!==e.defaultValue.trim())||[...document.querySelectorAll(".ask select")].some(e=>e.value),vw=()=>(window.visualViewport?.scale??1)>1.02;function bf(e,t){let r=document.documentElement,a=!1,i=!1,s=-yf,n=S=>{r.classList.toggle("pinching",S>0),r.style.setProperty("--pinch",S.toFixed(3))},o=()=>{i=!e(),a=(!i||performance.now()-s<yf)&&!vw()&&!gw()},l=S=>{if(!(!a||i)){if(S<1)return n(S);i=!0,s=performance.now(),n(0),t()}},c=()=>{n(0),a=!1},u=0,h=0,d=([S,w])=>Math.hypot(S.clientX-w.clientX,S.clientY-w.clientY),p=S=>a&&S.cancelable&&S.preventDefault();addEventListener("touchstart",S=>{if((S.touches.length===1||!h)&&(h=S.timeStamp),S.touches.length!==2)return u&&(u=0,c());if(!(!S.cancelable||S.timeStamp-h>fw)){u=d(S.touches)||1,o(),p(S);for(let w of S.touches)["touchend","touchcancel"].forEach(T=>w.target.addEventListener(T,v,{once:!0}))}},{passive:!1}),addEventListener("touchmove",S=>{if(!u||S.touches.length!==2)return;p(S);let w=d(S.touches)||1;l(Math.min(Math.abs(Math.log(w/u))/eu,Math.abs(w-u)/hw))},{passive:!1});let v=S=>{S.touches.length||(h=0),!(!u||S.touches.length>1)&&(u=0,c())};addEventListener("touchend",v),addEventListener("touchcancel",v),addEventListener("gesturestart",S=>{u||o(),p(S)},{passive:!1}),addEventListener("gesturechange",S=>{p(S),u||l(Math.abs(Math.log(S.scale))/eu)},{passive:!1}),addEventListener("gestureend",()=>!u&&c());let y=!1,g=0,m=0,x=0;addEventListener("keydown",S=>y=S.ctrlKey),addEventListener("keyup",S=>y=S.ctrlKey),addEventListener("contextmenu",()=>y=!1),addEventListener("blur",()=>y=!1),addEventListener("wheel",S=>{if(!S.ctrlKey||y)return;if(!m){if(Math.abs(S.deltaY)>60)return;g=0,o(),Math.sign(S.deltaY)===x&&performance.now()-s<mw&&(a=i=!0)}p(S),g+=S.deltaY*(S.deltaMode?16:1);let w=!i;l(Math.abs(g)/100/eu),w&&i&&(x=-Math.sign(g)),clearTimeout(m),m=setTimeout(()=>(m=0,c()),pw)},{passive:!1})}var yw=["your layout","your Figma","luxury","your colors today","the calm one","Gemma runs it"].map((e,t)=>({id:String(t+1),name:e,fresh:t>3})),_f="index.html",bw=({id:e,fresh:t})=>t?`look${e}.html`:`${_f}?look=${e}`,_w=(e,t,r,a)=>t&&!e.fresh?`<button data-act="look" data-id="${e.id}" ${r}>${a}</button>`:`<a href="${bw(e)}" ${r}>${a}</a>`;function xw(e,t=!1){let r=i=>i===e?'aria-current="page"':"";return`<nav class="six" aria-label="The six looks">${t?`<button data-act="looks" ${r("all")}>All</button>`:`<a href="${_f}">All</a>`}${yw.map(i=>_w(i,t,`aria-label="Look ${i.id}" ${r(i.id)}`,i.id)).join("")}</nav>`}var tu=e=>document.getElementById("six").innerHTML=`${xw(e)}<span>Mock-up with sample data</span>`;var{S:Dn}=Mi,$a=ea(),vr=0,ii=-1,iu="",Tt=null,fl={metric:"sales",by:"vendor"},pl=new Set,In=new Set,gl=null,su={},xf=6,kr=()=>decodeURIComponent(location.hash.slice(2)).split("/").filter(Boolean),zi=(...e)=>location.hash="#/"+e.map(encodeURIComponent).join("/"),ru=()=>Dn.state.role,ou=()=>as(In).filter(e=>!In.has(e.id)),vl=()=>ou().filter(e=>!pl.has(e.id)&&(!gl||gl.includes(e.id)));await lf();var On=vf(zt("#stage"),{onPick:e=>e===vr?zi($a[e].id):Un(e),onTurn:e=>Un(Math.max(0,Math.min($a.length-1,vr+e)))});function Un(e){let t=Af();vr=e,On.show(vr),Mf(),t&&zt(`[data-at="${vr}"]`)?.focus()}function Sw(){let e=rn();zt("#top").innerHTML=`<button class="brand" data-go="" aria-label="${F("Home","首页","Inicio")}"><img src="assets/mark.svg" alt=""><span>Research Vault</span></button>
    <button data-go="find" aria-label="${F("Find","搜索","Buscar")}">${Ur("search")}<span class="w">${F("Find","搜索","Buscar")}</span></button>
    <button data-go="gemma" aria-label="Gemma"><img src="assets/gemma-head.svg" alt=""><span class="w">Gemma</span></button>
    <button data-go="lang" aria-label="Language"><span lang="${Dn.state.lang}">${no.find(([t])=>t===Dn.state.lang)[2]}</span></button>
    <button data-go="me">${Le(e.name)}</button>`}function Mf(){let e=$a[vr],t=ou().length,r=Math.max(1,Math.round(t*.6));zt("#home").innerHTML=`<div class="hello"><p>${F("Good afternoon, ","下午好，","Buenas tardes, ")}${Le(rn().name)}</p>${t?`<button class="begin" data-go="today">${F(`${et(t,"thing")} for you, about ${et(r,"minute")}`,`${t} 件事待处理，约 ${r} 分钟`,`${t} ${t===1?"asunto":"asuntos"} para usted, aprox. ${r} min`)}</button>`:`<p class="begin" style="border:0">${F("Nothing needs you today.","今天没有待办事项。","Hoy no hay nada pendiente.")}</p>`}</div>
    <div class="now"><h1>${Le(e.name)}</h1><p class="${e.n?"late":""}">${Le(e.line)}</p><button class="btn main" data-go="${e.id}">${F("Open","打开","Abrir")}</button>
    <nav aria-label="${F("Rooms","栏目","Secciones")}">${$a.map((a,i)=>`<button data-at="${i}" ${i===vr?'aria-current="true"':""}>${Le(a.name)}${a.n?"<i></i>":""}</button>`).join("")}</nav></div>`,lu()}function lu(){let[e,t]=[zt("#home .hello"),zt("#home .now")];t&&On.fit(e.offsetTop+e.offsetHeight+8,t.offsetTop-4)}addEventListener("resize",lu);var Mr=(e,t="")=>`<div class="bar"><button data-go="${e}">${Ur("back")}${F("Back","返回","Atrás")}</button><span>${t}</span></div>`,Ef=e=>e?`<div class="gem"><img src="assets/gemma-head.svg" alt="Gemma"><p>${Le(e)}</p></div>`:"",ww=(e,t)=>`<li><button data-go="${Le(t)}"><b>${Le(e.title)}</b><small>${Le(e.sub)}</small><span class="r ${e.bad?"late":""}">${e.amount?`<em>${e.amount}</em>`:""}${Le(e.tag||"")}</span></button></li>`,nu=(e,t)=>`<ul class="rows">${e.map(r=>ww(r,`${t}/${r.id}`)).join("")}</ul>`;function hl(e,t=e.title){return`<h1 class="${t.length>26?"long":""}">${Le(t)}</h1><p class="lead">${t===e.title?Le(e.sub):hr()?`${Le(Ar(e.title))}：${Le(Ar(e.sub))}`:`${Le(e.title)}. ${Le(e.sub)}`}${e.tag?`<br><span class="${e.bad?"late":""}">${Le(e.tag)}</span>`:""}</p>
    ${e.amount?`<span class="num">${e.amount}</span>`:""}${e.stack?`<p class="lead">${e.stack.map(Le).join(", ")} ${F("and others","等","y más")}</p>`:""}${Ef(e.gemma)}${gf(e)}${ff(e.checks)}${pf(e,ii)}
    ${e.facts.length?`<dl class="facts">${e.facts.map(([r,a])=>`<dt>${Le(r)}</dt><dd>${Le(a)}</dd>`).join("")}</dl>`:""}`}function Mw(e,t){let r=e/3,a=10**Math.floor(Math.log10(r)),i=[1,2,2.5,5,10].filter(n=>t!==""||n!==2.5||a>1),s=Math.max(a*i.find(n=>n*a>=r),t==="d"?0:1);return Array.from({length:Math.floor(e/s)},(n,o)=>(o+1)*s)}function Sf(e,t,r=[]){let a=[...r.slice(1-e||r.length),...t],i=a.length-t.length;return t.map((s,n)=>{let o=a.slice(Math.max(0,n+i+1-e),n+i+1).filter(l=>l!==null);return o.length?o.reduce((l,c)=>l+c,0)/o.length:null})}function Ew(e){let t=e.days<=30?1:7,r=e.days===7?1:3,a=e.line.length-1,i=e.unit==="d",s=T=>i?T.map(E=>E>0?E:null):T,n=Sf(r,s(e.was)),o=Sf(r,s(e.line).slice(0,e.line.length-(i?Math.ceil(e.now/t):0)),s(e.was)),l=Math.max(...o,...n,.1)*1.05,c=T=>100-T/l*97,u=T=>T.flatMap((E,f)=>E===null?[]:[`${(f/a*600).toFixed(1)} ${(c(E)*1.7).toFixed(1)}`]).map((E,f)=>`${f?"L":"M"}${E}`).join(""),h=T=>e.unit==="$"?"$"+Jl(T):i||T<10&&T%1>.05&&T%1<.95?T.toFixed(1):Si(T,""),d=[0,...Mw(l,e.unit)].map(T=>`<span style="top:${c(T).toFixed(1)}%">${Number.isInteger(T)?h(T).replace(".0",""):h(T)}</span>`),p=o.flatMap((T,E)=>T===null?[]:[E]),v=p.at(-1),y=o.indexOf(Math.max(...o)),g=T=>T===y||o[p.at(-2)]<=o[T]?"":o[T]>l*.2?"under":"before",m=(p.length?v-y>=a*.2?[y,v]:[y]:[]).map(T=>`<b class="${g(T)}" style="--x:${(T/a).toFixed(3)};top:${c(o[T]).toFixed(1)}%">${h(o[T])}</b>`),x=[0,.5,1].map(T=>`<span>${Le(dr(e.labels[Math.round(T*a)]))}</span>`),S=i?F("By order date","按下单日期","Por fecha del pedido"):t===1?F("Per day","每日","Por día"):F("Per week","每周","Por semana"),w=r===1?"":t===1?F(" (three-day average)","（三日平均）"," (media de tres días)"):F(" (three-week average)","（三周平均）"," (media de tres semanas)");return`<div class="graph"><div aria-hidden="true">${d.join("")}</div><svg class="plot" viewBox="0 0 600 170" preserveAspectRatio="none" role="img" aria-label="${e.name}, last ${e.days} days"><path class="was" d="${u(n)}"/><path d="${u(o)}"/></svg>${m.join("")}</div><p class="days">${x.join("")}</p><p class="key">${F(`${S}${w}. Dotted: the ${e.days} days before.`,`${S}${w}。虚线为此前 ${e.days} 天。`,`${S}${w}. Con puntos: los ${e.days} días anteriores.`)}</p>`}function wf(e,t){let r=Math.max(...e.parts.map(s=>s.value),1),a=s=>e.unit==="d"||!e.now?"":` <small>${Math.round(s/e.now*100)}%</small>`,i=Math.abs(e.move)<3||(e.lowIsGood?e.move<0:e.move>0);return`${t?`<div class="tabs" role="group" aria-label="What to look at">${Object.entries(tn).map(([s,[n]])=>`<button data-metric="${s}" aria-pressed="${s===e.metric}">${n}</button>`).join("")}</div>`:""}
    <span class="num">${Si(e.now,e.unit)}</span><p class="${i?"":"late"}">${e.move===0?"Same as before":`${Math.abs(e.move)}% ${e.move>0?"more":"less"} than the ${e.days} days before`}</p>${Ew(e)}
    ${t?`<div class="tabs" role="group" aria-label="Split by">${[["vendor","Vendors"],["store","Communities"],["product","Products"]].map(([s,n])=>`<button data-by="${s}" aria-pressed="${s===e.by}">${n}</button>`).join("")}</div>`:""}
    <ul class="parts">${e.parts.map(s=>`<li><span>${Le(s.name)}</span><span>${Si(s.value,e.unit)}${a(s.value)}</span><i style="--w:${Math.round(s.value/r*100)}%"></i></li>`).join("")}</ul>`}function Fa(){let[e,t,r]=kr();if(e==="today")return vl()[0];if(e==="gemma")return Tt?.items?.find(i=>i.id===t);if(e==="find")return wi(t||"").find(i=>i.id===r);let a=rs(e,t);return r&&a?.items?a.items().find(i=>i.id===r):null}var au=()=>`<h1>${F("This one is done.","已处理。","Esto ya está.")}</h1>`;function Tw(){let[e,t,r]=kr();if(!e)return"";if(e==="today"){let l=vl(),c=l[0];return c?`${Mr("",F(`${l.length} to go`,`还剩 ${l.length} 件`,`${l.length===1?"Queda":"Quedan"} ${l.length}`))}${hl(c,c.ask)}<button class="more" data-do="later">${F("Leave it for later","稍后处理","Dejar para después")}</button>`:`${Mr("")}<h1>${F("That’s everything.","全部处理完毕。","Eso es todo.")}</h1><p class="lead">${F("The rest can wait. Enjoy your day.","其余的可以稍后处理，祝您愉快。","Que tenga un buen día.")}</p><div class="acts"><button class="btn main" data-go="">${F("Done","完成","Listo")}</button></div>`}if(e==="me")return`${Mr("")}<h1>${Le(rn().name)}</h1><p class="lead">See it as someone else. Each person only gets their own rooms.</p><ul class="rows">${oo.map(l=>`<li><button data-role="${l.id}"><b>${Le(l.name)}</b><small>${l.what}</small><span class="r">${l.id===ru()?"You’re here":""}</span></button></li>`).join("")}</ul>
    <button class="more" data-do="sound">${df()?F("Mute Gemma","关闭 Gemma 的声音","Silenciar a Gemma"):F("Unmute Gemma","打开 Gemma 的声音","Activar la voz de Gemma")}</button><p class="key">A mock-up with sample data. Nothing here touches the live site.</p>`;if(e==="lang")return`${Mr("")}<h1>Language</h1><ul class="rows big">${no.map(([l,c])=>`<li><button data-lang="${l}"><b lang="${l}">${c}</b><span class="r">${l===Dn.state.lang?Ur("check"):""}</span></button></li>`).join("")}</ul>`;if(e==="find"){let l=wi(t||"");return r?`${Mr(`find/${t}`)}${Fa()?hl(Fa()):au()}`:`${Mr("")}<h1>${F("Find anything","搜索","Buscar")}</h1><form class="find" data-form="find"><input name="q" value="${Le(t||"")}" placeholder="${F("A name or an order number","姓名或订单号","Un nombre o un pedido")}" aria-label="${F("Search","搜索","Buscar")}" autocomplete="off"></form><div id="hits" aria-live="polite">${t?Tf(l,t):""}</div>`}if(e==="gemma")return t?`${Mr("gemma")}${Fa()?hl(Fa()):au()}`:`${Mr("")}<h1>${F("Ask me anything","有什么可以帮您？","Pregúnteme")}</h1><form class="find" data-form="gemma"><input name="q" placeholder="${rc()[0]}" aria-label="${F("Your question","您的问题","Su pregunta")}" autocomplete="off"><button class="btn main">${F("Ask","提问","Preguntar")}</button></form>
      ${Tt?`${Ef(Tt.say)}${Tt.chart?wf(Tt.chart):""}${Tt.items?.length?nu(Tt.items,"gemma"):""}`:""}${!Tt||Tt.ideas?`<div class="ideas">${rc().map(l=>`<button class="more" data-idea="${Le(l)}">${Le(l)}</button>`).join("")}</div>`:""}`;let a=lo(e);if(!a)return`${Mr("")}<h1>${F("This room isn’t yours to open","您无权打开此栏目","Esta sección no es suya")}</h1>`;let i=t&&rs(e,t),s=a.shelves.length===1;if(!i&&!s)return`${Mr("")}<h1>${Le(a.name)}</h1><p class="lead">${Le(a.line)}</p><ul class="rows big">${a.shelves.map(l=>`<li><button data-go="${a.id}/${l.id}"><b>${Le(l.name)}</b><span class="r ${l.bad?"late":""}">${l.n??""}</span></button></li>`).join("")}</ul>`;let n=i||a.shelves[0];if(r)return`${Mr(s?e:`${e}/${t}`)}${Fa()?hl(Fa()):au()}`;if(n.chart)return`${Mr(s?"":e)}<h1>${Le(n.name)}</h1>${wf(ru()==="exec"?xi(fl.metric,fl.by):xi(n.chart.metric,n.chart.by,30,n.chart.only),ru()==="exec")}`;let o=n.items();return`${Mr(s?"":e)}<h1>${Le(n.name)}</h1>${o.length?nu(iu===`${e}/${n.id}`?o:o.slice(0,xf),`${e}/${n.id}`):`<p class="lead">${F("Nothing here. All done.","暂无内容。","No hay nada aquí.")}</p>`}${iu!==`${e}/${n.id}`&&o.length>xf?`<button class="more" data-do="all" data-list="${e}/${n.id}">${F(`Show all ${o.length}`,`显示全部 ${o.length} 个`,`Ver todo (${o.length})`)}</button>`:""}`}var Tf=(e,t)=>e.length?nu(e,`find/${t}`):`<p class="lead">${F("Nothing by that name.","没有找到。","No encontré nada.")}</p>`,Af=()=>{let e=document.activeElement?.dataset||{},t=["at","metric","by"].find(r=>r in e);return t&&`[data-${t}="${e[t]}"]`},ml="";function Vi(e=!1){if(kr()[0]==="gemma"&&kr()[1]&&!Tt)return location.replace("#/gemma");let t=e&&Af();$a=ea(),vr=Math.min(vr,$a.length-1);let[r]=kr(),a=zt("#panel");document.documentElement.lang=Dn.state.lang,document.body.classList.toggle("away",!!r),Sw(),Mf(),r?(a.innerHTML=`<div class="${e?"":"in"}">${Tw()}</div>`,t&&zt(t)?.focus({preventScroll:!0}),e||((ml!==location.hash&&zt("input[name=q]",a)||a).focus({preventScroll:!0}),a.scrollTop=su[location.hash]||0,delete su[location.hash])):ml.length>2&&zt("#home .now .btn")?.focus({preventScroll:!0}),ml=location.hash;let i=r==="today"?vl()[0]?.room:r==="gemma"?Tt?.room:r,s=$a.findIndex(n=>n.id===i);s>=0&&(vr=s),On.set($a.map(n=>n.id)),On.show(vr,!!r)}function Rf(e,t,r,a){let i=e.actions[t],s=Ql(i,r,a),n=Tt,o=Tt?.items;ii=-1,(i.draft||i.safe)&&Qd("gotthis"),hf(i.said,()=>{s(),In.delete(e.id),n&&(n.items=o)},()=>{ii=-1,Vi(!0)});let[l,c,u]=kr();l==="gemma"&&(Tt.items=Tt.items.filter(h=>h.id!==e.id)),l!=="today"&&u?zi(l,c):l==="gemma"&&zi("gemma"),l==="today"&&(vl()[0]?.id===e.id&&In.add(e.id),Vi())}function Cf(e){Tt=ac(e),(Tt.chart||Tt.items?.length&&!Tt.no)&&Qd(Tt.chart?"r6":"found"),Vi()}document.addEventListener("click",e=>{let t=e.target.closest("button");if(!t)return;let r=t.dataset;if(r.at)return Un(Number(r.at));if(r.role)return Kl(r.role),pl.clear(),In.clear(),gl=null,Tt=null,zt("#toast").classList.remove("on"),vr=0,zi("");if(r.lang)return ql(r.lang),tu("5"),Tt?.q&&(Tt=ac(Tt.q)),zi("");if(r.idea)return Cf(r.idea);if(r.metric||r.by)return fl={...fl,...r.metric?{metric:r.metric}:{by:r.by}},Vi(!0);if("go"in r)return ii=-1,r.go==="today"&&(pl.clear(),gl=ou().map(a=>a.id)),kr().length<r.go.split("/").length&&(su[location.hash]=zt("#panel").scrollTop),r.go==="gemma"&&kr()[0]!=="gemma"&&(Tt=null),zi(...r.go.split("/"));if(r.do==="all"&&(iu=r.list),r.do==="sound"&&uf(),r.do==="cancel"&&(ii=-1),r.do==="later"&&(pl.add(Fa().id),ii=-1),r.do==="act"){let a=Fa();if(!a.actions[Number(r.i)].ask)return Rf(a,Number(r.i));ii=Number(r.i)}r.do&&(Vi(r.do!=="later"),zt(".ask select, .ask textarea, .ask input")?.focus())});document.addEventListener("submit",e=>{e.preventDefault();let t=e.target,r=t.elements.q?.value.trim();if(t.dataset.form==="gemma")return r&&Cf(r);if(t.dataset.form==="find"){let n=zt("#hits button");return n?n.focus():t.elements.q.blur()}let a=Fa(),i=t.elements.text.value.trim(),s=mf(a.actions[Number(t.dataset.i)],i);s?zt(".no",t).textContent=s:Rf(a,Number(t.dataset.i),i,Object.fromEntries(new FormData(t)))});document.addEventListener("input",e=>{if(e.target.closest("[data-form=find]")){let t=e.target.value.trim();history.replaceState(null,"","#/find"+(t?"/"+encodeURIComponent(t):"")),ml=location.hash,zt("#hits").innerHTML=t.length>1?Tf(wi(t),t):""}});document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&kr().length&&zi(...kr().slice(0,-1)),!kr().length&&(e.key==="ArrowRight"&&Un(Math.min($a.length-1,vr+1)),e.key==="ArrowLeft"&&Un(Math.max(0,vr-1))))});bf(()=>kr().length>0,()=>zt("#panel .bar [data-go]")?.click());addEventListener("hashchange",()=>{ii=-1,Vi()});document.fonts.ready.then(()=>{On.relabel(),lu()});eh();rh(document.body);tu("5");Vi();
