var I0=Object.create;var ul=Object.defineProperty;var L0=Object.getOwnPropertyDescriptor;var D0=Object.getOwnPropertyNames;var U0=Object.getPrototypeOf,k0=Object.prototype.hasOwnProperty;var z0=n=>{throw TypeError(n)};var N0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},sa=(n,e)=>{for(var t in e)ul(n,t,{get:e[t],enumerable:!0})},F0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of D0(e))!k0.call(n,s)&&s!==t&&ul(n,s,{get:()=>e[s],enumerable:!(i=L0(e,s))||i.enumerable});return n};var bd=(n,e,t)=>(t=n!=null?I0(U0(n)):{},F0(e||!n||!n.__esModule?ul(t,"default",{value:n,enumerable:!0}):t,n));var jr=(n,e,t)=>e.has(n)?z0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var qf=N0((RS,Xf)=>{"use strict";var Ae={};Ae.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Ae.localCName=Ae.generateIdentifier();Ae.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};Ae.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};Ae.getDescription=function(n){let e=Ae.splitSections(n);return e&&e[0]};Ae.getMediaSections=function(n){let e=Ae.splitSections(n);return e.shift(),e};Ae.matchPrefix=function(n,e){return Ae.splitLines(n).filter(t=>t.indexOf(e)===0)};Ae.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};Ae.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};Ae.parseIceOptions=function(n){return n.substring(14).split(" ")};Ae.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};Ae.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};Ae.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};Ae.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};Ae.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};Ae.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};Ae.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};Ae.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};Ae.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};Ae.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};Ae.getMid=function(n){let e=Ae.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};Ae.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};Ae.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:Ae.matchPrefix(n+e,"a=fingerprint:").map(Ae.parseFingerprint)}};Ae.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};Ae.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};Ae.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?Ae.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};Ae.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};Ae.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};Ae.getCryptoParameters=function(n,e){return Ae.matchPrefix(n+e,"a=crypto:").map(Ae.parseCryptoLine)};Ae.getIceParameters=function(n,e){let t=Ae.matchPrefix(n+e,"a=ice-ufrag:")[0],i=Ae.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};Ae.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};Ae.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=Ae.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=Ae.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=Ae.parseRtpMap(a),l=Ae.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?Ae.parseFmtp(l[0]):{},c.rtcpFeedback=Ae.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(Ae.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}Ae.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(Ae.parseExtmap(r))});let s=Ae.matchPrefix(n,"a=rtcp-fb:* ").map(Ae.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};Ae.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=Ae.writeRtpMap(s),t+=Ae.writeFmtp(s),t+=Ae.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=Ae.writeExtmap(s)}),t};Ae.parseRtpEncodingParameters=function(n){let e=[],t=Ae.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=Ae.matchPrefix(n,"a=ssrc:").map(h=>Ae.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=Ae.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=Ae.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};Ae.parseRtcpParameters=function(n){let e={},t=Ae.matchPrefix(n,"a=ssrc:").map(r=>Ae.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=Ae.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=Ae.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};Ae.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};Ae.parseMsid=function(n){let e,t=Ae.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=Ae.matchPrefix(n,"a=ssrc:").map(s=>Ae.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};Ae.parseSctpDescription=function(n){let e=Ae.parseMLine(n),t=Ae.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=Ae.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=Ae.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};Ae.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};Ae.generateSessionId=function(){return Math.random().toString().substr(2,22)};Ae.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=Ae.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Ae.getDirection=function(n,e){let t=Ae.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?Ae.getDirection(e):"sendrecv"};Ae.getKind=function(n){return Ae.splitLines(n)[0].split(" ")[0].substring(2)};Ae.isRejected=function(n){return n.split(" ",2)[1]==="0"};Ae.parseMLine=function(n){let t=Ae.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};Ae.parseOLine=function(n){let t=Ae.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};Ae.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=Ae.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Xf=="object"&&(Xf.exports=Ae)});var wi=[{cx:0,cz:-4.6,rx:12.6,rz:7.6,h:2.6,ramps:[[-6.6,2.6],[6.6,2.6],[-12.4,-4.6],[12.4,-4.6]]},{cx:0,cz:-8.4,rx:7,rz:4.8,h:2.6,ramps:[[-3.4,-3.9],[3.4,-3.9]]}],_s={edge:.42,ramp:2.3,rampR:2.7,climb:1.05},Ut={half:1.8,flat:.95,depth:.9,x0:13.5,fade:1.6,ice:12},jt={x:0,z:-8.8,r:1.35,ring:3,powder:15,cooldown:25},Js=3,Qr=Ut.ice*2/3,eo=1,fl=(n,e,t)=>n<e?e:n>t?t:n,Sd=(n,e,t)=>{let i=fl((t-n)/(e-n),0,1);return i*i*(3-2*i)};function Gi(n,e=eo){let t=n/13;return e*(4.8+4.7*(1-t*t))}function O0(n){return fl((Ut.x0+Ut.fade-Math.abs(n))/Ut.fade,0,1)}function Ed(n,e,t){let i=wi[n],s=(Math.hypot((e-i.cx)/i.rx,(t-i.cz)/i.rz)-1)*Math.min(i.rx,i.rz)*1.15,r=_s.edge;for(let[o,a]of i.ramps){let c=1-Math.hypot(e-o,t-a)/_s.rampR;c>0&&(r=Math.max(r,_s.edge+(_s.ramp-_s.edge)*Sd(0,.6,c)))}return Sd(r,-r,s)}function Td(n,e){return Ed(1,n,e)}function Tt(n,e){let t=0;for(let s=0;s<wi.length;s++)t+=wi[s].h*Ed(s,n,e);let i=O0(n);if(i>0){let s=Math.abs(e-Gi(n));if(s<Ut.half){let r=s<Ut.flat?1:.5*(1+Math.cos(Math.PI*(s-Ut.flat)/(Ut.half-Ut.flat)));t-=Ut.depth*r*i}}return t}function to(n,e){return[(Tt(n+.06,e)-Tt(n-.06,e))/(2*.06),(Tt(n,e+.06)-Tt(n,e-.06))/(2*.06)]}function dl(n,e){return Math.round(Tt(n,e)/wi[0].h)}function ra(n,e){return Math.abs(n)<=Ut.ice&&Math.abs(e-Gi(n))<Ut.flat}function oa(n){return fl(Math.floor((n+Ut.ice)/Qr),0,Js-1)}function wd(n){let e=wi[n-1];return e?e.ramps.map(([t,i])=>{let s=t-e.cx,r=i-e.cz,o=Math.hypot(s/e.rx,r/e.rz)||1,a=s/o/e.rx,c=r/o/e.rz,l=Math.hypot(a,c)||1,h=a/l,u=c/l;return{foot:[t+h*2.6,i+u*2.6],top:[t-h*2.4,i-u*2.4]}}):[]}var _t={hx:20,hz:12},gl=120,Vt={mediumAt:.7,largeAt:1.15,max:1.6,start:.32},Cd=20,Pn=.6,pl=.72,B0=7;var aa=0,Ks=[{x:-14.6,z:-9.6,r:.7,h:4.5},{x:14.6,z:-9.6,r:.7,h:4.5},{x:-8.4,z:-3.2,r:.85,h:1.4,rock:!0},{x:8.4,z:-3.2,r:.85,h:1.4,rock:!0}];function Ad(n){let e=n===0?-1:1,t=e*17.4,i=[],s=4.3,r=7;for(let o=0;o<r;o++){let a=(-62+124*o/(r-1))*Math.PI/180,c=-e*Math.cos(a),l=Math.sin(a),h=-l,u=c;i.push({x:t+c*s,z:l*s,rot:Math.atan2(-u,h)})}return{flag:{x:t,z:0},slots:i}}var $t=[Ad(0),Ad(1)],Rd=[[-13.5,-3],[-13.5,3],[13.5,-3],[13.5,3]];function xl(n,e={}){let t=e.skill!=null?e.skill:.6,i=1,s=1,r={t:0,dur:e.dur||gl,sun:!1,over:!1,winner:-1,reason:"",teams:[{flagHp:3,hits:0,shield:!0},{flagHp:3,hits:0,shield:!0}],players:n.map((x,U)=>{let R=Rd[o(n,U)];return{i:U,char:x.char,name:x.name,team:x.team,isBot:!!x.isBot,x:R[0],z:R[1],vx:0,vz:0,face:x.team===0?0:Math.PI,carry:0,stun:0,stunKind:0,dodge:0,dodgeCd:0,throwT:9,hitT:9,hits:0,flagHits:0,bricks:0,aHeld:0,prevA:!1,ap:0,bp:0,dunkSpawn:!1,bellT:0}}),balls:[],slots:[$t[0].slots.map(()=>2),$t[1].slots.map(()=>2)],ice:new Array(Js).fill(0),powder:0,bellCd:0,events:[]};function o(x,U){let R=x[U].team,I=x.slice(0,U).filter(Q=>Q.team===R).length;return R*2+Math.min(I,1)}function a(x,U){r.events.push({id:s++,at:r.t,type:x,...U})}let c=n.map((x,U)=>x.isBot?j(U):null),l=(x,U,R,I)=>(x-R)**2+(U-I)**2,h=(x,U,R)=>x<U?U:x>R?R:x;function u(x){return r.ice[x]>0&&r.ice[x]<4.2}function f(x,U,R){x.stun>0&&x.stunKind===3||(x.stun=Math.max(x.stun,R),x.stunKind=U,x.hitT=0,x.carry&&(a("drop",{x:x.x,z:x.z,r:x.carry}),x.carry=0))}function d(x,U,R){let I=r.players[U.owner];f(x,R==="large"?2:1,R==="large"?2:R==="medium"?1.4:1),r.teams[U.team].hits++,I&&I.hits++,a("hitPlayer",{x:x.x,z:x.z,p:x.i,by:U.owner,kind:R})}function m(x){return r.slots[x].reduce((U,R)=>U+R,0)>B0}function v(x,U){let R=r.teams[x];if(R.flagHp<=0)return;if(m(x)){a("shieldHit",{team:x});return}R.flagHp--;let I=r.players[U.owner];I&&I.flagHits++,a("flagHit",{team:x,hp:R.flagHp,by:U.owner}),R.flagHp<=0&&g(1-x,"flag")}function g(x,U){r.over||(r.over=!0,r.winner=x,r.reason=U,a("over",{winner:x,reason:U}))}function p(x,U,R,I,Q=1){let ee=1-x.team,J=$t[ee].flag,me={x:x.x+U*I,z:x.z+R*I,d:I},xe=[];r.teams[ee].flagHp>0&&!m(ee)&&xe.push({x:J.x,z:J.z,cone:.5,max:22*Q});for(let re of r.players)re.team===ee&&re.stun<=0&&xe.push({x:re.x+re.vx*.5,z:re.z+re.vz*.5,cone:.35,max:17*Q});let K=1/0;for(let re of xe){let de=re.x-x.x,ye=re.z-x.z,Me=Math.hypot(de,ye);if(Me<3||Me>re.max)continue;let pe=Math.abs(ml(Math.atan2(ye,de),Math.atan2(R,U)));if(pe>re.cone)continue;let N=pe*10+Me*.1;N<K&&(K=N,me.x=re.x,me.z=re.z,me.d=Me)}return me}function T(x){let U=x.carry;x.carry=0,x.throwT=0;let R=Math.cos(x.face),I=Math.sin(x.face),Q=Tt(x.x,x.z);if(U<Vt.mediumAt){let ee=p(x,R,I,12),J=Math.max(.2,ee.d/21),me=4.5+h((Tt(ee.x,ee.z)-Q)/J,-6,8);r.balls.push({id:i++,kind:"small",r:.26,x:x.x+R*.8,y:Q+1.2,z:x.z+I*.8,vx:R*21+x.vx*.2,vy:me,vz:I*21+x.vz*.2,owner:x.i,team:x.team,age:0}),a("throw",{p:x.i,kind:"small"})}else if(U<Vt.largeAt){let ee=1+.12*Math.max(0,Q),J=p(x,R,I,13*ee,ee),me=Math.random()*1.1,xe=Math.random()*6.283;J.x+=Math.cos(xe)*me,J.z+=Math.sin(xe)*me;let K=x.x+R*.8,re=x.z+I*.8,de=Q+1.5,ye=Tt(J.x,J.z),pe=.85+Math.hypot(J.x-K,J.z-re)/32;r.balls.push({id:i++,kind:"medium",r:.42,x:K,y:de,z:re,vx:(J.x-K)/pe,vy:(.5*Cd*pe*pe+ye-de)/pe,vz:(J.z-re)/pe,owner:x.i,team:x.team,age:0,tx:J.x,tz:J.z}),a("throw",{p:x.i,kind:"medium"})}else r.balls.push({id:i++,kind:"large",r:U,x:x.x+R*(Pn+U+.05),y:Q+U,z:x.z+I*(Pn+U+.05),vx:R*14,vy:0,vz:I*14,owner:x.i,team:x.team,age:0,hitSlots:{}}),a("kick",{p:x.i})}function S(x){if(x.carry<Vt.largeAt)return!1;let U=r.slots[x.team],R=$t[x.team].slots,I=-1,Q=2.8*2.8+(x.carry+.6)**2;for(let ee=0;ee<R.length;ee++){if(U[ee]>=2)continue;let J=l(x.x+Math.cos(x.face)*(x.carry+.6),x.z+Math.sin(x.face)*(x.carry+.6),R[ee].x,R[ee].z)+U[ee]*2;J<Q&&(Q=J,I=ee)}return I<0?!1:(U[I]++,x.carry=0,x.throwT=0,a("build",{team:x.team,slot:I,h:U[I],p:x.i}),!0)}function y(x,U){if(!r.over){r.t+=U,!r.sun&&r.t>=r.dur/2&&(r.sun=!0,a("sun",{})),r.powder=Math.max(0,r.powder-U),r.bellCd=Math.max(0,r.bellCd-U);for(let R=0;R<Js;R++)r.ice[R]>0&&(r.ice[R]=Math.max(0,r.ice[R]-U),r.ice[R]===0&&a("iceFix",{seg:R}));r.players.forEach((R,I)=>{let Q=R.isBot?c[I](U):x[I]||{};z(R,Q,U)}),P(),b(U);for(let R=0;R<2;R++){let I=m(R);r.teams[R].shield&&!I&&a("shieldDown",{team:R}),!r.teams[R].shield&&I&&a("shieldUp",{team:R}),r.teams[R].shield=I}if(r.events.length>200&&r.events.splice(0,r.events.length-200),r.t>=r.dur){let R=r.teams[0].hits,I=r.teams[1].hits;g(R===I?-1:R>I?0:1,R===I?"draw":"hits")}}}function z(x,U,R){let I=h(+U.x||0,-1,1),Q=h(+U.y||0,-1,1),ee=!!U.a,J=!!U.b,me=U.ap!=null?U.ap:x.ap+(ee&&!x.prevA?1:0),xe=U.bp!=null?U.bp:x.bp+(J&&!x.prevB?1:0),K=me>x.ap,re=xe>x.bp;if(x.ap=me,x.bp=xe,x.prevA=ee,x.prevB=J,x.throwT+=R,x.hitT+=R,x.dodgeCd=Math.max(0,x.dodgeCd-R),x.safe=Math.max(0,(x.safe||0)-R),x.stun>0){if(x.stun-=R,x.vx*=Math.max(0,1-R*6),x.vz*=Math.max(0,1-R*6),x.stun<=0){if(x.stun=0,x.stunKind===3){let L=Rd[x.team*2+(x.z>0?1:0)];x.x=L[0],x.z=L[1],x.vx=x.vz=0,a("respawn",{p:x.i})}x.stunKind=0,x.safe=.8}x.bellT=0,A(x,R);return}if(Math.hypot(x.x-jt.x,x.z-jt.z)<jt.r&&r.bellCd<=0){if(x.bellT+=R,x.bellT>=jt.ring){r.powder=jt.powder,r.bellCd=jt.cooldown;for(let L of r.players)L.bellT=0;a("bell",{p:x.i})}}else x.bellT=0;if(x.dodge>0){x.dodge-=R,A(x,R);return}if(re&&!S(x)&&x.dodgeCd<=0&&x.carry<Vt.largeAt){let L=Math.hypot(I,Q),_=L>.2?I/L:Math.cos(x.face),G=L>.2?Q/L:Math.sin(x.face);x.vx=_*16,x.vz=G*16,x.dodge=.28,x.dodgeCd=.9,a("dodge",{p:x.i}),A(x,R);return}K&&!x.carry&&(x.carry=Vt.start,x.aHeld=0);let de=Math.hypot(x.vx,x.vz),[ye,Me]=to(x.x,x.z),pe=r.powder>0&&Td(x.x,x.z)>.6,N=de>.3?(ye*x.vx+Me*x.vz)/de:0,te=h(1-1*N,.5,1.5)*(pe?2:1);x.carry&&(x.aHeld+=R,x.carry=Math.min(Vt.max,x.carry+.06*de*te*R),r.sun&&(x.carry=Math.max(Vt.start,x.carry-.05*R)),!ee&&(x.aHeld>.02||!K)&&T(x));let be=Math.hypot(I,Q),Ne=x.carry?1-.45*Math.max(0,(x.carry-Vt.start)/(Vt.max-Vt.start)):1,F=be>.2?(ye*I+Me*Q)/be:0,lt=h(1-.55*F,.72,1.22)*(pe?.55:1),et=7.2*Ne*lt,Se=I*et,Re=Q*et,Ze=ra(x.x,x.z)&&!u(oa(x.x,x.z)),Ge=Math.min(1,R*(Ze?2.2:12));if(x.vx+=(Se-x.vx)*Ge,x.vz+=(Re-x.vz)*Ge,be>.2){let L=Math.atan2(Q,I),_=x.carry>=Vt.largeAt?5:16;x.face+=h(ml(x.face,L),-_*R,_*R),x.face=Math.atan2(Math.sin(x.face),Math.cos(x.face))}A(x,R),ra(x.x,x.z)&&u(oa(x.x,x.z))&&(f(x,3,1.8),a("dunk",{p:x.i,x:x.x,z:x.z}))}function A(x,U){let R=Tt(x.x,x.z),I=(J,me)=>{let xe=Math.hypot(J-x.x,me-x.z);return xe>1e-5&&(Tt(J,me)-R)/xe>_s.climb},Q=x.x+x.vx*U,ee=x.z+x.vz*U;I(Q,ee)&&(I(Q,x.z)?I(x.x,ee)?(Q=x.x,ee=x.z,x.vx*=.2,x.vz*=.2):(Q=x.x,x.vx*=.3):(ee=x.z,x.vz*=.3)),x.x=Q,x.z=ee,x.x<-_t.hx+Pn&&(x.x=-_t.hx+Pn,x.vx=Math.max(0,x.vx)),x.x>_t.hx-Pn&&(x.x=_t.hx-Pn,x.vx=Math.min(0,x.vx)),x.z<-_t.hz+Pn&&(x.z=-_t.hz+Pn,x.vz=Math.max(0,x.vz)),x.z>_t.hz-Pn&&(x.z=_t.hz-Pn,x.vz=Math.min(0,x.vz));for(let J=0;J<2;J++)$t[J].slots.forEach((me,xe)=>{r.slots[J][xe]>0&&k(x,me.x,me.z,pl)});for(let J of Ks)k(x,J.x,J.z,J.r);for(let J=0;J<2;J++)k(x,$t[J].flag.x,$t[J].flag.z,.35)}function k(x,U,R,I){let Q=x.x-U,ee=x.z-R,J=Math.hypot(Q,ee),me=I+Pn;if(J<me&&J>1e-6){let xe=Q/J,K=ee/J;x.x=U+xe*me,x.z=R+K*me;let re=x.vx*xe+x.vz*K;re<0&&(x.vx-=re*xe,x.vz-=re*K)}}function P(){let x=r.players;for(let U=0;U<x.length;U++)for(let R=U+1;R<x.length;R++){let I=x[U],Q=x[R],ee=Q.x-I.x,J=Q.z-I.z,me=Math.hypot(ee,J),xe=Pn*2;if(me<xe&&me>1e-6){let K=ee/me,re=J/me,de=(xe-me)/2;I.x-=K*de,I.z-=re*de,Q.x+=K*de,Q.z+=re*de}}}function b(x){let U=[];for(let R of r.balls)R.age+=x,(R.kind==="large"?B(R,x):E(R,x))&&U.push(R);r.balls=U}function E(x,U){let R=x.x,I=x.z,Q=x.y;x.vy-=Cd*U,x.x+=x.vx*U,x.y+=x.vy*U,x.z+=x.vz*U;let ee=Tt(x.x,x.z);for(let xe of r.players){if(xe.team===x.team||xe.dodge>0||xe.stun>0||xe.safe>0)continue;let K=Tt(xe.x,xe.z);if(x.y<K+1.9&&x.y>K-.3&&l(xe.x,xe.z,x.x,x.z)<(Pn+x.r)**2)return d(xe,x,x.kind),a("splat",{x:x.x,y:x.y,z:x.z,kind:x.kind}),!1}for(let xe=0;xe<2;xe++){let K=$t[xe].slots;for(let re=0;re<K.length;re++){let de=r.slots[xe][re];if(de>0&&x.y<de*1+x.r*.5&&l(K[re].x,K[re].z,x.x,x.z)<(pl+x.r)**2)return a("splat",{x:x.x,y:x.y,z:x.z,kind:x.kind,wall:1}),!1}}for(let xe of Ks)if(x.y<Tt(xe.x,xe.z)+xe.h&&l(xe.x,xe.z,x.x,x.z)<(xe.r+x.r)**2)return a("splat",{x:x.x,y:x.y,z:x.z,kind:x.kind,tree:1}),!1;let J=1-x.team,me=$t[J].flag;if(x.y<3.6&&l(me.x,me.z,x.x,x.z)<(x.kind==="medium"?1.1:.6)**2)return x.kind==="medium"?v(J,x):a("thunk",{team:J}),a("splat",{x:x.x,y:x.y,z:x.z,kind:x.kind}),!1;if(x.y<=ee){if(x.kind==="medium")for(let xe of r.players)xe.team!==x.team&&xe.dodge<=0&&xe.stun<=0&&!(xe.safe>0)&&l(xe.x,xe.z,x.x,x.z)<1.25**2&&d(xe,x,"medium");return a("splat",{x:x.x,y:ee,z:x.z,kind:x.kind,ground:1}),!1}return!(Math.abs(x.x)>_t.hx+4||Math.abs(x.z)>_t.hz+4)}function B(x,U){let[R,I]=to(x.x,x.z),Q=Math.hypot(R,I);x.vx-=R*11*U,x.vz-=I*11*U;let ee=Math.hypot(x.vx,x.vz),J=Math.max(0,ee-2.6*U);ee>0&&(x.vx*=J/ee,x.vz*=J/ee),J>19&&(x.vx*=19/J,x.vz*=19/J),x.x+=x.vx*U,x.z+=x.vz*U,x.y=Tt(x.x,x.z)+x.r;let me=de=>(a("crumble",{x:x.x,z:x.z,r:x.r,why:de}),!1);if(x.slowT=J<2.2?(x.slowT||0)+U:0,J<2.2&&(Q<.12||x.slowT>.9)||x.age>9)return me("stop");if(Math.abs(x.x)>_t.hx-x.r*.5||Math.abs(x.z)>_t.hz-x.r*.5)return me("edge");let xe=1-x.team,K=$t[xe].slots;for(let de=0;de<K.length;de++)if(!(r.slots[xe][de]<=0)&&!(x.hitSlots[de]&&x.age-x.hitSlots[de]<.4)&&l(K[de].x,K[de].z,x.x,x.z)<(pl+x.r*.9)**2){r.slots[xe][de]--,x.hitSlots[de]=x.age;let ye=r.players[x.owner];if(ye&&ye.bricks++,a("brick",{team:xe,slot:de,h:r.slots[xe][de],x:K[de].x,z:K[de].z,vx:x.vx,vz:x.vz}),x.vx*=.55,x.vz*=.55,Math.hypot(x.vx,x.vz)<3)return me("wall")}for(let de of r.players)if(!(de.team===x.team||de.dodge>0||de.stun>0&&de.stunKind===2)&&l(de.x,de.z,x.x,x.z)<(Pn+x.r)**2){d(de,x,"large");let ye=Math.hypot(de.x-x.x,de.z-x.z)||1;de.vx=(de.x-x.x)/ye*9+x.vx*.3,de.vz=(de.z-x.z)/ye*9+x.vz*.3}for(let de of Ks)if(l(de.x,de.z,x.x,x.z)<(de.r+x.r)**2)return me("tree");let re=$t[xe].flag;if(l(re.x,re.z,x.x,x.z)<(.5+x.r)**2)return v(xe,x),me("flag");if(ra(x.x,x.z)&&x.r>=1){let de=oa(x.x,x.z);r.ice[de]<=0&&(r.ice[de]=5.2,a("crack",{seg:de}))}return!0}function j(x){let U=()=>r.players[x],R=n.filter((ye,Me)=>Me<x&&ye.team===n[x].team).length%2===0?"roller":"sniper",I={mode:"idle",t:0,wander:Math.random()*6.28,stuckT:0,lx:0,lz:0,react:0,holdA:!1,aim:null,dodgeT:0},Q=.45-t*.35,ee=(1-t)*.35;function J(ye,Me,pe){let N=U(),te=dl(N.x,N.z);if(dl(ye,Me)>te){let Se=null,Re=1/0;for(let Ze of wd(te+1)){let Ge=Math.hypot(Ze.foot[0]-N.x,Ze.foot[1]-N.z)+Math.hypot(Ze.top[0]-ye,Ze.top[1]-Me);Ge<Re&&(Re=Ge,Se=Ze)}Se&&([ye,Me]=Math.hypot(Se.foot[0]-N.x,Se.foot[1]-N.z)<1.2||Math.hypot(Se.top[0]-N.x,Se.top[1]-N.z)<Math.hypot(Se.top[0]-Se.foot[0],Se.top[1]-Se.foot[1])?Se.top:Se.foot)}let Ne=ye-N.x,F=Me-N.z,lt=Math.hypot(Ne,F);if(lt<.4)return{x:0,y:0};let et=pe?Math.min(1,lt/3):1;return{x:Ne/lt*et,y:F/lt*et}}function me(ye,Me){let pe=U(),N=ye-pe.x,te=Me-pe.z,be=Math.hypot(N,te)||1;return{x:N/be*.25,y:te/be*.25}}function xe(ye,Me,pe){let N=U();return Math.abs(ml(N.face,Math.atan2(Me-N.z,ye-N.x)))<pe}function K(){let ye=U(),Me=null,pe=1/0;for(let N of r.players)if(N.team!==ye.team&&N.stunKind!==3){let te=l(N.x,N.z,ye.x,ye.z)+(N.stun>0?40:0);te<pe&&(pe=te,Me=N)}return Me}function re(){let ye=U();for(let Me of r.balls){if(Me.team===ye.team||Me.kind!=="large")continue;let pe=ye.x-Me.x,N=ye.z-Me.z,te=Math.hypot(Me.vx,Me.vz)||1,be=(pe*Me.vx+N*Me.vz)/te;if(be<0||be>6)continue;if(Math.abs(pe*Me.vz-N*Me.vx)/te<Me.r+Pn+.4)return Me}return null}function de(){let ye=U(),Me=1-ye.team,pe=$t[Me].slots,N=null,te=1/0;return pe.forEach((be,Ne)=>{if(r.slots[Me][Ne]>0){let F=l(be.x,be.z,ye.x,ye.z)+Math.abs(Ne-3)*4;F<te&&(te=F,N=be)}}),!N||!m(Me)?$t[Me].flag:N}return function(Me){let pe=U();I.t+=Me,I.react-=Me,I.dodgeT-=Me;let N={x:0,y:0,a:!1,b:!1};if(pe.stun>0)return I.holdA=!1,I.mode="idle",N;if(Math.hypot(pe.x-I.lx,pe.z-I.lz)<.05*Me*60&&I.mode==="go"?I.stuckT+=Me:I.stuckT=0,I.lx=pe.x,I.lz=pe.z,I.stuckT>.8&&(I.wander=Math.random()*6.28,I.stuckT=0,I.unstick=.6),I.unstick>0)return I.unstick-=Me,N.x=Math.cos(I.wander),N.y=Math.sin(I.wander),N.a=I.holdA,N;let te=re();if(te&&I.dodgeT<=0&&Math.random()<.25+t*.6){I.dodgeT=1.2;let Re=Math.sign((pe.x-te.x)*te.vz-(pe.z-te.z)*te.vx)||1,Ze=Math.hypot(te.vx,te.vz)||1;return N.x=-te.vz/Ze*Re,N.y=te.vx/Ze*Re,N.b=pe.carry<Vt.largeAt,N.a=I.holdA,N}if(I.bell=(I.bell||0)-Me,R==="sniper"&&!pe.carry&&r.bellCd<=0&&r.powder<=0&&I.bell<=-4&&Math.random()<Me*.06*(.5+t)&&(I.bell=6),I.bell>0&&r.bellCd<=0&&!pe.carry){let Re=J(jt.x,jt.z,!0);return N.x=Re.x,N.y=Re.y,I.mode="bell",N}let be=K();if((R==="roller"||pe.carry>=Vt.mediumAt&&pe.carry<Vt.largeAt&&R==="sniper"&&I.mode==="lob")&&R==="roller"){if(pe.carry||(I.holdA=!0,I.mode="go",I.wander=(Math.random()-.5)*2),pe.carry&&pe.carry<Vt.largeAt+.1+t*.2){I.wander+=Me*.9;let Re=pe.team===0?-9:9,Ze=0,Ge=pe.team===0?1:-1,L=Re+Ge*Math.cos(I.wander)*5,_=Ze+Math.sin(I.wander)*5.5,G=J(L,_);return N.x=G.x,N.y=G.y,N.a=!0,I.holdA=!0,N}if(pe.carry){if(r.slots[pe.team].reduce((he,oe)=>he+oe,0)<8&&t>.4){let he=$t[pe.team].slots,oe=r.slots[pe.team].findIndex(Ue=>Ue===0);if(oe<0&&(oe=r.slots[pe.team].findIndex(Ue=>Ue<2)),oe>=0){let Ue=he[oe],ke=$t[pe.team].flag.x,Le=Ue.x+(Ue.x-ke)*.55,ot=Ue.z*1.55;if(Math.hypot(Le-pe.x,ot-pe.z)>.8){let Ve=J(Le,ot);return N.x=Ve.x,N.y=Ve.y,N.a=!0,N}let qe=me(Ue.x,Ue.z);return N.x=qe.x,N.y=qe.y,N.a=!0,N.b=xe(Ue.x,Ue.z,.5),N}}let Ze=de(),Ge=Ze.x+(pe.team===0?-10:10),L=Ze.z*.6+(Math.random()-.5)*.2;if(Math.hypot(Ge-pe.x,L-pe.z)>1.2&&!(Math.abs(pe.x-Ze.x)<13&&xe(Ze.x,Ze.z,.12))){let he=J(Ge,L);return N.x=he.x,N.y=he.y,N.a=!0,N}let G=Ze.x+(Math.random()-.5)*ee*6,ce=Ze.z+(Math.random()-.5)*ee*6;if(!xe(G,ce,.1+ee*.3)){let he=me(G,ce);return N.x=he.x,N.y=he.y,N.a=!0,N}return N.a=!1,I.holdA=!1,I.mode="idle",N}}if(!be)return N;let Ne=$t[1-pe.team].flag;if(!pe.carry&&I.react<=0)return I.mode=!m(1-pe.team)&&Math.random()<.55?"lob":"snipe",I.react=Q+Math.random()*.3,N.a=!0,I.holdA=!0,N;if(I.mode==="lob"&&pe.carry){if(pe.carry<Vt.mediumAt+.05){I.wander+=Me*1.2;let Ze=J(pe.x+(pe.team===0?1:-1)*Math.cos(I.wander)*3,pe.z+Math.sin(I.wander)*3);return N.x=Ze.x,N.y=Ze.y,N.a=!0,N}if(Math.hypot(Ne.x-pe.x,Ne.z-pe.z)>15){let Ze=J(Ne.x+(pe.team===0?-12:12),Ne.z*.5);return N.x=Ze.x,N.y=Ze.y,N.a=!0,N}if(!xe(Ne.x,Ne.z,.3)){let Ze=me(Ne.x,Ne.z);return N.x=Ze.x,N.y=Ze.y,N.a=!0,N}return N.a=!1,I.holdA=!1,I.react=Q+.6,N}let F=Math.hypot(be.x-pe.x,be.z-pe.z),lt=F/21,et=be.x+be.vx*lt*t+(Math.random()-.5)*ee*4,Se=be.z+be.vz*lt*t+(Math.random()-.5)*ee*4;if(pe.carry){if(F>12.5){let Re=J(be.x,be.z);return N.x=Re.x,N.y=Re.y,N.a=!0,N}if(!xe(et,Se,.12+ee*.4)){let Re=me(et,Se);return N.x=Re.x,N.y=Re.y,N.a=!0,N}return N.a=!1,I.holdA=!1,I.react=Q+.6+Math.random()*.8,N}if(F<7){let Re=J(pe.x-(be.x-pe.x),pe.z-(be.z-pe.z));N.x=Re.x,N.y=Re.y}else if(F>13){let Re=J(be.x,be.z);N.x=Re.x,N.y=Re.y}else I.wander+=Me,N.x=(pe.team===0?1:-1)*Math.cos(I.wander)*.6,N.y=Math.sin(I.wander)*.6;return I.mode="go",N}}function Z(x){let U=R=>Math.round(R*100)/100;return{t:U(r.t),dur:r.dur,sun:r.sun,over:r.over,winner:r.winner,reason:r.reason,teams:r.teams.map(R=>({flagHp:R.flagHp,hits:R.hits,shield:R.shield})),players:r.players.map(R=>({i:R.i,char:R.char,name:R.name,team:R.team,isBot:R.isBot,x:U(R.x),z:U(R.z),vx:U(R.vx),vz:U(R.vz),face:U(R.face),carry:U(R.carry),stun:U(R.stun),stunKind:R.stunKind,safe:U(R.safe||0),dodge:U(R.dodge),throwT:U(R.throwT),hitT:U(R.hitT),hits:R.hits,flagHits:R.flagHits,bricks:R.bricks})),balls:r.balls.map(R=>({id:R.id,kind:R.kind,r:U(R.r),x:U(R.x),y:U(R.y),z:U(R.z),vx:U(R.vx),vy:U(R.vy),vz:U(R.vz),team:R.team,tx:R.tx!=null?U(R.tx):void 0,tz:R.tz!=null?U(R.tz):void 0})),slots:[r.slots[0].slice(),r.slots[1].slice()],ice:r.ice.map(U),powder:U(r.powder),bellCd:U(r.bellCd),events:r.events.filter(R=>R.id>(x||0)&&r.t-R.at<2)}}function ne(x){let U=r.players[x];!U||U.isBot||(U.isBot=!0,U.name="CPU",c[x]=j(x))}return{state:r,step:y,snapshot:Z,setBot:ne}}function ml(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}var H0=0,Pd=1,V0=2;var Op=1,Mu=2,Li=3,Qi=0,Qt=1,an=2,gi=0,yr=1,yi=2,Id=3,Ld=4,bu=5,Ui=100,G0=101,W0=102,X0=103,q0=104,Y0=200,$0=201,Z0=202,J0=203,eh=204,yo=205,K0=206,j0=207,Su=208,Q0=209,eg=210,tg=211,ng=212,ig=213,sg=214,th=0,nh=1,ih=2,br=3,sh=4,rh=5,oh=6,ah=7,vc=0,rg=1,og=2,xi=0,Eu=1,Tu=2,wu=3,Cu=4,ag=5,Au=6,Ru=7;var Bp=300,Sr=301,Er=302,Va=303,ch=304,_c=306,pn=1e3,Rs=1001,lh=1002,Vn=1003,cg=1004;var ca=1005;var pi=1006,yl=1007;var Ps=1008;var Ni=1009,Hp=1010,Vp=1011,vo=1012,Pu=1013,Is=1014,mi=1015,Gn=1016,Iu=1017,Lu=1018,Tr=1020,Gp=35902,Wp=1021,Xp=1022,ai=1023,qp=1024,Yp=1025,vr=1026,wr=1027,Du=1028,Uu=1029,$p=1030,ku=1031;var zu=1033,Na=33776,Fa=33777,Oa=33778,Ba=33779,hh=35840,uh=35841,fh=35842,dh=35843,ph=36196,mh=37492,gh=37496,xh=37808,yh=37809,vh=37810,_h=37811,Mh=37812,bh=37813,Sh=37814,Eh=37815,Th=37816,wh=37817,Ch=37818,Ah=37819,Rh=37820,Ph=37821,Ha=36492,Ih=36494,Lh=36495,Zp=36283,Dh=36284,Uh=36285,kh=36286;var Ga=2300,zh=2301,vl=2302,Dd=2400,Ud=2401,kd=2402;var lg=3200,hg=3201;var Mc=0,ug=1,Ji="",At="srgb",Dr="srgb-linear",bc="linear",It="srgb";var js=7680;var zd=519,fg=512,dg=513,pg=514,Jp=515,mg=516,gg=517,xg=518,yg=519,Nh=35044,Kp=35048;var Nd="300 es",ki=2e3,Wa=2001,es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,Fh=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function dn(n,e,t){return Math.max(e,Math.min(t,n))}function vg(n,e){return(n%e+e)%e}function Ml(n,e,t){return(1-t)*n+t*e}function di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=s[0],g=s[3],p=s[6],T=s[1],S=s[4],y=s[7],z=s[2],A=s[5],k=s[8];return r[0]=o*v+a*T+c*z,r[3]=o*g+a*S+c*A,r[6]=o*p+a*y+c*k,r[1]=l*v+h*T+u*z,r[4]=l*g+h*S+u*A,r[7]=l*p+h*y+u*k,r[2]=f*v+d*T+m*z,r[5]=f*g+d*S+m*A,r[8]=f*p+d*y+m*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new dt;function jp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _g(){let n=Xa("canvas");return n.style.display="block",n}var Fd={};function fo(n){n in Fd||(Fd[n]=!0,console.warn(n))}function Mg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function bg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Et={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(n.r=zi(n.r),n.g=zi(n.g),n.b=zi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(n.r=_r(n.r),n.g=_r(n.g),n.b=_r(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ji?bc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Od=[.64,.33,.3,.6,.15,.06],Bd=[.2126,.7152,.0722],Hd=[.3127,.329],Vd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[Dr]:{primaries:Od,whitePoint:Hd,transfer:bc,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:Bd,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:Od,whitePoint:Hd,transfer:It,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:Bd,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});var Qs,Oh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qs===void 0&&(Qs=Xa("canvas")),Qs.width=e.width,Qs.height=e.height;let i=Qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,qa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sl(s[o].image)):r.push(Sl(s[o]))}else r=Sl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tg=0,Nn=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Rs,s=Rs,r=pi,o=Ps,a=ai,c=Ni,l=n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ji(),this.name="",this.source=new qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case Rs:e.x=e.x<0?0:1;break;case lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case Rs:e.y=e.y<0?0:1;break;case lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Bp;Nn.DEFAULT_ANISOTROPY=1;var zt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(d+1)/2,z=(p+1)/2,A=(h+f)/4,k=(u+v)/4,P=(m+g)/4;return S>y&&S>z?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=k/i):y>z?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=P/s):z<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),i=k/r,s=P/r),this.set(i,s,r,t),this}let T=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bh=class extends es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Bh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ya=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hh=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*v,T=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let z=Math.sqrt(S),A=Math.atan2(z,p*T);g=Math.sin(g*A)/z,a=Math.sin(a*A)/z}let y=a*T;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+v*y,g===1-a){let z=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=z,l*=z,h*=z,u*=z}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new D,Wd=new Kn,Fi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ha.subVectors(this.max,no),er.subVectors(e.a,no),tr.subVectors(e.b,no),nr.subVectors(e.c,no),Wi.subVectors(tr,er),Xi.subVectors(nr,tr),Ms.subVectors(er,nr);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-Ms.z,Ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,Ms.z,0,-Ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-Ms.y,Ms.x,0];return!Tl(t,er,tr,nr,ha)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,er,tr,nr,ha))?!1:(ua.crossVectors(Wi,Xi),t=[ua.x,ua.y,ua.z],Tl(t,er,tr,nr,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,la=new Fi,er=new D,tr=new D,nr=new D,Wi=new D,Xi=new D,Ms=new D,no=new D,ha=new D,ua=new D,bs=new D;function Tl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wg=new Fi,io=new D,wl=new D,ts=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(wl)),this.expandByPoint(io.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new D,Cl=new D,fa=new D,qi=new D,Al=new D,da=new D,Rl=new D,$a=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Cl.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=qi.dot(this.direction),c=-qi.dot(fa),l=qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(fa,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,s,r){Al.subVectors(t,e),da.subVectors(i,e),Rl.crossVectors(Al,da);let o=this.direction.dot(Rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,e);let c=a*this.direction.dot(da.crossVectors(qi,da));if(c<0)return null;let l=a*this.direction.dot(Al.cross(qi));if(l<0||c+l>o)return null;let h=-a*qi.dot(Rl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,m,v,g)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),o=1/ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Ag)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Yi.crossVectors(i,Bn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Yi.crossVectors(i,Bn)),Yi.normalize(),pa.crossVectors(Bn,Yi),s[0]=Yi.x,s[4]=pa.x,s[8]=Bn.x,s[1]=Yi.y,s[5]=pa.y,s[9]=Bn.y,s[2]=Yi.z,s[6]=pa.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],T=i[3],S=i[7],y=i[11],z=i[15],A=s[0],k=s[4],P=s[8],b=s[12],E=s[1],B=s[5],j=s[9],Z=s[13],ne=s[2],x=s[6],U=s[10],R=s[14],I=s[3],Q=s[7],ee=s[11],J=s[15];return r[0]=o*A+a*E+c*ne+l*I,r[4]=o*k+a*B+c*x+l*Q,r[8]=o*P+a*j+c*U+l*ee,r[12]=o*b+a*Z+c*R+l*J,r[1]=h*A+u*E+f*ne+d*I,r[5]=h*k+u*B+f*x+d*Q,r[9]=h*P+u*j+f*U+d*ee,r[13]=h*b+u*Z+f*R+d*J,r[2]=m*A+v*E+g*ne+p*I,r[6]=m*k+v*B+g*x+p*Q,r[10]=m*P+v*j+g*U+p*ee,r[14]=m*b+v*Z+g*R+p*J,r[3]=T*A+S*E+y*ne+z*I,r[7]=T*k+S*B+y*x+z*Q,r[11]=T*P+S*j+y*U+z*ee,r[15]=T*b+S*Z+y*R+z*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],T=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,S=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,z=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,A=t*T+i*S+s*y+r*z;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/A;return e[0]=T*k,e[1]=(v*f*r-u*g*r-v*s*d+i*g*d+u*s*p-i*f*p)*k,e[2]=(a*g*r-v*c*r+v*s*l-i*g*l-a*s*p+i*c*p)*k,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*k,e[4]=S*k,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*k,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*k,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*k,e[8]=y*k,e[9]=(m*u*r-h*v*r-m*i*d+t*v*d+h*i*p-t*u*p)*k,e[10]=(o*v*r-m*a*r+m*i*l-t*v*l-o*i*p+t*a*p)*k,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*k,e[12]=z*k,e[13]=(h*v*s-m*u*s+m*i*f-t*v*f-h*i*g+t*u*g)*k,e[14]=(m*a*s-o*v*s-m*i*c+t*v*c+o*i*g-t*a*g)*k,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,T=c*l,S=c*h,y=c*u,z=i.x,A=i.y,k=i.z;return s[0]=(1-(v+p))*z,s[1]=(d+y)*z,s[2]=(m-S)*z,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+p))*A,s[6]=(g+T)*A,s[7]=0,s[8]=(m+S)*k,s[9]=(g-T)*k,s[10]=(1-(f+v))*k,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);let l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ki){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,m;if(a===ki)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Wa)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ki){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*l,d=(i+s)*h,m,v;if(a===ki)m=(o+r)*u,v=-2*u;else if(a===Wa)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ir=new D,ri=new Nt,Cg=new D(0,0,0),Ag=new D(1,1,1),Yi=new D,pa=new D,Bn=new D,Xd=new Nt,qd=new Kn,jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,Yd=new D,sr=new Kn,Ri=new Nt,ma=new D,so=new D,Pg=new D,Ig=new Kn,$d=new D(1,0,0),Zd=new D(0,1,0),Jd=new D(0,0,1),Kd={type:"added"},Lg={type:"removed"},rr={type:"childadded",child:null},Pl={type:"childremoved",child:null},Gt=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new jn,i=new Kn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new dt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ma.copy(e):ma.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(so,ma,this.up):Ri.lookAt(ma,so,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Ri),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new D(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new D,Pi=new D,Il=new D,Ii=new D,or=new D,ar=new D,jd=new D,Ll=new D,Dl=new D,Ul=new D,kl=new zt,zl=new zt,Nl=new zt,Ki=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Pi.subVectors(i,t),Il.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Pi),c=oi.dot(Il),l=Pi.dot(Pi),h=Pi.dot(Il),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return kl.setScalar(0),zl.setScalar(0),Nl.setScalar(0),kl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(zl,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Pi.subVectors(e,t),oi.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),oi.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,i),ar.subVectors(r,i),Ll.subVectors(e,i);let c=or.dot(Ll),l=ar.dot(Ll);if(c<=0&&l<=0)return t.copy(i);Dl.subVectors(e,s);let h=or.dot(Dl),u=ar.dot(Dl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(or,o);Ul.subVectors(e,r);let d=or.dot(Ul),m=ar.dot(Ul);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(ar,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return jd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(jd,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(or,o).addScaledVector(ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=vg(e,1),t=dn(t,0,1),i=dn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Fl(o,r,e+1/3),this.g=Fl(o,r,e),this.b=Fl(o,r,e-1/3)}return Et.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=Qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Et.fromWorkingColorSpace(Tn.copy(this),e),Math.round(dn(Tn.r*255,0,255))*65536+Math.round(dn(Tn.g*255,0,255))*256+Math.round(dn(Tn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=At){Et.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(ga);let i=Ml($i.h,ga.h,t),s=Ml($i.s,ga.s,t),r=Ml($i.l,ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ee;Ee.NAMES=Qp;var Dg=0,ci=class extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=ji(),this.name="",this.blending=yr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=yo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eh&&(i.blendSrc=this.blendSrc),this.blendDst!==yo&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Lt=class extends ci{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new D,xa=new Ie,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nh,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nh&&(e.usage=this.usage),e}};var Ja=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ka=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ug=0,Jn=new Nt,Ol=new Gt,cr=new D,Hn=new Fi,ro=new Fi,fn=new D,wt=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jp(e)?Ka:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Hn.min,ro.min),Hn.expandByPoint(fn),fn.addVectors(Hn.max,ro.max),Hn.expandByPoint(fn)):(Hn.expandByPoint(ro.min),Hn.expandByPoint(ro.max))}Hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(e,l),fn.add(cr)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,f=new Ie,d=new Ie,m=new Ie,v=new D,g=new D;function p(P,b,E){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,E),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,E),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let B=1/(d.x*m.y-m.x*d.y);isFinite(B)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(B),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(B),a[P].add(v),a[b].add(v),a[E].add(v),c[P].add(g),c[b].add(g),c[E].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,b=T.length;P<b;++P){let E=T[P],B=E.start,j=E.count;for(let Z=B,ne=B+j;Z<ne;Z+=3)p(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let S=new D,y=new D,z=new D,A=new D;function k(P){z.fromBufferAttribute(s,P),A.copy(z);let b=a[P];S.copy(b),S.sub(z.multiplyScalar(z.dot(b))).normalize(),y.crossVectors(A,b);let B=y.dot(c[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,B)}for(let P=0,b=T.length;P<b;++P){let E=T[P],B=E.start,j=E.count;for(let Z=B,ne=B+j;Z<ne;Z+=3)k(e.getX(Z+0)),k(e.getX(Z+1)),k(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qd=new Nt,Ss=new $a,ya=new ts,ep=new D,va=new D,_a=new D,Ma=new D,Bl=new D,ba=new D,tp=new D,Sa=new D,ge=class extends Gt{constructor(e=new wt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Bl.fromBufferAttribute(u,e),o?ba.addScaledVector(Bl,h):ba.addScaledVector(Bl.sub(t),h))}t.add(ba)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(ya.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(ya,ep)===null||Ss.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=T,z=S;y<z;y+=3){let A=a.getX(y),k=a.getX(y+1),P=a.getX(y+2);s=Ea(this,p,e,i,l,h,u,A,k,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let T=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Ea(this,o,e,i,l,h,u,T,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=T,z=S;y<z;y+=3){let A=y,k=y+1,P=y+2;s=Ea(this,p,e,i,l,h,u,A,k,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let T=g,S=g+1,y=g+2;s=Ea(this,o,e,i,l,h,u,T,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function kg(n,e,t,i,s,r,o,a){let c;if(e.side===Qt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Qi,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Sa);return l<t.near||l>t.far?null:{distance:l,point:Sa.clone(),object:n}}function Ea(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,va),n.getVertexPosition(c,_a),n.getVertexPosition(l,Ma);let h=kg(n,e,t,i,va,_a,Ma,tp);if(h){let u=new D;Ki.getBarycoord(tp,va,_a,Ma,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,c,l,u,new Ie)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,c,l,u,new Ie)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Ki.getNormal(va,_a,Ma,f.normal),h.face=f,h.barycoord=u}return h}var Fn=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function m(v,g,p,T,S,y,z,A,k,P,b){let E=y/k,B=z/P,j=y/2,Z=z/2,ne=A/2,x=k+1,U=P+1,R=0,I=0,Q=new D;for(let ee=0;ee<U;ee++){let J=ee*B-Z;for(let me=0;me<x;me++){let xe=me*E-j;Q[v]=xe*T,Q[g]=J*S,Q[p]=ne,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(me/k),u.push(1-ee/P),R+=1}}for(let ee=0;ee<P;ee++)for(let J=0;J<k;J++){let me=f+J+x*ee,xe=f+J+x*(ee+1),K=f+(J+1)+x*(ee+1),re=f+(J+1)+x*ee;c.push(me,xe,re),c.push(xe,K,re),I+=6}a.addGroup(d,I,b),d+=I,f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=Cr(n[t]);for(let s in i)e[s]=i[s]}return e}function zg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function em(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var cs={clone:Cr,merge:Ln},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends ci{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ja=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new D,np=new Ie,ip=new Ie,wn=class extends ja{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fh*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,np,ip),t.subVectors(ip,np)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_l*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,hr=1,Vh=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(lr,hr,e,t);s.layers=this.layers,this.add(s);let r=new wn(lr,hr,e,t);r.layers=this.layers,this.add(r);let o=new wn(lr,hr,e,t);o.layers=this.layers,this.add(o);let a=new wn(lr,hr,e,t);a.layers=this.layers,this.add(a);let c=new wn(lr,hr,e,t);c.layers=this.layers,this.add(c);let l=new wn(lr,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qa=class extends Nn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Sr,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gh=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:gi});r.uniforms.tEquirect.value=t;let o=new ge(s,r),a=t.minFilter;return t.minFilter===Ps&&(t.minFilter=pi),new Vh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Hl=new D,Og=new D,Bg=new dt,Di=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Hl.subVectors(i,t).cross(Og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bg.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new ts,Ta=new D,_o=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],T=s[13],S=s[14],y=s[15];if(i[0].setComponents(c-r,f-l,g-d,y-p).normalize(),i[1].setComponents(c+r,f+l,g+d,y+p).normalize(),i[2].setComponents(c+o,f+h,g+m,y+T).normalize(),i[3].setComponents(c-o,f-h,g-m,y-T).normalize(),i[4].setComponents(c-a,f-u,g-v,y-S).normalize(),t===ki)i[5].setComponents(c+a,f+u,g+v,y+S).normalize();else if(t===Wa)i[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hg(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dn=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let T=p*f-o;for(let S=0;S<l;S++){let y=S*u-r;m.push(y,-T,0),v.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let S=T+l*p,y=T+l*(p+1),z=T+1+l*(p+1),A=T+1+l*p;d.push(S,y,A),d.push(y,z,A)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tx=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ux=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,fx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ux=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Bx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ty=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hy=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,My=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,by=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,wy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ky=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vy=`uniform sampler2D t2D;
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`#include <common>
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
}`,$y=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zy=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rv=`#define MATCAP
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
}`,ov=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,cv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lv=`#define PHONG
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
}`,hv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:$g,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:jg,beginnormal_vertex:Qg,bsdfs:ex,iridescence_fragment:tx,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ox,color_fragment:ax,color_pars_fragment:cx,color_pars_vertex:lx,color_vertex:hx,common:ux,cube_uv_reflection_fragment:fx,defaultnormal_vertex:dx,displacementmap_pars_vertex:px,displacementmap_vertex:mx,emissivemap_fragment:gx,emissivemap_pars_fragment:xx,colorspace_fragment:yx,colorspace_pars_fragment:vx,envmap_fragment:_x,envmap_common_pars_fragment:Mx,envmap_pars_fragment:bx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Ux,envmap_vertex:Ex,fog_vertex:Tx,fog_pars_vertex:wx,fog_fragment:Cx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Px,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Lx,lights_pars_begin:Dx,lights_toon_fragment:kx,lights_toon_pars_fragment:zx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:Hx,lights_fragment_maps:Vx,lights_fragment_end:Gx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:$x,map_pars_fragment:Zx,map_particle_fragment:Jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:ey,morphcolor_vertex:ty,morphnormal_vertex:ny,morphtarget_pars_vertex:iy,morphtarget_vertex:sy,normal_fragment_begin:ry,normal_fragment_maps:oy,normal_pars_fragment:ay,normal_pars_vertex:cy,normal_vertex:ly,normalmap_pars_fragment:hy,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:fy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:py,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:xy,project_vertex:yy,dithering_fragment:vy,dithering_pars_fragment:_y,roughnessmap_fragment:My,roughnessmap_pars_fragment:by,shadowmap_pars_fragment:Sy,shadowmap_pars_vertex:Ey,shadowmap_vertex:Ty,shadowmask_pars_fragment:wy,skinbase_vertex:Cy,skinning_pars_vertex:Ay,skinning_vertex:Ry,skinnormal_vertex:Py,specularmap_fragment:Iy,specularmap_pars_fragment:Ly,tonemapping_fragment:Dy,tonemapping_pars_fragment:Uy,transmission_fragment:ky,transmission_pars_fragment:zy,uv_pars_fragment:Ny,uv_pars_vertex:Fy,uv_vertex:Oy,worldpos_vertex:By,background_vert:Hy,background_frag:Vy,backgroundCube_vert:Gy,backgroundCube_frag:Wy,cube_vert:Xy,cube_frag:qy,depth_vert:Yy,depth_frag:$y,distanceRGBA_vert:Zy,distanceRGBA_frag:Jy,equirect_vert:Ky,equirect_frag:jy,linedashed_vert:Qy,linedashed_frag:ev,meshbasic_vert:tv,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:ov,meshnormal_vert:av,meshnormal_frag:cv,meshphong_vert:lv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:yv,sprite_vert:vv,sprite_frag:_v},$e={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},fi={basic:{uniforms:Ln([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Ln([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ee(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Ln([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Ln([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Ln([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Ee(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Ln([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Ln([$e.points,$e.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Ln([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Ln([$e.common,$e.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Ln([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Ln([$e.sprite,$e.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Ln([$e.common,$e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Ln([$e.lights,$e.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fi.physical={uniforms:Ln([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var wa={r:0,b:0,g:0},Ts=new jn,Mv=new Nt;function bv(n,e,t,i,s,r,o){let a=new Ee(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function v(T){let S=!1,y=m(T);y===null?p(a,c):y&&y.isColor&&(p(y,1),S=!0);let z=n.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(T,S){let y=m(S);y&&(y.isCubeTexture||y.mapping===_c)?(h===void 0&&(h=new ge(new Fn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Cr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,A,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(S.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(Ts)),h.material.toneMapped=Et.getTransfer(y.colorSpace)!==It,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ge(new Dn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Cr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Et.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,S){T.getRGB(wa,em(n)),i.buffers.color.setClear(wa.r,wa.g,wa.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:v,addToRenderList:g}}function Sv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(E,B,j,Z,ne){let x=!1,U=u(Z,j,B);r!==U&&(r=U,l(r.object)),x=d(E,Z,j,ne),x&&m(E,Z,j,ne),ne!==null&&e.update(ne,n.ELEMENT_ARRAY_BUFFER),(x||o)&&(o=!1,y(E,B,j,Z),ne!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,B,j){let Z=j.wireframe===!0,ne=i[E.id];ne===void 0&&(ne={},i[E.id]=ne);let x=ne[B.id];x===void 0&&(x={},ne[B.id]=x);let U=x[Z];return U===void 0&&(U=f(c()),x[Z]=U),U}function f(E){let B=[],j=[],Z=[];for(let ne=0;ne<t;ne++)B[ne]=0,j[ne]=0,Z[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:j,attributeDivisors:Z,object:E,attributes:{},index:null}}function d(E,B,j,Z){let ne=r.attributes,x=B.attributes,U=0,R=j.getAttributes();for(let I in R)if(R[I].location>=0){let ee=ne[I],J=x[I];if(J===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),ee===void 0||ee.attribute!==J||J&&ee.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==Z}function m(E,B,j,Z){let ne={},x=B.attributes,U=0,R=j.getAttributes();for(let I in R)if(R[I].location>=0){let ee=x[I];ee===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor));let J={};J.attribute=ee,ee&&ee.data&&(J.data=ee.data),ne[I]=J,U++}r.attributes=ne,r.attributesNum=U,r.index=Z}function v(){let E=r.newAttributes;for(let B=0,j=E.length;B<j;B++)E[B]=0}function g(E){p(E,0)}function p(E,B){let j=r.newAttributes,Z=r.enabledAttributes,ne=r.attributeDivisors;j[E]=1,Z[E]===0&&(n.enableVertexAttribArray(E),Z[E]=1),ne[E]!==B&&(n.vertexAttribDivisor(E,B),ne[E]=B)}function T(){let E=r.newAttributes,B=r.enabledAttributes;for(let j=0,Z=B.length;j<Z;j++)B[j]!==E[j]&&(n.disableVertexAttribArray(j),B[j]=0)}function S(E,B,j,Z,ne,x,U){U===!0?n.vertexAttribIPointer(E,B,j,ne,x):n.vertexAttribPointer(E,B,j,Z,ne,x)}function y(E,B,j,Z){v();let ne=Z.attributes,x=j.getAttributes(),U=B.defaultAttributeValues;for(let R in x){let I=x[R];if(I.location>=0){let Q=ne[R];if(Q===void 0&&(R==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),R==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){let ee=Q.normalized,J=Q.itemSize,me=e.get(Q);if(me===void 0)continue;let xe=me.buffer,K=me.type,re=me.bytesPerElement,de=K===n.INT||K===n.UNSIGNED_INT||Q.gpuType===Pu;if(Q.isInterleavedBufferAttribute){let ye=Q.data,Me=ye.stride,pe=Q.offset;if(ye.isInstancedInterleavedBuffer){for(let N=0;N<I.locationSize;N++)p(I.location+N,ye.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let N=0;N<I.locationSize;N++)g(I.location+N);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let N=0;N<I.locationSize;N++)S(I.location+N,J/I.locationSize,K,ee,Me*re,(pe+J/I.locationSize*N)*re,de)}else{if(Q.isInstancedBufferAttribute){for(let ye=0;ye<I.locationSize;ye++)p(I.location+ye,Q.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<I.locationSize;ye++)g(I.location+ye);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let ye=0;ye<I.locationSize;ye++)S(I.location+ye,J/I.locationSize,K,ee,J*re,J/I.locationSize*ye*re,de)}}else if(U!==void 0){let ee=U[R];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(I.location,ee);break;case 3:n.vertexAttrib3fv(I.location,ee);break;case 4:n.vertexAttrib4fv(I.location,ee);break;default:n.vertexAttrib1fv(I.location,ee)}}}}T()}function z(){P();for(let E in i){let B=i[E];for(let j in B){let Z=B[j];for(let ne in Z)h(Z[ne].object),delete Z[ne];delete B[j]}delete i[E]}}function A(E){if(i[E.id]===void 0)return;let B=i[E.id];for(let j in B){let Z=B[j];for(let ne in Z)h(Z[ne].object),delete Z[ne];delete B[j]}delete i[E.id]}function k(E){for(let B in i){let j=i[B];if(j[E.id]===void 0)continue;let Z=j[E.id];for(let ne in Z)h(Z[ne].object),delete Z[ne];delete j[E.id]}}function P(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:z,releaseStatesOfGeometry:A,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function Ev(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==ai&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){let P=k===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Ni&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==mi&&!P)}function c(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),z=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:z,maxSamples:A}}function wv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Di,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let T=r?0:i,S=T*4,y=p.clippingState||null;c.value=y,y=h(m,f,S,d);for(let z=0;z!==S;++z)y[z]=t[z];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=d;S!==v;++S,y+=4)o.copy(u[S]).applyMatrix4(T,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Cv(n){let e=new WeakMap;function t(o,a){return a===Va?o.mapping=Sr:a===ch&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Va||a===ch)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gh(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ar=class extends ja{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xr=4,sp=[.125,.215,.35,.446,.526,.582],As=20,Vl=new Ar,rp=new Ee,Gl=null,Wl=0,Xl=0,ql=!1,Cs=(1+Math.sqrt(5))/2,ur=1/Cs,op=[new D(-Cs,ur,0),new D(Cs,ur,0),new D(-ur,0,Cs),new D(ur,0,Cs),new D(0,Cs,-ur),new D(0,Cs,ur),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gl,Wl,Xl),this._renderer.xr.enabled=ql,e.scissorTest=!1,Ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:Gn,format:ai,colorSpace:Dr,depthBuffer:!1},s=ap(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ap(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Rv(r,e,t)}return s}_compileMaterial(e){let t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,i,s){let a=new wn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(rp),h.toneMapping=xi,h.autoClear=!1;let d=new Lt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new ge(new Fn,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(rp),v=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):T===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let S=this._cubeSize;Ca(s,T*S,p>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Sr||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ca(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Vl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=op[(s-r-1)%op.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):As;g>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${As}`);let p=[],T=0;for(let k=0;k<As;++k){let P=k/v,b=Math.exp(-P*P/2);p.push(b),k===0?T+=b:k<g&&(T+=2*b)}for(let k=0;k<p.length;k++)p[k]=p[k]/T;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-i;let y=this._sizeLods[s],z=3*y*(s>S-xr?s-S+xr:0),A=4*(this._cubeSize-y);Ca(t,z,A,3*y,2*y),c.setRenderTarget(t),c.render(u,Vl)}};function Av(n){let e=[],t=[],i=[],s=n,r=n-xr+1+sp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-xr?c=sp[o-n+xr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,T=new Float32Array(v*m*d),S=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let A=0;A<d;A++){let k=A%3*2/3-1,P=A>2?0:-1,b=[k,P,0,k+2/3,P,0,k+2/3,P+1,0,k,P,0,k+2/3,P+1,0,k,P+1,0];T.set(b,v*m*A),S.set(f,g*m*A);let E=[A,A,A,A,A,A];y.set(E,p*m*A)}let z=new wt;z.setAttribute("position",new tn(T,v)),z.setAttribute("uv",new tn(S,g)),z.setAttribute("faceIndex",new tn(y,p)),e.push(z),s>xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ap(n,e,t){let i=new gn(n,e,t);return i.texture.mapping=_c,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Rv(n,e,t){let i=new Float32Array(As),s=new D(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function cp(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function lp(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Va||c===ch,h=c===Sr||c===Er;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Rr(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Rr(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Iv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lv(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let T=d.array;v=d.version;for(let S=0,y=T.length;S<y;S+=3){let z=T[S+0],A=T[S+1],k=T[S+2];f.push(z,A,A,k,k,z)}}else if(m!==void 0){let T=m.array;v=m.version;for(let S=0,y=T.length/3-1;S<y;S+=3){let z=S+0,A=S+1,k=S+2;f.push(z,A,A,k,k,z)}}else return;let g=new(jp(f)?Ka:Ja)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,m);let p=0;for(let T=0;T<m;T++)p+=d[T]*v[T];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Uv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,e,t){let i=new WeakMap,s=new zt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){k.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,z=1;y>e.maxTextureSize&&(z=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*z*4*u),k=new Ya(A,y,z,u);k.type=mi,k.needsUpdate=!0;let P=S*4;for(let E=0;E<u;E++){let B=g[E],j=p[E],Z=T[E],ne=y*z*4*E;for(let x=0;x<B.count;x++){let U=x*P;d===!0&&(s.fromBufferAttribute(B,x),A[ne+U+0]=s.x,A[ne+U+1]=s.y,A[ne+U+2]=s.z,A[ne+U+3]=0),m===!0&&(s.fromBufferAttribute(j,x),A[ne+U+4]=s.x,A[ne+U+5]=s.y,A[ne+U+6]=s.z,A[ne+U+7]=0),v===!0&&(s.fromBufferAttribute(Z,x),A[ne+U+8]=s.x,A[ne+U+9]=s.y,A[ne+U+10]=s.z,A[ne+U+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:k,size:new Ie(y,z)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function zv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ec=class extends Nn{constructor(e,t,i,s,r,o,a,c,l,h=vr){if(h!==vr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vr&&(i=Is),i===void 0&&h===wr&&(i=Tr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vn,this.minFilter=c!==void 0?c:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nm=new Nn,hp=new ec(1,1),im=new Ya,sm=new Hh,rm=new Qa,up=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sc(n,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function Hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),ln(t,i)}}function Vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),ln(t,i)}}function Gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;dp.set(i),n.uniformMatrix4fv(this.addr,!1,dp),ln(t,i)}}function Wv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function $v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hp.compareFunction=Jp,r=hp):r=nm,t.setTexture2D(e||r,s)}function Qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sm,s)}function e_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||rm,s)}function t_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||im,s)}function n_(n){switch(n){case 5126:return Nv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return $v;case 36294:return Zv;case 36295:return Jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(n,e){n.uniform1fv(this.addr,e)}function s_(n,e){let t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function r_(n,e){let t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function o_(n,e){let t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function a_(n,e){let t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c_(n,e){let t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l_(n,e){let t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function h_(n,e){n.uniform1iv(this.addr,e)}function u_(n,e){n.uniform2iv(this.addr,e)}function f_(n,e){n.uniform3iv(this.addr,e)}function d_(n,e){n.uniform4iv(this.addr,e)}function p_(n,e){n.uniform1uiv(this.addr,e)}function m_(n,e){n.uniform2uiv(this.addr,e)}function g_(n,e){n.uniform3uiv(this.addr,e)}function x_(n,e){n.uniform4uiv(this.addr,e)}function y_(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||nm,r[o])}function v_(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sm,r[o])}function __(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rm,r[o])}function M_(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||im,r[o])}function b_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return M_}}var Wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}},Xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function gp(n,e){n.seq.push(e),n.map[e.id]=e}function S_(n,e,t){let i=n.name,s=i.length;for(Yl.lastIndex=0;;){let r=Yl.exec(i),o=Yl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gp(t,l===void 0?new Wh(a,n,e):new Xh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new qh(a),gp(t,u)),t=u}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);S_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function xp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var E_=37297,T_=0;function w_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var yp=new dt;function C_(n){Et._getMatrix(yp,Et.workingColorSpace,n);let e=`mat3( ${yp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case bc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+w_(n.getShaderSource(e),o)}else return s}function A_(n,e){let t=C_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R_(n,e){let t;switch(e){case Eu:t="Linear";break;case Tu:t="Reinhard";break;case wu:t="Cineon";break;case Cu:t="ACESFilmic";break;case Au:t="AgX";break;case Ru:t="Neutral";break;case ag:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Aa=new D;function P_(){Et.getLuminanceCoefficients(Aa);let n=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function L_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function po(n){return n!==""}function _p(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(n){return n.replace(U_,z_)}var k_=new Map;function z_(n,e){let t=pt[e];if(t===void 0){let i=k_.get(e);if(i!==void 0)t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(n){return n.replace(N_,F_)}function F_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Op?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function B_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case Er:e="ENVMAP_TYPE_CUBE";break;case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function V_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vc:e="ENVMAP_BLENDING_MULTIPLY";break;case rg:e="ENVMAP_BLENDING_MIX";break;case og:e="ENVMAP_BLENDING_ADD";break}return e}function G_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function W_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=O_(t),l=B_(t),h=H_(t),u=V_(t),f=G_(t),d=I_(t),m=L_(r),v=s.createProgram(),g,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?pt.tonemapping_pars_fragment:"",t.toneMapping!==xi?R_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),P_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=Yh(o),o=_p(o,t),o=Mp(o,t),a=Yh(a),a=_p(a,t),a=Mp(a,t),o=bp(o),a=bp(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=T+g+o,y=T+p+a,z=xp(s,s.VERTEX_SHADER,S),A=xp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,z),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function k(B){if(n.debug.checkShaderErrors){let j=s.getProgramInfoLog(v).trim(),Z=s.getShaderInfoLog(z).trim(),ne=s.getShaderInfoLog(A).trim(),x=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(x=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,z,A);else{let R=vp(s,z,"vertex"),I=vp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+j+`
`+R+`
`+I)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Z===""||ne==="")&&(U=!1);U&&(B.diagnostics={runnable:x,programLog:j,vertexShader:{log:Z,prefix:g},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(z),s.deleteShader(A),P=new Mr(s,v),b=D_(s,v)}let P;this.getUniforms=function(){return P===void 0&&k(this),P};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,E_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=z,this.fragmentShader=A,this}var X_=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zh(e),t.set(e,i)),i}},Zh=class{constructor(e){this.id=X_++,this.code=e,this.usedTimes=0}};function q_(n,e,t,i,s,r,o){let a=new Za,c=new $h,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,E,B,j,Z){let ne=j.fog,x=Z.geometry,U=b.isMeshStandardMaterial?j.environment:null,R=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),I=R&&R.mapping===_c?R.image.height:null,Q=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ee=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,J=ee!==void 0?ee.length:0,me=0;x.morphAttributes.position!==void 0&&(me=1),x.morphAttributes.normal!==void 0&&(me=2),x.morphAttributes.color!==void 0&&(me=3);let xe,K,re,de;if(Q){let Ke=fi[Q];xe=Ke.vertexShader,K=Ke.fragmentShader}else xe=b.vertexShader,K=b.fragmentShader,c.update(b),re=c.getVertexShaderID(b),de=c.getFragmentShaderID(b);let ye=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),pe=Z.isInstancedMesh===!0,N=Z.isBatchedMesh===!0,te=!!b.map,be=!!b.matcap,Ne=!!R,F=!!b.aoMap,lt=!!b.lightMap,et=!!b.bumpMap,Se=!!b.normalMap,Re=!!b.displacementMap,Ze=!!b.emissiveMap,Ge=!!b.metalnessMap,L=!!b.roughnessMap,_=b.anisotropy>0,G=b.clearcoat>0,ce=b.dispersion>0,he=b.iridescence>0,oe=b.sheen>0,Ue=b.transmission>0,ke=_&&!!b.anisotropyMap,Le=G&&!!b.clearcoatMap,ot=G&&!!b.clearcoatNormalMap,we=G&&!!b.clearcoatRoughnessMap,qe=he&&!!b.iridescenceMap,Ve=he&&!!b.iridescenceThicknessMap,tt=oe&&!!b.sheenColorMap,Oe=oe&&!!b.sheenRoughnessMap,ht=!!b.specularMap,at=!!b.specularColorMap,bt=!!b.specularIntensityMap,H=Ue&&!!b.transmissionMap,We=Ue&&!!b.thicknessMap,ue=!!b.gradientMap,_e=!!b.alphaMap,Ye=b.alphaTest>0,Xe=!!b.alphaHash,ae=!!b.extensions,Pe=xi;b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Pe=n.toneMapping);let le={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:xe,fragmentShader:K,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:N,batchingColor:N&&Z._colorsTexture!==null,instancing:pe,instancingColor:pe&&Z.instanceColor!==null,instancingMorph:pe&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Dr,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:be,envMap:Ne,envMapMode:Ne&&R.mapping,envMapCubeUVHeight:I,aoMap:F,lightMap:lt,bumpMap:et,normalMap:Se,displacementMap:f&&Re,emissiveMap:Ze,normalMapObjectSpace:Se&&b.normalMapType===ug,normalMapTangentSpace:Se&&b.normalMapType===Mc,metalnessMap:Ge,roughnessMap:L,anisotropy:_,anisotropyMap:ke,clearcoat:G,clearcoatMap:Le,clearcoatNormalMap:ot,clearcoatRoughnessMap:we,dispersion:ce,iridescence:he,iridescenceMap:qe,iridescenceThicknessMap:Ve,sheen:oe,sheenColorMap:tt,sheenRoughnessMap:Oe,specularMap:ht,specularColorMap:at,specularIntensityMap:bt,transmission:Ue,transmissionMap:H,thicknessMap:We,gradientMap:ue,opaque:b.transparent===!1&&b.blending===yr&&b.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ye,alphaHash:Xe,combine:b.combine,mapUv:te&&v(b.map.channel),aoMapUv:F&&v(b.aoMap.channel),lightMapUv:lt&&v(b.lightMap.channel),bumpMapUv:et&&v(b.bumpMap.channel),normalMapUv:Se&&v(b.normalMap.channel),displacementMapUv:Re&&v(b.displacementMap.channel),emissiveMapUv:Ze&&v(b.emissiveMap.channel),metalnessMapUv:Ge&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:ke&&v(b.anisotropyMap.channel),clearcoatMapUv:Le&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(b.sheenRoughnessMap.channel),specularMapUv:ht&&v(b.specularMap.channel),specularColorMapUv:at&&v(b.specularColorMap.channel),specularIntensityMapUv:bt&&v(b.specularIntensityMap.channel),transmissionMapUv:H&&v(b.transmissionMap.channel),thicknessMapUv:We&&v(b.thicknessMap.channel),alphaMapUv:_e&&v(b.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Se||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!x.attributes.uv&&(te||_e),fog:!!ne,useFog:b.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Me,skinning:Z.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&Et.getTransfer(b.map.colorSpace)===It,decodeVideoTextureEmissive:Ze&&b.emissiveMap.isVideoTexture===!0&&Et.getTransfer(b.emissiveMap.colorSpace)===It,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===an,flipSided:b.side===Qt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ae&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&b.extensions.multiDraw===!0||N)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function p(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)E.push(B),E.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(T(E,b),S(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function T(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function S(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let E=m[b.type],B;if(E){let j=fi[E];B=cs.clone(j.uniforms)}else B=b.uniforms;return B}function z(b,E){let B;for(let j=0,Z=h.length;j<Z;j++){let ne=h[j];if(ne.cacheKey===E){B=ne,++B.usedTimes;break}}return B===void 0&&(B=new W_(n,E,b,r),h.push(B)),B}function A(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function k(b){c.remove(b)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:z,releaseProgram:A,releaseShaderCache:k,programs:h,dispose:P}}function Y_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ep(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,m,v,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||$_),i.length>1&&i.sort(f||Ep),s.length>1&&s.sort(f||Ep)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Z_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Tp,n.set(i,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function J_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ee};break;case"SpotLight":t={position:new D,direction:new D,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function K_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var j_=0;function Q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eM(n){let e=new J_,t=K_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new Nt,o=new Nt;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,T=0,S=0,y=0,z=0,A=0,k=0;l.sort(Q_);for(let b=0,E=l.length;b<E;b++){let B=l[b],j=B.color,Z=B.intensity,ne=B.distance,x=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=j.r*Z,u+=j.g*Z,f+=j.b*Z;else if(B.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(B.sh.coefficients[U],Z);k++}else if(B.isDirectionalLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let R=B.shadow,I=t.get(B);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,i.directionalShadow[d]=I,i.directionalShadowMap[d]=x,i.directionalShadowMatrix[d]=B.shadow.matrix,T++}i.directional[d]=U,d++}else if(B.isSpotLight){let U=e.get(B);U.position.setFromMatrixPosition(B.matrixWorld),U.color.copy(j).multiplyScalar(Z),U.distance=ne,U.coneCos=Math.cos(B.angle),U.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),U.decay=B.decay,i.spot[v]=U;let R=B.shadow;if(B.map&&(i.spotLightMap[z]=B.map,z++,R.updateMatrices(B),B.castShadow&&A++),i.spotLightMatrix[v]=R.matrix,B.castShadow){let I=t.get(B);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=x,y++}v++}else if(B.isRectAreaLight){let U=e.get(B);U.color.copy(j).multiplyScalar(Z),U.halfWidth.set(B.width*.5,0,0),U.halfHeight.set(0,B.height*.5,0),i.rectArea[g]=U,g++}else if(B.isPointLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),U.distance=B.distance,U.decay=B.decay,B.castShadow){let R=B.shadow,I=t.get(B);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,I.shadowCameraNear=R.camera.near,I.shadowCameraFar=R.camera.far,i.pointShadow[m]=I,i.pointShadowMap[m]=x,i.pointShadowMatrix[m]=B.shadow.matrix,S++}i.point[m]=U,m++}else if(B.isHemisphereLight){let U=e.get(B);U.skyColor.copy(B.color).multiplyScalar(Z),U.groundColor.copy(B.groundColor).multiplyScalar(Z),i.hemi[p]=U,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==z||P.numLightProbes!==k)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+z-A,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=k,P.directionalLength=d,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=z,P.numLightProbes=k,i.version=j_++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let S=l[p];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function wp(n){let e=new eM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function tM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wp(n),e.set(s,[a])):r>=o.length?(a=new wp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jh=class extends ci{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kh=class extends ci{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sM(n,e,t){let i=new _o,s=new Ie,r=new Ie,o=new zt,a=new Jh({depthPacking:hg}),c=new Kh,l={},h=t.maxTextureSize,u={[Qi]:Qt,[Qt]:Qi,[an]:an},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new wt;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Op;let p=this.type;this.render=function(A,k,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),E=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),j=n.state;j.setBlending(gi),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let Z=p!==Li&&this.type===Li,ne=p===Li&&this.type!==Li;for(let x=0,U=A.length;x<U;x++){let R=A[x],I=R.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let Q=I.getFrameExtents();if(s.multiply(Q),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,I.mapSize.y=r.y)),I.map===null||Z===!0||ne===!0){let J=this.type!==Li?{minFilter:Vn,magFilter:Vn}:{};I.map!==null&&I.map.dispose(),I.map=new gn(s.x,s.y,J),I.map.texture.name=R.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();let ee=I.getViewportCount();for(let J=0;J<ee;J++){let me=I.getViewport(J);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),j.viewport(o),I.updateMatrices(R,J),i=I.getFrustum(),y(k,P,I.camera,R,this.type)}I.isPointLightShadow!==!0&&this.type===Li&&T(I,P),I.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,E,B)};function T(A,k){let P=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(k,null,P,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(k,null,P,d,v,null)}function S(A,k,P,b){let E=null,B=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)E=B;else if(E=P.isPointLight===!0?c:a,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let j=E.uuid,Z=k.uuid,ne=l[j];ne===void 0&&(ne={},l[j]=ne);let x=ne[Z];x===void 0&&(x=E.clone(),ne[Z]=x,k.addEventListener("dispose",z)),E=x}if(E.visible=k.visible,E.wireframe=k.wireframe,b===Li?E.side=k.shadowSide!==null?k.shadowSide:k.side:E.side=k.shadowSide!==null?k.shadowSide:u[k.side],E.alphaMap=k.alphaMap,E.alphaTest=k.alphaTest,E.map=k.map,E.clipShadows=k.clipShadows,E.clippingPlanes=k.clippingPlanes,E.clipIntersection=k.clipIntersection,E.displacementMap=k.displacementMap,E.displacementScale=k.displacementScale,E.displacementBias=k.displacementBias,E.wireframeLinewidth=k.wireframeLinewidth,E.linewidth=k.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let j=n.properties.get(E);j.light=P}return E}function y(A,k,P,b,E){if(A.visible===!1)return;if(A.layers.test(k.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Li)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let Z=e.update(A),ne=A.material;if(Array.isArray(ne)){let x=Z.groups;for(let U=0,R=x.length;U<R;U++){let I=x[U],Q=ne[I.materialIndex];if(Q&&Q.visible){let ee=S(A,Q,b,E);A.onBeforeShadow(n,A,k,P,Z,ee,I),n.renderBufferDirect(P,null,Z,ee,A,I),A.onAfterShadow(n,A,k,P,Z,ee,I)}}}else if(ne.visible){let x=S(A,ne,b,E);A.onBeforeShadow(n,A,k,P,Z,x,null),n.renderBufferDirect(P,null,Z,x,A,null),A.onAfterShadow(n,A,k,P,Z,x,null)}}let j=A.children;for(let Z=0,ne=j.length;Z<ne;Z++)y(j[Z],k,P,b,E)}function z(A){A.target.removeEventListener("dispose",z);for(let P in l){let b=l[P],E=A.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var rM={[th]:nh,[ih]:oh,[sh]:ah,[br]:rh,[nh]:th,[oh]:ih,[ah]:sh,[rh]:br};function oM(n,e){function t(){let H=!1,We=new zt,ue=null,_e=new zt(0,0,0,0);return{setMask:function(Ye){ue!==Ye&&!H&&(n.colorMask(Ye,Ye,Ye,Ye),ue=Ye)},setLocked:function(Ye){H=Ye},setClear:function(Ye,Xe,ae,Pe,le){le===!0&&(Ye*=Pe,Xe*=Pe,ae*=Pe),We.set(Ye,Xe,ae,Pe),_e.equals(We)===!1&&(n.clearColor(Ye,Xe,ae,Pe),_e.copy(We))},reset:function(){H=!1,ue=null,_e.set(-1,0,0,0)}}}function i(){let H=!1,We=!1,ue=null,_e=null,Ye=null;return{setReversed:function(Xe){if(We!==Xe){let ae=e.get("EXT_clip_control");We?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let Pe=Ye;Ye=null,this.setClear(Pe)}We=Xe},getReversed:function(){return We},setTest:function(Xe){Xe?ye(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(Xe){ue!==Xe&&!H&&(n.depthMask(Xe),ue=Xe)},setFunc:function(Xe){if(We&&(Xe=rM[Xe]),_e!==Xe){switch(Xe){case th:n.depthFunc(n.NEVER);break;case nh:n.depthFunc(n.ALWAYS);break;case ih:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case sh:n.depthFunc(n.EQUAL);break;case rh:n.depthFunc(n.GEQUAL);break;case oh:n.depthFunc(n.GREATER);break;case ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=Xe}},setLocked:function(Xe){H=Xe},setClear:function(Xe){Ye!==Xe&&(We&&(Xe=1-Xe),n.clearDepth(Xe),Ye=Xe)},reset:function(){H=!1,ue=null,_e=null,Ye=null,We=!1}}}function s(){let H=!1,We=null,ue=null,_e=null,Ye=null,Xe=null,ae=null,Pe=null,le=null;return{setTest:function(Ke){H||(Ke?ye(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(Ke){We!==Ke&&!H&&(n.stencilMask(Ke),We=Ke)},setFunc:function(Ke,st,Ot){(ue!==Ke||_e!==st||Ye!==Ot)&&(n.stencilFunc(Ke,st,Ot),ue=Ke,_e=st,Ye=Ot)},setOp:function(Ke,st,Ot){(Xe!==Ke||ae!==st||Pe!==Ot)&&(n.stencilOp(Ke,st,Ot),Xe=Ke,ae=st,Pe=Ot)},setLocked:function(Ke){H=Ke},setClear:function(Ke){le!==Ke&&(n.clearStencil(Ke),le=Ke)},reset:function(){H=!1,We=null,ue=null,_e=null,Ye=null,Xe=null,ae=null,Pe=null,le=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,T=null,S=null,y=null,z=null,A=null,k=new Ee(0,0,0),P=0,b=!1,E=null,B=null,j=null,Z=null,ne=null,x=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,R=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=R>=1):I.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=R>=2);let Q=null,ee={},J=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),xe=new zt().fromArray(J),K=new zt().fromArray(me);function re(H,We,ue,_e){let Ye=new Uint8Array(4),Xe=n.createTexture();n.bindTexture(H,Xe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<ue;ae++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(We,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Ye):n.texImage2D(We+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ye);return Xe}let de={};de[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(br),et(!1),Se(Pd),ye(n.CULL_FACE),F(gi);function ye(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Me(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function pe(H,We){return u[H]!==We?(n.bindFramebuffer(H,We),u[H]=We,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=We),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=We),!0):!1}function N(H,We){let ue=d,_e=!1;if(H){ue=f.get(We),ue===void 0&&(ue=[],f.set(We,ue));let Ye=H.textures;if(ue.length!==Ye.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Xe=0,ae=Ye.length;Xe<ae;Xe++)ue[Xe]=n.COLOR_ATTACHMENT0+Xe;ue.length=Ye.length,_e=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,_e=!0);_e&&n.drawBuffers(ue)}function te(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let be={[Ui]:n.FUNC_ADD,[G0]:n.FUNC_SUBTRACT,[W0]:n.FUNC_REVERSE_SUBTRACT};be[X0]=n.MIN,be[q0]=n.MAX;let Ne={[Y0]:n.ZERO,[$0]:n.ONE,[Z0]:n.SRC_COLOR,[eh]:n.SRC_ALPHA,[eg]:n.SRC_ALPHA_SATURATE,[Su]:n.DST_COLOR,[K0]:n.DST_ALPHA,[J0]:n.ONE_MINUS_SRC_COLOR,[yo]:n.ONE_MINUS_SRC_ALPHA,[Q0]:n.ONE_MINUS_DST_COLOR,[j0]:n.ONE_MINUS_DST_ALPHA,[tg]:n.CONSTANT_COLOR,[ng]:n.ONE_MINUS_CONSTANT_COLOR,[ig]:n.CONSTANT_ALPHA,[sg]:n.ONE_MINUS_CONSTANT_ALPHA};function F(H,We,ue,_e,Ye,Xe,ae,Pe,le,Ke){if(H===gi){v===!0&&(Me(n.BLEND),v=!1);return}if(v===!1&&(ye(n.BLEND),v=!0),H!==bu){if(H!==g||Ke!==b){if((p!==Ui||y!==Ui)&&(n.blendEquation(n.FUNC_ADD),p=Ui,y=Ui),Ke)switch(H){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.ONE,n.ONE);break;case Id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ld:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ld:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,S=null,z=null,A=null,k.set(0,0,0),P=0,g=H,b=Ke}return}Ye=Ye||We,Xe=Xe||ue,ae=ae||_e,(We!==p||Ye!==y)&&(n.blendEquationSeparate(be[We],be[Ye]),p=We,y=Ye),(ue!==T||_e!==S||Xe!==z||ae!==A)&&(n.blendFuncSeparate(Ne[ue],Ne[_e],Ne[Xe],Ne[ae]),T=ue,S=_e,z=Xe,A=ae),(Pe.equals(k)===!1||le!==P)&&(n.blendColor(Pe.r,Pe.g,Pe.b,le),k.copy(Pe),P=le),g=H,b=!1}function lt(H,We){H.side===an?Me(n.CULL_FACE):ye(n.CULL_FACE);let ue=H.side===Qt;We&&(ue=!ue),et(ue),H.blending===yr&&H.transparent===!1?F(gi):F(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let _e=H.stencilWrite;a.setTest(_e),_e&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ze(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(H){E!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),E=H)}function Se(H){H!==H0?(ye(n.CULL_FACE),H!==B&&(H===Pd?n.cullFace(n.BACK):H===V0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),B=H}function Re(H){H!==j&&(U&&n.lineWidth(H),j=H)}function Ze(H,We,ue){H?(ye(n.POLYGON_OFFSET_FILL),(Z!==We||ne!==ue)&&(n.polygonOffset(We,ue),Z=We,ne=ue)):Me(n.POLYGON_OFFSET_FILL)}function Ge(H){H?ye(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function L(H){H===void 0&&(H=n.TEXTURE0+x-1),Q!==H&&(n.activeTexture(H),Q=H)}function _(H,We,ue){ue===void 0&&(Q===null?ue=n.TEXTURE0+x-1:ue=Q);let _e=ee[ue];_e===void 0&&(_e={type:void 0,texture:void 0},ee[ue]=_e),(_e.type!==H||_e.texture!==We)&&(Q!==ue&&(n.activeTexture(ue),Q=ue),n.bindTexture(H,We||de[H]),_e.type=H,_e.texture=We)}function G(){let H=ee[Q];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(H){xe.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),xe.copy(H))}function Oe(H){K.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function ht(H,We){let ue=l.get(We);ue===void 0&&(ue=new WeakMap,l.set(We,ue));let _e=ue.get(H);_e===void 0&&(_e=n.getUniformBlockIndex(We,H.name),ue.set(H,_e))}function at(H,We){let _e=l.get(We).get(H);c.get(We)!==_e&&(n.uniformBlockBinding(We,_e,H.__bindingPointIndex),c.set(We,_e))}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,ee={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,T=null,S=null,y=null,z=null,A=null,k=new Ee(0,0,0),P=0,b=!1,E=null,B=null,j=null,Z=null,ne=null,xe.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:Me,bindFramebuffer:pe,drawBuffers:N,useProgram:te,setBlending:F,setMaterial:lt,setFlipSided:et,setCullFace:Se,setLineWidth:Re,setPolygonOffset:Ze,setScissorTest:Ge,activeTexture:L,bindTexture:_,unbindTexture:G,compressedTexImage2D:ce,compressedTexImage3D:he,texImage2D:qe,texImage3D:Ve,updateUBOMapping:ht,uniformBlockBinding:at,texStorage2D:ot,texStorage3D:we,texSubImage2D:oe,texSubImage3D:Ue,compressedTexSubImage2D:ke,compressedTexSubImage3D:Le,scissor:tt,viewport:Oe,reset:bt}}function Cp(n,e,t,i){let s=aM(i);switch(t){case Wp:return n*e;case qp:return n*e;case Yp:return n*e*2;case Du:return n*e/s.components*s.byteLength;case Uu:return n*e/s.components*s.byteLength;case $p:return n*e*2/s.components*s.byteLength;case ku:return n*e*2/s.components*s.byteLength;case Xp:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case zu:return n*e*4/s.components*s.byteLength;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:case dh:return Math.max(n,16)*Math.max(e,8)/4;case hh:case fh:return Math.max(n,8)*Math.max(e,8)/2;case ph:case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ha:case Ih:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zp:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uh:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aM(n){switch(n){case Ni:case Hp:return{byteLength:1,components:1};case vo:case Vp:case Gn:return{byteLength:2,components:1};case Iu:case Lu:return{byteLength:2,components:4};case Is:case Pu:case mi:return{byteLength:4,components:1};case Gp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function cM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,_){return d?new OffscreenCanvas(L,_):Xa("canvas")}function v(L,_,G){let ce=1,he=Ge(L);if((he.width>G||he.height>G)&&(ce=G/Math.max(he.width,he.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let oe=Math.floor(ce*he.width),Ue=Math.floor(ce*he.height);u===void 0&&(u=m(oe,Ue));let ke=_?m(oe,Ue):u;return ke.width=oe,ke.height=Ue,ke.getContext("2d").drawImage(L,0,0,oe,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+oe+"x"+Ue+")."),ke}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,_,G,ce,he=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let oe=_;if(_===n.RED&&(G===n.FLOAT&&(oe=n.R32F),G===n.HALF_FLOAT&&(oe=n.R16F),G===n.UNSIGNED_BYTE&&(oe=n.R8)),_===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.R8UI),G===n.UNSIGNED_SHORT&&(oe=n.R16UI),G===n.UNSIGNED_INT&&(oe=n.R32UI),G===n.BYTE&&(oe=n.R8I),G===n.SHORT&&(oe=n.R16I),G===n.INT&&(oe=n.R32I)),_===n.RG&&(G===n.FLOAT&&(oe=n.RG32F),G===n.HALF_FLOAT&&(oe=n.RG16F),G===n.UNSIGNED_BYTE&&(oe=n.RG8)),_===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RG8UI),G===n.UNSIGNED_SHORT&&(oe=n.RG16UI),G===n.UNSIGNED_INT&&(oe=n.RG32UI),G===n.BYTE&&(oe=n.RG8I),G===n.SHORT&&(oe=n.RG16I),G===n.INT&&(oe=n.RG32I)),_===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),G===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),G===n.UNSIGNED_INT&&(oe=n.RGB32UI),G===n.BYTE&&(oe=n.RGB8I),G===n.SHORT&&(oe=n.RGB16I),G===n.INT&&(oe=n.RGB32I)),_===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),G===n.UNSIGNED_INT&&(oe=n.RGBA32UI),G===n.BYTE&&(oe=n.RGBA8I),G===n.SHORT&&(oe=n.RGBA16I),G===n.INT&&(oe=n.RGBA32I)),_===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),_===n.RGBA){let Ue=he?bc:Et.getTransfer(ce);G===n.FLOAT&&(oe=n.RGBA32F),G===n.HALF_FLOAT&&(oe=n.RGBA16F),G===n.UNSIGNED_BYTE&&(oe=Ue===It?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function y(L,_){let G;return L?_===null||_===Is||_===Tr?G=n.DEPTH24_STENCIL8:_===mi?G=n.DEPTH32F_STENCIL8:_===vo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Is||_===Tr?G=n.DEPTH_COMPONENT24:_===mi?G=n.DEPTH_COMPONENT32F:_===vo&&(G=n.DEPTH_COMPONENT16),G}function z(L,_){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==pi?Math.log2(Math.max(_.width,_.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?_.mipmaps.length:1}function A(L){let _=L.target;_.removeEventListener("dispose",A),P(_),_.isVideoTexture&&h.delete(_)}function k(L){let _=L.target;_.removeEventListener("dispose",k),E(_)}function P(L){let _=i.get(L);if(_.__webglInit===void 0)return;let G=L.source,ce=f.get(G);if(ce){let he=ce[_.__cacheKey];he.usedTimes--,he.usedTimes===0&&b(L),Object.keys(ce).length===0&&f.delete(G)}i.remove(L)}function b(L){let _=i.get(L);n.deleteTexture(_.__webglTexture);let G=L.source,ce=f.get(G);delete ce[_.__cacheKey],o.memory.textures--}function E(L){let _=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(_.__webglFramebuffer[ce]))for(let he=0;he<_.__webglFramebuffer[ce].length;he++)n.deleteFramebuffer(_.__webglFramebuffer[ce][he]);else n.deleteFramebuffer(_.__webglFramebuffer[ce]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ce])}else{if(Array.isArray(_.__webglFramebuffer))for(let ce=0;ce<_.__webglFramebuffer.length;ce++)n.deleteFramebuffer(_.__webglFramebuffer[ce]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ce=0;ce<_.__webglColorRenderbuffer.length;ce++)_.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ce]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=L.textures;for(let ce=0,he=G.length;ce<he;ce++){let oe=i.get(G[ce]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(G[ce])}i.remove(L)}let B=0;function j(){B=0}function Z(){let L=B;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function ne(L){let _=[];return _.push(L.wrapS),_.push(L.wrapT),_.push(L.wrapR||0),_.push(L.magFilter),_.push(L.minFilter),_.push(L.anisotropy),_.push(L.internalFormat),_.push(L.format),_.push(L.type),_.push(L.generateMipmaps),_.push(L.premultiplyAlpha),_.push(L.flipY),_.push(L.unpackAlignment),_.push(L.colorSpace),_.join()}function x(L,_){let G=i.get(L);if(L.isVideoTexture&&Re(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){let ce=L.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,L,_);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+_)}function U(L,_){let G=i.get(L);if(L.version>0&&G.__version!==L.version){K(G,L,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+_)}function R(L,_){let G=i.get(L);if(L.version>0&&G.__version!==L.version){K(G,L,_);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+_)}function I(L,_){let G=i.get(L);if(L.version>0&&G.__version!==L.version){re(G,L,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+_)}let Q={[pn]:n.REPEAT,[Rs]:n.CLAMP_TO_EDGE,[lh]:n.MIRRORED_REPEAT},ee={[Vn]:n.NEAREST,[cg]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},J={[fg]:n.NEVER,[yg]:n.ALWAYS,[dg]:n.LESS,[Jp]:n.LEQUAL,[pg]:n.EQUAL,[xg]:n.GEQUAL,[mg]:n.GREATER,[gg]:n.NOTEQUAL};function me(L,_){if(_.type===mi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===pi||_.magFilter===yl||_.magFilter===ca||_.magFilter===Ps||_.minFilter===pi||_.minFilter===yl||_.minFilter===ca||_.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Q[_.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Q[_.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Q[_.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ee[_.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ee[_.minFilter]),_.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,J[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Vn||_.minFilter!==ca&&_.minFilter!==Ps||_.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function xe(L,_){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,_.addEventListener("dispose",A));let ce=_.source,he=f.get(ce);he===void 0&&(he={},f.set(ce,he));let oe=ne(_);if(oe!==L.__cacheKey){he[oe]===void 0&&(he[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),he[oe].usedTimes++;let Ue=he[L.__cacheKey];Ue!==void 0&&(he[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(_)),L.__cacheKey=oe,L.__webglTexture=he[oe].texture}return G}function K(L,_,G){let ce=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=n.TEXTURE_3D);let he=xe(L,_),oe=_.source;t.bindTexture(ce,L.__webglTexture,n.TEXTURE0+G);let Ue=i.get(oe);if(oe.version!==Ue.__version||he===!0){t.activeTexture(n.TEXTURE0+G);let ke=Et.getPrimaries(Et.workingColorSpace),Le=_.colorSpace===Ji?null:Et.getPrimaries(_.colorSpace),ot=_.colorSpace===Ji||ke===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let we=v(_.image,!1,s.maxTextureSize);we=Ze(_,we);let qe=r.convert(_.format,_.colorSpace),Ve=r.convert(_.type),tt=S(_.internalFormat,qe,Ve,_.colorSpace,_.isVideoTexture);me(ce,_);let Oe,ht=_.mipmaps,at=_.isVideoTexture!==!0,bt=Ue.__version===void 0||he===!0,H=oe.dataReady,We=z(_,we);if(_.isDepthTexture)tt=y(_.format===wr,_.type),bt&&(at?t.texStorage2D(n.TEXTURE_2D,1,tt,we.width,we.height):t.texImage2D(n.TEXTURE_2D,0,tt,we.width,we.height,0,qe,Ve,null));else if(_.isDataTexture)if(ht.length>0){at&&bt&&t.texStorage2D(n.TEXTURE_2D,We,tt,ht[0].width,ht[0].height);for(let ue=0,_e=ht.length;ue<_e;ue++)Oe=ht[ue],at?H&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Oe.width,Oe.height,qe,Ve,Oe.data):t.texImage2D(n.TEXTURE_2D,ue,tt,Oe.width,Oe.height,0,qe,Ve,Oe.data);_.generateMipmaps=!1}else at?(bt&&t.texStorage2D(n.TEXTURE_2D,We,tt,we.width,we.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we.width,we.height,qe,Ve,we.data)):t.texImage2D(n.TEXTURE_2D,0,tt,we.width,we.height,0,qe,Ve,we.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){at&&bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,tt,ht[0].width,ht[0].height,we.depth);for(let ue=0,_e=ht.length;ue<_e;ue++)if(Oe=ht[ue],_.format!==ai)if(qe!==null)if(at){if(H)if(_.layerUpdates.size>0){let Ye=Cp(Oe.width,Oe.height,_.format,_.type);for(let Xe of _.layerUpdates){let ae=Oe.data.subarray(Xe*Ye/Oe.data.BYTES_PER_ELEMENT,(Xe+1)*Ye/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Xe,Oe.width,Oe.height,1,qe,ae)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Oe.width,Oe.height,we.depth,qe,Oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,tt,Oe.width,Oe.height,we.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Oe.width,Oe.height,we.depth,qe,Ve,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,tt,Oe.width,Oe.height,we.depth,0,qe,Ve,Oe.data)}else{at&&bt&&t.texStorage2D(n.TEXTURE_2D,We,tt,ht[0].width,ht[0].height);for(let ue=0,_e=ht.length;ue<_e;ue++)Oe=ht[ue],_.format!==ai?qe!==null?at?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Oe.width,Oe.height,qe,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,tt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?H&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Oe.width,Oe.height,qe,Ve,Oe.data):t.texImage2D(n.TEXTURE_2D,ue,tt,Oe.width,Oe.height,0,qe,Ve,Oe.data)}else if(_.isDataArrayTexture)if(at){if(bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,tt,we.width,we.height,we.depth),H)if(_.layerUpdates.size>0){let ue=Cp(we.width,we.height,_.format,_.type);for(let _e of _.layerUpdates){let Ye=we.data.subarray(_e*ue/we.data.BYTES_PER_ELEMENT,(_e+1)*ue/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,we.width,we.height,1,qe,Ve,Ye)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,qe,Ve,we.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,we.width,we.height,we.depth,0,qe,Ve,we.data);else if(_.isData3DTexture)at?(bt&&t.texStorage3D(n.TEXTURE_3D,We,tt,we.width,we.height,we.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,qe,Ve,we.data)):t.texImage3D(n.TEXTURE_3D,0,tt,we.width,we.height,we.depth,0,qe,Ve,we.data);else if(_.isFramebufferTexture){if(bt)if(at)t.texStorage2D(n.TEXTURE_2D,We,tt,we.width,we.height);else{let ue=we.width,_e=we.height;for(let Ye=0;Ye<We;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,tt,ue,_e,0,qe,Ve,null),ue>>=1,_e>>=1}}else if(ht.length>0){if(at&&bt){let ue=Ge(ht[0]);t.texStorage2D(n.TEXTURE_2D,We,tt,ue.width,ue.height)}for(let ue=0,_e=ht.length;ue<_e;ue++)Oe=ht[ue],at?H&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,qe,Ve,Oe):t.texImage2D(n.TEXTURE_2D,ue,tt,qe,Ve,Oe);_.generateMipmaps=!1}else if(at){if(bt){let ue=Ge(we);t.texStorage2D(n.TEXTURE_2D,We,tt,ue.width,ue.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,qe,Ve,we)}else t.texImage2D(n.TEXTURE_2D,0,tt,qe,Ve,we);g(_)&&p(ce),Ue.__version=oe.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function re(L,_,G){if(_.image.length!==6)return;let ce=xe(L,_),he=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);let oe=i.get(he);if(he.version!==oe.__version||ce===!0){t.activeTexture(n.TEXTURE0+G);let Ue=Et.getPrimaries(Et.workingColorSpace),ke=_.colorSpace===Ji?null:Et.getPrimaries(_.colorSpace),Le=_.colorSpace===Ji||Ue===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ot=_.isCompressedTexture||_.image[0].isCompressedTexture,we=_.image[0]&&_.image[0].isDataTexture,qe=[];for(let _e=0;_e<6;_e++)!ot&&!we?qe[_e]=v(_.image[_e],!0,s.maxCubemapSize):qe[_e]=we?_.image[_e].image:_.image[_e],qe[_e]=Ze(_,qe[_e]);let Ve=qe[0],tt=r.convert(_.format,_.colorSpace),Oe=r.convert(_.type),ht=S(_.internalFormat,tt,Oe,_.colorSpace),at=_.isVideoTexture!==!0,bt=oe.__version===void 0||ce===!0,H=he.dataReady,We=z(_,Ve);me(n.TEXTURE_CUBE_MAP,_);let ue;if(ot){at&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ht,Ve.width,Ve.height);for(let _e=0;_e<6;_e++){ue=qe[_e].mipmaps;for(let Ye=0;Ye<ue.length;Ye++){let Xe=ue[Ye];_.format!==ai?tt!==null?at?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Xe.width,Xe.height,tt,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,ht,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Xe.width,Xe.height,tt,Oe,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,ht,Xe.width,Xe.height,0,tt,Oe,Xe.data)}}}else{if(ue=_.mipmaps,at&&bt){ue.length>0&&We++;let _e=Ge(qe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ht,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(we){at?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,qe[_e].width,qe[_e].height,tt,Oe,qe[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ht,qe[_e].width,qe[_e].height,0,tt,Oe,qe[_e].data);for(let Ye=0;Ye<ue.length;Ye++){let ae=ue[Ye].image[_e].image;at?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,ae.width,ae.height,tt,Oe,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,ht,ae.width,ae.height,0,tt,Oe,ae.data)}}else{at?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,tt,Oe,qe[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ht,tt,Oe,qe[_e]);for(let Ye=0;Ye<ue.length;Ye++){let Xe=ue[Ye];at?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,tt,Oe,Xe.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,ht,tt,Oe,Xe.image[_e])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),oe.__version=he.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function de(L,_,G,ce,he,oe){let Ue=r.convert(G.format,G.colorSpace),ke=r.convert(G.type),Le=S(G.internalFormat,Ue,ke,G.colorSpace),ot=i.get(_),we=i.get(G);if(we.__renderTarget=_,!ot.__hasExternalTextures){let qe=Math.max(1,_.width>>oe),Ve=Math.max(1,_.height>>oe);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,oe,Le,qe,Ve,_.depth,0,Ue,ke,null):t.texImage2D(he,oe,Le,qe,Ve,0,Ue,ke,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Se(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,he,we.__webglTexture,0,et(_)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,he,we.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(L,_,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),_.depthBuffer){let ce=_.depthTexture,he=ce&&ce.isDepthTexture?ce.type:null,oe=y(_.stencilBuffer,he),Ue=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=et(_);Se(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,oe,_.width,_.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,oe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,oe,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,L)}else{let ce=_.textures;for(let he=0;he<ce.length;he++){let oe=ce[he],Ue=r.convert(oe.format,oe.colorSpace),ke=r.convert(oe.type),Le=S(oe.internalFormat,Ue,ke,oe.colorSpace),ot=et(_);G&&Se(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,Le,_.width,_.height):Se(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,Le,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Le,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(L,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=i.get(_.depthTexture);ce.__renderTarget=_,(!ce.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),x(_.depthTexture,0);let he=ce.__webglTexture,oe=et(_);if(_.depthTexture.format===vr)Se(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(_.depthTexture.format===wr)Se(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function pe(L){let _=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){let he=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",he)};ce.addEventListener("dispose",he),_.__depthDisposeCallback=he}_.__boundDepthTexture=ce}if(L.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Me(_.__webglFramebuffer,L)}else if(G){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=n.createRenderbuffer(),ye(_.__webglDepthbuffer[ce],L,!1);else{let he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=_.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ye(_.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function N(L,_,G){let ce=i.get(L);_!==void 0&&de(ce.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&pe(L)}function te(L){let _=L.texture,G=i.get(L),ce=i.get(_);L.addEventListener("dispose",k);let he=L.textures,oe=L.isWebGLCubeRenderTarget===!0,Ue=he.length>1;if(Ue||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=_.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[ke]=[];for(let Le=0;Le<_.mipmaps.length;Le++)G.__webglFramebuffer[ke][Le]=n.createFramebuffer()}else G.__webglFramebuffer[ke]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let ke=0;ke<_.mipmaps.length;ke++)G.__webglFramebuffer[ke]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ke=0,Le=he.length;ke<Le;ke++){let ot=i.get(he[ke]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Se(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ke=0;ke<he.length;ke++){let Le=he[ke];G.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ke]);let ot=r.convert(Le.format,Le.colorSpace),we=r.convert(Le.type),qe=S(Le.internalFormat,ot,we,Le.colorSpace,L.isXRRenderTarget===!0),Ve=et(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,qe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,G.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),me(n.TEXTURE_CUBE_MAP,_);for(let ke=0;ke<6;ke++)if(_.mipmaps&&_.mipmaps.length>0)for(let Le=0;Le<_.mipmaps.length;Le++)de(G.__webglFramebuffer[ke][Le],L,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Le);else de(G.__webglFramebuffer[ke],L,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);g(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ke=0,Le=he.length;ke<Le;ke++){let ot=he[ke],we=i.get(ot);t.bindTexture(n.TEXTURE_2D,we.__webglTexture),me(n.TEXTURE_2D,ot),de(G.__webglFramebuffer,L,ot,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,0),g(ot)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ke=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ke=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ke,ce.__webglTexture),me(ke,_),_.mipmaps&&_.mipmaps.length>0)for(let Le=0;Le<_.mipmaps.length;Le++)de(G.__webglFramebuffer[Le],L,_,n.COLOR_ATTACHMENT0,ke,Le);else de(G.__webglFramebuffer,L,_,n.COLOR_ATTACHMENT0,ke,0);g(_)&&p(ke),t.unbindTexture()}L.depthBuffer&&pe(L)}function be(L){let _=L.textures;for(let G=0,ce=_.length;G<ce;G++){let he=_[G];if(g(he)){let oe=T(L),Ue=i.get(he).__webglTexture;t.bindTexture(oe,Ue),p(oe),t.unbindTexture()}}}let Ne=[],F=[];function lt(L){if(L.samples>0){if(Se(L)===!1){let _=L.textures,G=L.width,ce=L.height,he=n.COLOR_BUFFER_BIT,oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(L),ke=_.length>1;if(ke)for(let Le=0;Le<_.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<_.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),ke){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let ot=i.get(_[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,G,ce,0,0,G,ce,he,n.NEAREST),c===!0&&(Ne.length=0,F.length=0,Ne.push(n.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ne.push(oe),F.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let Le=0;Le<_.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let ot=i.get(_[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,ot,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let _=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function et(L){return Math.min(s.maxSamples,L.samples)}function Se(L){let _=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Re(L){let _=o.render.frame;h.get(L)!==_&&(h.set(L,_),L.update())}function Ze(L,_){let G=L.colorSpace,ce=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Dr&&G!==Ji&&(Et.getTransfer(G)===It?(ce!==ai||he!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),_}function Ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=j,this.setTexture2D=x,this.setTexture2DArray=U,this.setTexture3D=R,this.setTextureCube=I,this.rebindTextures=N,this.setupRenderTarget=te,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Se}function lM(n,e){function t(i,s=Ji){let r,o=Et.getTransfer(s);if(i===Ni)return n.UNSIGNED_BYTE;if(i===Iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hp)return n.BYTE;if(i===Vp)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===Pu)return n.INT;if(i===Is)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Wp)return n.ALPHA;if(i===Xp)return n.RGB;if(i===ai)return n.RGBA;if(i===qp)return n.LUMINANCE;if(i===Yp)return n.LUMINANCE_ALPHA;if(i===vr)return n.DEPTH_COMPONENT;if(i===wr)return n.DEPTH_STENCIL;if(i===Du)return n.RED;if(i===Uu)return n.RED_INTEGER;if(i===$p)return n.RG;if(i===ku)return n.RG_INTEGER;if(i===zu)return n.RGBA_INTEGER;if(i===Na||i===Fa||i===Oa||i===Ba)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hh||i===uh||i===fh||i===dh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ph||i===mh||i===gh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ph||i===mh)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xh||i===yh||i===vh||i===_h||i===Mh||i===bh||i===Sh||i===Eh||i===Th||i===wh||i===Ch||i===Ah||i===Rh||i===Ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_h)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ch)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===Ih||i===Lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ha)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zp||i===Dh||i===Uh||i===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jh=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hM={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fM=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wt({vertexShader:uM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends es{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=new Qh,g=t.getContextAttributes(),p=null,T=null,S=[],y=[],z=new Ie,A=null,k=new wn;k.viewport=new zt;let P=new wn;P.viewport=new zt;let b=[k,P],E=new jh,B=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=S[K];return re===void 0&&(re=new mo,S[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=S[K];return re===void 0&&(re=new mo,S[K]=re),re.getGripSpace()},this.getHand=function(K){let re=S[K];return re===void 0&&(re=new mo,S[K]=re),re.getHandSpace()};function Z(K){let re=y.indexOf(K.inputSource);if(re===-1)return;let de=S[re];de!==void 0&&(de.update(K.inputSource,K.frame,l||o),de.dispatchEvent({type:K.type,data:K.inputSource}))}function ne(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",x);for(let K=0;K<S.length;K++){let re=y[K];re!==null&&(y[K]=null,S[K].disconnect(re))}B=null,j=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,T=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",x),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){let re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new gn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let re=null,de=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?wr:vr,de=g.stencil?Tr:Is);let Me={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new gn(f.textureWidth,f.textureHeight,{format:ai,type:Ni,depthTexture:new ec(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function x(K){for(let re=0;re<K.removed.length;re++){let de=K.removed[re],ye=y.indexOf(de);ye>=0&&(y[ye]=null,S[ye].disconnect(de))}for(let re=0;re<K.added.length;re++){let de=K.added[re],ye=y.indexOf(de);if(ye===-1){for(let pe=0;pe<S.length;pe++)if(pe>=y.length){y.push(de),ye=pe;break}else if(y[pe]===null){y[pe]=de,ye=pe;break}if(ye===-1)break}let Me=S[ye];Me&&Me.connect(de)}}let U=new D,R=new D;function I(K,re,de){U.setFromMatrixPosition(re.matrixWorld),R.setFromMatrixPosition(de.matrixWorld);let ye=U.distanceTo(R),Me=re.projectionMatrix.elements,pe=de.projectionMatrix.elements,N=Me[14]/(Me[10]-1),te=Me[14]/(Me[10]+1),be=(Me[9]+1)/Me[5],Ne=(Me[9]-1)/Me[5],F=(Me[8]-1)/Me[0],lt=(pe[8]+1)/pe[0],et=N*F,Se=N*lt,Re=ye/(-F+lt),Ze=Re*-F;if(re.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ze),K.translateZ(Re),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Ge=N+Re,L=te+Re,_=et-Ze,G=Se+(ye-Ze),ce=be*te/L*Ge,he=Ne*te/L*Ge;K.projectionMatrix.makePerspective(_,G,ce,he,Ge,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let re=K.near,de=K.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(de=v.depthFar)),E.near=P.near=k.near=re,E.far=P.far=k.far=de,(B!==E.near||j!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),B=E.near,j=E.far),k.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,E.layers.mask=k.layers.mask|P.layers.mask;let ye=K.parent,Me=E.cameras;Q(E,ye);for(let pe=0;pe<Me.length;pe++)Q(Me[pe],ye);Me.length===2?I(E,k,P):E.projectionMatrix.copy(k.projectionMatrix),ee(K,E,ye)};function ee(K,re,de){de===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let J=null;function me(K,re){if(h=re.getViewerPose(l||o),m=re,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let ye=!1;de.length!==E.cameras.length&&(E.cameras.length=0,ye=!0);for(let pe=0;pe<de.length;pe++){let N=de[pe],te=null;if(d!==null)te=d.getViewport(N);else{let Ne=u.getViewSubImage(f,N);te=Ne.viewport,pe===0&&(e.setRenderTargetTextures(T,Ne.colorTexture,f.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(T))}let be=b[pe];be===void 0&&(be=new wn,be.layers.enable(pe),be.viewport=new zt,b[pe]=be),be.matrix.fromArray(N.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(N.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(te.x,te.y,te.width,te.height),pe===0&&(E.matrix.copy(be.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ye===!0&&E.cameras.push(be)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")){let pe=u.getDepthInformation(de[0]);pe&&pe.isValid&&pe.texture&&v.init(e,pe,s.renderState)}}for(let de=0;de<S.length;de++){let ye=y[de],Me=S[de];ye!==null&&Me!==void 0&&Me.update(ye,re,l||o)}J&&J(K,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}let xe=new tm;xe.setAnimationLoop(me),this.setAnimationLoop=function(K){J=K},this.dispose=function(){}}},ws=new jn,dM=new Nt;function pM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,em(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,T,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=e.get(p),S=T.envMap,y=T.envMapRotation;S&&(g.envMap.value=S,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),g.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(ws)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,T,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let T=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,S){let y=S.program;i.uniformBlockBinding(T,y)}function l(T,S){let y=s[T.id];y===void 0&&(m(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",g));let z=S.program;i.updateUBOMapping(T,z);let A=e.render.frame;r[T.id]!==A&&(f(T),r[T.id]=A)}function h(T){let S=u();T.__bindingPointIndex=S;let y=n.createBuffer(),z=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,z,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=s[T.id],y=T.uniforms,z=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,k=y.length;A<k;A++){let P=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,E=P.length;b<E;b++){let B=P[b];if(d(B,A,b,z)===!0){let j=B.__offset,Z=Array.isArray(B.value)?B.value:[B.value],ne=0;for(let x=0;x<Z.length;x++){let U=Z[x],R=v(U);typeof U=="number"||typeof U=="boolean"?(B.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,j+ne,B.__data)):U.isMatrix3?(B.__data[0]=U.elements[0],B.__data[1]=U.elements[1],B.__data[2]=U.elements[2],B.__data[3]=0,B.__data[4]=U.elements[3],B.__data[5]=U.elements[4],B.__data[6]=U.elements[5],B.__data[7]=0,B.__data[8]=U.elements[6],B.__data[9]=U.elements[7],B.__data[10]=U.elements[8],B.__data[11]=0):(U.toArray(B.__data,ne),ne+=R.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,j,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,S,y,z){let A=T.value,k=S+"_"+y;if(z[k]===void 0)return typeof A=="number"||typeof A=="boolean"?z[k]=A:z[k]=A.clone(),!0;{let P=z[k];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return z[k]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(T){let S=T.uniforms,y=0,z=16;for(let k=0,P=S.length;k<P;k++){let b=Array.isArray(S[k])?S[k]:[S[k]];for(let E=0,B=b.length;E<B;E++){let j=b[E],Z=Array.isArray(j.value)?j.value:[j.value];for(let ne=0,x=Z.length;ne<x;ne++){let U=Z[ne],R=v(U),I=y%z,Q=I%R.boundary,ee=I+Q;y+=Q,ee!==0&&z-ee<R.storage&&(y+=z-ee),j.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=y,y+=R.storage}}}let A=y%z;return A>0&&(y+=z-A),T.__size=y,T.__cache={},this}function v(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function g(T){let S=T.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var tc=class{constructor(e={}){let{canvas:t=_g(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=xi,this.toneMappingExposure=1;let y=this,z=!1,A=0,k=0,P=null,b=-1,E=null,B=new zt,j=new zt,Z=null,ne=new Ee(0),x=0,U=t.width,R=t.height,I=1,Q=null,ee=null,J=new zt(0,0,U,R),me=new zt(0,0,U,R),xe=!1,K=new _o,re=!1,de=!1,ye=new Nt,Me=new Nt,pe=new D,N=new zt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ne(){return P===null?I:1}let F=i;function lt(C,Y){return t.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),F===null){let Y="webgl2";if(F=lt(Y,C),F===null)throw lt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,Se,Re,Ze,Ge,L,_,G,ce,he,oe,Ue,ke,Le,ot,we,qe,Ve,tt,Oe,ht,at,bt,H;function We(){et=new Iv(F),et.init(),at=new lM(F,et),Se=new Tv(F,et,e,at),Re=new oM(F,et),Se.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),Ze=new Uv(F),Ge=new Y_,L=new cM(F,et,Re,Ge,Se,at,Ze),_=new Cv(y),G=new Pv(y),ce=new Hg(F),bt=new Sv(F,ce),he=new Lv(F,ce,Ze,bt),oe=new zv(F,he,ce,Ze),tt=new kv(F,Se,L),we=new wv(Ge),Ue=new q_(y,_,G,et,Se,bt,we),ke=new pM(y,Ge),Le=new Z_,ot=new tM(et),Ve=new bv(y,_,G,Re,oe,d,c),qe=new sM(y,oe,Se),H=new mM(F,Ze,Se,Re),Oe=new Ev(F,et,Ze),ht=new Dv(F,et,Ze),Ze.programs=Ue.programs,y.capabilities=Se,y.extensions=et,y.properties=Ge,y.renderLists=Le,y.shadowMap=qe,y.state=Re,y.info=Ze}We();let ue=new eu(y,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(C){C!==void 0&&(I=C,this.setSize(U,R,!1))},this.getSize=function(C){return C.set(U,R)},this.setSize=function(C,Y,ie=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,R=Y,t.width=Math.floor(C*I),t.height=Math.floor(Y*I),ie===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(U*I,R*I).floor()},this.setDrawingBufferSize=function(C,Y,ie){U=C,R=Y,I=ie,t.width=Math.floor(C*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(B)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,Y,ie,se){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,Y,ie,se),Re.viewport(B.copy(J).multiplyScalar(I).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,Y,ie,se){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,Y,ie,se),Re.scissor(j.copy(me).multiplyScalar(I).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){Re.setScissorTest(xe=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){ee=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(C=!0,Y=!0,ie=!0){let se=0;if(C){let $=!1;if(P!==null){let De=P.texture.format;$=De===zu||De===ku||De===Uu}if($){let De=P.texture.type,Je=De===Ni||De===Is||De===vo||De===Tr||De===Iu||De===Lu,je=Ve.getClearColor(),M=Ve.getClearAlpha(),O=je.r,q=je.g,w=je.b;Je?(m[0]=O,m[1]=q,m[2]=w,m[3]=M,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=O,v[1]=q,v[2]=w,v[3]=M,F.clearBufferiv(F.COLOR,0,v))}else se|=F.COLOR_BUFFER_BIT}Y&&(se|=F.DEPTH_BUFFER_BIT),ie&&(se|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Le.dispose(),ot.dispose(),Ge.dispose(),_.dispose(),G.dispose(),oe.dispose(),bt.dispose(),H.dispose(),Ue.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Yt),ue.removeEventListener("sessionend",bn),rn.stop()};function _e(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let C=Ze.autoReset,Y=qe.enabled,ie=qe.autoUpdate,se=qe.needsUpdate,$=qe.type;We(),Ze.autoReset=C,qe.enabled=Y,qe.autoUpdate=ie,qe.needsUpdate=se,qe.type=$}function Xe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ae(C){let Y=C.target;Y.removeEventListener("dispose",ae),Pe(Y)}function Pe(C){le(C),Ge.remove(C)}function le(C){let Y=Ge.get(C).programs;Y!==void 0&&(Y.forEach(function(ie){Ue.releaseProgram(ie)}),C.isShaderMaterial&&Ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ie,se,$,De){Y===null&&(Y=te);let Je=$.isMesh&&$.matrixWorld.determinant()<0,je=Ys(C,Y,ie,se,$);Re.setMaterial(se,Je);let M=ie.index,O=1;if(se.wireframe===!0){if(M=he.getWireframeAttribute(ie),M===void 0)return;O=2}let q=ie.drawRange,w=ie.attributes.position,W=q.start*O,V=(q.start+q.count)*O;De!==null&&(W=Math.max(W,De.start*O),V=Math.min(V,(De.start+De.count)*O)),M!==null?(W=Math.max(W,0),V=Math.min(V,M.count)):w!=null&&(W=Math.max(W,0),V=Math.min(V,w.count));let fe=V-W;if(fe<0||fe===1/0)return;bt.setup($,se,je,ie,M);let Te,Ce=Oe;if(M!==null&&(Te=ce.get(M),Ce=ht,Ce.setIndex(Te)),$.isMesh)se.wireframe===!0?(Re.setLineWidth(se.wireframeLinewidth*Ne()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if($.isLine){let ve=se.linewidth;ve===void 0&&(ve=1),Re.setLineWidth(ve*Ne()),$.isLineSegments?Ce.setMode(F.LINES):$.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else $.isPoints?Ce.setMode(F.POINTS):$.isSprite&&Ce.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ce.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Ce.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ve=$._multiDrawStarts,Be=$._multiDrawCounts,ze=$._multiDrawCount,ct=M?ce.get(M).bytesPerElement:1,ut=Ge.get(se).currentProgram.getUniforms();for(let yt=0;yt<ze;yt++)ut.setValue(F,"_gl_DrawID",yt),Ce.render(ve[yt]/ct,Be[yt])}else if($.isInstancedMesh)Ce.renderInstances(W,fe,$.count);else if(ie.isInstancedBufferGeometry){let ve=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Be=Math.min(ie.instanceCount,ve);Ce.renderInstances(W,fe,Be)}else Ce.render(W,fe)};function Ke(C,Y,ie){C.transparent===!0&&C.side===an&&C.forceSinglePass===!1?(C.side=Qt,C.needsUpdate=!0,Xs(C,Y,ie),C.side=Qi,C.needsUpdate=!0,Xs(C,Y,ie),C.side=an):Xs(C,Y,ie)}this.compile=function(C,Y,ie=null){ie===null&&(ie=C),p=ot.get(ie),p.init(Y),S.push(p),ie.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),C!==ie&&C.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let se=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let De=$.material;if(De)if(Array.isArray(De))for(let Je=0;Je<De.length;Je++){let je=De[Je];Ke(je,ie,$),se.add(je)}else Ke(De,ie,$),se.add(De)}),S.pop(),p=null,se},this.compileAsync=function(C,Y,ie=null){let se=this.compile(C,Y,ie);return new Promise($=>{function De(){if(se.forEach(function(Je){Ge.get(Je).currentProgram.isReady()&&se.delete(Je)}),se.size===0){$(C);return}setTimeout(De,10)}et.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let st=null;function Ot(C){st&&st(C)}function Yt(){rn.stop()}function bn(){rn.start()}let rn=new tm;rn.setAnimationLoop(Ot),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(C){st=C,ue.setAnimationLoop(C),C===null?rn.stop():rn.start()},ue.addEventListener("sessionstart",Yt),ue.addEventListener("sessionend",bn),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Y),Y=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Y,P),p=ot.get(C,S.length),p.init(Y),S.push(p),Me.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),K.setFromProjectionMatrix(Me),de=this.localClippingEnabled,re=we.init(this.clippingPlanes,de),g=Le.get(C,T.length),g.init(),T.push(g),ue.enabled===!0&&ue.isPresenting===!0){let De=y.xr.getDepthSensingMesh();De!==null&&un(De,Y,-1/0,y.sortObjects)}un(C,Y,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,ee),be=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,be&&Ve.addToRenderList(g,C),this.info.render.frame++,re===!0&&we.beginShadows();let ie=p.state.shadowsArray;qe.render(ie,C,Y),re===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=g.opaque,$=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let De=Y.cameras;if($.length>0)for(let Je=0,je=De.length;Je<je;Je++){let M=De[Je];ys(se,$,C,M)}be&&Ve.render(C);for(let Je=0,je=De.length;Je<je;Je++){let M=De[Je];xs(g,C,M,M.viewport)}}else $.length>0&&ys(se,$,C,Y),be&&Ve.render(C),xs(g,C,Y);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,Y),bt.resetDefaultState(),b=-1,E=null,S.pop(),S.length>0?(p=S[S.length-1],re===!0&&we.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function un(C,Y,ie,se){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){se&&N.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Me);let Je=oe.update(C),je=C.material;je.visible&&g.push(C,Je,je,ie,N.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let Je=oe.update(C),je=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),N.copy(C.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),N.copy(Je.boundingSphere.center)),N.applyMatrix4(C.matrixWorld).applyMatrix4(Me)),Array.isArray(je)){let M=Je.groups;for(let O=0,q=M.length;O<q;O++){let w=M[O],W=je[w.materialIndex];W&&W.visible&&g.push(C,Je,W,ie,N.z,w)}}else je.visible&&g.push(C,Je,je,ie,N.z,null)}}let De=C.children;for(let Je=0,je=De.length;Je<je;Je++)un(De[Je],Y,ie,se)}function xs(C,Y,ie,se){let $=C.opaque,De=C.transmissive,Je=C.transparent;p.setupLightsView(ie),re===!0&&we.setGlobalState(y.clippingPlanes,ie),se&&Re.viewport(B.copy(se)),$.length>0&&Hi($,Y,ie),De.length>0&&Hi(De,Y,ie),Je.length>0&&Hi(Je,Y,ie),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ys(C,Y,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new gn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Gn:Ni,minFilter:Ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));let De=p.state.transmissionRenderTarget[se.id],Je=se.viewport||B;De.setSize(Je.z,Je.w);let je=y.getRenderTarget();y.setRenderTarget(De),y.getClearColor(ne),x=y.getClearAlpha(),x<1&&y.setClearColor(16777215,.5),y.clear(),be&&Ve.render(ie);let M=y.toneMapping;y.toneMapping=xi;let O=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),re===!0&&we.setGlobalState(y.clippingPlanes,se),Hi(C,ie,se),L.updateMultisampleRenderTarget(De),L.updateRenderTargetMipmap(De),et.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let w=0,W=Y.length;w<W;w++){let V=Y[w],fe=V.object,Te=V.geometry,Ce=V.material,ve=V.group;if(Ce.side===an&&fe.layers.test(se.layers)){let Be=Ce.side;Ce.side=Qt,Ce.needsUpdate=!0,na(fe,ie,se,Te,Ce,ve),Ce.side=Be,Ce.needsUpdate=!0,q=!0}}q===!0&&(L.updateMultisampleRenderTarget(De),L.updateRenderTargetMipmap(De))}y.setRenderTarget(je),y.setClearColor(ne,x),O!==void 0&&(se.viewport=O),y.toneMapping=M}function Hi(C,Y,ie){let se=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,De=C.length;$<De;$++){let Je=C[$],je=Je.object,M=Je.geometry,O=se===null?Je.material:se,q=Je.group;je.layers.test(ie.layers)&&na(je,Y,ie,M,O,q)}}function na(C,Y,ie,se,$,De){C.onBeforeRender(y,Y,ie,se,$,De),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(y,Y,ie,se,C,De),$.transparent===!0&&$.side===an&&$.forceSinglePass===!1?($.side=Qt,$.needsUpdate=!0,y.renderBufferDirect(ie,Y,se,$,C,De),$.side=Qi,$.needsUpdate=!0,y.renderBufferDirect(ie,Y,se,$,C,De),$.side=an):y.renderBufferDirect(ie,Y,se,$,C,De),C.onAfterRender(y,Y,ie,se,$,De)}function Xs(C,Y,ie){Y.isScene!==!0&&(Y=te);let se=Ge.get(C),$=p.state.lights,De=p.state.shadowsArray,Je=$.state.version,je=Ue.getParameters(C,$.state,De,Y,ie),M=Ue.getProgramCacheKey(je),O=se.programs;se.environment=C.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(C.isMeshStandardMaterial?G:_).get(C.envMap||se.environment),se.envMapRotation=se.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,O===void 0&&(C.addEventListener("dispose",ae),O=new Map,se.programs=O);let q=O.get(M);if(q!==void 0){if(se.currentProgram===q&&se.lightsStateVersion===Je)return ia(C,je),q}else je.uniforms=Ue.getUniforms(C),C.onBeforeCompile(je,y),q=Ue.acquireProgram(je,M),O.set(M,q),se.uniforms=je.uniforms;let w=se.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(w.clippingPlanes=we.uniform),ia(C,je),se.needsLights=$s(C),se.lightsStateVersion=Je,se.needsLights&&(w.ambientLightColor.value=$.state.ambient,w.lightProbe.value=$.state.probe,w.directionalLights.value=$.state.directional,w.directionalLightShadows.value=$.state.directionalShadow,w.spotLights.value=$.state.spot,w.spotLightShadows.value=$.state.spotShadow,w.rectAreaLights.value=$.state.rectArea,w.ltc_1.value=$.state.rectAreaLTC1,w.ltc_2.value=$.state.rectAreaLTC2,w.pointLights.value=$.state.point,w.pointLightShadows.value=$.state.pointShadow,w.hemisphereLights.value=$.state.hemi,w.directionalShadowMap.value=$.state.directionalShadowMap,w.directionalShadowMatrix.value=$.state.directionalShadowMatrix,w.spotShadowMap.value=$.state.spotShadowMap,w.spotLightMatrix.value=$.state.spotLightMatrix,w.spotLightMap.value=$.state.spotLightMap,w.pointShadowMap.value=$.state.pointShadowMap,w.pointShadowMatrix.value=$.state.pointShadowMatrix),se.currentProgram=q,se.uniformsList=null,q}function qs(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Mr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function ia(C,Y){let ie=Ge.get(C);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Ys(C,Y,ie,se,$){Y.isScene!==!0&&(Y=te),L.resetTextureUnits();let De=Y.fog,Je=se.isMeshStandardMaterial?Y.environment:null,je=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Dr,M=(se.isMeshStandardMaterial?G:_).get(se.envMap||Je),O=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,q=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),w=!!ie.morphAttributes.position,W=!!ie.morphAttributes.normal,V=!!ie.morphAttributes.color,fe=xi;se.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(fe=y.toneMapping);let Te=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Ce=Te!==void 0?Te.length:0,ve=Ge.get(se),Be=p.state.lights;if(re===!0&&(de===!0||C!==E)){let Fe=C===E&&se.id===b;we.setState(se,C,Fe)}let ze=!1;se.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Be.state.version||ve.outputColorSpace!==je||$.isBatchedMesh&&ve.batching===!1||!$.isBatchedMesh&&ve.batching===!0||$.isBatchedMesh&&ve.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ve.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ve.instancing===!1||!$.isInstancedMesh&&ve.instancing===!0||$.isSkinnedMesh&&ve.skinning===!1||!$.isSkinnedMesh&&ve.skinning===!0||$.isInstancedMesh&&ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ve.instancingMorph===!1&&$.morphTexture!==null||ve.envMap!==M||se.fog===!0&&ve.fog!==De||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==we.numPlanes||ve.numIntersection!==we.numIntersection)||ve.vertexAlphas!==O||ve.vertexTangents!==q||ve.morphTargets!==w||ve.morphNormals!==W||ve.morphColors!==V||ve.toneMapping!==fe||ve.morphTargetsCount!==Ce)&&(ze=!0):(ze=!0,ve.__version=se.version);let ct=ve.currentProgram;ze===!0&&(ct=Xs(se,Y,$));let ut=!1,yt=!1,Pt=!1,He=ct.getUniforms(),rt=ve.uniforms;if(Re.useProgram(ct.program)&&(ut=!0,yt=!0,Pt=!0),se.id!==b&&(b=se.id,yt=!0),ut||E!==C){Re.buffers.depth.getReversed()?(ye.copy(C.projectionMatrix),bg(ye),Sg(ye),He.setValue(F,"projectionMatrix",ye)):He.setValue(F,"projectionMatrix",C.projectionMatrix),He.setValue(F,"viewMatrix",C.matrixWorldInverse);let St=He.map.cameraPosition;St!==void 0&&St.setValue(F,pe.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&He.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&He.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,yt=!0,Pt=!0)}if($.isSkinnedMesh){He.setOptional(F,$,"bindMatrix"),He.setOptional(F,$,"bindMatrixInverse");let Fe=$.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),He.setValue(F,"boneTexture",Fe.boneTexture,L))}$.isBatchedMesh&&(He.setOptional(F,$,"batchingTexture"),He.setValue(F,"batchingTexture",$._matricesTexture,L),He.setOptional(F,$,"batchingIdTexture"),He.setValue(F,"batchingIdTexture",$._indirectTexture,L),He.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&He.setValue(F,"batchingColorTexture",$._colorsTexture,L));let mt=ie.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&tt.update($,ie,ct),(yt||ve.receiveShadow!==$.receiveShadow)&&(ve.receiveShadow=$.receiveShadow,He.setValue(F,"receiveShadow",$.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(rt.envMap.value=M,rt.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(rt.envMapIntensity.value=Y.environmentIntensity),yt&&(He.setValue(F,"toneMappingExposure",y.toneMappingExposure),ve.needsLights&&Vi(rt,Pt),De&&se.fog===!0&&ke.refreshFogUniforms(rt,De),ke.refreshMaterialUniforms(rt,se,I,R,p.state.transmissionRenderTarget[C.id]),Mr.upload(F,qs(ve),rt,L)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Mr.upload(F,qs(ve),rt,L),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&He.setValue(F,"center",$.center),He.setValue(F,"modelViewMatrix",$.modelViewMatrix),He.setValue(F,"normalMatrix",$.normalMatrix),He.setValue(F,"modelMatrix",$.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Fe=se.uniformsGroups;for(let St=0,vt=Fe.length;St<vt;St++){let Kt=Fe[St];H.update(Kt,ct),H.bind(Kt,ct)}}return ct}function Vi(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function $s(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Y,ie){Ge.get(C.texture).__webglTexture=Y,Ge.get(C.depthTexture).__webglTexture=ie;let se=Ge.get(C);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=ie===void 0,se.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){let ie=Ge.get(C);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ie=0){P=C,A=Y,k=ie;let se=!0,$=null,De=!1,Je=!1;if(C){let M=Ge.get(C);if(M.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(F.FRAMEBUFFER,null),se=!1;else if(M.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(M.__hasExternalTextures)L.rebindTextures(C,Ge.get(C.texture).__webglTexture,Ge.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let w=C.depthTexture;if(M.__boundDepthTexture!==w){if(w!==null&&Ge.has(w)&&(C.width!==w.image.width||C.height!==w.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let O=C.texture;(O.isData3DTexture||O.isDataArrayTexture||O.isCompressedArrayTexture)&&(Je=!0);let q=Ge.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(q[Y])?$=q[Y][ie]:$=q[Y],De=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?$=Ge.get(C).__webglMultisampledFramebuffer:Array.isArray(q)?$=q[ie]:$=q,B.copy(C.viewport),j.copy(C.scissor),Z=C.scissorTest}else B.copy(J).multiplyScalar(I).floor(),j.copy(me).multiplyScalar(I).floor(),Z=xe;if(Re.bindFramebuffer(F.FRAMEBUFFER,$)&&se&&Re.drawBuffers(C,$),Re.viewport(B),Re.scissor(j),Re.setScissorTest(Z),De){let M=Ge.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,M.__webglTexture,ie)}else if(Je){let M=Ge.get(C.texture),O=Y||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,M.__webglTexture,ie||0,O)}b=-1},this.readRenderTargetPixels=function(C,Y,ie,se,$,De,Je){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Je!==void 0&&(je=je[Je]),je){Re.bindFramebuffer(F.FRAMEBUFFER,je);try{let M=C.texture,O=M.format,q=M.type;if(!Se.textureFormatReadable(O)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-se&&ie>=0&&ie<=C.height-$&&F.readPixels(Y,ie,se,$,at.convert(O),at.convert(q),De)}finally{let M=P!==null?Ge.get(P).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,M)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ie,se,$,De,Je){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Je!==void 0&&(je=je[Je]),je){let M=C.texture,O=M.format,q=M.type;if(!Se.textureFormatReadable(O))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-se&&ie>=0&&ie<=C.height-$){Re.bindFramebuffer(F.FRAMEBUFFER,je);let w=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,w),F.bufferData(F.PIXEL_PACK_BUFFER,De.byteLength,F.STREAM_READ),F.readPixels(Y,ie,se,$,at.convert(O),at.convert(q),0);let W=P!==null?Ge.get(P).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,W);let V=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mg(F,V,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,w),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,De),F.deleteBuffer(w),F.deleteSync(V),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,ie=0){C.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);let se=Math.pow(2,-ie),$=Math.floor(C.image.width*se),De=Math.floor(C.image.height*se),Je=Y!==null?Y.x:0,je=Y!==null?Y.y:0;L.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,ie,0,0,Je,je,$,De),Re.unbindTexture()},this.copyTextureToTexture=function(C,Y,ie=null,se=null,$=0){C.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,C=arguments[1],Y=arguments[2],$=arguments[3]||0,ie=null);let De,Je,je,M,O,q,w,W,V,fe=C.isCompressedTexture?C.mipmaps[$]:C.image;ie!==null?(De=ie.max.x-ie.min.x,Je=ie.max.y-ie.min.y,je=ie.isBox3?ie.max.z-ie.min.z:1,M=ie.min.x,O=ie.min.y,q=ie.isBox3?ie.min.z:0):(De=fe.width,Je=fe.height,je=fe.depth||1,M=0,O=0,q=0),se!==null?(w=se.x,W=se.y,V=se.z):(w=0,W=0,V=0);let Te=at.convert(Y.format),Ce=at.convert(Y.type),ve;Y.isData3DTexture?(L.setTexture3D(Y,0),ve=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(L.setTexture2DArray(Y,0),ve=F.TEXTURE_2D_ARRAY):(L.setTexture2D(Y,0),ve=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);let Be=F.getParameter(F.UNPACK_ROW_LENGTH),ze=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ct=F.getParameter(F.UNPACK_SKIP_PIXELS),ut=F.getParameter(F.UNPACK_SKIP_ROWS),yt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,M),F.pixelStorei(F.UNPACK_SKIP_ROWS,O),F.pixelStorei(F.UNPACK_SKIP_IMAGES,q);let Pt=C.isDataArrayTexture||C.isData3DTexture,He=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let rt=Ge.get(C),mt=Ge.get(Y),Fe=Ge.get(rt.__renderTarget),St=Ge.get(mt.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<je;vt++)Pt&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(C).__webglTexture,$,q+vt),C.isDepthTexture?(He&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(Y).__webglTexture,$,V+vt),F.blitFramebuffer(M,O,De,Je,w,W,De,Je,F.DEPTH_BUFFER_BIT,F.NEAREST)):He?F.copyTexSubImage3D(ve,$,w,W,V+vt,M,O,De,Je):F.copyTexSubImage2D(ve,$,w,W,V+vt,M,O,De,Je);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else He?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(ve,$,w,W,V,De,Je,je,Te,Ce,fe.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(ve,$,w,W,V,De,Je,je,Te,fe.data):F.texSubImage3D(ve,$,w,W,V,De,Je,je,Te,Ce,fe):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,$,w,W,De,Je,Te,Ce,fe.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,$,w,W,fe.width,fe.height,Te,fe.data):F.texSubImage2D(F.TEXTURE_2D,$,w,W,De,Je,Te,Ce,fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Be),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ze),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ct),F.pixelStorei(F.UNPACK_SKIP_ROWS,ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,yt),$===0&&Y.generateMipmaps&&F.generateMipmap(ve),Re.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,ie=null,se=null,$=0){return C.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,se=arguments[1]||null,C=arguments[2],Y=arguments[3],$=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,ie,se,$)},this.initRenderTarget=function(C){Ge.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Re.unbindTexture()},this.resetState=function(){A=0,k=0,P=null,Re.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var nc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ic=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new D,Mo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ns=class extends ci{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,oo=new D,dr=new D,pr=new D,mr=new Ie,ao=new Ie,om=new Nt,Ra=new D,co=new D,Pa=new D,Ap=new Ie,$l=new Ie,Rp=new Ie,Ds=class extends Gt{constructor(e=new ns){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ic(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Mo(i,3,0,!1)),fr.setAttribute("uv",new Mo(i,2,3,!1))}this.geometry=fr,this.material=e,this.center=new Ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),om.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ia(Ra.set(-.5,-.5,0),pr,o,dr,s,r),Ia(co.set(.5,-.5,0),pr,o,dr,s,r),Ia(Pa.set(.5,.5,0),pr,o,dr,s,r),Ap.set(0,0),$l.set(1,0),Rp.set(1,1);let a=e.ray.intersectTriangle(Ra,co,Pa,!1,oo);if(a===null&&(Ia(co.set(-.5,.5,0),pr,o,dr,s,r),$l.set(0,1),a=e.ray.intersectTriangle(Ra,Pa,co,!1,oo),a===null))return;let c=e.ray.origin.distanceTo(oo);c<e.near||c>e.far||t.push({distance:c,point:oo.clone(),uv:Ki.getInterpolation(oo,Ra,co,Pa,Ap,$l,Rp,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ia(n,e,t,i,s,r){mr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ao.x=r*mr.x-s*mr.y,ao.y=s*mr.x+r*mr.y):ao.copy(mr),n.copy(e),n.x+=ao.x,n.y+=ao.y,n.applyMatrix4(om)}var tu=class extends Nn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Vn,h=Vn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Nt,Pp=new Nt,La=[],Ip=new Fi,gM=new Nt,lo=new ge,ho=new ts,xn=class extends ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),Ip.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),ho.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Pp.multiplyMatrices(i,gr),lo.matrixWorld=Pp,lo.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let c=La[o];c.instanceId=r,c.object=this,t.push(c)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tu(new Float32Array(s*this.count),s,this.count,Du,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bo=class extends ci{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lp=new Nt,nu=new $a,Da=new ts,Ua=new D,Pr=class extends Gt{constructor(e=new wt,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Lp.copy(s).invert(),nu.copy(e.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);Ua.fromBufferAttribute(u,g),Dp(Ua,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Ua.fromBufferAttribute(u,m),Dp(Ua,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dp(n,e,t,i,s,r,o){let a=nu.distanceSqToPoint(n);if(a<t){let c=new D;nu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var nn=class extends Nn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ie:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,s=[],r=[],o=[],a=new D,c=new Nt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},So=class extends Qn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ie){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},iu=class extends So{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ka=new D,Zl=new Fu,Jl=new Fu,Kl=new Fu,ss=class extends Qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),l=ka);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Zl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),Jl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),Kl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Jl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Kl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Zl.calc(c),Jl.calc(c),Kl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Up(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function xM(n,e){let t=1-n;return t*t*e}function yM(n,e){return 2*(1-n)*n*e}function vM(n,e){return n*n*e}function go(n,e,t,i){return xM(n,e)+yM(n,t)+vM(n,i)}function _M(n,e){let t=1-n;return t*t*t*e}function MM(n,e){let t=1-n;return 3*t*t*n*e}function bM(n,e){return 3*(1-n)*n*n*e}function SM(n,e){return n*n*n*e}function xo(n,e,t,i,s){return _M(n,e)+MM(n,t)+bM(n,i)+SM(n,s)}var sc=class extends Qn{constructor(e=new Ie,t=new Ie,i=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(e,s.x,r.x,o.x,a.x),xo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},su=class extends Qn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(e,s.x,r.x,o.x,a.x),xo(e,s.y,r.y,o.y,a.y),xo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Qn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends Qn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends Qn{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(go(e,s.x,r.x,o.x),go(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Qn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(go(e,s.x,r.x,o.x),go(e,s.y,r.y,o.y),go(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Up(a,c.x,l.x,h.x,u.x),Up(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},ou=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:ss,CubicBezierCurve:sc,CubicBezierCurve3:su,EllipseCurve:So,LineCurve:rc,LineCurve3:ru,QuadraticBezierCurve:oc,QuadraticBezierCurve3:ac,SplineCurve:cc}),au=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ou[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ou[s.type]().fromJSON(s))}return this}},cu=class extends au{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new rc(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new oc(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new sc(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s),new Ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new So(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class n extends wt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=dn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,f=new Ie,d=new D,m=new D,v=new D,g=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:g=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let T=0;T<=t;T++){let S=i+T*h*s,y=Math.sin(S),z=Math.cos(S);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*z,o.push(u.x,u.y,u.z),f.x=T/t,f.y=A/(e.length-1),a.push(f.x,f.y);let k=c[3*A+0]*y,P=c[3*A+1],b=c[3*A+0]*z;l.push(k,P,b)}}for(let T=0;T<t;T++)for(let S=0;S<e.length-1;S++){let y=S+T*e.length,z=y,A=y+e.length,k=y+e.length+1,P=y+1;r.push(z,A,P),r.push(k,P,A)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},lc=class n extends rs{constructor(e=1,t=1,i=4,s=8){let r=new cu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Us=class n extends wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,h=new Ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=i/2,p=0;T(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function T(){let y=new D,z=new D,A=0,k=(t-e)/i;for(let P=0;P<=r;P++){let b=[],E=P/r,B=E*(t-e)+e;for(let j=0;j<=s;j++){let Z=j/s,ne=Z*c+a,x=Math.sin(ne),U=Math.cos(ne);z.x=B*x,z.y=-E*i+g,z.z=B*U,u.push(z.x,z.y,z.z),y.set(x,k,U).normalize(),f.push(y.x,y.y,y.z),d.push(Z,1-E),b.push(m++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let E=v[b][P],B=v[b+1][P],j=v[b+1][P+1],Z=v[b][P+1];(e>0||b!==0)&&(h.push(E,B,Z),A+=3),(t>0||b!==r-1)&&(h.push(B,j,Z),A+=3)}l.addGroup(p,A,0),p+=A}function S(y){let z=m,A=new Ie,k=new D,P=0,b=y===!0?e:t,E=y===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),m++;let B=m;for(let j=0;j<=s;j++){let ne=j/s*c+a,x=Math.cos(ne),U=Math.sin(ne);k.x=b*U,k.y=g*E,k.z=b*x,u.push(k.x,k.y,k.z),f.push(0,E,0),A.x=x*.5+.5,A.y=U*.5*E+.5,d.push(A.x,A.y),m++}for(let j=0;j<s;j++){let Z=z+j,ne=B+j;y===!0?h.push(ne,ne+1,Z):h.push(ne+1,ne,Z),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vi=class n extends hn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hc=class n extends wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let S=new D,y=new D,z=new D;for(let A=0;A<t.length;A+=3)d(t[A+0],S),d(t[A+1],y),d(t[A+2],z),c(S,y,z,T)}function c(T,S,y,z){let A=z+1,k=[];for(let P=0;P<=A;P++){k[P]=[];let b=T.clone().lerp(y,P/A),E=S.clone().lerp(y,P/A),B=A-P;for(let j=0;j<=B;j++)j===0&&P===A?k[P][j]=b:k[P][j]=b.clone().lerp(E,j/B)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){let E=Math.floor(b/2);b%2===0?(f(k[P][E+1]),f(k[P+1][E]),f(k[P][E])):(f(k[P][E+1]),f(k[P+1][E+1]),f(k[P+1][E]))}}function l(T){let S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(T),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let T=new D;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let y=g(T)/2/Math.PI+.5,z=p(T)/Math.PI+.5;o.push(y,1-z)}m(),u()}function u(){for(let T=0;T<o.length;T+=6){let S=o[T+0],y=o[T+2],z=o[T+4],A=Math.max(S,y,z),k=Math.min(S,y,z);A>.9&&k<.1&&(S<.2&&(o[T+0]+=1),y<.2&&(o[T+2]+=1),z<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,S){let y=T*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let T=new D,S=new D,y=new D,z=new D,A=new Ie,k=new Ie,P=new Ie;for(let b=0,E=0;b<r.length;b+=9,E+=6){T.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),A.set(o[E+0],o[E+1]),k.set(o[E+2],o[E+3]),P.set(o[E+4],o[E+5]),z.copy(T).add(S).add(y).divideScalar(3);let B=g(z);v(A,E+0,T,B),v(k,E+2,S,B),v(P,E+4,y,B)}}function v(T,S,y,z){z<0&&T.x===1&&(o[S]=T.x-1),y.x===0&&y.z===0&&(o[S]=z/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},uc=class n extends hc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var fc=class n extends hc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var os=class n extends wt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new D,m=new Ie;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let T=p+g,S=T,y=T+i+1,z=T+i+2,A=T+1;a.push(S,y,A),a.push(y,z,A)}}this.setIndex(a),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ft=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let T=[],S=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let z=0;z<=t;z++){let A=z/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(A+y,1-S),T.push(l++)}h.push(T)}for(let p=0;p<i;p++)for(let T=0;T<t;T++){let S=h[p][T+1],y=h[p][T],z=h[p+1][T],A=h[p+1][T+1];(p!==0||o>0)&&d.push(S,y,A),(p!==i-1||c<Math.PI)&&d.push(y,z,A)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var as=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,T=(s+1)*d+m;o.push(v,g,T),o.push(g,p,T)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ir=class n extends wt{constructor(e=new ac(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new Ie,h=new D,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function v(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),T(),p()}function g(S){h=e.getPointAt(S/t,h);let y=o.normals[S],z=o.binormals[S];for(let A=0;A<=s;A++){let k=A/s*Math.PI*2,P=Math.sin(k),b=-Math.cos(k);c.x=b*y.x+P*z.x,c.y=b*y.y+P*z.y,c.z=b*y.z+P*z.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let z=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),k=(s+1)*S+y,P=(s+1)*(S-1)+y;m.push(z,A,P),m.push(A,k,P)}}function T(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)l.x=S/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ou[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dc=class extends Wt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Un=class extends ci{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ks=class extends Un{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},kn=class extends ci{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Ee(16777215),this.specular=new Ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jt=class extends ci{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function za(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function EM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lu=class extends Lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ud:r=e,a=2*t-i;break;case kd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ud:o=e,c=2*i-t;break;case kd:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,T=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let z=0;z!==a;++z)r[z]=p*o[h+z]+T*o[l+z]+S*o[c+z]+y*o[u+z];return r}},hu=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},uu=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ga:t=this.InterpolantFactoryMethodDiscrete;break;case zh:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return zh;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&EM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=zh;var zs=class extends li{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ga;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends li{};fu.prototype.ValueTypeName="color";var du=class extends li{};du.prototype.ValueTypeName="number";var pu=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},pc=class extends li{InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}};pc.prototype.ValueTypeName="quaternion";pc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends li{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ga;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends li{};mu.prototype.ValueTypeName="vector";var gu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},TM=new gu,xu=class{constructor(e){this.manager=e!==void 0?e:TM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},mc=class extends Eo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new Nt,kp=new D,zp=new D,gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(kp),zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zp),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Np=new Nt,uo=new D,Ql=new D,yu=class extends gc{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),uo.setFromMatrixPosition(e.matrixWorld),i.position.copy(uo),Ql.copy(i.position),Ql.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ql),i.updateMatrixWorld(),s.makeTranslation(-uo.x,-uo.y,-uo.z),Np.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Np)}},xc=class extends Eo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vu=class extends gc{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends Eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Fp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Fp(){return performance.now()}var Ou="\\[\\]\\.:\\/",wM=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",CM="[^"+Ou.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",Bu),RM=/(WCOD+)?/.source.replace("WCOD",CM),PM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),IM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),LM=new RegExp("^"+AM+RM+PM+IM+"$"),DM=["material","materials","bones","map"],_u=class{constructor(e,t,i){let s=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wM,"")}static parseTrackName(e){let t=LM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);DM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=_u;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var wo=new D;function ei(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;wo.copy(e),wo[i]=0,wo.normalize();let l=.5*o/(o+a),h=1-wo.angleTo(n)/c;return Math.sign(wo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Xt=class extends Fn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,c=new D,l=new D(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new D,v=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=ei(m,c,"z","y",r,i),f[p+1]=1-ei(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),f[p+0]=1-ei(m,c,"z","y",r,i),f[p+1]=1-ei(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),f[p+0]=1-ei(m,c,"x","z",r,e),f[p+1]=ei(m,c,"z","x",r,i);break;case 3:m.set(0,-1,0),f[p+0]=1-ei(m,c,"x","z",r,e),f[p+1]=1-ei(m,c,"z","x",r,i);break;case 4:m.set(0,0,1),f[p+0]=1-ei(m,c,"x","y",r,e),f[p+1]=1-ei(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),f[p+0]=ei(m,c,"x","y",r,e),f[p+1]=1-ei(m,c,"y","x",r,t);break}}};var Ec=class extends Ls{constructor(){super();let e=new Fn;e.deleteAttribute("uv");let t=new Un({side:Qt}),i=new Un,s=new xc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ge(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ge(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new ge(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ge(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ge(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ge(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new ge(e,zr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new ge(e,zr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new ge(e,zr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new ge(e,zr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new ge(e,zr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new ge(e,zr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zr(n){let e=new Lt;return e.color.setScalar(n),e}function cm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new wt,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=am(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=am(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function am(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new tn(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Fr=[{name:"Bop",color:15216942,dark:9377312,css:"#e8312e",feature:"horns"},{name:"Zuzu",color:3046378,dark:1392534,css:"#2e7bea",feature:"antenna"},{name:"Mango",color:16764960,dark:13924364,css:"#ffd020",feature:"leaf"},{name:"Fern",color:3915338,dark:1928748,css:"#3bbe4a",feature:"ears"}],UM=[{accent:2864544,boot:7028522,outfit:"beanie"},{accent:16740252,boot:3095147,outfit:"earmuffs"},{accent:9067224,boot:10115628,outfit:"vest"},{accent:16749632,boot:9187164,outfit:"scarf"}],sn=Math.PI,_i=sn*2,Ic=(n,e,t)=>n<e?e:n>t?t:n,gm=(n,e,t)=>{let i=Ic((t-n)/(e-n),0,1);return i*i*(3-2*i)},Hu=(n,e,t)=>n+(e-n)*t,xm=[{key:"bop",cy:.56,rx:.69,rz:.62,hT:.48,hB:.54,pT:1,pB:.7,pear:0},{key:"zuzu",cy:.6,rx:.56,rz:.53,hT:.64,hB:.58,pT:.82,pB:.62,pear:0},{key:"mango",cy:.52,rx:.58,rz:.55,hT:.62,hB:.5,pT:1,pB:.7,pear:.16},{key:"fern",cy:.64,rx:.6,rz:.55,hT:.52,hB:.62,pT:1,pB:.75,pear:0}],Bt=xm[3],kM=.06;function ni(n,e,t){n=Ic(n,0,sn);let i=Math.cos(n),s=Math.sin(n),r=Math.pow(s,i>=0?Bt.pT:Bt.pB)*(1-Bt.pear*i),o=Bt.cy+i*(i>=0?Bt.hT:Bt.hB),a=Math.sin(e),c=Math.cos(e);return t.set(r*a*Bt.rx,o,r*c*Bt.rz)}function Ao(n,e,t,i){e=Ic(e,.002,sn-.002);let r=n(e+.001,t,new D),o=n(e-.001,t,new D),a=n(e,t+.001,new D),c=n(e,t-.001,new D);return i.crossVectors(r.sub(o),a.sub(c)).normalize()}var zM=n=>(e,t,i)=>{ni(e,t,i);let s=n(e,t);return s&&i.addScaledVector(Ao(ni,e,t,new D),s),i};function Lc({th0:n,th1:e,ph0:t=-sn,ph1:i=sn,nu:s,nv:r,off:o=null,uv:a=(l,h)=>[l,h],color:c=null}){let l=o?zM(o):ni,h=[],u=[],f=[],d=[],m=new D,v=new D;for(let T=0;T<=r;T++){let S=n+(e-n)*T/r;for(let y=0;y<=s;y++){let z=t+(i-t)*y/s;if(l(S,z,m),Ao(l,S,z,v),h.push(m.x,m.y,m.z),u.push(v.x,v.y,v.z),f.push(...a(y/s,T/r,S,z)),c){let A=c(S,z);d.push(A.r,A.g,A.b)}}}let g=[];for(let T=0;T<r;T++)for(let S=0;S<s;S++){let y=T*(s+1)+S,z=y+1,A=y+s+1,k=A+1;g.push(y,A,z,z,A,k)}let p=new wt;return p.setAttribute("position",new nt(h,3)),p.setAttribute("normal",new nt(u,3)),p.setAttribute("uv",new nt(f,2)),c&&p.setAttribute("color",new nt(d,3)),p.setIndex(g),p}function tf({th:n,nu:e=40,nv:t=10,r:i=.07,h:s=.08,push:r=0,wob:o=0,uRep:a=6,vRep:c=1}){let l=[],h=[],u=[],f=new D,d=new D,m=new D,v=new D,g=new D,p=new D;for(let y=0;y<=e;y++){let z=-sn+_i*y/e;ni(n,z,f),Ao(ni,n,z,d),ni(n+.001,z,v),ni(n-.001,z,m),m.sub(v).normalize();let A=i*(1+o*Math.sin(z*9));f.addScaledVector(d,A*.6+r);for(let k=0;k<=t;k++){let P=_i*k/t,b=Math.cos(P),E=Math.sin(P);g.copy(f).addScaledVector(d,b*A).addScaledVector(m,E*s),p.copy(d).multiplyScalar(b/A).addScaledVector(m,E/s).normalize(),l.push(g.x,g.y,g.z),h.push(p.x,p.y,p.z),u.push(y/e*a,k/t*c)}}let T=[];for(let y=0;y<e;y++)for(let z=0;z<t;z++){let A=y*(t+1)+z,k=(y+1)*(t+1)+z;T.push(A,k,A+1,k,k+1,A+1)}let S=new wt;return S.setAttribute("position",new nt(l,3)),S.setAttribute("normal",new nt(h,3)),S.setAttribute("uv",new nt(u,2)),S.setIndex(T),S}function NM(n){n.computeVertexNormals();let e=n.attributes.position,t=n.attributes.normal,i=new Map;for(let s=0;s<e.count;s++){let r=`${Math.round(e.getX(s)*1e4)},${Math.round(e.getY(s)*1e4)},${Math.round(e.getZ(s)*1e4)}`,o=i.get(r);o||i.set(r,o={x:0,y:0,z:0,ids:[]}),o.x+=t.getX(s),o.y+=t.getY(s),o.z+=t.getZ(s),o.ids.push(s)}for(let s of i.values()){if(s.ids.length<2)continue;let r=Math.hypot(s.x,s.y,s.z)||1;for(let o of s.ids)t.setXYZ(o,s.x/r,s.y/r,s.z/r)}return n}function Bi(n,e){let t=n.attributes.position,i=new D;for(let s=0;s<t.count;s++)i.fromBufferAttribute(t,s),e(i,s),t.setXYZ(s,i.x,i.y,i.z);return NM(n)}function Pc(n,e,t){let i=n.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,i.getX(s)*e,i.getY(s)*t);return n}function nf(n,e){let t=n.attributes.position,i=[],s=new D;for(let r=0;r<t.count;r++){s.fromBufferAttribute(t,r);let o=e(s);i.push(o.r,o.g,o.b)}return n.setAttribute("color",new nt(i,3)),n}var Vu=512,Gu=256,ju=1,Rc=.9,Qu=1.86,FM=1.22,sf=.3,Co=.4,hs="#1a1f3a";function OM(n){let e=document.createElement("canvas");e.width=Vu,e.height=Gu;let t=e.getContext("2d");t.setTransform(Vu/(2*ju),0,0,Gu/(Qu-Rc),Vu/2,(FM-Rc)*Gu/(Qu-Rc)),t.lineCap="round",t.lineJoin="round",n(t);let i=new nn(e);return i.colorSpace=At,i.anisotropy=4,i}var ti=(n,e,t,i,s,r=0)=>{n.beginPath(),n.ellipse(e,t,i,s,r,0,_i)};function BM(n,e=1){for(let t of[-1,1]){n.save(),n.translate(t*.62,.27),n.scale(1,.62);let i=n.createRadialGradient(0,0,0,0,0,.15);i.addColorStop(0,`rgba(255,150,175,${.6*e})`),i.addColorStop(.55,`rgba(255,155,180,${.36*e})`),i.addColorStop(1,"rgba(255,160,185,0)"),n.fillStyle=i,ti(n,0,0,.15,.15),n.fill(),n.restore()}}function HM(n,e,{lid:t=null,look:i=[0,.02],ry:s=.235,rx:r=.19}={}){let o=e*sf,a=0;n.save(),t&&(n.beginPath(),n.moveTo(o+e*.32,a+t[0]),n.lineTo(o-e*.32,a+t[1]),n.lineTo(o-e*.32,a+.5),n.lineTo(o+e*.32,a+.5),n.closePath(),n.clip()),n.fillStyle="#ffffff",ti(n,o,a,r,s),n.fill();let c=o-e*.03+i[0],l=a+.03+i[1];n.save(),ti(n,o,a,r,s),n.clip(),n.fillStyle=hs,ti(n,c,l,r*.6,s*.8),n.fill(),n.restore(),n.strokeStyle="#2a2f55",n.lineWidth=.016,ti(n,o,a,r,s),n.stroke(),t&&(n.save(),ti(n,o,a,r+.02,s+.02),n.clip(),n.strokeStyle=hs,n.lineWidth=.034,n.beginPath(),n.moveTo(o+e*.32,a+t[0]),n.lineTo(o-e*.32,a+t[1]),n.stroke(),n.restore()),n.restore(),n.fillStyle="#ffffff",ti(n,c-.04,l-.075,.042,.055),n.fill(),ti(n,c+.045,l+.08,.018,.02),n.fill()}function VM(n,e,t){let i=e*sf;n.strokeStyle=hs,n.lineWidth=.05,n.beginPath(),t==="blink"?n.arc(i,-.07,.16,.45,sn-.45):t==="happy"?n.arc(i,.1,.15,sn+.45,_i-.45):t==="squeeze"&&(n.moveTo(i-e*.12,-.11),n.lineTo(i+e*.1,0),n.lineTo(i-e*.12,.11)),n.stroke()}function GM(n,e,t){let i=e*sf;n.fillStyle="#ffffff",ti(n,i,0,.19,.22),n.fill(),n.strokeStyle=hs,n.lineWidth=.024,ti(n,i,0,.19,.22),n.stroke(),n.lineWidth=.032,n.beginPath();for(let s=0;s<=60;s++){let r=s/60,o=t+e*r*_i*2.4,a=.015+r*.15,c=i+Math.cos(o)*a,l=Math.sin(o)*a*1.1;s?n.lineTo(c,l):n.moveTo(c,l)}n.stroke()}function Wu(n,e,t=!0){n.save(),n.translate(0,Co),e(n),n.fillStyle="#7d1d36",n.fill(),t&&(n.save(),e(n),n.clip(),n.fillStyle="#ff7f98",ti(n,0,.13,.12,.07),n.fill(),n.restore()),e(n),n.strokeStyle=hs,n.lineWidth=.022,n.stroke(),n.restore()}var WM={normal:n=>Wu(n,e=>{e.beginPath(),e.moveTo(-.11,-.01),e.quadraticCurveTo(0,.025,.11,-.01),e.bezierCurveTo(.1,.13,-.1,.13,-.11,-.01),e.closePath()}),happy:n=>Wu(n,e=>{e.beginPath(),e.moveTo(-.19,-.04),e.quadraticCurveTo(0,0,.19,-.04),e.bezierCurveTo(.17,.24,-.17,.24,-.19,-.04),e.closePath()}),hurt:n=>{Wu(n,e=>{e.beginPath(),e.moveTo(-.1,.03),e.quadraticCurveTo(-.08,-.03,0,-.02),e.quadraticCurveTo(.08,-.03,.1,.03),e.quadraticCurveTo(.1,.12,0,.11),e.quadraticCurveTo(-.1,.12,-.1,.03),e.closePath()},!1),n.save(),n.translate(0,Co),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(-.075,0),n.quadraticCurveTo(0,-.015,.075,0),n.lineTo(.07,.03),n.lineTo(-.07,.03),n.closePath(),n.fill(),n.restore()},dizzy:n=>{n.save(),n.translate(0,Co+.03),n.strokeStyle=hs,n.lineWidth=.032,n.beginPath();for(let e=0;e<=24;e++){let t=-.14+e/24*.28,i=Math.sin(e/24*_i*1.5)*.025;e?n.lineTo(t,i):n.moveTo(t,i)}n.stroke(),n.restore()},effort:n=>{n.save(),n.translate(0,Co+.03),n.beginPath(),n.roundRect(-.14,-.045,.28,.1,.045),n.fillStyle="#ffffff",n.fill(),n.strokeStyle=hs,n.lineWidth=.022,n.stroke(),n.lineWidth=.014,n.beginPath(),n.moveTo(-.13,.005),n.lineTo(.13,.005);for(let e of[-.07,0,.07])n.moveTo(e,-.04),n.lineTo(e,.05);n.stroke(),n.restore()},sad:n=>{n.save(),n.translate(0,Co+.02),n.strokeStyle=hs,n.lineWidth=.034,n.beginPath(),n.arc(0,.1,.1,sn+.65,_i-.65),n.stroke(),n.restore()}};function Tc(n,e,t,i=1){n.save(),n.translate(e,t),n.scale(i,i),n.beginPath(),n.moveTo(0,-.08),n.bezierCurveTo(.03,-.03,.055,0,.055,.03),n.arc(0,.03,.055,0,sn),n.bezierCurveTo(-.055,0,-.03,-.03,0,-.08),n.closePath(),n.fillStyle="#8fd3ff",n.fill(),n.strokeStyle="#2c74c9",n.lineWidth=.014,n.stroke(),n.fillStyle="#ffffff",ti(n,-.018,.02,.014,.022),n.fill(),n.restore()}var wc=null;function XM(){if(wc)return wc;let n=r=>o=>{for(let a of[-1,1])HM(o,a,typeof r=="function"?r(a):r)},e=r=>o=>{for(let a of[-1,1])VM(o,a,r)},t=(r,o,a,c=1)=>OM(l=>{BM(l,c),r(l),WM[o](l),a&&a(l)}),i=()=>({lid:[-.17,-.05],look:[0,-.01]}),s=()=>({lid:[-.03,-.17],look:[0,.05]});return wc={normal:t(n({}),"normal"),normal_b:t(e("blink"),"normal"),happy:t(e("happy"),"happy",null,1.3),hurt:t(e("squeeze"),"hurt",r=>Tc(r,.62,-.12,.9)),dizzy:[0,1,2].map(r=>t(o=>{for(let a of[-1,1])GM(o,a,r*_i/3)},"dizzy")),effort:t(n(i),"effort",r=>Tc(r,-.66,-.16,1.05),1.5),effort_b:t(e("blink"),"effort",r=>Tc(r,-.66,-.16,1.05),1.5),sad:t(n(s),"sad",r=>Tc(r,.36,.3,.8),.7),sad_b:t(e("blink"),"sad",null,.7)},wc}var Xu=new Map,Nr=n=>"#"+new Ee(n).getHexString();function Ro(n,e,t,i,s=!0){if(Xu.has(n))return Xu.get(n);let r=document.createElement("canvas");r.width=e,r.height=t,i(r.getContext("2d"),e,t);let o=new nn(r);return o.colorSpace=At,o.anisotropy=4,s&&(o.wrapS=o.wrapT=pn),Xu.set(n,o),o}function qM(n,e){return Ro(`knit${n}${e}`,64,64,t=>{let i=(r,o)=>"#"+new Ee(r).lerp(new Ee(o>0?16777215:1711930),Math.abs(o)).getHexString(),s=e==="cuff"?[[0,16]]:e?[[0,16],[32,48]]:[];for(let r=0;r<4;r++){let o=r*16,a=s.some(([l,h])=>o>=l&&o<h),c=a?16773852:n;t.fillStyle=i(c,-.28),t.fillRect(0,o,64,16),t.fillStyle=Nr(c);for(let l=0;l<64;l+=16)for(let h of[0,8]){let u=o+h;t.beginPath(),t.moveTo(l+1,u-1),t.lineTo(l+8,u+5),t.lineTo(l+8,u+9),t.lineTo(l+1,u+3),t.closePath(),t.fill(),t.beginPath(),t.moveTo(l+15,u-1),t.lineTo(l+8,u+5),t.lineTo(l+8,u+9),t.lineTo(l+15,u+3),t.closePath(),t.fill()}t.fillStyle=i(c,.25);for(let l=0;l<64;l+=16)for(let h of[0,8]){let u=o+h;t.beginPath(),t.moveTo(l+2,u-.5),t.lineTo(l+7.5,u+4.2),t.lineTo(l+7.5,u+5.6),t.lineTo(l+2,u+1),t.closePath(),t.fill(),t.beginPath(),t.moveTo(l+14,u-.5),t.lineTo(l+8.5,u+4.2),t.lineTo(l+8.5,u+5.6),t.lineTo(l+14,u+1),t.closePath(),t.fill()}}})}function YM(n){return Ro(`fuzz${n}`,64,64,e=>{e.fillStyle=Nr(n),e.fillRect(0,0,64,64);let t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<260;s++){let r=i()<.55;e.fillStyle=r?`rgba(255,255,255,${.15+i()*.25})`:`rgba(60,60,120,${.04+i()*.07})`,e.beginPath(),e.ellipse(i()*64,i()*64,1+i()*2,.7+i(),i()*3,0,_i),e.fill()}})}function $M(n){return Ro(`vest${n}`,256,128,e=>{let t=new Ee(n);for(let i=0;i<3;i++){let s=i*128/3,r=(i+1)*128/3,o=e.createLinearGradient(0,s,0,r);o.addColorStop(0,Nr(t.clone().multiplyScalar(.8).getHex())),o.addColorStop(.35,"#"+t.clone().lerp(new Ee(16777215),.22).getHexString()),o.addColorStop(.7,Nr(n)),o.addColorStop(1,Nr(t.clone().multiplyScalar(.75).getHex())),e.fillStyle=o,e.fillRect(0,s,256,r-s)}e.strokeStyle="rgba(255,255,255,0.35)",e.setLineDash([4,4]),e.lineWidth=1.2;for(let i=1;i<3;i++)e.beginPath(),e.moveTo(0,i*128/3+2),e.lineTo(256,i*128/3+2),e.stroke();e.setLineDash([]),e.fillStyle="#3a4058",e.fillRect(124,0,8,128),e.fillStyle="#c9d1e6";for(let i=1;i<128;i+=4)e.fillRect(i%8<4?125:128,i,3,2);e.fillStyle="#e8ecf6",e.beginPath(),e.roundRect(121,3,14,16,3),e.fill()})}function ZM(n){return Ro(`boot${n}`,64,64,e=>{e.fillStyle="#fff6ea",e.fillRect(0,0,64,12),e.fillStyle=Nr(n),e.fillRect(0,12,64,34),e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(0,14,64,6),e.strokeStyle="rgba(255,240,220,0.55)",e.setLineDash([3,3]),e.lineWidth=1.2,e.beginPath(),e.moveTo(0,41),e.lineTo(64,41),e.stroke(),e.setLineDash([]),e.fillStyle="#3b2c2a",e.fillRect(0,46,64,18),e.fillStyle="#5b4844";for(let t=0;t<64;t+=6)e.fillRect(t,48,3,16)})}function JM(){return Ro("shadow",64,64,n=>{let e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)},!1)}var qu=new Map,Oi=(n,e)=>(qu.has(n)||qu.set(n,e()),qu.get(n)),KM=(n,e=0)=>(n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        reflectedLight.indirectDiffuse += vec3(0.012, 0.003, 0.034) * (1.0 - saturate(dot(normal, directionalLights[0].direction)));
      #endif
      ${e?`reflectedLight.indirectSpecular += vec3(0.723, 0.846, 1.0) * ${e.toFixed(3)} * pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0);`:""}`)},n.customProgramCacheKey=()=>"coolShadows"+e,n),ls=(n,e={},t=0)=>KM(new kn({color:n,specular:10526880,shininess:100,...e}),t),Yu=(n,e)=>Oi(`k${n}${e}`,()=>new Un({map:qM(n,e),roughness:.95})),lm=n=>Oi(`f${n}`,()=>new Un({map:YM(n),roughness:.95})),Cc=(n,e={})=>Oi(`p${n}${JSON.stringify(e)}`,()=>ls(n,e)),$u=new Map,yn=(n,e)=>($u.has(n)||$u.set(n,e()),$u.get(n)),jM=()=>yn("body"+Bt.key,()=>Lc({th0:0,th1:sn,nu:44,nv:30})),QM=()=>yn("face"+Bt.key,()=>Lc({th0:Rc,th1:Qu,ph0:-ju,ph1:ju,nu:24,nv:14,off:()=>.006,uv:(n,e)=>[n,1-e]}));function hm(){return yn("pompom",()=>Bi(new Ft(1,16,12),n=>{n.multiplyScalar(1+.07*Math.sin(n.x*7+1)*Math.sin(n.y*6)*Math.sin(n.z*7+2)+.05*Math.sin(n.x*13+n.y*11+n.z*9))}))}function eb(){return yn("mitten",()=>{let n=Bi(new Ft(1,14,10),i=>{i.set(i.x*.105,i.y*.14,i.z*.125),i.z*=1+.12*(i.y<0?-i.y/.14:0),i.y-=.035}),e=Bi(new Ft(1,10,6),i=>{i.set(i.x*.048,i.y*.075,i.z*.05),i.applyAxisAngle(new D(1,0,0),.75),i.add(new D(-.025,-.03,.095))});return cm([Pc(n,2,1),Pc(e,1,.75)])})}function tb(){return yn("boot",()=>Bi(new Ft(1,16,12),n=>{n.set(n.x*.13,n.y*.11,n.z*.17);let e=Math.max(0,n.z/.17);n.x*=1+.12*e,n.y-=.025*e*e,n.y<-.06&&(n.y=-.06+(n.y+.06)*.2),n.z+=.035,n.y+=.075}))}var um=()=>yn("ball",()=>new Ft(1,16,12)),nb=()=>yn("shadow",()=>new Dn(1.5,1.5).rotateX(-sn/2)),ef=.84,ib=()=>yn("hat"+Bt.key,()=>Lc({th0:0,th1:ef,nu:36,nv:9,off:n=>.03+.05*(1-n/ef)**2,uv:(n,e)=>[n*3,e*1.2]})),sb=()=>yn("hatcuff"+Bt.key,()=>tf({th:ef,r:.042,h:.066,push:-.004,uRep:6,nu:40,nv:8})),rf=1.9,fm=()=>yn("scarf"+Bt.key,()=>tf({th:rf,r:.07,h:.085,wob:.06,uRep:6,nu:40,nv:10})),Zu=1.94,dm=2.8,rb=()=>yn("vest"+Bt.key,()=>Lc({th0:Zu,th1:dm,nu:40,nv:15,off:n=>{let e=(n-Zu)/(dm-Zu);return .03+.022*Math.sin(e*sn*3)**2*(1-.3*e)-.02*gm(.85,1,e)},uv:(n,e)=>[n-.5+.5,1-e]})),ob=()=>yn("collar"+Bt.key,()=>tf({th:rf,r:.05,h:.06,push:.02,uRep:6,nu:40,nv:8}));function ab(){return yn("horn",()=>{let n=[[.085,-.04],[.086,.04],[.078,.11],[.064,.18],[.046,.24],[.028,.285],[.012,.31],[0,.317]].map(([r,o])=>new Ie(r,o)),e=new rs(n,12),t=.3,i=new Ee(14266490),s=new Ee(16774626);return nf(e,r=>i.clone().lerp(s,gm(0,.2,r.y))),Bi(e,r=>{let o=Math.max(0,r.y)/t,a=t+r.x;r.set(-t+a*Math.cos(o),r.y<0?r.y:a*Math.sin(o),r.z)})})}function Ju(n,e){return yn(`ear${n}${e}`,()=>{let i=new Ee(Fr[n].color),s=(o,a)=>{let c=(o.y+1)/2,l=(.55+.45*Math.sin(Math.min(1,c*1.25)*sn*.5))*a.w;o.set(o.x*.12*l,(o.y+1)*.375*a.h,o.z*.07*l*a.d),o.z-=.08*c*c+a.z};if(e==="ear")return nf(Bi(new Ft(1,14,12),o=>s(o,{w:1,h:1,d:1,z:0})),()=>i);if(e==="inner")return Bi(new Ft(1,12,10),o=>{s(o,{w:.6,h:.84,d:.4,z:-.035}),o.y+=.05});let r=new Ft(1,14,6,0,_i,1.85,sn-1.85);return Pc(Bi(r,o=>{s(o,{w:1.28,h:1,d:1.35,z:0})}),2,2)})}function pm(){return yn("leaf",()=>{let n=new Ft(1,16,8),e=new Ee(3119679),t=new Ee(9363548);return nf(n,i=>e.clone().lerp(t,(i.x+1)/2)),Bi(n,i=>{let s=(i.x+1)/2,r=Math.sin(s*sn)**.75;i.set(s*.34,i.y*.025+.12*s*s-.012*Math.exp(-((i.z/.25)**2))*(i.y>0?1:0),i.z*.12*r)})})}var Ku=(n,e,t,i=10)=>yn(n,()=>new Ir(new ss(e.map(s=>new D(...s))),i,t,7,!1)),mm=n=>yn(`tail${n}`,()=>Pc(new lc(.068,n,4,10).scale(1,1,.36).translate(0,-n/2-.03,0),1,2));function qt(n,e,t,i=0,s=0,r=0,o={}){let a=new ge(n,e);return a.position.set(i,s,r),o.s!=null&&(Array.isArray(o.s)?a.scale.set(...o.s):a.scale.setScalar(o.s)),o.r&&a.rotation.set(...o.r),a.castShadow=o.cast!==!1,a.receiveShadow=!1,t.add(a),a}function Ac(n,e,t,i=0){let s=ni(e,t,new D),r=Ao(ni,e,t,new D);return n.position.copy(s).addScaledVector(r,i),r}function of(n,e={}){let t=(n%4+4)%4,i=Fr[t],s=UM[t];Bt=xm[t];let r=e.teamColor!=null?e.teamColor:s.accent,o=XM(),a=ls(i.color,{},.25),c=ls(16777215,{map:o.normal,transparent:!0,depthWrite:!1,specular:2500134,shininess:60,emissive:16777215,emissiveMap:o.normal,emissiveIntensity:.12,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l=new Mt,h=new Mt;l.add(h);let u=new Mt;u.position.y=kM,h.add(u),qt(jM(),a,u);let f=qt(QM(),c,u,0,0,0,{cast:!1});f.renderOrder=1;let d=[],m=(R,I=1,Q=140,ee=9)=>{let J={obj:R,bx:R.rotation.x,bz:R.rotation.z,x:0,vx:0,z:0,vz:0,k:Q,d:ee,gain:I,tx:0,tz:0};return d.push(J),J},v=Yu(r,!1),g=Yu(r,!0),p=null,T=[];if(s.outfit==="beanie"){qt(ib(),v,u),qt(sb(),g,u);let R=new Mt;R.position.set(0,Bt.cy+Bt.hT+.07,-.02),u.add(R),qt(hm(),lm(16774374),R,0,.085,0,{s:.105}),m(R,1.4,120,7);let I=Oi("horn",()=>ls(16777215,{vertexColors:!0}));for(let Q of[-1,1]){let ee=new Mt;u.add(ee);let me=Ac(ee,.66,Q*1.22,-.02).clone().add(new D(0,.55,0)).normalize();ee.quaternion.setFromUnitVectors(new D(0,1,0),me),qt(ab(),I,ee,0,0,0,{s:[Q>0?1.3:-1.3,1.3,1.3]})}}else if(s.outfit==="earmuffs"){let R=new Mt;R.position.set(0,Bt.cy,0),R.rotation.x=-.32,u.add(R);let I=[],Q=new D,ee=new D;for(let me=0;me<=12;me++){let xe=me/12,K=1.15*Math.abs(2*xe-1)+.001,re=xe<.5?-sn/2:sn/2;ni(K,re,Q),Ao(ni,K,re,ee),Q.addScaledVector(ee,.035),Q.y-=Bt.cy,I.push(Q.toArray())}qt(Ku("muffband",I,.03,26),Cc(2764629),R);for(let me of[-1,1]){let xe=new Mt;R.add(xe),ni(1.15,me*sn/2,Q),xe.position.set(Q.x+me*.085,Q.y-Bt.cy,Q.z+.02),qt(um(),lm(r),xe,0,0,0,{s:[.11,.205,.2]})}let J=new Mt;u.add(J),Ac(J,.16,0,-.03),qt(Ku("antenna",[[0,0,0],[0,.09,.01],[.025,.17,.04],[.055,.21,.07]],.038,8),Cc(1780318),J),qt(um(),Cc(16773194,{emissive:16762911,emissiveIntensity:.5}),J,.065,.245,.08,{s:.095}),m(J,1.6,90,5),qt(fm(),g,u),p=k(u,-.7,.14,.1,g)}else if(s.outfit==="vest"){let R=Oi(`vest${r}`,()=>ls(16777215,{map:$M(r),shininess:30,specular:4210752}));qt(rb(),R,u),qt(ob(),v,u);let I=new Mt;u.add(I),I.position.set(0,Bt.cy+Bt.hT-.03,0),qt(Ku("stem",[[0,0,0],[.005,.07,0],[.025,.13,-.015],[.05,.16,-.03]],.026,8),Cc(8014379),I);let Q=Oi("leaf",()=>ls(16777215,{vertexColors:!0,side:an}));qt(pm(),Q,I,.03,.1,-.015,{r:[.25,-.45,.15]}),qt(pm(),Q,I,0,.06,0,{r:[-.1,sn+.55,.05],s:.62}),m(I,1.2,110,6)}else{let R=Oi("earin",()=>ls(16757960));for(let I of[-1,1]){let Q=new Mt;u.add(Q),Ac(Q,.46,I*.95,-.07),Q.rotation.set(-.2,0,-I*.24);let ee=Q.rotation.x,J=Q.rotation.z;qt(Ju(t,"ear"),a,Q),qt(Ju(t,"inner"),R,Q,0,0,.028),qt(Ju(t,"cozy"),g,Q);let me=m(Q,1,70,5);me.bx=ee,me.bz=J,T.push(me)}qt(fm(),v,u),p=k(u,2.55,.22,.17,v)}let S=[];for(let R of[-1,1]){let I=new Mt;I.scale.x=R>0?1:-1,u.add(I),qt(eb(),Yu(r,"cuff"),I),I.position.set(R*Bt.rx,.34,.12),S.push(I)}let y=Oi(`boot${s.boot}`,()=>ls(16777215,{map:ZM(s.boot),shininess:40,specular:5592405})),z=[];for(let R of[-1,1]){let I=new Mt;h.add(I),I.position.set(R*.27,0,.05),I.rotation.y=R*.12,I.scale.setScalar(1.2),qt(tb(),y,I),z.push(I)}let A=new ge(nb(),Oi("shadowMat",()=>new Lt({color:3821452,map:JM(),transparent:!0,opacity:.45,depthWrite:!1})));A.position.y=.02,A.renderOrder=-1,l.add(A);function k(R,I,Q,ee,J){let me=new Mt;R.add(me);let xe=Ac(me,rf+.04,I,.09);me.rotation.y=Math.atan2(xe.x,xe.z),qt(hm(),J,me,0,0,0,{s:[.075,.07,.05]});let K=new Mt,re=new Mt;me.add(K,re),K.position.set(-.025,-.02,.01),re.position.set(.035,-.02,-.005),K.rotation.set(-.42,0,.12),re.rotation.set(-.3,0,-.18),qt(mm(Q),J,K),qt(mm(ee),J,re);let de=m(K,1.4,60,4),ye=m(re,1.4,55,4);return[de,ye]}let P={t:Math.random()*10,blink:1+Math.random()*3,blinkT:0,walk:0,squash:0,lean:0,expr:"normal",vy:0},b=null;function E(R){P.expr=R}function B(){let R=P.expr,I=P.blinkT>0||R==="blink";return R==="happy"?o.happy:R==="hurt"?o.hurt:R==="dizzy"?o.dizzy[Math.floor(P.t*10)%3]:R==="effort"?I?o.effort_b:o.effort:R==="sad"?I?o.sad_b:o.sad:I?o.normal_b:o.normal}let j=new D,Z=Bt.rx/.6,ne=Bt.rz/.55;function x(R,I=0,Q={}){R=Math.min(R,.1),P.t+=R,P.blink-=R,P.blinkT>0&&(P.blinkT-=R),P.blink<0&&(P.blinkT=.11,P.blink=Math.random()<.2?.22:1.8+Math.random()*3.2);let ee=B();ee!==b&&(c.map=ee,c.emissiveMap=ee,b=ee);let J=P.expr,me=Math.min(1,I/6),xe=me>.05;xe&&(P.walk+=R*(7+I*1.5));let K=Math.sin(P.walk),re=Math.cos(P.walk),de=Math.abs(K),ye=xe?de*.11*me:Math.sin(P.t*2.4)*.012;P.squash+=(0-P.squash)*Math.min(1,R*9);let Me=P.squash+(Q.squash||0)+(xe?(1-de)**4*.1*me:0)+(J==="effort"?.06+Math.sin(P.t*14)*.025:0),pe=xe?0:Math.sin(P.t*2.4)*.018*(J==="sad"?.5:1),N=h.position.y;h.position.y=ye+(Q.hop||0);let te=(h.position.y-N)/Math.max(R,.001),be=(te-P.vy)/Math.max(R,.001);P.vy=te,u.scale.set(1+Me*.25-pe*.4,1-Me*.25+pe+(J==="sad"?-.035:0),1+Me*.25-pe*.4);let Ne=Q.lean!=null?Q.lean:me*.16+(J==="sad"?.1:0)+(J==="effort"?.08:0);P.lean+=(Ne-P.lean)*Math.min(1,R*8),u.rotation.x=P.lean;let F=xe?K*.085*me:0,lt=xe?K*.07*me:0;J==="dizzy"&&(F+=Math.sin(P.t*5.5)*.12,lt+=Math.cos(P.t*5.5)*.08),J==="hurt"&&(F+=Math.sin(P.t*40)*.035),J==="happy"&&!xe&&(F+=Math.sin(P.t*6)*.05),u.rotation.z=F,u.rotation.y=lt;for(let _=0;_<2;_++){let G=_?-1:1,ce=z[_],he=G*K,oe=Math.max(0,G*re);ce.position.z=.04+he*.2*me,ce.position.y=oe*.1*me,ce.rotation.x=xe?(-oe*.5+Math.max(0,-he)*.15)*me:0}let et=Math.max(0,h.position.y);A.scale.setScalar(1-Math.min(.35,et*.35));let Se=Q.handPose||"idle",Re=Math.min(1,R*16),Ze=Math.min(1,R*12);for(let _=0;_<2;_++){let G=_===0?-1:1,ce=S[_],he=G*.6,oe=.34+Math.sin(P.t*2.4+_*.8)*.02,Ue=.12,ke=0,Le=G*.22,ot=0;if(Se==="push")he=G*.38,oe=.46,Ue=.66,ke=-1.35,Le=G*.1;else if(Se==="throw"){let we=Q.handT||0;_===1?(he=G*.52,oe=1.1-we*.78,Ue=-.25+we*.95,ke=-2.7+we*1.6,Le=G*.2):(he=G*.5,oe=.85-we*.4,Ue=.3+we*.2,ke=-1.2,Le=G*.3)}else Se==="cheer"?(he=G*.6,oe=1.12+Math.abs(Math.sin(P.t*10+_))*.16,Ue=.08,Le=G*(sn-.45),ot=G*Math.sin(P.t*10+_)*.3):Se==="sad"?(he=G*.44,oe=.24,Ue=.34,ke=-.35,Le=-G*.25):J==="hurt"||J==="dizzy"?(he=G*.66,oe=.5+Math.sin(P.t*9+_*2)*.05,Ue=.1,Le=G*.9):xe&&(Ue=.12-K*.2*me*G,oe+=Math.abs(K)*.03,ke=K*.55*me*G);j.set(he*Z,oe,Ue*ne),ce.position.lerp(j,Re),ce.rotation.x=Hu(ce.rotation.x,ke,Ze),ce.rotation.y=Hu(ce.rotation.y,ot,Ze),ce.rotation.z=Hu(ce.rotation.z,Le,Ze)}let Ge=-me*.5,L=Ic(-be*.0016,-.5,.5);for(let _ of d){let G=(Ge+L)*_.gain*.5,ce=-u.rotation.z*.8*_.gain;T.includes(_)&&(J==="sad"?G-=.55:J==="happy"?G+=.12:(J==="hurt"||J==="dizzy")&&(G-=.3),ce+=Math.sin(P.t*1.7+_.bz*9)*.04),p&&p.includes(_)&&(G=-me*.9+L*.6+Math.sin(P.t*3+_.bz*5)*.03,ce=-u.rotation.z*1.4);let he=Math.max(1,Math.ceil(R/.016)),oe=R/he;for(let Ue=0;Ue<he;Ue++)_.vx+=(-(_.x-G)*_.k-_.vx*_.d)*oe,_.x+=_.vx*oe,_.vz+=(-(_.z-ce)*_.k-_.vz*_.d)*oe,_.z+=_.vz*oe;_.obj.rotation.x=_.bx+_.x,_.obj.rotation.z=_.bz+_.z}}function U(R){P.squash=Math.max(P.squash,R)}return{root:l,body:u,bounce:h,animate:x,setExpression:E,squash:U,shadow:A,character:i,materials:[a]}}var af=600;function ym(n){let e=new fc(1,1),t=new Un({roughness:.55,metalness:0,vertexColors:!1}),i=new xn(e,t,af);i.instanceMatrix.setUsage(Kp),i.instanceColor=new is(new Float32Array(af*3),3),i.castShadow=!0,i.frustumCulled=!1,n.add(i);let s=new Dn(1,1),r=new Lt({map:cb(),transparent:!0,depthWrite:!1,blending:yi}),o=200,a=new xn(s,r,o);a.instanceColor=new is(new Float32Array(o*3),3),a.frustumCulled=!1,n.add(a);let c=new os(.78,1,40);c.rotateX(-Math.PI/2);let l=Array.from({length:8},()=>{let y=new ge(c,new Lt({color:14477562,transparent:!0,depthWrite:!1}));return y.visible=!1,n.add(y),{m:y,t:1,max:1,size:1}}),h=0;function u(y,z,{color:A=14477562,size:k=1.4,life:P=.35,y:b=.06}={}){let E=l[h++%l.length];E.m.position.set(y,b,z),E.m.material.color.set(A),E.t=0,E.max=P,E.size=k,E.m.visible=!0}let f=[],d=[],m=new Gt,v=new Ee;function g(y,z,A,{n:k=12,color:P=16777215,speed:b=5,up:E=4,size:B=.12,life:j=.8,grav:Z=16,spread:ne=1,dir:x=null,sizeVar:U=.5,flat:R=!1}={}){for(let I=0;I<k;I++){f.length>=af&&f.shift();let Q=Math.random()*Math.PI*2,ee=b*(.3+Math.random()*.7),J=Math.cos(Q)*ee*ne,me=Math.sin(Q)*ee*ne;x&&(J+=x[0],me+=x[1]),f.push({x:y,y:z,z:A,vx:J,vy:E*(.4+Math.random()*.8),vz:me,life:j,max:j,size:B*(1-U/2+Math.random()*U),color:new Ee(Array.isArray(P)?P[Math.random()*P.length|0]:P),grav:Z,flat:R,rx:Math.random()*6,ry:Math.random()*6})}}function p(y,z,A,{n:k=10,color:P=16774048,speed:b=4,life:E=.7,size:B=.5}={}){for(let j=0;j<k;j++){d.length>=o&&d.shift();let Z=Math.random()*Math.PI*2,ne=(Math.random()-.3)*Math.PI,x=b*(.4+Math.random()*.6);d.push({x:y,y:z,z:A,vx:Math.cos(Z)*Math.cos(ne)*x,vy:Math.sin(ne)*x+1.5,vz:Math.sin(Z)*Math.cos(ne)*x,life:E,max:E,size:B,color:new Ee(P)})}}function T(y,z){for(let P of l){if(!P.m.visible)continue;P.t+=y;let b=P.t/P.max;if(b>=1){P.m.visible=!1;continue}P.m.scale.setScalar(.2+b*P.size),P.m.material.opacity=.85*(1-b)}let A=0;for(let P=f.length-1;P>=0;P--){let b=f[P];if(b.life-=y,b.life<=0){f.splice(P,1);continue}b.vy-=b.grav*y,b.x+=b.vx*y,b.y+=b.vy*y,b.z+=b.vz*y,b.flat&&(b.vx+=Math.sin(b.rx*2)*y*2,b.vy=Math.max(b.vy,-2.2)),b.y<b.size*.5&&(b.y=b.size*.5,b.vy*=-.25,b.vx*=.7,b.vz*=.7),b.rx+=y*5,b.ry+=y*4}for(let P of f){let b=Math.min(1,P.life/P.max*2.5);m.position.set(P.x,P.y,P.z),m.rotation.set(P.rx,P.ry,0),P.flat?m.scale.set(P.size*1.6,P.size*.15,P.size):m.scale.setScalar(P.size*b),m.updateMatrix(),i.setMatrixAt(A,m.matrix),i.setColorAt(A,P.color),A++}i.count=A,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0);let k=0;for(let P=d.length-1;P>=0;P--){let b=d[P];if(b.life-=y,b.life<=0){d.splice(P,1);continue}b.vy-=4*y,b.x+=b.vx*y,b.y+=b.vy*y,b.z+=b.vz*y,b.vx*=1-y*2,b.vz*=1-y*2}for(let P of d){let b=P.life/P.max;m.position.set(P.x,P.y,P.z),m.quaternion.copy(z.quaternion),m.scale.setScalar(P.size*(.4+b)),m.updateMatrix(),a.setMatrixAt(k,m.matrix),v.copy(P.color).multiplyScalar(b),a.setColorAt(k,v),k++}a.count=k,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}function S(){f.length=0,d.length=0}return{burst:g,sparkle:p,ring:u,update:T,clear:S}}function cb(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.9)",e.fillRect(30,4,4,56),e.fillRect(4,30,56,4);let i=new nn(n);return i.colorSpace=At,i}var Dc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lb=new Ar(-1,1,1,-1,0,1),cf=class extends wt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},hb=new cf,us=class{constructor(e){this._mesh=new ge(hb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Or=class extends Wn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cs.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new us(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Po=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Uc=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ie);this._width=i.width,this._height=i.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Or(Dc),this.copyPass.material.blending=gi,this.clock=new yc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(o instanceof Po?i=!0:o instanceof Uc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zc=class extends Wn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var vm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Br=class n extends Wn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new Ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,o,{type:Gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new gn(r,o,{type:Gn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new gn(r,o,{type:Gn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=vm;this.highPassUniforms=cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Dc;this.copyUniforms=cs.clone(h.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ee,this.oldClearAlpha=1,this.basic=new Lt,this.fsQuad=new us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Br.BlurDirectionX=new Ie(1,0);Br.BlurDirectionY=new Ie(0,1);var _m={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Nc=class extends Wn{constructor(){super();let e=_m;this.uniforms=cs.clone(e.uniforms),this.material=new dc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===It&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Au?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ru&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ub={uniforms:{tDiffuse:{value:null},saturation:{value:1},contrast:{value:1},brightness:{value:0},shadowTint:{value:new Ee(0,0,0)},highTint:{value:new Ee(0,0,0)},vignette:{value:0},aspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float saturation; uniform float contrast; uniform float brightness;
    uniform vec3 shadowTint; uniform vec3 highTint; uniform float vignette; uniform float aspect;
    varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = c.rgb;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, saturation);
      col = (col - 0.5) * contrast + 0.5 + brightness;
      col += shadowTint * (1.0 - smoothstep(0.0, 0.55, l));
      col += highTint * smoothstep(0.55, 1.0, l);
      vec2 d = (vUv - 0.5) * vec2(aspect, 1.0);
      col *= 1.0 - vignette * smoothstep(0.35, 1.05, length(d) * 1.25);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`};function Mm(n,e,t,i={}){let s=new gn(1,1,{type:Gn,samples:i.samples??4}),r=new kc(n,s);r.addPass(new zc(e,t));let o=new Br(new Ie(256,256),.3,.4,.9);r.addPass(o),r.addPass(new Nc);let a=new Or(ub);r.addPass(a);let c=i.enabled!==!1;function l(f={}){f.bloom!=null&&(o.strength=f.bloom,o.enabled=f.bloom>0),f.bloomRadius!=null&&(o.radius=f.bloomRadius),f.bloomThreshold!=null&&(o.threshold=f.bloomThreshold);let d=a.uniforms;f.saturation!=null&&(d.saturation.value=f.saturation),f.contrast!=null&&(d.contrast.value=f.contrast),f.brightness!=null&&(d.brightness.value=f.brightness),f.shadowTint!=null&&d.shadowTint.value.setRGB(...f.shadowTint),f.highTint!=null&&d.highTint.value.setRGB(...f.highTint),f.vignette!=null&&(d.vignette.value=f.vignette)}function h(f,d){r.setPixelRatio(n.getPixelRatio()),r.setSize(f,d),o.resolution.set(f/2,d/2),a.uniforms.aspect.value=f/d}function u(){c?r.render():n.render(e,t)}return{set:l,setSize:h,render:u,setEnabled(f){c=f},bloom:o,grade:a}}function Xn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d")]}function qn(n,{repeat:e=!1,srgb:t=!0}={}){let i=new nn(n);return t&&(i.colorSpace=At),e&&(i.wrapS=i.wrapT=pn),i.anisotropy=4,i}function hi(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var bm=n=>"#"+new Ee(n).getHexString();function Ht(n,e){let t=new Ee(n);return e>0?t.lerp(new Ee(16774886),e):t.lerp(new Ee(2367562),-e),"#"+t.getHexString()}function Io(n=10118200,e=1){let[t,i]=Xn(64,128),s=hi(e);i.fillStyle=bm(n),i.fillRect(0,0,64,128);for(let r=0;r<22;r++){let o=s()*64,a=1+s()*3,c=(s()-.5)*.5;i.strokeStyle=Ht(n,c),i.globalAlpha=.55,i.lineWidth=a,i.beginPath(),i.moveTo(o,0);for(let l=0;l<=128;l+=16)i.lineTo(o+Math.sin(l*.05+r)*2.5,l);i.stroke()}i.globalAlpha=1;for(let r=0;r<2;r++){let o=8+s()*48,a=10+s()*108;i.fillStyle=Ht(n,-.45),i.beginPath(),i.ellipse(o,a,3,5,0,0,6.3),i.fill(),i.strokeStyle=Ht(n,-.2),i.lineWidth=1.5,i.beginPath(),i.ellipse(o,a,5.5,9,0,0,6.3),i.stroke()}return qn(t,{repeat:!0})}function lf(n=12614206,e=4,t=2){let[i,s]=Xn(128,128),r=hi(t),o=128/e;for(let a=0;a<e;a++){let c=(r()-.5)*.18,l=a*o,h=s.createLinearGradient(0,l,0,l+o);h.addColorStop(0,Ht(n,.28+c)),h.addColorStop(.18,Ht(n,c)),h.addColorStop(.8,Ht(n,c-.05)),h.addColorStop(1,Ht(n,-.45)),s.fillStyle=h,s.fillRect(0,l,128,o),s.globalAlpha=.35;for(let u=0;u<6;u++){s.strokeStyle=Ht(n,-.3),s.lineWidth=1;let f=l+3+r()*(o-6);s.beginPath(),s.moveTo(0,f),s.bezierCurveTo(40,f+(r()-.5)*6,80,f+(r()-.5)*6,128,f),s.stroke()}s.globalAlpha=1,s.fillStyle=Ht(n,-.55),s.fillRect(0,l+o-2,128,2);for(let u of[10,118])s.fillStyle="#5b5f73",s.beginPath(),s.arc(u,l+o/2,2.2,0,6.3),s.fill(),s.fillStyle="#c8cde0",s.beginPath(),s.arc(u-.6,l+o/2-.6,.9,0,6.3),s.fill()}return qn(i,{repeat:!0})}function Sm(n=10115886){let[e,t]=Xn(128,128),i=hi(4),s=6,r=128/s;t.fillStyle=Ht(n,-.65),t.fillRect(0,0,128,128);for(let o=0;o<s;o++){let a=o*r,c=t.createLinearGradient(0,a,0,a+r);c.addColorStop(0,Ht(n,-.35)),c.addColorStop(.22,Ht(n,.25)),c.addColorStop(.45,Ht(n,.08)),c.addColorStop(1,Ht(n,-.5)),t.fillStyle=c,t.beginPath(),t.ellipse(64,a+r/2,70,r/2-1,0,0,6.3),t.fill(),t.globalAlpha=.3,t.strokeStyle=Ht(n,-.4);for(let l=0;l<3;l++){let h=a+4+i()*(r-8);t.beginPath(),t.moveTo(0,h),t.lineTo(128,h+(i()-.5)*3),t.stroke()}t.globalAlpha=1}return qn(e,{repeat:!0})}function Em(n=12597547){let[e,t]=Xn(128,128),i=hi(9),s=6,r=128/s;t.fillStyle=Ht(n,-.5),t.fillRect(0,0,128,128);for(let o=0;o<s;o++){let a=o%2?16:0;for(let c=-1;c<5;c++){let l=c*32+a,h=o*r,u=(i()-.5)*.2,f=t.createLinearGradient(0,h,0,h+r);f.addColorStop(0,Ht(n,-.35+u)),f.addColorStop(.5,Ht(n,.05+u)),f.addColorStop(1,Ht(n,.25+u)),t.fillStyle=f,t.beginPath(),t.moveTo(l+1,h),t.lineTo(l+31,h),t.lineTo(l+31,h+r-6),t.quadraticCurveTo(l+16,h+r+2,l+1,h+r-6),t.closePath(),t.fill()}}return qn(e,{repeat:!0})}function Hr(n=10129305){let[e,t]=Xn(128,128),i=hi(13);t.fillStyle=Ht(n,-.55),t.fillRect(0,0,128,128);for(let s=0;s<5;s++)for(let r=-1;r<5;r++){let o=22+i()*12,a=r*30+s%2*14+i()*4,c=s*25.6+2,l=21+i()*2,h=(i()-.5)*.25,u=t.createLinearGradient(0,c,0,c+l);u.addColorStop(0,Ht(n,.35+h)),u.addColorStop(.5,Ht(n,h)),u.addColorStop(1,Ht(n,-.3+h)),t.fillStyle=u,t.beginPath(),t.ellipse(a+o/2,c+l/2,o/2,l/2,0,0,6.3),t.fill()}return qn(e,{repeat:!0})}function Tm(){let[n,e]=Xn(128,128),t=hi(17);e.fillStyle="#9fb6e2",e.fillRect(0,0,128,128);let i=2,s=64;for(let r=0;r<i;r++)for(let o=-1;o<3;o++){let a=o*64+(r%2?32:0)+3,c=r*s+3,l=58,h=s-6,u=e.createLinearGradient(0,c,0,c+h);u.addColorStop(0,"#ffffff"),u.addColorStop(.12,"#f2f6ff"),u.addColorStop(.6,"#e3ebfa"),u.addColorStop(1,"#c3d2ef"),e.fillStyle=u,e.beginPath(),e.roundRect?e.roundRect(a,c,l,h,9):e.rect(a,c,l,h),e.fill();for(let f=0;f<3;f++){let d=a+t()*l,m=t()<.5?c+2:c+h-3;e.fillStyle="rgba(150,175,225,0.55)",e.beginPath(),e.ellipse(d,m,3+t()*4,2+t()*2,0,0,6.3),e.fill()}for(let f=0;f<4;f++)e.fillStyle="rgba(190,208,240,0.35)",e.beginPath(),e.ellipse(a+6+t()*(l-12),c+10+t()*(h-20),4+t()*8,3+t()*5,t()*3,0,6.3),e.fill()}for(let r=0;r<70;r++)e.fillStyle=`rgba(255,255,255,${.5+t()*.5})`,e.fillRect(t()*128,t()*128,1.5,1.5);return qn(n,{repeat:!0})}function wm(n=3){let[e,t]=Xn(256,128),i=hi(n),s=t.createLinearGradient(0,128,0,0);s.addColorStop(0,"#0f4d2f"),s.addColorStop(.25,"#1e7a4c"),s.addColorStop(.7,"#2d9358"),s.addColorStop(1,"#3aa865"),t.fillStyle=s,t.fillRect(0,0,256,128);for(let o=0;o<2;o++){let a=40+o*40,c=7,l=256/c;for(let h=-1;h<=c;h++){let u=h*l+o%2*l*.5+(i()-.5)*4,f=44+i()*8,d=t.createLinearGradient(0,a,0,a+f);d.addColorStop(0,"#3fae68"),d.addColorStop(.45,"#23824f"),d.addColorStop(1,"#0f4a2e"),t.fillStyle=d,t.beginPath(),t.moveTo(u,a),t.quadraticCurveTo(u+l*.75,a+2,u+l*.62,a+f),t.quadraticCurveTo(u+l*.1,a+f*.85,u-l*.12,a+f*.95),t.quadraticCurveTo(u-l*.2,a+4,u,a),t.fill(),t.strokeStyle="rgba(120,210,140,0.45)",t.lineWidth=2.5,t.beginPath(),t.moveTo(u-l*.05,a+3),t.quadraticCurveTo(u+l*.4,a+1,u+l*.6,a+8),t.stroke()}}t.fillStyle="#eef4ff",t.beginPath(),t.moveTo(0,0),t.lineTo(256,0);for(let o=256;o>=0;o-=8)t.lineTo(o,40+Math.sin(o*.1)*8+i()*8+(i()<.25?14:0));t.closePath(),t.fill(),t.fillStyle="rgba(169,192,236,0.6)";for(let o=0;o<256;o+=8)t.beginPath(),t.ellipse(o+4,42+Math.sin(o*.1)*8,5,3,0,0,6.3),t.fill();t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(0,0,256,10),t.globalCompositeOperation="destination-out";for(let o=0;o<=256;o+=36.57)t.beginPath(),t.ellipse(o,132,9,13,0,0,6.3),t.fill();t.globalCompositeOperation="source-over";let r=qn(e);return r.wrapS=pn,r}function Cm(){let[n,e]=Xn(32,64),t=hi(5);e.fillStyle="#7a4a2b",e.fillRect(0,0,32,64);for(let i=0;i<14;i++){e.strokeStyle=t()<.5?"#4f2d18":"#9a6440",e.lineWidth=1.5+t()*2;let s=t()*32;e.beginPath(),e.moveTo(s,0),e.lineTo(s+(t()-.5)*4,64),e.stroke()}return qn(n,{repeat:!0})}function fb(){let[n,e]=Xn(64,64),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,0.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),qn(n,{srgb:!1})}function Am(n,e=7309e3,t=400){let i=new Lt({color:16777215,alphaMap:fb(),transparent:!0,depthWrite:!1,fog:!1,premultipliedAlpha:!0,polygonOffset:!0,polygonOffsetFactor:-2}),s=new Dn(1,1);s.rotateX(-Math.PI/2),i.blending=bu,i.blendEquation=Ui,i.blendSrc=Su,i.blendDst=yo;let r=new xn(s,i,t);r.count=0,r.renderOrder=1,r.frustumCulled=!1;let o=new Gt,a=new Ee;return n.add(r),{mesh:r,add(c,l,h,u=h,f=.35,d=.03,m=0){r.count>=t||(o.position.set(c,d,l),o.rotation.set(0,m,0),o.scale.set(h*2,1,u*2),o.updateMatrix(),r.setMatrixAt(r.count,o.matrix),a.setRGB(1,1,1).lerp(new Ee(e),f),r.setColorAt(r.count,a),r.count++,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0))}}}function Rm(){let[n,e]=Xn(128,64),t=hi(23);e.fillStyle="#eef3ff",e.fillRect(0,0,128,64);for(let s=0;s<26;s++){let r=t()*128,o=6+t()*52,a=6+t()*12,c=3+t()*6;for(let l of[0,-128,128])e.fillStyle="rgba(176,196,236,0.35)",e.beginPath(),e.ellipse(r+l,o+1.5,a,c,0,0,6.3),e.fill(),e.fillStyle="rgba(255,255,255,0.7)",e.beginPath(),e.ellipse(r+l-1,o-1,a*.75,c*.6,0,0,6.3),e.fill()}for(let s=0;s<40;s++)e.fillStyle="rgba(255,255,255,0.95)",e.fillRect(t()*128,t()*64,1,1);let i=qn(n);return i.wrapS=pn,i}function Pm(n,e,t=!1){let[i,s]=Xn(t?512:256,128),r=i.width;s.fillStyle=t?"#fff6e0":Ht(n,-.35),s.fillRect(0,0,r,128);let o=a=>{let c=s.createLinearGradient(0,0,0,128);return c.addColorStop(0,Ht(a,.3)),c.addColorStop(.5,bm(a)),c.addColorStop(1,Ht(a,-.2)),c};return s.save(),s.beginPath(),s.roundRect?s.roundRect(8,8,r-16,112,16):s.rect(8,8,r-16,112),s.clip(),t?(s.fillStyle=o(3107839),s.fillRect(0,0,r,128),s.fillStyle=o(16747038),s.beginPath(),s.moveTo(r*.56,0),s.lineTo(r,0),s.lineTo(r,128),s.lineTo(r*.44,128),s.closePath(),s.fill()):(s.fillStyle=o(n),s.fillRect(0,0,r,128)),s.restore(),s.fillStyle="rgba(255,255,255,0.4)",s.fillRect(20,14,r-40,5),e&&(s.font='bold 92px Fredoka, "Trebuchet MS", sans-serif',s.textAlign="center",s.textBaseline="middle",s.lineWidth=12,s.strokeStyle="#1b1440",s.strokeText(e,r/2,70),s.fillStyle="#ffd020",s.fillText(e,r/2,70)),qn(i)}function Im(n,e,{r:t=.9,flat:i=.6,seed:s=1,wobble:r=.25,top:o=15922943,base:a=12176366,sink:c=.15}={}){let l=e[0]-n[0],h=e[1]-n[1],u=Math.hypot(l,h),f=l/u,d=h/u,m=-d,v=f,g=Math.max(8,Math.round(u*3)),p=12,T=s*1.7,S=[],y=[],z=[],A=[],k=new Ee(o),P=new Ee(a),b=new Ee;for(let Z=0;Z<=g;Z++){let ne=Z/g,x=ne*u,U=Math.min(1,Math.sin(Math.PI*ne)*3.5),R=t*(1+r*(Math.sin(x*.9+T)*.6+Math.sin(x*2.3+T*2)*.4))*(.35+.65*U),I=n[0]+f*x,Q=n[1]+d*x;for(let ee=0;ee<=p;ee++){let J=Math.PI*(ee/p),me=Math.cos(J)*R*1.15,xe=Math.sin(J)*R*i-c-(1-U)*R*.4;S.push(I+m*me,xe,Q+v*me);let K=Math.max(0,Math.sin(J))*(.4+.6*U);b.copy(P).lerp(k,Math.pow(K,.7)),y.push(b.r,b.g,b.b),z.push(x/3,ee/p)}}for(let Z=0;Z<g;Z++)for(let ne=0;ne<p;ne++){let x=Z*(p+1)+ne,U=x+p+1;A.push(x,U,x+1,x+1,U,U+1)}let E=new wt;E.setAttribute("position",new nt(S,3)),E.setAttribute("color",new nt(y,3)),E.setAttribute("uv",new nt(z,2)),E.setIndex(A),E.computeVertexNormals();let B=E.attributes.normal,j=0;for(let Z=0;Z<B.count;Z++)j+=B.getY(Z);if(j<0){for(let Z=0;Z<A.length;Z+=3){let ne=A[Z+1];A[Z+1]=A[Z+2],A[Z+2]=ne}E.setIndex(A),E.computeVertexNormals()}return E}function Lm(n=12){let[i,s]=Xn(2048,256),r=hi(n),o=(l,h)=>{let u=l-h;return u-=Math.round(u/2048)*2048,u},a=(l,h,u,f,d,m)=>{let v=[];for(let y=0;y<l;y++)v.push({x:r()*2048,w:90+r()*170,a:u*(.55+r()*.45)});let g=new Float32Array(2049);for(let y=0;y<=2048;y++){let z=0;for(let A of v){let k=Math.abs(o(y,A.x))/A.w;k<1&&(z=Math.max(z,A.a*Math.pow(1-k,1.15)))}z+=6*Math.sin(y/2048*Math.PI*2*23)+3*Math.sin(y/2048*Math.PI*2*57+1.3),g[y]=h-z}let p=()=>{s.beginPath(),s.moveTo(0,256);for(let y=0;y<=2048;y+=2)s.lineTo(y,g[y]);s.lineTo(2048,256),s.closePath()};s.save(),p(),s.clip();let T=s.createLinearGradient(0,h-u,0,256);T.addColorStop(0,f[0]),T.addColorStop(1,f[1]),s.fillStyle=T,s.fillRect(0,0,2048,256);for(let y=0;y<260;y++){let z=r()*2048,A=d+r()*60;s.strokeStyle=r()<.6?"rgba(70,85,150,0.35)":"rgba(190,205,240,0.3)",s.lineWidth=1+r()*3,s.beginPath(),s.moveTo(z,A),s.lineTo(z+(r()-.5)*18,A+20+r()*50),s.stroke()}s.fillStyle="#eef3fc",s.beginPath(),s.moveTo(0,0),s.lineTo(2048,0);for(let y=2048;y>=0;y-=6)s.lineTo(y,Math.max(g[y]+4,d+Math.sin(y*.05)*10+r()*14+(r()<.25?r()*30:0)));s.closePath(),s.fill();for(let y=0;y<220;y++){let z=r()*2048,A=d-10+r()*30;s.strokeStyle="rgba(238,243,252,0.85)",s.lineWidth=1+r()*2.5,s.beginPath(),s.moveTo(z,A),s.lineTo(z+(r()-.5)*10,A+15+r()*35),s.stroke()}for(let y of v){let z=s.createLinearGradient(y.x,0,y.x+y.w,0);z.addColorStop(0,"rgba(60,70,140,0.22)"),z.addColorStop(1,"rgba(60,70,140,0)"),s.fillStyle=z,s.fillRect(y.x,0,y.w,256),y.x+y.w>2048&&s.fillRect(y.x-2048,0,y.w,256)}let S=s.createLinearGradient(0,256*.55,0,256);S.addColorStop(0,"rgba(203,229,255,0)"),S.addColorStop(1,m),s.fillStyle=S,s.fillRect(0,0,2048,256),s.restore()};a(16,200,150,["#9fb2e2","#b9c9ee"],70,"rgba(203,229,255,1)"),a(12,236,105,["#7c93cc","#a5b8e6"],150,"rgba(203,229,255,1)");let c=qn(i);return c.wrapS=pn,c}function Dm(n=14){let[i,s]=Xn(2048,320),r=hi(n),o=(h,u,f,d,m)=>{let g=f*.42;for(let p=0;p<5;p++){let T=u-f+p*f/5,S=T+f/5*1.9,y=g*(.35+.65*(p+1)/5);s.fillStyle=d,s.beginPath(),s.moveTo(h,T),s.lineTo(h+y,S),s.lineTo(h-y,S),s.closePath(),s.fill(),s.fillStyle=m,s.beginPath(),s.moveTo(h,T),s.lineTo(h+y*.55,T+(S-T)*.5),s.quadraticCurveTo(h,T+(S-T)*.38,h-y*.75,T+(S-T)*.62),s.closePath(),s.fill()}},a=[[150,.6,"#4d7480","rgba(225,236,250,0.9)"],[210,.8,"#355e5e","rgba(232,240,252,0.95)"],[270,1,"#264a47","rgba(240,245,253,1)"]];for(let[h,u,f,d]of a){s.fillStyle=f,s.fillRect(0,h-6,2048,320-h+6);for(let m=0;m<2048;m+=16+r()*22){let v=(90+r()*90)*u;for(let g of[0,-2048,2048])o(m+g,h+r()*8,v,f,d)}}let c=s.createLinearGradient(0,0,0,320);c.addColorStop(0,"rgba(203,229,255,0.35)"),c.addColorStop(1,"rgba(203,229,255,0.0)"),s.globalCompositeOperation="source-atop",s.fillStyle=c,s.fillRect(0,0,2048,320),s.globalCompositeOperation="source-over";let l=qn(i);return l.wrapS=pn,l}var Lo=new Map,Vr=null,db=/[?&]tex=0/.test(location.search);fetch("tex/manifest.json").then(n=>n.ok?n.json():[]).catch(()=>[]).then(n=>{Vr=new Map;for(let e of n)Vr.set(e.replace(/\.[^.]+$/,""),e);for(let e of Lo.keys())Um(e)});function Um(n){if(db||!Vr||!Vr.has(n))return;let e=new Image;e.onload=()=>{for(let t of Lo.get(n))t.dispose(),t.image=e,t.needsUpdate=!0,t.userData.onImage&&t.userData.onImage(e)},e.src="tex/"+Vr.get(n)}function vn(n,e){return Lo.has(n)||Lo.set(n,[]),Lo.get(n).push(e),Vr&&Um(n),e}var Do={wood:9067062,woodDark:6963236,rope:5913898,gold:16762163,snowLit:15922943,snowMid:14477562,mountain:9414361,mountainCap:14543098};function zm(n,e,t){let{ARENA:i,CREEK_HALF:s,TEAMS:r,isMobile:o,groundY:a,ao:c}=t,l=i.hx,h=i.hz,u=xb(21),f=[],d=N=>{let te={};for(let be of["map","side","transparent","opacity","alphaTest","emissive","emissiveIntensity","vertexColors","fog","depthWrite"])be in N&&(te[be]=N[be]);return te},m=(N,te={})=>new kn({color:N,shininess:22,specular:2500144,...d(te)}),v=(N,te={})=>new Jt({color:N,...d(te)}),g={wood:v(16777215,{map:vn("post",Io(Do.wood,11))}),woodDark:v(16777215,{map:Io(Do.woodDark,12)}),rope:v(Do.rope),gold:new kn({color:Do.gold,shininess:60,specular:8939042}),snow:new Jt({color:Do.snowLit}),white:m(16777215),navy:m(1711930,{roughness:.15})},p=(N,te=!0)=>(N.traverse(be=>{be.isMesh&&(be.castShadow=te,be.receiveShadow=!0)}),N),T=[],S=[],y=0,z=new Ft(1,20,14),A=-(h+2.6)-3.2-4.6;if(!t.wild){let Re=function(ae,Pe,le,Ke,st,Ot=.04){let Yt=[];for(let rn=0;rn<=10;rn++){let un=rn/10;Yt.push(new D(ae[0]+(Pe[0]-ae[0])*un,le-Math.sin(un*Math.PI)*Ke,ae[1]+(Pe[1]-ae[1])*un))}let bn=new ge(new Ir(new ss(Yt),12,Ot,5),st);return n.add(bn),Yt},ot=function(ae){let Pe=[0,0,0];he.forEach((le,Ke)=>{let st=Le[Ke],Ot=ke[st];Se.position.set(le.x,le.y,le.z),Se.rotation.set(Math.sin(ae*3+le.ph)*.35,0,0),Se.scale.set(1,1,1),Se.updateMatrix(),Ot.setMatrixAt(Pe[st]++,Se.matrix)}),ke.forEach((le,Ke)=>{le.count=Pe[Ke],le.instanceMatrix.needsUpdate=!0})},ue=function(ae,Pe){y=Math.max(0,y-ae),T.forEach((le,Ke)=>{le.jump>0&&(le.jump=Math.max(0,le.jump-ae*2.2));let st=y>0,Ot=le.jump>0?Math.sin(le.jump*Math.PI)*.7:Math.abs(Math.sin(Pe*(st?9:2.2)+le.ph))*(st?.25:.04),Yt=le.y+le.s*.95+Ot,bn=1+Math.sin(Pe*4.4+le.ph)*.03;Se.rotation.set(0,Math.sin(Pe*.7+le.ph)*.25,0),Se.position.set(le.x,Yt,le.z),Se.scale.set(le.s*bn,le.s/bn,le.s*bn),Se.updateMatrix(),Oe.setMatrixAt(Ke,Se.matrix);let rn=Se.rotation.y;for(let un of[-1,1]){let xs=le.x+Math.cos(rn)*un*le.s*.33+Math.sin(rn)*le.s*.82,ys=le.z-Math.sin(rn)*un*le.s*.33+Math.cos(rn)*le.s*.82;Se.rotation.set(0,0,0),Se.position.set(xs,Yt+le.s*.18,ys),Se.scale.set(le.s*.2,le.s*.26,le.s*.12),Se.updateMatrix(),ht.setMatrixAt(Ke*2+(un>0?1:0),Se.matrix),Se.position.set(xs,Yt+le.s*.16,ys+le.s*.08),Se.scale.set(le.s*.11,le.s*.15,le.s*.08),Se.updateMatrix(),at.setMatrixAt(Ke*2+(un>0?1:0),Se.matrix);let Hi=st||le.jump>0?.9+Math.abs(Math.sin(Pe*10+le.ph+un))*.4:-.1;Se.position.set(le.x+un*le.s*1,Yt+Hi*le.s,le.z+le.s*.2),Se.scale.setScalar(le.s*.24),Se.updateMatrix(),bt.setMatrixAt(Ke*2+(un>0?1:0),Se.matrix)}!st&&le.jump<=0&&u()<ae*.05&&(le.jump=1)});for(let le of[Oe,ht,at,bt])le.instanceMatrix.needsUpdate=!0},N=l+2.5,te=h+2.6,be=new hn(.13,.15,1.3,10),Ne=new Ft(.17,12,8),F=[];for(let ae=-N;ae<=N+.01;ae+=3)Math.abs(ae)>s+1&&(F.push([ae,-te]),F.push([ae,te]));for(let ae=-te+3;ae<=te-2.9;ae+=3)F.push([-N,ae]),F.push([N,ae]);let lt=new xn(be,g.wood,F.length),et=new xn(Ne,g.wood,F.length),Se=new Gt;F.forEach(([ae,Pe],le)=>{Se.position.set(ae,.65,Pe),Se.rotation.set((u()-.5)*.08,0,(u()-.5)*.08),Se.scale.set(1,1,1),Se.updateMatrix(),lt.setMatrixAt(le,Se.matrix),Se.position.set(ae,1.32,Pe),Se.updateMatrix(),et.setMatrixAt(le,Se.matrix),c.add(ae,Pe,.45,.45,.35)}),lt.castShadow=et.castShadow=!0,n.add(lt,et);let Ze=[[[-N,-te],[-s-1.5,-te]],[[s+1.5,-te],[N,-te]],[[-N,te],[-s-1.5,te]],[[s+1.5,te],[N,te]],[[-N,-te],[-N,te]],[[N,-te],[N,te]]];for(let[ae,Pe]of Ze){let le=Math.hypot(Pe[0]-ae[0],Pe[1]-ae[1]),Ke=Math.max(1,Math.round(le/3));for(let st=0;st<Ke;st++){let Ot=[ae[0]+(Pe[0]-ae[0])*st/Ke,ae[1]+(Pe[1]-ae[1])*st/Ke],Yt=[ae[0]+(Pe[0]-ae[0])*(st+1)/Ke,ae[1]+(Pe[1]-ae[1])*(st+1)/Ke];Re(Ot,Yt,1.05,.18,g.rope,.035)}}let Ge=ae=>{let Pe=document.createElement("canvas");Pe.width=64,Pe.height=256;let le=Pe.getContext("2d");le.fillStyle="#ffffff",le.fillRect(0,0,64,256),le.fillStyle=ae;for(let st=-2;st<10;st++)le.beginPath(),le.moveTo(0,st*32),le.lineTo(64,st*32-24),le.lineTo(64,st*32-8),le.lineTo(0,st*32+16),le.fill();let Ke=new nn(Pe);return Ke.colorSpace=At,Ke.wrapS=Ke.wrapT=pn,Ke.repeat.set(1,2),Ke},L=r.map(ae=>m(16777215,{map:Ge(ae.css),roughness:.3})),_=[];for(let ae of[-te-.2])for(let Pe of[-N,-l*.5,-s-1.6,s+1.6,l*.5,N])_.push([Pe,ae]);let G=new hn(.16,.18,4.4,14);for(let[ae,Pe]of _){let le=ae<0?0:1,Ke=new ge(G,L[le]);Ke.position.set(ae,2.2,Pe),n.add(p(Ke)),c.add(ae,Pe,.6,.6,.4);let st=new ge(new Ft(.28,16,12),g.gold);st.position.set(ae,4.5,Pe),n.add(st)}let ce=new wt;ce.setAttribute("position",new nt([-.32,0,0,.32,0,0,0,-.62,0],3)),ce.computeVertexNormals();let he=[];for(let ae of[-te-.2]){let Pe=_.filter(le=>le[1]===ae).map(le=>le[0]).sort((le,Ke)=>le-Ke);for(let le=0;le<Pe.length-1;le++){if(Pe[le]<0&&Pe[le+1]>0)continue;let Ke=Re([Pe[le],ae],[Pe[le+1],ae],4.1,.6,g.rope,.025),st=new ss(Ke),Ot=Math.round(Math.abs(Pe[le+1]-Pe[le])/.8);for(let Yt=1;Yt<Ot;Yt++){let bn=st.getPoint(Yt/Ot);he.push({x:bn.x,y:bn.y,z:ae,t:Pe[le]<0?0:1,j:Yt,ph:u()*6})}}}let oe=[0,1].map(ae=>new Jt({color:r[ae].color,side:an})),Ue=new Jt({color:16777215,side:an}),ke=[oe[0],oe[1],Ue].map(ae=>{let Pe=new xn(ce,ae,he.length);return Pe.count=0,Pe.castShadow=!0,n.add(Pe),Pe}),Le=he.map(ae=>ae.j%2?ae.t:2);f.push((ae,Pe)=>ot(Pe));let we=-te-3.2,qe=vn("planks",lf(12614206,3,2));qe.userData.onImage=()=>qe.repeat.set(4,.5),qe.repeat.set(4,1);let Ve=m(16777215,{map:qe,roughness:.5,clearcoat:.3});for(let ae of[-1,1]){let Pe=ae*(l*.5+.6),le=l-s-2.4;for(let st=0;st<3;st++){let Ot=new ge(new Xt(le,.7+st*.7,1.3,2,.15),Ve);Ot.position.set(Pe,(.7+st*.7)/2,we-st*1.3),n.add(p(Ot))}c.add(Pe,we-1.2,(l-s-2.4)/2+.8,3,.45);let Ke=new ge(new Xt(le+.2,.5,.12,2,.05),m(r[ae<0?0:1].color));Ke.position.set(Pe,.32,we+.7),n.add(Ke)}let tt=[15216942,3046378,16764960,3915338,11558128,16743096,16751150,3526856];for(let ae of[-1,1])for(let Pe=0;Pe<3;Pe++){let le=l-s-3.4,Ke=o?5:7;for(let st=0;st<Ke;st++){let Ot=ae*(l*.5+.6)-le/2+le*(st+.5)/Ke+(u()-.5)*.5;T.push({x:Ot,y:.7+Pe*.7,z:we-Pe*1.3,s:.47+u()*.13,col:tt[u()*tt.length|0],ph:u()*6,jump:0,team:ae<0?0:1})}}let Oe=new xn(z,new kn({shininess:20,specular:2105384}),T.length),ht=new xn(z,new Lt({color:16777215}),T.length*2),at=new xn(z,new Lt({color:1711930}),T.length*2),bt=new xn(z,new kn({shininess:20,specular:2105384}),T.length*2),H=new Ee,We=new Ee(12897502);T.forEach((ae,Pe)=>{H.setHex(ae.col);{let le=H.r*.3+H.g*.59+H.b*.11;H.lerp(new Ee(le,le,le),.4).multiply(We)}Oe.setColorAt(Pe,H),bt.setColorAt(Pe*2,H),bt.setColorAt(Pe*2+1,H)}),Oe.castShadow=!0,bt.castShadow=!0;for(let ae of[Oe,ht,at,bt])ae.frustumCulled=!1,n.add(ae);f.push(ue);let _e=document.createElement("canvas");_e.width=1024,_e.height=192;{let ae=_e.getContext("2d"),Pe=ae.createLinearGradient(0,0,0,192);Pe.addColorStop(0,"#ff5a5f"),Pe.addColorStop(1,"#d63048"),ae.fillStyle=Pe,km(ae,6,6,1012,180,60),ae.fill(),ae.lineWidth=10,ae.strokeStyle="#ffffff",km(ae,18,18,988,156,50),ae.stroke();let le=116;ae.textAlign="center",ae.textBaseline="middle";do ae.font=`bold ${le}px Fredoka, "Trebuchet MS", sans-serif`,le-=4;while(ae.measureText("SNOWBOUND SIEGE").width>900&&le>40);ae.lineWidth=16,ae.strokeStyle="#1b1440",ae.strokeText("SNOWBOUND SIEGE",512,102),ae.fillStyle="#ffe066",ae.fillText("SNOWBOUND SIEGE",512,102)}let Ye=new nn(_e);Ye.colorSpace=At,Ye.anisotropy=4;let Xe=new ge(new Dn(11.2,2.1),new Lt({map:Ye,transparent:!0}));Xe.position.set(0,5.1,A),n.add(Xe),S.push(Xe);for(let ae of[-1,1]){let Pe=new ge(new hn(.4,.5,6.2,16),L[ae<0?0:1]);Pe.position.set(ae*6.2,3.1,A),n.add(p(Pe));let le=new ge(new vi(.75,1.4,16),m(r[ae<0?0:1].color));le.position.set(ae*6.2,6.85,A),n.add(le);let Ke=new ge(new Ft(.3,14,10),g.gold);Ke.position.set(ae*6.2,7.65,A),n.add(Ke),S.push(Pe,le,Ke)}}let k=new Mt;k.position.set(-l-8.5,0,-h-9),k.rotation.y=.35,n.add(k);let P=vn("cabin",Sm(10115886));P.repeat.set(2,1.4);let b=new ge(new Xt(7,4,5.5,2,.2),new Jt({map:P}));b.position.y=2,k.add(b);let E=vn("roof",Em(12597547));E.repeat.set(3,1.5);for(let N of[-1,1]){let te=new ge(new Xt(7.8,.35,3.6,2,.12),m(16777215,{map:E,roughness:.45,clearcoat:.3}));te.position.set(0,4.85,N*1.45),te.rotation.x=N*.62,k.add(te);let be=new ge(new Xt(7.9,.3,3.4,2,.14),g.snow);be.position.set(0,5.1,N*1.35),be.rotation.x=N*.62,k.add(be)}let B=new ge(new Xt(.9,2.4,.9,2,.1),v(16777215,{map:vn("rock",Hr(11037274))}));B.position.set(2.2,5.6,-.8),k.add(B);let j=new Lt({color:16765562});for(let N of[-1.9,1.9]){let te=new ge(new Xt(1.2,1.1,.2,2,.08),j);te.position.set(N,2.3,2.78),k.add(te);let be=new ge(new Xt(1.45,1.35,.15,2,.06),g.woodDark);be.position.set(N,2.3,2.72),k.add(be)}let Z=new ge(new Xt(1.2,2.2,.2,2,.1),m(5208634,{roughness:.5}));Z.position.set(0,1.1,2.8),k.add(Z);let ne=new ge(z,m(16751150));ne.scale.setScalar(.42),ne.position.set(-1.9,2.1,2.95),k.add(ne);let x=new ge(z,m(16751150));x.scale.setScalar(.14),k.add(x);for(let N of[-1,1]){let te=new ge(z,g.navy);te.scale.set(.06,.09,.04),te.position.set(-1.9+N*.14,2.2,3.33),k.add(te)}f.push((N,te)=>{x.position.set(-1.35+Math.sin(te*6)*.12,2.55+Math.abs(Math.sin(te*6))*.1,3)}),p(k);{let N=new D;k.getWorldPosition(N),c.add(N.x,N.z,5.2,4.4,.45,.03,-.35)}let U=pb("rgba(255,255,255,0.95)","rgba(255,255,255,0)"),R=[];for(let N=0;N<9;N++){let te=new Ds(new ns({map:U,transparent:!0,depthWrite:!1,opacity:.6,color:15660031}));n.add(te),R.push({sp:te,t:N/9})}let I=new D;if(k.updateMatrixWorld(!0),B.getWorldPosition(I),f.push(N=>{for(let te of R)te.t=(te.t+N*.18)%1,te.sp.position.set(I.x+te.t*2.5+Math.sin(te.t*9)*.3,I.y+1.2+te.t*6,I.z+te.t*.6),te.sp.scale.setScalar(.8+te.t*2.6),te.sp.material.opacity=.65*(1-te.t)}),s>0){let N=-h-1.3,te=s*2+2.6,be=lf(11037242,6,31);be.center.set(.5,.5),be.rotation=Math.PI/2,be.repeat.set(1,2);let Ne=new ge(new Xt(te,.2,2.4,2,.06),new Jt({map:be}));Ne.position.set(0,.42,N),n.add(p(Ne));for(let F of[-1,1]){let lt=new ge(new Xt(te+.2,.3,.22,2,.06),g.woodDark);lt.position.set(0,.28,N+F*1.15),n.add(p(lt));let et=new ge(new Xt(te-.3,.12,.42,2,.06),g.snow);et.position.set(0,.56,N+F*.95),n.add(et);let Se=[];for(let Re of[-1,1]){let Ze=Re*(te/2-.15),Ge=new ge(new hn(.1,.12,1.3,10),g.wood);Ge.position.set(Ze,1,N+F*1.12),n.add(p(Ge));let L=new ge(new Ft(.16,12,8),g.snow);L.position.set(Ze,1.68,N+F*1.12),n.add(L),Se.push([Ze,N+F*1.12])}rope(Se[0],Se[1],1.5,.2,g.rope,.045)}c.add(0,N,te/2+.3,1.6,.4,.06)}function Q(N,te,be,Ne=1){let F=new Mt;F.position.set(N,0,te),F.scale.setScalar(Ne);let lt=new ge(z,g.snow);lt.scale.setScalar(.95),lt.position.y=.85,F.add(lt);let et=new ge(z,g.snow);et.scale.setScalar(.68),et.position.y=2.15,F.add(et);let Se=new ge(z,g.snow);Se.scale.setScalar(.48),Se.position.y=3.1,F.add(Se);let Re=new ge(new vi(.09,.5,10),m(16747039));Re.rotation.x=Math.PI/2,Re.position.set(0,3.1,.65),F.add(Re);for(let G of[-1,1]){let ce=new ge(z,g.navy);ce.scale.setScalar(.07),ce.position.set(G*.17,3.25,.42),F.add(ce)}let Ze=new ge(new hn(.34,.36,.6,16),m(1711930));Ze.position.y=3.75,F.add(Ze);let Ge=new ge(new hn(.55,.55,.07,18),m(1711930));Ge.position.y=3.47,F.add(Ge);let L=new ge(new hn(.355,.365,.14,16),m(r[be].color));L.position.y=3.58,F.add(L);let _=new ge(new as(.5,.12,10,24),m(r[be].color,{roughness:.6,clearcoat:.1}));return _.rotation.x=Math.PI/2,_.position.y=2.7,F.add(_),n.add(p(F)),c.add(N,te,1.4*Ne,1.4*Ne,.4),F}Q(l+5.5,-h-4.5,1,1.05),Q(-l-5,h-2,0,.9),Q(l+6.5,h-4,1,.85);let ee=m(16769126);[[-9.6,A+.8,15216942,1.1],[-10.7,A+1.6,3915338,.8],[9.6,A+.8,3046378,1.1],[10.8,A+1.5,11558128,.85]].forEach(([N,te,be,Ne])=>{let F=new Mt;F.position.set(N,Ne/2,te),F.rotation.y=u()*.8,F.add(new ge(new Xt(Ne,Ne,Ne,2,.08),m(be)));let lt=new ge(new Fn(Ne*1.02,Ne*1.02,Ne*.18),ee);F.add(lt);let et=new ge(new Fn(Ne*.18,Ne*1.02,Ne*1.02),ee);F.add(et);let Se=new ge(new as(Ne*.16,Ne*.06,8,16),ee);Se.position.y=Ne*.55,F.add(Se),n.add(p(F)),c.add(N,te,Ne*.9,Ne*.9,.35)});let J=gb(),me=[];for(let N=0;N<16;N++){let te=N/16*Math.PI*2+u()*.3,be=200+u()*60,Ne=new Ds(new ns({map:J,transparent:!0,depthWrite:!1,fog:!1,opacity:.95}));Ne.position.set(Math.cos(te)*be,45+u()*55,Math.sin(te)*be-40),Ne.scale.set(70+u()*50,30+u()*15,1),e.add(Ne),me.push(Ne)}let xe=(N,te,be,Ne,F,lt,et)=>{N.repeat.x=F,N.userData.onImage=Re=>{N.repeat.x=Math.max(1,Math.round(Math.PI*2*te/(be*(Re.width/Re.height))))},vn(et,N);let Se=new ge(new hn(te,te,be,96,1,!0),new Lt({map:N,transparent:!0,alphaTest:.02,side:Qt,fog:!1,depthWrite:!1}));return Se.position.set(0,Ne+be/2,-20),Se.renderOrder=lt,e.add(Se),Se};xe(Lm(),300,95,-10,3,-3,"mountains"),xe(Dm(),165,26,-3,6,-2,"forest");{let N=new nn(document.createElement("canvas"));N.colorSpace=At,N.wrapS=pn;let te=new ge(new hn(390,390,330,64,1,!0),new Lt({map:N,side:Qt,fog:!1,depthWrite:!1}));te.position.set(0,120,-20),te.renderOrder=-4,te.visible=!1,e.add(te),N.userData.onImage=()=>{te.visible=!0;for(let be of me)be.visible=!1},vn("sky",N)}let K=o?120:260,re=new Float32Array(K*3),de=new Float32Array(K);for(let N=0;N<K;N++){let te=N<K*.35,be=te?(u()-.5)*s*1.8:(u()-.5)*(l*2+6),Ne=(u()-.5)*(h*2+4);re[N*3]=be,re[N*3+1]=te?.06:.05+a(be,Ne),re[N*3+2]=Ne,de[N]=u()*20}let ye=new wt;ye.setAttribute("position",new tn(re,3)),ye.setAttribute("phase",new tn(de,1));let Me=new Wt({transparent:!0,depthWrite:!1,blending:yi,uniforms:{time:{value:0},map:{value:mb()},scale:{value:300}},vertexShader:"attribute float phase; uniform float time; uniform float scale; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); float tw = pow(max(0.0, sin(time * 1.7 + phase * 3.1)), 6.0); vA = tw; gl_PointSize = scale * (0.25 + tw * 0.6) / -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D map; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vec3(1.0, 0.98, 0.9) * t.a * vA, t.a * vA); }"}),pe=new Pr(ye,Me);return pe.frustumCulled=!1,n.add(pe),f.push((N,te)=>{Me.uniforms.time.value=te}),{update(N,te){for(let be of f)be(N,te)},cheer(N){y=1.2;for(let te of T)(N==null||te.team===N)&&(te.jump=Math.max(te.jump,.6+u()*.4))},setGameView(N){for(let te of S)te.visible=!N},setPixelScale(N){Me.uniforms.scale.value=N*.8}}}function km(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function pb(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,n),s.addColorStop(1,e),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new nn(t);return r.colorSpace=At,r}function mb(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,10);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.fillStyle="rgba(255,255,255,0.9)",e.beginPath(),e.moveTo(32,2),e.lineTo(35,29),e.lineTo(62,32),e.lineTo(35,35),e.lineTo(32,62),e.lineTo(29,35),e.lineTo(2,32),e.lineTo(29,29),e.closePath(),e.fill(),new nn(n)}function gb(){let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=[[70,80,40],[115,60,50],[165,72,42],[200,86,30],[45,92,26],[135,92,40]];for(let[s,r,o]of t){let a=e.createRadialGradient(s,r-o*.3,o*.2,s,r,o);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.8,"rgba(236,244,255,0.95)"),a.addColorStop(1,"rgba(220,232,250,0)"),e.fillStyle=a,e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}let i=new nn(n);return i.colorSpace=At,i}function xb(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var it={ctx:null,master:null,sfxBus:null,musicBus:null,muted:!1,musicOn:!1,musicTimer:null,step:0,nextT:0};function Nm(){try{if(!it.ctx){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;it.ctx=new n,it.master=it.ctx.createGain(),it.master.gain.value=it.muted?0:.6,it.master.connect(it.ctx.destination),it.sfxBus=it.ctx.createGain(),it.sfxBus.gain.value=.9,it.sfxBus.connect(it.master),it.musicBus=it.ctx.createGain(),it.musicBus.gain.value=.22,it.musicBus.connect(it.master)}it.ctx.state==="suspended"&&it.ctx.resume()}catch{}}function Fm(n){it.muted=n,it.master&&(it.master.gain.value=n?0:.6)}function Oc(){return it.muted}function gt(n,e,{type:t="square",vol:i=.2,slide:s=0,delay:r=0,attack:o=.005,bus:a}={}){let c=it.ctx;if(!c)return;let l=c.currentTime+r,h=c.createOscillator(),u=c.createGain();h.type=t,h.frequency.setValueAtTime(n,l),s&&h.frequency.exponentialRampToValueAtTime(Math.max(20,n+s),l+e),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(i,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+e),h.connect(u),u.connect(a||it.sfxBus),h.start(l),h.stop(l+e+.05)}var Fc=null;function Cn(n,{vol:e=.3,delay:t=0,filter:i=1200,type:s="lowpass",q:r=.7,bus:o}={}){let a=it.ctx;if(!a)return;if(!Fc){Fc=a.createBuffer(1,a.sampleRate,a.sampleRate);let f=Fc.getChannelData(0);for(let d=0;d<f.length;d++)f[d]=Math.random()*2-1}let c=a.currentTime+t,l=a.createBufferSource(),h=a.createGain(),u=a.createBiquadFilter();u.type=s,u.frequency.value=i,u.Q.value=r,l.buffer=Fc,h.gain.setValueAtTime(e,c),h.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(u),u.connect(h),h.connect(o||it.sfxBus),l.start(c,Math.random()*.5),l.stop(c+n+.05)}function xt(n,e=1){if(!(!it.ctx||it.muted))try{switch(n){case"throw":Cn(.18,{vol:.18*e,filter:2500,type:"bandpass",q:1.2}),gt(500,.12,{type:"sine",slide:300,vol:.06});break;case"lob":Cn(.3,{vol:.15,filter:1500,type:"bandpass"}),gt(300,.3,{type:"sine",slide:400,vol:.08});break;case"kick":gt(90,.25,{type:"sine",slide:-40,vol:.4}),Cn(.25,{vol:.25,filter:600});break;case"splat":Cn(.16,{vol:.3*e,filter:1800}),gt(220,.08,{type:"triangle",slide:-120,vol:.08});break;case"hit":Cn(.14,{vol:.35,filter:2600}),gt(880,.12,{type:"square",slide:-500,vol:.12}),gt(1320,.08,{type:"sine",vol:.08,delay:.05});break;case"freeze":gt(1800,.25,{type:"sine",slide:600,vol:.06}),gt(2400,.2,{type:"sine",vol:.05,delay:.06});break;case"snowman":Cn(.4,{vol:.4,filter:900}),gt(160,.3,{type:"triangle",slide:-80,vol:.2});break;case"brick":Cn(.35,{vol:.45,filter:700}),gt(120,.2,{type:"square",slide:-60,vol:.12});break;case"build":gt(300,.08,{type:"triangle",vol:.18}),gt(450,.1,{type:"triangle",vol:.18,delay:.07}),Cn(.15,{vol:.2,filter:1e3,delay:.02});break;case"crumble":Cn(.4,{vol:.25,filter:900});break;case"crack":gt(2200,.05,{type:"square",vol:.12}),gt(1500,.06,{type:"square",vol:.1,delay:.06}),gt(2600,.05,{type:"square",vol:.1,delay:.13}),Cn(.3,{vol:.2,filter:4e3,type:"highpass",delay:.05});break;case"dunk":Cn(.6,{vol:.45,filter:1200}),gt(300,.4,{type:"sine",slide:-220,vol:.2});break;case"dodge":Cn(.15,{vol:.12,filter:3e3,type:"highpass"});break;case"flag":[0,1,2].forEach(t=>gt(988*Math.pow(1.26,t),.35,{type:"triangle",vol:.18,delay:t*.08})),gt(196,.5,{type:"sine",vol:.3});break;case"shield":gt(1400,.25,{type:"sine",slide:-300,vol:.12}),Cn(.12,{vol:.1,filter:5e3,type:"highpass"});break;case"shieldDown":[880,660,440,330].forEach((t,i)=>gt(t,.18,{type:"sine",vol:.15,delay:i*.07})),Cn(.5,{vol:.3,filter:4e3,type:"highpass"});break;case"thunk":gt(260,.1,{type:"triangle",vol:.15});break;case"grow":gt(400+e*400,.05,{type:"sine",vol:.04});break;case"tick":gt(1200,.04,{type:"square",vol:.06});break;case"beep":gt(660,.14,{type:"square",vol:.12});break;case"go":gt(1320,.4,{type:"square",vol:.12}),gt(660,.4,{type:"square",vol:.08});break;case"select":gt(520,.06,{vol:.1}),gt(780,.08,{vol:.1,delay:.05});break;case"back":gt(400,.08,{vol:.1,slide:-150});break;case"join":[523,784].forEach((t,i)=>gt(t,.12,{type:"triangle",vol:.16,delay:i*.08}));break;case"sun":[523,659,784,1047,1319].forEach((t,i)=>gt(t,.3,{type:"sine",vol:.1,delay:i*.06}));break;case"finish":[784,988,1175,1568].forEach((t,i)=>gt(t,i===3?.6:.14,{type:"square",vol:.12,delay:i*.12}));break;case"win":[523,659,784,1047,784,1047].forEach((t,i)=>gt(t,i===5?.7:.16,{type:"square",vol:.11,delay:i*.13}));break;case"cheer":for(let t=0;t<10;t++)Cn(.25,{vol:.08,filter:1500+Math.random()*2e3,type:"bandpass",q:3,delay:t*.06});break;default:gt(440,.08,{vol:.08})}}catch{}}var yb=[0,2,4,7,9],vb=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],_b=[12,-1,16,14,12,-1,9,11,12,-1,14,16,19,16,14,-1],Mb=[16,-1,14,12,9,-1,12,14,16,-1,19,21,19,16,14,12],Uo=n=>440*Math.pow(2,(n-69)/12);function bb(){let n=it.ctx;if(!n||!it.musicOn)return;let e=60/132/2;for(;it.nextT<n.currentTime+.25;){let t=it.step%64,i=Math.floor(t/16),s=t%16,r=vb[i],o=48+r[0],a=it.nextT-n.currentTime;s%4===0&&gt(Uo(o-12),e*1.6,{type:"triangle",vol:.35,delay:a,bus:it.musicBus}),s%4===2&&gt(Uo(o-5),e*.9,{type:"triangle",vol:.2,delay:a,bus:it.musicBus}),s%2===1&&r.forEach(l=>gt(Uo(60+l),e*.5,{type:"square",vol:.025,delay:a,bus:it.musicBus})),s%4===2&&Cn(.05,{vol:.05,filter:7e3,type:"highpass",delay:a,bus:it.musicBus});let c=(Math.floor(it.step/64)%2?Mb:_b)[s];c>=0&&(gt(Uo(72+c),e*1.4,{type:"sine",vol:.12,delay:a,bus:it.musicBus}),gt(Uo(84+c),e*.6,{type:"sine",vol:.03,delay:a,bus:it.musicBus})),it.step++,it.nextT+=e}}function Om(){!it.ctx||it.musicOn||(it.musicOn=!0,it.step=0,it.nextT=it.ctx.currentTime+.1,it.musicBus.gain.cancelScheduledValues(it.ctx.currentTime),it.musicBus.gain.setValueAtTime(.22,it.ctx.currentTime),it.musicTimer=setInterval(bb,60))}var Ct=[{name:"Blizzards",color:3107839,css:"#2f6bff",dark:"#1b3fb0"},{name:"Sunbursts",color:16747038,css:"#ff8a1e",dark:"#d9530f"}],ko=1.9,Bc={key:+(new URLSearchParams(location.search).get("key")||2.8),hemi:+(new URLSearchParams(location.search).get("hemi")||1.2)},An={x:-36,z:-2},Yn=(n,e,t)=>n+(e-n)*t,Sb=(n,e,t)=>{let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t},Bm=+(new URLSearchParams(location.search).get("pitch")||.26),Fs=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1e3;function Vm(n,e){let t=new tc({canvas:n,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,Fs?1.5:2)),t.shadowMap.enabled=!0,t.shadowMap.type=Mu,t.toneMapping=xi,t.toneMappingExposure=1,t.outputColorSpace=At;let i=new Ls,r=new Rr(t).fromScene(wb(),.02).texture,o=(M,O=.7)=>M.traverse(q=>{q.isMesh&&q.material&&q.material.isMeshStandardMaterial&&(q.material.envMap=r,q.material.envMapIntensity=O,q.material.needsUpdate=!0)});i.fog=new nc(13362687,85,210);let a=new wn(+(new URLSearchParams(location.search).get("fov")||44),1,.1,900),c=Mm(t,i,a,{enabled:!/[?&]post=0/.test(location.search)});c.set({bloom:0,bloomRadius:.4,bloomThreshold:.95,saturation:1.05,contrast:1.04,shadowTint:[0,0,0],vignette:0});let l=ym(i),h={top:{value:new Ee(3112934)},mid:{value:new Ee(8174837)},bot:{value:new Ee(12444927)}},u=new ge(new Ft(420,32,16),new Wt({side:Qt,depthWrite:!1,fog:!1,uniforms:h,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.7, h)) : mix(bot, mid, smoothstep(-0.05, 0.12, h)); gl_FragColor = vec4(c, 1.0); }"}));i.add(u);let f=new mc(11587839,14998768,Bc.hemi);i.add(f);let d=new To(16774368,Bc.key);d.position.set(-18,34,20),d.castShadow=!0,d.shadow.mapSize.set(Fs?1024:2048,Fs?1024:2048),Object.assign(d.shadow.camera,{left:-32,right:32,top:26,bottom:-24,near:5,far:100}),d.shadow.bias=-5e-4,d.shadow.normalBias=.02,d.shadow.radius=3,i.add(d);let m=new To(13625087,0);m.position.set(8,20,-30),i.add(m);let v=new Ds(new ns({map:Hm("#fff7d6","#ffc96b"),transparent:!0,depthWrite:!1,fog:!1,opacity:0}));v.position.set(-60,75,-160),v.scale.setScalar(70),i.add(v);let g=vn("snow",Ab()),p={snow:new Jt({color:16777215,map:g,vertexColors:!0}),berm:new Jt({color:new Ee(1.3,1.3,1.3),map:(()=>{let M=g.clone();return M.repeat.set(.45,.5),M.needsUpdate=!0,M.userData={onImage:()=>{M.repeat.set(.9,1),p.berm.color.setRGB(1.58,1.48,1.3)}},vn("snow",M)})(),vertexColors:!0}),bank:new Jt({color:15331580}),rock:new Jt({color:new Ee(1.2,1.2,1.2),vertexColors:!0,map:vn("rock",Hr(9343910))}),brick:new Jt({color:16777215,map:(()=>{let M=vn("fortbricks",Tm());return M.userData.onImage=()=>{M.wrapS=M.wrapT=pn,M.repeat.set(.34,.24),M.offset.set(.31,.51)},M})()}),ball:new Jt({color:14871031,map:Rm()}),trunk:new Jt({color:16777215,map:vn("bark",Cm())}),pine:[3,6].map(M=>new Jt({color:16777215,map:wm(M),alphaTest:.5,alphaToCoverage:!0,side:an})),ice:new kn({color:13822200,map:(()=>{let M=vn("ice",Cb());return M.userData.onImage=()=>M.repeat.set(1,11),M})(),shininess:40,specular:3820122}),water:new kn({color:2913481,shininess:60,specular:4478310}),bed:new Jt({color:1855386}),gold:new kn({color:16763955,shininess:60,specular:8939042}),wood:new Jt({color:16777215,map:vn("post",Io(10118200,5))}),mountain:new Un({color:8361929,roughness:1,flatShading:!0}),mountainSnow:new Un({color:16120319,roughness:.9,flatShading:!0})},T=Ct.map(M=>new kn({color:M.color,shininess:28,specular:3158072})),S=new Mt;i.add(S);let y=_t.hx+4,z=_t.hz+5,A=new Ee(14477562),k=new Ee(11124972),P=new Ee(9414876),b=new Ee(16774118),E=new Ee(13031154),B=new Ee(16775148),j=new Ee;function Z(M,O){let q=Math.abs(M)/_t.hx,w=Math.abs(O)/_t.hz,W=Math.min(1,Math.max(0,Math.max(q,w)-.55)/.6),V=Math.abs(M)<=_t.hx+1&&Math.abs(O)<=_t.hz+1;if(j.setHex(15922943).lerp(A,Math.min(1,W*1.6)).lerp(k,Math.max(0,W-.45)/.55),V||j.setHex(15134459),j.lerp(B,Math.min(1,Tt(M,O)/(wi[0].h+wi[1].h))*.45),Math.abs(M)<Ut.x0+Ut.fade)for(let Ce of[eo]){let ve=Math.abs(O-Gi(M,Ce));ve<Ut.half+.6&&j.lerp(P,Math.min(1,(Ut.half+.6-ve)/1.4)*.5*Math.min(1,(Ut.x0+Ut.fade-Math.abs(M))/Ut.fade))}let fe=Math.sin(M*.55+1.3)*Math.cos(O*.6-.7)+.5*Math.sin(M*.23-O*.31);fe>.35?j.lerp(b,Math.min(1,(fe-.3)*1.4)*.9):fe<-.4&&j.lerp(E,Math.min(1,(-fe-.4)*1.4)*.75);let Te=(Math.sin(M*.7+O*.3)+Math.sin(O*.9-M*.4))*.012;return[j.r+Te,j.g+Te,j.b+Te]}function ne(M,O){let q=Math.min(1,Math.max(0,(Ut.ice+.3-Math.abs(M))/.3));if(q<=0)return 0;let w=0;for(let W of[eo]){let V=Math.abs(O-Gi(M,W));w=Math.max(w,Math.min(1,Math.max(0,(Ut.flat+.1-V)/.15)))}return .6*w*q}function x(M,O,q,w,W,V=p.snow,fe=!1,Te=0){let Ce=new Dn(M,O,q,w);Ce.rotateX(-Math.PI/2),Ce.translate(0,0,Te);let ve=Ce.attributes.position,Be=Ce.attributes.uv,ze=[];for(let ft=0;ft<ve.count;ft++){let ui=ve.getX(ft),Zs=ve.getZ(ft);ve.setY(ft,W(ui,Zs)),Be.setXY(ft,ui/5,-Zs/5)}Ce.computeVertexNormals();let ct=Ce.attributes.normal,ut=new D(-.45,.75,.48).normalize(),yt=new Ee(10466532);for(let ft=0;ft<ve.count;ft++){let[ui,Zs,hl]=Z(ve.getX(ft),ve.getZ(ft)),Ti=ct.getX(ft)*ut.x+ct.getY(ft)*ut.y+ct.getZ(ft)*ut.z,vs=Math.min(1,Math.max(0,(.9-Ti)*2.2));j.setRGB(ui,Zs,hl).lerp(yt,vs*.85),ze.push(j.r,j.g,j.b)}if(Ce.setAttribute("color",new nt(ze,3)),!fe){let ft=new ge(Ce,V);return ft.receiveShadow=!0,S.add(ft),ft}let Pt=Ce.toNonIndexed(),He=Pt.attributes.position.array,rt=Pt.attributes.color.array,mt=Pt.attributes.uv.array,Fe=Pt.attributes.normal.array,St=He.length/9,vt={p:[[],[]],c:[[],[]],u:[[],[]],n:[[],[]]};for(let ft=0;ft<St;ft++){let ui=(Fe[ft*9+1]+Fe[ft*9+4]+Fe[ft*9+7])/3,Zs=Math.abs(Fe[ft*9]+Fe[ft*9+3]+Fe[ft*9+6]),hl=Math.abs(Fe[ft*9+2]+Fe[ft*9+5]+Fe[ft*9+8]),Ti=ui<.6?1:0;for(let vs=0;vs<3;vs++){let Zn=ft*9+vs*3,vd=He[Zn],_d=He[Zn+1],Md=He[Zn+2];vt.p[Ti].push(vd,_d,Md),vt.n[Ti].push(Fe[Zn],Fe[Zn+1],Fe[Zn+2]),Ti?(vt.u[Ti].push((Zs>hl?Md:vd)/3.2,_d/3.2),vt.c[Ti].push(rt[Zn]*.5+.5,rt[Zn+1]*.5+.5,rt[Zn+2]*.5+.5)):(vt.u[Ti].push(mt[ft*6+vs*2],mt[ft*6+vs*2+1]),vt.c[Ti].push(rt[Zn],rt[Zn+1],rt[Zn+2]))}}let Kt=new wt,Sn=ft=>new nt([...vt[ft][0],...vt[ft][1]],ft==="u"?2:3);Kt.setAttribute("position",Sn("p")),Kt.setAttribute("normal",Sn("n")),Kt.setAttribute("uv",Sn("u")),Kt.setAttribute("color",Sn("c"));let ii=vt.p[0].length/3;Kt.addGroup(0,ii,0),Kt.addGroup(ii,vt.p[1].length/3,1);let $n=new ge(Kt,[V,p.rock]);return $n.receiveShadow=!0,S.add($n),$n}g.userData.onImage=()=>{g.repeat.set(.45,.45),p.snow.color.setRGB(1.6,1.5,1.3)};let U=p.snow.clone();U.map=vn("trampled",g.clone()),U.map.repeat.set(1,1),U.map.needsUpdate=!0,U.map.userData={onImage:()=>U.color.setRGB(1.75,1.62,1.4)};let R=16;x(360,260,220,170,(M,O)=>Math.abs(M)<y-1.6&&O>-z+1.6&&O<z+R-1.6?-2.5:je(M,O)),x(y*2,z*2,Math.round(y*8),Math.round(z*8),(M,O)=>Tt(M,O)-ne(M,O),U,!0),x(y*2,R,Math.round(y*2),R*2,je,U,!1,z+R/2),g.repeat.set(1,1);function I(M,O,q,w,W,V){let fe=Math.ceil((q-O)/.25),Te=[],Ce=[],ve=[];for(let ze=0;ze<=fe;ze++){let ct=O+(q-O)*ze/fe,ut=Gi(ct,M),yt=Tt(ct,ut)+W;for(let Pt=0;Pt<=4;Pt++){let He=Pt/4;Te.push(ct,yt,ut+(He-.5)*2*w),Ce.push(He,V(ct))}}for(let ze=0;ze<fe;ze++)for(let ct=0;ct<4;ct++){let ut=ze*5+ct,yt=ut+5;ve.push(ut,ut+1,yt,yt,ut+1,yt+1)}let Be=new wt;return Be.setAttribute("position",new nt(Te,3)),Be.setAttribute("uv",new nt(Ce,2)),Be.setIndex(ve),Be.computeVertexNormals(),Be}let Q=Rb(),ee=[];for(let M of[eo])for(let O=0;O<3;O++){let q=-Ut.ice+Qr*O,w=q+Qr,W=(q+w)/2,V=Gi(W,M),fe=Tt(W,V),Te=new ge(I(M,q+.02,w-.02,Ut.flat+.12,.035,ze=>-(ze+Ut.ice)/24),p.ice);Te.receiveShadow=!0,S.add(Te);let Ce=new ge(I(M,q,w,Ut.flat+.05,-.3,ze=>ze/8),p.water);S.add(Ce);let ve=new ge(I(M,q+.1,w-.1,Ut.flat,.05,ze=>(ze-q)/Qr),new Lt({map:Q,transparent:!0,opacity:0,depthWrite:!1}));S.add(ve);let Be=new Mt;Be.visible=!1,Be.position.set(W,fe,V),S.add(Be);for(let ze=0;ze<5;ze++){let ct=new ge(new hn(.35+Math.random()*.3,.35,.12,5),p.ice),ut=(Math.random()-.5)*6;ct.position.set(ut,-.28,Gi(W+ut,M)-V+(Math.random()-.5)*.8),ct.rotation.y=Math.random()*6,ct.userData.phase=Math.random()*6,Be.add(ct)}ee.push({m:Te,crack:ve,shards:Be,x:W,y:fe,z:V,state:0})}let J=new Mt;J.position.set(jt.x,Tt(jt.x,jt.z)-.05,jt.z),S.add(J);let me=[],xe,K=0,re=0;{let M=new hn(.11,.14,3.3,8);for(let[fe,Te]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]]){let Ce=new ge(M,p.wood);Ce.position.set(fe,1.65,Te),Ce.rotation.set(-Te*.05,0,fe*.05),J.add(Ce)}for(let fe of[-1,1]){let Te=new ge(new Fn(1.9,.18,.18),p.wood);Te.position.set(0,3.2,fe*.8),J.add(Te)}let O=new Jt({color:12075823}),q=new ge(new vi(1.6,1.1,4),O);q.position.y=3.85,q.rotation.y=Math.PI/4,J.add(q);let w=new ge(new vi(1.45,.75,4),p.bank);w.position.y=4.12,w.rotation.y=Math.PI/4,J.add(w);let W=new Mt;W.position.y=3.15,J.add(W);let V=[[0,-.95],[.55,-.95],[.5,-.8],[.36,-.45],[.3,-.1],[.18,0],[0,.02]].map(([fe,Te])=>new Ie(fe,Te));xe=new ge(new rs(V,20),new kn({color:14263361,shininess:50,specular:6706466,side:an})),W.add(xe),J.userData.pivot=W,J.traverse(fe=>{fe.isMesh&&(fe.castShadow=!0,fe.material=fe.material.clone(),me.push(fe.material))})}let de=(()=>{let M=wi[1],O=M.rx*.78,q=M.rz*.72,w=new Us(1,48,0,Math.PI*2);w.rotateX(-Math.PI/2);let W=w.attributes.position;for(let fe=0;fe<W.count;fe++){let Te=W.getX(fe),Ce=W.getZ(fe),ve=Math.hypot(Te,Ce),Be=M.cx+Te*O,ze=M.cz+Ce*q;W.setXYZ(fe,Be,Tt(Be,ze)+.02+(1-ve*ve)*(.3+.08*Math.sin(Be*2.1)*Math.cos(ze*2.7)),ze)}w.computeVertexNormals();let V=new ge(w,new Jt({color:16777215,transparent:!0,opacity:0}));return V.visible=!1,V.receiveShadow=!0,S.add(V),V})();{let M=_t.hx+1.1,O=-_t.hz-1.1,q=_t.hz+1.2;[[[-M-1,O],[0,O]],[[0,O],[M+1,O]],[[-M-1,q],[0,q]],[[0,q],[M+1,q]],[[-M,O-1],[-M,q+1]],[[M,O-1],[M,q+1]]].forEach(([W,V],fe)=>{let Te=new ge(Im(W,V,{r:1.05,flat:.62,seed:fe+1,wobble:.22}),p.berm);Te.castShadow=!0,Te.receiveShadow=!0,S.add(Te)})}let ye=new vi(1,1,18,3,!0);{let M=ye.attributes.uv;for(let O=0;O<M.count;O++)M.setX(O,M.getX(O)*2)}let Me=new hn(.22,.3,1.2,10),pe=0;function N(M,O,q=1){let w=new Mt;w.position.set(M,0,O),w.scale.setScalar(q);let W=new ge(Me,p.trunk);W.position.y=.6,w.add(W);let V=p.pine[pe++%2];return[[1.8,1.95,1.55],[1.45,1.7,2.6],[1.06,1.5,3.5],[.66,1.2,4.3]].forEach(([fe,Te,Ce],ve)=>{let Be=new ge(ye,V);Be.scale.set(fe,Te,fe),Be.position.y=Ce,Be.rotation.y=ve*.7,w.add(Be)}),w.traverse(fe=>{fe.isMesh&&(fe.castShadow=!0,fe.receiveShadow=!0)}),w}function te(M){let O=new Mt;O.position.set(M.x,0,M.z);let q=new uc(1,1),w=q.attributes.position;for(let Te=0;Te<w.count;Te++){let Ce=w.getX(Te),ve=w.getY(Te),Be=w.getZ(Te),ze=1+.12*Math.sin(Ce*5+Be*3)*Math.cos(ve*4);w.setXYZ(Te,Ce*ze,ve*ze,Be*ze)}q.computeVertexNormals();let W=[];for(let Te=0;Te<w.count;Te++)W.push(1,1,1);q.setAttribute("color",new nt(W,3));let V=new ge(q,p.rock);V.scale.set(M.r*1.25,M.h*.75,M.r*1.1),V.position.y=M.h*.42,V.rotation.y=M.x,O.add(V);let fe=new ge(new Ft(1,16,8,0,Math.PI*2,0,Math.PI/2),p.bank);return fe.scale.set(M.r*1.05,M.h*.22,M.r*.95),fe.position.y=M.h*.86,O.add(fe),O.traverse(Te=>{Te.isMesh&&(Te.castShadow=!0,Te.receiveShadow=!0)}),O}let be=Ks.map(M=>{let O=M.rock?te(M):N(M.x,M.z,.82),q=[];return O.position.y=Tt(M.x,M.z),O.traverse(w=>{w.isMesh&&(w.material=w.material.clone(),q.push(w.material))}),S.add(O),{t:M,mats:q,k:1}});be.push({t:{x:jt.x,z:jt.z},mats:me,k:1});let Ne=Gr(7);for(let M=0;M<(Fs?70:110);M++){let O,q;do O=(Ne()-.5)*150,q=-85+Ne()*115;while(Math.abs(O)<_t.hx+13&&q>-_t.hz-15||Math.abs(O)<aa+3||Math.hypot(O-An.x,q-An.z)<13&&q>An.z-9||Math.abs(O-An.x)<9&&q>An.z||Math.abs(O)<9&&q>-_t.hz-20);let w=N(O,q,1.2+Ne()*1.6);w.position.y=je(O,q)-.2,w.rotation.y=Ne()*6,S.add(w),w.traverse(W=>{W.isMesh&&(W.castShadow=!1)})}{let M=Gr(77);for(let O=0;O<(Fs?18:30);O++){let q=M()<.5?-1:1,w=q*(2.5+M()*30),W=-24.5-M()*9;if(Math.abs(w)<9.5&&W>-27.5||Math.abs(w)<aa+2)continue;let V=N(w,W,.9+M()*.6);V.position.y=je(w,W)-.2,V.rotation.y=M()*6,S.add(V),V.traverse(fe=>{fe.isMesh&&(fe.castShadow=!1)})}}let F=Am(S);for(let M of Ks)F.add(M.x,M.z,2,2,.5);let lt=zm(S,i,{ARENA:_t,CREEK_HALF:aa,TEAMS:Ct,isMobile:Fs,groundY:je,ao:F,wild:!0}),et=new Xt(1.5,.98,1.05,3,.2),Se=new Xt(1.5,.16,1.1,2,.075),Re=[0,1].map(M=>{let O=$t[M],q=new Mt;S.add(q);let w=new ge(new Us(6.2,48,-Math.PI/2*(M===0?1:-1),Math.PI),new Jt({color:M===0?12110079:16764840,transparent:!0,opacity:.35,depthWrite:!1}));w.rotation.x=-Math.PI/2,w.position.set(O.flag.x,.02,O.flag.z),q.add(w);let W=new ge(new os(6.05,6.25,48,1,-Math.PI/2*(M===0?1:-1),Math.PI),new Lt({color:Ct[M].color,transparent:!0,opacity:.55,depthWrite:!1}));W.rotation.x=-Math.PI/2,W.position.set(O.flag.x,.025,O.flag.z),q.add(W);let V=new ge(new Ft(1.4,24,12,0,Math.PI*2,0,Math.PI/2),p.bank);V.scale.y=.35,V.position.set(O.flag.x,0,O.flag.z),V.receiveShadow=!0,q.add(V);let fe=new Xt(1.62,.16,1.16,2,.06);for(let mt of O.slots){let Fe=new ge(fe,T[M]);Fe.position.set(mt.x,.07,mt.z),Fe.rotation.y=mt.rot,Fe.receiveShadow=!0,q.add(Fe)}let Te=O.flag.x,Ce=O.flag.z;for(let mt of O.slots){let Fe=mt.x-Te,St=mt.z-Ce,vt=Math.hypot(Fe,St),Kt=Fe/vt,Sn=St/vt;F.add(mt.x+Kt*.4,mt.z+Sn*.4,1.35,1.35,.42,.03)}F.add(Te,Ce,2,2,.3);{let mt=Gr(60+M),Fe=[];for(let Sn=0;Sn<=24;Sn++){let ii=(-66+132*Sn/24)*Math.PI/180,ft=-(M===0?-1:1)*Math.cos(ii),ui=Math.sin(ii);Fe.push([Te+ft*5.05,Ce+ui*5.05,.5+mt()*.25,ii])}let St=new ge(new Ft(1,16,10),p.bank),vt=new xn(St.geometry,p.bank,Fe.length),Kt=new Gt;Fe.forEach(([Sn,ii,$n,ft],ui)=>{Kt.position.set(Sn,0,ii),Kt.rotation.set(0,-ft*(M===0?-1:1),0),Kt.scale.set($n*.9,$n*.55,$n*1.5),Kt.updateMatrix(),vt.setMatrixAt(ui,Kt.matrix)}),vt.receiveShadow=!0,q.add(vt)}let ve=O.slots.map(mt=>[0,1].map(Fe=>{let St=new ge(et,p.brick);St.position.set(mt.x,.62+Fe*.98,mt.z),St.rotation.y=mt.rot+(Fe?.04:-.03),St.castShadow=!0,St.receiveShadow=!0,q.add(St);let vt=new ge(Se,p.bank);return vt.position.y=.47,vt.receiveShadow=!0,St.add(vt),{m:St,shown:1,scale:1}})),Be=new Mt;Be.position.set(O.flag.x,.45,O.flag.z),Be.scale.setScalar(1.45),q.add(Be);let ze=new ge(new hn(.08,.1,3.8,12),p.wood);ze.position.y=1.9,ze.castShadow=!0,Be.add(ze);let ct=new ge(new Ft(.18,16,10),p.gold);ct.position.y=3.85,Be.add(ct);let ut=new Dn(1.7,1.05,14,6),yt=new ge(ut,new Jt({color:Ct[M].color,side:an}));yt.position.set(.86,3.2,0),yt.castShadow=!0,Be.add(yt),M===1&&(Be.rotation.y=Math.PI);let Pt=new ge(new Us(.26,20),new Lt({color:16777215,side:an}));Pt.position.set(.86,3.2,.02),Be.add(Pt);let He=ut.attributes.position.array.slice(),rt=new ge(new Ft(3.3,40,24),Tb(Ct[M].color));return rt.position.set(O.flag.x,2.9,O.flag.z),S.add(rt),{g:q,bricks:ve,flagG:Be,cloth:yt,clothBase:He,shield:rt,shieldK:1,flash:0,fall:0,wobble:0}}),Ze=Fs?220:380,Ge=new wt,L=new Float32Array(Ze*3),_=new Float32Array(Ze);for(let M=0;M<Ze;M++)L[M*3]=(Math.random()-.5)*60,L[M*3+1]=Math.random()*22,L[M*3+2]=(Math.random()-.5)*44,_[M]=.6+Math.random()*.8;Ge.setAttribute("position",new tn(L,3));let G=new bo({size:.34,map:Hm("#ffffff","rgba(255,255,255,0)"),transparent:!0,depthWrite:!1,opacity:.9}),ce=new Pr(Ge,G);ce.frustumCulled=!1,i.add(ce);let he=new Ft(1,32,20);{let M=he.attributes.position;for(let O=0;O<M.count;O++){let q=M.getX(O),w=M.getY(O),W=M.getZ(O),V=1+.08*Math.sin(q*4.1+w*2.3)*Math.cos(W*3.7-w*1.9)+.035*Math.sin(q*9+W*7+w*5);M.setXYZ(O,q*V,w*V,W*V)}he.computeVertexNormals()}let oe=new Us(1,24),Ue=new Lt({color:3821452,transparent:!0,opacity:.4,depthWrite:!1}),ke=new os(.75,1,32),Le=[],ot=new Map,we=0,qe=new Set,Ve=0,tt=0,Oe="orbit",ht=0,at=new D(0,30,30),bt=new D,H=null;function We(M){let O=of(M.char,{teamColor:Ct[M.team].color});O.root.scale.setScalar(ko),o(O.root,.6),S.add(O.root);let q=new ge(he,p.ball.clone());q.castShadow=!0,q.visible=!1,S.add(q);let w=new ge(oe,Ue);w.rotation.x=-Math.PI/2,w.visible=!1,S.add(w);let W=new ge(new os(.8,.88,40),new Lt({color:Ct[M.team].color,transparent:!0,opacity:.85,depthWrite:!1}));W.scale.setScalar(ko),S.add(W);let V=new ge(new Xt(1.6,1.8,1.6,3,.25),new ks({color:12578559,roughness:.05,clearcoat:1,transparent:!0,opacity:.55,depthWrite:!1}));V.position.y=.9,V.visible=!1,O.root.add(V);let fe=new Mt;fe.visible=!1,O.root.add(fe);let Te=new ge(he,p.ball);Te.scale.setScalar(.78),Te.position.y=.7,Te.castShadow=!0,fe.add(Te);let Ce=new ge(he,p.ball);Ce.scale.setScalar(.52),Ce.position.y=1.72,Ce.castShadow=!0,fe.add(Ce);let ve=new ge(new vi(.08,.4,10),new ks({color:16747039,clearcoat:1,roughness:.3}));ve.rotation.x=Math.PI/2,ve.position.set(0,1.72,.65),fe.add(ve);for(let ct of[-1,1]){let ut=new ge(new Ft(.06,10,8),new Lt({color:1380394}));ut.position.set(ct*.17,1.86,.45),fe.add(ut);let yt=new ge(new hn(.03,.04,.8,6),p.trunk);yt.rotation.z=ct*1,yt.position.set(ct*.95,1.1,0),fe.add(yt)}let Be=new ge(new as(.45,.1,10,24),T[M.team]);Be.rotation.x=Math.PI/2,Be.position.y=1.35,fe.add(Be);let ze=document.createElement("div");return ze.className="ptag",e.appendChild(ze),{cr:O,carry:q,carrySh:w,ring:W,cube:V,snowman:fe,label:ze,x:M.x,z:M.z,face:M.face,roll:new Kn,lastCarry:0,dunkY:0,prevStun:0,team:M.team,char:M.char,cubeK:0,smK:0}}function ue(){for(let M of Le)S.remove(M.cr.root),S.remove(M.carry),S.remove(M.carrySh),S.remove(M.ring),M.label.remove();Le.length=0;for(let M of ot.values())S.remove(M.m),S.remove(M.sh),M.mk&&S.remove(M.mk);ot.clear()}function _e(){ue(),we=0,Ve=0,tt=0,l.clear();for(let M of Re)M.fall=0,M.flagG.rotation.z=0,M.shieldK=1,M.bricks.forEach(O=>O.forEach(q=>{q.shown=1,q.scale=1,q.m.visible=!0,q.m.scale.setScalar(1)}));for(let M of ee)M.state=0}function Ye(M,O){let q=M.x!=null&&M.z!=null?Tt(M.x,M.z):0;switch(M.type){case"throw":{xt(M.kind==="medium"?"lob":"throw");let w=Le[M.p];w&&(w.throwAnim=0);break}case"kick":{xt("kick"),Ve=Math.max(Ve,.15);let w=Le[M.p];w&&(w.throwAnim=0,w.cr.squash(.4));break}case"splat":{let w=M.kind==="medium";xt("splat",w?1.2:.8),l.burst(M.x,Math.max(.2,M.y),M.z,{n:w?22:12,color:[16777215,15398143,14216447],speed:w?6:4,up:w?6:4,size:w?.16:.11}),M.ground&&l.ring(M.x,M.z,{size:w?1.6:.9,life:.3,y:M.y+.06}),M.ground&&w&&l.burst(M.x,M.y+.1,M.z,{n:10,color:16777215,speed:7,up:1.5,size:.2,spread:1.3});break}case"hitPlayer":{xt("hit"),xt(M.kind==="large"?"snowman":"freeze"),Ve=Math.max(Ve,M.kind==="large"?.45:.25),l.sparkle(M.x,q+1.2,M.z,{n:14,color:11462911,speed:5}),l.sparkle(M.x,q+1.6,M.z,{n:7,color:16774048,speed:2.5,size:1.1,life:.5}),l.ring(M.x,M.z,{size:2.6,life:.55,y:q+.08}),l.burst(M.x,q+1,M.z,{n:16,color:[16777215,13496063],speed:5,up:5,size:.13});let w=Le[M.p];w&&(w.cr.squash(.6),w.flash=1),lt.cheer(Le[M.by]?Le[M.by].team:null);break}case"flagHit":{xt("flag"),xt("cheer"),Ve=Math.max(Ve,.7),lt.cheer(1-M.team);let w=$t[M.team].flag;Re[M.team].wobble=1,l.sparkle(w.x,3.2,w.z,{n:30,color:16769126,speed:7,size:.7}),l.burst(w.x,3,w.z,{n:20,color:[Ct[M.team].color,16777215],speed:6,up:6,size:.14});break}case"shieldHit":{xt("shield"),Re[M.team].flash=1;break}case"shieldDown":{xt("shieldDown"),Ve=Math.max(Ve,.4);let w=$t[M.team].flag;l.sparkle(w.x,1.6,w.z,{n:36,color:Ct[M.team].color,speed:8,size:.6});break}case"shieldUp":{xt("build"),Re[M.team].flash=1;break}case"thunk":xt("thunk");break;case"brick":{xt("brick"),Ve=Math.max(Ve,.4);let w=$t[M.team].slots[M.slot],W=Math.hypot(M.vx,M.vz)||1;l.burst(w.x,.5+M.h,w.z,{n:26,color:[16777215,15660543,13952767],speed:6,up:6,size:.22,sizeVar:.8,dir:[M.vx/W*4,M.vz/W*4],life:1.1});break}case"build":{xt("build");let w=$t[M.team].slots[M.slot];l.burst(w.x,M.h,w.z,{n:14,color:16777215,speed:3,up:3,size:.14}),l.sparkle(w.x,M.h,w.z,{n:8,color:Ct[M.team].color,speed:3,size:.45});let W=Re[M.team].bricks[M.slot][M.h-1];W&&(W.scale=.2);break}case"crumble":{xt("crumble"),l.burst(M.x,q+M.r,M.z,{n:Math.round(16+M.r*14),color:[16777215,15398143],speed:5,up:5,size:.12+M.r*.12,sizeVar:.9,life:1});break}case"crack":{xt("crack"),Ve=Math.max(Ve,.25);break}case"iceFix":{let w=ee[M.seg];w&&l.sparkle(w.x,w.y+.2,w.z,{n:10,color:12579071,speed:3});break}case"bell":{xt("sun"),xt("cheer"),K=1,Ve=Math.max(Ve,.3);let w=Tt(jt.x,jt.z);l.burst(jt.x,w+4,jt.z,{n:40,color:[16777215,15398143],speed:7,up:4,size:.18,life:1.4}),l.sparkle(jt.x,w+3,jt.z,{n:16,color:16769126,speed:5,size:.6});break}case"dunk":{xt("dunk"),Ve=Math.max(Ve,.35),l.burst(M.x,q,M.z,{n:30,color:[6272255,11132159,16777215],speed:4,up:9,size:.14,life:1.1});break}case"respawn":{let w=Le[M.p],W=O&&O.players[M.p];w&&W&&(w.x=W.x,w.z=W.z,l.burst(W.x,Tt(W.x,W.z)+.5,W.z,{n:14,color:16777215,speed:3,up:5}));break}case"dodge":{xt("dodge");let w=Le[M.p];w&&w.cr.squash(.35);break}case"drop":l.burst(M.x,q+.4,M.z,{n:12,color:16777215,speed:3,up:3,size:.12});break;case"sun":xt("sun");break;case"over":xt("finish");break;default:break}}let Xe=new D,ae=new Kn,Pe=new D,le=0;function Ke(M,O,q={}){if(le+=O,M&&M.events)for(let w of M.events)w.id>we&&(we=w.id,q.silentEvents||Ye(w,M));M&&st(M,O),Xs(O,M),ia(O,M),l.update(O,a),lt.update(O,le),c.render(),M&&Y(M)}function st(M,O){(Le.length!==M.players.length||M.players.some((w,W)=>Le[W].char!==w.char||Le[W].team!==w.team))&&(ue(),M.players.forEach(w=>Le.push(We(w)))),M.players.forEach((w,W)=>{let V=Le[W],fe=Math.min(1,O*20);Math.hypot(w.x-V.x,w.z-V.z)>4?(V.x=w.x,V.z=w.z):(V.x=Yn(V.x,w.x,fe),V.z=Yn(V.z,w.z,fe)),V.face=Sb(V.face,w.face,Math.min(1,O*18));let Te=V.cr.root,Ce=Math.hypot(w.vx,w.vz);Te.position.set(V.x,0,V.z);let ve=(Math.PI/2-V.face)%(Math.PI*2);ve>Math.PI&&(ve-=Math.PI*2),ve<-Math.PI&&(ve+=Math.PI*2);let Be=Math.abs(ve)>Math.PI/2?.79:.52;Te.rotation.y=Math.PI/2-(V.face+Math.max(-Be,Math.min(Be,ve*.5)));let ze=w.stun>0&&w.stunKind===1,ct=w.stun>0&&w.stunKind===2,ut=w.stun>0&&w.stunKind===3;V.cubeK=Yn(V.cubeK,ze?1:0,Math.min(1,O*14)),V.cube.visible=V.cubeK>.02,V.cube.scale.setScalar(.6+V.cubeK*.4),V.cube.rotation.z=ze?Math.sin(le*40)*.02:0,V.smK=Yn(V.smK,ct?1:0,Math.min(1,O*12)),V.snowman.visible=V.smK>.02,V.snowman.scale.setScalar(.3+V.smK*.7),V.cr.body.visible=!(ct&&V.smK>.6),V.dunkY=Yn(V.dunkY,ut?-1.05:0,Math.min(1,O*(ut?6:10)));let yt=Tt(V.x,V.z);Te.position.y=yt+V.dunkY+(ut?Math.sin(le*5)*.06:0),bn(V.ring,V.x,V.z,.05),Te.visible=!(w.safe>0&&Math.floor(le*16)%2===0),V.ring.visible=!ut;let Pt="idle",He=0,rt;w.carry&&(Pt="push"),w.throwT<.3&&!w.carry&&(Pt="throw",He=w.throwT/.3),M.over&&un().cheer!=null&&(Pt=un().cheer.has(w.team)?"cheer":"sad"),w.dodge>0&&(rt=.5);let mt="normal";w.stun>0?mt=ct?"dizzy":"hurt":w.carry>=Vt.largeAt?mt="effort":M.over&&M.winner===w.team?mt="happy":M.over&&M.winner>=0&&(mt="sad"),V.cr.setExpression(mt),V.flash=Math.max(0,(V.flash||0)-O*10);for(let Fe of V.cr.materials)Fe.emissive.setScalar(V.flash*.9);if(V.cr.animate(O,w.stun>0?0:Ce,{handPose:Pt,handT:He,lean:rt,squash:w.dodge>0?.25:0}),w.carry>0){let Fe=w.carry;V.carry.visible=!0;let St=Math.cos(V.face),vt=Math.sin(V.face),Kt=V.x+St*(.5*ko+Fe),Sn=V.z+vt*(.5*ko+Fe);V.carry.position.set(Kt,Tt(Kt,Sn)+Fe,Sn),V.carry.scale.setScalar(Fe),V.carrySh.visible=!0,bn(V.carrySh,Kt,Sn,.04),V.carrySh.scale.setScalar(Fe*1.05),Ce>.1&&(Pe.set(w.vz,0,-w.vx).normalize(),ae.setFromAxisAngle(Pe,Ce*O/Fe),V.roll.premultiply(ae)),V.carry.quaternion.copy(V.roll);let ii=V.carry.material,$n=Fe>=Vt.largeAt?2:Fe>=Vt.mediumAt?1:0;ii.emissive.setHex($n===2?16757575:$n===1?7321599:0),ii.emissiveIntensity=$n?.18+Math.sin(le*8)*.06:0,qe.has(W)&&(V.lastCarry<Vt.mediumAt&&Fe>=Vt.mediumAt&&(xt("grow",.5),l.sparkle(V.carry.position.x,Fe*2,V.carry.position.z,{n:6,color:10473727,size:.4})),V.lastCarry<Vt.largeAt&&Fe>=Vt.largeAt&&(xt("grow",1),l.sparkle(V.carry.position.x,Fe*2,V.carry.position.z,{n:10,color:16763243,size:.5}))),Ce>1&&Math.random()<O*12&&l.burst(V.carry.position.x,V.carry.position.y-Fe+.1,V.carry.position.z,{n:1,color:16777215,speed:1,up:1.5,size:.08})}else V.carry.visible=!1,V.carrySh.visible=!1;V.lastCarry=w.carry});let q=new Set;for(let w of M.balls){q.add(w.id);let W=ot.get(w.id);if(!W){let Te=new ge(he,p.ball);Te.castShadow=!0,S.add(Te);let Ce=new ge(oe,Ue);Ce.rotation.x=-Math.PI/2,Ce.position.y=.025,S.add(Ce);let ve=null;w.kind==="medium"&&w.tx!=null&&(ve=new ge(ke,new Lt({color:Ct[w.team].color,transparent:!0,opacity:.7,depthWrite:!1})),bn(ve,w.tx,w.tz,.06),S.add(ve)),W={m:Te,sh:Ce,mk:ve,x:w.x,y:w.y,z:w.z,q:new Kn},ot.set(w.id,W)}W.x=w.x,W.y=w.y,W.z=w.z,w.kind!=="large"&&w.y>.3&&Math.random()<O*45&&l.sparkle(w.x,w.y,w.z,{n:1,color:Ct[w.team]?Ct[w.team].color:16777215,speed:.3,life:.28,size:w.kind==="medium"?.7:.45});let V=Tt(w.x,w.z);if(W.m.position.set(w.x,Math.max(V+w.r,w.y),w.z),W.m.scale.setScalar(w.r),w.kind==="large"){let Te=Math.hypot(w.vx,w.vz);Te>.1&&(Pe.set(w.vz,0,-w.vx).normalize(),ae.setFromAxisAngle(Pe,Te*O/w.r),W.q.premultiply(ae),W.m.quaternion.copy(W.q)),Math.random()<O*25&&l.burst(w.x-w.vx*.05,V+.1,w.z-w.vz*.05,{n:1,color:16777215,speed:1.5,up:2,size:.12})}let fe=Math.max(0,w.y-w.r-V);if(bn(W.sh,w.x,w.z,.04),W.sh.scale.setScalar(w.r*(1.1+fe*.08)),W.sh.material=Ue,W.mk){let Te=.9+Math.sin(le*14)*.1;W.mk.scale.setScalar(Te)}}for(let[w,W]of ot)q.has(w)||(S.remove(W.m),S.remove(W.sh),W.mk&&S.remove(W.mk),ot.delete(w));for(let w=0;w<2;w++){let W=Re[w];W.bricks.forEach((Ce,ve)=>Ce.forEach((Be,ze)=>{let ct=M.slots[w][ve]>ze?1:0;ct&&!Be.shown&&(Be.shown=1,Be.scale>.9&&(Be.scale=.2)),!ct&&Be.shown&&(Be.shown=0),Be.scale=Yn(Be.scale,Be.shown?1:0,Math.min(1,O*(Be.shown?10:30))),Be.m.visible=Be.scale>.03;let ut=Be.shown?1+Math.sin(Math.min(1,Be.scale)*Math.PI)*.15*(1-Be.scale):Be.scale;Be.m.scale.setScalar(Math.max(.01,ut))}));let V=M.teams[w];W.shieldK=Yn(W.shieldK,V.shield&&V.flagHp>0?1:0,Math.min(1,O*6)),W.flash=Math.max(0,W.flash-O*3),W.shield.visible=W.shieldK>.02,W.shield.scale.setScalar(.4+W.shieldK*.6+W.flash*.06),W.shield.material.uniforms.k.value=W.shieldK,W.shield.material.uniforms.flash.value=W.flash,W.shield.material.uniforms.time.value=le;let fe=W.cloth.geometry.attributes.position;for(let Ce=0;Ce<fe.count;Ce++){let ve=W.clothBase[Ce*3],Be=W.clothBase[Ce*3+1],ze=(ve+.85)/1.7;fe.setZ(Ce,Math.sin(le*6-ve*3+Be)*.18*ze),fe.setY(Ce,Be-ze*ze*.08)}fe.needsUpdate=!0,W.cloth.geometry.computeVertexNormals(),W.wobble=Math.max(0,W.wobble-O*1.5);let Te=V.flagHp<=0;W.fall=Yn(W.fall,Te?1:0,Math.min(1,O*3)),W.flagG.rotation.z=1*(Math.sin(le*25)*.12*W.wobble)+W.fall*1.35,W.flagG.rotation.x=W.fall*.25}for(let w=0;w<Js;w++){let W=ee[w],V=M.ice[w],fe=V>0&&V<4.2,Te=V>=4.2,Ce=fe&&V<.8;W.crack.material.opacity=Te?.9:Ce?.4:0,W.m.visible=!fe||Ce,W.m.scale.y=Ce?.3+(.8-V):1,W.m.position.x=Te?Math.sin(le*50)*.03:0,fe&&!W.wasBroken&&l.burst(W.x,W.y,W.z,{n:24,color:[12578559,16777215,8177919],speed:4,up:6,size:.18,life:1}),W.wasBroken=fe,W.shards.visible=fe&&!Ce,W.shards.visible&&W.shards.children.forEach(ve=>{ve.position.y=-.3+Math.sin(le*2+ve.userData.phase)*.05,ve.rotation.y+=O*.3})}tt=Yn(tt,M.sun?1:0,Math.min(1,O*.8)),K=Math.max(0,K-O*.35),J.userData.pivot.rotation.z=Math.sin(le*9)*.55*K,re=Yn(re,M.powder>.4?1:0,Math.min(1,O*(M.powder>.4?3:1.2))),de.visible=re>.02,de.material.opacity=Math.min(1,re*1.4),de.scale.y=.3+re*.7}let Ot=new D(0,0,1),Yt=new D;function bn(M,O,q,w){let[W,V]=to(O,q);Yt.set(-W,1,-V).normalize(),M.position.set(O+Yt.x*w,Tt(O,q)+Yt.y*w,q+Yt.z*w),M.quaternion.setFromUnitVectors(Ot,Yt)}let rn=null;function un(){return{cheer:rn}}let xs=new Ee,ys=new Ee,Hi=new Ee(16769200),na=new Ee(16770760);function Xs(M,O){d.color.setHex(16774368).lerp(Hi,tt),d.intensity=Yn(Bc.key,Bc.key*1.2,tt),f.color.setHex(11062527).lerp(na,tt*.5),h.top.value.copy(xs.setHex(3112934).lerp(new Ee(2788592),tt)),h.mid.value.copy(ys.setHex(8174837).lerp(new Ee(10475263),tt)),v.material.opacity=tt,G.opacity=.9*(1-tt*.85);let q=Ge.attributes.position.array;for(let w=0;w<Ze;w++)q[w*3+1]-=_[w]*1.6*M,q[w*3]+=Math.sin(le*.7+w)*.4*M,q[w*3+1]<0&&(q[w*3+1]=21+Math.random()*2,q[w*3]=(Math.random()-.5)*60,q[w*3+2]=(Math.random()-.5)*44);Ge.attributes.position.needsUpdate=!0;for(let w of be){let W=!1;if(O&&Oe==="game")for(let fe of O.players){let Te=w.t.z-fe.z,Ce=Math.abs(w.t.x-fe.x);Te>0&&Te<4.5&&Ce<1.6+Te*.15&&(W=!0)}w.k=Yn(w.k,W?.35:1,Math.min(1,M*7));let V=w.k<.98;for(let fe of w.mats)fe.transparent!==V&&(fe.transparent=V,fe.depthWrite=!V,fe.needsUpdate=!0),fe.opacity=w.k}p.water.color.setHSL(.59,.62,.48+Math.sin(le*1.5)*.02)}function qs(M,O,q,w=0){let W=a.fov*Math.PI/180,V=2*Math.atan(Math.tan(W/2)*a.aspect),fe=M/Math.tan(V/2),Te=O/Math.tan(W/2-w)/Math.max(.5,Math.sin(q));return Math.max(fe,Te)}function ia(M,O){ht+=M,lt.setGameView(Oe==="game"&&!$s);let q,w;if(Oe==="game"){let V=+(new URLSearchParams(location.search).get("elev")||.34),fe=1/0,Te=-1/0,Ce=1/0,ve=-1/0,Be=(Fe,St)=>{fe=Math.min(fe,Fe),Te=Math.max(Te,Fe),Ce=Math.min(Ce,St),ve=Math.max(ve,St)};if(O&&!$s){for(let Fe of O.players)Fe.stunKind!==3&&Be(Fe.x,Fe.z);for(let Fe of O.balls)Fe.kind!=="small"&&Be(Fe.x,Fe.z)}isFinite(fe)||(fe=-_t.hx+2,Te=_t.hx-2,Ce=-_t.hz+2,ve=_t.hz-2),!$s&&isFinite(fe)&&(Be($t[0].flag.x,0),Be($t[1].flag.x,0));let ze=(Te-fe)/2+1.5,ct=(ve-Ce)/2+2.6,ut=(fe+Te)/2,yt=(Ce+ve)/2,Pt=Math.min(44,Math.max(19,qs(ze,ct,V,Math.max(0,V-Bm)*.8))),He=Pt*.48;ut=Math.max(-_t.hx-2+He,Math.min(_t.hx+2-He,ut)),He>_t.hx+2&&(ut=0),yt=Math.max(-_t.hz+3,Math.min(_t.hz-5,yt))-1.8,Vi=Vi?Yn(Vi,Pt,Math.min(1,M*1.5)):Pt;let rt=0,mt=0;if(O)for(let Fe of O.players)Fe.stunKind!==3&&(rt+=Tt(Fe.x,Fe.z),mt++);w=new D(ut,.8+(mt?rt/mt*.5:0),yt+.5),q=new D(w.x,w.y+Math.sin(V)*Vi,w.z+Math.cos(V)*Vi),w.y+=Vi*Math.tan(Math.max(0,V-Bm))}else if(Oe==="orbit"){let V=.35+Math.sin(ht*.05)*.9,fe=Math.min(62,qs(26,16,.6));w=new D(0,0,0),q=new D(Math.sin(V)*fe*.72,fe*.3,Math.cos(V)*fe*.72)}else if(Oe==="podium"){w=new D(An.x,1.1,An.z);let V=Math.max(10.5,qs(5.8,2.6,.25));q=new D(An.x+Math.sin(ht*.15)*2,2.9,An.z+V)}let W=Oe==="game"?Math.min(1,M*4):Math.min(1,M*2.5);Ys?(at.copy(q),bt.copy(w),Ys=!1):(at.lerp(q,W),bt.lerp(w,W)),a.position.copy(at),Ve=Math.max(0,Ve-M*1.8),Ve>0&&a.position.add(Xe.set((Math.random()-.5)*Ve,(Math.random()-.5)*Ve,(Math.random()-.5)*Ve*.5)),a.lookAt(bt)}let Ys=!0,Vi=0,$s=!1,C=new D;function Y(M){let O=t.domElement.clientWidth,q=t.domElement.clientHeight;M.players.forEach((w,W)=>{let V=Le[W];if(!V)return;let fe=Oe==="game"&&w.stunKind!==3&&!M.over;if(V.label.style.display=fe?"":"none",!fe)return;C.set(V.x,Tt(V.x,V.z)+1.75*ko+(w.stunKind===2?.5:0),V.z).project(a),V.label.style.transform=`translate(${(C.x+1)/2*O}px, ${(1-C.y)/2*q}px) translate(-50%, -100%)`;let Te=w.name||(w.isBot?"CPU":"P"+(W+1));V.label.textContent!==Te&&(V.label.textContent=Te),V.label.style.background=Ct[w.team].css,V.label.classList.toggle("local",qe.has(W)),V.label.classList.toggle("cpu",!!w.isBot)})}function ie(M){se();let O=new Mt;O.position.set(An.x,0,An.z),i.add(O);let q=M.winner,w=q>=0?Ct[q].color:10467042,W=q>=0?Ct[1-q].color:10467042,V=(He,rt,mt=!1)=>{let Fe=new ks({color:He,roughness:.35,clearcoat:1,clearcoatRoughness:.15,envMap:r,envMapIntensity:.5}),St=new ks({map:Pm(He,rt,mt),roughness:.35,clearcoat:1,clearcoatRoughness:.15,envMap:r,envMapIntensity:.4});return[Fe,Fe,Fe,Fe,St,Fe]},fe=new ge(new Xt(12.6,.3,3.4,2,.12),new Un({map:(()=>{let He=Hr(10134464);return He.repeat.set(6,.6),He})(),roughness:.9}));fe.position.set(0,.15,.1),O.add(fe);let Te=q>=0?4.6:9.6,Ce=new ge(new Xt(Te,1.6,2.4,3,.18),V(w,q>=0?"1":"=",q<0));Ce.position.set(0,.8+.3,0),O.add(Ce);let ve=[-4.3,4.3].map(He=>{let rt=new ge(new Xt(3.4,.7,2.2,3,.15),V(W,"2"));return rt.position.set(He,.35+.3,.2),O.add(rt),rt});for(let[He,rt,mt,Fe]of[[0,1.92,Te+.1,2.5],[-4.3,1.02,3.5,2.3],[4.3,1.02,3.5,2.3]]){let St=new ge(new Xt(mt,.18,Fe,2,.09),p.bank);St.position.set(He,rt,He?.2:0),O.add(St),He&&q<0&&(St.visible=!1)}O.traverse(He=>{He.isMesh&&(He.castShadow=!0,He.receiveShadow=!0)});let Be=[[0,0],[.42,0],[.42,.08],[.16,.16],[.1,.5],[.18,.62],[.5,.78],[.6,1.25],[.54,1.27],[.44,.86],[.12,.72],[0,.7]].map(([He,rt])=>new Ie(He,rt)),ze=new Mt;ze.add(new ge(new rs(Be,32),p.gold));for(let He of[-1,1]){let rt=new ge(new as(.22,.05,10,20,Math.PI*1.2),p.gold);rt.position.set(He*.6,1,0),rt.rotation.z=He>0?-Math.PI*.6:Math.PI*.4+Math.PI*.2,ze.add(rt)}ze.position.set(0,4.1,0),ze.scale.setScalar(1.1),O.add(ze),q<0&&(ze.visible=!1);let ct=[],ut=M.players.filter(He=>He.team===q),yt=M.players.filter(He=>He.team!==q),Pt=(He,rt,mt,Fe,St)=>{let vt=of(He.char,{teamColor:Ct[He.team].color});o(vt.root,.6),vt.root.position.set(rt,mt,Fe),vt.root.rotation.y=-rt*.04,O.add(vt.root),ct.push({c:vt,happy:St,p:He})};q>=0?(ut.forEach((He,rt)=>Pt(He,(rt-(ut.length-1)/2)*1.8,2,0,!0)),yt.forEach((He,rt)=>Pt(He,rt?4.3:-4.3,1.1,.2,!1))):(M.players.forEach((He,rt)=>Pt(He,(rt-1.5)*2.2,2,0,!0)),ve.forEach(He=>He.visible=!1)),H={g:O,crits:ct,star:ze,t:0,winner:q},rn=new Set(q>=0?[q]:[0,1]),Oe="podium",ht=0,Ys=!0}function se(){H&&(i.remove(H.g),H=null),rn=null}function $(M){if(H){H.t+=M,H.star.rotation.y+=M*1.5;for(let{c:O,happy:q}of H.crits){O.setExpression(q?"happy":"sad");let w=q?Math.abs(Math.sin(H.t*5+O.root.position.x))*.5:0;O.animate(M,0,{handPose:q?"cheer":"sad",hop:w})}H.winner>=0&&Math.random()<M*6&&l.burst(An.x+(Math.random()-.5)*10,8,An.z+(Math.random()-.5)*3,{n:6,color:[Ct[H.winner].color,16769126,16777215,16734858],speed:1.5,up:0,size:.13,grav:3,life:4,flat:!0})}}function De(){let M=window.innerWidth,O=window.innerHeight;t.setSize(M,O,!1),a.aspect=M/O,a.updateProjectionMatrix(),c.setSize(M,O),lt.setPixelScale(O*t.getPixelRatio())}window.addEventListener("resize",De),De();function Je(M,O,q){$(O),Ke(M,O,q)}return{frame:Je,reset:_e,showPodium:ie,hidePodium:se,renderer:t,scene:i,camera:a,setWide(M){$s=!!M},debug:()=>Le.map(M=>({vis:M.cr.root.visible,inScene:!!M.cr.root.parent,pos:M.cr.root.position.toArray().map(O=>+O.toFixed(2)),rot:+M.cr.root.rotation.y.toFixed(2),body:M.cr.body.visible,scale:M.cr.body.scale.toArray()})),setCamMode(M,O){M!==Oe&&(Oe=M,ht=0,O&&(Ys=!0))},setLocalSlots(M){qe=new Set(M)},setLastEvent(M){we=M},teams:Ct};function je(M,O){let q=Math.abs(M)-(_t.hx+12),w=Math.max(O-(_t.hz+34),-(O+_t.hz+15)),W=Math.max(q,w,0);return W<=0?Tt(M,O):Math.max(0,Math.min(1,W/25)*(2.5+Math.sin(M*.11)*2.2+Math.cos(O*.09+M*.05)*2.4+Math.sin(M*.31+O*.27)*.8))*Eb(M,O)}}function Eb(n,e){let t=n-An.x,i=Math.max(0,An.z-e-4),s=Math.hypot(t,i),r=Math.min(1,Math.max(0,(s-9)/10));return e>An.z+25?1:r}function Tb(n){return new Wt({transparent:!0,depthWrite:!1,blending:yi,side:an,uniforms:{color:{value:new Ee(n)},k:{value:1},flash:{value:0},time:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vP = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 color; uniform float k; uniform float flash; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){
        float f = pow(1.0 - abs(dot(vN, vV)), 2.2);
        vec2 h = vec2(atan(vP.z, vP.x) * 6.0, vP.y * 5.0);
        float hex = smoothstep(0.86, 0.98, abs(sin(h.x + time * 0.5)) * abs(sin(h.y - time)));
        float a = (f * 0.4 + hex * 0.04 + 0.01 + flash * 0.5) * k;
        if (vP.y < -2.2) a *= smoothstep(-3.0, -2.2, vP.y);
        gl_FragColor = vec4(mix(color, vec3(1.0), 0.35 + flash * 0.5) * a, a);
      }`})}function wb(){let n=new Ls,e=new ge(new Ft(10,32,16),new Wt({side:Qt,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 vP; void main(){ float h = vP.y; vec3 top = vec3(0.45,0.68,1.0); vec3 hor = vec3(0.95,0.97,1.0); vec3 bot = vec3(0.82,0.8,0.95); vec3 c = h > 0.0 ? mix(hor, top, pow(h, 0.6)) : mix(hor, bot, pow(-h, 0.5)); vec3 sd = normalize(vec3(-0.45, 0.75, 0.5)); float s = pow(max(0.0, dot(vP, sd)), 400.0) * 18.0 + pow(max(0.0, dot(vP, sd)), 12.0) * 0.6; gl_FragColor = vec4(c + vec3(1.0,0.96,0.88) * s, 1.0); }"}));return n.add(e),n}function Cb(){let n=document.createElement("canvas");n.width=128,n.height=512;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,"#2c74c9"),t.addColorStop(.13,"#3fa6e6"),t.addColorStop(.32,"#8ed9f7"),t.addColorStop(.68,"#8ed9f7"),t.addColorStop(.87,"#3fa6e6"),t.addColorStop(1,"#2c74c9"),e.fillStyle=t,e.fillRect(0,0,128,512);let i=Gr(5),s=o=>{for(let a of[-512,0,512])o(a)};for(let o=0;o<7;o++){let a=30+i()*68,c=i()*512,l=4+i()*4|0,h=[];for(let u=0;u<l;u++)h.push([a+(i()-.5)*40,c+(i()-.5)*70,8+i()*16]);s(u=>h.forEach(([f,d,m])=>{let v=e.createRadialGradient(f,d+u,0,f,d+u,m);v.addColorStop(0,"rgba(44,116,201,0.42)"),v.addColorStop(1,"rgba(44,116,201,0)"),e.fillStyle=v,e.fillRect(f-m,d+u-m,m*2,m*2)}))}e.lineCap="round";for(let o=0;o<4;o++){let a=25+i()*78,c=i()*512,l=60+i()*120,h=(i()-.5)*60,u=4+i()*9;s(f=>{e.strokeStyle=`rgba(233,252,255,${.62+i()*.15})`,e.lineWidth=u*1.3,e.beginPath(),e.moveTo(a,c+f),e.quadraticCurveTo(a+h*.3,c+f+l*.5,a+h,c+f+l),e.stroke(),e.strokeStyle="rgba(255,255,255,0.7)",e.lineWidth=Math.max(1.5,u*.25),e.beginPath(),e.moveTo(a+2,c+f+8),e.quadraticCurveTo(a+h*.3+2,c+f+l*.5,a+h*.8,c+f+l*.8),e.stroke()})}for(let o=0;o<30;o++){let a=20+i()*88,c=i()*512;e.fillStyle=`rgba(255,255,255,${.3+i()*.4})`,e.beginPath(),e.arc(a,c,.8+i()*1.8,0,6.3),e.fill()}let r=new nn(n);return r.colorSpace=At,r.wrapS=r.wrapT=pn,r.anisotropy=4,r}function Hm(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,n),s.addColorStop(.35,n),s.addColorStop(1,e==="rgba(255,255,255,0)"?e:"rgba(255,200,100,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new nn(t);return r.colorSpace=At,r}function Ab(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,256,256);let t=Gr(3);for(let s=0;s<18;s++){let r=t()*256,o=t()*256,a=30+t()*60,c=.22+t()*.2;for(let[l,h]of[[0,0],[256,0],[-256,0],[0,256],[0,-256],[256,256],[-256,-256],[256,-256],[-256,256]]){let u=e.createRadialGradient(r+l,o+h,0,r+l,o+h,a);u.addColorStop(0,`rgba(196,212,242,${c})`),u.addColorStop(1,"rgba(196,212,242,0)"),e.fillStyle=u,e.fillRect(r+l-a,o+h-a,a*2,a*2)}}for(let s=0;s<650;s++){let r=t()*256,o=t()*256,a=.5+t()*t()*2.2,c=t()<.3?1.8+t():1;e.fillStyle=t()<.8?`rgba(205,220,246,${.05+t()*.08})`:`rgba(255,255,255,${.35+t()*.4})`,e.beginPath(),e.ellipse(r,o,a*c,a,t()*3,0,6.283),e.fill()}let i=new nn(n);return i.wrapS=i.wrapT=pn,i.colorSpace=At,i.anisotropy=4,i}function Rb(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.strokeStyle="rgba(255,255,255,0.95)",e.lineCap="round";let t=Gr(11);for(let s=0;s<9;s++){let r=128,o=128,a=s/9*6.283+t()*.5;e.lineWidth=3.5,e.beginPath(),e.moveTo(r,o);for(let c=0;c<7;c++){let l=a+(t()-.5)*.9;r+=Math.cos(l)*18,o+=Math.sin(l)*18,e.lineTo(r,o),e.lineWidth=3.5-c*.4}e.stroke()}e.strokeStyle="rgba(40,110,170,0.6)",e.lineWidth=1.2;for(let s=0;s<4;s++)e.beginPath(),e.arc(128,128,30+s*26,t()*6,t()*6+1.5),e.stroke();let i=new nn(n);return i.colorSpace=At,i}function Gr(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var uf=[{id:"kb0",label:"WASD + Space / Shift",up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],a:["Space"],b:["ShiftLeft","KeyE"]},{id:"kb1",label:"Arrows + Enter / R-Shift",up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],a:["Enter","NumpadEnter"],b:["ShiftRight","Slash"]},{id:"kb2",label:"IJKL + U / O",up:["KeyI"],down:["KeyK"],left:["KeyJ"],right:["KeyL"],a:["KeyU"],b:["KeyO"]},{id:"kb3",label:"TFGH + R / Y",up:["KeyT"],down:["KeyG"],left:["KeyF"],right:["KeyH"],a:["KeyR"],b:["KeyY"]}],Hc=new Set,Pb=new Set(uf.flatMap(n=>[...n.up,...n.down,...n.left,...n.right,...n.a,...n.b])),Wm=()=>{let n=document.activeElement;return n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA")};window.addEventListener("keydown",n=>{Wm()||(Hc.add(n.code),Pb.has(n.code)&&!n.metaKey&&!n.ctrlKey&&n.preventDefault())});window.addEventListener("keyup",n=>Hc.delete(n.code));window.addEventListener("blur",()=>Hc.clear());var Wr=n=>n.some(e=>Hc.has(e));var Gm={};function ff(n){let e={x:0,y:0,a:!1,b:!1,start:!1};if(n.startsWith("kb")){if(Wm())return e;let t=uf[+n.slice(2)];e.x=(Wr(t.right)?1:0)-(Wr(t.left)?1:0),e.y=(Wr(t.down)?1:0)-(Wr(t.up)?1:0),e.x&&e.y&&(e.x*=Math.SQRT1_2,e.y*=Math.SQRT1_2),e.a=Wr(t.a),e.b=Wr(t.b)}else if(n.startsWith("pad")){let t=navigator.getGamepads?navigator.getGamepads():[],i=t&&t[+n.slice(3)];if(i){let s=i.axes[0]||0,r=i.axes[1]||0,o=Math.hypot(s,r);o<.22?(s=0,r=0):o>1&&(s/=o,r/=o);let a=c=>!!(i.buttons[c]&&i.buttons[c].pressed);a(12)&&(r=-1),a(13)&&(r=1),a(14)&&(s=-1),a(15)&&(s=1),e.x=s,e.y=r,e.a=a(0),e.b=a(1)||a(2),e.start=a(9)}}else n==="touch"&&(e.x=Rt.x,e.y=Rt.y,e.a=Rt.a,e.b=Rt.b);return e}function Vc(n){let e=ff(n),t=Gm[n]||(Gm[n]={ap:0,bp:0,pa:!1,pb:!1,ra:0,rb:0});return e.a&&!t.pa&&t.ap++,e.b&&!t.pb&&t.bp++,n==="touch"&&(Rt.tapA>t.ra&&(e.a&&!t.pa||(t.ap+=Rt.tapA-t.ra),t.ra=Rt.tapA),Rt.tapB>t.rb&&(e.b&&!t.pb||(t.bp+=Rt.tapB-t.rb),t.rb=Rt.tapB)),t.pa=e.a,t.pb=e.b,{x:e.x,y:e.y,a:e.a,b:e.b,ap:t.ap,bp:t.bp,start:e.start}}function Xr(){let n=["kb0","kb1","kb2","kb3"],e=navigator.getGamepads?navigator.getGamepads():[];for(let t=0;t<4;t++)e&&e[t]&&n.push("pad"+t);return Rt.enabled&&n.push("touch"),n}function Xm(n){return n.startsWith("kb")?uf[+n.slice(2)].label:n==="touch"?"Touch controls":"Gamepad "+(+n.slice(3)+1)}var hf={};function qm(){let n=[];for(let e of Xr()){let t=ff(e),i=hf[e]||{};t.a&&!i.a&&n.push({dev:e,btn:"a"}),t.b&&!i.b&&n.push({dev:e,btn:"b"}),t.start&&!i.start&&n.push({dev:e,btn:"start"}),hf[e]={a:t.a,b:t.b,start:t.start}}return n}function Ym(){for(let n of Xr()){let e=ff(n);hf[n]={a:e.a,b:e.b,start:e.start}}}var Rt={enabled:!1,visible:!1,x:0,y:0,a:!1,b:!1,tapA:0,tapB:0};function $m(n){let e="ontouchstart"in window||navigator.maxTouchPoints>0,t=/[?&]touch=1/.test(location.search);if(Rt.enabled=e||t,!Rt.enabled)return;let i=document.createElement("div");i.className="touchpad hidden",i.innerHTML=`<div class="stick-zone"><div class="stick-base"><div class="stick-knob"></div></div></div>
    <div class="btn-zone"><button class="tbtn tb-b" aria-label="B">B</button><button class="tbtn tb-a" aria-label="A">A</button></div>`,n.appendChild(i),Rt.el=i;let s=i.querySelector(".stick-zone"),r=i.querySelector(".stick-base"),o=i.querySelector(".stick-knob"),a=null,c=0,l=0,h=56;s.addEventListener("pointerdown",f=>{a=f.pointerId;try{s.setPointerCapture(a)}catch{}let d=s.getBoundingClientRect();c=f.clientX,l=f.clientY,r.style.left=c-d.left+"px",r.style.top=l-d.top+"px",r.classList.add("active"),f.preventDefault()}),s.addEventListener("pointermove",f=>{if(f.pointerId!==a)return;let d=f.clientX-c,m=f.clientY-l,v=Math.hypot(d,m);v>h&&(d*=h/v,m*=h/v),o.style.transform=`translate(${d}px, ${m}px)`;let g=Math.min(1,v/h);Rt.x=v>6?d/(Math.hypot(d,m)||1)*g:0,Rt.y=v>6?m/(Math.hypot(d,m)||1)*g:0});let u=f=>{f.pointerId===a&&(a=null,Rt.x=Rt.y=0,o.style.transform="",r.classList.remove("active"))};s.addEventListener("pointerup",u),s.addEventListener("pointercancel",u);for(let[f,d,m]of[[".tb-a","a","tapA"],[".tb-b","b","tapB"]]){let v=i.querySelector(f);v.addEventListener("pointerdown",p=>{Rt[d]=!0,Rt[m]++,v.classList.add("down");try{v.setPointerCapture(p.pointerId)}catch{}p.preventDefault(),navigator.vibrate&&navigator.vibrate(8)});let g=()=>{Rt[d]=!1,v.classList.remove("down")};v.addEventListener("pointerup",g),v.addEventListener("pointercancel",g)}}function Zm(n){Rt.el&&(Rt.visible=n,Rt.el.classList.toggle("hidden",!n))}var df=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Ib(e).buffer}};function Ib(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function gf(n){return new pf(n).unpack()}function xf(n){let e=new mf,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var pf=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},mf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new df,this._textEncoder=new TextEncoder}};var Km=!0,jm=!0;function qr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Mi(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){zo("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Qm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Km=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function e0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(jm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function zo(){if(typeof window=="object"){if(Km)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Yr(n,e){jm&&console.warn(n+" is deprecated, please use "+e+" instead.")}function t0(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(qr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(qr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(qr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=qr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Jm(n){return Object.prototype.toString.call(n)==="[object Object]"}function vf(n){return Jm(n)?Object.keys(n).reduce(function(e,t){let i=Jm(n[t]),s=i?vf(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function yf(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?yf(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{yf(n,n.get(s),t)})}))}function _f(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&yf(n,a,s)})}),s}var Xc={};sa(Xc,{fixNegotiationNeeded:()=>wf,shimAddTrackRemoveTrack:()=>Tf,shimAddTrackRemoveTrackWithNative:()=>i0,shimGetSendersWithDtmf:()=>Sf,shimGetUserMedia:()=>Gc,shimMediaStream:()=>Mf,shimOnTrack:()=>bf,shimPeerConnection:()=>Wc,shimSenderReceiverGetStats:()=>Ef});var n0=zo;function Gc(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(m=>m.kind==="videoinput");let d=f.find(m=>u.some(v=>m.label.toLowerCase().includes(v)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),n0("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return n0("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Mf(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function bf(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Mi(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Sf(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Ef(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>_f(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Mi(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>_f(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function i0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Tf(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return i0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[u.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new n.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];u=u.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let v=r(this,m);f[0].apply(null,[v])},m=>{f[1]&&f[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};n.RTCPeerConnection.prototype[l]=u[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>h.track===v)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Wc(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function wf(n,e){e.version>102||Mi(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var $c={};sa($c,{shimAddTransceiver:()=>Df,shimCreateAnswer:()=>zf,shimCreateOffer:()=>kf,shimGetDisplayMedia:()=>s0,shimGetParameters:()=>Uf,shimGetStats:()=>Af,shimGetUserMedia:()=>qc,shimOnTrack:()=>Cf,shimPeerConnection:()=>Yc,shimRTCDataChannel:()=>Lf,shimReceiverGetStats:()=>Pf,shimRemoveStream:()=>If,shimSenderGetStats:()=>Rf});function qc(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Yr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function s0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Cf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Yc(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function Af(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Rf(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Pf(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Mi(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function If(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Yr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Lf(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Df(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Uf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function kf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function zf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Zc={};sa(Zc,{shimAudioContext:()=>Wf,shimCallbacksAPI:()=>Of,shimConstraints:()=>r0,shimCreateOfferLegacy:()=>Gf,shimGetUserMedia:()=>Bf,shimLocalStreamsAPI:()=>Nf,shimRTCIceServerUrls:()=>Hf,shimRemoteStreamsAPI:()=>Ff,shimTrackEventTransceiver:()=>Vf});function Nf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Ff(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Of(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Bf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(r0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function r0(n){return n&&n.video!==void 0?Object.assign({},n,{video:vf(n.video)}):n}function Hf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Yr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Vf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Gf(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Wf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Yf={};sa(Yf,{removeExtmapAllowMixed:()=>jc,shimAddIceCandidateNullOrEmpty:()=>Bo,shimConnectionState:()=>Kc,shimMaxMessageSize:()=>Fo,shimParameterlessSetLocalDescription:()=>Ho,shimRTCIceCandidate:()=>No,shimRTCIceCandidateRelayProtocol:()=>Jc,shimSendThrowTypeError:()=>Oo});var $r=bd(qf());function No(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=$r.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Mi(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Jc(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Mi(n,"icecandidate",e=>{if(e.candidate){let t=$r.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Fo(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=$r.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=$r.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=$r.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function Oo(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Mi(n,"datachannel",s=>(t(s.channel,s.target),s))}function Kc(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function jc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Bo(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ho(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Lb=bd(qf());function o0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=zo,i=t0(n),s={browserDetails:i,commonShim:Yf,extractVersion:qr,disableLog:Qm,disableWarnings:e0,sdp:Lb};switch(i.browser){case"chrome":if(!Xc||!Wc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Xc,Bo(n,i),Ho(n,i),Gc(n,i),Mf(n,i),Wc(n,i),bf(n,i),Tf(n,i),Sf(n,i),Ef(n,i),wf(n,i),No(n,i),Jc(n,i),Kc(n,i),Fo(n,i),Oo(n,i),jc(n,i);break;case"firefox":if(!$c||!Yc||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=$c,Bo(n,i),Ho(n,i),qc(n,i),Yc(n,i),Af(n,i),Cf(n,i),If(n,i),Rf(n,i),Pf(n,i),Lf(n,i),Df(n,i),Uf(n,i),kf(n,i),zf(n,i),No(n,i),Kc(n,i),Fo(n,i),Oo(n,i);break;case"safari":if(!Zc||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Zc,Bo(n,i),Ho(n,i),Hf(n,i),Gf(n,i),Of(n,i),Nf(n,i),Ff(n,i),Vf(n,i),Bf(n,i),Wf(n,i),No(n,i),Jc(n,i),Fo(n,i),Oo(n,i),jc(n,i);break;default:t("Unsupported browser!");break}return s}var Db=o0({window:typeof window>"u"?void 0:window}),$f=Db;function Hs(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var el=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function Ub(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Zf=$f.default||$f,Vo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Zf.browserDetails.browser}getVersion(){return Zf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Zf.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},kb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),l0=()=>Math.random().toString(36).slice(2),a0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Jf=class extends el{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=a0,this.browser=Vo.getBrowser(),this.browserVersion=Vo.getVersion(),this.pack=xf,this.unpack=gf,this.supports=(function(){let t={browser:Vo.isBrowserSupported(),webRTC:Vo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(a0),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Vo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=kb,this.randomToken=l0}},On=new Jf,zb="PeerJS: ",c0;(function(n){n[n.Disabled=0]="Disabled",n[n.Errors=1]="Errors",n[n.Warnings=2]="Warnings",n[n.All=3]="All"})(c0||(c0={}));var Kf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[zb,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Qe=new Kf,ad={},Nb=Object.prototype.hasOwnProperty,zn="~";function qo(){}Object.create&&(qo.prototype=Object.create(null),new qo().__proto__||(zn=!1));function Fb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function h0(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Fb(t,i||n,s),o=zn?zn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function Qc(n,e){--n._eventsCount===0?n._events=new qo:delete n._events[e]}function Rn(){this._events=new qo,this._eventsCount=0}Rn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Nb.call(t,i)&&e.push(zn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Rn.prototype.listeners=function(e){var t=zn?zn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};Rn.prototype.listenerCount=function(e){var t=zn?zn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Rn.prototype.emit=function(e,t,i,s,r,o){var a=zn?zn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,s);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};Rn.prototype.on=function(e,t,i){return h0(this,e,t,i,!1)};Rn.prototype.once=function(e,t,i){return h0(this,e,t,i,!0)};Rn.prototype.removeListener=function(e,t,i,s){var r=zn?zn+e:e;if(!this._events[r])return this;if(!t)return Qc(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&Qc(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Qc(this,r)}return this};Rn.prototype.removeAllListeners=function(e){var t;return e?(t=zn?zn+e:e,this._events[t]&&Qc(this,t)):(this._events=new qo,this._eventsCount=0),this};Rn.prototype.off=Rn.prototype.removeListener;Rn.prototype.addListener=Rn.prototype.on;Rn.prefixed=zn;Rn.EventEmitter=Rn;ad=Rn;var Vs={};Hs(Vs,"ConnectionType",()=>Si);Hs(Vs,"PeerErrorType",()=>en);Hs(Vs,"BaseConnectionErrorType",()=>Yo);Hs(Vs,"DataConnectionErrorType",()=>$o);Hs(Vs,"SerializationType",()=>Zr);Hs(Vs,"SocketEventType",()=>bi);Hs(Vs,"ServerMessageType",()=>mn);var Si;(function(n){n.Data="data",n.Media="media"})(Si||(Si={}));var en;(function(n){n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc"})(en||(en={}));var Yo;(function(n){n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed"})(Yo||(Yo={}));var $o;(function(n){n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big"})($o||($o={}));var Zr;(function(n){n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw"})(Zr||(Zr={}));var bi;(function(n){n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close"})(bi||(bi={}));var mn;(function(n){n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE"})(mn||(mn={}));var cd={};cd=JSON.parse('{"name":"peerjs","version":"1.5.4","keywords":["peerjs","webrtc","p2p","rtc"],"description":"PeerJS client","homepage":"https://peerjs.com","bugs":{"url":"https://github.com/peers/peerjs/issues"},"repository":{"type":"git","url":"https://github.com/peers/peerjs"},"license":"MIT","contributors":["Michelle Bu <michelle@michellebu.com>","afrokick <devbyru@gmail.com>","ericz <really.ez@gmail.com>","Jairo <kidandcat@gmail.com>","Jonas Gloning <34194370+jonasgloning@users.noreply.github.com>","Jairo Caro-Accino Viciana <jairo@galax.be>","Carlos Caballero <carlos.caballero.gonzalez@gmail.com>","hc <hheennrryy@gmail.com>","Muhammad Asif <capripio@gmail.com>","PrashoonB <prashoonbhattacharjee@gmail.com>","Harsh Bardhan Mishra <47351025+HarshCasper@users.noreply.github.com>","akotynski <aleksanderkotbury@gmail.com>","lmb <i@lmb.io>","Jairooo <jairocaro@msn.com>","Moritz St\xFCckler <moritz.stueckler@gmail.com>","Simon <crydotsnakegithub@gmail.com>","Denis Lukov <denismassters@gmail.com>","Philipp Hancke <fippo@andyet.net>","Hans Oksendahl <hansoksendahl@gmail.com>","Jess <jessachandler@gmail.com>","khankuan <khankuan@gmail.com>","DUODVK <kurmanov.work@gmail.com>","XiZhao <kwang1imsa@gmail.com>","Matthias Lohr <matthias@lohr.me>","=frank tree <=frnktrb@googlemail.com>","Andre Eckardt <aeckardt@outlook.com>","Chris Cowan <agentme49@gmail.com>","Alex Chuev <alex@chuev.com>","alxnull <alxnull@e.mail.de>","Yemel Jardi <angel.jardi@gmail.com>","Ben Parnell <benjaminparnell.94@gmail.com>","Benny Lichtner <bennlich@gmail.com>","fresheneesz <bitetrudpublic@gmail.com>","bob.barstead@exaptive.com <bob.barstead@exaptive.com>","chandika <chandika@gmail.com>","emersion <contact@emersion.fr>","Christopher Van <cvan@users.noreply.github.com>","eddieherm <edhermoso@gmail.com>","Eduardo Pinho <enet4mikeenet@gmail.com>","Evandro Zanatta <ezanatta@tray.net.br>","Gardner Bickford <gardner@users.noreply.github.com>","Gian Luca <gianluca.cecchi@cynny.com>","PatrickJS <github@gdi2290.com>","jonnyf <github@jonathanfoss.co.uk>","Hizkia Felix <hizkifw@gmail.com>","Hristo Oskov <hristo.oskov@gmail.com>","Isaac Madwed <i.madwed@gmail.com>","Ilya Konanykhin <ilya.konanykhin@gmail.com>","jasonbarry <jasbarry@me.com>","Jonathan Burke <jonathan.burke.1311@googlemail.com>","Josh Hamit <josh.hamit@gmail.com>","Jordan Austin <jrax86@gmail.com>","Joel Wetzell <jwetzell@yahoo.com>","xizhao <kevin.wang@cloudera.com>","Alberto Torres <kungfoobar@gmail.com>","Jonathan Mayol <mayoljonathan@gmail.com>","Jefferson Felix <me@jsfelix.dev>","Rolf Erik Lekang <me@rolflekang.com>","Kevin Mai-Husan Chia <mhchia@users.noreply.github.com>","Pepijn de Vos <pepijndevos@gmail.com>","JooYoung <qkdlql@naver.com>","Tobias Speicher <rootcommander@gmail.com>","Steve Blaurock <sblaurock@gmail.com>","Kyrylo Shegeda <shegeda@ualberta.ca>","Diwank Singh Tomer <singh@diwank.name>","So\u0308ren Balko <Soeren.Balko@gmail.com>","Arpit Solanki <solankiarpit1997@gmail.com>","Yuki Ito <yuki@gnnk.net>","Artur Zayats <zag2art@gmail.com>"],"funding":{"type":"opencollective","url":"https://opencollective.com/peer"},"collective":{"type":"opencollective","url":"https://opencollective.com/peer"},"files":["dist/*"],"sideEffects":["lib/global.ts","lib/supports.ts"],"main":"dist/bundler.cjs","module":"dist/bundler.mjs","browser-minified":"dist/peerjs.min.js","browser-unminified":"dist/peerjs.js","browser-minified-msgpack":"dist/serializer.msgpack.mjs","types":"dist/types.d.ts","engines":{"node":">= 14"},"targets":{"types":{"source":"lib/exports.ts"},"main":{"source":"lib/exports.ts","sourceMap":{"inlineSources":true}},"module":{"source":"lib/exports.ts","includeNodeModules":["eventemitter3"],"sourceMap":{"inlineSources":true}},"browser-minified":{"context":"browser","outputFormat":"global","optimize":true,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 80, safari >= 15"},"source":"lib/global.ts"},"browser-unminified":{"context":"browser","outputFormat":"global","optimize":false,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 80, safari >= 15"},"source":"lib/global.ts"},"browser-minified-msgpack":{"context":"browser","outputFormat":"esmodule","isLibrary":true,"optimize":true,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 102, safari >= 15"},"source":"lib/dataconnection/StreamConnection/MsgPack.ts"}},"scripts":{"contributors":"git-authors-cli --print=false && prettier --write package.json && git add package.json package-lock.json && git commit -m \\"chore(contributors): update and sort contributors list\\"","check":"tsc --noEmit && tsc -p e2e/tsconfig.json --noEmit","watch":"parcel watch","build":"rm -rf dist && parcel build","prepublishOnly":"npm run build","test":"jest","test:watch":"jest --watch","coverage":"jest --coverage --collectCoverageFrom=\\"./lib/**\\"","format":"prettier --write .","format:check":"prettier --check .","semantic-release":"semantic-release","e2e":"wdio run e2e/wdio.local.conf.ts","e2e:bstack":"wdio run e2e/wdio.bstack.conf.ts"},"devDependencies":{"@parcel/config-default":"^2.9.3","@parcel/packager-ts":"^2.9.3","@parcel/transformer-typescript-tsc":"^2.9.3","@parcel/transformer-typescript-types":"^2.9.3","@semantic-release/changelog":"^6.0.1","@semantic-release/git":"^10.0.1","@swc/core":"^1.3.27","@swc/jest":"^0.2.24","@types/jasmine":"^4.3.4","@wdio/browserstack-service":"^8.11.2","@wdio/cli":"^8.11.2","@wdio/globals":"^8.11.2","@wdio/jasmine-framework":"^8.11.2","@wdio/local-runner":"^8.11.2","@wdio/spec-reporter":"^8.11.2","@wdio/types":"^8.10.4","http-server":"^14.1.1","jest":"^29.3.1","jest-environment-jsdom":"^29.3.1","mock-socket":"^9.0.0","parcel":"^2.9.3","prettier":"^3.0.0","semantic-release":"^21.0.0","ts-node":"^10.9.1","typescript":"^5.0.0","wdio-geckodriver-service":"^5.0.1"},"dependencies":{"@msgpack/msgpack":"^2.8.0","eventemitter3":"^4.0.7","peerjs-js-binarypack":"^2.1.0","webrtc-adapter":"^9.0.0"},"alias":{"process":false,"buffer":false}}');var jf=class extends ad.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+cd.version),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Qe.log("Server message received:",r)}catch{Qe.log("Invalid server message",s.data);return}this.emit(bi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Qe.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(bi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Qe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Qe.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:mn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(bi.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},tl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Si.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Qe.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Qe.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Qe.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:mn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Qe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Yo.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Qe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Yo.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Qe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Qe.log("Listening for data channel"),e.ondatachannel=o=>{Qe.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Qe.log("Listening for remote stream"),e.ontrack=o=>{Qe.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===Si.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Qe.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Qe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Qe.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Si.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:mn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(en.WebRTC,s),Qe.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(en.WebRTC,i),Qe.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Qe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Qe.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:mn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(en.WebRTC,s),Qe.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(en.WebRTC,i),Qe.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Qe.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Qe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(en.WebRTC,o),Qe.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Qe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Qe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(en.WebRTC,t),Qe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Qe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Qe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Qe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},nl=class extends ad.EventEmitter{emitError(e,t){Qe.error("Error:",t),this.emit("error",new Qf(`${e}`,t))}},Qf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},il=class extends nl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},id,Wo=class Wo extends il{get type(){return Si.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Wo.ID_PREFIX+On.randomToken(),this._negotiator=new tl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Qe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Qe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Qe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case mn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case mn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Qe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Qe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};id=new WeakMap,jr(Wo,id,Wo.ID_PREFIX="mc_");var sl=Wo,ed=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",cd.version),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Qe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==On.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===On.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Qe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},sd,rd,Bs=class Bs extends il{get type(){return Si.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||Bs.ID_PREFIX+l0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new tl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Qe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Qe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Qe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError($o.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case mn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case mn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Qe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};sd=new WeakMap,rd=new WeakMap,jr(Bs,sd,Bs.ID_PREFIX="dc_"),jr(Bs,rd,Bs.MAX_BUFFERED_AMOUNT=8388608);var rl=Bs,Zo=class extends rl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>rl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Qe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Go=class extends Zo{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new el,this.serialization=Zr.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=gf(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=Ub(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=xf(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Qe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},td=class extends Zo{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Zr.None}},nd=class extends Zo{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=On.chunkedMTU){this.emitError($o.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Zr.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var od,Xo=class Xo extends nl{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:td,json:nd,binary:Go,"binary-utf8":Go,default:Go},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:On.CLOUD_HOST,port:On.CLOUD_PORT,path:"/",key:Xo.DEFAULT_KEY,token:On.randomToken(),config:On.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==On.CLOUD_HOST?this._options.secure=On.isSecure():this._options.host==On.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Qe.setLogFunction(this._options.logFunction),Qe.logLevel=this._options.debug||0,this._api=new ed(t),this._socket=this._createServerConnection(),!On.supports.audioVideo&&!On.supports.data){this._delayedAbort(en.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!On.validateId(i)){this._delayedAbort(en.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(en.ServerError,s))}_createServerConnection(){let e=new jf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(bi.Message,t=>{this._handleMessage(t)}),e.on(bi.Error,t=>{this._abort(en.SocketError,t)}),e.on(bi.Disconnected,()=>{this.disconnected||(this.emitError(en.Network,"Lost connection to server."),this.disconnect())}),e.on(bi.Close,()=>{this.disconnected||this._abort(en.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case mn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case mn.Error:this._abort(en.ServerError,i.msg);break;case mn.IdTaken:this._abort(en.UnavailableID,`ID "${this.id}" is taken`);break;case mn.InvalidKey:this._abort(en.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case mn.Leave:Qe.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case mn.Expire:this.emitError(en.PeerUnavailable,`Could not connect to peer ${s}`);break;case mn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Qe.warn(`Offer received for existing Connection ID:${r}`)),i.type===Si.Media){let c=new sl(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Si.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Qe.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){Qe.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Qe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Qe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(en.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Qe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(en.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Qe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new sl(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Qe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Qe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Qe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Qe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Qe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Qe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(en.ServerError,t))}};od=new WeakMap,jr(Xo,od,Xo.DEFAULT_KEY="peerjs");var Jo=Xo;var f0="hullabaloo-",u0="ABCDEFGHJKLMNPQRSTUVWXYZ";function Ob(){let n="";for(let e=0;e<4;e++)n+=u0[Math.random()*u0.length|0];return n}function d0(){let n=new URLSearchParams(location.search),e={debug:+(n.get("peerdebug")||1)};return n.get("peerhost")&&(e.host=n.get("peerhost"),e.port=+(n.get("peerport")||9e3),e.path=n.get("peerpath")||"/",e.secure=n.get("peersecure")==="1"),e.config={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:global.stun.twilio.com:3478"}]},e}function ld(n,e=0){return new Promise((t,i)=>{let s=Ob(),r=new Jo(f0+s,d0()),o=new Set,a=!1;r.on("open",()=>{a=!0,t({code:s,peer:r,conns:o,broadcast(c){for(let l of o)if(l.open)try{l.send(c)}catch{}},send(c,l){if(c.open)try{c.send(l)}catch{}},close(){try{r.destroy()}catch{}}})}),r.on("connection",c=>{c.on("open",()=>{o.add(c),n.onConnect&&n.onConnect(c)}),c.on("data",h=>n.onData&&n.onData(c,h));let l=()=>{o.delete(c)&&n.onClose&&n.onClose(c)};c.on("close",l),c.on("error",l)}),r.on("disconnected",()=>{if(a)try{r.reconnect()}catch{}}),r.on("error",c=>{if(!a&&c.type==="unavailable-id"&&e<5){r.destroy(),ld(n,e+1).then(t,i);return}a?n.onError&&n.onError(c):i(c)})})}function p0(n,e){return new Promise((t,i)=>{let s=new Jo(d0()),r=!1,o=c=>{if(r)e.onError&&e.onError(c);else{r=!0,i(c);try{s.destroy()}catch{}}},a=setTimeout(()=>o(new Error("timeout")),15e3);s.on("open",()=>{let c=s.connect(f0+n.toUpperCase(),{reliable:!0,serialization:"json"});c.on("open",()=>{clearTimeout(a),r=!0,t({peer:s,conn:c,send(l){if(c.open)try{c.send(l)}catch{}},close(){try{s.destroy()}catch{}}})}),c.on("data",l=>e.onData&&e.onData(l)),c.on("close",()=>e.onClose&&e.onClose()),c.on("error",l=>o(l))}),s.on("error",c=>{clearTimeout(a),o(c)})})}var Dt=n=>document.querySelector(n),Gs=new URLSearchParams(location.search),y0=[{name:"Easy",v:.3},{name:"Normal",v:.6},{name:"Hard",v:.92}],v0=+(Gs.get("dur")||gl),hd=1/60,md=Gs.get("auto")==="1",Bb=+(Gs.get("maxdt")||.1),_n=Vm(Dt("#c"),Dt("#labels"));$m(Dt("#app"));var X={role:"none",myId:"host",net:null,room:ps(),sim:null,acc:0,remoteIn:{},base:{},paused:!1,attract:null,snaps:[],lastSnap:null,error:"",joinCode:(Gs.get("join")||"").toUpperCase().slice(0,4),stateT:0};function ps(){return{screen:"title",code:"",skill:1,slots:[0,1,2,3].map(n=>({kind:"cpu",owner:null,dev:null,char:n,ready:!1})),count:0,introLeft:0,results:null,msg:""}}var ol=()=>X.role==="local"||X.role==="host",Ws=n=>n.kind==="human"&&n.owner===X.myId;function fs(n){X.room.screen=n,X.stateT=0,n==="lobby"&&X.room.slots.forEach(e=>e.ready=!1),ms(),Mn()}function ms(){X.role==="host"&&X.net&&X.net.broadcast({t:"room",room:X.room})}function gd(n,e,t){let i=X.room,s=i.slots,r=s.findIndex(o=>o.kind==="human"&&o.owner===n&&o.dev===e);if(i.screen==="lobby"){if(t==="a")if(r<0){let a=h=>s.filter((u,f)=>(f<2?0:1)===h&&u.kind==="human").length,l=(a(0)<=a(1)?[0,1,2,3]:[2,3,0,1]).find(h=>s[h].kind==="cpu");if(l==null)return;Object.assign(s[l],{kind:"human",owner:n,dev:e,ready:!1}),xt("join")}else s[r].ready=!s[r].ready,xt(s[r].ready?"select":"back");else if(t==="b"&&r>=0)Object.assign(s[r],{kind:"cpu",owner:null,dev:null,ready:!1}),xt("back");else if((t==="left"||t==="right")&&r>=0&&!s[r].ready&&t==="left"==r>=2){let c=(r<2?[2,3]:[0,1]).find(l=>s[l].kind==="cpu");if(c!=null){let l=s[r];s[r]=s[c],s[c]=l,xt("select")}}else if((t==="up"||t==="down")&&r>=0&&!s[r].ready){let a=s[r].char,c=(a+(t==="down"?1:3))%4,l=s.findIndex(h=>h.char===c);s[l].char=a,s[r].char=c,xt("select")}let o=s.filter(a=>a.kind==="human");o.length&&o.every(a=>a.ready)&&Kr()}else i.screen==="intro"?(t==="a"&&r>=0&&!s[r].ready&&(s[r].ready=!0,xt("select")),s.filter(a=>a.kind==="human").every(a=>a.ready)&&xd()):i.screen==="results"&&(n==="host"&&t==="a"&&X.stateT>1.2&&Kr(),n==="host"&&t==="b"&&X.stateT>1.2&&_0());ms(),Mn()}function Kr(){let n=X.room;_n.hidePodium(),n.results=null,n.slots.forEach(t=>t.ready=!1);let e=n.slots.map((t,i)=>({char:t.char,team:i<2?0:1,isBot:t.kind==="cpu",name:t.kind==="cpu"?"CPU":"P"+(i+1)}));X.sim=xl(e,{skill:y0[n.skill].v,dur:v0}),X.acc=0,X.remoteIn={},X.lastBroadcastEv=0,ll=0,cl="",S0(),_n.reset(),_n.setCamMode("game"),n.introLeft=md?1:12,fs("intro")}function xd(){X.room.count=3,X.countT=0,M0(),fs("countdown"),xt("beep"),ds("3","count")}function _0(){_n.hidePodium(),X.sim=null,ea(),fs("lobby")}var m0={};function Hb(){let n=[];for(let e of qm())n.push({dev:e.dev,act:e.btn});for(let e of Xr()){let t=Vc(e),i=m0[e]||{},s=Math.abs(t.x)>Math.abs(t.y)?t.x>.6?"right":t.x<-.6?"left":"":t.y>.6?"down":t.y<-.6?"up":"";s&&s!==i.dir&&n.push({dev:e,act:s}),m0[e]={dir:s}}return n}function Vb(n){let e=X.room.screen;for(let{dev:t,act:i}of n){if(e==="play"&&i==="start"&&X.role==="local"){yd();continue}if(e!=="title"){if(e==="lobby"&&i==="start"&&ol()){Kr();continue}if(X.role==="guest"){["lobby","intro"].includes(e)&&X.net.send({t:"act",dev:t,act:i});continue}["lobby","intro","results"].includes(e)&&gd("host",t,i==="start"?"a":i)}}}window.addEventListener("keydown",n=>{Qo(),n.code==="Escape"&&(X.room.screen==="play"&&X.role==="local"?yd():X.room.screen==="lobby"&&!document.activeElement.matches("input")&&jo()),n.code==="KeyM"&&!document.activeElement.matches("input")&&A0()});function Qo(){Nm(),X.musicStarted||(X.musicStarted=!0,Om())}window.addEventListener("pointerdown",Qo);function M0(){X.base={};for(let n of Xr()){let e=Vc(n);X.base[n]={ap:e.ap,bp:e.bp}}}function b0(n){let e=Vc(n),t=X.base[n]||(X.base[n]={ap:e.ap,bp:e.bp});return{x:Math.round(e.x*100)/100,y:Math.round(e.y*100)/100,a:e.a,b:e.b,ap:e.ap-t.ap,bp:e.bp-t.bp}}function Gb(){return X.room.slots.map((n,e)=>n.kind!=="human"?null:n.owner==="host"?b0(n.dev):X.remoteIn[e]||null)}function ea(){let n=[0,1,2,3].map(e=>({char:e,team:e<2?0:1,isBot:!0,name:"CPU"}));X.attract=xl(n,{skill:.7,dur:90}),_n.reset(),_n.setCamMode("orbit")}function S0(){X.attract=null}async function Wb(){X.role="host",X.myId="host",X.room=ps(),X.room.screen="connecting",Mn();try{X.net=await ld({onConnect:n=>{ta.set(n.peer,performance.now()),X.net.send(n,{t:"room",room:X.room}),Jr("A friend connected"),xt("join")},onData:(n,e)=>Xb(n,e),onClose:n=>E0(n.peer),onError:n=>console.warn("peer error",n&&n.type)}),X.room.code=X.net.code,fs("lobby")}catch(n){X.role="none",X.room=ps(),X.error="Could not open an online room ("+(n&&n.type||n)+"). Check your connection and try again.",Mn()}}var ta=new Map;function Xb(n,e){if(ta.set(n.peer,performance.now()),!(!e||typeof e!="object")){if(e.t==="act")gd(n.peer,String(e.dev).slice(0,8),String(e.act).slice(0,8));else if(e.t==="in"&&e.inputs)for(let t in e.inputs){let i=+t,s=X.room.slots[i];s&&s.kind==="human"&&s.owner===n.peer&&(X.remoteIn[i]=e.inputs[t])}}}function E0(n){let e=X.room;ta.delete(n),e.slots.forEach((t,i)=>{t.kind==="human"&&t.owner===n&&(Object.assign(t,{kind:"cpu",owner:null,dev:null,ready:!1}),X.sim&&X.sim.setBot(i))}),Jr("A friend left. A CPU takes their place."),e.screen==="intro"&&e.slots.filter(t=>t.kind==="human").every(t=>t.ready)&&xd(),ms(),Mn()}async function T0(n){if(n=(n||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),n.length!==4){X.error="Room codes have 4 letters.",Mn();return}X.role="guest",X.room=ps(),X.room.screen="connecting",X.error="",Mn();try{X.net=await p0(n,{onData:e=>qb(e),onClose:()=>{X.role==="guest"&&(jo(),X.error="The host closed the room.",Mn())}}),X.myId=X.net.peer.id,X.room.code=n}catch(e){X.role="none",X.room=ps(),X.error=e&&e.type==="peer-unavailable"||e&&e.message==="timeout"?`No room found with code ${n}.`:"Could not connect ("+(e&&e.type||e)+").",Mn()}}function qb(n){if(X.hostSeen=performance.now(),!(!n||typeof n!="object"))if(n.t==="room"){let e=X.room.screen,t=X.room.count;X.room=n.room;let i=X.room.screen;i!==e&&(X.stateT=0,i==="lobby"&&(_n.hidePodium(),X.snaps=[],X.attract||ea()),i==="intro"&&(S0(),_n.hidePodium(),_n.reset(),_n.setCamMode("game"),X.snaps=[],ll=0,cl=""),i==="countdown"&&M0(),i==="results"&&X.room.results&&_n.showPodium(X.room.results),i==="finish"&&xt("finish")),i==="countdown"&&X.room.count!==t&&xt(X.room.count>0?"beep":"go"),Mn()}else n.t==="snap"&&(X.snaps.push({rt:performance.now(),s:n.s}),X.snaps.length>30&&X.snaps.shift())}function jo(){X.net&&(X.net.close(),X.net=null),X.role="none",X.myId="host",X.sim=null,X.paused=!1,X.snaps=[],X.hostSeen=0,ta.clear(),X.room=ps(),_n.hidePodium(),ea(),Mn()}var Yb=.11;function $b(){let n=X.snaps;if(!n.length)return null;let e=performance.now()-Yb*1e3,t=null,i=null;for(let f=0;f<n.length;f++)if(n[f].rt<=e)t=n[f];else{i=n[f];break}let s=[];for(let f of n)if(f.rt<=e)for(let d of f.s.events)s.push(d);if(!t)return{...n[0].s,events:[]};if(!i)return{...t.s,events:s};let r=(e-t.rt)/Math.max(1,i.rt-t.rt),o=t.s,a=i.s,c=(f,d)=>f+(d-f)*r,l=o.players.map((f,d)=>{let m=a.players[d];if(!m)return f;let v=Math.hypot(m.x-f.x,m.z-f.z)>3;return{...f,x:v?m.x:c(f.x,m.x),z:v?m.z:c(f.z,m.z),face:f.face+Zb(f.face,m.face)*r,carry:c(f.carry,m.carry),vx:m.vx,vz:m.vz}}),h=new Map(a.balls.map(f=>[f.id,f])),u=o.balls.map(f=>{let d=h.get(f.id);return d?{...f,x:c(f.x,d.x),y:c(f.y,d.y),z:c(f.z,d.z),r:c(f.r,d.r)}:f});return{...o,players:l,balls:u,events:s}}var Zb=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},al=performance.now(),ud=0,fd=0,dd=0,cl="";function w0(n){X.stateT+=n,X.room.screen!=="title"&&X.room.screen!=="connecting"?Vb(Hb()):Ym(),ol()?Jb(n):X.role==="guest"&&Kb(n)}function C0(n){requestAnimationFrame(C0);let e=Math.min(Bb,(n-al)/1e3);al=n,_n.setWide(X.room.screen!=="play"),w0(e);let t=null,i=!1;if(X.attract){if(X.attract.step([],e),X.attract.state.over&&X.attract.state.t>3){let s=X.attract;s.endT||(s.endT=0),s.endT+=e,s.endT>3&&ea()}t=X.attract.snapshot(0),i=!0}else X.role==="guest"?t=$b():X.sim&&(t=X.sim.snapshot(0));X.lastSnap=t,_n.frame(t,e,{silentEvents:i}),dd+=e,dd>.1&&(dd=0,jb(t))}setInterval(()=>{let n=performance.now();if(document.hidden&&X.role==="host"){let e=Math.min(.25,(n-al)/1e3);al=n,w0(e)}X.role==="guest"&&X.net&&(X.net.send({t:"ping"}),X.hostSeen&&n-X.hostSeen>8e3&&(jo(),X.error="Lost the connection to the host.",Mn()))},250);setInterval(()=>{if(X.role!=="host"||!X.net)return;X.net.broadcast({t:"ping"}),["play","countdown","intro","finish"].includes(X.room.screen)||ms();let n=performance.now();for(let e of[...X.net.conns])if(n-(ta.get(e.peer)||n)>8e3){X.net.conns.delete(e);try{e.close()}catch{}E0(e.peer)}},1e3);function Jb(n){let e=X.room;if(e.screen==="intro"){let t=Math.ceil(e.introLeft);e.introLeft-=n,Math.ceil(e.introLeft)!==t&&(ms(),P0()),e.introLeft<=0&&xd()}else if(e.screen==="countdown"){X.countT+=n;let t=3-Math.floor(X.countT/.8);t!==e.count&&(e.count=t,xt(t>0?"beep":"go"),ds(t>0?String(t):"GO!",t>0?"count":"go"),ms()),X.countT>=3*.8&&(e.count=0,fs("play"))}else if(e.screen==="play"&&X.sim&&!X.paused){X.acc+=n;let t=Gb();for(;X.acc>=hd;)X.sim.step(t,hd),X.acc-=hd;X.sim.state.over&&(fs("finish"),ds("FINISH!","finish"))}else if(e.screen==="finish"&&X.stateT>2.6){let t=X.sim.snapshot(0);e.results={winner:t.winner,reason:t.reason,teams:t.teams,players:t.players.map(i=>({i:i.i,char:i.char,team:i.team,name:i.name,isBot:i.isBot,hits:i.hits,flagHits:i.flagHits,bricks:i.bricks})),over:!0},_n.showPodium(e.results),xt(t.winner>=0?"win":"cheer"),fs("results")}if(X.role==="host"&&X.sim&&["intro","countdown","play","finish"].includes(e.screen)&&(ud+=n,ud>=.05)){ud=0;let t=X.sim.snapshot(X.lastBroadcastEv||0);t.events.length&&(X.lastBroadcastEv=t.events[t.events.length-1].id),X.net.broadcast({t:"snap",s:t})}e.screen==="intro"||e.screen}function Kb(n){let e=X.room;if((e.screen==="play"||e.screen==="countdown")&&(fd+=n,fd>=1/30)){fd=0;let t={};e.slots.forEach((i,s)=>{Ws(i)&&(t[s]=b0(i.dev))}),Object.keys(t).length&&X.net.send({t:"in",inputs:t})}e.screen==="countdown"&&e.count!==X.lastCount&&(X.lastCount=e.count,ds(e.count>0?String(e.count):"GO!",e.count>0?"count":"go")),e.screen==="finish"&&X.lastScreen!=="finish"&&ds("FINISH!","finish"),X.lastScreen=e.screen}function yd(){X.paused=!X.paused,xt(X.paused?"back":"select"),Mn()}function A0(){Fm(!Oc()),Dt("#mute").classList.toggle("off",Oc()),Dt("#mute").innerHTML=Oc()?gs.muted:gs.sound}var R0=n=>(n=Math.max(0,Math.ceil(n)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),ll=0;function jb(n){let e=X.room.screen,t=["countdown","play","finish"].includes(e)&&n&&!X.attract;if(Dt("#hud").classList.toggle("hidden",!t),Zm(Rt.enabled&&["countdown","play"].includes(e)&&Qb("touch")),Dt("#rotate").classList.toggle("show",Rt.enabled&&["countdown","play"].includes(e)&&window.innerHeight>window.innerWidth*1.1),!t)return;let i=n.dur-n.t,s=[Math.ceil(i),n.sun,n.teams.map(r=>r.hits+","+r.flagHp+","+r.shield).join("|")].join("/");for(let r of n.events||[])r.id<=ll||(ll=r.id,r.type==="sun"?ds("The sun is out!","sun","Snowballs start to melt"):r.type==="shieldDown"?ds("Shield down!","team"+r.team,`${Ct[r.team].name}' flag is open`):r.type==="flagHit"&&r.hp>0?ds("Flag hit!","team"+(1-r.team),`${Ct[r.team].name}: ${r.hp} left`):r.type==="shieldUp"&&Jr(`${Ct[r.team].name} rebuilt their shield`));if(s!==cl){cl=s,Dt("#timer").textContent=R0(i),Dt("#timer").classList.toggle("low",i<15),Dt("#sunicon").classList.toggle("on",!!n.sun);for(let r=0;r<2;r++){let o=n.teams[r];Dt(`#hits${r}`).textContent=o.hits,Dt(`#hearts${r}`).innerHTML=[0,1,2].map(a=>`<span class="heart ${a<o.flagHp?"":"lost"}">${gs.heart}</span>`).join(""),Dt(`#shield${r}`).classList.toggle("on",!!o.shield&&o.flagHp>0)}}}function Ko(){return X.room.slots.findIndex(n=>Ws(n)&&n.dev==="touch")}function Qb(n){return X.room.slots.some(e=>Ws(e)&&e.dev===n)||X.room.screen==="lobby"&&!X.room.slots.some(e=>Ws(e))}var g0=null;function ds(n,e="",t=""){let i=Dt("#banner");i.className="banner "+e,i.innerHTML=`<div class="btext">${Ei(n)}</div>${t?`<div class="bsub">${Ei(t)}</div>`:""}`,i.offsetWidth,i.classList.add("show"),clearTimeout(g0),g0=setTimeout(()=>i.classList.remove("show"),e==="finish"?2400:e==="count"?700:1600)}var x0=null;function Jr(n){let e=Dt("#toast");e.textContent=n,e.classList.add("show"),clearTimeout(x0),x0=setTimeout(()=>e.classList.remove("show"),2600)}var Ei=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),gs={heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3 1.7-1.8 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>',shield:'<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z"/></svg>',sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><g stroke-width="2.4" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></g></svg>',sound:'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke-width="2" stroke-linecap="round"/></svg>',muted:'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke-width="2" stroke-linecap="round"/></svg>',full:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke-width="2.4" stroke-linecap="round"/></svg>'};function pd(n,e=56){let t=Fr[n];return`<div class="blob f-${t.feature}" style="--c:${t.css};--s:${e}px"><i class="e l"></i><i class="e r"></i><i class="m"></i><b class="feat"></b></div>`}function e1(n,e){let t=Fr[n.char],i=e<2?0:1,s=Ws(n),r="CPU",o="";return n.kind==="human"&&(r="P"+(e+1),n.owner===X.myId?o=Xm(n.dev):o=n.owner==="host"?"Host":"Online friend"),`<div class="slot ${n.kind} ${s?"local":""} ${n.ready?"ready":""}" style="--team:${Ct[i].css}">
    ${pd(n.char)}
    <div class="sinfo"><div class="sname">${Ei(t.name)}</div><div class="swho"><span class="pbadge">${r}</span> ${Ei(o)}</div></div>
    ${n.ready?'<div class="check">READY</div>':""}
  </div>`}function t1(){let n=Xr().filter(e=>e.startsWith("pad"));return`<div class="keys">
    <div><kbd>Space</kbd> WASD team</div><div><kbd>Enter</kbd> Arrows team</div><div><kbd>U</kbd> IJKL team</div><div><kbd>R</kbd> TFGH team</div>
    ${n.length?`<div><kbd>A</kbd> ${n.length} gamepad${n.length>1?"s":""}</div>`:""}${Rt.enabled?"<div><kbd>A</kbd> touch button</div>":""}
  </div>`}function Mn(){let n=X.room,e=Dt("#screen"),t=n.screen;document.body.dataset.screen=t,_n.setLocalSlots(n.slots.map((r,o)=>Ws(r)?o:-1).filter(r=>r>=0));let i="";if(t==="title")i=`<div class="title-wrap">
      <div class="logo"><span>H</span><span>u</span><span>l</span><span>l</span><span>a</span><span>b</span><span>a</span><span>l</span><span>o</span><span>o</span></div>
      <div class="tag">Party minigames with friends \xB7 <b>Snowbound Siege</b> preview</div>
      <div class="menu">
        <button class="big" data-act="local">Play here<small>Same screen, keyboards and gamepads</small></button>
        <button class="big blue" data-act="host">Host online room<small>Friends join from their own device</small></button>
        <div class="joinrow"><input id="code" maxlength="4" placeholder="CODE" value="${Ei(X.joinCode)}" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="big orange" data-act="join">Join</button></div>
      </div>
      ${X.error?`<div class="err">${Ei(X.error)}</div>`:""}
      <div class="foot">An original game. Snowball fights, forts and flags.</div>
    </div>`;else if(t==="connecting")i=`<div class="panel center"><div class="spinner"></div><h2>${X.role==="host"?"Opening a room\u2026":"Joining room\u2026"}</h2><button class="ghost" data-act="title">Cancel</button></div>`;else if(t==="lobby"){let r=ol(),o=n.code?location.origin+location.pathname+"?join="+n.code:"",a=n.slots.some(Ws);i=`<div class="lobby">
      <div class="lhead">
        <button class="ghost small" data-act="title">\u2039 Back</button>
        <h1>Snowbound Siege</h1>
        ${n.code?`<div class="code"><span>Room code</span><b>${n.code}</b><button class="small" data-act="copy" data-link="${Ei(o)}">Copy invite link</button></div>`:'<div class="code local"><span>Playing on this screen</span></div>'}
      </div>
      <div class="teams">
        ${[0,1].map(c=>`<div class="team" style="--team:${Ct[c].css};--teamd:${Ct[c].dark}"><div class="tname">${Ct[c].name}</div>${[c*2,c*2+1].map(l=>e1(n.slots[l],l)).join("")}</div>`).join('<div class="vs">VS</div>')}
      </div>
      ${Rt.enabled?`<div class="tjoin">${Ko()>=0?`<button class="big ${n.slots[Ko()].ready?"blue":"start"}" data-act="t-a">${n.slots[Ko()].ready?"Not ready":"I'm ready!"}</button><button class="ghost" data-act="t-b">Leave</button>`:'<button class="big" data-act="t-a">Join with touch</button>'}</div>`:""}
      <div class="howjoin">${a?"Press <b>A</b> when ready \xB7 <b>B</b> to leave \xB7 \u2190/\u2192 switch team \xB7 \u2191/\u2193 change critter":"Press <b>A</b> on your controls to join"}${t1()}</div>
      <div class="lfoot">
        ${r?`<div class="skill"><span>CPU level</span>${y0.map((c,l)=>`<button class="pill ${n.skill===l?"on":""}" data-act="skill" data-k="${l}">${c.name}</button>`).join("")}</div>
          <button class="pill" data-act="shuffle">Shuffle teams</button>
          <button class="big start" data-act="start">Start!<small>Empty spots are CPUs</small></button>`:'<div class="wait">The host starts the match when everyone is ready.</div>'}
      </div>
    </div>`}else if(t==="intro"){let r=n.slots.map((o,a)=>({s:o,i:a})).filter(o=>o.s.kind==="human");i=`<div class="intro panel">
      <div class="ihead"><h1>Snowbound Siege</h1><div class="sub">2 vs 2 \xB7 ${R0(v0)} \xB7 knock down their wall, then hit their flag</div></div>
      <div class="rules">
        <div class="rule"><div class="ri r1"></div><div><b>Hold A and move</b> to roll a snowball. It grows as you roll.</div></div>
        <div class="rule"><div class="ri r2"></div><div><b>Let go of A</b> to throw. <span class="sz s">Small</span> zips straight and freezes. <span class="sz m">Medium</span> lobs onto the target ring. <span class="sz l">Large</span> gets kicked: it smashes walls and turns players into snowmen.</div></div>
        <div class="rule"><div class="ri r3"></div><div><b>B</b> dodges. Pushing a large ball into your own wall, <b>B</b> builds a brick.</div></div>
        <div class="rule"><div class="ri r4"></div><div>Their flag is shielded while their wall stands. Break the wall, then land <b>3 medium or large hits</b> on the flag to win. Otherwise the team with the most hits wins.</div></div>
        <div class="rule"><div class="ri r5"></div><div>Halfway, <b>the sun comes out</b> and snowballs melt. Big balls crack the creek ice: don't fall in!</div></div>
      </div>
      <div class="ready-row">${r.length?r.map(({s:o,i:a})=>`<div class="rchip ${o.ready?"ready":""}" style="--team:${Ct[a<2?0:1].css}">${pd(o.char,30)}<span>P${a+1}</span>${o.ready?"\u2713":""}</div>`).join(""):'<div class="rchip">CPU match</div>'}</div>
      ${Rt.enabled&&Ko()>=0&&!n.slots[Ko()].ready?`<div class="tjoin"><button class="big start" data-act="t-a">I'm ready!</button></div>`:""}
      <div class="ifoot">Press <b>A</b> when ready \xB7 starting in <b id="introT">${Math.max(0,Math.ceil(n.introLeft))}</b></div>
    </div>`}else if(t==="results"&&n.results){let r=n.results,o=r.winner>=0?`${Ct[r.winner].name} win!`:"It's a draw!",a=r.reason==="flag"?"Flag captured!":r.reason==="hits"?`Most hits when time ran out (${r.teams[0].hits} \u2013 ${r.teams[1].hits})`:`Tied at ${r.teams[0].hits} hits each`,c=d=>{let m=0,v=-1;return r.players.forEach(g=>{g[d]>m&&(m=g[d],v=g.i)}),v},l=c("hits"),h=c("bricks"),u=c("flagHits"),f=[...r.players].sort((d,m)=>(m.team===r.winner)-(d.team===r.winner)||m.hits-d.hits).map(d=>`
      <tr style="--team:${Ct[d.team].css}"><td>${pd(d.char,26)}</td><td class="pn">${Ei(Fr[d.char].name)} <span class="pbadge">${Ei(d.name)}</span></td><td>${d.hits}</td><td>${d.flagHits}</td><td>${d.bricks}</td>
      <td class="aw">${d.i===l?"<span>Sharpshooter</span>":""}${d.i===h?"<span>Wrecking ball</span>":""}${d.i===u?"<span>Flag snatcher</span>":""}</td></tr>`).join("");i=`<div class="results">
      <div class="rhead" style="--team:${r.winner>=0?Ct[r.winner].css:"#9aa7c7"}"><h1>${o}</h1><div class="sub">${Ei(a)}</div></div>
      <div class="panel rtable"><table><thead><tr><th></th><th></th><th>Hits</th><th>Flag</th><th>Bricks</th><th></th></tr></thead><tbody>${f}</tbody></table>
      ${ol()?'<div class="rbtns"><button class="big start" data-act="rematch">Rematch<small>A</small></button><button class="big blue" data-act="lobby">Lobby<small>B</small></button></div>':'<div class="wait">Waiting for the host\u2026</div>'}</div>
    </div>`}X.paused&&t==="play"&&(i='<div class="panel center pause"><h2>Paused</h2><button class="big" data-act="resume">Resume</button><button class="big blue" data-act="quit">Quit to title</button></div>'),e.innerHTML=i;let s=Dt("#code");s&&(s.addEventListener("input",()=>{s.value=s.value.toUpperCase().replace(/[^A-Z]/g,""),X.joinCode=s.value}),s.addEventListener("keydown",r=>{r.key==="Enter"&&(Qo(),T0(s.value))}))}Dt("#screen").addEventListener("click",n=>{let e=n.target.closest("[data-act]");if(!e)return;Qo();let t=e.dataset.act;if(e.blur(),t!=="copy"&&xt("select"),t==="local")X.role="local",X.myId="host",X.error="",X.room=ps(),fs("lobby"),Jr(Rt.enabled?"Tap Join, or press A on a keyboard or gamepad":"Press A on your controls to join");else if(t==="host")X.error="",Wb();else if(t==="join")T0(Dt("#code").value);else if(t==="title")jo();else if(t==="copy"){let i=e.dataset.link;(navigator.clipboard?navigator.clipboard.writeText(i):Promise.reject()).then(()=>Jr("Invite link copied"),()=>Jr(i))}else if(t==="skill")X.room.skill=+e.dataset.k,ms(),Mn();else if(t==="shuffle"){let i=X.room.slots;for(let s=i.length-1;s>0;s--){let r=Math.random()*(s+1)|0;[i[s],i[r]]=[i[r],i[s]]}ms(),Mn()}else if(t==="t-a"||t==="t-b"){let i=t==="t-a"?"a":"b";X.role==="guest"?X.net.send({t:"act",dev:"touch",act:i}):gd("host","touch",i)}else t==="start"||t==="rematch"?Kr():t==="lobby"?_0():t==="resume"?yd():t==="quit"&&jo()});function P0(){let n=Dt("#introT");n&&(n.textContent=Math.max(0,Math.ceil(X.room.introLeft)))}Dt("#mute").innerHTML=gs.sound;Dt("#mute").addEventListener("click",()=>{Qo(),A0()});Dt("#fs").innerHTML=gs.full;Dt("#fs").addEventListener("click",()=>{let n=document;n.fullscreenElement?n.exitFullscreen():n.documentElement.requestFullscreen&&n.documentElement.requestFullscreen().catch(()=>{})});Dt("#hearts0").innerHTML=Dt("#hearts1").innerHTML=gs.heart.repeat(3);for(let n of[0,1])Dt(`#shield${n}`).innerHTML=gs.shield,Dt(`#tname${n}`).textContent=Ct[n].name;Dt("#sunicon").innerHTML=gs.sun;setInterval(()=>{X.room.screen==="intro"&&P0()},250);ea();Mn();requestAnimationFrame(C0);X.joinCode.length===4&&!md&&setTimeout(()=>{Mn()},0);if(md){if(X.role="local",X.room=ps(),X.room.skill=+(Gs.get("skill")||1),Gs.get("humans")){let n=+Gs.get("humans");for(let e=0;e<n;e++)Object.assign(X.room.slots[e],{kind:"human",owner:"host",dev:"kb"+e})}Kr()}window.__app=X;window.__view=_n;
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
