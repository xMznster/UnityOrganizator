(()=>{var im=Object.create;var Qu=Object.defineProperty;var rm=Object.getOwnPropertyDescriptor;var sm=Object.getOwnPropertyNames;var om=Object.getPrototypeOf,am=Object.prototype.hasOwnProperty;var lm=(s,e)=>()=>(s&&(e=s(s=0)),e);var Xa=(s,e)=>()=>(e||s((e={exports:{}}).exports,e),e.exports);var cm=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of sm(e))!am.call(s,i)&&i!==t&&Qu(s,i,{get:()=>e[i],enumerable:!(n=rm(e,i))||n.enumerable});return s};var um=(s,e,t)=>(t=s!=null?im(om(s)):{},cm(e||!s||!s.__esModule?Qu(t,"default",{value:s,enumerable:!0}):t,s));var Te,oe=lm(()=>{Te=[{id:"knight",file:"knight.glb",name:"Knight",kind:"character",credit:"Kay Lousberg (KayKit Adventurers)",defaultClip:"Walking_A"},{id:"mage",file:"mage.glb",name:"Mage",kind:"character",credit:"Kay Lousberg (KayKit Adventurers)",defaultClip:"Walking_A"},{id:"skeleton",file:"skeleton.glb",name:"Skeleton warrior",kind:"character",credit:"Kay Lousberg (KayKit Skeletons)",defaultClip:"Walking_A"},{id:"robot",file:"RobotExpressive.glb",name:"Robot",kind:"character",credit:"Tom\xE1s Laulh\xE9 (Quaternius), modified by Don McCurdy",defaultClip:"Walking"},{id:"taxi",file:"car_taxi.glb",name:"Taxi",kind:"prop",credit:"Kay Lousberg (KayKit City Builder Bits)",defaultClip:null},{id:"building-a",file:"building_A.glb",name:"Building A",kind:"prop",credit:"Kay Lousberg (KayKit City Builder Bits)",defaultClip:null},{id:"chest",file:"chest.glb",name:"Chest",kind:"prop",credit:"Kay Lousberg (KayKit Dungeon Remastered)",defaultClip:null}]});var hp=Xa((qw,Sa)=>{oe();var up=up||function(s){return Buffer.from(s).toString("base64")};function __(s){var e=this,t=Math.round,n=Math.floor,i=new Array(64),r=new Array(64),o=new Array(64),a=new Array(64),l,c,u,h,f=new Array(65535),d=new Array(65535),p=new Array(64),m=new Array(64),g=[],x=0,w=7,v=new Array(64),_=new Array(64),y=new Array(64),A=new Array(256),b=new Array(2048),T,E=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],L=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],P=[0,1,2,3,4,5,6,7,8,9,10,11],M=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],C=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],D=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],S=[0,1,2,3,4,5,6,7,8,9,10,11],I=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],N=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function O(k){for(var ee=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],se=0;se<64;se++){var re=n((ee[se]*k+50)/100);re<1?re=1:re>255&&(re=255),i[E[se]]=re}for(var ie=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],le=0;le<64;le++){var fe=n((ie[le]*k+50)/100);fe<1?fe=1:fe>255&&(fe=255),r[E[le]]=fe}for(var me=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],J=0,ae=0;ae<8;ae++)for(var V=0;V<8;V++)o[J]=1/(i[E[J]]*me[ae]*me[V]*8),a[J]=1/(r[E[J]]*me[ae]*me[V]*8),J++}function z(k,ee){for(var se=0,re=0,ie=new Array,le=1;le<=16;le++){for(var fe=1;fe<=k[le];fe++)ie[ee[re]]=[],ie[ee[re]][0]=se,ie[ee[re]][1]=le,re++,se++;se*=2}return ie}function Z(){l=z(L,P),c=z(D,S),u=z(M,C),h=z(I,N)}function j(){for(var k=1,ee=2,se=1;se<=15;se++){for(var re=k;re<ee;re++)d[32767+re]=se,f[32767+re]=[],f[32767+re][1]=se,f[32767+re][0]=re;for(var ie=-(ee-1);ie<=-k;ie++)d[32767+ie]=se,f[32767+ie]=[],f[32767+ie][1]=se,f[32767+ie][0]=ee-1+ie;k<<=1,ee<<=1}}function $(){for(var k=0;k<256;k++)b[k]=19595*k,b[k+256>>0]=38470*k,b[k+512>>0]=7471*k+32768,b[k+768>>0]=-11059*k,b[k+1024>>0]=-21709*k,b[k+1280>>0]=32768*k+8421375,b[k+1536>>0]=-27439*k,b[k+1792>>0]=-5329*k}function G(k){for(var ee=k[0],se=k[1]-1;se>=0;)ee&1<<se&&(x|=1<<w),se--,w--,w<0&&(x==255?(B(255),B(0)):B(x),w=7,x=0)}function B(k){g.push(k)}function F(k){B(k>>8&255),B(k&255)}function H(k,ee){var se,re,ie,le,fe,me,J,ae,V=0,te,ue=8,we=64;for(te=0;te<ue;++te){se=k[V],re=k[V+1],ie=k[V+2],le=k[V+3],fe=k[V+4],me=k[V+5],J=k[V+6],ae=k[V+7];var ye=se+ae,be=se-ae,Re=re+J,ve=re-J,Se=ie+me,Xe=ie-me,Ne=le+fe,nt=le-fe,it=ye+Ne,Et=ye-Ne,Tt=Re+Se,Ht=Re-Se;k[V]=it+Tt,k[V+4]=it-Tt;var wn=(Ht+Et)*.707106781;k[V+2]=Et+wn,k[V+6]=Et-wn,it=nt+Xe,Tt=Xe+ve,Ht=ve+be;var ln=(it-Ht)*.382683433,zn=.5411961*it+ln,cn=1.306562965*Ht+ln,bn=Tt*.707106781,un=be+bn,yi=be-bn;k[V+5]=yi+zn,k[V+3]=yi-zn,k[V+1]=un+cn,k[V+7]=un-cn,V+=8}for(V=0,te=0;te<ue;++te){se=k[V],re=k[V+8],ie=k[V+16],le=k[V+24],fe=k[V+32],me=k[V+40],J=k[V+48],ae=k[V+56];var js=se+ae,Wr=se-ae,Wi=re+J,Xi=re-J,Xr=ie+me,$r=ie-me,qr=le+fe,Va=le-fe,vi=js+qr,Yr=js-qr,$i=Wi+Xr,qi=Wi-Xr;k[V]=vi+$i,k[V+32]=vi-$i;var Ks=(qi+Yr)*.707106781;k[V+16]=Yr+Ks,k[V+48]=Yr-Ks,vi=Va+$r,$i=$r+Xi,qi=Xi+Wr;var Yi=(vi-qi)*.382683433,Js=.5411961*vi+Yi,Qs=1.306562965*qi+Yi,eo=$i*.707106781,Zi=Wr+eo,ji=Wr-eo;k[V+40]=ji+Js,k[V+24]=ji-Js,k[V+8]=Zi+Qs,k[V+56]=Zi-Qs,V++}var Vn;for(te=0;te<we;++te)Vn=k[te]*ee[te],p[te]=Vn>0?Vn+.5|0:Vn-.5|0;return p}function q(){F(65504),F(16),B(74),B(70),B(73),B(70),B(0),B(1),B(1),B(0),F(1),F(1),B(0),B(0)}function W(k){if(k){F(65505),k[0]===69&&k[1]===120&&k[2]===105&&k[3]===102?F(k.length+2):(F(k.length+5+2),B(69),B(120),B(105),B(102),B(0));for(var ee=0;ee<k.length;ee++)B(k[ee])}}function K(k,ee){F(65472),F(17),B(8),F(ee),F(k),B(3),B(1),B(17),B(0),B(2),B(17),B(1),B(3),B(17),B(1)}function ne(){F(65499),F(132),B(0);for(var k=0;k<64;k++)B(i[k]);B(1);for(var ee=0;ee<64;ee++)B(r[ee])}function X(){F(65476),F(418),B(0);for(var k=0;k<16;k++)B(L[k+1]);for(var ee=0;ee<=11;ee++)B(P[ee]);B(16);for(var se=0;se<16;se++)B(M[se+1]);for(var re=0;re<=161;re++)B(C[re]);B(1);for(var ie=0;ie<16;ie++)B(D[ie+1]);for(var le=0;le<=11;le++)B(S[le]);B(17);for(var fe=0;fe<16;fe++)B(I[fe+1]);for(var me=0;me<=161;me++)B(N[me])}function Y(k){typeof k>"u"||k.constructor!==Array||k.forEach(ee=>{if(typeof ee=="string"){F(65534);var se=ee.length;F(se+2);var re;for(re=0;re<se;re++)B(ee.charCodeAt(re))}})}function xe(){F(65498),F(12),B(3),B(1),B(0),B(2),B(17),B(3),B(17),B(0),B(63),B(0)}function he(k,ee,se,re,ie){for(var le=ie[0],fe=ie[240],me,J=16,ae=63,V=64,te=H(k,ee),ue=0;ue<V;++ue)m[E[ue]]=te[ue];var we=m[0]-se;se=m[0],we==0?G(re[0]):(me=32767+we,G(re[d[me]]),G(f[me]));for(var ye=63;ye>0&&m[ye]==0;ye--);if(ye==0)return G(le),se;for(var be=1,Re;be<=ye;){for(var ve=be;m[be]==0&&be<=ye;++be);var Se=be-ve;if(Se>=J){Re=Se>>4;for(var Xe=1;Xe<=Re;++Xe)G(fe);Se=Se&15}me=32767+m[be],G(ie[(Se<<4)+d[me]]),G(f[me]),be++}return ye!=ae&&G(le),se}function _e(){for(var k=String.fromCharCode,ee=0;ee<256;ee++)A[ee]=k(ee)}this.encode=function(k,ee){var se=new Date().getTime();ee&&Ce(ee),g=new Array,x=0,w=7,F(65496),q(),Y(k.comments),W(k.exifBuffer),ne(),K(k.width,k.height),X(),xe();var re=0,ie=0,le=0;x=0,w=7,this.encode.displayName="_encode_";for(var fe=k.data,me=k.width,J=k.height,ae=me*4,V=me*3,te,ue=0,we,ye,be,Re,ve,Se,Xe,Ne;ue<J;){for(te=0;te<ae;){for(Re=ae*ue+te,ve=Re,Se=-1,Xe=0,Ne=0;Ne<64;Ne++)Xe=Ne>>3,Se=(Ne&7)*4,ve=Re+Xe*ae+Se,ue+Xe>=J&&(ve-=ae*(ue+1+Xe-J)),te+Se>=ae&&(ve-=te+Se-ae+4),we=fe[ve++],ye=fe[ve++],be=fe[ve++],v[Ne]=(b[we]+b[ye+256>>0]+b[be+512>>0]>>16)-128,_[Ne]=(b[we+768>>0]+b[ye+1024>>0]+b[be+1280>>0]>>16)-128,y[Ne]=(b[we+1280>>0]+b[ye+1536>>0]+b[be+1792>>0]>>16)-128;re=he(v,o,re,l,u),ie=he(_,a,ie,c,h),le=he(y,a,le,c,h),te+=32}ue+=8}if(w>=0){var nt=[];nt[1]=w+1,nt[0]=(1<<w+1)-1,G(nt)}if(F(65497),typeof Sa>"u")return new Uint8Array(g);return Buffer.from(g);var it,Et};function Ce(k){if(k<=0&&(k=1),k>100&&(k=100),T!=k){var ee=0;k<50?ee=Math.floor(5e3/k):ee=Math.floor(200-k*2),O(ee),T=k}}function ke(){var k=new Date().getTime();s||(s=50),_e(),Z(),j(),$(),Ce(s);var ee=new Date().getTime()-k}ke()}typeof Sa<"u"?Sa.exports=cp:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=cp);function cp(s,e){typeof e>"u"&&(e=50);var t=new __(e),n=t.encode(s,e);return{data:n,width:s.width,height:s.height}}});var dp=Xa((Zw,Lu)=>{oe();var Pu=function(){"use strict";var e=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),t=4017,n=799,i=3406,r=2276,o=1567,a=3784,l=5793,c=2896;function u(){}function h(w,v){for(var _=0,y=[],A,b,T=16;T>0&&!w[T-1];)T--;y.push({children:[],index:0});var E=y[0],L;for(A=0;A<T;A++){for(b=0;b<w[A];b++){for(E=y.pop(),E.children[E.index]=v[_];E.index>0;){if(y.length===0)throw new Error("Could not recreate Huffman Table");E=y.pop()}for(E.index++,y.push(E);y.length<=A;)y.push(L={children:[],index:0}),E.children[E.index]=L.children,E=L;_++}A+1<T&&(y.push(L={children:[],index:0}),E.children[E.index]=L.children,E=L)}return y[0].children}function f(w,v,_,y,A,b,T,E,L,P){var M=_.precision,C=_.samplesPerLine,D=_.scanLines,S=_.mcusPerLine,I=_.progressive,N=_.maxH,O=_.maxV,z=v,Z=0,j=0;function $(){if(j>0)return j--,Z>>j&1;if(Z=w[v++],Z==255){var V=w[v++];if(V)throw new Error("unexpected marker: "+(Z<<8|V).toString(16))}return j=7,Z>>>7}function G(V){for(var te=V,ue;(ue=$())!==null;){if(te=te[ue],typeof te=="number")return te;if(typeof te!="object")throw new Error("invalid huffman sequence")}return null}function B(V){for(var te=0;V>0;){var ue=$();if(ue===null)return;te=te<<1|ue,V--}return te}function F(V){var te=B(V);return te>=1<<V-1?te:te+(-1<<V)+1}function H(V,te){var ue=G(V.huffmanTableDC),we=ue===0?0:F(ue);te[0]=V.pred+=we;for(var ye=1;ye<64;){var be=G(V.huffmanTableAC),Re=be&15,ve=be>>4;if(Re===0){if(ve<15)break;ye+=16;continue}ye+=ve;var Se=e[ye];te[Se]=F(Re),ye++}}function q(V,te){var ue=G(V.huffmanTableDC),we=ue===0?0:F(ue)<<L;te[0]=V.pred+=we}function W(V,te){te[0]|=$()<<L}var K=0;function ne(V,te){if(K>0){K--;return}for(var ue=b,we=T;ue<=we;){var ye=G(V.huffmanTableAC),be=ye&15,Re=ye>>4;if(be===0){if(Re<15){K=B(Re)+(1<<Re)-1;break}ue+=16;continue}ue+=Re;var ve=e[ue];te[ve]=F(be)*(1<<L),ue++}}var X=0,Y;function xe(V,te){for(var ue=b,we=T,ye=0;ue<=we;){var be=e[ue],Re=te[be]<0?-1:1;switch(X){case 0:var ve=G(V.huffmanTableAC),Se=ve&15,ye=ve>>4;if(Se===0)ye<15?(K=B(ye)+(1<<ye),X=4):(ye=16,X=1);else{if(Se!==1)throw new Error("invalid ACn encoding");Y=F(Se),X=ye?2:3}continue;case 1:case 2:te[be]?te[be]+=($()<<L)*Re:(ye--,ye===0&&(X=X==2?3:0));break;case 3:te[be]?te[be]+=($()<<L)*Re:(te[be]=Y<<L,X=0);break;case 4:te[be]&&(te[be]+=($()<<L)*Re);break}ue++}X===4&&(K--,K===0&&(X=0))}function he(V,te,ue,we,ye){var be=ue/S|0,Re=ue%S,ve=be*V.v+we,Se=Re*V.h+ye;V.blocks[ve]===void 0&&P.tolerantDecoding||te(V,V.blocks[ve][Se])}function _e(V,te,ue){var we=ue/V.blocksPerLine|0,ye=ue%V.blocksPerLine;V.blocks[we]===void 0&&P.tolerantDecoding||te(V,V.blocks[we][ye])}var Ce=y.length,ke,k,ee,se,re,ie;I?b===0?ie=E===0?q:W:ie=E===0?ne:xe:ie=H;var le=0,fe,me;Ce==1?me=y[0].blocksPerLine*y[0].blocksPerColumn:me=S*_.mcusPerColumn,A||(A=me);for(var J,ae;le<me;){for(k=0;k<Ce;k++)y[k].pred=0;if(K=0,Ce==1)for(ke=y[0],re=0;re<A;re++)_e(ke,ie,le),le++;else for(re=0;re<A;re++){for(k=0;k<Ce;k++)for(ke=y[k],J=ke.h,ae=ke.v,ee=0;ee<ae;ee++)for(se=0;se<J;se++)he(ke,ie,le,ee,se);if(le++,le===me)break}if(le===me)do{if(w[v]===255&&w[v+1]!==0)break;v+=1}while(v<w.length-2);if(j=0,fe=w[v]<<8|w[v+1],fe<65280)throw new Error("marker was not found");if(fe>=65488&&fe<=65495)v+=2;else break}return v-z}function d(w,v){var _=[],y=v.blocksPerLine,A=v.blocksPerColumn,b=y<<3,T=new Int32Array(64),E=new Uint8Array(64);function L(z,Z,j){var $=v.quantizationTable,G,B,F,H,q,W,K,ne,X,Y=j,xe;for(xe=0;xe<64;xe++)Y[xe]=z[xe]*$[xe];for(xe=0;xe<8;++xe){var he=8*xe;if(Y[1+he]==0&&Y[2+he]==0&&Y[3+he]==0&&Y[4+he]==0&&Y[5+he]==0&&Y[6+he]==0&&Y[7+he]==0){X=l*Y[0+he]+512>>10,Y[0+he]=X,Y[1+he]=X,Y[2+he]=X,Y[3+he]=X,Y[4+he]=X,Y[5+he]=X,Y[6+he]=X,Y[7+he]=X;continue}G=l*Y[0+he]+128>>8,B=l*Y[4+he]+128>>8,F=Y[2+he],H=Y[6+he],q=c*(Y[1+he]-Y[7+he])+128>>8,ne=c*(Y[1+he]+Y[7+he])+128>>8,W=Y[3+he]<<4,K=Y[5+he]<<4,X=G-B+1>>1,G=G+B+1>>1,B=X,X=F*a+H*o+128>>8,F=F*o-H*a+128>>8,H=X,X=q-K+1>>1,q=q+K+1>>1,K=X,X=ne+W+1>>1,W=ne-W+1>>1,ne=X,X=G-H+1>>1,G=G+H+1>>1,H=X,X=B-F+1>>1,B=B+F+1>>1,F=X,X=q*r+ne*i+2048>>12,q=q*i-ne*r+2048>>12,ne=X,X=W*n+K*t+2048>>12,W=W*t-K*n+2048>>12,K=X,Y[0+he]=G+ne,Y[7+he]=G-ne,Y[1+he]=B+K,Y[6+he]=B-K,Y[2+he]=F+W,Y[5+he]=F-W,Y[3+he]=H+q,Y[4+he]=H-q}for(xe=0;xe<8;++xe){var _e=xe;if(Y[8+_e]==0&&Y[16+_e]==0&&Y[24+_e]==0&&Y[32+_e]==0&&Y[40+_e]==0&&Y[48+_e]==0&&Y[56+_e]==0){X=l*j[xe+0]+8192>>14,Y[0+_e]=X,Y[8+_e]=X,Y[16+_e]=X,Y[24+_e]=X,Y[32+_e]=X,Y[40+_e]=X,Y[48+_e]=X,Y[56+_e]=X;continue}G=l*Y[0+_e]+2048>>12,B=l*Y[32+_e]+2048>>12,F=Y[16+_e],H=Y[48+_e],q=c*(Y[8+_e]-Y[56+_e])+2048>>12,ne=c*(Y[8+_e]+Y[56+_e])+2048>>12,W=Y[24+_e],K=Y[40+_e],X=G-B+1>>1,G=G+B+1>>1,B=X,X=F*a+H*o+2048>>12,F=F*o-H*a+2048>>12,H=X,X=q-K+1>>1,q=q+K+1>>1,K=X,X=ne+W+1>>1,W=ne-W+1>>1,ne=X,X=G-H+1>>1,G=G+H+1>>1,H=X,X=B-F+1>>1,B=B+F+1>>1,F=X,X=q*r+ne*i+2048>>12,q=q*i-ne*r+2048>>12,ne=X,X=W*n+K*t+2048>>12,W=W*t-K*n+2048>>12,K=X,Y[0+_e]=G+ne,Y[56+_e]=G-ne,Y[8+_e]=B+K,Y[48+_e]=B-K,Y[16+_e]=F+W,Y[40+_e]=F-W,Y[24+_e]=H+q,Y[32+_e]=H-q}for(xe=0;xe<64;++xe){var Ce=128+(Y[xe]+8>>4);Z[xe]=Ce<0?0:Ce>255?255:Ce}}x(b*A*8);for(var P,M,C=0;C<A;C++){var D=C<<3;for(P=0;P<8;P++)_.push(new Uint8Array(b));for(var S=0;S<y;S++){L(v.blocks[C][S],E,T);var I=0,N=S<<3;for(M=0;M<8;M++){var O=_[D+M];for(P=0;P<8;P++)O[N+P]=E[I++]}}}return _}function p(w){return w<0?0:w>255?255:w}u.prototype={load:function(v){var _=new XMLHttpRequest;_.open("GET",v,!0),_.responseType="arraybuffer",_.onload=function(){var y=new Uint8Array(_.response||_.mozResponseArrayBuffer);this.parse(y),this.onload&&this.onload()}.bind(this),_.send(null)},parse:function(v){var _=this.opts.maxResolutionInMP*1e3*1e3,y=0,A=v.length;function b(){var ve=v[y]<<8|v[y+1];return y+=2,ve}function T(){var ve=b(),Se=v.subarray(y,y+ve-2);return y+=Se.length,Se}function E(ve){var Se=1,Xe=1,Ne,nt;for(nt in ve.components)ve.components.hasOwnProperty(nt)&&(Ne=ve.components[nt],Se<Ne.h&&(Se=Ne.h),Xe<Ne.v&&(Xe=Ne.v));var it=Math.ceil(ve.samplesPerLine/8/Se),Et=Math.ceil(ve.scanLines/8/Xe);for(nt in ve.components)if(ve.components.hasOwnProperty(nt)){Ne=ve.components[nt];var Tt=Math.ceil(Math.ceil(ve.samplesPerLine/8)*Ne.h/Se),Ht=Math.ceil(Math.ceil(ve.scanLines/8)*Ne.v/Xe),wn=it*Ne.h,ln=Et*Ne.v,zn=ln*wn,cn=[];x(zn*256);for(var bn=0;bn<ln;bn++){for(var un=[],yi=0;yi<wn;yi++)un.push(new Int32Array(64));cn.push(un)}Ne.blocksPerLine=Tt,Ne.blocksPerColumn=Ht,Ne.blocks=cn}ve.maxH=Se,ve.maxV=Xe,ve.mcusPerLine=it,ve.mcusPerColumn=Et}var L=null,P=null,M=null,C,D,S=[],I=[],N=[],O=[],z=b(),Z=-1;if(this.comments=[],z!=65496)throw new Error("SOI not found");for(z=b();z!=65497;){var j,$,G;switch(z){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var B=T();if(z===65534){var F=String.fromCharCode.apply(null,B);this.comments.push(F)}z===65504&&B[0]===74&&B[1]===70&&B[2]===73&&B[3]===70&&B[4]===0&&(L={version:{major:B[5],minor:B[6]},densityUnits:B[7],xDensity:B[8]<<8|B[9],yDensity:B[10]<<8|B[11],thumbWidth:B[12],thumbHeight:B[13],thumbData:B.subarray(14,14+3*B[12]*B[13])}),z===65505&&B[0]===69&&B[1]===120&&B[2]===105&&B[3]===102&&B[4]===0&&(this.exifBuffer=B.subarray(5,B.length)),z===65518&&B[0]===65&&B[1]===100&&B[2]===111&&B[3]===98&&B[4]===101&&B[5]===0&&(P={version:B[6],flags0:B[7]<<8|B[8],flags1:B[9]<<8|B[10],transformCode:B[11]});break;case 65499:for(var H=b(),q=H+y-2;y<q;){var W=v[y++];x(256);var K=new Int32Array(64);if(W>>4)if(W>>4===1)for($=0;$<64;$++){var ne=e[$];K[ne]=b()}else throw new Error("DQT: invalid table spec");else for($=0;$<64;$++){var ne=e[$];K[ne]=v[y++]}S[W&15]=K}break;case 65472:case 65473:case 65474:b(),C={},C.extended=z===65473,C.progressive=z===65474,C.precision=v[y++],C.scanLines=b(),C.samplesPerLine=b(),C.components={},C.componentsOrder=[];var X=C.scanLines*C.samplesPerLine;if(X>_){var Y=Math.ceil((X-_)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${Y}MP`)}var xe=v[y++],he,_e=0,Ce=0;for(j=0;j<xe;j++){he=v[y];var ke=v[y+1]>>4,k=v[y+1]&15,ee=v[y+2];if(ke<=0||k<=0)throw new Error("Invalid sampling factor, expected values above 0");C.componentsOrder.push(he),C.components[he]={h:ke,v:k,quantizationIdx:ee},y+=3}E(C),I.push(C);break;case 65476:var se=b();for(j=2;j<se;){var re=v[y++],ie=new Uint8Array(16),le=0;for($=0;$<16;$++,y++)le+=ie[$]=v[y];x(16+le);var fe=new Uint8Array(le);for($=0;$<le;$++,y++)fe[$]=v[y];j+=17+le,(re>>4?N:O)[re&15]=h(ie,fe)}break;case 65501:b(),D=b();break;case 65500:b(),b();break;case 65498:var me=b(),J=v[y++],ae=[],V;for(j=0;j<J;j++){V=C.components[v[y++]];var te=v[y++];V.huffmanTableDC=O[te>>4],V.huffmanTableAC=N[te&15],ae.push(V)}var ue=v[y++],we=v[y++],ye=v[y++],be=f(v,y,C,ae,D,ue,we,ye>>4,ye&15,this.opts);y+=be;break;case 65535:v[y]!==255&&y--;break;default:if(v[y-3]==255&&v[y-2]>=192&&v[y-2]<=254){y-=3;break}else if(z===224||z==225){if(Z!==-1)throw new Error(`first unknown JPEG marker at offset ${Z.toString(16)}, second unknown JPEG marker ${z.toString(16)} at offset ${(y-1).toString(16)}`);Z=y-1;let ve=b();if(v[y+ve-2]===255){y+=ve-2;break}}throw new Error("unknown JPEG marker "+z.toString(16))}z=b()}if(I.length!=1)throw new Error("only single frame JPEGs supported");for(var j=0;j<I.length;j++){var Re=I[j].components;for(var $ in Re)Re[$].quantizationTable=S[Re[$].quantizationIdx],delete Re[$].quantizationIdx}this.width=C.samplesPerLine,this.height=C.scanLines,this.jfif=L,this.adobe=P,this.components=[];for(var j=0;j<C.componentsOrder.length;j++){var V=C.components[C.componentsOrder[j]];this.components.push({lines:d(C,V),scaleX:V.h/C.maxH,scaleY:V.v/C.maxV})}},getData:function(v,_){var y=this.width/v,A=this.height/_,b,T,E,L,P,M,C,D,S,I,N=0,O,z,Z,j,$,G,B,F,H,q,W,K=v*_*this.components.length;x(K);var ne=new Uint8Array(K);switch(this.components.length){case 1:for(b=this.components[0],I=0;I<_;I++)for(P=b.lines[0|I*b.scaleY*A],S=0;S<v;S++)O=P[0|S*b.scaleX*y],ne[N++]=O;break;case 2:for(b=this.components[0],T=this.components[1],I=0;I<_;I++)for(P=b.lines[0|I*b.scaleY*A],M=T.lines[0|I*T.scaleY*A],S=0;S<v;S++)O=P[0|S*b.scaleX*y],ne[N++]=O,O=M[0|S*T.scaleX*y],ne[N++]=O;break;case 3:for(W=!0,this.adobe&&this.adobe.transformCode?W=!0:typeof this.opts.colorTransform<"u"&&(W=!!this.opts.colorTransform),b=this.components[0],T=this.components[1],E=this.components[2],I=0;I<_;I++)for(P=b.lines[0|I*b.scaleY*A],M=T.lines[0|I*T.scaleY*A],C=E.lines[0|I*E.scaleY*A],S=0;S<v;S++)W?(O=P[0|S*b.scaleX*y],z=M[0|S*T.scaleX*y],Z=C[0|S*E.scaleX*y],F=p(O+1.402*(Z-128)),H=p(O-.3441363*(z-128)-.71413636*(Z-128)),q=p(O+1.772*(z-128))):(F=P[0|S*b.scaleX*y],H=M[0|S*T.scaleX*y],q=C[0|S*E.scaleX*y]),ne[N++]=F,ne[N++]=H,ne[N++]=q;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(W=!1,this.adobe&&this.adobe.transformCode?W=!0:typeof this.opts.colorTransform<"u"&&(W=!!this.opts.colorTransform),b=this.components[0],T=this.components[1],E=this.components[2],L=this.components[3],I=0;I<_;I++)for(P=b.lines[0|I*b.scaleY*A],M=T.lines[0|I*T.scaleY*A],C=E.lines[0|I*E.scaleY*A],D=L.lines[0|I*L.scaleY*A],S=0;S<v;S++)W?(O=P[0|S*b.scaleX*y],z=M[0|S*T.scaleX*y],Z=C[0|S*E.scaleX*y],j=D[0|S*L.scaleX*y],$=255-p(O+1.402*(Z-128)),G=255-p(O-.3441363*(z-128)-.71413636*(Z-128)),B=255-p(O+1.772*(z-128))):($=P[0|S*b.scaleX*y],G=M[0|S*T.scaleX*y],B=C[0|S*E.scaleX*y],j=D[0|S*L.scaleX*y]),ne[N++]=255-$,ne[N++]=255-G,ne[N++]=255-B,ne[N++]=255-j;break;default:throw new Error("Unsupported color mode")}return ne},copyToImageData:function(v,_){var y=v.width,A=v.height,b=v.data,T=this.getData(y,A),E=0,L=0,P,M,C,D,S,I,N,O,z;switch(this.components.length){case 1:for(M=0;M<A;M++)for(P=0;P<y;P++)C=T[E++],b[L++]=C,b[L++]=C,b[L++]=C,_&&(b[L++]=255);break;case 3:for(M=0;M<A;M++)for(P=0;P<y;P++)N=T[E++],O=T[E++],z=T[E++],b[L++]=N,b[L++]=O,b[L++]=z,_&&(b[L++]=255);break;case 4:for(M=0;M<A;M++)for(P=0;P<y;P++)S=T[E++],I=T[E++],C=T[E++],D=T[E++],N=255-p(S*(1-D/255)+D),O=255-p(I*(1-D/255)+D),z=255-p(C*(1-D/255)+D),b[L++]=N,b[L++]=O,b[L++]=z,_&&(b[L++]=255);break;default:throw new Error("Unsupported color mode")}}};var m=0,g=0;function x(w=0){var v=m+w;if(v>g){var _=Math.ceil((v-g)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${_}MB`)}m=v}return u.resetMaxMemoryUsage=function(w){m=0,g=w},u.getBytesAllocated=function(){return m},u.requestMemoryAllocation=x,u}();typeof Lu<"u"?Lu.exports=fp:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=fp);function fp(s,e={}){var t={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...t,...e},i=new Uint8Array(s),r=new Pu;r.opts=n,Pu.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),r.parse(i);var o=n.formatAsRGBA?4:3,a=r.width*r.height*o;try{Pu.requestMemoryAllocation(a);var l={width:r.width,height:r.height,exifBuffer:r.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};r.comments.length>0&&(l.comments=r.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return r.copyToImageData(l,n.formatAsRGBA),l}});var mp=Xa((Kw,pp)=>{oe();var w_=hp(),b_=dp();pp.exports={encode:w_,decode:b_}});oe();oe();oe();oe();oe();var eh=3.141592653589793;function th(s){let e=s*s;return s*(1+e*(-1/6+e*(1/120+e*(-1/5040+e*(1/362880+e*(-1/39916800+e*(1/6227020800+e*(-1/1307674368e3+e*(1/355687428096e3)))))))))}function nh(s){let e=s*s;return 1+e*(-1/2+e*(1/24+e*(-1/720+e*(1/40320+e*(-1/3628800+e*(1/479001600+e*(-1/87178291200+e*(1/20922789888e3))))))))}function _t(s){let e=s-360*Math.floor(s/360),t=Math.floor(e/90)%4;e-=90*t;let n,i;if(e<=45){let r=e*(eh/180);n=th(r),i=nh(r)}else{let r=(90-e)*(eh/180);n=nh(r),i=th(r)}return t===0?[n,i]:t===1?[i,0-n]:t===2?[0-n,0-i]:[0-i,n]}function wi(s,e){let[t,n]=_t(s),[i,r]=_t(e);return{right:[n,0,-t],up:[-t*i,r,-n*i],back:[t*r,i,n*r]}}var $a=[1,4,8,16,32],Gt={side:{pitch:0,startAngle:0,label:"Side view (platformer)"},topdown30:{pitch:30,startAngle:0,label:"Top-down 30\xB0 (RPG, 3/4 view)"},topdown45:{pitch:45,startAngle:0,label:"Top-down 45\xB0"},isometric:{pitch:35.264,startAngle:45,label:"Isometric (true, 35.264\xB0)"},isometric30:{pitch:30,startAngle:45,label:"Isometric 2:1 (pixel-art, 30\xB0)"},top:{pitch:90,startAngle:0,label:"Top (straight down)"}},fm=["S","SbW","SSW","SWbS","SW","SWbW","WSW","WbS","W","WbN","WNW","NWbW","NW","NWbN","NNW","NbW","N","NbE","NNE","NEbN","NE","NEbE","ENE","EbN","E","EbS","ESE","SEbE","SE","SEbS","SSE","SbE"];function ro(s){let e=s-360*Math.floor(s/360);return e===360?0:e}function rh(s,e={}){let t=Math.floor(s);if(!(t>=1))throw new Error(`Invalid direction count: ${s}`);let n=e.startAngle===void 0?0:e.startAngle,i=e.clockwise===!1?-1:1,r=[];for(let o=0;o<t;o++)r.push(ro(n+i*o*360/t));return r}function sh(s){let e=ro(s),t=e/11.25,n=Math.round(t);return Math.abs(t-n)<1e-6?fm[n%32]:`deg${String(Math.round(e*100)/100).padStart(3,"0")}`}function qa(s,e={}){return rh(s,e).map((t,n)=>({index:n,yaw:t,name:sh(t)}))}function Ya(s){let e=s.max[0]-s.min[0],t=s.max[2]-s.min[2];return{x:(s.min[0]+s.max[0])/2,y:s.min[1],z:(s.min[2]+s.max[2])/2,radius:(e>t?e:t)/2}}function ih(s,e,t,n){let i=ro(e)/s.step,r=Math.round(i);if(Math.abs(i-r)>1e-6)return null;let o=s.min.length,a=r%o,l=Math.floor(r/o)%2===1,[c,u]=_t(a*s.step),h=t*u-n*c,f=s.min[a]-h,d=s.max[a]-h;return l?[-d,-f]:[f,d]}function Za(s,e,t,n,i,r={}){let o=r.padding===void 0?2:r.padding,a=r.zoom>0?r.zoom:1,l=r.shadowRadius>0?r.shadowRadius:0,c=r.shadowMinRatio===void 0?.3:r.shadowMinRatio,{min:u,max:h}=s,f=(u[0]+h[0])/2,d=(u[1]+h[1])/2,p=(u[2]+h[2])/2,m=t&&t.length?t:[0],g=0,x=1/0,w=-1/0,[v,_]=_t(e),y=s.extents&&s.extents.step>0?s.extents:null;for(let D of m){if(y){let N=ih(y,D,f,p),O=ih(y,D-90,f,p);if(N&&O){N[1]>g&&(g=N[1]),-N[0]>g&&(g=-N[0]);let z=_*(u[1]-d)-v*(v>=0?O[1]:O[0]),Z=_*(h[1]-d)-v*(v>=0?O[0]:O[1]);if(y.vMin&&y.pitch===e){let j=Math.round(ro(D)/y.step)%y.vMin.length,[$,G]=_t(j*y.step),B=_*d-v*(f*$+p*G);z=y.vMin[j]-B,Z=y.vMax[j]-B}z<x&&(x=z),Z>w&&(w=Z);continue}}let{right:S,up:I}=wi(D,e);for(let N=0;N<8;N++){let O=(N&1?h[0]:u[0])-f,z=(N&2?h[1]:u[1])-d,Z=(N&4?h[2]:u[2])-p,j=S[0]*O+S[1]*z+S[2]*Z,$=I[0]*O+I[1]*z+I[2]*Z;j>g&&(g=j),-j>g&&(g=-j),$<x&&(x=$),$>w&&(w=$)}}if(l>0){let D=v<0?-v:v;D<c&&(D=c);let S=_*(u[1]-d);l>g&&(g=l),S-l*D<x&&(x=S-l*D),S+l*D>w&&(w=S+l*D)}let A=Math.max(1,n-2*o),b=Math.max(1,i-2*o),T=w-x,E=2*g,L=Math.max(T*i/b,E*i/A);L>0||(L=1),L/=a;let P=i/L,M=d,C=i/2;if(_>1e-6){M=d+(x+w)/2/_;let D=i/2+_*P*(M-u[1]);C=Math.round(D),M=u[1]+(C-i/2)/(_*P)}return{center:[f,M,p],worldHeight:L,scale:P,groundPixel:[n/2,C]}}oe();var bi=[{id:"pico-8",name:"PICO-8",author:"Lexaloffle Games (Joseph White)",source:"https://lospec.com/palette-list/pico-8",colors:["#000000","#1d2b53","#7e2553","#008751","#ab5236","#5f574f","#c2c3c7","#fff1e8","#ff004d","#ffa300","#ffec27","#00e436","#29adff","#83769c","#ff77a8","#ffccaa"]},{id:"dawnbringer-16",name:"DawnBringer 16",author:"DawnBringer",source:"https://lospec.com/palette-list/dawnbringer-16",colors:["#140c1c","#442434","#30346d","#4e4a4e","#854c30","#346524","#d04648","#757161","#597dce","#d27d2c","#8595a1","#6daa2c","#d2aa99","#6dc2ca","#dad45e","#deeed6"]},{id:"dawnbringer-32",name:"DawnBringer 32",author:"DawnBringer",source:"https://lospec.com/palette-list/dawnbringer-32",colors:["#000000","#222034","#45283c","#663931","#8f563b","#df7126","#d9a066","#eec39a","#fbf236","#99e550","#6abe30","#37946e","#4b692f","#524b24","#323c39","#3f3f74","#306082","#5b6ee1","#639bff","#5fcde4","#cbdbfc","#ffffff","#9badb7","#847e87","#696a6a","#595652","#76428a","#ac3232","#d95763","#d77bba","#8f974a","#8a6f30"]},{id:"sweetie-16",name:"Sweetie 16",author:"GrafxKid",source:"https://lospec.com/palette-list/sweetie-16",colors:["#1a1c2c","#5d275d","#b13e53","#ef7d57","#ffcd75","#a7f070","#38b764","#257179","#29366f","#3b5dc9","#41a6f6","#73eff7","#f4f4f4","#94b0c2","#566c86","#333c57"]},{id:"endesga-32",name:"Endesga 32",author:"ENDESGA",source:"https://lospec.com/palette-list/endesga-32",colors:["#be4a2f","#d77643","#ead4aa","#e4a672","#b86f50","#733e39","#3e2731","#a22633","#e43b44","#f77622","#feae34","#fee761","#63c74d","#3e8948","#265c42","#193c3e","#124e89","#0099db","#2ce8f5","#ffffff","#c0cbdc","#8b9bb4","#5a6988","#3a4466","#262b44","#181425","#ff0044","#68386c","#b55088","#f6757a","#e8b796","#c28569"]},{id:"endesga-64",name:"Endesga 64",author:"ENDESGA",source:"https://lospec.com/palette-list/endesga-64",colors:["#ff0040","#131313","#1b1b1b","#272727","#3d3d3d","#5d5d5d","#858585","#b4b4b4","#ffffff","#c7cfdd","#92a1b9","#657392","#424c6e","#2a2f4e","#1a1932","#0e071b","#1c121c","#391f21","#5d2c28","#8a4836","#bf6f4a","#e69c69","#f6ca9f","#f9e6cf","#edab50","#e07438","#c64524","#8e251d","#ff5000","#ed7614","#ffa214","#ffc825","#ffeb57","#d3fc7e","#99e65f","#5ac54f","#33984b","#1e6f50","#134c4c","#0c2e44","#00396d","#0069aa","#0098dc","#00cdf9","#0cf1ff","#94fdff","#fdd2ed","#f389f5","#db3ffd","#7a09fa","#3003d9","#0c0293","#03193f","#3b1443","#622461","#93388f","#ca52c9","#c85086","#f68187","#f5555d","#ea323c","#c42430","#891e2b","#571c27"]},{id:"aap-64",name:"AAP-64",author:"Adigun A. Polack",source:"https://lospec.com/palette-list/aap-64",colors:["#060608","#141013","#3b1725","#73172d","#b4202a","#df3e23","#fa6a0a","#f9a31b","#ffd541","#fffc40","#d6f264","#9cdb43","#59c135","#14a02e","#1a7a3e","#24523b","#122020","#143464","#285cc4","#249fde","#20d6c7","#a6fcdb","#ffffff","#fef3c0","#fad6b8","#f5a097","#e86a73","#bc4a9b","#793a80","#403353","#242234","#221c1a","#322b28","#71413b","#bb7547","#dba463","#f4d29c","#dae0ea","#b3b9d1","#8b93af","#6d758d","#4a5462","#333941","#422433","#5b3138","#8e5252","#ba756a","#e9b5a3","#e3e6ff","#b9bffb","#849be4","#588dbe","#477d85","#23674e","#328464","#5daf8d","#92dcba","#cdf7e2","#e4d2aa","#c7b08b","#a08662","#796755","#5a4e44","#423934"]},{id:"resurrect-64",name:"Resurrect 64",author:"Kerrie Lake",source:"https://lospec.com/palette-list/resurrect-64",colors:["#2e222f","#3e3546","#625565","#966c6c","#ab947a","#694f62","#7f708a","#9babb2","#c7dcd0","#ffffff","#6e2727","#b33831","#ea4f36","#f57d4a","#ae2334","#e83b3b","#fb6b1d","#f79617","#f9c22b","#7a3045","#9e4539","#cd683d","#e6904e","#fbb954","#4c3e24","#676633","#a2a947","#d5e04b","#fbff86","#165a4c","#239063","#1ebc73","#91db69","#cddf6c","#313638","#374e4a","#547e64","#92a984","#b2ba90","#0b5e65","#0b8a8f","#0eaf9b","#30e1b9","#8ff8e2","#323353","#484a77","#4d65b4","#4d9be6","#8fd3ff","#45293f","#6b3e75","#905ea9","#a884f3","#eaaded","#753c54","#a24b6f","#cf657f","#ed8099","#831c5d","#c32454","#f04f78","#f68181","#fca790","#fdcbb0"]},{id:"apollo",name:"Apollo",author:"AdamCYounis",source:"https://lospec.com/palette-list/apollo",colors:["#172038","#253a5e","#3c5e8b","#4f8fba","#73bed3","#a4dddb","#19332d","#25562e","#468232","#75a743","#a8ca58","#d0da91","#4d2b32","#7a4841","#ad7757","#c09473","#d7b594","#e7d5b3","#341c27","#602c2c","#884b2b","#be772b","#de9e41","#e8c170","#241527","#411d31","#752438","#a53030","#cf573c","#da863e","#1e1d39","#402751","#7a367b","#a23e8c","#c65197","#df84a5","#090a14","#10141f","#151d28","#202e37","#394a50","#577277","#819796","#a8b5b2","#c7cfcc","#ebede9"]},{id:"nintendo-gameboy-bgb",name:"Game Boy DMG greens (BGB)",author:"Nintendo hardware; values from the BGB emulator",source:"https://lospec.com/palette-list/nintendo-gameboy-bgb",colors:["#081820","#346856","#88c070","#e0f8d0"]},{id:"kirokaze-gameboy",name:"Kirokaze Gameboy",author:"Kirokaze",source:"https://lospec.com/palette-list/kirokaze-gameboy",colors:["#332c50","#46878f","#94e344","#e2f3e4"]},{id:"ice-cream-gb",name:"Ice Cream GB",author:"Kerrie Lake",source:"https://lospec.com/palette-list/ice-cream-gb",colors:["#7c3f58","#eb6b6f","#f9a875","#fff6d3"]},{id:"color-graphics-adapter",name:"CGA 16 colours",author:"IBM",source:"https://lospec.com/palette-list/color-graphics-adapter",colors:["#000000","#555555","#aaaaaa","#ffffff","#0000aa","#5555ff","#00aa00","#55ff55","#00aaaa","#55ffff","#aa0000","#ff5555","#aa00aa","#ff55ff","#aa5500","#ffff55"]},{id:"1bit-black-and-white",name:"1-bit black and white",author:"Traditional",source:"https://lospec.com/palette-list/1bit-black-and-white",colors:["#000000","#ffffff"]},{id:"spritelathe-ember-8",name:"Spritelathe Ember 8",author:"Spritelathe",source:"Spritelathe",colors:["#29081a","#5a092a","#8b172d","#b73726","#da6121","#f1913e","#fdc278","#fdf1d7"]},{id:"spritelathe-moss-8",name:"Spritelathe Moss 8",author:"Spritelathe",source:"Spritelathe",colors:["#001c1f","#003e39","#006049","#008254","#3ba25e","#82bf72","#beda97","#f1f5de"]},{id:"spritelathe-tide-8",name:"Spritelathe Tide 8",author:"Spritelathe",source:"Spritelathe",colors:["#14122a","#222b5b","#254a8a","#1e6eb0","#2095cd","#4abbe1","#87deef","#def8f9"]},{id:"spritelathe-slate-8",name:"Spritelathe Slate 8",author:"Spritelathe",source:"Spritelathe",colors:["#14161a","#293138","#3f5054","#5b6f6d","#7e8f86","#a6afa1","#cfcfc3","#f4f1ee"]},{id:"spritelathe-quartet-32",name:"Spritelathe Quartet 32",author:"Spritelathe",source:"Spritelathe",colors:["#29081a","#5a092a","#8b172d","#b73726","#da6121","#f1913e","#fdc278","#fdf1d7","#001c1f","#003e39","#006049","#008254","#3ba25e","#82bf72","#beda97","#f1f5de","#14122a","#222b5b","#254a8a","#1e6eb0","#2095cd","#4abbe1","#87deef","#def8f9","#14161a","#293138","#3f5054","#5b6f6d","#7e8f86","#a6afa1","#cfcfc3","#f4f1ee"]}];function es(s){return bi.find(e=>e.id===s)??null}oe();oe();var ot=256,er=128;function oh(){return{width:0,height:0,albedo:new Uint8Array(0),normal:new Float32Array(0),depth:new Float32Array(0),objectId:new Uint16Array(0),materialId:new Uint16Array(0),vx:new Float64Array(0),vy:new Float64Array(0),vz:new Float64Array(0),vn:new Float32Array(0)}}function dm(s,e,t,n){let i=e*t;s.depth.length<i&&(s.albedo=new Uint8Array(i*4),s.normal=new Float32Array(i*3),s.depth=new Float32Array(i),s.objectId=new Uint16Array(i),s.materialId=new Uint16Array(i)),s.vx.length<n&&(s.vx=new Float64Array(n),s.vy=new Float64Array(n),s.vz=new Float64Array(n),s.vn=new Float32Array(n*3)),s.width=e,s.height=t,s.albedo.fill(0,0,i*4),s.depth.fill(-1/0,0,i)}function ah(s,e,t,n,i=1){let r=i<1?1:Math.floor(i),o=t.width*r,a=t.height*r,l=s.vertexCount,c=s.triangleCount;dm(n,o,a,l);let{right:u,up:h,back:f}=wi(t.yaw,t.pitch),d=t.center[0],p=t.center[1],m=t.center[2],g=t.height*r/t.worldHeight,x=o/2,w=a/2,v=u[0],_=u[1],y=u[2],A=h[0],b=h[1],T=h[2],E=f[0],L=f[1],P=f[2],M=s.positions,C=s.normals,D=s.uvs,S=s.colors,I=s.indices,N=s.triMaterial,O=s.triObject,z=n.vx,Z=n.vy,j=n.vz,$=n.vn;for(let ie=0,le=0;ie<l;ie++,le+=3){let fe=M[le]-d,me=M[le+1]-p,J=M[le+2]-m;z[ie]=Math.round((x+(v*fe+_*me+y*J)*g)*ot),Z[ie]=Math.round((w-(A*fe+b*me+T*J)*g)*ot),j[ie]=E*fe+L*me+P*J;let ae=C[le],V=C[le+1],te=C[le+2];$[le]=v*ae+_*V+y*te,$[le+1]=A*ae+b*V+T*te,$[le+2]=E*ae+L*V+P*te}let G=n.albedo,B=n.normal,F=n.depth,H=n.objectId,q=n.materialId,W=o*ot,K=a*ot,ne=-1,X=255,Y=255,xe=255,he=1,_e=0,Ce=!1,ke=!1,k=null,ee=0,se=0,re=null;for(let ie=0;ie<c;ie++){let le=ie*3,fe=I[le],me=I[le+1],J=I[le+2],ae=z[fe],V=Z[fe],te=z[me],ue=Z[me],we=z[J],ye=Z[J],be=(te-ae)*(ye-V)-(ue-V)*(we-ae);if(be===0)continue;let Re=N[ie];if(Re!==ne){ne=Re;let Ye=e[Re];Ye?(X=Ye.color[0]*255,Y=Ye.color[1]*255,xe=Ye.color[2]*255,he=Ye.opacity===void 0?1:Ye.opacity,_e=Ye.alphaTest>0?Ye.alphaTest:Ye.transparent?.5:0,Ce=!!Ye.doubleSided,k=Ye.map&&Ye.map.width>0&&Ye.map.height>0&&D?Ye.map:null,ke=!!Ye.useVertexColors&&!!S):(X=Y=xe=255,he=1,_e=0,Ce=!1,k=null,ke=!!S),k&&(ee=k.width,se=k.height,re=k.data)}let ve=be>0;if(ve){if(!Ce)continue}else{let Ye=me;me=J,J=Ye;let Zr=te;te=we,we=Zr;let jr=ue;ue=ye,ye=jr,be=-be}let Se=ae<te?ae:te;we<Se&&(Se=we);let Xe=ae>te?ae:te;we>Xe&&(Xe=we);let Ne=V<ue?V:ue;ye<Ne&&(Ne=ye);let nt=V>ue?V:ue;if(ye>nt&&(nt=ye),Xe<0||nt<0||Se>=W||Ne>=K)continue;let it=Math.ceil((Se-er)/ot);it<0&&(it=0);let Et=Math.floor((Xe-er)/ot);Et>o-1&&(Et=o-1);let Tt=Math.ceil((Ne-er)/ot);Tt<0&&(Tt=0);let Ht=Math.floor((nt-er)/ot);if(Ht>a-1&&(Ht=a-1),it>Et||Tt>Ht)continue;let wn=we-te,ln=ye-ue,zn=ae-we,cn=V-ye,bn=te-ae,un=ue-V,yi=ln<0||ln===0&&wn>0?0:-1,js=cn<0||cn===0&&zn>0?0:-1,Wr=un<0||un===0&&bn>0?0:-1,Wi=it*ot+er,Xi=Tt*ot+er,Xr=wn*(Xi-ue)-ln*(Wi-te),$r=zn*(Xi-ye)-cn*(Wi-we),qr=bn*(Xi-V)-un*(Wi-ae),Va=-ln*ot,vi=-cn*ot,Yr=-un*ot,$i=wn*ot,qi=zn*ot,Ks=bn*ot,Yi=1/be,Js=j[fe],Qs=j[me],eo=j[J],Zi=fe*3,ji=me*3,Vn=J*3,em=O[ie],tm=_e>0,nm=ve?-1:1;for(let Ye=Tt;Ye<=Ht;Ye++){let Zr=Xr,jr=$r,Ha=qr,_i=Ye*o+it;for(let ju=it;ju<=Et;ju++,_i++,Zr+=Va,jr+=vi,Ha+=Yr){if(Zr+yi<0||jr+js<0||Ha+Wr<0)continue;let hn=Zr*Yi,fn=jr*Yi,dn=Ha*Yi,Ku=hn*Js+fn*Qs+dn*eo;if(!(Ku>F[_i]))continue;let Ki=X,Ji=Y,Qi=xe,to=he;if(k){let Ct=hn*D[fe*2]+fn*D[me*2]+dn*D[J*2],Hn=hn*D[fe*2+1]+fn*D[me*2+1]+dn*D[J*2+1];Ct-=Math.floor(Ct),Hn-=Math.floor(Hn);let Gn=Math.floor(Ct*ee);Gn>=ee&&(Gn=ee-1);let Wa=Math.floor(Hn*se);Wa>=se&&(Wa=se-1);let io=(Wa*ee+Gn)*4;Ki=Ki*re[io]/255,Ji=Ji*re[io+1]/255,Qi=Qi*re[io+2]/255,to=to*re[io+3]/255}if(ke){let Ct=fe*4,Hn=me*4,Gn=J*4;Ki*=hn*S[Ct]+fn*S[Hn]+dn*S[Gn],Ji*=hn*S[Ct+1]+fn*S[Hn+1]+dn*S[Gn+1],Qi*=hn*S[Ct+2]+fn*S[Hn+2]+dn*S[Gn+2],to*=hn*S[Ct+3]+fn*S[Hn+3]+dn*S[Gn+3]}if(tm&&to<_e)continue;F[_i]=Ku;let no=_i*4;G[no]=Ki<0?0:Ki>255?255:Ki+.5,G[no+1]=Ji<0?0:Ji>255?255:Ji+.5,G[no+2]=Qi<0?0:Qi>255?255:Qi+.5,G[no+3]=255;let Kr=hn*$[Zi]+fn*$[ji]+dn*$[Vn],Jr=hn*$[Zi+1]+fn*$[ji+1]+dn*$[Vn+1],Qr=hn*$[Zi+2]+fn*$[ji+2]+dn*$[Vn+2],Ju=Math.sqrt(Kr*Kr+Jr*Jr+Qr*Qr);if(Ju>1e-12){let Ct=nm/Ju;Kr*=Ct,Jr*=Ct,Qr*=Ct}else Kr=0,Jr=0,Qr=1;let Ga=_i*3;B[Ga]=Kr,B[Ga+1]=Jr,B[Ga+2]=Qr,H[_i]=em,q[_i]=Re}Xr+=$i,$r+=qi,qr+=Ks}}return n}oe();var so=0,xt=1,is=2,Ja=3,ja=[.72,.9,1.22],Ka=[1.07,1.02,.86],pm=[.94,.9,1.1];function Wn(s){if(typeof s!="string")throw new Error(`Invalid colour: ${s}`);let e=s.charAt(0)==="#"?s.slice(1):s;if(e.length===3&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]),e.length!==6||!/^[0-9a-fA-F]{6}$/.test(e))throw new Error(`Invalid colour: "${s}" (use #rrggbb)`);let t=parseInt(e,16);return[t>>16&255,t>>8&255,t&255]}function lh(s,e){let[t,n]=_t(e.lightAzimuth),[i,r]=_t(e.lightElevation),o,a;if(e.lightSpace==="world")o=t*r,a=n*r;else{let[f,d]=_t(s.yaw);o=t*r*d+n*r*f,a=-t*r*f+n*r*d}let l=i,{right:c,up:u,back:h}=wi(s.yaw,s.pitch);return[c[0]*o+c[1]*l+c[2]*a,u[0]*o+u[1]*l+u[2]*a,h[0]*o+h[1]*l+h[2]*a]}function ch(s,e,t,n,i){let r=s.width*s.height,o=s.albedo,a=s.normal,l=s.materialId,c=t[0],u=t[1],h=t[2],f=n.ambient,d=(1-f)*n.lightIntensity,p=n.bands,m=n.shadowDarkness,g=n.hueShift,x=n.rim,w=n.rimWidth,v=1+(ja[0]-1)*g,_=1+(ja[1]-1)*g,y=1+(ja[2]-1)*g,A=1+(Ka[0]-1)*g,b=1+(Ka[1]-1)*g,T=1+(Ka[2]-1)*g,E=p>=1?p:0,L=new Float64Array(E),P=new Float64Array(E),M=new Float64Array(E);for(let O=0;O<E;O++){let z=p===1?1:O/(p-1),Z=1-m*(1-z);L[O]=Z*(v+(A-v)*z),P[O]=Z*(_+(b-_)*z),M[O]=Z*(y+(T-y)*z)}let C=-1,D=!1,S=0,I=0,N=0;for(let O=0;O<r;O++){let z=O*4;if(o[z+3]===0)continue;let Z=O*3,j=o[z],$=o[z+1],G=o[z+2],B=l[O];if(B!==C){C=B;let F=e[B];D=!!(F&&F.unlit);let H=F&&F.emissive;S=H?H[0]*255:0,I=H?H[1]*255:0,N=H?H[2]*255:0}if(!D){let F=a[Z+2],H=a[Z]*c+a[Z+1]*u+F*h,q=f+(H>0?H*d:0);if(q>1&&(q=1),p>=1){let W=Math.floor(q*p);W>p-1&&(W=p-1),j*=L[W],$*=P[W],G*=M[W]}else{let W=1-m*(1-q);j*=W*(v+(A-v)*q),$*=W*(_+(b-_)*q),G*=W*(y+(T-y)*q)}x>0&&F<w&&F>=0&&H>0&&(j+=(255-j)*x,$+=(255-$)*x,G+=(255-G)*x)}j+=S,$+=I,G+=N,i[Z]=j>255?255:j+.5,i[Z+1]=$>255?255:$+.5,i[Z+2]=G>255?255:G+.5}}function uh(){return{width:0,height:0,rgba:null,mask:new Uint8Array(0),objectId:new Uint16Array(0),depth:new Float32Array(0),normal:new Float32Array(0),marks:new Uint8Array(0),tmp:new Uint8ClampedArray(0)}}function hh(s,e,t){let n=e*t;s.mask.length!==n?(s.mask=new Uint8Array(n),s.objectId=new Uint16Array(n),s.depth=new Float32Array(n),s.normal=new Float32Array(n*3),s.marks=new Uint8Array(n),s.tmp=new Uint8ClampedArray(n*4)):s.mask.fill(0),s.width=e,s.height=t}var ts=new Int32Array(16),ns=new Int32Array(16);function fh(s,e,t,n,i){let r=i.width,o=i.height,a=s.width,l=s.albedo,c=t*t,u=Math.ceil(n.coverage*c-1e-9);u<1&&(u=1);let h=n.downsample,f=i.rgba,d=Math.floor(t/2);for(let p=0;p<o;p++)for(let m=0;m<r;m++){let g=0,x=0,w=0,v=0,_=m*t,y=p*t;for(let N=0;N<t;N++){let O=(y+N)*a+_;for(let z=0;z<t;z++,O++){if(l[O*4+3]===0)continue;let Z=O*3,j=e[Z],$=e[Z+1],G=e[Z+2];ts[g]=j<<16|$<<8|G,ns[g]=O,x+=j,w+=$,v+=G,g++}}if(g<u)continue;let A=ns[0],b=ts[0],T=(y+d)*a+_+d,E=l[T*4+3]!==0;if(h==="center"&&E)A=T,b=e[A*3]<<16|e[A*3+1]<<8|e[A*3+2];else if(h==="average")b=Math.round(x/g)<<16|Math.round(w/g)<<8|Math.round(v/g),A=E?T:ns[0];else if(g>1){let N=0,O=0,z=x/g,Z=w/g,j=v/g;for(let $=0;$<g;$++){let G=ts[$],B=!1;for(let ne=0;ne<$;ne++)if(ts[ne]===G){B=!0;break}if(B)continue;let F=1;for(let ne=$+1;ne<g;ne++)ts[ne]===G&&F++;if(F<N)continue;let H=(G>>16&255)-z,q=(G>>8&255)-Z,W=(G&255)-j,K=H*H+q*q+W*W;if((F>N||K<O)&&(N=F,O=K,b=G,A=ns[$]),F===g)break}}let L=p*r+m,P=L*4;f[P]=b>>16&255,f[P+1]=b>>8&255,f[P+2]=b&255,f[P+3]=255,i.mask[L]=xt;let M=s.objectId[A];i.objectId[L]=M,i.depth[L]=s.depth[A];let C=0,D=0,S=0;for(let N=0;N<g;N++){let O=ns[N];s.objectId[O]===M&&(C+=s.normal[O*3],D+=s.normal[O*3+1],S+=s.normal[O*3+2])}let I=Math.sqrt(C*C+D*D+S*S);I>1e-9?(i.normal[L*3]=C/I,i.normal[L*3+1]=D/I,i.normal[L*3+2]=S/I):(i.normal[L*3]=s.normal[A*3],i.normal[L*3+1]=s.normal[A*3+1],i.normal[L*3+2]=s.normal[A*3+2])}}function mm(s,e){s.mask[e]=so,s.rgba[e*4]=0,s.rgba[e*4+1]=0,s.rgba[e*4+2]=0,s.rgba[e*4+3]=0}function dh(s){let{width:e,height:t,mask:n,rgba:i,marks:r}=s,o=0;r.fill(0);let a=c=>i[c*4]<<16|i[c*4+1]<<8|i[c*4+2],l=s.tmp;for(let c=0;c<t;c++)for(let u=0;u<e;u++){let h=c*e+u;if(n[h]!==xt)continue;let f=0;for(let b=-1;b<=1;b++){let T=c+b;if(!(T<0||T>=t))for(let E=-1;E<=1;E++){let L=u+E;E===0&&b===0||L<0||L>=e||n[T*e+L]===xt&&f++}}if(f===0){r[h]=1;continue}if(u===0||c===0||u===e-1||c===t-1)continue;let d=h-1,p=h+1,m=h-e,g=h+e;if(n[d]!==xt||n[p]!==xt||n[m]!==xt||n[g]!==xt)continue;let x=a(h),w=a(d),v=a(p),_=a(m),y=a(g);if(x===w||x===v||x===_||x===y)continue;let A=-1;w===v&&(w===_||w===y)?A=d:_===y&&(_===w||_===v)&&(A=m),!(A<0)&&(r[h]=2,l[h*4]=i[A*4],l[h*4+1]=i[A*4+1],l[h*4+2]=i[A*4+2])}for(let c=0;c<e*t;c++)r[c]===1?(mm(s,c),o++):r[c]===2&&(i[c*4]=l[c*4],i[c*4+1]=l[c*4+1],i[c*4+2]=l[c*4+2],o++);return o}function gm(s){let e=s.hue,t=s.saturation,n=s.contrast,i=s.brightness;if(e===0&&t===1&&n===1&&i===0)return null;let[r,o]=_t(e),a=.213,l=.715,c=.072,u=[a+o*(1-a)-r*a,l-o*l-r*l,c-o*c+r*(1-c),a-o*a+r*.143,l+o*(1-l)+r*.14,c-o*c-r*.283,a-o*a-r*(1-a),l-o*l+r*l,c+o*(1-c)+r*c],h=[a+(1-a)*t,l-l*t,c-c*t,a-a*t,l+(1-l)*t,c-c*t,a-a*t,l-l*t,c+(1-c)*t],f=new Float64Array(12);for(let d=0;d<3;d++){for(let p=0;p<3;p++)f[d*4+p]=n*(h[d*3]*u[p]+h[d*3+1]*u[3+p]+h[d*3+2]*u[6+p]);f[d*4+3]=127.5*(1-n)+i*255}return f}function ph(s,e){let t=gm(e);if(!t)return;let{rgba:n,mask:i}=s;for(let r=0,o=s.width*s.height;r<o;r++){if(i[r]!==xt)continue;let a=r*4,l=n[a],c=n[a+1],u=n[a+2];n[a]=t[0]*l+t[1]*c+t[2]*u+t[3],n[a+1]=t[4]*l+t[5]*c+t[6]*u+t[7],n[a+2]=t[8]*l+t[9]*c+t[10]*u+t[11]}}function Mn(s,e,t){return s*(1-e)*(1+(pm[t]-1)*e)}function mh(s,e,t){if(!e.innerLines)return;let{width:n,height:i,mask:r,objectId:o,depth:a,normal:l,rgba:c,marks:u}=s,h=e.innerObject,f=e.innerDepth>0?e.innerDepth*t:1/0,d=e.innerNormal>0,p=d?_t(e.innerNormal)[1]:-2,m=e.innerObjectDepth*t;u.fill(0);for(let w=0;w<i;w++)for(let v=0;v<n;v++){let _=w*n+v;if(r[_]===xt)for(let y=0;y<2;y++){if(y===0?v+1>=n:w+1>=i)continue;let A=y===0?_+1:_+n;if(r[A]!==xt)continue;let b=a[_]-a[A],T=b<0?-b:b,E=T>f;!E&&h&&o[_]!==o[A]&&T>=m&&(E=!0),!E&&d&&l[_*3]*l[A*3]+l[_*3+1]*l[A*3+1]+l[_*3+2]*l[A*3+2]<p&&(E=!0),E&&(u[b<0?_:A]=1)}}for(let w=0;w<i;w++)for(let v=0;v<n;v++){let _=w*n+v;if(u[_]!==1)continue;let y=!1;for(let A=-1;A<=1&&!y;A++){let b=w+A;if(!(b<0||b>=i))for(let T=-1;T<=1;T++){let E=v+T;if(!(T===0&&A===0||E<0||E>=n)&&u[b*n+E]!==0){y=!0;break}}}y||(u[_]=2)}let g=e.innerColor==="auto"?null:Wn(e.innerColor),x=e.innerDarken;for(let w=0,v=n*i;w<v;w++){if(u[w]!==1)continue;let _=w*4;g?(c[_]=g[0],c[_+1]=g[1],c[_+2]=g[2]):(c[_]=Mn(c[_],x,0),c[_+1]=Mn(c[_+1],x,1),c[_+2]=Mn(c[_+2],x,2))}}function gh(s,e){let t=e.outline;if(t!=="outside"&&t!=="inside")return;let{width:n,height:i,mask:r,rgba:o,marks:a,depth:l,normal:c}=s,u=e.outlineNeighbors===8,h=e.outlineColor==="auto"?null:Wn(e.outlineColor),f=e.outlineDarken,d=s.tmp;d.set(o),a.fill(0);let p=[0,-1,1,0,-1,1,-1,1],m=[1,0,0,-1,1,1,-1,-1],g=u?8:4,x=t==="outside";for(let w=0;w<i;w++)for(let v=0;v<n;v++){let _=w*n+v;if(x?r[_]!==so:r[_]!==xt)continue;let y=!1,A=0,b=0,T=0,E=0,L=-1/0;for(let S=0;S<g;S++){let I=v+p[S],N=w+m[S],O=I>=0&&N>=0&&I<n&&N<i;if(x){if(!O)continue;let z=N*n+I;if(r[z]!==xt||(y=!0,S>=4&&E>0))continue;A+=d[z*4],b+=d[z*4+1],T+=d[z*4+2],E++,l[z]>L&&(L=l[z])}else if(!O||r[N*n+I]===so){y=!0;break}}if(!y)continue;a[_]=1;let P=_*4,M,C,D;h?(M=h[0],C=h[1],D=h[2]):x?(M=Mn(A/E,f,0),C=Mn(b/E,f,1),D=Mn(T/E,f,2)):(M=Mn(d[P],f,0),C=Mn(d[P+1],f,1),D=Mn(d[P+2],f,2)),o[P]=M,o[P+1]=C,o[P+2]=D,o[P+3]=255,x&&(l[_]=L,c[_*3]=0,c[_*3+1]=0,c[_*3+2]=1)}if(x)for(let w=0,v=n*i;w<v;w++)a[w]&&(r[w]=is)}function xh(s,e,t,n){if(!n.shadow||!t||!(t.radius>0))return;let{width:i,height:r,mask:o,rgba:a}=s,{right:l,up:c}=wi(e.yaw,e.pitch),u=e.height/e.worldHeight,h=t.x-e.center[0],f=t.y-e.center[1],d=t.z-e.center[2],p=Math.round((i/2+(l[0]*h+l[1]*f+l[2]*d)*u)*2)/2,m=Math.round((r/2-(c[0]*h+c[1]*f+c[2]*d)*u)*2)/2,g=t.radius*n.shadowScale*u,x=_t(e.pitch)[0],w=x<0?-x:x;w<n.shadowMinRatio&&(w=n.shadowMinRatio);let v=g*w;if(g<.5||v<.5)return;let[_,y,A]=Wn(n.shadowColor),b=Math.round(n.shadowOpacity*255);if(b<=0)return;let T=Math.max(0,Math.floor(m-v)),E=Math.min(r-1,Math.ceil(m+v)),L=Math.max(0,Math.floor(p-g)),P=Math.min(i-1,Math.ceil(p+g));for(let M=T;M<=E;M++){let C=(M+.5-m)/v;for(let D=L;D<=P;D++){let S=(D+.5-p)/g;if(S*S+C*C>1)continue;let I=M*i+D;if(o[I]!==so)continue;o[I]=Ja;let N=I*4;a[N]=_,a[N+1]=y,a[N+2]=A,a[N+3]=b}}}function yh(s){let e=s.width*s.height,t=new Uint8ClampedArray(e*4);for(let n=0;n<e;n++){let i=s.mask[n];if(i!==xt&&i!==is)continue;let r=n*4;t[r]=s.normal[n*3]*127.5+127.5,t[r+1]=s.normal[n*3+1]*127.5+127.5,t[r+2]=s.normal[n*3+2]*127.5+127.5,t[r+3]=255}return t}function vh(s,e){let t=s.width*s.height,n=new Uint8ClampedArray(t*4);for(let i=0;i<t;i++){let r=s.mask[i];if(r!==xt&&r!==is)continue;let o=i*4,a=(s.depth[i]/e+.5)*255;n[o]=a,n[o+1]=a,n[o+2]=a,n[o+3]=255}return n}var Xn={supersample:{group:"render",type:"int",default:3,min:1,max:4,step:1,label:"Supersampling",doc:"The model is rasterized at this multiple of the frame size and reduced afterwards. 1 = raw, jagged and noisy; 3 = clean edges; 4 = slowest."},downsample:{group:"render",type:"enum",default:"dominant",values:["dominant","average","center"],label:"Downsampling",doc:"How sub-samples become one pixel. 'dominant' = most frequent colour (crisp, no new colours), 'average' = mean (soft, adds in-between colours), 'center' = centre sample (sharp, noisier)."},coverage:{group:"render",type:"number",default:.5,min:.05,max:1,step:.05,label:"Coverage threshold",doc:"A pixel is opaque when at least this share of its sub-samples hit the model. Lower keeps thin parts (swords, antennas), higher slims the silhouette."},cleanup:{group:"render",type:"boolean",default:!0,label:"Remove stray pixels",doc:"Removes isolated single pixels and recolours single-pixel speckles to match their surroundings."},normalMap:{group:"render",type:"boolean",default:!1,label:"Normal map",doc:"Also output a normal map at frame size (view space, RGB; 128,128,255 faces the camera)."},depthMap:{group:"render",type:"boolean",default:!1,label:"Depth map",doc:"Also output a greyscale depth map at frame size (brighter = nearer)."},lightAzimuth:{group:"light",type:"number",default:-40,min:-180,max:180,step:5,label:"Light azimuth",doc:"Horizontal light angle in degrees. Camera space: 0 = from behind the camera, -90 = from screen left, 90 = from screen right. World space: 0 = from the model's front, 90 = from its +X side."},lightElevation:{group:"light",type:"number",default:50,min:-90,max:90,step:5,label:"Light elevation",doc:"Light height in degrees above the ground plane. 90 = straight from above."},lightSpace:{group:"light",type:"enum",default:"camera",values:["camera","world"],label:"Light follows",doc:"'camera' = the light turns with the camera, so every direction is lit from the same screen side. 'world' = the light is fixed to the model."},lightIntensity:{group:"light",type:"number",default:1.15,min:0,max:3,step:.05,label:"Light intensity",doc:"Strength of the directional light. Above 1 widens the fully lit band."},ambient:{group:"light",type:"number",default:.25,min:0,max:1,step:.05,label:"Ambient",doc:"Base light level before the directional light is added. Higher shrinks the shadow bands."},bands:{group:"light",type:"int",default:3,min:0,max:8,step:1,label:"Cel bands",doc:"Number of light levels. 0 = smooth shading, 1 = flat colour, 2-4 = classic cel shading."},shadowDarkness:{group:"light",type:"number",default:.55,min:0,max:1,step:.05,label:"Shadow darkness",doc:"How dark the darkest band is. 0 = no shading at all, 1 = black."},hueShift:{group:"light",type:"number",default:.4,min:0,max:1,step:.05,label:"Hue shift",doc:"Tints shadow bands cool (blue) and lit bands warm (yellow), like a hand-picked pixel-art colour ramp. 0 = off."},rim:{group:"light",type:"number",default:0,min:0,max:1,step:.05,label:"Rim light",doc:"Brightens surfaces that face sideways on the lit side. 0 = off."},rimWidth:{group:"light",type:"number",default:.3,min:.05,max:1,step:.05,label:"Rim width",doc:"How far the rim light reaches in from the silhouette."},saturation:{group:"color",type:"number",default:1,min:0,max:2,step:.05,label:"Saturation",doc:"0 = greyscale, 1 = unchanged, 2 = double."},contrast:{group:"color",type:"number",default:1,min:0,max:2,step:.05,label:"Contrast",doc:"1 = unchanged."},brightness:{group:"color",type:"number",default:0,min:-1,max:1,step:.05,label:"Brightness",doc:"Added to every channel. 0 = unchanged, 1 = white, -1 = black."},hue:{group:"color",type:"number",default:0,min:-180,max:180,step:5,label:"Hue rotation",doc:"Rotates all colours around the colour wheel, in degrees."},outline:{group:"outline",type:"enum",default:"outside",values:["outside","inside","none"],label:"Outline",doc:"'outside' adds a 1 px line around the sprite (it grows by 1 px), 'inside' recolours the sprite's own edge pixels, 'none' = off."},outlineNeighbors:{group:"outline",type:"enum",default:4,values:[4,8],label:"Outline corners",doc:"4 = thin line with diagonal steps, 8 = corners filled (heavier)."},outlineColor:{group:"outline",type:"color",auto:!0,default:"auto",label:"Outline colour",doc:"'auto' = a darkened, slightly cooler version of the colour next to the line, or a fixed colour such as #1a1c2c."},outlineDarken:{group:"outline",type:"number",default:.7,min:0,max:1,step:.05,label:"Outline darkness",doc:"How much darker than the sprite the 'auto' outline is. 1 = black."},innerLines:{group:"outline",type:"boolean",default:!0,label:"Inner lines",doc:"Draw lines inside the sprite where one part passes in front of another."},innerObject:{group:"outline",type:"boolean",default:!0,label:"Lines between parts",doc:"Inner line where neighbouring pixels belong to different meshes."},innerObjectDepth:{group:"outline",type:"number",default:.025,min:0,max:.5,step:.005,label:"Part line depth gap",doc:"Lines between parts are only drawn where the parts are at least this far apart in depth (fraction of the frame height). 0 = always."},innerDepth:{group:"outline",type:"number",default:.06,min:0,max:1,step:.01,label:"Depth line threshold",doc:"Inner line where the depth jumps by more than this fraction of the frame height. 0 = off."},innerNormal:{group:"outline",type:"number",default:0,min:0,max:180,step:5,label:"Crease line angle",doc:"Inner line where the surface direction changes by more than this many degrees. 0 = off."},innerColor:{group:"outline",type:"color",auto:!0,default:"auto",label:"Inner line colour",doc:"'auto' = darkened colour of the pixel, or a fixed colour."},innerDarken:{group:"outline",type:"number",default:.45,min:0,max:1,step:.05,label:"Inner line darkness",doc:"How much darker than the surface an 'auto' inner line is."},shadow:{group:"shadow",type:"boolean",default:!1,label:"Ground shadow",doc:"Draw a flat ellipse on the ground behind the sprite."},shadowColor:{group:"shadow",type:"color",auto:!1,default:"#000000",label:"Shadow colour",doc:"Colour of the ground shadow."},shadowOpacity:{group:"shadow",type:"number",default:.35,min:0,max:1,step:.05,label:"Shadow opacity",doc:"Alpha of the ground shadow pixels (one flat value). 1 = solid."},shadowScale:{group:"shadow",type:"number",default:.9,min:.1,max:3,step:.05,label:"Shadow size",doc:"Width of the shadow relative to the model's footprint."},shadowMinRatio:{group:"shadow",type:"number",default:.3,min:.05,max:1,step:.05,label:"Shadow minimum height",doc:"The shadow height follows the camera pitch; in flat side views it never gets thinner than this share of its width."}},_h=new WeakSet;function oo(s){if(s&&_h.has(s))return s;let e=s||{};for(let n of Object.keys(e))if(!Object.prototype.hasOwnProperty.call(Xn,n))throw new Error(`Unknown style option "${n}"`);let t={};for(let n of Object.keys(Xn)){let i=Xn[n],r=e[n];if(r==null){t[n]=i.default;continue}if(i.type==="int"||i.type==="number"){if(typeof r!="number"||r!==r)throw new Error(`Style option "${n}" must be a number`);i.type==="int"&&(r=Math.round(r)),r<i.min&&(r=i.min),r>i.max&&(r=i.max)}else if(i.type==="enum"){if(i.values.indexOf(r)<0)throw new Error(`Style option "${n}" must be one of ${i.values.join(", ")} (got ${r})`)}else if(i.type==="boolean"){if(typeof r!="boolean")throw new Error(`Style option "${n}" must be true or false`)}else i.type==="color"&&(i.auto&&r==="auto"||Wn(r));t[n]=r}return Object.freeze(t),_h.add(t),t}function tr(){return{gbuffer:oh(),shaded:new Uint8Array(0),output:uh()}}function wh(s){let e=s.positions,t=s.vertexCount;if(!t)return null;let n=1/0,i=1/0,r=1/0,o=-1/0,a=-1/0;for(let u=0;u<t;u++){let h=e[u*3],f=e[u*3+1],d=e[u*3+2];h<n&&(n=h),h>o&&(o=h),f<i&&(i=f),d<r&&(r=d),d>a&&(a=d)}let l=o-n,c=a-r;return{x:(n+o)/2,y:i,z:(r+a)/2,radius:(l>c?l:c)/2}}function Qa(s,e,t,n,i){let r=oo(n),o=i||tr(),a=t.width,l=t.height;if(!(a>=1&&l>=1)||a!==Math.floor(a)||l!==Math.floor(l))throw new Error(`Invalid frame size ${a}x${l}`);if(!(t.worldHeight>0))throw new Error("view.worldHeight must be positive");let c=r.supersample,u=ah(s,e,t,o.gbuffer,c),h=u.width*u.height;o.shaded.length<h*3&&(o.shaded=new Uint8Array(h*3)),ch(u,e,lh(t,r),r,o.shaded);let f=o.output;hh(f,a,l),f.rgba=new Uint8ClampedArray(a*l*4),fh(u,o.shaded,c,r,f),r.cleanup&&dh(f),ph(f,r),mh(f,r,t.worldHeight),gh(f,r),r.shadow&&xh(f,t,t.ground||wh(s),r);let d={width:a,height:l,rgba:f.rgba,normal:r.normalMap?yh(f):null,depth:r.depthMap?vh(f,t.worldHeight):null};return f.rgba=null,d}var lo=1,co=[{id:"frame",label:"Frame",doc:"Size of one sprite frame and how the model fits in it."},{id:"camera",label:"Camera",doc:"View angle and the directions to render."},{id:"animation",label:"Animation",doc:"Which clips to render and how many frames."},{id:"light",label:"Light and shading",doc:"Light direction, cel bands and shading colours."},{id:"outline",label:"Outline",doc:"Outer outline and inner lines."},{id:"color",label:"Colour",doc:"Colour adjustments before palette reduction."},{id:"palette",label:"Palette",doc:"Palette reduction and dithering, applied to all frames together."},{id:"shadow",label:"Ground shadow",doc:"Flat ellipse under the model."},{id:"render",label:"Rendering",doc:"Sampling quality and extra maps."},{id:"sheet",label:"Sheet layout",doc:"How frames are arranged in the sprite sheet."},{id:"export",label:"Export",doc:"Which files a job writes."}],rs=co.map(s=>s.id),ss={"render.downsample":{dominant:"Dominant colour (crisp)",average:"Average (soft)",center:"Centre sample (sharp)"},"light.lightSpace":{camera:"Camera (same screen side in every direction)",world:"Model (fixed to the model)"},"outline.outline":{outside:"Outside (sprite grows by 1 px)",inside:"Inside (on the sprite edge)",none:"None"},"outline.outlineNeighbors":{4:"Thin (diagonal steps)",8:"Heavy (corners filled)"},"camera.directions":{1:"1 direction",4:"4 directions",8:"8 directions",16:"16 directions",32:"32 directions"},"animation.loop":{auto:"Auto (loop when the clip ends where it starts)",always:"Always loop",never:"Never loop (keep the last pose)"},"palette.mode":{auto:"Auto (best colours for this model)",preset:"Preset palette",custom:"Custom colour list",none:"Off (truecolour)"},"palette.dither":{none:"None",bayer2:"Bayer 2x2 (coarse)",bayer4:"Bayer 4x4",bayer8:"Bayer 8x8 (fine)"},"sheet.layout":{auto:"Auto (rows per direction; a strip for static models)","directions-rows":"One row per direction",grid:"Square grid",strip:"Single row"},"export.asepriteJson":{none:"Off",hash:"Hash (Phaser, PixiJS)",array:"Array"},"export.paletteFile":{none:"Off",hex:"Lospec .hex",gpl:"GIMP .gpl",pal:"JASC .pal"}},xm=Object.keys(Gt).concat("custom");ss["camera.preset"]={custom:"Custom angle"};for(let s of Object.keys(Gt))ss["camera.preset"][s]=Gt[s].label;ss["palette.preset"]={};for(let s of bi)ss["palette.preset"][s.id]=`${s.name} (${s.colors.length})`;var ym={frame:{width:{type:"int",default:64,min:8,max:512,step:1,label:"Frame width",doc:"Width of one frame in pixels.",tiers:{free:{max:96}}},height:{type:"int",default:64,min:8,max:512,step:1,label:"Frame height",doc:"Height of one frame in pixels.",tiers:{free:{max:96}}},padding:{type:"int",default:2,min:0,max:64,step:1,label:"Padding",doc:"Empty pixels kept around the model on every side. An outside outline always gets at least 1."},zoom:{type:"number",default:1,min:.25,max:4,step:.05,label:"Zoom",doc:"Above 1 enlarges the model in the frame (it may be cut off), below 1 shrinks it."}},camera:{preset:{type:"enum",default:"topdown30",values:xm,label:"View",doc:"Camera angle preset. Choosing one sets pitch and start angle; changing those by hand switches this to 'custom'."},pitch:{type:"number",default:30,min:0,max:90,step:1,label:"Pitch",doc:"Camera tilt in degrees. 0 = side view, 90 = straight down."},startAngle:{type:"number",default:0,min:0,max:359.99,step:1,label:"Start angle",doc:"Yaw of the first direction in degrees. 0 = the model faces the viewer; isometric views use 45."},directions:{type:"enum",default:8,values:$a.slice(),label:"Directions",doc:"Number of evenly spaced view directions. Each one becomes a row of the sheet.",tiers:{free:{values:[1,4,8]}}},clockwise:{type:"boolean",default:!0,label:"Clockwise order",doc:"On: directions run S, SW, W, NW, N, NE, E, SE (the facing turns clockwise on screen). Off: S, SE, E, ..."}},animation:{clips:{type:"stringList",default:[],label:"Clips",doc:"Names of the animation clips to render, in sheet order. Empty = every clip of the model. Models without animation are rendered as a turntable."},maxClips:{type:"int",default:0,min:0,max:256,step:1,label:"Clip limit",doc:"Render at most this many of the selected clips. 0 = no limit.",tiers:{free:{fixed:1}}},static:{type:"boolean",default:!1,label:"Ignore animation",doc:"Render the rest pose as a turntable even when the model has animation clips."},fps:{type:"number",default:8,min:1,max:60,step:1,label:"Frames per second",doc:"Sampling rate of the animation, and the playback speed written to the metadata."},frameCount:{type:"int",default:0,min:0,max:256,step:1,label:"Frames per clip",doc:"Fixed number of frames for every clip, spread evenly over its length. 0 = derive from frames per second."},maxFrames:{type:"int",default:64,min:1,max:256,step:1,label:"Frame limit per clip",doc:"Long clips are sampled more coarsely so they never exceed this many frames."},loop:{type:"enum",default:"auto",values:["auto","always","never"],label:"Looping",doc:"Looping clips do not repeat their first pose at the end; non-looping clips include their final pose."},lockRoot:{type:"boolean",default:!0,label:"Walk in place",doc:"Remove the forward travel of walk and run cycles so the sprite stays in its cell."}},palette:{mode:{type:"enum",default:"auto",values:["auto","preset","custom","none"],label:"Palette",doc:"'auto' picks the best colours for all frames together, 'preset' uses a named palette, 'custom' your own colour list, 'none' keeps truecolour."},colors:{type:"int",default:24,min:2,max:256,step:1,label:"Colours",doc:"Maximum number of colours in 'auto' mode. Fixed outline colours count towards it."},preset:{type:"enum",default:"endesga-32",values:bi.map(s=>s.id),label:"Preset palette",doc:"Palette used in 'preset' mode."},custom:{type:"colorList",default:[],label:"Custom colours",doc:"Colours used in 'custom' mode, as #rrggbb values (1 to 256)."},dither:{type:"enum",default:"none",values:["none","bayer2","bayer4","bayer8"],label:"Dithering",doc:"Ordered dithering between palette colours. The pattern is fixed to the pixel grid, so it does not crawl during animation. Outlines are never dithered."},ditherStrength:{type:"number",default:.5,min:0,max:1,step:.05,label:"Dither strength",doc:"Width of the dithered band between two colours. 1 = dither everywhere, 0 = off."}},sheet:{layout:{type:"enum",default:"auto",values:["auto","directions-rows","grid","strip"],label:"Layout",doc:"'directions-rows' = one row per direction, one column per frame. 'grid' = near-square block. 'strip' = one row. 'auto' = rows for animations, strip for static models."},perClip:{type:"boolean",default:!1,label:"One sheet per clip",doc:"Write every clip to its own sheet instead of placing all clips side by side."},padding:{type:"int",default:0,min:0,max:32,step:1,label:"Cell spacing",doc:"Empty pixels between cells."},margin:{type:"int",default:0,min:0,max:32,step:1,label:"Sheet margin",doc:"Empty pixels around the whole sheet."},powerOfTwo:{type:"boolean",default:!1,label:"Power-of-two size",doc:"Grow the sheet to the next power of two on each side (cells stay where they are)."},columns:{type:"int",default:0,min:0,max:512,step:1,label:"Grid columns",doc:"Number of columns in 'grid' layout. 0 = as square as possible."},trim:{type:"boolean",default:!1,label:"Trim empty border",doc:"Crop all frames by the same amount to the smallest cell that holds every frame. Cells stay uniform; the offset is written to the metadata."}},export:{name:{type:"string",default:"sprite",maxLength:64,label:"Base name",doc:"Base name of the written files. Letters, digits, - and _ are kept; anything else becomes _."},indexedPng:{type:"boolean",default:!0,label:"Indexed PNG",doc:"Write palette-indexed PNG files when the sheet has 256 colours or fewer (smaller, same pixels)."},nativeJson:{type:"boolean",default:!0,label:"Spritelathe JSON",doc:"Write <name>.json: frames, clips, directions, pivot, palette and the config used."},asepriteJson:{type:"enum",default:"hash",values:["none","hash","array"],label:"Aseprite-style JSON",doc:"Write <sheet>.aseprite.json in the format of Aseprite's JSON export, read by Phaser, PixiJS and others.",tiers:{free:{fixed:"none"}}},gif:{type:"boolean",default:!0,label:"GIF preview",doc:"Write an animated GIF that plays every clip with all directions side by side."},gifScale:{type:"int",default:2,min:1,max:8,step:1,label:"GIF scale",doc:"Integer upscale of the GIF preview."},gifBackground:{type:"color",keywords:["transparent"],default:"transparent",label:"GIF background",doc:"'transparent' or a colour such as #5b6777. GIF has no partial transparency: on a transparent background a see-through ground shadow is drawn as a 2x2 stipple."},framesZip:{type:"boolean",default:!1,label:"Frames as ZIP",doc:"Write every frame as its own PNG in <name>_frames.zip.",tiers:{free:{fixed:!1}}},paletteFile:{type:"enum",default:"none",values:["none","hex","gpl","pal"],label:"Palette file",doc:"Also write the palette that was used, for your pixel editor."}}},vm={normalMap:{free:{fixed:!1}},depthMap:{free:{fixed:!1}}};function os(s){if(s&&typeof s=="object"&&!Object.isFrozen(s)){Object.freeze(s);for(let e of Object.keys(s))os(s[e])}return s}function _m(){let s=[];for(let e of rs){let t=ym[e]||{},n=[];for(let i of Object.keys(t))n.push([i,t[i],!1]);for(let i of Object.keys(Xn))Xn[i].group===e&&n.push([i,Xn[i],!0]);for(let[i,r,o]of n){let a=`${e}.${i}`,l={path:a,group:e,key:i,type:r.type,default:r.default,label:r.label,help:r.doc,style:o};if(r.type==="int"||r.type==="number")l.min=r.min,l.max=r.max,l.step=r.step;else if(r.type==="enum"){let u=ss[a]||{};l.values=r.values.map(h=>({value:h,label:u[h]||String(h)}))}else r.type==="color"?l.keywords=r.keywords?r.keywords.slice():r.auto?["auto"]:[]:r.type==="string"&&(l.maxLength=r.maxLength);let c=o?vm[i]:r.tiers;l.tiers=c?JSON.parse(JSON.stringify(c)):{},s.push(l)}}return os(s)}var pn=_m(),Mh=new Map(pn.map(s=>[s.path,s])),Sh={};for(let s of rs)Sh[s]=pn.filter(e=>e.group===s);function ao(s){return Array.isArray(s)?s.slice():s}function $n(){let s={version:lo};for(let e of rs){s[e]={};for(let t of Sh[e])s[e][t.key]=ao(t.default)}return s}function Sn(s){return s!==null&&typeof s=="object"&&!Array.isArray(s)}var wm=/^#[0-9a-fA-F]{6}$/,bm=/^#[0-9a-fA-F]{3}$/;function bh(s){if(typeof s!="string")return null;let e=s.trim();return wm.test(e)?e.toLowerCase():bm.test(e)?("#"+e[1]+e[1]+e[2]+e[2]+e[3]+e[3]).toLowerCase():/^[0-9a-fA-F]{6}$/.test(e)?"#"+e.toLowerCase():null}function Rt(s){let e=typeof s=="string"?`"${s}"`:JSON.stringify(s);return e===void 0?String(s):e.length>60?e.slice(0,57)+"...":e}function Mm(s,e,t){let n=s.path;switch(s.type){case"int":case"number":{if(typeof e!="number"||e!==e||e===1/0||e===-1/0){t("type",`${n} must be a number (got ${Rt(e)})`);return}let i=e;return s.type==="int"&&i!==Math.round(i)&&(i=Math.round(i),t("clamped",`${n} must be a whole number: ${e} was rounded to ${i}`)),i<s.min?(t("clamped",`${n} was raised from ${i} to its minimum ${s.min}`),i=s.min):i>s.max&&(t("clamped",`${n} was lowered from ${i} to its maximum ${s.max}`),i=s.max),i}case"boolean":if(typeof e!="boolean"){t("type",`${n} must be true or false (got ${Rt(e)})`);return}return e;case"enum":{for(let i of s.values)if(i.value===e)return e;for(let i of s.values)if(typeof e=="string"&&String(i.value)===e)return i.value;t("enum",`${n} must be one of ${s.values.map(i=>i.value).join(", ")} (got ${Rt(e)})`);return}case"color":{if(typeof e=="string"&&s.keywords.indexOf(e.trim().toLowerCase())>=0)return e.trim().toLowerCase();let i=bh(e);if(i===null){let r=s.keywords.length?` or ${s.keywords.map(o=>`"${o}"`).join(" / ")}`:"";t("type",`${n} must be a colour like "#1a1c2c"${r} (got ${Rt(e)})`);return}return i}case"string":{if(typeof e!="string"){t("type",`${n} must be text (got ${Rt(e)})`);return}return e.length>s.maxLength?(t("clamped",`${n} was shortened to ${s.maxLength} characters`),e.slice(0,s.maxLength)):e}case"stringList":{if(typeof e=="string")return[e];if(!Array.isArray(e)||e.some(i=>typeof i!="string")){t("type",`${n} must be a list of names (got ${Rt(e)})`);return}return e.slice()}case"colorList":{if(!Array.isArray(e)){t("type",`${n} must be a list of colours like "#1a1c2c" (got ${Rt(e)})`);return}let i=[];for(let r of e){let o=bh(r);if(o===null){t("type",`${n} holds ${Rt(r)}, which is not a colour like "#1a1c2c"`);return}i.indexOf(o)<0&&i.push(o)}return i.length>256&&(t("clamped",`${n} has ${i.length} colours; only the first 256 are used`),i.length=256),i}default:throw new Error(`config.js: unknown option type "${s.type}"`)}}function Sm(s,e){let t=[];for(let n=0;n<=e.length;n++)t.push(n);for(let n=1;n<=s.length;n++){let i=[n];for(let r=1;r<=e.length;r++)i.push(Math.min(t[r]+1,i[r-1]+1,t[r-1]+(s[n-1]===e[r-1]?0:1)));t=i}return t[e.length]}function el(s,e){let t=String(s).toLowerCase(),n=pn.filter(i=>i.key.toLowerCase()===t);if(n.length===0){let i=e?pn.filter(o=>o.group===e):pn,r=t.length<=4?1:2;n=i.filter(o=>Sm(o.key.toLowerCase(),t)<=r),n.length>3&&(n=[])}return n.length?`; did you mean ${n.map(i=>i.path).join(" or ")}?`:""}function Am(s,e){let t=Gt[s.preset];if(!t)return;let n=t.pitch,i=t.startAngle;e.preset&&!e.pitch&&(s.pitch=n),e.preset&&!e.startAngle&&(s.startAngle=i),(s.pitch!==n||s.startAngle!==i)&&(s.preset="custom")}function qn(s){let e=[],t=(o,a,l)=>e.push({path:o,kind:a,message:l}),n=$n(),i=s??{};if(!Sn(i))return t("","type",`The config must be an object (got ${Rt(i)})`),{config:n,errors:e.map(o=>o.message),issues:e};let r={};for(let o of Object.keys(i)){if(o==="version"){i.version!==lo&&t("version","version",`Unsupported config version ${Rt(i.version)}; this build reads version ${lo}`);continue}if(rs.indexOf(o)<0){t(o,"unknown",`Unknown config group "${o}"${el(o)} (groups: ${rs.join(", ")})`);continue}let a=i[o];if(a!=null){if(!Sn(a)){t(o,"type",`${o} must be an object of options (got ${Rt(a)})`);continue}for(let l of Object.keys(a)){let c=Mh.get(`${o}.${l}`);if(!c){t(`${o}.${l}`,"unknown",`Unknown option "${l}" in ${o}${el(l,o)}`);continue}let u=a[l];if(u==null)continue;let h=Mm(c,u,(f,d)=>t(c.path,f,d));h!==void 0&&(n[o][l]=h,o==="camera"&&(r[l]=!0))}}}return Am(n.camera,r),n.palette.mode==="custom"&&n.palette.custom.length===0&&(t("palette.custom","invalid","palette.mode is 'custom' but palette.custom is empty; using 'auto' instead"),n.palette.mode="auto"),{config:n,errors:e.map(o=>o.message),issues:e}}function mn(s,e){let t={},n=Sn(s)?s:{},i=Sn(e)?e:{};for(let r of Object.keys(n))t[r]=Sn(n[r])?{...n[r]}:ao(n[r]);for(let r of Object.keys(i)){let o=i[r];if(o!==void 0)if(Sn(o)){let a=Sn(t[r])?t[r]:{};for(let l of Object.keys(o))o[l]!==void 0&&(a[l]=ao(o[l]));t[r]=a}else t[r]=ao(o)}if(Sn(i.camera)&&Sn(t.camera)){let r=i.camera,o=typeof r.preset=="string"?Gt[r.preset]:null;o?(r.pitch===void 0&&(t.camera.pitch=o.pitch),r.startAngle===void 0&&(t.camera.startAngle=o.startAngle)):r.preset===void 0&&(r.pitch!==void 0||r.startAngle!==void 0)&&(t.camera.preset="custom")}return t}function tl(s){let e={};for(let t of pn){if(!t.style)continue;let n=s&&s[t.group];n&&n[t.key]!==void 0&&n[t.key]!==null&&(e[t.key]=n[t.key])}return e}function uo(s,e,t){let n=Mh.get(e);if(!n)throw new Error(`Unknown option "${e}"${el(String(e).split(".").pop())}`);return mn(s,{[n.group]:{[n.key]:t}})}var Em=["light","outline","color","palette","shadow"],Tm=["downsample","coverage","cleanup"],nr=os({clean:{label:"Clean 3-band",description:"Three cel bands, thin dark outline, 24 automatic colours. The all-round default.",config:{}},soft16:{label:"Soft 16-bit",description:"Four bands with a gentle rim light and a 32-colour palette, like a 16-bit console RPG.",config:{light:{bands:4,shadowDarkness:.5,hueShift:.5,rim:.25,ambient:.3},outline:{outlineDarken:.6,innerDarken:.35},color:{saturation:1.1},palette:{mode:"auto",colors:32}}},bold:{label:"Bold outline",description:"Heavy near-black outline with filled corners and strong two-band shading. Reads well on busy backgrounds.",config:{light:{bands:2,shadowDarkness:.5,hueShift:.5},outline:{outlineNeighbors:8,outlineColor:"#1a1c2c",innerColor:"#1a1c2c",innerDepth:.05},color:{saturation:1.2,contrast:1.1},palette:{mode:"auto",colors:16}}},flat:{label:"Flat, no outline",description:"Two soft bands, no lines at all. For minimalist and mobile styles.",config:{light:{bands:2,shadowDarkness:.4,hueShift:.4,ambient:.3},outline:{outline:"none",innerLines:!1},color:{saturation:1.1},palette:{mode:"auto",colors:16}}},gameboy:{label:"Game Boy",description:"Four shades of green with a fine dither and the darkest shade as outline.",config:{light:{bands:3,shadowDarkness:.75,hueShift:0,ambient:.2},outline:{outlineColor:"#081820",innerColor:"#081820"},color:{saturation:0,contrast:1.25,brightness:.05},palette:{mode:"preset",preset:"nintendo-gameboy-bgb",dither:"bayer2",ditherStrength:.35}}},pico8:{label:"PICO-8",description:"The 16 PICO-8 colours with punchy saturation and a black outline.",config:{light:{bands:2,shadowDarkness:.5,hueShift:.2},outline:{outlineColor:"#000000",innerColor:"#000000",innerDepth:.08},color:{saturation:1.1,contrast:1.15},palette:{mode:"preset",preset:"pico-8"}}},gritty:{label:"Gritty dither",description:"Dark and desaturated: smooth shading squeezed into 12 colours with a 4x4 dither between them.",config:{light:{bands:0,shadowDarkness:.75,hueShift:.5,ambient:.15,lightIntensity:1.1},outline:{outlineColor:"#140c1c",innerColor:"#140c1c"},color:{saturation:.8,contrast:1.15},palette:{mode:"auto",colors:12,dither:"bayer4",ditherStrength:.8}}},isoprop:{label:"Isometric prop",description:"Isometric 2:1 view from four corners with a ground shadow, light fixed to the scene.",config:{camera:{preset:"isometric30",directions:4},light:{bands:3,lightSpace:"camera",lightAzimuth:-50,lightElevation:45,shadowDarkness:.5},outline:{innerNormal:50},shadow:{shadow:!0,shadowOpacity:.3},palette:{mode:"auto",colors:24}}},retro8:{label:"Retro 8-bit",description:"One flat tone per material plus a single shadow band on the Sweetie 16 palette.",config:{light:{bands:2,shadowDarkness:.45,hueShift:.2},outline:{outlineColor:"#1a1c2c",innerColor:"#1a1c2c"},color:{saturation:1.2},palette:{mode:"preset",preset:"sweetie-16"}}},mono:{label:"1-bit ink",description:"Black and white: lit surfaces white, shadows black, a 2x2 dither in between.",config:{light:{bands:3,shadowDarkness:.85,hueShift:0,ambient:.2,lightIntensity:1.3},outline:{outlineColor:"#000000",innerColor:"#000000"},color:{saturation:0,contrast:1.6,brightness:.25},palette:{mode:"preset",preset:"1bit-black-and-white",dither:"bayer2",ditherStrength:.5}}}}),ir=os(Object.fromEntries(Object.keys(Gt).map(s=>[s,{label:Gt[s].label,config:{camera:{preset:s,pitch:Gt[s].pitch,startAngle:Gt[s].startAngle}}}])));function as(s,e){let t=nr[e];if(!t)throw new Error(`Unknown style preset "${e}" (presets: ${Object.keys(nr).join(", ")})`);let n=$n(),i={};for(let r of Em)i[r]=n[r];i.render={};for(let r of Tm)i.render[r]=n.render[r];return mn(mn(s||n,i),t.config)}function nl(s,e){let t=ir[e];if(!t)throw new Error(`Unknown camera preset "${e}" (presets: ${Object.keys(ir).join(", ")})`);return mn(s||$n(),t.config)}var An=os({free:{id:"free",label:"Free",maxFrameSize:96,directions:[1,4,8],maxClips:1,normalMap:!1,depthMap:!1,framesZip:!1,asepriteJson:!1,batch:!1,cli:!1,mcp:!1},pro:{id:"pro",label:"Pro",maxFrameSize:512,directions:[1,4,8,16,32],maxClips:0,normalMap:!0,depthMap:!0,framesZip:!0,asepriteJson:!0,batch:!0,cli:!0,mcp:!0}}),Cm={"frame.width":(s,e)=>`Frame width ${s} px is a Pro feature; the free version renders up to ${e} px.`,"frame.height":(s,e)=>`Frame height ${s} px is a Pro feature; the free version renders up to ${e} px.`,"camera.directions":(s,e)=>`${s} directions is a Pro feature; using ${e} directions.`,"animation.maxClips":()=>"The free version exports one clip at a time; only the first selected clip is rendered. Pro exports all clips.","render.normalMap":()=>"Normal maps are a Pro feature; the normal map was switched off.","render.depthMap":()=>"Depth maps are a Pro feature; the depth map was switched off.","export.framesZip":()=>"Frames as ZIP is a Pro feature; it was switched off.","export.asepriteJson":()=>"Aseprite-style JSON is a Pro feature; it was switched off."};function Mi(s,e){if(!Object.prototype.hasOwnProperty.call(An,e))throw new Error(`Unknown tier "${e}" (tiers: ${Object.keys(An).join(", ")})`);let t=qn(s).config,n=[];for(let i of pn){let r=i.tiers[e];if(!r)continue;let o=t[i.group][i.key],a=o;if(r.fixed!==void 0)a=r.fixed;else if(r.max!==void 0)o>r.max&&(a=r.max);else if(r.values&&r.values.indexOf(o)<0){a=r.values[0];for(let c of r.values)c<=o&&c>a&&(a=c)}if(a===o||(t[i.group][i.key]=a,i.path==="animation.maxClips"&&t.animation.clips.length===1))continue;let l=Cm[i.path];n.push(l?l(o,a):`${i.label} is limited in the ${An[e].label} version; using ${Rt(a)}.`)}return{config:t,limited:n}}function il(s){let e=s.palette;if(e.mode==="preset"){let t=es(e.preset);return t?t.colors.slice():null}return e.mode==="custom"?e.custom.slice():null}oe();oe();oe();function cl(s){if(typeof s!="string")throw new TypeError("hexToRgb: expected a string");let e=/^\s*(?:#|0x)?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})\s*$/i.exec(s);if(!e)throw new Error(`hexToRgb: "${s}" is not a hex colour`);let t=e[1];t.length===3&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]);let n=parseInt(t.slice(0,6),16);return[n>>16,n>>8&255,n&255]}function Ch(s,e,t){return"#"+(or(s)<<16|or(e)<<8|or(t)).toString(16).padStart(6,"0")}function or(s){let e=Math.round(Number(s));return e>0?e>255?255:e:0}function Si(s){let e=new Uint8Array(s.length*3);for(let t=0;t<s.length;t++)e.set(cl(s[t]),t*3);return e}function En(s){let e=po(s,"paletteToHexList"),t=new Array(e);for(let n=0;n<e;n++)t[n]=Ch(s[n*3],s[n*3+1],s[n*3+2]);return t}function po(s,e){if(!s||typeof s.length!="number"||s.length%3!==0)throw new TypeError(`${e}: palette must be an array of rgb triplets`);return s.length/3}var Ah=1048576;function Rh(s){let e=s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);return Math.round(e*Ah)/Ah}var ho=new Float64Array(256),Ih=new Float64Array(255);for(let s=0;s<256;s++)ho[s]=Rh(s/255);for(let s=0;s<255;s++)Ih[s]=Rh((s+.5)/255);function rl(s){let e=0,t=255;for(;e<t;){let n=e+t>>1;s>=Ih[n]?e=n+1:t=n}return e}function sl(s){if(!(s>0))return 0;let e=1;for(;s<.125;)s*=8,e*=.5;for(;s>=1;)s*=.125,e*=2;let t=.4285714285714286+.5714285714285714*s;for(let n=0;n<6;n++)t=(2*t+s/(t*t))/3;return t*e}function Rm(s,e,t,n,i){let r=sl(.4122214708*s+.5363325363*e+.0514459929*t),o=sl(.2119034982*s+.6806995451*e+.1073969566*t),a=sl(.0883024619*s+.2817188376*e+.6299787005*t);n[i]=.2104542553*r+.793617785*o-.0040720468*a,n[i+1]=1.9779984951*r-2.428592205*o+.4505937099*a,n[i+2]=.0259040371*r+.7827717662*o-.808675766*a}function Ph(s,e,t){let n=s+.3963377774*e+.2158037573*t,i=s-.1055613458*e-.0638541728*t,r=s-.0894841775*e-1.291485548*t,o=n*n*n,a=i*i*i,l=r*r*r;return[rl(4.0767416621*o-3.3077115913*a+.2309699292*l),rl(-1.2684380046*o+2.6097574011*a-.3413193965*l),rl(-.0041960863*o-.7034186147*a+1.707614701*l)]}var ul=.206,hl=.03,ll=(1+ul)/(1+hl);function Im(s){let e=ll*s-ul;return .5*(e+Math.sqrt(e*e+4*hl*ll*s))}function Pm(s){return(s*s+ul*s)/(ll*(s+hl))}function ar(s,e,t){Rm(ho[s>>16],ho[s>>8&255],ho[s&255],e,t),e[t]=Im(e[t])}function Lm(s,e,t){let n=Ph(Pm(s>0?s:0),e,t);return n[0]<<16|n[1]<<8|n[2]}function Dm(s,e){let t=new Float64Array(e*3);for(let n=0;n<e;n++)ar(s[n*3]<<16|s[n*3+1]<<8|s[n*3+2],t,n*3);return t}var ls=class{constructor(e,t){this.Values=e,this.allocate(t)}allocate(e){this.bits=e,this.mask=(1<<e)-1,this.keys=new Int32Array(1<<e).fill(-1),this.values=new this.Values(1<<e),this.size=0}slot(e){let t=this.keys,n=Math.imul(e,2654435761)>>>32-this.bits;for(;t[n]!==-1&&t[n]!==e;)n=n+1&this.mask;return n}set(e,t){let n=this.slot(e);this.keys[n]===-1&&((this.size+1)*2>this.keys.length&&(this.grow(),n=this.slot(e)),this.keys[n]=e,this.size++),this.values[n]=t}add(e,t){let n=this.slot(e);this.keys[n]===-1?this.set(e,t):this.values[n]+=t}grow(){let e=this.keys,t=this.values;this.allocate(this.bits+1);for(let n=0;n<e.length;n++){if(e[n]===-1)continue;let i=this.slot(e[n]);this.keys[i]=e[n],this.values[i]=t[n],this.size++}}};function Lh(s,e){let t=s&&s.rgba?s.rgba:s;if(!t||typeof t.length!="number"||t.length%4!==0)throw new TypeError(`${e}: expected RGBA pixel data`);return t}function Um(s,e){let t=new ls(Float64Array,12);for(let o of s){let a=Lh(o,"buildPalette"),l=-1,c=0;for(let u=0;u<a.length;u+=4){if(a[u+3]<e)continue;let h=a[u]<<16|a[u+1]<<8|a[u+2];if(h===l){c++;continue}c>0&&t.add(l,c),l=h,c=1}c>0&&t.add(l,c)}let n=[];for(let o=0;o<t.keys.length;o++)t.keys[o]!==-1&&n.push(o);n.sort((o,a)=>t.keys[o]-t.keys[a]);let i=new Int32Array(n.length),r=new Float64Array(n.length);for(let o=0;o<n.length;o++)i[o]=t.keys[n[o]],r[o]=t.values[n[o]];return{keys:i,counts:r}}var Fm=4096,Nm=24;function Om(s,e){let t=s.length;if(t<=Fm){let m=new Float64Array(t*3);for(let g=0;g<t;g++)ar(s[g],m,g*3);return{n:t,pos:m,weight:e,topKey:s,topCount:e}}let n=32768,i=new Float64Array(n*3),r=new Float64Array(n),o=new Int32Array(n),a=new Float64Array(n),l=new Float64Array(3);for(let m=0;m<t;m++){let g=s[m],x=g>>19<<10|(g>>11&31)<<5|g>>3&31;ar(g,l,0);let w=e[m];i[x*3]+=l[0]*w,i[x*3+1]+=l[1]*w,i[x*3+2]+=l[2]*w,r[x]+=w,w>a[x]&&(a[x]=w,o[x]=g)}let c=0;for(let m=0;m<n;m++)r[m]>0&&c++;let u=new Float64Array(c*3),h=new Float64Array(c),f=new Int32Array(c),d=new Float64Array(c),p=0;for(let m=0;m<n;m++){let g=r[m];g!==0&&(u[p*3]=i[m*3]/g,u[p*3+1]=i[m*3+1]/g,u[p*3+2]=i[m*3+2]/g,h[p]=g,f[p]=o[m],d[p]=a[m],p++)}return{n:c,pos:u,weight:h,topKey:f,topCount:d}}function Bm(s,e,t){let{n,pos:i,weight:r}=s,o=new Float64Array(e*3),a=new Float64Array(n);for(let h=0;h<n;h++)a[h]=Math.sqrt(r[h]*Math.sqrt(r[h]));let l=new Float64Array(n).fill(1/0),c=(h,f,d,p)=>{o[h*3]=f,o[h*3+1]=d,o[h*3+2]=p;for(let m=0;m<n;m++){let g=i[m*3]-f,x=i[m*3+1]-d,w=i[m*3+2]-p,v=g*g+x*x+w*w;v<l[m]&&(l[m]=v)}},u=t.length/3;for(let h=0;h<u;h++)c(h,t[h*3],t[h*3+1],t[h*3+2]);for(let h=u;h<e;h++){let f=-1,d=-1;for(let p=0;p<n;p++){let m=h===0?r[p]:a[p]*l[p];m>d&&(d=m,f=p)}c(h,i[f*3],i[f*3+1],i[f*3+2])}return o}function Eh(s,e,t,n){let{n:i,pos:r}=s,o=!1;for(let a=0;a<i;a++){let l=r[a*3],c=r[a*3+1],u=r[a*3+2],h=0,f=1/0;for(let d=0;d<t;d++){let p=l-e[d*3],m=c-e[d*3+1],g=u-e[d*3+2],x=p*p+m*m+g*g;x<f&&(f=x,h=d)}n[a]!==h&&(n[a]=h,o=!0)}return o}function km(s,e,t){let{n,pos:i,weight:r,topKey:o,topCount:a}=s,l=t.length/3,c=Bm(s,e,t),u=new Int32Array(n).fill(-1),h=new Float64Array(e*3),f=new Float64Array(e);for(let g=0;g<Nm&&Eh(s,c,e,u);g++){h.fill(0),f.fill(0);for(let x=0;x<n;x++){let w=u[x],v=r[x];h[w*3]+=i[x*3]*v,h[w*3+1]+=i[x*3+1]*v,h[w*3+2]+=i[x*3+2]*v,f[w]+=v}for(let x=l;x<e;x++)f[x]!==0&&(c[x*3]=h[x*3]/f[x],c[x*3+1]=h[x*3+1]/f[x],c[x*3+2]=h[x*3+2]/f[x])}Eh(s,c,e,u),f.fill(0);let d=new Int32Array(e).fill(-1),p=new Float64Array(e);for(let g=0;g<n;g++){let x=u[g];f[x]+=r[g],a[g]>p[x]&&(p[x]=a[g],d[x]=o[g])}let m=[];for(let g=l;g<e;g++)f[g]!==0&&(p[g]*2>=f[g]?m.push(d[g]):m.push(Lm(c[g*3],c[g*3+1],c[g*3+2])));return m}function zm(s){if(s==null)return[];let e=typeof s=="string"?[s]:s,t=e.length>0&&typeof e[0]=="string"?Si(Array.from(e)):e,n=po(t,"buildPalette (opts.reserve)"),i=[];for(let r=0;r<n;r++){let o=t[r*3]<<16|t[r*3+1]<<8|t[r*3+2];i.includes(o)||i.push(o)}return i}function ol(s){let e=Array.from(new Set(s)),t=new Float64Array(3),n=new Map;for(let r of e)ar(r,t,0),n.set(r,t[0]);e.sort((r,o)=>n.get(r)-n.get(o)||r-o);let i=new Uint8Array(e.length*3);for(let r=0;r<e.length;r++)i[r*3]=e[r]>>16,i[r*3+1]=e[r]>>8&255,i[r*3+2]=e[r]&255;return i}function cs(s,e,t={}){if(!Array.isArray(s))throw new TypeError("buildPalette: frames must be an array");if(!Number.isInteger(e)||e<1||e>256)throw new RangeError("buildPalette: maxColors must be an integer from 1 to 256");let n=t.alphaThreshold??128,i=zm(t.reserve);if(i.length>e)throw new RangeError(`buildPalette: ${i.length} reserved colours do not fit in ${e}`);let{keys:r,counts:o}=Um(s,n),a=0;for(let h=0;h<r.length;h++)i.includes(r[h])||a++;if(i.length+a<=e)return ol(i.concat(Array.from(r)));if(i.length===e)return ol(i);let l=Om(r,o),c=new Float64Array(i.length*3);for(let h=0;h<i.length;h++)ar(i[h],c,h*3);let u=Math.min(e,i.length+l.n);return ol(i.concat(km(l,u,c)))}var Vm=.25,fo=16383,Hm=1<<18;function Gm(s){let e=po(s,"applyPalette");if(e===0)throw new Error("applyPalette: the palette is empty");if(e>256)throw new RangeError(`applyPalette: the palette has ${e} colours; the limit is 256`);let t=Uint8Array.from(s),n=Dm(t,e),i=new Float64Array(3),r=new ls(Int32Array,10),o=a=>{ar(a,i,0);let l=i[0],c=i[1],u=i[2],h=0,f=1/0;for(let y=0;y<e;y++){let A=l-n[y*3],b=c-n[y*3+1],T=u-n[y*3+2],E=A*A+b*b+T*T;E<f&&(f=E,h=y)}let d=n[h*3],p=n[h*3+1],m=n[h*3+2],g=h,x=0,w=1/0;for(let y=0;y<e;y++){let A=n[y*3]-d,b=n[y*3+1]-p,T=n[y*3+2]-m,E=A*A+b*b+T*T;if(E===0)continue;let L=((l-d)*A+(c-p)*b+(u-m)*T)/E;if(L<=0)continue;let P=f-L*L*E,M=(P>0?P:0)+Vm*L*(1-L)*E;M<w&&(w=M,g=y,x=L)}let v=Math.round((x>.5?.5:x)*2*fo),_=n[g*3]>d||n[g*3]===d&&g>h?1:0;return h|g<<8|v<<16|_<<30};return{bytes:t,count:e,lookup(a){let l=r.slot(a);if(r.keys[l]===a)return r.values[l];let c=o(a);return r.size>=Hm&&(r=new ls(Int32Array,10)),r.set(a,c),c}}}var rr=null;function Dh(s){if(rr&&rr.bytes.length===s.length){let e=!0;for(let t=0;t<s.length&&e;t++)e=rr.bytes[t]===s[t];if(e)return rr}return rr=Gm(s),rr}function us(s,e,t,n){return Dh(s).lookup(or(e)<<16|or(t)<<8|or(n))&255}var Th={bayer2:al(2),bayer4:al(4),bayer8:al(8)};function al(s){let e=[0];for(let t=1;t<s;t*=2){let n=new Array(t*t*4);for(let i=0;i<t*2;i++)for(let r=0;r<t*2;r++){let o=(i<t?0:1)*2+(r<t?0:1);n[i*t*2+r]=4*e[i%t*t+r%t]+[0,2,3,1][o]}e=n}return e}function mo(s,e,t,n,i={}){if(!Number.isInteger(e)||!Number.isInteger(t)||e<0||t<0)throw new RangeError("applyPalette: width and height must be non-negative integers");if(!s||s.length!==e*t*4)throw new RangeError(`applyPalette: expected ${e*t*4} bytes of RGBA for ${e}x${t}`);let r=Dh(n),o=r.bytes,a=i.dither??"none";if(a!=="none"&&!Th[a])throw new RangeError(`applyPalette: unknown dither "${a}" (use none, bayer2, bayer4 or bayer8)`);let l=Math.min(1,Math.max(0,Number(i.strength??1))),c=a==="none"||!(l>0)?null:Th[a],u=1,h=null;if(c){let g=c.length;u=a==="bayer2"?2:a==="bayer4"?4:8,h=new Float64Array(g*2);for(let x=0;x<g;x++){let w=(c[x]+.5)/g;h[x]=(.5-l*(w-.5))*2*fo,h[g+x]=(.5-l*(.5-w))*2*fo}}let f=u*u,d=u-1,p=-1,m=0;for(let g=0;g<t;g++){let x=(g&d)*u,w=g*e*4;for(let v=0;v<e;v++,w+=4){if(s[w+3]===0)continue;let _=s[w]<<16|s[w+1]<<8|s[w+2];_!==p&&(m=r.lookup(_),p=_);let y=m&255;if(h!==null){let A=m>>16&fo,b=x+(v&d);A>h[(m>>30)*f+b]&&(y=m>>8&255)}s[w]=o[y*3],s[w+1]=o[y*3+1],s[w+2]=o[y*3+2]}}return s}function Wm(s){return typeof s!="string"?"":s.replace(/\\/g,"/").split("/").pop().replace(/\.[A-Za-z0-9]{1,5}$/,"").trim()}function sr(s){let e=Number(s);if(!Number.isInteger(e)||e<0||e>255)throw new Error(`parsePalette: "${s}" is not a colour value from 0 to 255`);return e}function go(s,e){if(typeof s!="string")throw new TypeError("parsePalette: expected the palette file as text");let t=s.replace(/^﻿/,"").split(/\r\n|\r|\n/).map(c=>c.trim()),n=t.find(c=>c.length>0)??"",i=[],r="",o;if(/^GIMP Palette/i.test(n)){o="gpl";for(let c of t.slice(t.indexOf(n)+1)){if(c===""||c.startsWith("#"))continue;let u=/^(Name|Columns)\s*:\s*(.*)$/i.exec(c);if(u){u[1].toLowerCase()==="name"&&(r=u[2].trim());continue}let h=/^(\d+)\s+(\d+)\s+(\d+)(?:\s.*)?$/.exec(c);if(!h)throw new Error(`parsePalette: cannot read GIMP palette line "${c}"`);i.push(sr(h[1])<<16|sr(h[2])<<8|sr(h[3]))}}else if(/^JASC-PAL/i.test(n)){o="pal";for(let c of t.filter(u=>u!=="").slice(3)){let u=/^(\d+)\s+(\d+)\s+(\d+)(?:\s+\d+)?$/.exec(c);if(!u)throw new Error(`parsePalette: cannot read JASC palette line "${c}"`);i.push(sr(u[1])<<16|sr(u[2])<<8|sr(u[3]))}}else{let c=t.filter(h=>h!==""&&!h.startsWith(";")&&!h.startsWith("//")).join(" ").split(/[\s,]+/).filter(h=>h!==""),u=/^(#|0x)?([0-9a-f]{6}|[0-9a-f]{8})$/i;if(c.length>0&&c.every(h=>u.test(h))){o="hex";for(let h of c){let f=u.exec(h),d=f[2].length===8&&!f[1]?f[2].slice(2):f[2].slice(0,6);i.push(parseInt(d,16))}}else{o="text";let h=/#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z_])/gi;for(let f=h.exec(s);f!==null;f=h.exec(s)){let d=cl(f[1]);i.push(d[0]<<16|d[1]<<8|d[2])}}}let a=Array.from(new Set(i));if(a.length===0)throw new Error("parsePalette: no colours found");if(a.length>256)throw new Error(`parsePalette: the palette has ${a.length} colours; the limit is 256`);let l=new Uint8Array(a.length*3);for(let c=0;c<a.length;c++)l[c*3]=a[c]>>16,l[c*3+1]=a[c]>>8&255,l[c*3+2]=a[c]&255;return{name:r||Wm(e)||"Custom palette",format:o,palette:l}}function fl(s){let e=Lh(s,"paletteFromImage"),t=new Set,n=-1;for(let o=0;o<e.length;o+=4){if(e[o+3]<128)continue;let a=e[o]<<16|e[o+1]<<8|e[o+2];if(a!==n&&(n=a,t.add(a),t.size>256))throw new Error("paletteFromImage: the image has more than 256 colours, so it is not a palette image")}let i=new Uint8Array(t.size*3),r=0;for(let o of t)i[r++]=o>>16,i[r++]=o>>8&255,i[r++]=o&255;return i}function dl(s,e="hex",t="Spritelathe palette"){let n=po(s,"serializePalette"),i=En(s).map(r=>r.slice(1));if(e==="hex")return i.map(r=>r+`
`).join("");if(e==="gpl"){let o=`GIMP Palette
Name: ${String(t).replace(/[\r\n]+/g," ").trim()||"Spritelathe palette"}
Columns: ${Math.min(16,Math.max(1,n))}
#
`;for(let a=0;a<n;a++){let l=[s[a*3],s[a*3+1],s[a*3+2]].map(c=>String(c).padStart(3," "));o+=`${l.join(" ")}	${i[a]}
`}return o}if(e==="pal"){let r=`JASC-PAL\r
0100\r
${n}\r
`;for(let o=0;o<n;o++)r+=`${s[o*3]} ${s[o*3+1]} ${s[o*3+2]}\r
`;return r}throw new RangeError(`serializePalette: unknown format "${e}" (use hex, gpl or pal)`)}var Bh=128,pl=class{constructor(){this.bytes=new Uint8Array(4096),this.length=0}reserve(e){if(this.length+e<=this.bytes.length)return;let t=this.bytes.length*2;for(;t<this.length+e;)t*=2;let n=new Uint8Array(t);n.set(this.bytes.subarray(0,this.length)),this.bytes=n}byte(e){this.reserve(1),this.bytes[this.length++]=e}u16(e){this.reserve(2),this.bytes[this.length++]=e&255,this.bytes[this.length++]=e>>8&255}write(e){this.reserve(e.length),this.bytes.set(e,this.length),this.length+=e.length}ascii(e){for(let t=0;t<e.length;t++)this.byte(e.charCodeAt(t))}};function Xm(s,e,t){let n=1<<t,i=n+1,r=new Int32Array(8192),o=new Int16Array(8192),a=new Uint8Array(255),l=0,c=0,u=0,h=t+1,f=i+1,d=m=>{for(c|=m<<u,u+=h;u>=8;)a[l++]=c&255,c>>>=8,u-=8,l===255&&(s.byte(255),s.write(a),l=0)};s.byte(t),r.fill(-1),d(n);let p=e[0];for(let m=1;m<e.length;m++){let g=e[m],x=p<<8|g,w=Math.imul(x,2654435761)>>>19;for(;r[w]!==-1&&r[w]!==x;)w=w+1&8191;if(r[w]===x){p=o[w];continue}d(p),f===4096?(d(n),r.fill(-1),h=t+1,f=i+1):(f>=1<<h&&h++,r[w]=x,o[w]=f++),p=g}d(p),d(i),u>0&&(a[l++]=c&255),l>0&&(s.byte(l),s.write(a.subarray(0,l))),s.byte(0)}function Uh(s,e,t){let n=new Uint8Array(3<<t);n.set(e),s.write(n)}function Fh(s){let e=1;for(;1<<e<s;)e++;return e}function Nh(s,e,t){let n=-1,i=!1;for(let r=0;r<s.length;r+=4){if(s[r+3]<Bh){i=!0;continue}let o=s[r]<<16|s[r+1]<<8|s[r+2];o!==n&&(n=o,e.size<=t&&e.add(o))}return i}function Oh(s){let e=new Uint8Array(s.length*3);return s.forEach((t,n)=>{e[n*3]=t>>16,e[n*3+1]=t>>8&255,e[n*3+2]=t&255}),e}function $m(s,e,t,n){let{width:i,height:r,rgba:o}=s,a=new Map;for(let f=e.length/3-1;f>=0;f--)a.set(e[f*3]<<16|e[f*3+1]<<8|e[f*3+2],f);let l=new Uint8Array(i*n*r*n),c=i*n,u=-1,h=0;for(let f=0;f<r;f++){let d=f*n*c;for(let p=0;p<i;p++){let m=(f*i+p)*4,g;if(o[m+3]<Bh)g=t;else{let x=o[m]<<16|o[m+1]<<8|o[m+2];x!==u&&(u=x,h=a.get(x),h===void 0&&(h=us(e,o[m],o[m+1],o[m+2]),a.set(x,h))),g=h}for(let x=0;x<n;x++)l[d+p*n+x]=g}for(let p=1;p<n;p++)l.copyWithin(d+p*c,d,d+c)}return l}function ml(s,e={}){if(!Array.isArray(s)||s.length===0)throw new Error("encodeGif: at least one frame is required");let{width:t,height:n}=s[0];if(!Number.isInteger(t)||!Number.isInteger(n)||t<1||n<1)throw new RangeError("encodeGif: width and height must be positive integers");let i=e.scale??1;if(!Number.isInteger(i)||i<1||i>16)throw new RangeError("encodeGif: scale must be an integer from 1 to 16");if(t*i>65535||n*i>65535)throw new RangeError("encodeGif: GIF images are limited to 65535 pixels per side");s.forEach((p,m)=>{if(p.width!==t||p.height!==n)throw new Error(`encodeGif: frame ${m} is ${p.width}x${p.height} but frame 0 is ${t}x${n}`);if(!p.rgba||p.rgba.length!==t*n*4)throw new RangeError(`encodeGif: frame ${m} needs ${t*n*4} bytes of RGBA`)});let r=e.loop??0;if(!Number.isInteger(r)||r<-1||r>65535)throw new RangeError("encodeGif: loop must be an integer from -1 to 65535");let o=e.delayMs??100;if(e.palette&&(e.palette.length%3!==0||e.palette.length===0||e.palette.length>768))throw new RangeError("encodeGif: palette must hold 1 to 256 rgb triplets");let a=new Set,l=!1;for(let p of s)l=Nh(p.rgba,a,256)||l;let c=l?1:0,u=null;e.palette&&e.palette.length/3+c<=256?u=Uint8Array.from(e.palette):a.size+c<=256&&(u=Oh(Array.from(a)));let h=new pl;if(h.ascii("GIF89a"),h.u16(t*i),h.u16(n*i),u){let p=u.length/3+c,m=Fh(p);h.byte(240|m-1),h.byte(l?u.length/3:0),h.byte(0),Uh(h,u,m)}else h.byte(112),h.byte(0),h.byte(0);s.length>1&&r>=0&&(h.write([33,255,11]),h.ascii("NETSCAPE2.0"),h.write([3,1]),h.u16(r),h.byte(0));let f=0,d=0;for(let p of s){let m=u;if(!m){let _=new Set;Nh(p.rgba,_,256),m=_.size+c<=256?Oh(Array.from(_)):cs([p],256-c)}let g=m.length/3,x=Fh(g+c),w=Number.isFinite(p.delayMs)?p.delayMs:o;f+=Math.max(0,w);let v=Math.max(2,Math.round(f/10)-d);d+=v,h.write([33,249,4,l?9:4]),h.u16(Math.min(65535,v)),h.byte(l?g:0),h.byte(0),h.byte(44),h.u16(0),h.u16(0),h.u16(t*i),h.u16(n*i),u?h.byte(0):(h.byte(128|x-1),Uh(h,m,x)),Xm(h,$m(p,m,g,i),Math.max(2,x))}return h.byte(59),h.bytes.slice(0,h.length)}oe();oe();var at=Uint8Array,wt=Uint16Array,Ml=Int32Array,xo=new at([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yo=new at([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vl=new at([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hh=function(s,e){for(var t=new wt(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new Ml(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Gh=Hh(xo,2),Wh=Gh.b,_l=Gh.r;Wh[28]=258,_l[258]=28;var Xh=Hh(yo,0),qm=Xh.b,kh=Xh.r,wl=new wt(32768);for(Ue=0;Ue<32768;++Ue)Tn=(Ue&43690)>>1|(Ue&21845)<<1,Tn=(Tn&52428)>>2|(Tn&13107)<<2,Tn=(Tn&61680)>>4|(Tn&3855)<<4,wl[Ue]=((Tn&65280)>>8|(Tn&255)<<8)>>1;var Tn,Ue,gn=function(s,e,t){for(var n=s.length,i=0,r=new wt(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new wt(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new wt(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=e-s[i],h=o[s[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[wl[h]>>l]=c}else for(a=new wt(n),i=0;i<n;++i)s[i]&&(a[i]=wl[o[s[i]-1]++]>>15-s[i]);return a},Yn=new at(288);for(Ue=0;Ue<144;++Ue)Yn[Ue]=8;var Ue;for(Ue=144;Ue<256;++Ue)Yn[Ue]=9;var Ue;for(Ue=256;Ue<280;++Ue)Yn[Ue]=7;var Ue;for(Ue=280;Ue<288;++Ue)Yn[Ue]=8;var Ue,ds=new at(32);for(Ue=0;Ue<32;++Ue)ds[Ue]=5;var Ue,Ym=gn(Yn,9,0),Zm=gn(Yn,9,1),jm=gn(ds,5,0),Km=gn(ds,5,1),gl=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},Wt=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},xl=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Sl=function(s){return(s+7)/8|0},$h=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new at(s.subarray(e,t))};var Jm=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Xt=function(s,e,t){var n=new Error(e||Jm[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Xt),!t)throw n;return n},Qm=function(s,e,t,n){var i=s.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new at(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new at(i*3));var c=function(X){var Y=t.length;if(X>Y){var xe=new at(Math.max(Y*2,X));xe.set(t),t=xe}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,p=e.d,m=e.m,g=e.n,x=i*8;do{if(!d){u=Wt(s,h,1);var w=Wt(s,h+1,3);if(h+=3,w)if(w==1)d=Zm,p=Km,m=9,g=5;else if(w==2){var A=Wt(s,h,31)+257,b=Wt(s,h+10,15)+4,T=A+Wt(s,h+5,31)+1;h+=14;for(var E=new at(T),L=new at(19),P=0;P<b;++P)L[vl[P]]=Wt(s,h+P*3,7);h+=b*3;for(var M=gl(L),C=(1<<M)-1,D=gn(L,M,1),P=0;P<T;){var S=D[Wt(s,h,C)];h+=S&15;var v=S>>4;if(v<16)E[P++]=v;else{var I=0,N=0;for(v==16?(N=3+Wt(s,h,3),h+=2,I=E[P-1]):v==17?(N=3+Wt(s,h,7),h+=3):v==18&&(N=11+Wt(s,h,127),h+=7);N--;)E[P++]=I}}var O=E.subarray(0,A),z=E.subarray(A);m=gl(O),g=gl(z),d=gn(O,m,1),p=gn(z,g,1)}else Xt(1);else{var v=Sl(h)+4,_=s[v-4]|s[v-3]<<8,y=v+_;if(y>i){l&&Xt(0);break}a&&c(f+_),t.set(s.subarray(v,y),f),e.b=f+=_,e.p=h=y*8,e.f=u;continue}if(h>x){l&&Xt(0);break}}a&&c(f+131072);for(var Z=(1<<m)-1,j=(1<<g)-1,$=h;;$=h){var I=d[xl(s,h)&Z],G=I>>4;if(h+=I&15,h>x){l&&Xt(0);break}if(I||Xt(2),G<256)t[f++]=G;else if(G==256){$=h,d=null;break}else{var B=G-254;if(G>264){var P=G-257,F=xo[P];B=Wt(s,h,(1<<F)-1)+Wh[P],h+=F}var H=p[xl(s,h)&j],q=H>>4;H||Xt(3),h+=H&15;var z=qm[q];if(q>3){var F=yo[q];z+=xl(s,h)&(1<<F)-1,h+=F}if(h>x){l&&Xt(0);break}a&&c(f+131072);var W=f+B;if(f<z){var K=r-z,ne=Math.min(z,W);for(K+f<0&&Xt(3);f<ne;++f)t[f]=n[K+f]}for(;f<W;++f)t[f]=t[f-z]}}e.l=d,e.p=$,e.b=f,e.f=u,d&&(u=1,e.m=m,e.d=p,e.n=g)}while(!u);return f!=t.length&&o?$h(t,0,f):t.subarray(0,f)},Cn=function(s,e,t){t<<=e&7;var n=e/8|0;s[n]|=t,s[n+1]|=t>>8},hs=function(s,e,t){t<<=e&7;var n=e/8|0;s[n]|=t,s[n+1]|=t>>8,s[n+2]|=t>>16},yl=function(s,e){for(var t=[],n=0;n<s.length;++n)s[n]&&t.push({s:n,f:s[n]});var i=t.length,r=t.slice();if(!i)return{t:Yh,l:0};if(i==1){var o=new at(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(y,A){return y.f-A.f}),t.push({s:-1,f:25001});var a=t[0],l=t[1],c=0,u=1,h=2;for(t[0]={s:-1,f:a.f+l.f,l:a,r:l};u!=i-1;)a=t[t[c].f<t[h].f?c++:h++],l=t[c!=u&&t[c].f<t[h].f?c++:h++],t[u++]={s:-1,f:a.f+l.f,l:a,r:l};for(var f=r[0].s,n=1;n<i;++n)r[n].s>f&&(f=r[n].s);var d=new wt(f+1),p=bl(t[u-1],d,0);if(p>e){var n=0,m=0,g=p-e,x=1<<g;for(r.sort(function(A,b){return d[b.s]-d[A.s]||A.f-b.f});n<i;++n){var w=r[n].s;if(d[w]>e)m+=x-(1<<p-d[w]),d[w]=e;else break}for(m>>=g;m>0;){var v=r[n].s;d[v]<e?m-=1<<e-d[v]++-1:++n}for(;n>=0&&m;--n){var _=r[n].s;d[_]==e&&(--d[_],++m)}p=e}return{t:new at(d),l:p}},bl=function(s,e,t){return s.s==-1?Math.max(bl(s.l,e,t+1),bl(s.r,e,t+1)):e[s.s]=t},zh=function(s){for(var e=s.length;e&&!s[--e];);for(var t=new wt(++e),n=0,i=s[0],r=1,o=function(l){t[n++]=l},a=1;a<=e;++a)if(s[a]==i&&a!=e)++r;else{if(!i&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(i),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(i);r=1,i=s[a]}return{c:t.subarray(0,n),n:e}},fs=function(s,e){for(var t=0,n=0;n<e.length;++n)t+=s[n]*e[n];return t},qh=function(s,e,t){var n=t.length,i=Sl(e+2);s[i]=n&255,s[i+1]=n>>8,s[i+2]=s[i]^255,s[i+3]=s[i+1]^255;for(var r=0;r<n;++r)s[i+r+4]=t[r];return(i+4+n)*8},Vh=function(s,e,t,n,i,r,o,a,l,c,u){Cn(e,u++,t),++i[256];for(var h=yl(i,15),f=h.t,d=h.l,p=yl(r,15),m=p.t,g=p.l,x=zh(f),w=x.c,v=x.n,_=zh(m),y=_.c,A=_.n,b=new wt(19),T=0;T<w.length;++T)++b[w[T]&31];for(var T=0;T<y.length;++T)++b[y[T]&31];for(var E=yl(b,7),L=E.t,P=E.l,M=19;M>4&&!L[vl[M-1]];--M);var C=c+5<<3,D=fs(i,Yn)+fs(r,ds)+o,S=fs(i,f)+fs(r,m)+o+14+3*M+fs(b,L)+2*b[16]+3*b[17]+7*b[18];if(l>=0&&C<=D&&C<=S)return qh(e,u,s.subarray(l,l+c));var I,N,O,z;if(Cn(e,u,1+(S<D)),u+=2,S<D){I=gn(f,d,0),N=f,O=gn(m,g,0),z=m;var Z=gn(L,P,0);Cn(e,u,v-257),Cn(e,u+5,A-1),Cn(e,u+10,M-4),u+=14;for(var T=0;T<M;++T)Cn(e,u+3*T,L[vl[T]]);u+=3*M;for(var j=[w,y],$=0;$<2;++$)for(var G=j[$],T=0;T<G.length;++T){var B=G[T]&31;Cn(e,u,Z[B]),u+=L[B],B>15&&(Cn(e,u,G[T]>>5&127),u+=G[T]>>12)}}else I=Ym,N=Yn,O=jm,z=ds;for(var T=0;T<a;++T){var F=n[T];if(F>255){var B=F>>18&31;hs(e,u,I[B+257]),u+=N[B+257],B>7&&(Cn(e,u,F>>23&31),u+=xo[B]);var H=F&31;hs(e,u,O[H]),u+=z[H],H>3&&(hs(e,u,F>>5&8191),u+=yo[H])}else hs(e,u,I[F]),u+=N[F]}return hs(e,u,I[256]),u+N[256]},eg=new Ml([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Yh=new at(0),tg=function(s,e,t,n,i,r){var o=r.z||s.length,a=new at(n+o+5*(1+Math.ceil(o/7e3))+i),l=a.subarray(n,a.length-i),c=r.l,u=(r.r||0)&7;if(e){u&&(l[0]=r.r>>3);for(var h=eg[e-1],f=h>>13,d=h&8191,p=(1<<t)-1,m=r.p||new wt(32768),g=r.h||new wt(p+1),x=Math.ceil(t/3),w=2*x,v=function(he){return(s[he]^s[he+1]<<x^s[he+2]<<w)&p},_=new Ml(25e3),y=new wt(288),A=new wt(32),b=0,T=0,E=r.i||0,L=0,P=r.w||0,M=0;E+2<o;++E){var C=v(E),D=E&32767,S=g[C];if(m[D]=S,g[C]=D,P<=E){var I=o-E;if((b>7e3||L>24576)&&(I>423||!c)){u=Vh(s,l,0,_,y,A,T,L,M,E-M,u),L=b=T=0,M=E;for(var N=0;N<286;++N)y[N]=0;for(var N=0;N<30;++N)A[N]=0}var O=2,z=0,Z=d,j=D-S&32767;if(I>2&&C==v(E-j))for(var $=Math.min(f,I)-1,G=Math.min(32767,E),B=Math.min(258,I);j<=G&&--Z&&D!=S;){if(s[E+O]==s[E+O-j]){for(var F=0;F<B&&s[E+F]==s[E+F-j];++F);if(F>O){if(O=F,z=j,F>$)break;for(var H=Math.min(j,F-2),q=0,N=0;N<H;++N){var W=E-j+N&32767,K=m[W],ne=W-K&32767;ne>q&&(q=ne,S=W)}}}D=S,S=m[D],j+=D-S&32767}if(z){_[L++]=268435456|_l[O]<<18|kh[z];var X=_l[O]&31,Y=kh[z]&31;T+=xo[X]+yo[Y],++y[257+X],++A[Y],P=E+O,++b}else _[L++]=s[E],++y[s[E]]}}for(E=Math.max(E,P);E<o;++E)_[L++]=s[E],++y[s[E]];u=Vh(s,l,c,_,y,A,T,L,M,E-M,u),c||(r.r=u&7|l[u/8|0]<<3,u-=7,r.h=g,r.p=m,r.i=E,r.w=P)}else{for(var E=r.w||0;E<o+c;E+=65535){var xe=E+65535;xe>=o&&(l[u/8|0]=c,xe=o),u=qh(l,u+1,s.subarray(E,xe))}r.i=o}return $h(a,0,n+Sl(u)+i)};var Zh=function(){var s=1,e=0;return{p:function(t){for(var n=s,i=e,r=t.length|0,o=0;o!=r;){for(var a=Math.min(o+2655,r);o<a;++o)i+=n+=t[o];n=(n&65535)+15*(n>>16),i=(i&65535)+15*(i>>16)}s=n,e=i},d:function(){return s%=65521,e%=65521,(s&255)<<24|(s&65280)<<8|(e&255)<<8|e>>8}}},ng=function(s,e,t,n,i){if(!i&&(i={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new at(r.length+s.length);o.set(r),o.set(s,r.length),s=o,i.w=r.length}return tg(s,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(s.length)))*1.5):20:12+e.mem,t,n,i)};var jh=function(s,e,t){for(;t;++e)s[e]=t,t>>>=8};var ig=function(s,e){var t=e.level,n=t==0?0:t<6?1:t==9?3:2;if(s[0]=120,s[1]=n<<6|(e.dictionary&&32),s[1]|=31-(s[0]<<8|s[1])%31,e.dictionary){var i=Zh();i.p(e.dictionary),jh(s,2,i.d())}},rg=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&Xt(6,"invalid zlib data"),(s[1]>>5&1)==+!e&&Xt(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function ps(s,e){e||(e={});var t=Zh();t.p(s);var n=ng(s,e,e.dictionary?6:2,4);return ig(n,e),jh(n,n.length-4,t.d()),n}function Kh(s,e){return Qm(s.subarray(rg(s,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var sg=typeof TextDecoder<"u"&&new TextDecoder,og=0;try{sg.decode(Yh,{stream:!0}),og=1}catch{}var Qh=[137,80,78,71,13,10,26,10],ef=1<<28,tf=new Uint32Array(256);for(let s=0;s<256;s++){let e=s;for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;tf[s]=e>>>0}function vo(s,e=0){let t=~e>>>0;for(let n=0;n<s.length;n++)t=tf[(t^s[n])&255]^t>>>8;return~t>>>0}function ag(s,e){if(s instanceof Uint8Array)return s;if(s instanceof ArrayBuffer)return new Uint8Array(s);if(ArrayBuffer.isView(s))return new Uint8Array(s.buffer,s.byteOffset,s.byteLength);throw new TypeError(`${e}: expected a Uint8Array or ArrayBuffer`)}function lr(s,e){let t=new Uint8Array(12+e.length),n=new DataView(t.buffer);n.setUint32(0,e.length);for(let i=0;i<4;i++)t[4+i]=s.charCodeAt(i);return t.set(e,8),n.setUint32(8+e.length,vo(t.subarray(4,8+e.length))),t}function lg(s,e,t){let n=new Map,i=[];if(t){for(let l=0;l+2<t.length;l+=3){let c=(4278190080|t[l]<<16|t[l+1]<<8|t[l+2])>>>0;n.has(c)||n.set(c,i.length),i.push(c)}if(i.length>256)return null}let r=new Uint8Array(e),o=-1,a=0;for(let l=0,c=0;l<e;l++,c+=4){let u=s[c+3],h=u===0?0:(u<<24|s[c]<<16|s[c+1]<<8|s[c+2])>>>0;if(h!==o){let f=n.get(h);if(f===void 0){if(i.length===256)return null;f=i.length,n.set(h,f),i.push(h)}o=h,a=f}r[l]=a}if(!t){let l=i.map((u,h)=>h);l.sort((u,h)=>(i[u]>>>24===255)-(i[h]>>>24===255)||u-h);let c=new Uint8Array(i.length);l.forEach((u,h)=>{c[u]=h});for(let u=0;u<e;u++)r[u]=c[r[u]];return{indices:r,entries:l.map(u=>i[u])}}return{indices:r,entries:i}}function cg(s,e,t,n){let i=Math.ceil(e*n/8);if(n===8)return{raw:s,rowBytes:i};let r=new Uint8Array(i*t);for(let o=0;o<t;o++)for(let a=0;a<e;a++){let l=a*n;r[o*i+(l>>3)]|=s[o*e+a]<<8-n-(l&7)}return{raw:r,rowBytes:i}}function nf(s,e,t){let n=s+e-t,i=n>s?n-s:s-n,r=n>e?n-e:e-n,o=n>t?n-t:t-n;return i<=r&&i<=o?s:r<=o?e:t}function ug(s,e,t){let n=new Uint8Array((e+1)*t);for(let i=0;i<t;i++)n.set(s.subarray(i*e,(i+1)*e),i*(e+1)+1);return n}function hg(s,e,t,n){let i=new Uint8Array((e+1)*t),r=[1,2,3,4].map(()=>new Uint8Array(e)),o=new Float64Array(5);for(let a=0;a<t;a++){let l=a*e,c=l-e;o.fill(0);for(let f=0;f<e;f++){let d=s[l+f],p=f>=n?s[l+f-n]:0,m=a>0?s[c+f]:0,g=f>=n&&a>0?s[c+f-n]:0,x=d-p&255,w=d-m&255,v=d-(p+m>>1)&255,_=d-nf(p,m,g)&255;r[0][f]=x,r[1][f]=w,r[2][f]=v,r[3][f]=_,o[0]+=d<128?d:256-d,o[1]+=x<128?x:256-x,o[2]+=w<128?w:256-w,o[3]+=v<128?v:256-v,o[4]+=_<128?_:256-_}let u=0;for(let f=1;f<5;f++)o[f]<o[u]&&(u=f);let h=a*(e+1);i[h]=u,i.set(u===0?s.subarray(l,l+e):r[u-1],h+1)}return i}function Zn(s,e={}){let t=s?.width,n=s?.height,i=s?.rgba;if(!Number.isInteger(t)||!Number.isInteger(n)||t<1||n<1)throw new RangeError("encodePng: width and height must be positive integers");if(t*n>ef)throw new RangeError(`encodePng: ${t}x${n} is too large`);if(!i||i.length!==t*n*4)throw new RangeError(`encodePng: expected ${t*n*4} bytes of RGBA for ${t}x${n}`);let r=e.level??9;if(!Number.isInteger(r)||r<0||r>9)throw new RangeError("encodePng: level must be 0..9");let o=e.filter??"auto";if(o!=="auto"&&o!=="none"&&o!=="adaptive")throw new RangeError(`encodePng: unknown filter "${o}" (use auto, none or adaptive)`);let a=e.indexed??(e.palette?"auto":!1);if(e.palette&&e.palette.length%3!==0)throw new TypeError("encodePng: palette must be an array of rgb triplets");let l=a?lg(i,t*n,e.palette??null):null;if(a===!0&&!l)throw new Error("encodePng: the image needs more than 256 palette entries, so it cannot be indexed");let c=new Uint8Array(13),u=new DataView(c.buffer);u.setUint32(0,t),u.setUint32(4,n);let h=[Uint8Array.from(Qh)],f,d,p;if(l){let _=Math.max(1,l.entries.length),y=_<=2?1:_<=4?2:_<=16?4:8;({raw:f,rowBytes:d}=cg(l.indices,t,n,y)),p=1,c[8]=y,c[9]=3;let A=new Uint8Array(_*3),b=0;l.entries.forEach((E,L)=>{A[L*3]=E>>>16&255,A[L*3+1]=E>>>8&255,A[L*3+2]=E&255,E>>>24!==255&&(b=L+1)});let T=new Uint8Array(b);for(let E=0;E<b;E++)T[E]=l.entries[E]>>>24;h.push(lr("IHDR",c),lr("PLTE",A)),b>0&&h.push(lr("tRNS",T))}else f=ArrayBuffer.isView(i)?new Uint8Array(i.buffer,i.byteOffset,i.byteLength):Uint8Array.from(i),d=t*4,p=4,c[8]=8,c[9]=6,h.push(lr("IHDR",c));let m=l!==null&&c[8]<8,g=null;if((o!=="adaptive"||m)&&(g=ps(ug(f,d,n),{level:r})),o!=="none"&&!m){let _=ps(hg(f,d,n,p),{level:r});(g===null||_.length<g.length)&&(g=_)}h.push(lr("IDAT",g),lr("IEND",new Uint8Array(0)));let x=0;for(let _ of h)x+=_.length;let w=new Uint8Array(x),v=0;for(let _ of h)w.set(_,v),v+=_.length;return w}var fg={0:1,2:3,3:1,4:2,6:4},Jh={0:[1,2,4,8,16],2:[8,16],3:[1,2,4,8],4:[8,16],6:[8,16]},dg=[[0,0,8,8],[4,0,8,8],[0,4,4,8],[2,0,4,4],[0,2,2,4],[1,0,2,2],[0,1,1,2]];function pg(s,e,t,n,i){let r=new Uint8Array(t*n);for(let o=0;o<n;o++){let a=s[e++],l=o*t,c=l-t;if(a===0||a===2&&o===0)r.set(s.subarray(e,e+t),l);else if(a===1)for(let u=0;u<t;u++)r[l+u]=s[e+u]+(u>=i?r[l+u-i]:0);else if(a===2)for(let u=0;u<t;u++)r[l+u]=s[e+u]+r[c+u];else if(a===3)for(let u=0;u<t;u++){let h=u>=i?r[l+u-i]:0,f=o>0?r[c+u]:0;r[l+u]=s[e+u]+(h+f>>1)}else if(a===4)for(let u=0;u<t;u++){let h=u>=i?r[l+u-i]:0,f=o>0?r[c+u]:0,d=u>=i&&o>0?r[c+u-i]:0;r[l+u]=s[e+u]+nf(h,f,d)}else throw new Error(`decodePng: unknown row filter ${a}`);e+=t}return r}function ms(s){let e=ag(s,"decodePng");if(e.length<8||Qh.some((C,D)=>e[D]!==C))throw new Error("decodePng: not a PNG file");let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=null,i=null,r=null,o=!1,a=[],l=8;for(;!o;){if(l+12>e.length)throw new Error("decodePng: the file is truncated");let C=t.getUint32(l);if(l+12+C>e.length)throw new Error("decodePng: the file is truncated");let D=String.fromCharCode(e[l+4],e[l+5],e[l+6],e[l+7]),S=e.subarray(l+8,l+8+C);if(vo(e.subarray(l+4,l+8+C))!==t.getUint32(l+8+C))throw new Error(`decodePng: CRC mismatch in ${D} chunk (the file is corrupt)`);let I=(e[l+4]&32)===0;if(l+=12+C,n===null&&D!=="IHDR")throw new Error("decodePng: IHDR must be the first chunk");if(D==="IHDR"){if(n!==null||C!==13)throw new Error("decodePng: bad IHDR chunk");if(n={width:(S[0]<<24|S[1]<<16|S[2]<<8|S[3])>>>0,height:(S[4]<<24|S[5]<<16|S[6]<<8|S[7])>>>0,depth:S[8],colorType:S[9],interlace:S[12]},!Jh[n.colorType]||!Jh[n.colorType].includes(n.depth))throw new Error(`decodePng: unsupported colour type ${n.colorType} at bit depth ${n.depth}`);if(S[10]!==0||S[11]!==0||n.interlace>1)throw new Error("decodePng: unsupported compression, filter or interlace method");if(n.width===0||n.height===0||n.width*n.height>ef)throw new Error(`decodePng: unsupported image size ${n.width}x${n.height}`)}else if(D==="PLTE"){if(C===0||C%3!==0||C>768)throw new Error("decodePng: bad PLTE chunk");i=S.slice()}else if(D==="tRNS")r=S.slice();else if(D==="IDAT")a.push(S);else if(D==="IEND")o=!0;else if(I)throw new Error(`decodePng: unknown critical chunk ${D}`)}if(a.length===0)throw new Error("decodePng: the file has no image data");let{width:c,height:u,depth:h,colorType:f}=n;if(f===3&&i===null)throw new Error("decodePng: indexed image without a palette");let d=0;for(let C of a)d+=C.length;let p=new Uint8Array(d),m=0;for(let C of a)p.set(C,m),m+=C.length;let g;try{g=Kh(p)}catch(C){throw new Error(`decodePng: cannot decompress image data (${C.message})`)}let x=fg[f],w=x*h,v=Math.max(1,w>>3),_=n.interlace===1?dg:[[0,0,1,1]],y=new Uint8ClampedArray(c*u*4),A=(1<<h)-1,b=i?i.length/3:0,T=new Uint8Array(h<8?A+1:0);for(let C=0;C<T.length;C++)T[C]=Math.round(C*255/A);let E=r!==null&&(f===0||f===2)&&r.length>=x*2,L=[0,0,0];if(E)for(let C=0;C<x;C++)L[C]=r[C*2]<<8|r[C*2+1];let P=[0,0,0,0],M=0;for(let[C,D,S,I]of _){let N=Math.ceil((c-C)/S),O=Math.ceil((u-D)/I);if(N<=0||O<=0)continue;let z=Math.ceil(N*w/8);if(M+(z+1)*O>g.length)throw new Error("decodePng: image data is too short");let Z=pg(g,M,z,O,v);if(M+=(z+1)*O,h===8&&f===6&&S===1&&I===1){y.set(Z);continue}if(h===8&&f===2&&!E&&S===1&&I===1){for(let j=0,$=0;j<Z.length;j+=3,$+=4)y[$]=Z[j],y[$+1]=Z[j+1],y[$+2]=Z[j+2],y[$+3]=255;continue}for(let j=0;j<O;j++){let $=j*z,G=((D+j*I)*c+C)*4;for(let B=0;B<N;B++,G+=S*4){for(let H=0;H<x;H++){let q=B*x+H;h===8?P[H]=Z[$+q]:h===16?P[H]=Z[$+q*2]<<8|Z[$+q*2+1]:P[H]=Z[$+(q*h>>3)]>>8-h-(q*h&7)&A}if(f===3){let H=P[0];if(H>=b)throw new Error("decodePng: palette index out of range");y[G]=i[H*3],y[G+1]=i[H*3+1],y[G+2]=i[H*3+2],y[G+3]=r!==null&&H<r.length?r[H]:255;continue}let F=E&&P[0]===L[0]&&(x===1||P[1]===L[1]&&P[2]===L[2]);if(h===16)for(let H=0;H<x;H++)P[H]>>=8;else if(h<8)for(let H=0;H<x;H++)P[H]=T[P[H]];f===0||f===4?(y[G]=y[G+1]=y[G+2]=P[0],y[G+3]=f===4?P[1]:F?0:255):(y[G]=P[0],y[G+1]=P[1],y[G+2]=P[2],y[G+3]=f===6?P[3]:F?0:255)}}}return{width:c,height:u,rgba:y,colorType:f,bitDepth:h,interlaced:n.interlace===1,palette:i}}oe();var rf=0,sf=33,of=2048,af=65535,lf=4294967295;function mg(s,e){if(typeof s=="string")return new TextEncoder().encode(s);if(s instanceof Uint8Array)return s;if(s instanceof ArrayBuffer)return new Uint8Array(s);if(ArrayBuffer.isView(s))return new Uint8Array(s.buffer,s.byteOffset,s.byteLength);throw new TypeError(`createZip: entry "${e}" needs data as a Uint8Array or a string`)}function gg(s){if(typeof s!="string"||s==="")throw new TypeError("createZip: every entry needs a name");let e=s.replace(/\\/g,"/"),t=e.split("/");if(e.startsWith("/")||/^[A-Za-z]:/.test(e)||t.includes("..")||t.includes(".")||t.slice(0,-1).includes("")||e.includes("\0"))throw new Error(`createZip: "${s}" is not a safe relative path`);return e}function cr(s,e={}){if(!Array.isArray(s))throw new TypeError("createZip: entries must be an array");if(s.length>af)throw new RangeError(`createZip: at most ${af} entries are supported`);let t=e.level??9;if(!Number.isInteger(t)||t<0||t>9)throw new RangeError("createZip: level must be 0..9");let n=new TextEncoder,i=new Set,r=[],o=0,a=0;for(let h of s){let f=gg(h?.name);if(i.has(f))throw new Error(`createZip: duplicate entry name "${f}"`);i.add(f);let d=n.encode(f);if(d.length>65535)throw new RangeError(`createZip: the name "${f.slice(0,40)}..." is too long`);let p=f.endsWith("/"),m=p&&h.data==null?new Uint8Array(0):mg(h.data,f);if(p&&m.length>0)throw new Error(`createZip: directory entry "${f}" cannot have data`);let g=m,x=0;if(t>0&&m.length>0){let v=ps(m,{level:t});v.length-6<m.length&&(g=v.subarray(2,v.length-4),x=8)}let w={nameBytes:d,data:m,body:g,method:x,crc:vo(m),offset:o,isDirectory:p};if(r.push(w),o+=30+d.length+g.length,a+=46+d.length,m.length>lf||o>lf)throw new RangeError("createZip: archives over 4 GB are not supported")}let l=new Uint8Array(o+a+22),c=new DataView(l.buffer),u=0;for(let h of r)c.setUint32(u,67324752,!0),c.setUint16(u+4,h.method===8?20:10,!0),c.setUint16(u+6,of,!0),c.setUint16(u+8,h.method,!0),c.setUint16(u+10,rf,!0),c.setUint16(u+12,sf,!0),c.setUint32(u+14,h.crc,!0),c.setUint32(u+18,h.body.length,!0),c.setUint32(u+22,h.data.length,!0),c.setUint16(u+26,h.nameBytes.length,!0),c.setUint16(u+28,0,!0),l.set(h.nameBytes,u+30),l.set(h.body,u+30+h.nameBytes.length),u+=30+h.nameBytes.length+h.body.length;for(let h of r)c.setUint32(u,33639248,!0),c.setUint16(u+4,20,!0),c.setUint16(u+6,h.method===8?20:10,!0),c.setUint16(u+8,of,!0),c.setUint16(u+10,h.method,!0),c.setUint16(u+12,rf,!0),c.setUint16(u+14,sf,!0),c.setUint32(u+16,h.crc,!0),c.setUint32(u+20,h.body.length,!0),c.setUint32(u+24,h.data.length,!0),c.setUint16(u+28,h.nameBytes.length,!0),c.setUint32(u+38,h.isDirectory?16:0,!0),c.setUint32(u+42,h.offset,!0),l.set(h.nameBytes,u+46),u+=46+h.nameBytes.length;return c.setUint32(u,101010256,!0),c.setUint16(u+8,r.length,!0),c.setUint16(u+10,r.length,!0),c.setUint32(u+12,a,!0),c.setUint32(u+16,o,!0),l}oe();var ff="Spritelathe",xg="1.0.0",yg=12,cf=["directions-rows","grid","strip"],Al=16384,vg=["S","SSW","SW","WSW","W","WNW","NW","NNW","N","NNE","NE","ENE","E","ESE","SE","SSE"];function $e(s,e){throw new Error(`${s}: ${e}`)}function Rn(s){return Number.isInteger(s)&&s>=1}function _g(s){let e=s.map(n=>{let i=(n%360+360)%360/22.5;return Number.isInteger(i)?vg[i]:null});if(e.every(n=>n!==null)&&new Set(e).size===e.length)return e;let t=Math.max(2,String(s.length-1).length);return s.map((n,i)=>"D"+String(i).padStart(t,"0"))}function El(s,e){return String(s??"").trim().replace(/[^A-Za-z0-9-]+/g,"_").replace(/^_+|_+$/g,"")||e}function uf(s){let e=new Set;return s.map(t=>{let n=t;for(let i=2;e.has(n);i++)n=`${t}_${i}`;return e.add(n),n})}function df(s,e){if(!s||typeof s!="object")throw new TypeError(`${e}: expected a job object`);let t=s.frames??null;if(t!==null&&!Array.isArray(t))throw new TypeError(`${e}: job.frames must be an array`);let n=t&&t.length>0?t[0]:null,i=s.frameWidth??n?.width,r=s.frameHeight??n?.height;(!Rn(i)||!Rn(r))&&$e(e,"the job needs frameWidth and frameHeight (or frames to take them from)");let o=s.directions;if(o==null){n||$e(e,"the job needs directions (or frames to count them from)");let m=0;for(let g of t)m=Math.max(m,(g.direction??0)+1);o=m}if(typeof o=="number"){Rn(o)||$e(e,"directions must be a positive integer");let m=o;o=Array.from({length:m},(g,x)=>x*360/m)}(!Array.isArray(o)||o.length===0)&&$e(e,"directions must be a count or a non-empty list");let a=o.map(m=>typeof m=="number"?{yaw:m}:m);for(let m of a)(!m||!Number.isFinite(m.yaw))&&$e(e,"every direction needs a numeric yaw");let l=_g(a.map(m=>m.yaw)),c=uf(a.map((m,g)=>El(m.name,l[g]))),u=a.map((m,g)=>({index:g,name:c[g],yaw:m.yaw})),h=s.clips;if(h==null){n||$e(e,"the job needs clips (or frames to derive them from)");let m=[];for(let g of t){let x=g.clipIndex??0;(!Number.isInteger(x)||x<0)&&$e(e,"frame.clipIndex must be a non-negative integer"),m[x]||(m[x]={name:g.clip??null,frameCount:0}),m[x].frameCount=Math.max(m[x].frameCount,(g.frame??0)+1)}for(let g=0;g<m.length;g++)m[g]||$e(e,`no frames for clip index ${g}`);h=m}(!Array.isArray(h)||h.length===0)&&$e(e,"clips must be a non-empty list");let f=s.fps??yg,d=uf(h.map(m=>El(m?.name,"pose"))),p=h.map((m,g)=>{let x=m?.frameCount??m?.frames;Rn(x)||$e(e,`clip ${g} needs a positive frameCount`);let w=m.fps??f;return(!(w>0)||!Number.isFinite(w))&&$e(e,`clip ${g} has an invalid fps`),{index:g,name:m.name??null,label:d[g],frameCount:x,fps:w,loop:m.loop??!0}});return{name:El(s.name,"sheet"),frameWidth:i,frameHeight:r,directions:u,clips:p}}function hf(s){let e=1;for(;e<s;)e*=2;return e}function gs(s,e={}){let t="layoutSheet",n=df(s,t),i=e.mode??"directions-rows";if(!cf.includes(i))throw new RangeError(`${t}: unknown mode "${i}" (use ${cf.join(", ")})`);let r=e.padding??0,o=e.margin??0;if(!Number.isInteger(r)||r<0)throw new RangeError(`${t}: padding must be a non-negative integer`);if(!Number.isInteger(o)||o<0)throw new RangeError(`${t}: margin must be a non-negative integer`);if(e.columns!=null&&!Rn(e.columns))throw new RangeError(`${t}: columns must be a positive integer`);let a=!!e.perClip,l=!!e.powerOfTwo,{frameWidth:c,frameHeight:u,directions:h,clips:f}=n,d=h.length,p=2;for(let x of f)p=Math.max(p,String(x.frameCount-1).length);let g=(a?f.map(x=>[x]):[f]).map((x,w)=>{let v=0;for(let P of x)v+=P.frameCount*d;let _,y;if(i==="directions-rows"){_=0;for(let P of x)_+=P.frameCount;y=d}else i==="strip"?(_=v,y=1):(_=e.columns??Math.ceil(Math.sqrt(v*u/c)),_=Math.min(v,Math.max(1,_)),y=Math.ceil(v/_));let A=o*2+_*c+(_-1)*r,b=o*2+y*u+(y-1)*r;l&&(A=hf(A),b=hf(b)),(A>Al||b>Al)&&$e(t,`the sheet would be ${A}x${b} pixels; the limit is ${Al} per side. Use perClip, the grid mode, fewer frames or a smaller frame size`);let T=[],E=0,L=0;for(let P of x){for(let M=0;M<d;M++)for(let C=0;C<P.frameCount;C++,E++){let D=i==="directions-rows"?L+C:E%_,S=i==="directions-rows"?M:Math.floor(E/_);T.push({name:`${P.label}_${h[M].name}_${String(C).padStart(p,"0")}`,clip:P.name,clipIndex:P.index,direction:M,frame:C,sheet:w,column:D,row:S,x:o+D*(c+r),y:o+S*(u+r),w:c,h:u})}L+=P.frameCount}return{index:w,name:a?`${n.name}_${x[0].label}`:n.name,clipIndex:a?x[0].index:null,width:A,height:b,columns:_,rows:y,cells:T}});return{mode:i,perClip:a,padding:r,margin:o,powerOfTwo:l,frameWidth:c,frameHeight:u,sheets:g}}function pf(s,e){if(!s||!Array.isArray(s.sheets))throw new TypeError(`${e}: expected a layout from layoutSheet`)}function xs(s,e,t="rgba"){let n="composeSheet";if(!Array.isArray(s))throw new TypeError(`${n}: frames must be an array`);if(pf(e,n),t!=="rgba"&&t!=="normal"&&t!=="depth")throw new RangeError(`${n}: unknown channel "${t}" (use rgba, normal or depth)`);let{frameWidth:i,frameHeight:r}=e,o=e.sheets.map(c=>({name:c.name,width:c.width,height:c.height,rgba:new Uint8ClampedArray(c.width*c.height*4)})),a=new Map;for(let c of e.sheets)for(let u of c.cells)a.set(`${u.clipIndex}/${u.direction}/${u.frame}`,u);let l=new Set;for(let c of s){let u=`${c.clipIndex??0}/${c.direction??0}/${c.frame??0}`,h=a.get(u);h||$e(n,`frame (clip ${c.clipIndex??0}, direction ${c.direction??0}, frame ${c.frame??0}) has no cell in the layout`),l.has(u)&&$e(n,`two frames claim the cell ${h.name}`),l.add(u),(c.width!==i||c.height!==r)&&$e(n,`frame ${h.name} is ${c.width}x${c.height} but the layout cells are ${i}x${r}`);let f=c[t];(!f||f.length!==i*r*4)&&$e(n,`frame ${h.name} has no ${t} buffer of ${i*r*4} bytes`);let d=o[h.sheet],p=i*4;for(let m=0;m<r;m++){let g=m*p,x=((h.y+m)*d.width+h.x)*4;if(typeof f.subarray=="function")d.rgba.set(f.subarray(g,g+p),x);else for(let w=0;w<p;w++)d.rgba[x+w]=f[g+w]}}return o}function Tl(s,e={}){let t="trimBounds";if(!Array.isArray(s))throw new TypeError(`${t}: frames must be an array`);if(s.length===0)return null;let n=e.alphaThreshold??1,{width:i,height:r}=s[0];(!Rn(i)||!Rn(r))&&$e(t,"frames need a positive width and height");let o=i,a=r,l=-1,c=-1;for(let u of s){(u.width!==i||u.height!==r)&&$e(t,"all frames must have the same size");let h=u.rgba;(!h||h.length!==i*r*4)&&$e(t,`a frame does not have ${i*r*4} bytes of RGBA`);for(let f=0;f<r;f++){let d=f*i*4+3,p=f>=a&&f<=c;for(let m=0;m<i;m++){if(p&&m>=o&&m<=l){m=l;continue}h[d+m*4]<n||(m<o&&(o=m),m>l&&(l=m),f<a&&(a=f),f>c&&(c=f))}}}return l<0?null:{x:o,y:a,width:l-o+1,height:c-a+1,sourceWidth:i,sourceHeight:r}}function Cl(s,e){let t="cropFrames";if(!Array.isArray(s))throw new TypeError(`${t}: frames must be an array`);if(!e||![e.x,e.y].every(n=>Number.isInteger(n)&&n>=0)||!Rn(e.width)||!Rn(e.height))throw new RangeError(`${t}: bounds must be { x, y, width, height } in whole pixels`);return s.map(n=>{(e.x+e.width>n.width||e.y+e.height>n.height)&&$e(t,`the bounds do not fit in a ${n.width}x${n.height} frame`);let i={...n,width:e.width,height:e.height};for(let r of["rgba","normal","depth"]){let o=n[r];if(!o)continue;let a=new Uint8ClampedArray(e.width*e.height*4);for(let l=0;l<e.height;l++){let c=((e.y+l)*n.width+e.x)*4;for(let u=0;u<e.width*4;u++)a[l*e.width*4+u]=o[c+u]}i[r]=a}return i})}function mf(s,e){let t=df(s,e),n=s.layout??gs(s,s.sheet??{});pf(n,e),(n.frameWidth!==t.frameWidth||n.frameHeight!==t.frameHeight)&&$e(e,"job.layout was made for a different frame size");let i=null;if(s.trim){let o=s.trim;[o.x,o.y,o.width,o.height,o.sourceWidth,o.sourceHeight].every(Number.isInteger)||$e(e,"job.trim must be { x, y, width, height, sourceWidth, sourceHeight }"),i={x:o.x,y:o.y,width:o.width,height:o.height,sourceWidth:o.sourceWidth,sourceHeight:o.sourceHeight}}let r=n.sheets.map((o,a)=>s.images?.[a]??`${o.name}.png`);return{info:t,layout:n,trim:i,images:r,version:String(s.version??xg)}}function wg(s){return s==null?null:Array.isArray(s)&&s.every(e=>typeof e=="string")?En(Si(s)):En(s)}function gf(s){return Math.max(1,Math.round(1e3/s))}function Rl(s){let{info:e,layout:t,trim:n,images:i,version:r}=mf(s,"toNativeJson"),o=[],a=new Map,l=new Map;for(let c of t.sheets)for(let u of c.cells)u.frame===0&&a.set(`${u.clipIndex}/${u.direction}`,o.length),l.has(u.clipIndex)||l.set(u.clipIndex,{sheet:c.index,column:u.column}),o.push({name:u.name,clip:u.clip,direction:e.directions[u.direction].name,frame:u.frame,sheet:u.sheet,x:u.x,y:u.y,w:u.w,h:u.h});return{tool:ff,version:r,format:"spritelathe-sheet",formatVersion:1,name:e.name,frame:{width:e.frameWidth,height:e.frameHeight},trim:n&&{x:n.x,y:n.y,sourceWidth:n.sourceWidth,sourceHeight:n.sourceHeight},layout:{mode:t.mode,perClip:t.perClip,padding:t.padding,margin:t.margin,powerOfTwo:t.powerOfTwo},directions:e.directions.map(c=>({index:c.index,name:c.name,yaw:c.yaw})),clips:e.clips.map(c=>({index:c.index,name:c.name,label:c.label,frameCount:c.frameCount,fps:c.fps,loop:c.loop,frameDurationMs:gf(c.fps),sheet:l.get(c.index).sheet,ranges:e.directions.map(u=>{let h=a.get(`${c.index}/${u.index}`);return{direction:u.name,name:`${c.label}_${u.name}`,from:h,to:h+c.frameCount-1}})})),sheets:t.sheets.map((c,u)=>({index:c.index,name:c.name,image:i[u],width:c.width,height:c.height,columns:c.columns,rows:c.rows})),frames:o,palette:wg(s.palette)}}function Il(s,e="hash",t=0){let n="toAsepriteJson";if(e!=="hash"&&e!=="array")throw new RangeError(`${n}: unknown format "${e}" (use hash or array)`);let{info:i,layout:r,trim:o,images:a,version:l}=mf(s,n),c=r.sheets[t];if(!c)throw new RangeError(`${n}: the layout has no sheet ${t}`);let u=[],h=[],f={};for(let p of c.cells){let m=i.clips[p.clipIndex],g=`${m.label}_${i.directions[p.direction].name}`;p.frame===0&&(h.push({name:g,from:u.length,to:u.length+m.frameCount-1,direction:"forward"}),f[g]=[]),f[g].push(p.name),u.push({filename:p.name,frame:{x:p.x,y:p.y,w:p.w,h:p.h},rotated:!1,trimmed:o!==null,spriteSourceSize:{x:o?o.x:0,y:o?o.y:0,w:p.w,h:p.h},sourceSize:{w:o?o.sourceWidth:p.w,h:o?o.sourceHeight:p.h},duration:gf(m.fps)})}let d;if(e==="array")d=u;else{d={};for(let p of u){let{filename:m,...g}=p;d[m]=g}}return{frames:d,animations:f,meta:{app:ff,version:l,image:a[t],format:"RGBA8888",size:{w:c.width,h:c.height},scale:"1",frameTags:h,layers:[{name:"Sprite",opacity:255,blendMode:"normal"}],slices:[]}}}var vf="1.0.0",bg=24,Mg=.03,Sg=24,Pl=4096,Ul="turntable",Ag=[32,160,224,96];function Eg(s,e){return String(s??"").trim().replace(/[^A-Za-z0-9-]+/g,"_").replace(/^_+|_+$/g,"")||e}function Tg(s){return Math.round(s*1e3)/1e3}function Cg(s,e){let t=s.clips||[],n=t.find(i=>i.name===e);if(!n){let i=String(e).toLowerCase(),r=t.filter(o=>String(o.name).toLowerCase()===i);r.length===1&&(n=r[0])}if(!n){let i=t.map(r=>r.name).join(", ")||"none";throw new Error(`The model has no animation clip "${e}" (clips: ${i})`)}return n}function Rg(s,e,t,n){if(!(t>0))return!0;let i=Float32Array.from(s.sample(e,0,{lockRoot:n}).positions),r=s.sample(e,t,{lockRoot:n}).positions;if(i.length!==r.length)return!1;let o=1/0,a=-1/0,l=1/0,c=-1/0,u=1/0,h=-1/0,f=0;for(let p=0;p<i.length;p+=3){let m=i[p],g=i[p+1],x=i[p+2];m<l&&(l=m),m>c&&(c=m),g<o&&(o=g),g>a&&(a=g),x<u&&(u=x),x>h&&(h=x);for(let w=0;w<3;w++){let v=i[p+w]-r[p+w],_=v<0?-v:v;_>f&&(f=_)}}let d=Math.max(c-l,a-o,h-u);return d>0?f<=d*Mg:!0}function Ig(s,e,t){let n=t.fps,i,r=!1;s>0?t.frameCount>0?i=t.frameCount:(i=Math.max(1,Math.round(s*n))+(e?0:1),r=!0):i=1;let o=!1;i>t.maxFrames&&(i=t.maxFrames,o=!0,r=!1);let a=[];for(let c=0;c<i;c++)!(s>0)||i===1?a.push(0):a.push(e?s*c/i:s*c/(i-1));let l=n;if(!r&&s>0){let c=e?i:i-1;c>0&&(l=Math.min(60,Math.max(.5,Tg(c/s))))}return{times:a,fps:l,capped:o}}function Pg(s){let e=new Error(`Invalid config: ${s.map(t=>t.message).join("; ")}`);return e.code="INVALID_CONFIG",e.errors=s.map(t=>t.message),e}function Fl(s,e){if(!s||typeof s.sample!="function"||typeof s.bounds!="function")throw new TypeError("planJob: expected a SceneAdapter with sample() and bounds()");let t=qn(e),n=t.issues.filter(b=>b.kind!=="clamped");if(n.length)throw Pg(n);let i=t.config,r=t.issues.map(b=>b.message),o=oo(tl(i)),a=i.animation,l=a.lockRoot,c=s.clips||[],u=a.static||c.length===0,h=[];if(u)a.clips.length>0&&c.length===0&&r.push("The model has no animation; it is rendered as a turntable."),h.push({index:0,name:Ul,source:null,duration:0,loop:!0,fps:a.fps,frameCount:1,times:[0]});else{let b=a.clips.length>0?a.clips.map(T=>Cg(s,T)):c.slice();b=b.filter((T,E)=>b.indexOf(T)===E),a.maxClips>0&&b.length>a.maxClips&&(r.push(`Only the first ${a.maxClips} of ${b.length} clips ${a.maxClips===1?"is":"are"} rendered (animation.maxClips).`),b=b.slice(0,a.maxClips));for(let T of b){let E=T.duration>0?T.duration:0,L=a.loop==="always"?!0:a.loop==="never"?!1:Rg(s,T.name,E,l),P=Ig(E,L,a);P.capped&&r.push(`Clip "${T.name}" was limited to ${a.maxFrames} frames (animation.maxFrames).`),h.push({index:h.length,name:T.name,source:T.name,duration:E,loop:L,fps:P.fps,frameCount:P.times.length,times:P.times})}}let f=i.camera.pitch,d=qa(i.camera.directions,{startAngle:i.camera.startAngle,clockwise:i.camera.clockwise}),p=s.bounds({clips:u?[]:h.map(b=>b.source),samples:bg,lockRoot:l,pitch:f}),m=Ya(p),g=i.frame.width,x=i.frame.height,w=o.outline==="outside"&&i.frame.padding<1?1:i.frame.padding,v=Za(p,f,d.map(b=>b.yaw),g,x,{padding:w,zoom:i.frame.zoom,shadowRadius:o.shadow?m.radius*o.shadowScale:0,shadowMinRatio:o.shadowMinRatio}),_=0;for(let b of h)_+=b.frameCount;let y=Eg(i.export.name,"sprite"),A={config:i,style:o,name:y,frameWidth:g,frameHeight:x,pitch:f,static:u,directions:d,clips:h,frameCount:_*d.length,bounds:p,ground:m,framing:v,layout:null,sheets:[],warnings:r};return A.layout=gs(_f(A,g,x),wf(A)),A.sheets=A.layout.sheets.map(b=>({name:b.name,width:b.width,height:b.height})),A}function _f(s,e,t){return{name:s.name,frameWidth:e,frameHeight:t,directions:s.directions.map(n=>({yaw:n.yaw,name:n.name})),clips:s.clips.map(n=>({name:n.name,frameCount:n.frameCount,fps:n.fps,loop:n.loop})),fps:s.config.animation.fps,version:vf}}function wf(s){let e=s.config.sheet,t=e.layout==="auto"?s.static?"strip":"directions-rows":e.layout,n={mode:t,perClip:e.perClip,padding:e.padding,margin:e.margin,powerOfTwo:e.powerOfTwo};return t==="grid"&&e.columns>0&&(n.columns=e.columns),n}function Lg(s,e){return{yaw:e,pitch:s.pitch,center:s.framing.center,worldHeight:s.framing.worldHeight,width:s.frameWidth,height:s.frameHeight,ground:s.ground}}function bf(s){return s.palette.mode!=="none"&&s.palette.dither!=="none"&&s.palette.ditherStrength>0}function Nl(s,e,t,n,i,r){let o=Qa(t,e.materials,Lg(s,n.yaw),s.style,i);return r&&(o.kind=i.output.mask.slice()),o}function xf(s){let e=[];return s.outline!=="none"&&s.outlineColor!=="auto"&&e.push(s.outlineColor),s.innerLines&&s.innerColor!=="auto"&&e.indexOf(s.innerColor)<0&&e.push(s.innerColor),e}function yf(s){let[e,t,n]=Wn(s);return"#"+(1<<24|e<<16|t<<8|n).toString(16).slice(1)}function _o(s,e,t,n){let i=s.palette.mode;if(i==="none")return null;if(i==="auto"){let o=xf(e).map(yf),a=s.palette.colors;o.length>=a&&(a=o.length+1);let l=cs(t,a,{reserve:o});return l.length?l:Si(o.length?o:["#000000"])}let r=il(s);if(!r||r.length===0)throw new Error(`Unknown palette "${s.palette.preset}"`);if(n){let o=r.map(a=>a.toLowerCase());for(let a of xf(e).map(yf))o.indexOf(a)<0&&n.push(`The line colour ${a} is not in the chosen palette; the nearest palette colour is used instead.`)}return Si(r)}function Mf(s,e,t){let n=t.palette.dither,i=t.palette.ditherStrength,r=s.kind;if(n==="none"||!(i>0)||!r){mo(s.rgba,s.width,s.height,e);return}let o=s.rgba,a=[];for(let l=0;l<r.length;l++)(r[l]===is||r[l]===Ja)&&a.push(l,us(e,o[l*4],o[l*4+1],o[l*4+2]));mo(o,s.width,s.height,e,{dither:n,strength:i});for(let l=0;l<a.length;l+=2){let c=a[l]*4,u=a[l+1]*3;o[c]=e[u],o[c+1]=e[u+1],o[c+2]=e[u+2]}}function Dg(){return new Promise(s=>{typeof setTimeout=="function"?setTimeout(s,0):s()})}function Ll(){let s=new Error("The job was cancelled");return s.name="AbortError",s.code="CANCELLED",s}function Dl(s){return new TextEncoder().encode(s)}function Ug(s){let e=new Map;for(let t of s.sheets)for(let n of t.cells)e.set(`${n.clipIndex}/${n.direction}/${n.frame}`,n.name);return e}function Fg(s){return s<=4?s:s<=16?4:8}function Ng(s,e,t,n){let i=s.config,r=e[0].width,o=e[0].height,a=s.directions.length,l=s.static?1:Fg(a),c=s.static?1:Math.ceil(a/l),u=l*r,h=c*o,f=i.export.gifScale;for(;f>1&&(u*f>Pl||h*f>Pl);)f--;if(f!==i.export.gifScale&&n.push(`The GIF preview was scaled ${f}x instead of ${i.export.gifScale}x to stay under ${Pl} px.`),u>65535||h>65535)return n.push("The GIF preview was skipped: it would be larger than 65535 px."),null;let d=i.export.gifBackground==="transparent"?null:Wn(i.export.gifBackground),p=new Map;for(let v of e)p.set(`${v.clipIndex}/${v.direction}/${v.frame}`,v);let m=()=>{let v=new Uint8ClampedArray(u*h*4);if(d)for(let _=0;_<u*h;_++)v[_*4]=d[0],v[_*4+1]=d[1],v[_*4+2]=d[2],v[_*4+3]=255;return v},g=(v,_,y,A)=>{let b=_.rgba;for(let T=0;T<o;T++)for(let E=0;E<r;E++){let L=(T*r+E)*4,P=b[L+3];if(P===0)continue;let M=((A+T)*u+y+E)*4;if(!d&&P<255){if(P<=Ag[(T&1)*2+(E&1)])continue;v[M]=b[L],v[M+1]=b[L+1],v[M+2]=b[L+2],v[M+3]=255}else d&&P<255?(v[M]=Math.round((b[L]*P+d[0]*(255-P))/255),v[M+1]=Math.round((b[L+1]*P+d[1]*(255-P))/255),v[M+2]=Math.round((b[L+2]*P+d[2]*(255-P))/255),v[M+3]=255):(v[M]=b[L],v[M+1]=b[L+1],v[M+2]=b[L+2],v[M+3]=P)}},x=[];for(let v of s.clips){let _=1e3/v.fps;if(s.static){for(let y=0;y<a;y++){let A=m();g(A,p.get(`${v.index}/${y}/0`),0,0),x.push({width:u,height:h,rgba:A,delayMs:_})}continue}for(let y=0;y<v.frameCount;y++){let A=m();for(let T=0;T<a;T++)g(A,p.get(`${v.index}/${T}/${y}`),T%l*r,Math.floor(T/l)*o);let b=!v.loop&&y===v.frameCount-1?500:0;x.push({width:u,height:h,rgba:A,delayMs:_+b})}}let w={loop:0,scale:f};return t&&!d&&t.length/3<=255&&(w.palette=t),ml(x,w)}async function wo(s,e,t={}){let n=Fl(s,e),i=n.config,r=n.warnings.slice(),o=typeof t.onProgress=="function"?t.onProgress:null,a=typeof t.shouldCancel=="function"?t.shouldCancel:null,l=typeof t.yield=="function"?t.yield:Dg,c=n.frameCount+2,u=0;o&&o(0,c,"render");let h=tr(),f=bf(i),d=i.animation.lockRoot,p=[];for(let S of n.clips)for(let I=0;I<S.frameCount;I++){let N=S.times[I],O=s.sample(S.source,N,{lockRoot:d});for(let z of n.directions){if(a&&a())throw Ll();let Z=Nl(n,s,O,z,h,f);Z.clip=S.name,Z.clipIndex=S.index,Z.direction=z.index,Z.frame=I,Z.time=N,Z.yaw=z.yaw,p.push(Z),u++,o&&o(u,c,"render"),await l()}}if(a&&a())throw Ll();let m=_o(i,n.style,p,r);if(m)for(let S of p)Mf(S,m,i);for(let S of p)delete S.kind;if(u++,o&&o(u,c,"palette"),await l(),a&&a())throw Ll();let g=null;i.sheet.trim&&(g=Tl(p),g&&(g.width!==n.frameWidth||g.height!==n.frameHeight)?p=Cl(p,g):g=null);let x=g?g.width:n.frameWidth,w=g?g.height:n.frameHeight,v=_f(n,x,w),_=g?gs(v,wf(n)):n.layout;v.layout=_,g&&(v.trim=g),m&&(v.palette=m);let y=Ug(_);for(let S of p)S.name=y.get(`${S.clipIndex}/${S.direction}/${S.frame}`);let A=xs(p,_,"rgba"),b=n.style.normalMap?xs(p,_,"normal"):null,T=n.style.depthMap?xs(p,_,"depth"):null;if(b)for(let S of b)S.name+="_normal";if(T)for(let S of T)S.name+="_depth";let E={x:n.framing.groundPixel[0]-(g?g.x:0),y:n.framing.groundPixel[1]-(g?g.y:0)},L=Rl(v);L.pivot=E,L.camera={pitch:n.pitch,startAngle:i.camera.startAngle,directions:n.directions.length,clockwise:i.camera.clockwise},L.turntable=n.static,L.maps={normal:b?b.map(S=>`${S.name}.png`):null,depth:T?T.map(S=>`${S.name}.png`):null},L.config=i;let P=i.export.asepriteJson==="array"?"array":"hash",M=_.sheets.map((S,I)=>{let N=Il(v,P,I);return n.static&&S.cells.length>1&&(N.meta.frameTags.push({name:Ul,from:0,to:S.cells.length-1,direction:"forward"}),N.animations[Ul]=S.cells.map(O=>O.name)),N}),C=[],D=S=>i.export.indexedPng?S&&m?{palette:m,indexed:"auto"}:{indexed:"auto"}:{indexed:!1};for(let S of A)C.push({name:`${S.name}.png`,mime:"image/png",data:Zn(S,D(!0))});if(b)for(let S of b)C.push({name:`${S.name}.png`,mime:"image/png",data:Zn(S,{indexed:!1})});if(T)for(let S of T)C.push({name:`${S.name}.png`,mime:"image/png",data:Zn(S,D(!1))});if(i.export.nativeJson&&C.push({name:`${n.name}.json`,mime:"application/json",data:Dl(JSON.stringify(L,null,2)+`
`)}),i.export.asepriteJson!=="none"&&M.forEach((S,I)=>{C.push({name:`${_.sheets[I].name}.aseprite.json`,mime:"application/json",data:Dl(JSON.stringify(S,null,2)+`
`)})}),i.export.paletteFile!=="none")if(m){let S=i.export.paletteFile;C.push({name:`${n.name}.palette.${S}`,mime:"text/plain",data:Dl(dl(m,S,n.name))})}else r.push("No palette file was written: palette.mode is 'none'.");if(i.export.gif){let S=Ng(n,p,m,r);S&&C.push({name:`${n.name}.gif`,mime:"image/gif",data:S})}if(i.export.framesZip){let S=[];for(let I of p)S.push({name:`frames/${I.name}.png`,data:Zn(I,D(!0))});if(b)for(let I of p)S.push({name:`normal/${I.name}.png`,data:Zn({width:I.width,height:I.height,rgba:I.normal},{indexed:!1})});if(T)for(let I of p)S.push({name:`depth/${I.name}.png`,data:Zn({width:I.width,height:I.height,rgba:I.depth},D(!1))});C.push({name:`${n.name}_frames.zip`,mime:"application/zip",data:cr(S)})}return u++,o&&o(u,c,"encode"),{plan:n,config:i,palette:m,paletteHex:m?En(m):null,frames:p,frameWidth:x,frameHeight:w,trim:g,pivot:E,layout:_,sheets:A,normalSheets:b,depthSheets:T,metadata:{native:L,aseprite:M},files:C,warnings:r,stats:{frames:p.length,colors:m?m.length/3:null}}}function ur(s,e,t={}){let n=Fl(s,e),i=n.config,r=JSON.stringify(i),o=null;if(i.palette.mode==="auto"){let a=t.maxFrames>0?t.maxFrames:Sg,l=[];for(let x of n.clips)for(let w=0;w<x.frameCount;w++)l.push({clip:x,f:w});let c=n.directions.length,u=l.length*c,h=Math.min(u,a),f=tr(),d=i.animation.lockRoot,p=[],m=-1,g=null;for(let x=0;x<h;x++){let w=h===u?x:Math.floor(x*u/h),v=Math.floor(w/c),_=h===u?n.directions[w%c]:n.directions[(x*3+v)%c];if(v!==m){let y=l[v];g=s.sample(y.clip.source,y.clip.times[y.f],{lockRoot:d}),m=v}p.push(Nl(n,s,g,_,f,!1))}o=_o(i,n.style,p,null)}else o=_o(i,n.style,[],null);return{plan:n,config:i,palette:o,key:r}}function ys(s,e,t={}){let n=t.prepared;(!n||!n.plan||n.key!==JSON.stringify(qn(e).config))&&(n=ur(s,e));let i=n.plan,r=i.config,o=i.clips[0];if(typeof t.clip=="number"){if(o=i.clips[t.clip],!o)throw new RangeError(`renderPreviewFrame: there is no clip ${t.clip} (the job has ${i.clips.length})`)}else if(typeof t.clip=="string"&&(o=i.clips.find(p=>p.name===t.clip)||i.clips.find(p=>p.name.toLowerCase()===t.clip.toLowerCase()),!o))throw new Error(`renderPreviewFrame: "${t.clip}" is not one of the job's clips (${i.clips.map(p=>p.name).join(", ")})`);let a=t.direction===void 0||t.direction===null?0:t.direction,l=i.directions[a];if(!l)throw new RangeError(`renderPreviewFrame: there is no direction ${a} (the job has ${i.directions.length})`);typeof t.yaw=="number"&&(l={index:-1,yaw:t.yaw,name:"free"});let c=typeof t.time=="number"&&t.time>0?t.time:0,u=n.scratch||(n.scratch=tr()),h=s.sample(o.source,c,{lockRoot:r.animation.lockRoot}),f=Nl(i,s,h,l,u,bf(r)),d=n.palette||(r.palette.mode==="none"?null:_o(r,i.style,[f],null));return d&&Mf(f,d,r),delete f.kind,f.clip=o.name,f.clipIndex=o.index,f.direction=l.index,f.frame=null,f.time=c,f.yaw=l.yaw,f.prepared=n,f}oe();oe();var Ad="170";var Li=0,Lc=1,ca=2;var Sf=1;var Af=100;var Ef=204,Tf=205;var Cf=0,Rf=1,If=2,Yo=3,Pf=4,Lf=5,Df=6,Uf=7,Dc=0;var Ff="attached",Og="detached",Ed=300;var Td=303;var rt=1e3,jt=1001,Cr=1002,ri=1003,Cd=1004;var Rd=1005;var Bs=1006,Id=1007;var ua=1008;var Uc=1009;var Fc=1015;var ha=1023;var Bg=1028;var Nc=2200,kg=2201,zg=2202,Rr=2300,Ir=2301,Ol=2302,Sr=2400,Ar=2401,Zo=2402,Oc=2500,Vg=2501,Pd=0,fa=1,ks=2;var Bc=0;var Ld="",Ae="srgb",Ot="srgb-linear",Dd="linear",cc="srgb";var hr=7680;var Nf=519;var uc=35044;var Pi=2e3,hc=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,Ts=Math.PI/180,Rs=180/Math.PI;function Kt(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(lt[s&255]+lt[s>>8&255]+lt[s>>16&255]+lt[s>>24&255]+"-"+lt[e&255]+lt[e>>8&255]+"-"+lt[e>>16&15|64]+lt[e>>24&255]+"-"+lt[t&63|128]+lt[t>>8&255]+"-"+lt[t>>16&255]+lt[t>>24&255]+lt[n&255]+lt[n>>8&255]+lt[n>>16&255]+lt[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function kc(s,e){return(s%e+e)%e}function Hg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Gg(s,e,t){return s!==e?(t-s)/(e-s):0}function Cs(s,e,t){return(1-t)*s+t*e}function Wg(s,e,t,n){return Cs(s,e,1-Math.exp(-t*n))}function Xg(s,e=1){return e-Math.abs(kc(s,e*2)-e)}function $g(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function qg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Yg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Zg(s,e){return s+Math.random()*(e-s)}function jg(s){return s*(.5-Math.random())}function Kg(s){s!==void 0&&(Of=s);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jg(s){return s*Ts}function Qg(s){return s*Rs}function e0(s){return(s&s-1)===0&&s!==0}function t0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function n0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function i0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Oe(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var et={DEG2RAD:Ts,RAD2DEG:Rs,generateUUID:Kt,clamp:Qe,euclideanModulo:kc,mapLinear:Hg,inverseLerp:Gg,lerp:Cs,damp:Wg,pingpong:Xg,smoothstep:$g,smootherstep:qg,randInt:Yg,randFloat:Zg,randFloatSpread:jg,seededRandom:Kg,degToRad:Jg,radToDeg:Qg,isPowerOfTwo:e0,ceilPowerOfTwo:t0,floorPowerOfTwo:n0,setQuaternionFromProperEuler:i0,normalize:Oe,denormalize:Zt},De=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],x=i[6],w=i[1],v=i[4],_=i[7],y=i[2],A=i[5],b=i[8];return r[0]=o*m+a*w+l*y,r[3]=o*g+a*v+l*A,r[6]=o*x+a*_+l*b,r[1]=c*m+u*w+h*y,r[4]=c*g+u*v+h*A,r[7]=c*x+u*_+h*b,r[2]=f*m+d*w+p*y,r[5]=f*g+d*v+p*A,r[8]=f*x+d*_+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(i*c-u*n)*m,e[2]=(a*n-i*o)*m,e[3]=f*m,e[4]=(u*t-i*l)*m,e[5]=(i*r-a*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new Me;function r0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function fc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Be={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===cc&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===cc&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ld?Dd:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bf=[.64,.33,.3,.6,.15,.06],kf=[.2126,.7152,.0722],zf=[.3127,.329],Vf=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Be.define({[Ot]:{primaries:Bf,whitePoint:zf,transfer:Dd,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:kf,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:Bf,whitePoint:zf,transfer:cc,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:kf,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}});var fr,dc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fr===void 0&&(fr=fc("canvas")),fr.width=e.width,fr.height=e.height;let n=fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s0=0,pc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Kt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(kl(i[o].image)):r.push(kl(i[o]))}else r=kl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function kl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var o0=0,Pt=class s extends Di{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=jt,i=jt,r=Bs,o=ua,a=ha,l=Uc,c=s.DEFAULT_ANISOTROPY,u=Ld){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Kt(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rt:e.x=e.x-Math.floor(e.x);break;case jt:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rt:e.y=e.y-Math.floor(e.y);break;case jt:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Ed;Pt.DEFAULT_ANISOTROPY=1;var He=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(d+1)/2,y=(x+1)/2,A=(u+f)/4,b=(h+m)/4,T=(p+g)/4;return v>_&&v>y?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=b/n):_>y?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=T/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=b/r,i=T/r),this.set(n,i,r,t),this}let w=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(h-m)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var We=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(h!==m||l!==f||c!==d||u!==p){let g=1-a,x=l*f+c*d+u*p+h*m,w=x>=0?1:-1,v=1-x*x;if(v>Number.EPSILON){let y=Math.sqrt(v),A=Math.atan2(y,x*w);g=Math.sin(g*A)/y,a=Math.sin(a*A)/y}let _=a*w;if(l=l*g+f*_,c=c*g+d*_,u=u*g+p*_,h=h*g+m*_,g===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new U,Gf=new We,vt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$t):$t.fromBufferAttribute(r,o),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),Mo.subVectors(this.max,vs),dr.subVectors(e.a,vs),pr.subVectors(e.b,vs),mr.subVectors(e.c,vs),jn.subVectors(pr,dr),Kn.subVectors(mr,pr),Ai.subVectors(dr,mr);let t=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-Ai.z,Ai.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,Ai.z,0,-Ai.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-Ai.y,Ai.x,0];return!Vl(t,dr,pr,mr,Mo)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,dr,pr,mr,Mo))?!1:(So.crossVectors(jn,Kn),t=[So.x,So.y,So.z],Vl(t,dr,pr,mr,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},In=[new U,new U,new U,new U,new U,new U,new U,new U],$t=new U,bo=new vt,dr=new U,pr=new U,mr=new U,jn=new U,Kn=new U,Ai=new U,vs=new U,Mo=new U,So=new U,Ei=new U;function Vl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ei.fromArray(s,r);let a=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),l=e.dot(Ei),c=t.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var a0=new vt,_s=new U,Hl=new U,St=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):a0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_s,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Hl)),this.expandByPoint(_s.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new U,Gl=new U,Ao=new U,Jn=new U,Wl=new U,Eo=new U,Xl=new U,Pr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gl.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ao),a=Jn.dot(this.direction),l=-Jn.dot(Ao),c=Jn.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let m=1/u;h*=m,f*=m,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Gl).addScaledVector(Ao,f),d}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,r){Wl.subVectors(t,e),Eo.subVectors(n,e),Xl.crossVectors(Wl,Eo);let o=this.direction.dot(Xl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);let l=a*this.direction.dot(Eo.crossVectors(Jn,Eo));if(l<0)return null;let c=a*this.direction.dot(Wl.cross(Jn));if(c<0||l+c>o)return null;let u=-a*Jn.dot(Xl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,p,m,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,m,g)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,m=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-m*c,t[9]=-a*l,t[2]=m-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,m=c*h;t[0]=f+m*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=m+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,m=c*h;t[0]=f-m*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=m-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,m=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+m,t[1]=l*h,t[5]=m*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=m-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-m*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+m,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=m*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l0,e,c0)}lookAt(e,t,n){let i=this.elements;return bt.subVectors(e,t),bt.lengthSq()===0&&(bt.z=1),bt.normalize(),Qn.crossVectors(n,bt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?bt.x+=1e-4:bt.z+=1e-4,bt.normalize(),Qn.crossVectors(n,bt)),Qn.normalize(),To.crossVectors(bt,Qn),i[0]=Qn.x,i[4]=To.x,i[8]=bt.x,i[1]=Qn.y,i[5]=To.y,i[9]=bt.y,i[2]=Qn.z,i[6]=To.z,i[10]=bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],x=n[14],w=n[3],v=n[7],_=n[11],y=n[15],A=i[0],b=i[4],T=i[8],E=i[12],L=i[1],P=i[5],M=i[9],C=i[13],D=i[2],S=i[6],I=i[10],N=i[14],O=i[3],z=i[7],Z=i[11],j=i[15];return r[0]=o*A+a*L+l*D+c*O,r[4]=o*b+a*P+l*S+c*z,r[8]=o*T+a*M+l*I+c*Z,r[12]=o*E+a*C+l*N+c*j,r[1]=u*A+h*L+f*D+d*O,r[5]=u*b+h*P+f*S+d*z,r[9]=u*T+h*M+f*I+d*Z,r[13]=u*E+h*C+f*N+d*j,r[2]=p*A+m*L+g*D+x*O,r[6]=p*b+m*P+g*S+x*z,r[10]=p*T+m*M+g*I+x*Z,r[14]=p*E+m*C+g*N+x*j,r[3]=w*A+v*L+_*D+y*O,r[7]=w*b+v*P+_*S+y*z,r[11]=w*T+v*M+_*I+y*Z,r[15]=w*E+v*C+_*N+y*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+m*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+g*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+x*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],m=e[13],g=e[14],x=e[15],w=h*g*c-m*f*c+m*l*d-a*g*d-h*l*x+a*f*x,v=p*f*c-u*g*c-p*l*d+o*g*d+u*l*x-o*f*x,_=u*m*c-p*h*c+p*a*d-o*m*d-u*a*x+o*h*x,y=p*h*l-u*m*l-p*a*f+o*m*f+u*a*g-o*h*g,A=t*w+n*v+i*_+r*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=w*b,e[1]=(m*f*r-h*g*r-m*i*d+n*g*d+h*i*x-n*f*x)*b,e[2]=(a*g*r-m*l*r+m*i*c-n*g*c-a*i*x+n*l*x)*b,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*b,e[4]=v*b,e[5]=(u*g*r-p*f*r+p*i*d-t*g*d-u*i*x+t*f*x)*b,e[6]=(p*l*r-o*g*r-p*i*c+t*g*c+o*i*x-t*l*x)*b,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*b,e[8]=_*b,e[9]=(p*h*r-u*m*r-p*n*d+t*m*d+u*n*x-t*h*x)*b,e[10]=(o*m*r-p*a*r+p*n*c-t*m*c-o*n*x+t*a*x)*b,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*b,e[12]=y*b,e[13]=(u*m*i-p*h*i+p*n*f-t*m*f-u*n*g+t*h*g)*b,e[14]=(p*a*i-o*m*i-p*n*l+t*m*l+o*n*g-t*a*g)*b,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,m=o*u,g=o*h,x=a*h,w=l*c,v=l*u,_=l*h,y=n.x,A=n.y,b=n.z;return i[0]=(1-(m+x))*y,i[1]=(d+_)*y,i[2]=(p-v)*y,i[3]=0,i[4]=(d-_)*A,i[5]=(1-(f+x))*A,i[6]=(g+w)*A,i[7]=0,i[8]=(p+v)*b,i[9]=(g-w)*b,i[10]=(1-(f+m))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=gr.set(i[0],i[1],i[2]).length(),o=gr.set(i[4],i[5],i[6]).length(),a=gr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],qt.copy(this);let c=1/r,u=1/o,h=1/a;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=u,qt.elements[5]*=u,qt.elements[6]*=u,qt.elements[8]*=h,qt.elements[9]*=h,qt.elements[10]*=h,t.setFromRotationMatrix(qt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Pi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),d,p;if(a===Pi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===hc)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Pi){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),f=(t+e)*c,d=(n+i)*u,p,m;if(a===Pi)p=(o+r)*h,m=-2*h;else if(a===hc)p=r*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=m,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new U,qt=new pe,l0=new U(0,0,0),c0=new U(1,1,1),Qn=new U,To=new U,bt=new U,Wf=new pe,Xf=new We,ut=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ut.DEFAULT_ORDER="XYZ";var mc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u0=0,$f=new U,xr=new We,Ln=new pe,Co=new U,ws=new U,h0=new U,f0=new We,qf=new U(1,0,0),Yf=new U(0,1,0),Zf=new U(0,0,1),jf={type:"added"},d0={type:"removed"},yr={type:"childadded",child:null},$l={type:"childremoved",child:null},ze=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Kt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new ut,n=new We,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Me}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ws,Co,this.up):Ln.lookAt(Co,ws,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ln),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d0),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,f0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=new U,Dn=new U,ql=new U,Un=new U,vr=new U,_r=new U,Kf=new U,Yl=new U,Zl=new U,jl=new U,Kl=new He,Jl=new He,Ql=new He,Ii=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yt.subVectors(e,t),i.cross(Yt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yt.subVectors(i,t),Dn.subVectors(n,t),ql.subVectors(e,t);let o=Yt.dot(Yt),a=Yt.dot(Dn),l=Yt.dot(ql),c=Dn.dot(Dn),u=Dn.dot(ql),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Kl.setScalar(0),Jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(Jl,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(e,t,n,i){return Yt.subVectors(n,t),Dn.subVectors(e,t),Yt.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),Yt.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;vr.subVectors(i,n),_r.subVectors(r,n),Yl.subVectors(e,n);let l=vr.dot(Yl),c=_r.dot(Yl);if(l<=0&&c<=0)return t.copy(n);Zl.subVectors(e,i);let u=vr.dot(Zl),h=_r.dot(Zl);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(vr,o);jl.subVectors(e,r);let d=vr.dot(jl),p=_r.dot(jl);if(p>=0&&d<=p)return t.copy(r);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(_r,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Kf.subVectors(r,i),a=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(Kf,a);let x=1/(g+m+f);return o=m*x,a=f*x,t.copy(n).addScaledVector(vr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ec(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ae){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Be.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Be.workingColorSpace){return this.r=e,this.g=t,this.b=n,Be.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Be.workingColorSpace){if(e=kc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ec(o,r,e+1/3),this.g=ec(o,r,e),this.b=ec(o,r,e-1/3)}return Be.toWorkingColorSpace(this,i),this}setStyle(e,t=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ae){let n=Ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ae){return Be.fromWorkingColorSpace(ct.copy(this),e),Math.round(Qe(ct.r*255,0,255))*65536+Math.round(Qe(ct.g*255,0,255))*256+Math.round(Qe(ct.b*255,0,255))}getHexString(e=Ae){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.fromWorkingColorSpace(ct.copy(this),t);let n=ct.r,i=ct.g,r=ct.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Be.workingColorSpace){return Be.fromWorkingColorSpace(ct.copy(this),t),e.r=ct.r,e.g=ct.g,e.b=ct.b,e}getStyle(e=Ae){Be.fromWorkingColorSpace(ct.copy(this),e);let t=ct.r,n=ct.g,i=ct.b;return e!==Ae?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(Ro);let n=Cs(ei.h,Ro.h,t),i=Cs(ei.s,Ro.s,t),r=Cs(ei.l,Ro.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ct=new ge;ge.NAMES=Ud;var p0=0,dt=class extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Kt(),this.name="",this.blending=Sf,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=Tf,this.blendEquation=Af,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sf&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ef&&(n.blendSrc=this.blendSrc),this.blendDst!==Tf&&(n.blendDst=this.blendDst),this.blendEquation!==Af&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},On=class extends dt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var je=new U,Io=new De,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=Fc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyMatrix3(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyMatrix4(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyNormalMatrix(e),this.setXYZ(t,je.x,je.y,je.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.transformDirection(e),this.setXYZ(t,je.x,je.y,je.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Oe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}};var Is=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gc=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},m0=0,It=new pe,tc=new ze,wr=new U,Mt=new vt,bs=new vt,Je=new U,pt=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Kt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(r0(e)?gc:Is)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return It.makeRotationFromQuaternion(e),this.applyMatrix4(It),this}rotateX(e){return It.makeRotationX(e),this.applyMatrix4(It),this}rotateY(e){return It.makeRotationY(e),this.applyMatrix4(It),this}rotateZ(e){return It.makeRotationZ(e),this.applyMatrix4(It),this}translate(e,t,n){return It.makeTranslation(e,t,n),this.applyMatrix4(It),this}scale(e,t,n){return It.makeScale(e,t,n),this.applyMatrix4(It),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Mt.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Mt.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Mt.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Mt.min),this.boundingBox.expandByPoint(Mt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new St);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Mt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Mt.min,bs.min),Mt.expandByPoint(Je),Je.addVectors(Mt.max,bs.max),Mt.expandByPoint(Je)):(Mt.expandByPoint(bs.min),Mt.expandByPoint(bs.max))}Mt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Je.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Je));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Je.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),Je.add(wr)),i=Math.max(i,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new U,l[T]=new U;let c=new U,u=new U,h=new U,f=new De,d=new De,p=new De,m=new U,g=new U;function x(T,E,L){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,L),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(P),a[T].add(m),a[E].add(m),a[L].add(m),l[T].add(g),l[E].add(g),l[L].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,E=w.length;T<E;++T){let L=w[T],P=L.start,M=L.count;for(let C=P,D=P+M;C<D;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new U,_=new U,y=new U,A=new U;function b(T){y.fromBufferAttribute(i,T),A.copy(y);let E=a[T];v.copy(E),v.sub(y.multiplyScalar(y.dot(E))).normalize(),_.crossVectors(A,E);let P=_.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,P)}for(let T=0,E=w.length;T<E;++T){let L=w[T],P=L.start,M=L.count;for(let C=P,D=P+M;C<D;C+=3)b(e.getX(C+0)),b(e.getX(C+1)),b(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Je.fromBufferAttribute(e,t),Je.normalize(),e.setXYZ(t,Je.x,Je.y,Je.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*u;for(let x=0;x<u;x++)f[p++]=c[d++]}return new ft(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new pe,Ti=new Pr,Po=new St,Qf=new U,Lo=new U,Do=new U,Uo=new U,nc=new U,Fo=new U,ed=new U,No=new U,Lt=class extends ze{constructor(e=new pt,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(nc.fromBufferAttribute(h,e),o?Fo.addScaledVector(nc,u):Fo.addScaledVector(nc.sub(t),u))}t.add(Fo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Po.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Po,Qf)===null||Ti.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&(Jf.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=o[g.materialIndex],w=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,y=v;_<y;_+=3){let A=a.getX(_),b=a.getX(_+1),T=a.getX(_+2);i=Oo(this,x,e,n,c,u,h,A,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let w=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);i=Oo(this,o,e,n,c,u,h,w,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=o[g.materialIndex],w=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,y=v;_<y;_+=3){let A=_,b=_+1,T=_+2;i=Oo(this,x,e,n,c,u,h,A,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let w=g,v=g+1,_=g+2;i=Oo(this,o,e,n,c,u,h,w,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function g0(s,e,t,n,i,r,o,a){let l;if(e.side===Lc?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Li,a),l===null)return null;No.copy(a),No.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(No);return c<t.near||c>t.far?null:{distance:c,point:No.clone(),object:s}}function Oo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Lo),s.getVertexPosition(l,Do),s.getVertexPosition(c,Uo);let u=g0(s,e,t,n,Lo,Do,Uo,ed);if(u){let h=new U;Ii.getBarycoord(ed,Lo,Do,Uo,h),i&&(u.uv=Ii.getInterpolatedAttribute(i,a,l,c,h,new De)),r&&(u.uv1=Ii.getInterpolatedAttribute(r,a,l,c,h,new De)),o&&(u.normal=Ii.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Ii.getNormal(Lo,Do,Uo,f.normal),u.face=f,u.barycoord=h}return u}function x0(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function yt(s){let e={};for(let t=0;t<s.length;t++){let n=x0(s[t]);for(let i in n)e[i]=n[i]}return e}var jo=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new U,td=new De,nd=new De,si=class extends jo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ic=new U,y0=new U,v0=new Me,ni=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ic.subVectors(n,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ic),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v0.getNormalMatrix(e),i=this.coplanarPoint(ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new St,Bo=new U,xc=class{constructor(e=new ni,t=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],d=i[8],p=i[9],m=i[10],g=i[11],x=i[12],w=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-r,f-c,g-d,_-x).normalize(),n[1].setComponents(l+r,f+c,g+d,_+x).normalize(),n[2].setComponents(l+o,f+u,g+p,_+w).normalize(),n[3].setComponents(l-o,f-u,g-p,_-w).normalize(),n[4].setComponents(l-a,f-h,g-m,_-v).normalize(),t===Pi)n[5].setComponents(l+a,f+h,g+m,_+v).normalize();else if(t===hc)n[5].setComponents(a,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bo.x=i.normal.x>0?e.max.x:e.min.x,Bo.y=i.normal.y>0?e.max.y:e.min.y,Bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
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
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,yx=`struct PhysicalMaterial {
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
}`,vx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`#ifdef ENVMAP_TYPE_CUBE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
}`,Ty=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
}`,Oy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,ky=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define TOON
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
}`,$y=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:_0,alphahash_pars_fragment:w0,alphamap_fragment:b0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:A0,aomap_fragment:E0,aomap_pars_fragment:T0,batching_pars_vertex:C0,batching_vertex:R0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:k0,color_pars_fragment:z0,color_pars_vertex:V0,color_vertex:H0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:$0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:j0,colorspace_pars_fragment:K0,envmap_fragment:J0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:ex,envmap_pars_vertex:tx,envmap_physical_pars_fragment:fx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:rx,fog_fragment:sx,fog_pars_fragment:ox,gradientmap_pars_fragment:ax,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:ux,lights_pars_begin:hx,lights_toon_fragment:dx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:yx,lights_fragment_begin:vx,lights_fragment_maps:_x,lights_fragment_end:wx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Ax,map_fragment:Ex,map_pars_fragment:Tx,map_particle_fragment:Cx,map_particle_pars_fragment:Rx,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Px,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Nx,normal_fragment_begin:Ox,normal_fragment_maps:Bx,normal_pars_fragment:kx,normal_pars_vertex:zx,normal_vertex:Vx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:$x,opaque_fragment:qx,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:jx,dithering_fragment:Kx,dithering_pars_fragment:Jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:ry,skinbase_vertex:sy,skinning_pars_vertex:oy,skinning_vertex:ay,skinnormal_vertex:ly,specularmap_fragment:cy,specularmap_pars_fragment:uy,tonemapping_fragment:hy,tonemapping_pars_fragment:fy,transmission_fragment:dy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:xy,worldpos_vertex:yy,background_vert:vy,background_frag:_y,backgroundCube_vert:wy,backgroundCube_frag:by,cube_vert:My,cube_frag:Sy,depth_vert:Ay,depth_frag:Ey,distanceRGBA_vert:Ty,distanceRGBA_frag:Cy,equirect_vert:Ry,equirect_frag:Iy,linedashed_vert:Py,linedashed_frag:Ly,meshbasic_vert:Dy,meshbasic_frag:Uy,meshlambert_vert:Fy,meshlambert_frag:Ny,meshmatcap_vert:Oy,meshmatcap_frag:By,meshnormal_vert:ky,meshnormal_frag:zy,meshphong_vert:Vy,meshphong_frag:Hy,meshphysical_vert:Gy,meshphysical_frag:Wy,meshtoon_vert:Xy,meshtoon_frag:$y,points_vert:qy,points_frag:Yy,shadow_vert:Zy,shadow_frag:jy,sprite_vert:Ky,sprite_frag:Jy},ce={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},id={basic:{uniforms:yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ge(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:yt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:yt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ge(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:yt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:yt([ce.points,ce.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:yt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:yt([ce.common,ce.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:yt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:yt([ce.sprite,ce.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:yt([ce.common,ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:yt([ce.lights,ce.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};id.physical={uniforms:yt([id.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Ps=class extends jo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ri=(1+Math.sqrt(5))/2,br=1/Ri,xw=[new U(-Ri,br,0),new U(Ri,br,0),new U(-br,0,Ri),new U(br,0,Ri),new U(0,Ri,-br),new U(0,Ri,br),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];var yw=new Float32Array(16),vw=new Float32Array(9),_w=new Float32Array(4);var ww={[Cf]:Rf,[If]:Df,[Pf]:Uf,[Yo]:Lf,[Rf]:Cf,[Df]:If,[Uf]:Pf,[Lf]:Yo};var Jt=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=Kt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ht=new U,Ds=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var rd=new U,sd=new He,od=new He,Qy=new U,ad=new pe,ko=new U,rc=new St,ld=new pe,sc=new Pr,Lr=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ff,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new St),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(i),e.ray.intersectsSphere(rc)!==!1&&(ld.copy(i).invert(),sc.copy(e.ray).applyMatrix4(ld),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new He,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ff?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Og?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;sd.fromBufferAttribute(i.attributes.skinIndex,e),od.fromBufferAttribute(i.attributes.skinWeight,e),rd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=od.getComponent(r);if(o!==0){let a=sd.getComponent(r);ad.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qy.copy(rd).applyMatrix4(ad),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},oi=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dr=class extends Pt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=ri,u=ri,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cd=new pe,ev=new pe,Ur=class s{constructor(e=[],t=[]){this.uuid=Kt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ev;cd.multiplyMatrices(a,t[r]),cd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dr(t,e,e,ha,Fc);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new oi),this.bones.push(o),this.boneInverses.push(new pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ui=class extends ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new pe,ud=new pe,zo=[],hd=new vt,tv=new pe,Ms=new Lt,Ss=new St,Ko=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),hd.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new St),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Ss.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mr),ud.multiplyMatrices(n,Mr),Ms.matrixWorld=ud,Ms.raycast(e,zo);for(let o=0,a=zo.length;o<a;o++){let l=zo[o];l.instanceId=r,l.object=this,t.push(l)}zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(i*this.count),i,this.count,Bg,Fc));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qt=class extends dt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new U,Qo=new U,fd=new pe,As=new Pr,Vo=new St,oc=new U,dd=new U,ai=class extends ze{constructor(e=new pt,t=new Qt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Jo.fromBufferAttribute(t,i-1),Qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Jo.distanceTo(Qo);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(i),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;fd.copy(i).invert(),As.copy(e.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let x=u.getX(m),w=u.getX(m+1),v=Ho(this,e,As,l,x,w);v&&t.push(v)}if(this.isLineLoop){let m=u.getX(p-1),g=u.getX(d),x=Ho(this,e,As,l,m,g);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let x=Ho(this,e,As,l,m,m+1);x&&t.push(x)}if(this.isLineLoop){let m=Ho(this,e,As,l,p-1,d);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ho(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Jo.fromBufferAttribute(o,i),Qo.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,Qo,oc,dd)>n)return;oc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(oc);if(!(l<e.near||l>e.far))return{distance:l,point:dd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var pd=new U,md=new U,Fi=class extends ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)pd.fromBufferAttribute(t,i),md.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pd.distanceTo(md);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends ai{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xn=class extends dt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new pe,yc=new Pr,Go=new St,Wo=new U,li=class extends ze{constructor(e=new pt,t=new xn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;gd.copy(i).invert(),yc.copy(e.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,m=d;p<m;p++){let g=c.getX(p);Wo.fromBufferAttribute(h,g),xd(Wo,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,m=d;p<m;p++)Wo.fromBufferAttribute(h,p),xd(Wo,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xd(s,e,t,n,i,r,o){let a=yc.distanceSqToPoint(s);if(a<t){let l=new U;yc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ta=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new De:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,i=[],r=[],o=[],a=new U,l=new pe;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};var nv={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Fd(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,d;if(n&&(r=av(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let p=t;p<i;p+=t)h=s[p],f=s[p+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return Us(r,o,t,a,l,d,0),o}};function Fd(s,e,t,n,i){let r,o;if(i===yv(s,e,t,n)>0)for(r=e;r<t;r+=n)o=yd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=yd(r,s[r],s[r+1],o);return o&&da(o,o.next)&&(Ns(o),o=o.next),o}function Ni(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(da(t,t.next)||Ge(t.prev,t,t.next)===0)){if(Ns(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Us(s,e,t,n,i,r,o){if(!s)return;!o&&r&&fv(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?rv(s,n,i,r):iv(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Ns(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=sv(Ni(s),e,t),Us(s,e,t,n,i,r,2)):o===2&&ov(s,e,t,n,i,r):Us(Ni(s),e,t,n,i,r,1);break}}}function iv(s){let e=s.prev,t=s,n=s.next;if(Ge(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Er(i,a,r,l,o,c,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rv(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ge(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=u<h?u<f?u:f:h<f?h:f,m=a>l?a>c?a:c:l>c?l:c,g=u>h?u>f?u:f:h>f?h:f,x=vc(d,p,e,t,n),w=vc(m,g,e,t,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=x&&_&&_.z<=w;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Er(a,u,l,h,c,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Er(a,u,l,h,c,f,_.x,_.y)&&Ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Er(a,u,l,h,c,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Er(a,u,l,h,c,f,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sv(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!da(i,r)&&Nd(i,n,n.next,r)&&Fs(i,r)&&Fs(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ns(n),Ns(n.next),n=s=r),n=n.next}while(n!==s);return Ni(n)}function ov(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mv(o,a)){let l=Od(o,a);o=Ni(o,o.next),l=Ni(l,l.next),Us(o,e,t,n,i,r,0),Us(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function av(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Fd(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(pv(c));for(i.sort(lv),r=0;r<i.length;r++)t=cv(i[r],t);return t}function lv(s,e){return s.x-e.x}function cv(s,e){let t=uv(s,e);if(!t)return e;let n=Od(t,s);return Ni(n,n.next),Ni(t,t.next)}function uv(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Er(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Fs(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&hv(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function hv(s,e){return Ge(s.prev,s,e.prev)<0&&Ge(e.next,s,s.next)<0}function fv(s,e,t,n){let i=s;do i.z===0&&(i.z=vc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,dv(i)}function dv(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function vc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function pv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Er(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function mv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!gv(s,e)&&(Fs(s,e)&&Fs(e,s)&&xv(s,e)&&(Ge(s.prev,s,e.prev)||Ge(s,e.prev,e))||da(s,e)&&Ge(s.prev,s,s.next)>0&&Ge(e.prev,e,e.next)>0)}function Ge(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function da(s,e){return s.x===e.x&&s.y===e.y}function Nd(s,e,t,n){let i=$o(Ge(s,e,t)),r=$o(Ge(s,e,n)),o=$o(Ge(t,n,s)),a=$o(Ge(t,n,e));return!!(i!==r&&o!==a||i===0&&Xo(s,t,e)||r===0&&Xo(s,n,e)||o===0&&Xo(t,s,n)||a===0&&Xo(t,e,n))}function Xo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function $o(s){return s>0?1:s<0?-1:0}function gv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Fs(s,e){return Ge(s.prev,s,s.next)<0?Ge(s,e,s.next)>=0&&Ge(s,s.prev,e)>=0:Ge(s,e,s.prev)<0||Ge(s,s.next,e)<0}function xv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Od(s,e){let t=new _c(s.i,s.x,s.y),n=new _c(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yd(s,e,t,n){let i=new _c(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ns(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _c(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var na=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];vd(e),_d(n,e);let o=e.length;t.forEach(vd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,_d(n,t[l]);let a=nv.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _d(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ci=class extends dt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},At=class extends ci{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yn=class extends dt{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ge(16777215),this.specular=new ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ia=class extends dt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function qo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function vv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _v(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function wd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Bd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sr,endingEnd:Sr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ar:r=e,a=2*t-n;break;case Zo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ar:o=e,l=2*n-t;break;case Zo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,g=m*p,x=-f*g+2*f*m-f*p,w=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*m+.5*p,_=d*g-d*m;for(let y=0;y!==a;++y)r[y]=x*o[u+y]+w*o[c+y]+v*o[l+y]+_*o[h+y];return r}},ra=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},bc=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qo(t,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qo(e.times,Array),values:qo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ir:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&vv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[f+p]||m!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Dt.prototype.TimeBufferType=Float32Array;Dt.prototype.ValueBufferType=Float32Array;Dt.prototype.DefaultInterpolation=Ir;var hi=class extends Dt{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Rr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Dt{};sa.prototype.ValueTypeName="color";var en=class extends Dt{};en.prototype.ValueTypeName="number";var Mc=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ut=class extends Dt{InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Ut.prototype.ValueTypeName="quaternion";Ut.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends Dt{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Rr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends Dt{};tn.prototype.ValueTypeName="vector";var di=class{constructor(e="",t=-1,n=[],i=Oc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Kt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Dt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=_v(l);l=wd(l,1,u),c=wd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new en(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,p,m){if(d.length!==0){let g=[],x=[];Bd(d,g,x,p),g.length!==0&&m.push(new h(f,g,x))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let m=0;m<f[p].morphTargets.length;m++)d[f[p].morphTargets[m]]=-1;for(let m in d){let g=[],x=[];for(let w=0;w!==f[p].morphTargets.length;++w){let v=f[p];g.push(v.time),x.push(v.morphTarget===m?1:0)}i.push(new en(".morphTargetInfluence["+m+"]",g,x))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(tn,d+".position",f,"pos",i),n(Ut,d+".quaternion",f,"rot",i),n(tn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function wv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return en;case"vector":case"vector2":case"vector3":case"vector4":return tn;case"color":return sa;case"quaternion":return Ut;case"bool":case"boolean":return hi;case"string":return fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function bv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wv(s.type);if(s.times===void 0){let t=[],n=[];Bd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ii={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Oi=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null}}},zc=new Oi,st=class{constructor(e){this.manager=e!==void 0?e:zc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};st.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fn={},Sc=class extends Error{constructor(e,t){super(e),this.response=t}},nn=class extends st{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ii.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fn[e]!==void 0){Fn[e].push({onLoad:t,onProgress:n,onError:i});return}Fn[e]=[],Fn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Fn[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,m=0,g=new ReadableStream({start(x){w();function w(){h.read().then(({done:v,value:_})=>{if(v)x.close();else{m+=_.byteLength;let y=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let A=0,b=u.length;A<b;A++){let T=u[A];T.onProgress&&T.onProgress(y)}x.enqueue(_),w()}},v=>{x.error(v)})}}});return new Response(g)}else throw new Sc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ii.add(e,c);let u=Fn[e];delete Fn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Fn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Fn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ac=class extends st{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ii.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=fc("img");function l(){u(),ii.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ft=class extends st{constructor(e){super(e)}load(e,t,n,i){let r=new Pt,o=new Ac(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Fr=class extends ze{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ac=new pe,bd=new U,Md=new U,Os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ec=class extends Os{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Nr=class extends Fr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ec}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sd=new pe,Es=new U,lc=new U,Tc=class extends Os{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Es.setFromMatrixPosition(e.matrixWorld),n.position.copy(Es),lc.copy(n.position),lc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lc),n.updateMatrixWorld(),i.makeTranslation(-Es.x,-Es.y,-Es.z),Sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd)}},Bi=class extends Fr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cc=class extends Os{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},oa=class extends Fr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Nt=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var aa=class extends st{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ii.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ii.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ii.add(e,l),r.manager.itemStart(e)}};var Rc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){We.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;We.multiplyQuaternionsFlat(e,o,e,t,e,n),We.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Vc="\\[\\]\\.:\\/",Mv=new RegExp("["+Vc+"]","g"),Hc="[^"+Vc+"]",Sv="[^"+Vc.replace("\\.","")+"]",Av=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Ev=/(WCOD+)?/.source.replace("WCOD",Sv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Rv=new RegExp("^"+Av+Ev+Tv+Cv+"$"),Iv=["material","materials","bones","map"],Ic=class{constructor(e,t,n){let i=n||Le.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Le=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mv,"")}static parseTrackName(e){let t=Rv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Iv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Ic;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Sr,endingEnd:Sr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=kg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Vg:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Oc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===zg;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Nc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ar,i.endingEnd=Ar):(e?i.endingStart=this.zeroSlopeAtStart?Ar:Sr:i.endingStart=Zo,t?i.endingEnd=this.zeroSlopeAtEnd?Ar:Sr:i.endingEnd=Zo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Pv=new Float32Array(1),la=class extends Di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let m=t&&t._propertyBindings[h].binding.parsedPath;p=new Rc(Le.create(n,d,m),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ra(new Float32Array(2),new Float32Array(2),1,Pv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?di.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Oc),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Pc(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?di.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ad}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ad);oe();oe();function Gc(s,e){if(e===Pd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ks||e===fa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ks)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var pa=class extends st{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new uu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Nt.extractUrlBase(e);o=Nt.resolveURL(c,this.path)}else o=Nt.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new nn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wd){try{o[Ie.KHR_BINARY_GLTF]=new hu(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ie.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ie.KHR_MATERIALS_UNLIT:o[h]=new Yc;break;case Ie.KHR_DRACO_MESH_COMPRESSION:o[h]=new fu(r,this.dracoLoader);break;case Ie.KHR_TEXTURE_TRANSFORM:o[h]=new du;break;case Ie.KHR_MESH_QUANTIZATION:o[h]=new pu;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Lv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ie={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qc=class{constructor(e){this.parser=e,this.name=Ie.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ot);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Or(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bi(u),c.distance=h;break;case"spot":c=new Nr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Bn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Yc=class{constructor(){this.name=Ie.KHR_MATERIALS_UNLIT}getMaterialType(){return On}extendParams(e,t,n){let i=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ae))}return Promise.all(i)}},Zc=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jc=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(a,a)}return Promise.all(r)}},Kc=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Jc=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Qc=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ae)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],Ot),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],Ot),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ae)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=Ie.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=Ie.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:At}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=Ie.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},au=class{constructor(e){this.parser=e,this.name=Ie.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},lu=class{constructor(e){this.parser=e,this.name=Ie.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cu=class{constructor(e){this.name=Ie.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},uu=class{constructor(e){this.name=Ie.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Bt.TRIANGLES&&c.mode!==Bt.TRIANGLE_STRIP&&c.mode!==Bt.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let m=new pe,g=new U,x=new We,w=new U(1,1,1),v=new Ko(p.geometry,p.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,_),l.SCALE&&w.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,m.compose(g,x,w));for(let _ in l)if(_==="_COLOR_0"){let y=l[_];v.instanceColor=new Ui(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);ze.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Wd="glTF",zs=12,zd={JSON:1313821514,BIN:5130562},hu=class{constructor(e){this.name=Ie.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-zs,r=new DataView(e,zs),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===zd.JSON){let c=new Uint8Array(e,zs+o,a);this.content=n.decode(c)}else if(l===zd.BIN){let c=zs+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ie.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=gu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=gu[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Br[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let m=d.attributes[p],g=l[p];g!==void 0&&(m.normalized=g)}h(d)},a,c,Ot,f)})})}},du=class{constructor(){this.name=Ie.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},pu=class{constructor(){this.name=Ie.KHR_MESH_QUANTIZATION}},ma=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,m=p-c,g=-2*d+3*f,x=d-f,w=1-g,v=x-f+h;for(let _=0;_!==a;_++){let y=o[m+_+a],A=o[m+_+l]*u,b=o[p+_+a],T=o[p+_]*u;r[_]=w*y+v*A+g*b+x*T}return r}},Dv=new We,mu=class extends ma{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Dv.fromArray(r).normalize().toArray(r),r}},Bt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vd={9728:ri,9729:Bs,9984:Cd,9985:Id,9986:Rd,9987:ua},Hd={33071:jt,33648:Cr,10497:rt},Wc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uv={CUBICSPLINE:void 0,LINEAR:Ir,STEP:Rr},Xc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ci({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),s.DefaultMaterial}function ki(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Nv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Ov(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bv(s){let e,t=s.extensions&&s.extensions[Ie.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$c(t.attributes):e=s.indices+":"+$c(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+$c(s.targets[n]);return e}function $c(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function xu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zv=new pe,yu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ft(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ki(r,a,i),Bn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ie.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Nt.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Wc[i.type],a=Br[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ft(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Wc[i.type],c=Br[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,m,g;if(d&&d!==h){let x=Math.floor(f/d),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,v=t.cache.get(w);v||(m=new c(a,x*d,i.count*d/u),v=new Ls(m,d/u),t.cache.add(w,v)),g=new Ds(v,l,f%d/u,p)}else a===null?m=new c(i.count*l):m=new c(a,f,i.count*l),g=new ft(m,l,p);if(i.sparse!==void 0){let x=Wc.SCALAR,w=Br[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,y=new w(o[1],v,i.sparse.count*x),A=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,T=y.length;b<T;b++){let E=y[b];if(g.setX(E,A[b*l]),l>=2&&g.setY(E,A[b*l+1]),l>=3&&g.setZ(E,A[b*l+2]),l>=4&&g.setW(E,A[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Vd[f.magFilter]||Bs,u.minFilter=Vd[f.minFilter]||ua,u.wrapS=Hd[f.wrapS]||rt,u.wrapT=Hd[f.wrapT]||rt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ri&&u.minFilter!==Bs,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(m){let g=new Pt(m);g.needsUpdate=!0,f(g)}),t.load(Nt.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Bn(h,o),h.userData.mimeType=o.mimeType||kv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ie.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ie.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ie.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xn,dt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Qt,dt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ci}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ie.KHR_MATERIALS_UNLIT]){let h=i[Ie.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ot),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ae)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ca);let u=r.alphaMode||Xc.OPAQUE;if(u===Xc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Xc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==On&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==On&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==On){let h=r.emissiveFactor;a.emissive=new ge().setRGB(h[0],h[1],h[2],Ot)}return r.emissiveTexture!==void 0&&o!==On&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ae)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Bn(h,r),t.associations.set(h,{materials:e}),r.extensions&&ki(i,h,r),h})}createUniqueName(e){let t=Le.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ie.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Gd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Bv(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Ie.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Gd(new pt,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Fv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let m=u[d],g=o[d],x,w=c[d];if(g.mode===Bt.TRIANGLES||g.mode===Bt.TRIANGLE_STRIP||g.mode===Bt.TRIANGLE_FAN||g.mode===void 0)x=r.isSkinnedMesh===!0?new Lr(m,w):new Lt(m,w),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),g.mode===Bt.TRIANGLE_STRIP?x.geometry=Gc(x.geometry,fa):g.mode===Bt.TRIANGLE_FAN&&(x.geometry=Gc(x.geometry,ks));else if(g.mode===Bt.LINES)x=new Fi(m,w);else if(g.mode===Bt.LINE_STRIP)x=new ai(m,w);else if(g.mode===Bt.LINE_LOOP)x=new ea(m,w);else if(g.mode===Bt.POINTS)x=new li(m,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&Ov(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Bn(x,r),g.extensions&&ki(i,x,g),t.assignFinalMaterial(x),h.push(x)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ki(i,h[0],r),h[0];let f=new Jt;r.extensions&&ki(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new si(et.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ps(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new pe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ur(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],p=i.samplers[d.sampler],m=d.target,g=m.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,w=i.parameters!==void 0?i.parameters[p.output]:p.output;m.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",w)),c.push(p),u.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],m=h[3],g=h[4],x=[];for(let w=0,v=f.length;w<v;w++){let _=f[w],y=d[w],A=p[w],b=m[w],T=g[w];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let E=n._createAnimationTracks(_,y,A,b,T);if(E)for(let L=0;L<E.length;L++)x.push(E[L])}return new di(r,void 0,x)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,zv)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new oi:c.length>1?u=new Jt:c.length===1?u=c[0]:u=new ze,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Bn(u,r),r.extensions&&ki(n,u,r),r.matrix!==void 0){let h=new pe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Jt;n.name&&(r.name=i.createUniqueName(n.name)),Bn(r,n),n.extensions&&ki(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof dt||f instanceof Pt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];pi[r.path]===pi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(pi[r.path]){case pi.weights:c=en;break;case pi.rotation:c=Ut;break;case pi.position:case pi.scale:c=tn;break;default:switch(n.itemSize){case 1:c=en;break;case 2:case 3:default:c=tn;break}break}let u=i.interpolation!==void 0?Uv[i.interpolation]:Ir,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+pi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ut?mu:ma;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vv(s,e,t){let n=e.attributes,i=new vt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=xu(Br[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let m=xu(Br[f.componentType]);l.multiplyScalar(m)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new St;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Gd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=gu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Be.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Be.workingColorSpace}" not supported.`),Bn(s,e),Vv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Nv(s,e.targets,t):s})}oe();oe();var kt=Uint8Array,kr=Uint16Array,Hv=Int32Array,Xd=new kt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$d=new kt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Gv=new kt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qd=function(s,e){for(var t=new kr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new Hv(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Yd=qd(Xd,2),Zd=Yd.b,Wv=Yd.r;Zd[28]=258,Wv[258]=28;var jd=qd($d,0),Xv=jd.b,Iw=jd.r,wu=new kr(32768);for(Fe=0;Fe<32768;++Fe)kn=(Fe&43690)>>1|(Fe&21845)<<1,kn=(kn&52428)>>2|(kn&13107)<<2,kn=(kn&61680)>>4|(kn&3855)<<4,wu[Fe]=((kn&65280)>>8|(kn&255)<<8)>>1;var kn,Fe,Vs=function(s,e,t){for(var n=s.length,i=0,r=new kr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new kr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new kr(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=e-s[i],h=o[s[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[wu[h]>>l]=c}else for(a=new kr(n),i=0;i<n;++i)s[i]&&(a[i]=wu[o[s[i]-1]++]>>15-s[i]);return a},Hs=new kt(288);for(Fe=0;Fe<144;++Fe)Hs[Fe]=8;var Fe;for(Fe=144;Fe<256;++Fe)Hs[Fe]=9;var Fe;for(Fe=256;Fe<280;++Fe)Hs[Fe]=7;var Fe;for(Fe=280;Fe<288;++Fe)Hs[Fe]=8;var Fe,Kd=new kt(32);for(Fe=0;Fe<32;++Fe)Kd[Fe]=5;var Fe;var $v=Vs(Hs,9,1);var qv=Vs(Kd,5,1),vu=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},rn=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},_u=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Yv=function(s){return(s+7)/8|0},Zv=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new kt(s.subarray(e,t))};var jv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],sn=function(s,e,t){var n=new Error(e||jv[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,sn),!t)throw n;return n},Kv=function(s,e,t,n){var i=s.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new kt(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new kt(i*3));var c=function(X){var Y=t.length;if(X>Y){var xe=new kt(Math.max(Y*2,X));xe.set(t),t=xe}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,p=e.d,m=e.m,g=e.n,x=i*8;do{if(!d){u=rn(s,h,1);var w=rn(s,h+1,3);if(h+=3,w)if(w==1)d=$v,p=qv,m=9,g=5;else if(w==2){var A=rn(s,h,31)+257,b=rn(s,h+10,15)+4,T=A+rn(s,h+5,31)+1;h+=14;for(var E=new kt(T),L=new kt(19),P=0;P<b;++P)L[Gv[P]]=rn(s,h+P*3,7);h+=b*3;for(var M=vu(L),C=(1<<M)-1,D=Vs(L,M,1),P=0;P<T;){var S=D[rn(s,h,C)];h+=S&15;var v=S>>4;if(v<16)E[P++]=v;else{var I=0,N=0;for(v==16?(N=3+rn(s,h,3),h+=2,I=E[P-1]):v==17?(N=3+rn(s,h,7),h+=3):v==18&&(N=11+rn(s,h,127),h+=7);N--;)E[P++]=I}}var O=E.subarray(0,A),z=E.subarray(A);m=vu(O),g=vu(z),d=Vs(O,m,1),p=Vs(z,g,1)}else sn(1);else{var v=Yv(h)+4,_=s[v-4]|s[v-3]<<8,y=v+_;if(y>i){l&&sn(0);break}a&&c(f+_),t.set(s.subarray(v,y),f),e.b=f+=_,e.p=h=y*8,e.f=u;continue}if(h>x){l&&sn(0);break}}a&&c(f+131072);for(var Z=(1<<m)-1,j=(1<<g)-1,$=h;;$=h){var I=d[_u(s,h)&Z],G=I>>4;if(h+=I&15,h>x){l&&sn(0);break}if(I||sn(2),G<256)t[f++]=G;else if(G==256){$=h,d=null;break}else{var B=G-254;if(G>264){var P=G-257,F=Xd[P];B=rn(s,h,(1<<F)-1)+Zd[P],h+=F}var H=p[_u(s,h)&j],q=H>>4;H||sn(3),h+=H&15;var z=Xv[q];if(q>3){var F=$d[q];z+=_u(s,h)&(1<<F)-1,h+=F}if(h>x){l&&sn(0);break}a&&c(f+131072);var W=f+B;if(f<z){var K=r-z,ne=Math.min(z,W);for(K+f<0&&sn(3);f<ne;++f)t[f]=n[K+f]}for(;f<W;++f)t[f]=t[f-z]}}e.l=d,e.p=$,e.b=f,e.f=u,d&&(u=1,e.m=m,e.d=p,e.n=g)}while(!u);return f!=t.length&&o?Zv(t,0,f):t.subarray(0,f)};var Jv=new kt(0);var Qv=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&sn(6,"invalid zlib data"),(s[1]>>5&1)==+!e&&sn(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function Jd(s,e){return Kv(s.subarray(Qv(s,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var e_=typeof TextDecoder<"u"&&new TextDecoder,t_=0;try{e_.decode(Jv,{stream:!0}),t_=1}catch{}oe();oe();function Qd(s,e,t){let n=t.length-s-1;if(e>=t[n])return n-1;if(e<=t[s])return s;let i=s,r=n,o=Math.floor((i+r)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?r=o:i=o,o=Math.floor((i+r)/2);return o}function i_(s,e,t,n){let i=[],r=[],o=[];i[0]=1;for(let a=1;a<=t;++a){r[a]=e-n[s+1-a],o[a]=n[s+a]-e;let l=0;for(let c=0;c<a;++c){let u=o[c+1],h=r[a-c],f=i[c]/(u+h);i[c]=l+u*f,l=h*f}i[a]=l}return i}function ep(s,e,t,n){let i=Qd(s,n,e),r=i_(i,n,s,e),o=new He(0,0,0,0);for(let a=0;a<=s;++a){let l=t[i-s+a],c=r[a],u=l.w*c;o.x+=l.x*u,o.y+=l.y*u,o.z+=l.z*u,o.w+=l.w*c}return o}function r_(s,e,t,n,i){let r=[];for(let h=0;h<=t;++h)r[h]=0;let o=[];for(let h=0;h<=n;++h)o[h]=r.slice(0);let a=[];for(let h=0;h<=t;++h)a[h]=r.slice(0);a[0][0]=1;let l=r.slice(0),c=r.slice(0);for(let h=1;h<=t;++h){l[h]=e-i[s+1-h],c[h]=i[s+h]-e;let f=0;for(let d=0;d<h;++d){let p=c[d+1],m=l[h-d];a[h][d]=p+m;let g=a[d][h-1]/a[h][d];a[d][h]=f+p*g,f=m*g}a[h][h]=f}for(let h=0;h<=t;++h)o[0][h]=a[h][t];for(let h=0;h<=t;++h){let f=0,d=1,p=[];for(let m=0;m<=t;++m)p[m]=r.slice(0);p[0][0]=1;for(let m=1;m<=n;++m){let g=0,x=h-m,w=t-m;h>=m&&(p[d][0]=p[f][0]/a[w+1][x],g=p[d][0]*a[x][w]);let v=x>=-1?1:-x,_=h-1<=w?m-1:t-h;for(let A=v;A<=_;++A)p[d][A]=(p[f][A]-p[f][A-1])/a[w+1][x+A],g+=p[d][A]*a[x+A][w];h<=w&&(p[d][m]=-p[f][m-1]/a[w+1][h],g+=p[d][m]*a[h][w]),o[m][h]=g;let y=f;f=d,d=y}}let u=t;for(let h=1;h<=n;++h){for(let f=0;f<=t;++f)o[h][f]*=u;u*=t-h}return o}function s_(s,e,t,n,i){let r=i<s?i:s,o=[],a=Qd(s,n,e),l=r_(a,n,s,r,e),c=[];for(let u=0;u<t.length;++u){let h=t[u].clone(),f=h.w;h.x*=f,h.y*=f,h.z*=f,c[u]=h}for(let u=0;u<=r;++u){let h=c[a-s].clone().multiplyScalar(l[u][0]);for(let f=1;f<=s;++f)h.add(c[a-s+f].clone().multiplyScalar(l[u][f]));o[u]=h}for(let u=r+1;u<=i+1;++u)o[u]=new He(0,0,0);return o}function o_(s,e){let t=1;for(let i=2;i<=s;++i)t*=i;let n=1;for(let i=2;i<=e;++i)n*=i;for(let i=2;i<=s-e;++i)n*=i;return t/n}function a_(s){let e=s.length,t=[],n=[];for(let r=0;r<e;++r){let o=s[r];t[r]=new U(o.x,o.y,o.z),n[r]=o.w}let i=[];for(let r=0;r<e;++r){let o=t[r].clone();for(let a=1;a<=r;++a)o.sub(i[r-a].clone().multiplyScalar(o_(r,a)*n[a]));i[r]=o.divideScalar(n[0])}return i}function tp(s,e,t,n,i){let r=s_(s,e,t,n,i);return a_(r)}var ga=class extends ta{constructor(e,t,n,i,r){super();let o=t?t.length-1:0,a=n?n.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=i||0,this.endKnot=r||o;for(let l=0;l<a;++l){let c=n[l];this.controlPoints[l]=new He(c.x,c.y,c.z,c.w)}}getPoint(e,t=new U){let n=t,i=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),r=ep(this.degree,this.knots,this.controlPoints,i);return r.w!==1&&r.divideScalar(r.w),n.set(r.x,r.y,r.z)}getTangent(e,t=new U){let n=t,i=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),r=tp(this.degree,this.knots,this.controlPoints,i,1);return n.copy(r[1]).normalize(),n}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new He(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var Ee,Ze,mt,ya=class extends st{constructor(e){super(e)}load(e,t,n,i){let r=this,o=r.path===""?Nt.extractUrlBase(e):r.path,a=new nn(this.manager);a.setPath(r.path),a.setResponseType("arraybuffer"),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(l){try{t(r.parse(l,o))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e,t){if(c_(e))Ee=new Cu().parse(e);else{let i=rp(e);if(!u_(i))throw new Error("THREE.FBXLoader: Unknown format.");if(np(i)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+np(i));Ee=new Tu().parse(i)}let n=new Ft(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return new Su(n,this.manager).parse(Ee)}},Su=class{constructor(e,t){this.textureLoader=e,this.manager=t}parse(){Ze=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),n=this.parseMaterials(t),i=this.parseDeformers(),r=new Au().parse(i);return this.parseScene(i,r,n),mt}parseConnections(){let e=new Map;return"Connections"in Ee&&Ee.Connections.connections.forEach(function(n){let i=n[0],r=n[1],o=n[2];e.has(i)||e.set(i,{parents:[],children:[]});let a={ID:r,relationship:o};e.get(i).parents.push(a),e.has(r)||e.set(r,{parents:[],children:[]});let l={ID:i,relationship:o};e.get(r).children.push(l)}),e}parseImages(){let e={},t={};if("Video"in Ee.Objects){let n=Ee.Objects.Video;for(let i in n){let r=n[i],o=parseInt(i);if(e[o]=r.RelativeFilename||r.Filename,"Content"in r){let a=r.Content instanceof ArrayBuffer&&r.Content.byteLength>0,l=typeof r.Content=="string"&&r.Content!=="";if(a||l){let c=this.parseImage(n[i]);t[r.RelativeFilename||r.Filename]=c}}}}for(let n in e){let i=e[n];t[i]!==void 0?e[n]=t[i]:e[n]=e[n].split("\\").pop()}return e}parseImage(e){let t=e.Content,n=e.RelativeFilename||e.Filename,i=n.slice(n.lastIndexOf(".")+1).toLowerCase(),r;switch(i){case"bmp":r="image/bmp";break;case"jpg":case"jpeg":r="image/jpeg";break;case"png":r="image/png";break;case"tif":r="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),r="image/tga";break;default:console.warn('FBXLoader: Image type "'+i+'" is not supported.');return}if(typeof t=="string")return"data:"+r+";base64,"+t;{let o=new Uint8Array(t);return window.URL.createObjectURL(new Blob([o],{type:r}))}}parseTextures(e){let t=new Map;if("Texture"in Ee.Objects){let n=Ee.Objects.Texture;for(let i in n){let r=this.parseTexture(n[i],e);t.set(parseInt(i),r)}}return t}parseTexture(e,t){let n=this.loadTexture(e,t);n.ID=e.id,n.name=e.attrName;let i=e.WrapModeU,r=e.WrapModeV,o=i!==void 0?i.value:0,a=r!==void 0?r.value:0;if(n.wrapS=o===0?rt:jt,n.wrapT=a===0?rt:jt,"Scaling"in e){let l=e.Scaling.value;n.repeat.x=l[0],n.repeat.y=l[1]}if("Translation"in e){let l=e.Translation.value;n.offset.x=l[0],n.offset.y=l[1]}return n}loadTexture(e,t){let n=new Set(["tga","tif","tiff","exr","dds","hdr","ktx2"]),i=e.FileName.split(".").pop().toLowerCase(),r=n.has(i)?this.manager.getHandler(`.${i}`):this.textureLoader;if(!r)return console.warn(`FBXLoader: ${i.toUpperCase()} loader not found, creating placeholder texture for`,e.RelativeFilename),new Pt;let o=r.path;o||r.setPath(this.textureLoader.path);let a=Ze.get(e.id).children,l;a!==void 0&&a.length>0&&t[a[0].ID]!==void 0&&(l=t[a[0].ID],(l.indexOf("blob:")===0||l.indexOf("data:")===0)&&r.setPath(void 0));let c=r.load(l);return r.setPath(o),c}parseMaterials(e){let t=new Map;if("Material"in Ee.Objects){let n=Ee.Objects.Material;for(let i in n){let r=this.parseMaterial(n[i],e);r!==null&&t.set(parseInt(i),r)}}return t}parseMaterial(e,t){let n=e.id,i=e.attrName,r=e.ShadingModel;if(typeof r=="object"&&(r=r.value),!Ze.has(n))return null;let o=this.parseParameters(e,t,n),a;switch(r.toLowerCase()){case"phong":a=new yn;break;case"lambert":a=new ia;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',r),a=new yn;break}return a.setValues(o),a.name=i,a}parseParameters(e,t,n){let i={};e.BumpFactor&&(i.bumpScale=e.BumpFactor.value),e.Diffuse?i.color=Be.toWorkingColorSpace(new ge().fromArray(e.Diffuse.value),Ae):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(i.color=Be.toWorkingColorSpace(new ge().fromArray(e.DiffuseColor.value),Ae)),e.DisplacementFactor&&(i.displacementScale=e.DisplacementFactor.value),e.Emissive?i.emissive=Be.toWorkingColorSpace(new ge().fromArray(e.Emissive.value),Ae):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(i.emissive=Be.toWorkingColorSpace(new ge().fromArray(e.EmissiveColor.value),Ae)),e.EmissiveFactor&&(i.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),i.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(i.opacity===1||i.opacity===0)&&(i.opacity=e.Opacity?parseFloat(e.Opacity.value):null,i.opacity===null&&(i.opacity=1-(e.TransparentColor?parseFloat(e.TransparentColor.value[0]):0))),i.opacity<1&&(i.transparent=!0),e.ReflectionFactor&&(i.reflectivity=e.ReflectionFactor.value),e.Shininess&&(i.shininess=e.Shininess.value),e.Specular?i.specular=Be.toWorkingColorSpace(new ge().fromArray(e.Specular.value),Ae):e.SpecularColor&&e.SpecularColor.type==="Color"&&(i.specular=Be.toWorkingColorSpace(new ge().fromArray(e.SpecularColor.value),Ae));let r=this;return Ze.get(n).children.forEach(function(o){let a=o.relationship;switch(a){case"Bump":i.bumpMap=r.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":i.aoMap=r.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":i.map=r.getTexture(t,o.ID),i.map!==void 0&&(i.map.colorSpace=Ae);break;case"DisplacementColor":i.displacementMap=r.getTexture(t,o.ID);break;case"EmissiveColor":i.emissiveMap=r.getTexture(t,o.ID),i.emissiveMap!==void 0&&(i.emissiveMap.colorSpace=Ae);break;case"NormalMap":case"Maya|TEX_normal_map":i.normalMap=r.getTexture(t,o.ID);break;case"ReflectionColor":i.envMap=r.getTexture(t,o.ID),i.envMap!==void 0&&(i.envMap.mapping=Td,i.envMap.colorSpace=Ae);break;case"SpecularColor":i.specularMap=r.getTexture(t,o.ID),i.specularMap!==void 0&&(i.specularMap.colorSpace=Ae);break;case"TransparentColor":case"TransparencyFactor":i.alphaMap=r.getTexture(t,o.ID),i.transparent=!0;break;case"AmbientColor":case"ShininessExponent":case"SpecularFactor":case"VectorDisplacementColor":default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),i}getTexture(e,t){return"LayeredTexture"in Ee.Objects&&t in Ee.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=Ze.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in Ee.Objects){let n=Ee.Objects.Deformer;for(let i in n){let r=n[i],o=Ze.get(parseInt(i));if(r.attrType==="Skin"){let a=this.parseSkeleton(o,n);a.ID=i,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[i]=a}else if(r.attrType==="BlendShape"){let a={id:i};a.rawTargets=this.parseMorphTargets(o,n),a.id=i,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[i]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let n=[];return e.children.forEach(function(i){let r=t[i.ID];if(r.attrType!=="Cluster")return;let o={ID:i.ID,indices:[],weights:[],transformLink:new pe().fromArray(r.TransformLink.a)};"Indexes"in r&&(o.indices=r.Indexes.a,o.weights=r.Weights.a),n.push(o)}),{rawBones:n,bones:[]}}parseMorphTargets(e,t){let n=[];for(let i=0;i<e.children.length;i++){let r=e.children[i],o=t[r.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=Ze.get(parseInt(r.ID)).children.filter(function(l){return l.relationship===void 0})[0].ID,n.push(a)}return n}parseScene(e,t,n){mt=new Jt;let i=this.parseModels(e.skeletons,t,n),r=Ee.Objects.Model,o=this;i.forEach(function(l){let c=r[l.ID];o.setLookAtProperties(l,c),Ze.get(l.ID).parents.forEach(function(h){let f=i.get(h.ID);f!==void 0&&f.add(l)}),l.parent===null&&mt.add(l)}),this.bindSkeleton(e.skeletons,t,i),this.addGlobalSceneSettings(),mt.traverse(function(l){if(l.userData.transformData){l.parent&&(l.userData.transformData.parentMatrix=l.parent.matrix,l.userData.transformData.parentMatrixWorld=l.parent.matrixWorld);let c=ip(l.userData.transformData);l.applyMatrix4(c),l.updateWorldMatrix()}});let a=new Eu().parse();mt.children.length===1&&mt.children[0].isGroup&&(mt.children[0].animations=a,mt=mt.children[0]),mt.animations=a}parseModels(e,t,n){let i=new Map,r=Ee.Objects.Model;for(let o in r){let a=parseInt(o),l=r[o],c=Ze.get(a),u=this.buildSkeleton(c,e,a,l.attrName);if(!u){switch(l.attrType){case"Camera":u=this.createCamera(c);break;case"Light":u=this.createLight(c);break;case"Mesh":u=this.createMesh(c,t,n);break;case"NurbsCurve":u=this.createCurve(c,t);break;case"LimbNode":case"Root":u=new oi;break;case"Null":default:u=new Jt;break}u.name=l.attrName?Le.sanitizeNodeName(l.attrName):"",u.userData.originalName=l.attrName,u.ID=a}this.getTransformData(u,l),i.set(a,u)}return i}buildSkeleton(e,t,n,i){let r=null;return e.parents.forEach(function(o){for(let a in t){let l=t[a];l.rawBones.forEach(function(c,u){if(c.ID===o.ID){let h=r;r=new oi,r.matrixWorld.copy(c.transformLink),r.name=i?Le.sanitizeNodeName(i):"",r.userData.originalName=i,r.ID=n,l.bones[u]=r,h!==null&&r.add(h)}})}}),r}createCamera(e){let t,n;if(e.children.forEach(function(i){let r=Ee.Objects.NodeAttribute[i.ID];r!==void 0&&(n=r)}),n===void 0)t=new ze;else{let i=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(i=1);let r=1;n.NearPlane!==void 0&&(r=n.NearPlane.value/1e3);let o=1e3;n.FarPlane!==void 0&&(o=n.FarPlane.value/1e3);let a=window.innerWidth,l=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(a=n.AspectWidth.value,l=n.AspectHeight.value);let c=a/l,u=45;n.FieldOfView!==void 0&&(u=n.FieldOfView.value);let h=n.FocalLength?n.FocalLength.value:null;switch(i){case 0:t=new si(u,c,r,o),h!==null&&t.setFocalLength(h);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new ze;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+i+"."),t=new ze;break}}return t}createLight(e){let t,n;if(e.children.forEach(function(i){let r=Ee.Objects.NodeAttribute[i.ID];r!==void 0&&(n=r)}),n===void 0)t=new ze;else{let i;n.LightType===void 0?i=0:i=n.LightType.value;let r=16777215;n.Color!==void 0&&(r=Be.toWorkingColorSpace(new ge().fromArray(n.Color.value),Ae));let o=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(o=0);let a=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?a=0:a=n.FarAttenuationEnd.value);let l=1;switch(i){case 0:t=new Bi(r,o,a,l);break;case 1:t=new Or(r,o);break;case 2:let c=Math.PI/3;n.InnerAngle!==void 0&&(c=et.degToRad(n.InnerAngle.value));let u=0;n.OuterAngle!==void 0&&(u=et.degToRad(n.OuterAngle.value),u=Math.max(u,1)),t=new Nr(r,o,a,c,u,l);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),t=new Bi(r,o);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,n){let i,r=null,o=null,a=[];return e.children.forEach(function(l){t.has(l.ID)&&(r=t.get(l.ID)),n.has(l.ID)&&a.push(n.get(l.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new yn({name:st.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in r.attributes&&a.forEach(function(l){l.vertexColors=!0}),r.FBX_Deformer?(i=new Lr(r,o),i.normalizeSkinWeights()):i=new Lt(r,o),i}createCurve(e,t){let n=e.children.reduce(function(r,o){return t.has(o.ID)&&(r=t.get(o.ID)),r},null),i=new Qt({name:st.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new ai(n,i)}getTransformData(e,t){let n={};"InheritType"in t&&(n.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?n.eulerOrder=Gs(t.RotationOrder.value):n.eulerOrder=Gs(0),"Lcl_Translation"in t&&(n.translation=t.Lcl_Translation.value),"PreRotation"in t&&(n.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(n.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(n.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(n.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(n.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(n.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(n.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(n.rotationPivot=t.RotationPivot.value),e.userData.transformData=n}setLookAtProperties(e,t){"LookAtProperty"in t&&Ze.get(e.ID).children.forEach(function(i){if(i.relationship==="LookAtProperty"){let r=Ee.Objects.Model[i.ID];if("Lcl_Translation"in r){let o=r.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),mt.add(e.target)):e.lookAt(new U().fromArray(o))}}})}bindSkeleton(e,t,n){let i=this.parsePoseNodes();for(let r in e){let o=e[r];Ze.get(parseInt(o.ID)).parents.forEach(function(l){if(t.has(l.ID)){let c=l.ID;Ze.get(c).parents.forEach(function(h){n.has(h.ID)&&n.get(h.ID).bind(new Ur(o.bones),i[h.ID])})}})}}parsePoseNodes(){let e={};if("Pose"in Ee.Objects){let t=Ee.Objects.Pose;for(let n in t)if(t[n].attrType==="BindPose"&&t[n].NbPoseNodes>0){let i=t[n].PoseNode;Array.isArray(i)?i.forEach(function(r){e[r.Node]=new pe().fromArray(r.Matrix.a)}):e[i.Node]=new pe().fromArray(i.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in Ee){if("AmbientColor"in Ee.GlobalSettings){let e=Ee.GlobalSettings.AmbientColor.value,t=e[0],n=e[1],i=e[2];if(t!==0||n!==0||i!==0){let r=new ge().setRGB(t,n,i,Ae);mt.add(new oa(r,1))}}"UnitScaleFactor"in Ee.GlobalSettings&&(mt.userData.unitScaleFactor=Ee.GlobalSettings.UnitScaleFactor.value)}}},Au=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in Ee.Objects){let n=Ee.Objects.Geometry;for(let i in n){let r=Ze.get(parseInt(i)),o=this.parseGeometry(r,n[i],e);t.set(parseInt(i),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,n){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,n);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,n){let i=n.skeletons,r=[],o=e.parents.map(function(h){return Ee.Objects.Model[h.ID]});if(o.length===0)return;let a=e.children.reduce(function(h,f){return i[f.ID]!==void 0&&(h=i[f.ID]),h},null);e.children.forEach(function(h){n.morphTargets[h.ID]!==void 0&&r.push(n.morphTargets[h.ID])});let l=o[0],c={};"RotationOrder"in l&&(c.eulerOrder=Gs(l.RotationOrder.value)),"InheritType"in l&&(c.inheritType=parseInt(l.InheritType.value)),"GeometricTranslation"in l&&(c.translation=l.GeometricTranslation.value),"GeometricRotation"in l&&(c.rotation=l.GeometricRotation.value),"GeometricScaling"in l&&(c.scale=l.GeometricScaling.value);let u=ip(c);return this.genGeometry(t,a,r,u)}genGeometry(e,t,n,i){let r=new pt;e.attrName&&(r.name=e.attrName);let o=this.parseGeoNode(e,t),a=this.genBuffers(o),l=new Ke(a.vertex,3);if(l.applyMatrix4(i),r.setAttribute("position",l),a.colors.length>0&&r.setAttribute("color",new Ke(a.colors,3)),t&&(r.setAttribute("skinIndex",new Is(a.weightsIndices,4)),r.setAttribute("skinWeight",new Ke(a.vertexWeights,4)),r.FBX_Deformer=t),a.normal.length>0){let c=new Me().getNormalMatrix(i),u=new Ke(a.normal,3);u.applyNormalMatrix(c),r.setAttribute("normal",u)}if(a.uvs.forEach(function(c,u){let h=u===0?"uv":`uv${u}`;r.setAttribute(h,new Ke(a.uvs[u],2))}),o.material&&o.material.mappingType!=="AllSame"){let c=a.materialIndex[0],u=0;if(a.materialIndex.forEach(function(h,f){h!==c&&(r.addGroup(u,f-u,c),c=h,u=f)}),r.groups.length>0){let h=r.groups[r.groups.length-1],f=h.start+h.count;f!==a.materialIndex.length&&r.addGroup(f,a.materialIndex.length-f,c)}r.groups.length===0&&r.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(r,e,n,i),r}parseGeoNode(e,t){let n={};if(n.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],n.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&(n.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(n.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(n.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){n.uv=[];let i=0;for(;e.LayerElementUV[i];)e.LayerElementUV[i].UV&&n.uv.push(this.parseUVs(e.LayerElementUV[i])),i++}return n.weightTable={},t!==null&&(n.skeleton=t,t.rawBones.forEach(function(i,r){i.indices.forEach(function(o,a){n.weightTable[o]===void 0&&(n.weightTable[o]=[]),n.weightTable[o].push({id:r,weight:i.weights[a]})})})),n}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},n=0,i=0,r=!1,o=[],a=[],l=[],c=[],u=[],h=[],f=this;return e.vertexIndices.forEach(function(d,p){let m,g=!1;d<0&&(d=d^-1,g=!0);let x=[],w=[];if(o.push(d*3,d*3+1,d*3+2),e.color){let v=xa(p,n,d,e.color);l.push(v[0],v[1],v[2])}if(e.skeleton){if(e.weightTable[d]!==void 0&&e.weightTable[d].forEach(function(v){w.push(v.weight),x.push(v.id)}),w.length>4){r||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),r=!0);let v=[0,0,0,0],_=[0,0,0,0];w.forEach(function(y,A){let b=y,T=x[A];_.forEach(function(E,L,P){if(b>E){P[L]=b,b=E;let M=v[L];v[L]=T,T=M}})}),x=v,w=_}for(;w.length<4;)w.push(0),x.push(0);for(let v=0;v<4;++v)u.push(w[v]),h.push(x[v])}if(e.normal){let v=xa(p,n,d,e.normal);a.push(v[0],v[1],v[2])}e.material&&e.material.mappingType!=="AllSame"&&(m=xa(p,n,d,e.material)[0],m<0&&(f.negativeMaterialIndices=!0,m=0)),e.uv&&e.uv.forEach(function(v,_){let y=xa(p,n,d,v);c[_]===void 0&&(c[_]=[]),c[_].push(y[0]),c[_].push(y[1])}),i++,g&&(f.genFace(t,e,o,m,a,l,c,u,h,i),n++,i=0,o=[],a=[],l=[],c=[],u=[],h=[])}),t}getNormalNewell(e){let t=new U(0,0,0);for(let n=0;n<e.length;n++){let i=e[n],r=e[(n+1)%e.length];t.x+=(i.y-r.y)*(i.z+r.z),t.y+=(i.z-r.z)*(i.x+r.x),t.z+=(i.x-r.x)*(i.y+r.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),i=(Math.abs(t.z)>.5?new U(0,1,0):new U(0,0,1)).cross(t).normalize(),r=t.clone().cross(i).normalize();return{normal:t,tangent:i,bitangent:r}}flattenVertex(e,t,n){return new De(e.dot(t),e.dot(n))}genFace(e,t,n,i,r,o,a,l,c,u){let h;if(u>3){let f=[],d=t.baseVertexPositions||t.vertexPositions;for(let x=0;x<n.length;x+=3)f.push(new U(d[n[x]],d[n[x+1]],d[n[x+2]]));let{tangent:p,bitangent:m}=this.getNormalTangentAndBitangent(f),g=[];for(let x of f)g.push(this.flattenVertex(x,p,m));h=na.triangulateShape(g,[])}else h=[[0,1,2]];for(let[f,d,p]of h)e.vertex.push(t.vertexPositions[n[f*3]]),e.vertex.push(t.vertexPositions[n[f*3+1]]),e.vertex.push(t.vertexPositions[n[f*3+2]]),e.vertex.push(t.vertexPositions[n[d*3]]),e.vertex.push(t.vertexPositions[n[d*3+1]]),e.vertex.push(t.vertexPositions[n[d*3+2]]),e.vertex.push(t.vertexPositions[n[p*3]]),e.vertex.push(t.vertexPositions[n[p*3+1]]),e.vertex.push(t.vertexPositions[n[p*3+2]]),t.skeleton&&(e.vertexWeights.push(l[f*4]),e.vertexWeights.push(l[f*4+1]),e.vertexWeights.push(l[f*4+2]),e.vertexWeights.push(l[f*4+3]),e.vertexWeights.push(l[d*4]),e.vertexWeights.push(l[d*4+1]),e.vertexWeights.push(l[d*4+2]),e.vertexWeights.push(l[d*4+3]),e.vertexWeights.push(l[p*4]),e.vertexWeights.push(l[p*4+1]),e.vertexWeights.push(l[p*4+2]),e.vertexWeights.push(l[p*4+3]),e.weightsIndices.push(c[f*4]),e.weightsIndices.push(c[f*4+1]),e.weightsIndices.push(c[f*4+2]),e.weightsIndices.push(c[f*4+3]),e.weightsIndices.push(c[d*4]),e.weightsIndices.push(c[d*4+1]),e.weightsIndices.push(c[d*4+2]),e.weightsIndices.push(c[d*4+3]),e.weightsIndices.push(c[p*4]),e.weightsIndices.push(c[p*4+1]),e.weightsIndices.push(c[p*4+2]),e.weightsIndices.push(c[p*4+3])),t.color&&(e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2]),e.colors.push(o[d*3]),e.colors.push(o[d*3+1]),e.colors.push(o[d*3+2]),e.colors.push(o[p*3]),e.colors.push(o[p*3+1]),e.colors.push(o[p*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(i),e.materialIndex.push(i),e.materialIndex.push(i)),t.normal&&(e.normal.push(r[f*3]),e.normal.push(r[f*3+1]),e.normal.push(r[f*3+2]),e.normal.push(r[d*3]),e.normal.push(r[d*3+1]),e.normal.push(r[d*3+2]),e.normal.push(r[p*3]),e.normal.push(r[p*3+1]),e.normal.push(r[p*3+2])),t.uv&&t.uv.forEach(function(m,g){e.uvs[g]===void 0&&(e.uvs[g]=[]),e.uvs[g].push(a[g][f*2]),e.uvs[g].push(a[g][f*2+1]),e.uvs[g].push(a[g][d*2]),e.uvs[g].push(a[g][d*2+1]),e.uvs[g].push(a[g][p*2]),e.uvs[g].push(a[g][p*2+1])})}addMorphTargets(e,t,n,i){if(n.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let r=this;n.forEach(function(o){o.rawTargets.forEach(function(a){let l=Ee.Objects.Geometry[a.geoID];l!==void 0&&r.genMorphGeometry(e,t,l,i,a.name)})})}genMorphGeometry(e,t,n,i,r){let o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],l=n.Vertices!==void 0?n.Vertices.a:[],c=n.Indexes!==void 0?n.Indexes.a:[],u=e.attributes.position.count*3,h=new Float32Array(u);for(let m=0;m<c.length;m++){let g=c[m]*3;h[g]=l[m*3],h[g+1]=l[m*3+1],h[g+2]=l[m*3+2]}let f={vertexIndices:a,vertexPositions:h,baseVertexPositions:o},d=this.genBuffers(f),p=new Ke(d.vertex,3);p.name=r||n.attrName,p.applyMatrix4(i),e.morphAttributes.position.push(p)}parseNormals(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Normals.a,r=[];return n==="IndexToDirect"&&("NormalIndex"in e?r=e.NormalIndex.a:"NormalsIndex"in e&&(r=e.NormalsIndex.a)),{dataSize:3,buffer:i,indices:r,mappingType:t,referenceType:n}}parseUVs(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.UV.a,r=[];return n==="IndexToDirect"&&(r=e.UVIndex.a),{dataSize:2,buffer:i,indices:r,mappingType:t,referenceType:n}}parseVertexColors(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Colors.a,r=[];n==="IndexToDirect"&&(r=e.ColorIndex.a);for(let o=0,a=new ge;o<i.length;o+=4)a.fromArray(i,o),Be.toWorkingColorSpace(a,Ae),a.toArray(i,o);return{dataSize:4,buffer:i,indices:r,mappingType:t,referenceType:n}}parseMaterialIndices(e){let t=e.MappingInformationType,n=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};let i=e.Materials.a,r=[];for(let o=0;o<i.length;++o)r.push(o);return{dataSize:1,buffer:i,indices:r,mappingType:t,referenceType:n}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new pt;let n=t-1,i=e.KnotVector.a,r=[],o=e.Points.a;for(let h=0,f=o.length;h<f;h+=4)r.push(new He().fromArray(o,h));let a,l;if(e.Form==="Closed")r.push(r[0]);else if(e.Form==="Periodic"){a=n,l=i.length-1-a;for(let h=0;h<n;++h)r.push(r[h])}let u=new ga(n,i,r,a,l).getPoints(r.length*12);return new pt().setFromPoints(u)}},Eu=class{parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let n in t){let i=t[n],r=this.addClip(i);e.push(r)}return e}parseClips(){if(Ee.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=Ee.Objects.AnimationCurveNode,t=new Map;for(let n in e){let i=e[n];if(i.attrName.match(/S|R|T|DeformPercent/)!==null){let r={id:i.id,attr:i.attrName,curves:{}};t.set(r.id,r)}}return t}parseAnimationCurves(e){let t=Ee.Objects.AnimationCurve;for(let n in t){let i={id:t[n].id,times:t[n].KeyTime.a.map(h_),values:t[n].KeyValueFloat.a},r=Ze.get(i.id);if(r!==void 0){let o=r.parents[0].ID,a=r.parents[0].relationship;a.match(/X/)?e.get(o).curves.x=i:a.match(/Y/)?e.get(o).curves.y=i:a.match(/Z/)?e.get(o).curves.z=i:a.match(/DeformPercent/)&&e.has(o)&&(e.get(o).curves.morph=i)}}}parseAnimationLayers(e){let t=Ee.Objects.AnimationLayer,n=new Map;for(let i in t){let r=[],o=Ze.get(parseInt(i));o!==void 0&&(o.children.forEach(function(l,c){if(e.has(l.ID)){let u=e.get(l.ID);if(u.curves.x!==void 0||u.curves.y!==void 0||u.curves.z!==void 0){if(r[c]===void 0){let h=Ze.get(l.ID).parents.filter(function(f){return f.relationship!==void 0})[0].ID;if(h!==void 0){let f=Ee.Objects.Model[h.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",l);return}let d={modelName:f.attrName?Le.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};mt.traverse(function(p){p.ID===f.id&&(d.transform=p.matrix,p.userData.transformData&&(d.eulerOrder=p.userData.transformData.eulerOrder))}),d.transform||(d.transform=new pe),"PreRotation"in f&&(d.preRotation=f.PreRotation.value),"PostRotation"in f&&(d.postRotation=f.PostRotation.value),r[c]=d}}r[c]&&(r[c][u.attr]=u)}else if(u.curves.morph!==void 0){if(r[c]===void 0){let h=Ze.get(l.ID).parents.filter(function(x){return x.relationship!==void 0})[0].ID,f=Ze.get(h).parents[0].ID,d=Ze.get(f).parents[0].ID,p=Ze.get(d).parents[0].ID,m=Ee.Objects.Model[p],g={modelName:m.attrName?Le.sanitizeNodeName(m.attrName):"",morphName:Ee.Objects.Deformer[h].attrName};r[c]=g}r[c][u.attr]=u}}}),n.set(parseInt(i),r))}return n}parseAnimStacks(e){let t=Ee.Objects.AnimationStack,n={};for(let i in t){let r=Ze.get(parseInt(i)).children;r.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let o=e.get(r[0].ID);n[i]={name:t[i].attrName,layer:o}}return n}addClip(e){let t=[],n=this;return e.layer.forEach(function(i){t=t.concat(n.generateTracks(i))}),new di(e.name,-1,t)}generateTracks(e){let t=[],n=new U,i=new U;if(e.transform&&e.transform.decompose(n,new We,i),n=n.toArray(),i=i.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let r=this.generateVectorTrack(e.modelName,e.T.curves,n,"position");r!==void 0&&t.push(r)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let r=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder);r!==void 0&&t.push(r)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let r=this.generateVectorTrack(e.modelName,e.S.curves,i,"scale");r!==void 0&&t.push(r)}if(e.DeformPercent!==void 0){let r=this.generateMorphTrack(e);r!==void 0&&t.push(r)}return t}generateVectorTrack(e,t,n,i){let r=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(r,t,n);return new tn(e+"."+i,r,o)}generateRotationTrack(e,t,n,i,r){let o,a;if(t.x!==void 0&&t.y!==void 0&&t.z!==void 0){let f=this.interpolateRotations(t.x,t.y,t.z,r);o=f[0],a=f[1]}let l=Gs(0);n!==void 0&&(n=n.map(et.degToRad),n.push(l),n=new ut().fromArray(n),n=new We().setFromEuler(n)),i!==void 0&&(i=i.map(et.degToRad),i.push(l),i=new ut().fromArray(i),i=new We().setFromEuler(i).invert());let c=new We,u=new ut,h=[];if(!a||!o)return new Ut(e+".quaternion",[0],[0]);for(let f=0;f<a.length;f+=3)u.set(a[f],a[f+1],a[f+2],r),c.setFromEuler(u),n!==void 0&&c.premultiply(n),i!==void 0&&c.multiply(i),f>2&&new We().fromArray(h,(f-3)/3*4).dot(c)<0&&c.set(-c.x,-c.y,-c.z,-c.w),c.toArray(h,f/3*4);return new Ut(e+".quaternion",o,h)}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,n=t.values.map(function(r){return r/100}),i=mt.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new en(e.modelName+".morphTargetInfluences["+i+"]",t.times,n)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(n,i){return n-i}),t.length>1){let n=1,i=t[0];for(let r=1;r<t.length;r++){let o=t[r];o!==i&&(t[n]=o,i=o,n++)}t=t.slice(0,n)}return t}getKeyframeTrackValues(e,t,n){let i=n,r=[],o=-1,a=-1,l=-1;return e.forEach(function(c){if(t.x&&(o=t.x.times.indexOf(c)),t.y&&(a=t.y.times.indexOf(c)),t.z&&(l=t.z.times.indexOf(c)),o!==-1){let u=t.x.values[o];r.push(u),i[0]=u}else r.push(i[0]);if(a!==-1){let u=t.y.values[a];r.push(u),i[1]=u}else r.push(i[1]);if(l!==-1){let u=t.z.values[l];r.push(u),i[2]=u}else r.push(i[2])}),r}interpolateRotations(e,t,n,i){let r=[],o=[];r.push(e.times[0]),o.push(et.degToRad(e.values[0])),o.push(et.degToRad(t.values[0])),o.push(et.degToRad(n.values[0]));for(let a=1;a<e.values.length;a++){let l=[e.values[a-1],t.values[a-1],n.values[a-1]];if(isNaN(l[0])||isNaN(l[1])||isNaN(l[2]))continue;let c=l.map(et.degToRad),u=[e.values[a],t.values[a],n.values[a]];if(isNaN(u[0])||isNaN(u[1])||isNaN(u[2]))continue;let h=u.map(et.degToRad),f=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],d=[Math.abs(f[0]),Math.abs(f[1]),Math.abs(f[2])];if(d[0]>=180||d[1]>=180||d[2]>=180){let m=Math.max(...d)/180,g=new ut(...c,i),x=new ut(...h,i),w=new We().setFromEuler(g),v=new We().setFromEuler(x);w.dot(v)&&v.set(-v.x,-v.y,-v.z,-v.w);let _=e.times[a-1],y=e.times[a]-_,A=new We,b=new ut;for(let T=0;T<1;T+=1/m)A.copy(w.clone().slerp(v.clone(),T)),r.push(_+T*y),b.setFromQuaternion(A,i),o.push(b.x),o.push(b.y),o.push(b.z)}else r.push(e.times[a]),o.push(et.degToRad(e.values[a])),o.push(et.degToRad(t.values[a])),o.push(et.degToRad(n.values[a]))}return[r,o]}},Tu=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=new _a,this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,n=e.split(/[\r\n]+/);return n.forEach(function(i,r){let o=i.match(/^[\s\t]*;/),a=i.match(/^[\s\t]*$/);if(o||a)return;let l=i.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),c=i.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),u=i.match("^\\t{"+(t.currentIndent-1)+"}}");l?t.parseNodeBegin(i,l):c?t.parseNodeProperty(i,c,n[++r]):u?t.popStack():i.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(i)}),this.allNodes}parseNodeBegin(e,t){let n=t[1].trim().replace(/^"/,"").replace(/"$/,""),i=t[2].split(",").map(function(l){return l.trim().replace(/^"/,"").replace(/"$/,"")}),r={name:n},o=this.parseNodeAttr(i),a=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(n,r):n in a?(n==="PoseNode"?a.PoseNode.push(r):a[n].id!==void 0&&(a[n]={},a[n][a[n].id]=a[n]),o.id!==""&&(a[n][o.id]=r)):typeof o.id=="number"?(a[n]={},a[n][o.id]=r):n!=="Properties70"&&(n==="PoseNode"?a[n]=[r]:a[n]=r),typeof o.id=="number"&&(r.id=o.id),o.name!==""&&(r.attrName=o.name),o.type!==""&&(r.attrType=o.type),this.pushStack(r)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let n="",i="";return e.length>1&&(n=e[1].replace(/^(\w+)::/,""),i=e[2]),{id:t,name:n,type:i}}parseNodeProperty(e,t,n){let i=t[1].replace(/^"/,"").replace(/"$/,"").trim(),r=t[2].replace(/^"/,"").replace(/"$/,"").trim();i==="Content"&&r===","&&(r=n.replace(/"/g,"").replace(/,$/,"").trim());let o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,i,r);return}if(i==="C"){let l=r.split(",").slice(1),c=parseInt(l[0]),u=parseInt(l[1]),h=r.split(",").slice(3);h=h.map(function(f){return f.trim().replace(/^"/,"")}),i="connections",r=[c,u],d_(r,h),o[i]===void 0&&(o[i]=[])}i==="Node"&&(o.id=r),i in o&&Array.isArray(o[i])?o[i].push(r):i!=="a"?o[i]=r:o.a=r,this.setCurrentProp(o,i),i==="a"&&r.slice(-1)!==","&&(o.a=Mu(r))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=Mu(t.a))}parseNodeSpecialProperty(e,t,n){let i=n.split('",').map(function(u){return u.trim().replace(/^\"/,"").replace(/\s/,"_")}),r=i[0],o=i[1],a=i[2],l=i[3],c=i[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":c=parseFloat(c);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":c=Mu(c);break}this.getPrevNode()[r]={type:o,type2:a,flag:l,value:c},this.setCurrentProp(this.getPrevNode(),r)}},Cu=class{parse(e){let t=new va(e);t.skip(23);let n=t.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);let i=new _a;for(;!this.endOfContent(t);){let r=this.parseNode(t,n);r!==null&&i.add(r.name,r)}return i}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let n={},i=t>=7500?e.getUint64():e.getUint32(),r=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let o=e.getUint8(),a=e.getString(o);if(i===0)return null;let l=[];for(let f=0;f<r;f++)l.push(this.parseProperty(e));let c=l.length>0?l[0]:"",u=l.length>1?l[1]:"",h=l.length>2?l[2]:"";for(n.singleProperty=r===1&&e.getOffset()===i;i>e.getOffset();){let f=this.parseNode(e,t);f!==null&&this.parseSubNode(a,n,f)}return n.propertyList=l,typeof c=="number"&&(n.id=c),u!==""&&(n.attrName=u),h!==""&&(n.attrType=h),a!==""&&(n.name=a),n}parseSubNode(e,t,n){if(n.singleProperty===!0){let i=n.propertyList[0];Array.isArray(i)?(t[n.name]=n,n.a=i):t[n.name]=i}else if(e==="Connections"&&n.name==="C"){let i=[];n.propertyList.forEach(function(r,o){o!==0&&i.push(r)}),t.connections===void 0&&(t.connections=[]),t.connections.push(i)}else if(n.name==="Properties70")Object.keys(n).forEach(function(r){t[r]=n[r]});else if(e==="Properties70"&&n.name==="P"){let i=n.propertyList[0],r=n.propertyList[1],o=n.propertyList[2],a=n.propertyList[3],l;i.indexOf("Lcl ")===0&&(i=i.replace("Lcl ","Lcl_")),r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),r==="Color"||r==="ColorRGB"||r==="Vector"||r==="Vector3D"||r.indexOf("Lcl_")===0?l=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:l=n.propertyList[4],t[i]={type:r,type2:o,flag:a,value:l}}else t[n.name]===void 0?typeof n.id=="number"?(t[n.name]={},t[n.name][n.id]=n):t[n.name]=n:n.name==="PoseNode"?(Array.isArray(t[n.name])||(t[n.name]=[t[n.name]]),t[n.name].push(n)):t[n.name][n.id]===void 0&&(t[n.name][n.id]=n)}parseProperty(e){let t=e.getString(1),n;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return n=e.getUint32(),e.getArrayBuffer(n);case"S":return n=e.getUint32(),e.getString(n);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let i=e.getUint32(),r=e.getUint32(),o=e.getUint32();if(r===0)switch(t){case"b":case"c":return e.getBooleanArray(i);case"d":return e.getFloat64Array(i);case"f":return e.getFloat32Array(i);case"i":return e.getInt32Array(i);case"l":return e.getInt64Array(i)}let a=Jd(new Uint8Array(e.getArrayBuffer(o))),l=new va(a.buffer);switch(t){case"b":case"c":return l.getBooleanArray(i);case"d":return l.getFloat64Array(i);case"f":return l.getFloat32Array(i);case"i":return l.getInt32Array(i);case"l":return l.getInt64Array(i)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},va=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let n=0;n<e;n++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,n=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let i=n.indexOf(0);return i>=0&&(n=new Uint8Array(this.dv.buffer,t,i)),this._textDecoder.decode(n)}},_a=class{add(e,t){this[e]=t}};function c_(s){let e="Kaydara FBX Binary  \0";return s.byteLength>=e.length&&e===rp(s,0,e.length)}function u_(s){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function n(i){let r=s[i-1];return s=s.slice(t+i),t++,r}for(let i=0;i<e.length;++i)if(n(1)===e[i])return!1;return!0}function np(s){let e=/FBXVersion: (\d+)/,t=s.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function h_(s){return s/46186158e3}var f_=[];function xa(s,e,t,n){let i;switch(n.mappingType){case"ByPolygonVertex":i=s;break;case"ByPolygon":i=e;break;case"ByVertice":i=t;break;case"AllSame":i=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(i=n.indices[i]);let r=i*n.dataSize,o=r+n.dataSize;return p_(f_,n.buffer,r,o)}var bu=new ut,zr=new U;function ip(s){let e=new pe,t=new pe,n=new pe,i=new pe,r=new pe,o=new pe,a=new pe,l=new pe,c=new pe,u=new pe,h=new pe,f=new pe,d=s.inheritType?s.inheritType:0;s.translation&&e.setPosition(zr.fromArray(s.translation));let p=Gs(0);if(s.preRotation){let P=s.preRotation.map(et.degToRad);P.push(p),t.makeRotationFromEuler(bu.fromArray(P))}if(s.rotation){let P=s.rotation.map(et.degToRad);P.push(s.eulerOrder||p),n.makeRotationFromEuler(bu.fromArray(P))}if(s.postRotation){let P=s.postRotation.map(et.degToRad);P.push(p),i.makeRotationFromEuler(bu.fromArray(P)),i.invert()}s.scale&&r.scale(zr.fromArray(s.scale)),s.scalingOffset&&a.setPosition(zr.fromArray(s.scalingOffset)),s.scalingPivot&&o.setPosition(zr.fromArray(s.scalingPivot)),s.rotationOffset&&l.setPosition(zr.fromArray(s.rotationOffset)),s.rotationPivot&&c.setPosition(zr.fromArray(s.rotationPivot)),s.parentMatrixWorld&&(h.copy(s.parentMatrix),u.copy(s.parentMatrixWorld));let m=t.clone().multiply(n).multiply(i),g=new pe;g.extractRotation(u);let x=new pe;x.copyPosition(u);let w=x.clone().invert().multiply(u),v=g.clone().invert().multiply(w),_=r,y=new pe;if(d===0)y.copy(g).multiply(m).multiply(v).multiply(_);else if(d===1)y.copy(g).multiply(v).multiply(m).multiply(_);else{let M=new pe().scale(new U().setFromMatrixScale(h)).clone().invert(),C=v.clone().multiply(M);y.copy(g).multiply(m).multiply(C).multiply(_)}let A=c.clone().invert(),b=o.clone().invert(),T=e.clone().multiply(l).multiply(c).multiply(t).multiply(n).multiply(i).multiply(A).multiply(a).multiply(o).multiply(r).multiply(b),E=new pe().copyPosition(T),L=u.clone().multiply(E);return f.copyPosition(L),T=f.clone().multiply(y),T.premultiply(u.invert()),T}function Gs(s){s=s||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return s===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[s]}function Mu(s){return s.split(",").map(function(t){return parseFloat(t)})}function rp(s,e,t){return e===void 0&&(e=0),t===void 0&&(t=s.byteLength),new TextDecoder().decode(new Uint8Array(s,e,t))}function d_(s,e){for(let t=0,n=s.length,i=e.length;t<i;t++,n++)s[n]=e[t]}function p_(s,e,t,n){for(let i=t,r=0;i<n;i++,r++)s[r]=e[i];return s}oe();var m_=/^[og]\s*(.+)?/,g_=/^mtllib /,x_=/^usemtl /,y_=/^usemap /,sp=/\s+/,op=new U,Ru=new U,ap=new U,lp=new U,zt=new U,wa=new ge;function v_(){let s={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(i,r){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:i||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){let c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(i){let r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),i&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return i&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},n&&n.name&&typeof n.clone=="function"){let i=n.clone(0);i.inherited=!0,this.object.materials.push(i)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseNormalIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseUVIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/2)*2},addVertex:function(e,t,n){let i=this.vertices,r=this.object.geometry.vertices;r.push(i[e+0],i[e+1],i[e+2]),r.push(i[t+0],i[t+1],i[t+2]),r.push(i[n+0],i[n+1],i[n+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,n){let i=this.normals,r=this.object.geometry.normals;r.push(i[e+0],i[e+1],i[e+2]),r.push(i[t+0],i[t+1],i[t+2]),r.push(i[n+0],i[n+1],i[n+2])},addFaceNormal:function(e,t,n){let i=this.vertices,r=this.object.geometry.normals;op.fromArray(i,e),Ru.fromArray(i,t),ap.fromArray(i,n),zt.subVectors(ap,Ru),lp.subVectors(op,Ru),zt.cross(lp),zt.normalize(),r.push(zt.x,zt.y,zt.z),r.push(zt.x,zt.y,zt.z),r.push(zt.x,zt.y,zt.z)},addColor:function(e,t,n){let i=this.colors,r=this.object.geometry.colors;i[e]!==void 0&&r.push(i[e+0],i[e+1],i[e+2]),i[t]!==void 0&&r.push(i[t+0],i[t+1],i[t+2]),i[n]!==void 0&&r.push(i[n+0],i[n+1],i[n+2])},addUV:function(e,t,n){let i=this.uvs,r=this.object.geometry.uvs;r.push(i[e+0],i[e+1]),r.push(i[t+0],i[t+1]),r.push(i[n+0],i[n+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,n,i,r,o,a,l,c){let u=this.vertices.length,h=this.parseVertexIndex(e,u),f=this.parseVertexIndex(t,u),d=this.parseVertexIndex(n,u);if(this.addVertex(h,f,d),this.addColor(h,f,d),a!==void 0&&a!==""){let p=this.normals.length;h=this.parseNormalIndex(a,p),f=this.parseNormalIndex(l,p),d=this.parseNormalIndex(c,p),this.addNormal(h,f,d)}else this.addFaceNormal(h,f,d);if(i!==void 0&&i!==""){let p=this.uvs.length;h=this.parseUVIndex(i,p),f=this.parseUVIndex(r,p),d=this.parseUVIndex(o,p),this.addUV(h,f,d),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let n=0,i=e.length;n<i;n++){let r=this.parseVertexIndex(e[n],t);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let n=this.vertices.length,i=this.uvs.length;for(let r=0,o=e.length;r<o;r++)this.addVertexLine(this.parseVertexIndex(e[r],n));for(let r=0,o=t.length;r<o;r++)this.addUVLine(this.parseUVIndex(t[r],i))}};return s.startObject("",!1),s}var ba=class extends st{constructor(e){super(e),this.materials=null}load(e,t,n,i){let r=this,o=new nn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}setMaterials(e){return this.materials=e,this}parse(e){let t=new v_;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let n=e.split(`
`),i=[];for(let a=0,l=n.length;a<l;a++){let c=n[a].trimStart();if(c.length===0)continue;let u=c.charAt(0);if(u!=="#")if(u==="v"){let h=c.split(sp);switch(h[0]){case"v":t.vertices.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3])),h.length>=7?(wa.setRGB(parseFloat(h[4]),parseFloat(h[5]),parseFloat(h[6]),Ae),t.colors.push(wa.r,wa.g,wa.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3]));break;case"vt":t.uvs.push(parseFloat(h[1]),parseFloat(h[2]));break}}else if(u==="f"){let f=c.slice(1).trim().split(sp),d=[];for(let m=0,g=f.length;m<g;m++){let x=f[m];if(x.length>0){let w=x.split("/");d.push(w)}}let p=d[0];for(let m=1,g=d.length-1;m<g;m++){let x=d[m],w=d[m+1];t.addFace(p[0],x[0],w[0],p[1],x[1],w[1],p[2],x[2],w[2])}}else if(u==="l"){let h=c.substring(1).trim().split(" "),f=[],d=[];if(c.indexOf("/")===-1)f=h;else for(let p=0,m=h.length;p<m;p++){let g=h[p].split("/");g[0]!==""&&f.push(g[0]),g[1]!==""&&d.push(g[1])}t.addLineGeometry(f,d)}else if(u==="p"){let f=c.slice(1).trim().split(" ");t.addPointGeometry(f)}else if((i=m_.exec(c))!==null){let h=(" "+i[0].slice(1).trim()).slice(1);t.startObject(h)}else if(x_.test(c))t.object.startMaterial(c.substring(7).trim(),t.materialLibraries);else if(g_.test(c))t.materialLibraries.push(c.substring(7).trim());else if(y_.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(i=c.split(" "),i.length>1){let f=i[1].trim().toLowerCase();t.object.smooth=f!=="0"&&f!=="off"}else t.object.smooth=!0;let h=t.object.currentMaterial();h&&(h.smooth=t.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}t.finalize();let r=new Jt;if(r.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,l=t.objects.length;a<l;a++){let c=t.objects[a],u=c.geometry,h=c.materials,f=u.type==="Line",d=u.type==="Points",p=!1;if(u.vertices.length===0)continue;let m=new pt;m.setAttribute("position",new Ke(u.vertices,3)),u.normals.length>0&&m.setAttribute("normal",new Ke(u.normals,3)),u.colors.length>0&&(p=!0,m.setAttribute("color",new Ke(u.colors,3))),u.hasUVIndices===!0&&m.setAttribute("uv",new Ke(u.uvs,2));let g=[];for(let w=0,v=h.length;w<v;w++){let _=h[w],y=_.name+"_"+_.smooth+"_"+p,A=t.materials[y];if(this.materials!==null){if(A=this.materials.create(_.name),f&&A&&!(A instanceof Qt)){let b=new Qt;dt.prototype.copy.call(b,A),b.color.copy(A.color),A=b}else if(d&&A&&!(A instanceof xn)){let b=new xn({size:10,sizeAttenuation:!1});dt.prototype.copy.call(b,A),b.color.copy(A.color),b.map=A.map,A=b}}A===void 0&&(f?A=new Qt:d?A=new xn({size:1,sizeAttenuation:!1}):A=new yn,A.name=_.name,A.flatShading=!_.smooth,A.vertexColors=p,t.materials[y]=A),g.push(A)}let x;if(g.length>1){for(let w=0,v=h.length;w<v;w++){let _=h[w];m.addGroup(_.groupStart,_.groupCount,w)}f?x=new Fi(m,g):d?x=new li(m,g):x=new Lt(m,g)}else f?x=new Fi(m,g[0]):d?x=new li(m,g[0]):x=new Lt(m,g[0]);x.name=c.name,r.add(x)}else if(t.vertices.length>0){let a=new xn({size:1,sizeAttenuation:!1}),l=new pt;l.setAttribute("position",new Ke(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(l.setAttribute("color",new Ke(t.colors,3)),a.vertexColors=!0);let c=new li(l,a);r.add(c)}return r}};oe();var Ma=class extends st{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?Nt.extractUrlBase(e):this.path,a=new nn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{t(r.parse(l,o))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}setMaterialOptions(e){return this.materialOptions=e,this}parse(e,t){let n=e.split(`
`),i={},r=/\s+/,o={};for(let l=0;l<n.length;l++){let c=n[l];if(c=c.trim(),c.length===0||c.charAt(0)==="#")continue;let u=c.indexOf(" "),h=u>=0?c.substring(0,u):c;h=h.toLowerCase();let f=u>=0?c.substring(u+1):"";if(f=f.trim(),h==="newmtl")i={name:f},o[f]=i;else if(h==="ka"||h==="kd"||h==="ks"||h==="ke"){let d=f.split(r,3);i[h]=[parseFloat(d[0]),parseFloat(d[1]),parseFloat(d[2])]}else i[h]=f}let a=new Iu(this.resourcePath||t,this.materialOptions);return a.setCrossOrigin(this.crossOrigin),a.setManager(this.manager),a.setMaterials(o),a}},Iu=class{constructor(e="",t={}){this.baseUrl=e,this.options=t,this.materialsInfo={},this.materials={},this.materialsArray=[],this.nameLookup={},this.crossOrigin="anonymous",this.side=this.options.side!==void 0?this.options.side:Li,this.wrap=this.options.wrap!==void 0?this.options.wrap:rt}setCrossOrigin(e){return this.crossOrigin=e,this}setManager(e){this.manager=e}setMaterials(e){this.materialsInfo=this.convert(e),this.materials={},this.materialsArray=[],this.nameLookup={}}convert(e){if(!this.options)return e;let t={};for(let n in e){let i=e[n],r={};t[n]=r;for(let o in i){let a=!0,l=i[o],c=o.toLowerCase();switch(c){case"kd":case"ka":case"ks":this.options&&this.options.normalizeRGB&&(l=[l[0]/255,l[1]/255,l[2]/255]),this.options&&this.options.ignoreZeroRGBs&&l[0]===0&&l[1]===0&&l[2]===0&&(a=!1);break;default:break}a&&(r[c]=l)}}return t}preload(){for(let e in this.materialsInfo)this.create(e)}getIndex(e){return this.nameLookup[e]}getAsArray(){let e=0;for(let t in this.materialsInfo)this.materialsArray[e]=this.create(t),this.nameLookup[t]=e,e++;return this.materialsArray}create(e){return this.materials[e]===void 0&&this.createMaterial_(e),this.materials[e]}createMaterial_(e){let t=this,n=this.materialsInfo[e],i={name:e,side:this.side};function r(a,l){return typeof l!="string"||l===""?"":/^https?:\/\//i.test(l)?l:a+l}function o(a,l){if(i[a])return;let c=t.getTextureParams(l,i),u=t.loadTexture(r(t.baseUrl,c.url));u.repeat.copy(c.scale),u.offset.copy(c.offset),u.wrapS=t.wrap,u.wrapT=t.wrap,(a==="map"||a==="emissiveMap")&&(u.colorSpace=Ae),i[a]=u}for(let a in n){let l=n[a],c;if(l!=="")switch(a.toLowerCase()){case"kd":i.color=Be.toWorkingColorSpace(new ge().fromArray(l),Ae);break;case"ks":i.specular=Be.toWorkingColorSpace(new ge().fromArray(l),Ae);break;case"ke":i.emissive=Be.toWorkingColorSpace(new ge().fromArray(l),Ae);break;case"map_kd":o("map",l);break;case"map_ks":o("specularMap",l);break;case"map_ke":o("emissiveMap",l);break;case"norm":o("normalMap",l);break;case"map_bump":case"bump":o("bumpMap",l);break;case"map_d":o("alphaMap",l),i.transparent=!0;break;case"ns":i.shininess=parseFloat(l);break;case"d":c=parseFloat(l),c<1&&(i.opacity=c,i.transparent=!0);break;case"tr":c=parseFloat(l),this.options&&this.options.invertTrProperty&&(c=1-c),c>0&&(i.opacity=1-c,i.transparent=!0);break;default:break}}return this.materials[e]=new yn(i),this.materials[e]}getTextureParams(e,t){let n={scale:new De(1,1),offset:new De(0,0)},i=e.split(/\s+/),r;return r=i.indexOf("-bm"),r>=0&&(t.bumpScale=parseFloat(i[r+1]),i.splice(r,2)),r=i.indexOf("-s"),r>=0&&(n.scale.set(parseFloat(i[r+1]),parseFloat(i[r+2])),i.splice(r,4)),r=i.indexOf("-o"),r>=0&&(n.offset.set(parseFloat(i[r+1]),parseFloat(i[r+2])),i.splice(r,4)),n.url=i.join(" ").trim(),n}loadTexture(e,t,n,i,r){let o=this.manager!==void 0?this.manager:zc,a=o.getHandler(e);a===null&&(a=new Ft(o)),a.setCrossOrigin&&a.setCrossOrigin(this.crossOrigin);let l=a.load(e,n,i,r);return t!==void 0&&(l.mapping=t),l}};oe();var gp=um(mp(),1);function Du(s){return s.length>=8&&s[0]===137&&s[1]===80&&s[2]===78&&s[3]===71?"png":s.length>=3&&s[0]===255&&s[1]===216&&s[2]===255?"jpeg":s.length>=12&&s[0]===82&&s[1]===73&&s[2]===70&&s[3]===70&&s[8]===87&&s[9]===69&&s[10]===66&&s[11]===80?"webp":s.length>=4&&s[0]===71&&s[1]===73&&s[2]===70&&s[3]===56?"gif":s.length>=2&&s[0]===66&&s[1]===77?"bmp":null}function Uu(s){let e=s instanceof Uint8Array?s:new Uint8Array(s),t=Du(e);if(t==="png"){let n=ms(e);return{width:n.width,height:n.height,data:n.rgba}}if(t==="jpeg"){let n=gp.default.decode(e,{useTArray:!0,formatAsRGBA:!0,tolerantDecoding:!0,maxMemoryUsageInMB:1024});return{width:n.width,height:n.height,data:new Uint8ClampedArray(n.data.buffer,n.data.byteOffset,n.data.byteLength)}}throw new Error(t?`${t.toUpperCase()} images cannot be decoded here (use PNG or JPEG)`:"unknown image format (use PNG or JPEG)")}var Aa=["glb","gltf","fbx","obj"],M_=/^(?:|(?:armature\|)?mixamo\.com(?:\|layer\d+)?|take[ _]?\d+|default[ _]take|unreal[ _]take|animation|anim|untitled|scene|layer\d*|animstack::.*)$/i;function S_(s){if(s instanceof Uint8Array)return s;if(s instanceof ArrayBuffer)return new Uint8Array(s);if(ArrayBuffer.isView(s))return new Uint8Array(s.buffer,s.byteOffset,s.byteLength);throw new Error("File data must be an ArrayBuffer or Uint8Array")}function Ea(s){return s.byteOffset===0&&s.byteLength===s.buffer.byteLength&&s.buffer instanceof ArrayBuffer?s.buffer:s.slice().buffer}function on(s){return String(s).replace(/[?#].*$/,"").split(/[\\/]/).pop()}function Ta(s){let e=on(s),t=e.lastIndexOf(".");return t>0?e.slice(0,t):e}function A_(s){let e=on(s),t=e.lastIndexOf(".");return t>=0?e.slice(t+1).toLowerCase():""}function Ws(s){return new TextDecoder("utf-8").decode(s)}function Fu(s){let e=s.indexOf(",");if(e<0)throw new Error("Malformed data URI");let t=s.slice(5,e),n=s.slice(e+1);if(/;base64/i.test(t)){let i=atob(n.replace(/\s+/g,"")),r=new Uint8Array(i.length);for(let o=0;o<i.length;o++)r[o]=i.charCodeAt(o);return r}return new TextEncoder().encode(decodeURIComponent(n))}function Ca(s){try{return decodeURIComponent(s)}catch{return s}}var Nu=class{constructor(e,t){this.files=e,this.warnings=[],this.byName=new Map;for(let n of e){let i=on(n.name).toLowerCase();this.byName.has(i)||this.byName.set(i,n)}this.customDecode=t.decodeImage||null,this.imageCache=new Map}warn(e){this.warnings.indexOf(e)<0&&this.warnings.push(e)}find(e){let t=this.byName.get(on(e).toLowerCase());return t||this.byName.get(on(Ca(e)).toLowerCase())||null}async decode(e,t){if(this.customDecode)return this.customDecode(e,t);let n=Du(e);return n==="png"||n==="jpeg"?Uu(e):typeof createImageBitmap=="function"&&(typeof OffscreenCanvas<"u"||typeof document<"u")?E_(e):Uu(e)}};async function E_(s){let e=await createImageBitmap(new Blob([s]),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=e.width,n=e.height,i;typeof OffscreenCanvas<"u"?i=new OffscreenCanvas(t,n):(i=document.createElement("canvas"),i.width=t,i.height=n);let r=i.getContext("2d",{willReadFrequently:!0});return r.drawImage(e,0,0),e.close&&e.close(),{width:t,height:n,data:r.getImageData(0,0,t,n).data}}function vp(s,e){let t=new Dr(s.data,s.width,s.height,ha,Uc);return t.flipY=e,t.colorSpace=Ae,t.magFilter=ri,t.minFilter=ri,t.wrapS=rt,t.wrapT=rt,t.needsUpdate=!0,t}function _p(){return{width:1,height:1,data:new Uint8ClampedArray([255,255,255,255])}}function T_(s,e){let t=new DataView(s.buffer,s.byteOffset,s.byteLength),n;if(s.length>=12&&t.getUint32(0,!0)===1179937895){let i=t.getUint32(4,!0);if(i!==2)throw new Error(`${e}: GLB version ${i} is not supported (only glTF 2.0).`);let r=t.getUint32(12,!0);if(t.getUint32(16,!0)!==1313821514||20+r>s.length)throw new Error(`${e}: the GLB file is damaged (no JSON chunk).`);n=Ws(s.subarray(20,20+r))}else n=Ws(s);try{return JSON.parse(n)}catch{throw new Error(`${e}: not a valid glTF file (the JSON part cannot be parsed).`)}}var xp={KHR_draco_mesh_compression:"Draco mesh compression",EXT_meshopt_compression:"Meshopt compression"};async function C_(s,e){let t=T_(s.bytes,s.name),n=[].concat(t.extensionsRequired||[],t.extensionsUsed||[]);for(let a of Object.keys(xp))if(n.indexOf(a)>=0)throw new Error(`${s.name} uses ${xp[a]} (${a}), which Spritelathe cannot read. Export the model again with compression switched off, then load it again.`);if(!t.asset||!(parseFloat(t.asset.version)>=2))throw new Error(`${s.name}: only glTF 2.0 files are supported.`);for(let a of t.buffers||[])if(a.uri&&a.uri.slice(0,5)!=="data:"&&!e.find(a.uri))throw new Error(`${s.name} needs the file "${on(Ca(a.uri))}". Add it together with the .gltf file.`);let i=new pa(new Oi);i.pluginCallbacks.unshift(a=>R_(a,e,s));let r=await new Promise((a,l)=>{let c=s.ext==="glb"?Ea(s.bytes):Ws(s.bytes);try{i.parse(c,"",a,u=>l(u instanceof Error?u:new Error(String(u&&u.message?u.message:u))))}catch(u){l(u)}}).catch(a=>{throw new Error(`${s.name} could not be loaded: ${a.message}`)}),o=r.scene||r.scenes&&r.scenes[0];if(!o)throw new Error(`${s.name} contains no scene.`);return r.scenes&&r.scenes.length>1&&e.warn(`${s.name} has ${r.scenes.length} scenes; only the default scene is used.`),{object3d:o,clips:r.animations||[]}}function R_(s,e,t){let n=s.json,i=s.loadBuffer.bind(s);s.loadBuffer=l=>{let c=n.buffers[l];if(!c||c.uri===void 0)return i(l);try{if(c.uri.slice(0,5)==="data:")return Promise.resolve(Ea(Fu(c.uri)));let u=e.find(c.uri);if(!u)throw new Error(`missing file "${c.uri}"`);return Promise.resolve(Ea(u.bytes))}catch(u){return Promise.reject(u)}};let r=new Map;async function o(l){let c=n.images[l];if(c.bufferView!==void 0)return new Uint8Array(await s.getDependency("bufferView",c.bufferView));if(typeof c.uri=="string"){if(c.uri.slice(0,5)==="data:")return Fu(c.uri);let u=e.find(c.uri);if(!u)throw new Error(`the file "${on(Ca(c.uri))}" was not provided`);return u.bytes}throw new Error("the image has no data")}function a(l,c){return r.has(l)||r.set(l,o(l).then(u=>e.decode(u,c))),r.get(l)}return{name:"SPRITELATHE_pixel_textures",async loadTexture(l){let c=n.textures[l],u=c.extensions||{},h=[];c.source!==void 0&&h.push(c.source);for(let x of["EXT_texture_webp","EXT_texture_avif","KHR_texture_basisu"])u[x]&&u[x].source!==void 0&&h.push(u[x].source);let f=null,d="the texture has no image";for(let x of h){let w=(n.images||[])[x];if(!w)continue;let v=w.name||(w.uri&&w.uri.slice(0,5)!=="data:"?on(w.uri):`image ${x}`);try{f=await a(x,v);break}catch(_){d=`${v}: ${_.message}`}}f||(e.warn(`${t.name}: texture ${c.name||l} could not be read (${d}); it is replaced by plain white.`),f=_p());let p=vp(f,!1);p.name=c.name||"";let m=(n.samplers||[])[c.sampler]||{},g={33071:jt,33648:Cr,10497:rt};return p.wrapS=g[m.wrapS]||rt,p.wrapT=g[m.wrapT]||rt,s.associations.set(p,{textures:l}),p}}}function wp(s,e,t){let n=[],i=new Map;async function r(a){if(a.slice(0,5)==="data:")return Fu(a);if(a.slice(0,5)==="blob:"){if(t&&t.has(a))return new Uint8Array(await t.get(a).arrayBuffer());let c=await fetch(a);return new Uint8Array(await c.arrayBuffer())}let l=s.find(a);if(!l)throw new Error("the file was not provided");return l.bytes}function o(a,l){let c=vp(_p(),!0),u=a.slice(0,5)==="data:"||a.slice(0,5)==="blob:"?"embedded texture":on(Ca(a));return c.name=u,i.has(a)||i.set(a,r(a).then(h=>s.decode(h,u))),n.push(i.get(a).then(h=>{c.image=h,c.needsUpdate=!0,l&&l(c)},h=>{s.warn(`${e.name}: texture "${u}" could not be read (${h.message}); it is replaced by plain white.`)})),c}return{load:o,pending:n}}async function I_(s,e){let t=new Map,n=wp(e,s,t),i=Ft.prototype.load,r=typeof window<"u",o;Ft.prototype.load=function(c,u){return n.load(String(c),u)},r||(globalThis.window={URL:{createObjectURL(l){let c=`blob:spritelathe/${t.size}`;return t.set(c,l),c}}});let a=console.warn;console.warn=(...l)=>e.warn(`${s.name}: ${l.map(String).join(" ").replace(/^THREE\.FBXLoader:\s*|^FBXLoader:\s*/,"")}`);try{o=new ya(new Oi).parse(Ea(s.bytes),"")}catch(l){throw new Error(`${s.name} could not be loaded: ${String(l&&l.message?l.message:l).replace(/^THREE\.FBXLoader:\s*/,"")}`)}finally{Ft.prototype.load=i,r||delete globalThis.window,console.warn=a}return await Promise.all(n.pending),{object3d:o,clips:o.animations||[]}}async function P_(s,e){let t=Ws(s.bytes),n=wp(e,s,null),i=new Oi;i.addHandler(/[\s\S]*/,{load:n.load,setCrossOrigin(){},setPath(){}});let r=null,o=[],a=/^[ \t]*mtllib[ \t]+(.+?)[ \t]*$/gm;for(let c=a.exec(t);c;c=a.exec(t))o.push(c[1]);for(let c of o)if(r=e.find(c),r)break;if(!r){let c=e.files.filter(h=>h.ext==="mtl");r=c.find(h=>Ta(h.name).toLowerCase()===Ta(s.name).toLowerCase())||(c.length===1?c[0]:null),!r&&o.length&&e.warn(`${s.name} refers to the material file "${o[0]}", which was not provided; the model is loaded without materials.`)}let l=new ba(i);try{if(r){let u=new Ma(i).parse(Ws(r.bytes),"");u.preload(),l.setMaterials(u)}let c=l.parse(t);return await Promise.all(n.pending),{object3d:c,clips:[]}}catch(c){throw new Error(`${s.name} could not be loaded: ${c.message}`)}}function L_(s){let e=0;return s.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.attributes.position&&t.geometry.attributes.position.count>0&&e++}),e}function yp(s,e,t,n){let i=[];return s.forEach((r,o)=>{let a=String(r.name||"").trim();(M_.test(a)||n&&s.length===1&&/mixamo/i.test(a))&&(a=s.length>1?`${Ta(e.name)}_${o+1}`:Ta(e.name));let l=a;for(let c=2;t.has(l);c++)l=`${a}_${c}`;t.add(l),r.name=l,i.push(r)}),i}async function Ra(s,e={}){if(!Array.isArray(s)||s.length===0)throw new Error("No files given.");let t=s.map(c=>{if(!c||typeof c.name!="string")throw new Error("Every file needs a name.");return{name:c.name,ext:A_(c.name),bytes:S_(c.data)}}),n=new Nu(t,e),i=t.filter(c=>Aa.indexOf(c.ext)>=0);if(i.length===0)throw new Error(`No model file found. Supported formats: ${Aa.map(c=>`.${c}`).join(", ")}.`);if(e.main){let c=on(e.main).toLowerCase(),u=i.find(h=>on(h.name).toLowerCase()===c);if(!u)throw new Error(`Main file "${e.main}" is not among the model files.`);i=[u].concat(i.filter(h=>h!==u))}let r=[];for(let c of i){let u;c.ext==="glb"||c.ext==="gltf"?u=await C_(c,n):c.ext==="fbx"?u=await I_(c,n):u=await P_(c,n),r.push({file:c,object3d:u.object3d,clips:u.clips,meshes:L_(u.object3d)})}let o=e.main?r[0]:r.find(c=>c.meshes>0)||null;if(!o||o.meshes===0)throw new Error(i.length===1?`${i[0].name} contains no geometry (it may be an animation-only file; load it together with the model).`:"None of the files contains geometry.");let a=new Set,l=yp(o.clips,o.file,a,!1);for(let c of r)if(c!==o){if(c.clips.length===0){n.warn(`${c.file.name} contains no animation and was ignored (the model comes from ${o.file.name}).`);continue}l=l.concat(yp(c.clips,c.file,a,!0))}return l=l.filter(c=>c.tracks.length>0&&c.duration>=0),o.object3d.updateMatrixWorld(!0),{object3d:o.object3d,clips:l,warnings:n.warnings,format:o.file.ext,mainFile:o.file.name}}oe();var Vt=new U,D_=new pe,Xs=new ge;function Ou(s,e,t){Xs.setRGB(s,e,t),Xs.convertLinearToSRGB();let n=i=>Math.round(Math.min(1,Math.max(0,i))*255)/255;return[n(Xs.r),n(Xs.g),n(Xs.b)]}function U_(s){let e=s&&s.image;if(!e)return null;let t=e.width,n=e.height;if(!(t>0&&n>0))return null;if(e.data&&e.data.length>=t*n*4){let i=e.data,r=i instanceof Uint8ClampedArray?i:new Uint8ClampedArray(i.buffer,i.byteOffset,t*n*4);return{width:t,height:n,data:r}}try{let i=null;if(typeof OffscreenCanvas<"u"?i=new OffscreenCanvas(t,n):typeof document<"u"&&(i=document.createElement("canvas"),i.width=t,i.height=n),!i)return null;let r=i.getContext("2d",{willReadFrequently:!0});return r.drawImage(e,0,0),{width:t,height:n,data:r.getImageData(0,0,t,n).data}}catch{return null}}function F_(s,e){let t=s||{},n=t.map?U_(t.map):null;t.map&&!n&&e.push(`Material "${t.name||"unnamed"}": the texture pixels cannot be read; the plain material colour is used.`);let i=[0,0,0];if(t.emissive&&!t.emissiveMap){let r=t.emissiveIntensity===void 0?1:t.emissiveIntensity;i=Ou(t.emissive.r*r,t.emissive.g*r,t.emissive.b*r)}return{name:t.name||"",color:t.color?Ou(t.color.r,t.color.g,t.color.b):[1,1,1],opacity:t.opacity===void 0?1:t.opacity,map:n,emissive:i,doubleSided:t.side===ca||t.side===Lc,alphaTest:t.alphaTest||0,transparent:!!t.transparent,unlit:!!t.isMeshBasicMaterial,useVertexColors:!!t.vertexColors}}function bp(s,e){for(let t=s;t;t=t.parent){if(!t.visible)return!1;if(t===e)break}return!0}function Mp(s,e){let t=0;for(let n=s;n&&n!==e;n=n.parent)t++;return t}function Ia(s,e=[]){let t=s,n=[];t.updateMatrixWorld(!0);let i=[],r=new Map,o=new ci({color:16777215,name:"default"});function a(F){let H=F||o,q=r.get(H);return q===void 0&&(q=i.length,r.set(H,q),i.push(F_(H,n))),q}let l=[],c=0,u=0,h=!1,f=!1,d=!1;if(t.traverse(F=>{if(!F.isMesh||!F.geometry)return;let H=F.geometry,q=H.attributes.position;if(!q||q.count===0)return;F.isInstancedMesh&&n.push(`Mesh "${F.name}" is instanced; only its first copy is rendered.`);let W=q.count,K=H.index,ne=K?K.count:W,X=Math.floor(ne/3);if(X===0)return;let Y=new Uint32Array(X*3);for(let J=0;J<X*3;J++)Y[J]=K?K.getX(J):J;let xe=Array.isArray(F.material)?F.material:[F.material],he=new Uint16Array(X);if(Array.isArray(F.material)&&H.groups.length>0){he.fill(a(xe[0]));for(let J of H.groups){let ae=a(xe[J.materialIndex]||xe[0]),V=Math.floor(J.start/3),te=Math.min(X,Math.ceil((J.start+J.count)/3));for(let ue=V;ue<te;ue++)he[ue]=ae}}else he.fill(a(xe[0]));let _e=xe.find(J=>J&&J.map)||null,Ce=_e?_e.map:null,ke=Ce&&Ce.channel>0?`uv${Ce.channel}`:"uv",k=H.attributes[ke]||H.attributes.uv||null,ee=null;if(k){ee=new Float32Array(W*2);let J=null;Ce&&(Ce.matrixAutoUpdate&&Ce.updateMatrix(),J=Ce.matrix.elements);for(let ae=0;ae<W;ae++){let V=k.getX(ae),te=k.getY(ae);if(J){let ue=J[0]*V+J[3]*te+J[6],we=J[1]*V+J[4]*te+J[7];V=ue,te=we}Ce&&Ce.flipY&&(te=1-te),ee[ae*2]=V,ee[ae*2+1]=te}f=!0}let se=H.attributes.color||null,re=null;if(se&&xe.some(J=>J&&J.vertexColors)){re=new Float32Array(W*4);for(let J=0;J<W;J++){let ae=Ou(se.getX(J),se.getY(J),se.getZ(J));re[J*4]=ae[0],re[J*4+1]=ae[1],re[J*4+2]=ae[2],re[J*4+3]=se.itemSize>=4?se.getW(J):1}d=!0}let ie=H.attributes.normal||null,le=new Uint32Array(W),fe=new Map;for(let J=0;J<W;J++){let ae=`${q.getX(J)},${q.getY(J)},${q.getZ(J)}`;ie?ae+=`,${Math.round(ie.getX(J)*64)},${Math.round(ie.getY(J)*64)},${Math.round(ie.getZ(J)*64)}`:K||(ae+=`,${Math.floor(J/3)}`);let V=fe.get(ae);V===void 0?(fe.set(ae,J),le[J]=J):le[J]=V}let me=!!F.isSkinnedMesh&&!!F.skeleton&&!!H.attributes.skinIndex;me&&(h=!0),l.push({id:l.length,mesh:F,name:F.name||F.parent&&F.parent.name||`mesh ${l.length+1}`,vertexCount:W,triangleCount:X,localIndices:Y,triMaterial:he,uvs:ee,colors:re,weld:le,skinned:me,hidden:!1}),c+=W,u+=X}),l.length>65535)throw new Error("The model has too many meshes (more than 65535).");let p=new Float32Array(c*3),m=new Float32Array(c*3),g=f?new Float32Array(c*2):null,x=d?new Float32Array(c*4):null,w=new Uint32Array(u*3),v=new Uint16Array(u),_=new Uint16Array(u),y=new Float64Array(c*3),A=null,b={positions:p,normals:m,uvs:g,colors:x,indices:w,triMaterial:v,triObject:_,vertexCount:0,triangleCount:0},T=new la(t),E=new Map,L=[];for(let F of e||[])!F||E.has(F.name)||(E.set(F.name,{clip:F,action:null,rootMotion:void 0}),L.push({name:F.name,duration:F.duration}));let P=null;function M(F,H){if(P!==F&&(T.stopAllAction(),P=F,F&&(F.action||(F.action=T.clipAction(F.clip),F.action.setLoop(Nc,1),F.action.clampWhenFinished=!0),F.action.reset(),F.action.setEffectiveWeight(1),F.action.play())),F){let q=F.clip.duration,W=H;W>0||(W=0),W>q&&(W=q);let K=F.action;K.enabled=!0,K.paused=!1,K.time=W,T.update(0)}t.updateMatrixWorld(!0)}function C(F){let H=[];for(let ne of F.clip.tracks){if(!/\.position$/.test(ne.name))continue;let X=null;try{let Y=Le.parseTrackName(ne.name);X=Le.findNode(t,Y.nodeName)}catch{X=null}X&&X.isObject3D&&H.indexOf(X)<0&&H.push(X)}if(H.length===0)return null;H.sort((ne,X)=>Mp(ne,t)-Mp(X,t));let q=H.map(()=>new U);M(F,0),H.forEach((ne,X)=>q[X].setFromMatrixPosition(ne.matrixWorld)),M(F,F.clip.duration);let W=new vt().setFromObject(t),K=W.isEmpty()?1:W.getSize(new U).length();for(let ne=0;ne<H.length;ne++){Vt.setFromMatrixPosition(H[ne].matrixWorld);let X=Vt.x-q[ne].x,Y=Vt.z-q[ne].z;if(Math.sqrt(X*X+Y*Y)>K*.02)return{node:H[ne],dx:X,dz:Y}}return null}function D(F,H,q){let W=null;if(F!=null&&(W=E.get(F),!W))throw new Error(`Unknown animation clip "${F}". Available: ${L.map(K=>K.name).join(", ")||"none"}`);if(W&&q&&W.rootMotion===void 0&&(W.rootMotion=C(W)),M(W,H),W&&q&&W.rootMotion&&W.clip.duration>0){let{node:K,dx:ne,dz:X}=W.rootMotion,Y=H;Y>0||(Y=0),Y>W.clip.duration&&(Y=W.clip.duration);let xe=Y/W.clip.duration;Vt.setFromMatrixPosition(K.matrixWorld),Vt.x-=ne*xe,Vt.z-=X*xe,K.parent&&Vt.applyMatrix4(D_.copy(K.parent.matrixWorld).invert()),S=K,I.copy(K.position),K.position.copy(Vt),K.updateMatrixWorld(!0)}}let S=null,I=new U;function N(){S&&(S.position.copy(I),S=null)}function O(){let F="";for(let K of l)K.active=!K.hidden&&bp(K.mesh,t),K.flip=K.active&&K.mesh.matrixWorld.determinant()<0,F+=K.active?K.flip?"f":"v":"-";let H=F!==A;A=F;let q=0,W=0;for(let K of l){if(!K.active)continue;let{mesh:ne,vertexCount:X,triangleCount:Y,localIndices:xe,weld:he}=K,_e=ne.matrixWorld,Ce=q*3;for(let k=0,ee=Ce;k<X;k++,ee+=3)ne.getVertexPosition(k,Vt).applyMatrix4(_e),p[ee]=Vt.x,p[ee+1]=Vt.y,p[ee+2]=Vt.z;if(H){let k=W*3;for(let ee=0;ee<Y;ee++){let se=xe[ee*3]+q,re=xe[ee*3+1]+q,ie=xe[ee*3+2]+q;w[k+ee*3]=se,w[k+ee*3+1]=K.flip?ie:re,w[k+ee*3+2]=K.flip?re:ie}v.set(K.triMaterial,W),_.fill(K.id,W,W+Y),g&&(K.uvs?g.set(K.uvs,q*2):g.fill(0,q*2,(q+X)*2)),x&&(K.colors?x.set(K.colors,q*4):x.fill(1,q*4,(q+X)*4))}y.fill(0,Ce,Ce+X*3);let ke=W*3;for(let k=0;k<Y;k++){let ee=w[ke+k*3],se=w[ke+k*3+1],re=w[ke+k*3+2],ie=ee*3,le=se*3,fe=re*3,me=p[le]-p[ie],J=p[le+1]-p[ie+1],ae=p[le+2]-p[ie+2],V=p[fe]-p[ie],te=p[fe+1]-p[ie+1],ue=p[fe+2]-p[ie+2],we=J*ue-ae*te,ye=ae*V-me*ue,be=me*te-J*V,Re=(he[ee-q]+q)*3,ve=(he[se-q]+q)*3,Se=(he[re-q]+q)*3;y[Re]+=we,y[Re+1]+=ye,y[Re+2]+=be,y[ve]+=we,y[ve+1]+=ye,y[ve+2]+=be,y[Se]+=we,y[Se+1]+=ye,y[Se+2]+=be}for(let k=0,ee=Ce;k<X;k++,ee+=3){let se=(he[k]+q)*3,re=y[se],ie=y[se+1],le=y[se+2],fe=Math.sqrt(re*re+ie*ie+le*le);fe>0?(m[ee]=re/fe,m[ee+1]=ie/fe,m[ee+2]=le/fe):(m[ee]=0,m[ee+1]=1,m[ee+2]=0)}q+=X,W+=Y}return(H||b.vertexCount!==q)&&(b.positions=p.subarray(0,q*3),b.normals=m.subarray(0,q*3),b.uvs=g?g.subarray(0,q*2):null,b.colors=x?x.subarray(0,q*4):null,b.indices=w.subarray(0,W*3),b.triMaterial=v.subarray(0,W),b.triObject=_.subarray(0,W),b.vertexCount=q,b.triangleCount=W),b}function z(F,H,q={}){D(F,H||0,!!q.lockRoot);let W=O();return N(),W}let Z=16,j=new Float64Array(Z),$=new Float64Array(Z);for(let F=0;F<Z;F++){let H=F*Math.PI/Z;j[F]=Math.round(Math.cos(H)*1e9)/1e9,$[F]=-Math.round(Math.sin(H)*1e9)/1e9}function G(F={}){let H=F.clips||[],q=Math.max(1,Math.floor(F.samples||1)),W=[1/0,1/0,1/0],K=[-1/0,-1/0,-1/0],ne=new Array(Z).fill(1/0),X=new Array(Z).fill(-1/0),Y=typeof F.pitch=="number",xe=Y?F.pitch*Math.PI/180:0,he=Math.sin(xe),_e=Math.cos(xe),Ce=new Array(Z*2).fill(1/0),ke=new Array(Z*2).fill(-1/0),k=se=>{let re=se.positions;for(let ie=0,le=se.vertexCount*3;ie<le;ie+=3){let fe=re[ie],me=re[ie+1],J=re[ie+2];fe<W[0]&&(W[0]=fe),fe>K[0]&&(K[0]=fe),me<W[1]&&(W[1]=me),me>K[1]&&(K[1]=me),J<W[2]&&(W[2]=J),J>K[2]&&(K[2]=J);for(let ae=1;ae<Z;ae++){if(ae===8)continue;let V=fe*j[ae]+J*$[ae];V<ne[ae]&&(ne[ae]=V),V>X[ae]&&(X[ae]=V)}if(Y){let ae=_e*me;for(let V=0;V<Z;V++){let te=he*(J*j[V]-fe*$[V]),ue=ae-te,we=ae+te;ue<Ce[V]&&(Ce[V]=ue),ue>ke[V]&&(ke[V]=ue),we<Ce[V+Z]&&(Ce[V+Z]=we),we>ke[V+Z]&&(ke[V+Z]=we)}}}};if(H.length===0)k(z(null,0,F));else for(let se of H){let re=E.get(se);if(!re)throw new Error(`Unknown animation clip "${se}".`);for(let ie=0;ie<q;ie++){let le=q===1?0:re.clip.duration*ie/(q-1);k(z(se,le,F))}}if(W[0]===1/0)return{min:[0,0,0],max:[0,0,0]};ne[0]=W[0],X[0]=K[0],ne[8]=-K[2],X[8]=-W[2];let ee={step:180/Z,min:ne,max:X};return Y&&(ee.pitch=F.pitch,ee.vMin=Ce,ee.vMax=ke),{min:W,max:K,extents:ee}}let B=l.map(F=>({id:F.id,name:F.name,vertices:F.vertexCount,triangles:F.triangleCount,skinned:F.skinned,get visible(){return!F.hidden&&bp(F.mesh,t)}}));return{clips:L,materials:i,stats:{vertices:c,triangles:u,meshes:l.length,skinned:h},meshes:B,warnings:n,setMeshVisible(F,H){let q=l[F];if(!q)throw new Error(`Unknown mesh id ${F}`);q.hidden=!H},bounds:G,sample:z,dispose(){T.stopAllAction(),T.uncacheRoot(t)}}}oe();function R(s,e,...t){let n=document.createElement(s);if(e)for(let i of Object.keys(e)){let r=e[i];r==null||r===!1||(i==="class"?n.className=r:i==="dataset"?Object.assign(n.dataset,r):i==="style"&&typeof r=="object"?Object.assign(n.style,r):i.startsWith("on")&&typeof r=="function"?n.addEventListener(i.slice(2),r):i==="text"?n.textContent=r:i==="checked"||i==="value"||i==="disabled"||i==="hidden"||i==="selected"||i==="open"?n[i]=r:n.setAttribute(i,r===!0?"":String(r)))}return Ap(n,t),n}function Ap(s,e){for(let t of e)t==null||t===!1||(Array.isArray(t)?Ap(s,t):s.append(t instanceof Node?t:document.createTextNode(String(t))))}var de=(s,e=document)=>e.querySelector(s),vn=(s,e=document)=>Array.from(e.querySelectorAll(s));function tt(s){for(;s.firstChild;)s.removeChild(s.firstChild);return s}var Sp=0;function gt(s="sl"){return Sp+=1,`${s}-${Sp}`}function Bu(s,e){let t=0,n=(...i)=>{clearTimeout(t),t=setTimeout(()=>s(...i),e)};return n.cancel=()=>clearTimeout(t),n}function Pa(s){return s<1024?`${s} B`:s<1024*1024?`${(s/1024).toFixed(s<10240?1:0)} KB`:`${(s/1048576).toFixed(1)} MB`}function La(s){return String(s).replace(/\B(?=(\d{3})+(?!\d))/g,",")}function Ve(s,e="info",t){let n=de("#toasts"),i=R("div",{class:`sl-toast${e==="info"?"":` sl-toast--${e}`}`},R("span",{class:"sl-toast__text"},s),R("button",{class:"toastx",type:"button","aria-label":"Dismiss",onclick:()=>i.remove()},"\xD7"));for(n.append(i);n.children.length>4;)n.firstChild.remove();return setTimeout(()=>i.remove(),t||(e==="danger"?12e3:e==="warn"?8e3:4e3)),i}function ku({title:s,body:e,wide:t=!1,actions:n=[]}){let i=gt("dlg"),r=R("dialog",{class:`dlg${t?" dlg--wide":""}`,"aria-labelledby":i}),o=()=>r.close();return r.append(R("div",{class:"dlg__head"},R("h2",{class:"dlg__title",id:i},s),R("button",{class:"sl-btn sl-btn--ghost sl-btn--icon",type:"button","aria-label":"Close",onclick:o},"\xD7")),R("div",{class:"dlg__body"},e),R("div",{class:"dlg__foot"},n,R("button",{class:"sl-btn",type:"button",onclick:o},"Close"))),r.addEventListener("click",a=>{a.target===r&&o()}),r.addEventListener("close",()=>r.remove()),document.body.append(r),r.showModal(),r}function Ep(){let s=de("#tooltip"),e=null,t=0,n=()=>{clearTimeout(t),e=null,s.hidden=!0},i=o=>{let a=o.getAttribute("data-help");if(!a)return;s.textContent=a,s.hidden=!1;let l=o.getBoundingClientRect(),c=s.getBoundingClientRect(),u=l.left+l.width/2-c.width/2;u=Math.max(8,Math.min(u,window.innerWidth-c.width-8));let h=l.top-c.height-8;h<8&&(h=l.bottom+8),s.style.left=`${Math.round(u)}px`,s.style.top=`${Math.round(h)}px`},r=(o,a)=>{let l=o.target instanceof Element?o.target.closest("[data-help]"):null;l!==e&&(n(),l&&(e=l,t=setTimeout(()=>e===l&&i(l),a)))};document.addEventListener("pointerover",o=>{o.pointerType!=="touch"&&r(o,350)}),document.addEventListener("focusin",o=>{o.target instanceof Element&&o.target.matches(":focus-visible")&&r(o,100)}),document.addEventListener("focusout",n),document.addEventListener("pointerdown",n),document.addEventListener("keydown",o=>o.key==="Escape"&&n()),window.addEventListener("scroll",n,!0)}function Da(s,e){return URL.createObjectURL(new Blob([s],{type:e||"application/octet-stream"}))}function Ua(s,e,t){let n=Da(t,e),i=R("a",{href:n,download:s,style:{display:"none"}});document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4)}async function mi(s){let e=Array.from(s);return Promise.all(e.map(async t=>({name:t.name,data:new Uint8Array(await t.arrayBuffer())})))}function N_(s){return new Promise((e,t)=>s.readEntries(e,t))}async function Tp(s,e){if(s.isFile)e.push(await new Promise((t,n)=>s.file(t,n)));else if(s.isDirectory){let t=s.createReader();for(;;){let n=await N_(t);if(n.length===0)break;for(let i of n)await Tp(i,e)}}}async function Cp(s){let t=(s.items?Array.from(s.items):[]).map(n=>n.kind==="file"&&n.webkitGetAsEntry?n.webkitGetAsEntry():null);if(t.some(n=>n&&n.isDirectory)){let n=[];for(let i of t)i&&await Tp(i,n);return n}return Array.from(s.files||[])}function zi(s){let e=s.lastIndexOf(".");return e<0?"":s.slice(e+1).toLowerCase()}function $s(s){let e=s.split(/[\\/]/).pop(),t=e.lastIndexOf(".");return t>0?e.slice(0,t):e}function Vr(s,e="sprite"){return String(s).replace(/[^A-Za-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64)||e}function Rp(){return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}oe();var Ip=Te;function O_(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function B_(s){let e=typeof window<"u"?window.__SPRITELATHE_SAMPLES__:null;return e&&typeof e[s]=="string"?e[s]:null}function zu(){let s=typeof window<"u"?window.__SPRITELATHE_SAMPLES__:null;return s?Ip.filter(e=>typeof s[e.file]=="string"):Ip}async function Pp(s){let e=B_(s.file);if(e)return{name:s.file,data:O_(e)};let t;try{t=await fetch(`samples/${s.file}`)}catch{throw new Error(`The sample "${s.name}" could not be fetched. Open your own model instead.`)}if(!t.ok)throw new Error(`The sample "${s.name}" is missing (HTTP ${t.status}).`);return{name:s.file,data:new Uint8Array(await t.arrayBuffer())}}oe();var k_=14,z_=96*1024*1024,V_=6;function Lp(s){let{canvas:e,cells:t,wrap:n,viewport:i}=s,r=e.getContext("2d",{willReadFrequently:!0}),o={adapter:null,config:null,prepared:null,cache:new Map,cacheBytes:0,view:"single",direction:0,clip:0,playing:!0,frame:0,clock:0,lastTick:0,zoom:0,appliedZoom:1,dirty:!0,visible:!0,suspended:!1,pending:!1,revision:0,cols:1,layoutKey:""},a=0,l=0,c=0;function u(){o.cache.clear(),o.cacheBytes=0}function h(_,y){let A=_.frame.width*_.frame.height,b=Math.max(2,Math.min(24,Math.round(24*4096*2/A)));return y?Math.min(V_,b):b}function f(_){if(!(!o.adapter||!o.config)){if(o.suspended){o.pending=!0;return}try{o.prepared=ur(o.adapter,o.config,{maxFrames:h(o.config,_)}),u();let y=o.prepared.plan;o.direction>=y.directions.length&&(o.direction=0),o.clip>=y.clips.length&&(o.clip=0),o.dirty=!0,o.revision+=1,s.onPrepared(o.prepared,null)}catch(y){o.prepared=null,s.onPrepared(null,y)}w()}}function d(_){if(clearTimeout(a),clearTimeout(l),o.suspended){o.pending=!0;return}if(_){f(!1);return}a=setTimeout(()=>requestAnimationFrame(()=>f(!0)),40),l=setTimeout(()=>requestAnimationFrame(()=>f(!1)),420)}function p(_,y){let A=_*4096+y,b=o.cache.get(A);if(b)return b;let E=o.prepared.plan.clips[o.clip],L=ys(o.adapter,o.config,{clip:o.clip,time:E.times[y],direction:_,prepared:o.prepared});return b=new ImageData(new Uint8ClampedArray(L.rgba),L.width,L.height),o.cacheBytes+b.data.length>z_&&u(),o.cache.set(A,b),o.cacheBytes+=b.data.length,b}function m(){let _=o.prepared.plan,y=_.frameWidth,A=_.frameHeight,b=o.view==="all"?_.directions.length:1,T=Math.max(40,i.clientWidth-24),E=Math.max(40,i.clientHeight-24),L={cols:1,zoom:0};for(let N=1;N<=b;N++){let O=Math.ceil(b/N),z=Math.min(T/(N*y),E/(O*A)),Z=N*O-b,j=z-Z*.001;j>L.zoom+1e-9&&(L={cols:N,zoom:j})}let P=L.cols,M=Math.ceil(b/P),C=Math.min(T/(P*y),E/(M*A)),D=C>=1?Math.floor(C):Math.max(.25,Math.floor(C*4)/4),S=o.zoom>0?o.zoom:D,I=`${o.view}|${y}|${A}|${b}|${P}|${S}`;if(o.cols=P,o.appliedZoom=S,I!==o.layoutKey){if(o.layoutKey=I,e.width=P*y,e.height=M*A,e.style.width=`${P*y*S}px`,e.style.height=`${M*A*S}px`,n.style.setProperty("--sl-checker-size",`${Math.max(4,S*4)}px`),t.hidden=o.view!=="all",t.textContent="",o.view==="all"){t.style.gridTemplateColumns=`repeat(${P}, ${y*S}px)`,t.style.gridAutoRows=`${A*S}px`;for(let N of _.directions){let O=document.createElement("button");O.type="button",O.className="stage__cell",O.setAttribute("aria-label",`Show direction ${N.name}`);let z=document.createElement("span");z.textContent=N.name,O.append(z),O.addEventListener("click",()=>s.onSelectDirection(N.index)),t.append(O)}}o.dirty=!0}}function g(_){let y=o.prepared.plan,A=y.clips[o.clip];if(o.playing&&A.frameCount>1){o.lastTick&&(o.clock+=Math.min(.25,(_-o.lastTick)/1e3));let P=Math.floor(o.clock*A.fps)%A.frameCount;P!==o.frame&&(o.frame=P,o.dirty=!0)}if(o.lastTick=_,o.frame>=A.frameCount&&(o.frame=0),m(),!o.dirty)return;let b=y.frameWidth,T=y.frameHeight,E=performance.now(),L=!0;if(o.view==="all"){let P=y.directions.map(M=>M.index);P.sort((M,C)=>M===o.direction?-1:C===o.direction?1:M-C);for(let M of P){let C=M*4096+o.frame;if(!o.cache.has(C)&&performance.now()-E>k_){L=!1;continue}r.putImageData(p(M,o.frame),M%o.cols*b,Math.floor(M/o.cols)*T)}}else r.putImageData(p(o.direction,o.frame),0,0);o.dirty=!L,e.dataset.rev=String(o.revision),e.dataset.frame=String(o.frame),s.onFrame({frame:o.frame,frameCount:A.frameCount,direction:o.direction})}function x(_){if(c=0,!o.prepared||!o.visible||o.suspended)return;try{g(_)}catch(A){o.prepared=null,s.onPrepared(null,A);return}let y=o.prepared.plan.clips[o.clip];(o.dirty||o.playing&&y.frameCount>1)&&w()}function w(){c||(c=requestAnimationFrame(x))}function v(){o.dirty=!0,o.layoutKey="",w()}return typeof ResizeObserver=="function"&&new ResizeObserver(v).observe(i),window.addEventListener("resize",v),{state:o,setModel(_){o.adapter=_,o.prepared=null,o.direction=0,o.clip=0,o.frame=0,o.clock=0,u()},setConfig(_,y){o.config=_,d(y||!o.prepared)},refresh(){d(!0)},suspend(_){o.suspended=_,!_&&(o.lastTick=0,o.pending?(o.pending=!1,f(!1)):v())},setView(_){o.view=_,v()},setVisible(_){o.visible=_,_&&(o.lastTick=0,v())},setDirection(_){if(!o.prepared)return;let y=o.prepared.plan.directions.length;o.direction=(_%y+y)%y,v()},setClip(_){!o.prepared||!o.prepared.plan.clips[_]||(o.clip=_,o.frame=0,o.clock=0,u(),v())},setPlaying(_){o.playing=_,o.lastTick=0,_||(o.clock=o.prepared?o.frame/o.prepared.plan.clips[o.clip].fps:0),w()},stepFrame(_){if(!o.prepared)return;let y=o.prepared.plan.clips[o.clip];o.frame=((o.frame+_)%y.frameCount+y.frameCount)%y.frameCount,o.clock=o.frame/y.fps,v()},zoomBy(_){_===0?o.zoom=0:o.zoom=Math.max(1,Math.min(32,Math.round(o.appliedZoom)+_)),v()},currentTime(){if(!o.prepared)return 0;let _=o.prepared.plan.clips[o.clip];return _.times[Math.min(o.frame,_.frameCount-1)]||0}}}oe();var H_=["frame","camera","animation"],Dp="spritelathe.groups.v1";function G_(){try{let s=JSON.parse(localStorage.getItem(Dp));if(Array.isArray(s))return s}catch{}return H_}function Vu(s,e){let t=e>=1?0:e>=.1?1:e>=.01?2:3,n=Number(s).toFixed(t);return t?n.replace(/\.?0+$/,""):n}function Up(s){let{root:e,tier:t}=s,n=[],i=null,r=null,o=new Set(G_()),a=M=>s.getConfig()[M.group][M.key];function l(M,C){return R("button",{class:"sl-badge sl-badge--pro probadge",type:"button","data-pro":M,"data-help":C||"Part of the Pro version. Click to see what Pro adds.","aria-label":`Pro${C?`: ${C}`:""}. What the Pro version adds`,onclick:D=>{D.preventDefault(),D.stopPropagation(),s.locked(M)}},"Pro")}function c(M,C,D){let S=gt("help"),I=R("p",{class:"sl-help row__helptext",id:S,hidden:!0},M.help),N=R("button",{class:"row__helpbtn",type:"button","aria-label":`About ${M.label}`,"aria-expanded":"false","aria-controls":S,onclick:()=>{I.hidden=!I.hidden,N.setAttribute("aria-expanded",String(!I.hidden))}},"?");return R("div",{class:`row row--${M.type}`,"data-path":M.path},R("div",{class:"row__label"},R("label",{for:C.id,"data-help":M.help},M.label),N,D),R("div",{class:"row__control"},C.node),I)}function u(M){let C=M.tiers[t],D=C&&C.max!==void 0?C.max:M.max,S=gt("opt"),I=R("input",{class:"sl-range",type:"range",min:M.min,max:D,step:M.step,"aria-label":M.label,tabindex:"-1"}),N=R("input",{class:"sl-input sl-input--num",type:"number",id:S,min:M.min,max:D,step:M.step,inputmode:M.type==="int"?"numeric":"decimal"}),O=$=>I.style.setProperty("--sl-fill",`${($-M.min)/(D-M.min)*100}%`),z=$=>{let G=Number($);$===""||G!==G||s.change(M.path,M.type==="int"?Math.round(G):G)};I.addEventListener("input",()=>{N.value=Vu(I.value,M.step),O(Number(I.value)),z(I.value)}),N.addEventListener("input",()=>z(N.value));let Z=()=>{N.value=Vu(a(M),M.step)};N.addEventListener("change",Z),N.addEventListener("blur",Z),n.push(()=>{let $=a(M);I.value=String($),O($),document.activeElement!==N&&(N.value=Vu($,M.step))});let j=C&&C.max!==void 0?l(M.path,`Free: up to ${D}. Pro: up to ${M.max}.`):null;return c(M,{id:S,node:[I,N]},j)}function h(M){let C=M.tiers[t],D=C&&C.fixed!==void 0,S=gt("opt"),I=R("input",{class:"sl-switch",type:"checkbox",id:S,role:"switch"});D?(I.setAttribute("aria-disabled","true"),I.addEventListener("click",O=>{O.preventDefault(),s.locked(M.path)})):I.addEventListener("change",()=>s.change(M.path,I.checked)),n.push(()=>{I.checked=!!a(M)});let N=c(M,{id:S,node:I},D?l(M.path):null);return D&&N.classList.add("row--locked"),N}function f(M){let C=M.tiers[t];if(C&&C.values)return d(M,C.values);let D=C&&C.fixed!==void 0,S=gt("opt"),I=R("select",{class:"sl-select",id:S},M.values.map(O=>R("option",{value:String(O.value)},O.label)));D?I.addEventListener("change",()=>{I.value=String(a(M)),s.locked(M.path)}):I.addEventListener("change",()=>{let O=M.values.find(z=>String(z.value)===I.value);s.change(M.path,O.value)}),n.push(()=>{I.value=String(a(M))});let N=c(M,{id:S,node:I},D?l(M.path):null);return D&&N.classList.add("row--locked"),N}function d(M,C){let D=gt("opt"),S=M.values.map(N=>{let O=C&&C.indexOf(N.value)<0,z=R("button",{class:`sl-seg__item${O?" is-locked":""}`,type:"button","data-value":String(N.value),"aria-pressed":"false",title:N.label,"aria-label":O?`${N.label} (Pro)`:N.label,onclick:()=>O?s.locked(M.path):s.change(M.path,N.value)},String(N.value),O?R("span",{class:"lock","aria-hidden":"true"},"Pro"):null);return O&&(z.dataset.locked="true"),z}),I=R("div",{class:"sl-seg seg--fill",id:D,role:"group","aria-label":M.label},S);return n.push(()=>{let N=String(a(M));for(let O of S)O.setAttribute("aria-pressed",String(O.dataset.value===N))}),c(M,{id:D,node:I})}function p(M){let C=gt("opt"),D=M.keywords[0]||null,S=/^#/.test(M.default)?M.default:"#1a1c2c",I=R("input",{class:"colorpick",type:"color",id:C}),N=R("span",{class:"sl-mono colorhex"});I.addEventListener("input",()=>{S=I.value,s.change(M.path,I.value)});let O=null,z=[I,N];return D&&(O=R("input",{type:"checkbox"}),O.addEventListener("change",()=>s.change(M.path,O.checked?D:S)),z.unshift(R("label",{class:"sl-check colorauto"},O,D==="auto"?"Auto":"Transparent"))),n.push(()=>{let Z=a(M),j=D!==null&&Z===D;O&&(O.checked=j),j||(S=Z),I.value=S,I.disabled=j,N.textContent=j?"":Z}),c(M,{id:C,node:R("div",{class:"colorctl"},z)})}function m(M){let C=gt("opt"),D=R("input",{class:"sl-input",type:"text",id:C,maxlength:M.maxLength,spellcheck:"false",autocomplete:"off"});return D.addEventListener("input",()=>s.change(M.path,D.value)),n.push(()=>{document.activeElement!==D&&(D.value=a(M))}),c(M,{id:C,node:D})}function g(M){let C=gt("opt"),D=Object.keys(ir).map(I=>{let N=ir[I].label,O=N.indexOf(" (");return R("button",{class:"campreset",type:"button","data-preset":I,"aria-pressed":"false",onclick:()=>s.cameraPreset(I)},R("strong",null,O>0?N.slice(0,O):N),O>0?R("span",null,N.slice(O+2,-1)):null)});n.push(()=>{let I=a(M);for(let N of D)N.setAttribute("aria-pressed",String(N.dataset.preset===I))});let S=c(M,{id:C,node:R("div",{class:"campresets",id:C,role:"group","aria-label":M.label},D)});return S.classList.add("row--stack"),S}function x(M){let C=gt("opt");r=R("div",{class:"clips",id:C,role:"group","aria-label":"Animation clips"});let D=t==="free",S=c(M,{id:C,node:r},D?l("animation.maxClips","Free: one clip per sheet. Pro: all clips in one export."):null);return S.classList.add("row--stack"),n.push(()=>{let I=s.getConfig(),N=I.animation.clips;r.classList.toggle("is-off",I.animation.static);for(let O of r.querySelectorAll("input"))O.checked=N.length===0?!D||O.dataset.index==="0":N.indexOf(O.value)>=0}),S}function w(){if(!r)return;tt(r);let M=i?i.clips:[];if(M.length===0){r.append(R("p",{class:"sl-help"},i?"This model has no animation. It is rendered as a turntable: one frame per direction.":"Open a model to see its clips."));return}let C=t==="free",D=gt("clip"),S=R("div",{class:"clips__list"});M.forEach((I,N)=>{let O=R("input",{type:C?"radio":"checkbox",name:D,value:I.name,"data-index":String(N)});O.addEventListener("change",()=>{if(C){s.change("animation.clips",[I.name]);return}let z=Array.from(S.querySelectorAll("input")).filter(Z=>Z.checked).map(Z=>Z.value);if(z.length===0){O.checked=!0,Ve('At least one clip stays selected. Use "Ignore animation" for a turntable.',"info");return}s.change("animation.clips",z)}),S.append(R("label",{class:"clip"},O,R("span",{class:"clip__name"},I.name),R("span",{class:"clip__time sl-mono"},`${I.duration.toFixed(2)} s`)))}),r.append(S),!C&&M.length>1?r.append(R("div",{class:"clips__tools"},R("button",{class:"sl-btn sl-btn--sm",type:"button",onclick:()=>s.change("animation.clips",M.map(I=>I.name))},"Select all"),R("button",{class:"sl-btn sl-btn--sm",type:"button",onclick:()=>s.change("animation.clips",[M[0].name])},"Only the first"))):C&&M.length>1&&r.append(R("p",{class:"sl-help"},"The free version exports one clip per sheet."))}function v(M,C=64){let D=R("span",{class:"swatches","aria-hidden":"true"});for(let S of M.slice(0,C))D.append(R("i",{style:{background:S}}));return D}function _(M){let C=gt("opt"),D=bi.map(I=>R("button",{class:"palette",type:"button","data-palette":I.id,"aria-pressed":"false",title:I.author?`${I.name} by ${I.author}`:I.name,onclick:()=>s.patch({palette:{mode:"preset",preset:I.id}})},R("span",{class:"palette__name"},I.name,R("span",{class:"palette__count sl-mono"},String(I.colors.length))),v(I.colors)));n.push(()=>{let I=a(M);for(let N of D)N.setAttribute("aria-pressed",String(N.dataset.palette===I))});let S=c(M,{id:C,node:R("div",{class:"palettes",id:C,role:"group","aria-label":M.label},D)});return S.classList.add("row--stack"),S}function y(M,C){let D=En(M);if(D.length===0)throw new Error("No colours found.");s.patch({palette:{mode:"custom",custom:D}}),Ve(`${C}: ${D.length} colours loaded as the custom palette.`,"ok")}async function A(M){try{let[C]=await mi([M]);if(zi(C.name)==="png")y(fl(ms(C.data)),C.name);else{let D=go(new TextDecoder().decode(C.data),C.name);y(D.palette,D.name)}}catch(C){Ve(`${M.name} could not be read as a palette: ${String(C.message).replace(/^parsePalette:\s*/,"")}`,"danger")}}function b(M){let C=gt("opt"),D=R("div",{class:"custompal__strip"}),S=R("textarea",{class:"sl-textarea sl-mono",id:C,rows:3,spellcheck:"false",placeholder:"Paste colours: #1a1c2c, #5d275d ... or the text of a .hex, .gpl or .pal file"}),I=R("input",{class:"sl-sr-only",type:"file",accept:".hex,.gpl,.pal,.txt,.png,image/png,text/plain",tabindex:"-1","aria-label":"Import palette file",id:"palette-file"});I.addEventListener("change",()=>{I.files[0]&&A(I.files[0]),I.value=""});let N=()=>{try{let z=go(S.value,"Pasted palette");y(z.palette,"Pasted palette"),S.value=""}catch(z){Ve(`These colours could not be read: ${String(z.message).replace(/^parsePalette:\s*/,"")}`,"danger")}};n.push(()=>{let z=a(M);tt(D),z.length?D.append(v(z,256),R("span",{class:"sl-help"},`${z.length} colours`)):D.append(R("span",{class:"sl-help"},"No custom colours yet."))});let O=c(M,{id:C,node:R("div",{class:"custompal"},D,S,R("div",{class:"sl-cluster"},R("button",{class:"sl-btn sl-btn--sm",type:"button",onclick:N,id:"palette-use"},"Use pasted colours"),R("button",{class:"sl-btn sl-btn--sm",type:"button",onclick:()=>I.click()},"Import .hex / .gpl / .pal / PNG"),I))});return O.classList.add("row--stack"),O}function T(M){let C=gt("opt"),D=R("select",{class:"sl-select",id:C},M.values.map(S=>R("option",{value:S.value},S.label)));return D.addEventListener("change",()=>{let S=s.getConfig();if(D.value==="custom"&&S.palette.custom.length===0){let I=es(S.palette.preset);s.patch({palette:{mode:"custom",custom:I?I.colors.slice():["#000000","#ffffff"]}})}else s.change(M.path,D.value)}),n.push(()=>{D.value=a(M)}),c(M,{id:C,node:D})}let E={"camera.preset":g,"camera.directions":M=>d(M,(M.tiers[t]||{}).values||null),"animation.clips":x,"palette.mode":T,"palette.preset":_,"palette.custom":b},L={"palette.colors":M=>M.palette.mode==="auto","palette.preset":M=>M.palette.mode==="preset","palette.custom":M=>M.palette.mode==="custom","palette.dither":M=>M.palette.mode!=="none","palette.ditherStrength":M=>M.palette.mode!=="none"&&M.palette.dither!=="none","sheet.columns":M=>M.sheet.layout==="grid","export.gifScale":M=>M.export.gif,"export.gifBackground":M=>M.export.gif};function P(){tt(e),n.length=0;for(let M of co){let C=R("div",{class:"group__body"});for(let S of pn){if(S.group!==M.id)continue;let I=S.tiers[t];if(S.path==="animation.maxClips"&&I&&I.fixed!==void 0)continue;let N=E[S.path]||(S.type==="int"||S.type==="number"?u:S.type==="boolean"?h:S.type==="enum"?f:S.type==="color"?p:S.type==="string"?m:null);if(!N)continue;let O=N(S),z=L[S.path];z&&n.push(()=>{O.hidden=!z(s.getConfig())}),C.append(O)}let D=R("details",{class:"group","data-group":M.id,open:o.has(M.id)},R("summary",{class:"group__head"},R("span",{class:"group__name"},M.label),R("span",{class:"group__doc"},M.doc)),C);D.addEventListener("toggle",()=>{D.open?o.add(M.id):o.delete(M.id);try{localStorage.setItem(Dp,JSON.stringify(Array.from(o)))}catch{}}),e.append(D)}w()}return P(),{sync(){for(let M of n)M()},setModel(M){i=M,w()},importPalette:A}}oe();function Fp(){let s=new MessageChannel,e=null;s.port1.onmessage=()=>{let n=e;e=null,n&&n()};let t=performance.now();return()=>performance.now()-t<12?Promise.resolve():new Promise(n=>{e=()=>{t=performance.now(),n()},s.port2.postMessage(0)})}var W_={"image/png":"PNG","application/json":"JSON","image/gif":"GIF","application/zip":"ZIP","text/plain":"TXT"};function Np({scroll:s,canvas:e,empty:t,picker:n,select:i}){let r=e.getContext("2d",{willReadFrequently:!0}),o=[],a=null,l=0,c=1;function u(){let g=Math.min((s.clientWidth-24)/a.width,(s.clientHeight-24)/a.height);return g>=1?Math.floor(g):Math.max(.125,Math.floor(g*8)/8)}function h(){a&&(c=l>0?l:u(),e.style.width=`${Math.round(a.width*c)}px`,e.style.height=`${Math.round(a.height*c)}px`,s.style.setProperty("--sl-checker-size",`${Math.max(4,Math.round(c*4))}px`))}function f(g){a=o[g]||null,a&&(e.width=a.width,e.height=a.height,r.putImageData(new ImageData(new Uint8ClampedArray(a.rgba),a.width,a.height),0,0),e.setAttribute("aria-label",`Sprite sheet ${a.label}, ${a.width} by ${a.height} pixels`),h())}let d=null;s.addEventListener("pointerdown",g=>{g.pointerType==="touch"||g.button!==0||(d={x:g.clientX,y:g.clientY,left:s.scrollLeft,top:s.scrollTop},s.setPointerCapture(g.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",g=>{d&&(s.scrollLeft=d.left-(g.clientX-d.x),s.scrollTop=d.top-(g.clientY-d.y))});let p=()=>{d=null,s.classList.remove("is-dragging")};s.addEventListener("pointerup",p),s.addEventListener("pointercancel",p),s.addEventListener("wheel",g=>{!g.ctrlKey||!a||(g.preventDefault(),m.zoomBy(g.deltaY<0?1:-1))},{passive:!1}),i.addEventListener("change",()=>f(Number(i.value))),typeof ResizeObserver=="function"&&new ResizeObserver(()=>l===0&&h()).observe(s);let m={show(g){o=g,tt(i),g.forEach((x,w)=>i.append(R("option",{value:String(w)},`${x.label} (${x.width} x ${x.height})`))),n.dataset.count=String(g.length),t.hidden=g.length>0,s.hidden=g.length===0,l=0,f(0)},hasSheet:()=>o.length>0,count:()=>o.length,zoomBy(g){a&&(g===0?l=0:g>0?l=Math.min(32,c<1?1:Math.floor(c)+1):l=c<=1?Math.max(.125,c/2):Math.ceil(c)-1,h())},zoomLabel:()=>a?`${c>=1?c:c.toFixed(3).replace(/0+$/,"")}x`:"",refit:h};return s.hidden=!0,m}function Op(s){let e=de("#export-run"),t=de("#export-progress"),n=de("#export-progress-text"),i=de("#export-bar"),r=de("#export-result"),o=de("#btn-cancel"),a=!1,l=!1,c=[],u=null;o.addEventListener("click",()=>{l=!0,n.textContent="Cancelling"});function h(y,A){a=y,e.hidden=y,t.hidden=!y,document.body.classList.toggle("is-rendering",y),s.onBusy(y),y&&(i.value=0,n.textContent=A)}function f(){for(let y of c)URL.revokeObjectURL(y);c=[]}function d(y){let A=Da(y.data,y.mime);return c.push(A),R("li",{class:"file"},R("span",{class:"sl-badge file__kind"},W_[y.mime]||zi(y.name).toUpperCase()),R("span",{class:"file__name",title:y.name},y.name),R("span",{class:"file__size sl-mono"},Pa(y.data.length)),R("a",{class:"sl-btn sl-btn--sm file__get",href:A,download:y.name,"aria-label":`Download ${y.name}`},"Download"))}function p(y){f(),tt(r),r.hidden=!1;let A=`${y.plan.name}.zip`;u=R("p",{class:"export__stale",hidden:!0},"Settings changed since this render. Render again to update the files.");let b=y.plan;r.append(R("div",{class:"export__done"},R("strong",null,`${y.stats.frames} frames rendered`),R("span",{class:"sl-muted"},` \xB7 ${b.directions.length} direction${b.directions.length===1?"":"s"}, ${y.frameWidth} x ${y.frameHeight} px${y.stats.colors?`, ${y.stats.colors} colours`:""}`)),u,R("ul",{class:"files",id:"file-list"},y.files.map(d)),R("button",{class:"sl-btn sl-btn--outline sl-btn--block",type:"button",id:"btn-zip",onclick:()=>Ua(A,"application/zip",cr(y.files.map(E=>({name:E.name,data:E.data}))))},"Download all (.zip)"));let T=y.warnings.filter((E,L,P)=>P.indexOf(E)===L);T.length&&r.append(R("ul",{class:"notes notes--warn"},T.map(E=>R("li",null,E))))}async function m(){let y=s.getAdapter();if(a||!y)return;l=!1,h(!0,"Rendering");let A=performance.now();try{let b=await wo(y,s.getConfig(),{onProgress(E,L,P){i.max=L,i.value=E,n.textContent=P==="render"?`Rendering frame ${Math.min(E+1,L-2)} of ${L-2}`:P==="palette"?"Reducing colours":"Writing files"},shouldCancel:()=>l,yield:Fp()});b.elapsed=performance.now()-A,p(b);let T=[];for(let E of b.sheets)T.push({label:E.name,width:E.width,height:E.height,rgba:E.rgba});for(let E of b.normalSheets||[])T.push({label:`${E.name} (normal)`,width:E.width,height:E.height,rgba:E.rgba});for(let E of b.depthSheets||[])T.push({label:`${E.name} (depth)`,width:E.width,height:E.height,rgba:E.rgba});s.sheetView.show(T),s.onRendered(b)}catch(b){b&&(b.code==="CANCELLED"||b.name==="AbortError")?Ve("Render cancelled.","info"):Ve(`The sheet could not be rendered: ${b.message}`,"danger")}finally{h(!1)}}let g=de("#batch"),x=[];function w(){return x.filter(y=>Aa.indexOf(zi(y.name))>=0)}function v(){if(tt(g),g.hidden=!1,s.tier!=="pro"){g.append(R("div",{class:"batch batch--locked"},R("div",{class:"batch__head"},R("h3",{class:"pane__sub"},"Batch"),R("button",{class:"sl-badge sl-badge--pro probadge",type:"button","data-pro":"batch","aria-label":"Pro: what the Pro version adds",onclick:()=>s.onLocked("batch")},"Pro")),R("p",{class:"sl-help"},"Render many models with the same settings into one ZIP.")));return}let y=R("input",{class:"sl-sr-only",type:"file",multiple:!0,id:"batch-input",tabindex:"-1","aria-label":"Add models to the batch"});y.addEventListener("change",async()=>{let E=await mi(y.files);y.value="",s.addBatchFiles(E)});let A=w(),b=R("ul",{class:"batch__list",id:"batch-list"},A.map(E=>R("li",null,R("span",{class:"file__name",title:E.name},E.name),R("span",{class:"file__size sl-mono"},Pa(E.data.length)),R("button",{class:"sl-btn sl-btn--ghost sl-btn--sm",type:"button","aria-label":`Remove ${E.name}`,onclick:()=>{x=x.filter(L=>L!==E),v()}},"Remove")))),T=x.length-A.length;g.append(R("div",{class:"batch"},R("div",{class:"batch__head"},R("h3",{class:"pane__sub"},"Batch"),A.length?R("span",{class:"sl-badge"},`${A.length} model${A.length===1?"":"s"}`):null),R("p",{class:"sl-help"},"Render many models with the current settings into one ZIP with a folder per model. Every .glb, .gltf, .fbx or .obj file is one model; .bin, .mtl and texture files are shared. Clips are matched by name: a model without the selected clips renders all of its clips."),A.length?b:null,T>0?R("p",{class:"sl-help"},`${T} resource file${T===1?"":"s"} (buffers, textures) added.`):null,R("div",{class:"sl-cluster"},R("button",{class:"sl-btn sl-btn--sm",type:"button",id:"btn-batch-add",onclick:()=>y.click()},"Add models"),A.length?R("button",{class:"sl-btn sl-btn--sm sl-btn--ghost",type:"button",onclick:()=>{x=[],v()}},"Clear"):null,y),A.length?R("button",{class:"sl-btn sl-btn--outline sl-btn--block",type:"button",id:"btn-batch-run",onclick:_},`Render ${A.length} model${A.length===1?"":"s"} (.zip)`):null,R("div",{id:"batch-result"})))}async function _(){let y=w();if(a||y.length===0)return;let A=x.filter(D=>y.indexOf(D)<0),b=s.getConfig(),T=s.hiddenParts();l=!1,h(!0,"Batch: loading");let E=[],L=[],P=new Set,M=!1;try{for(let D=0;D<y.length;D++){let S=y[D],I=Vr($s(S.name),"model");for(let O=2;P.has(I.toLowerCase());O++)I=`${Vr($s(S.name),"model")}_${O}`;P.add(I.toLowerCase());let N=null;try{n.textContent=`Batch ${D+1} of ${y.length}: loading ${S.name}`,await new Promise(G=>setTimeout(G,0));let O=await Ra([S,...A],{main:S.name});N=Ia(O.object3d,O.clips);for(let G of N.meshes)T.indexOf(G.name)>=0&&N.setMeshVisible(G.id,!1);let z=N.clips.map(G=>G.name),Z=b.animation.clips.filter(G=>z.indexOf(G)>=0),j=JSON.parse(JSON.stringify(b));j.animation.clips=Z,j.export.name=I;let $=await wo(N,j,{onProgress(G,B){i.max=y.length,i.value=D+G/B,n.textContent=`Batch ${D+1} of ${y.length}: ${S.name}, frame ${Math.min(G+1,B-2)} of ${B-2}`},shouldCancel:()=>l,yield:Fp()});for(let G of $.files)E.push({name:`${I}/${G.name}`,data:G.data});L.push({name:S.name,ok:!0,text:`${$.stats.frames} frames, ${$.files.length} files`})}catch(O){if(O&&(O.code==="CANCELLED"||O.name==="AbortError")){M=!0;break}L.push({name:S.name,ok:!1,text:O.message})}finally{N&&N.dispose&&N.dispose()}}}finally{h(!1)}let C=tt(de("#batch-result"));if(M){Ve("Batch cancelled.","info");return}if(C.append(R("ul",{class:"notes"},L.map(D=>R("li",{class:D.ok?"is-ok":"is-bad"},R("strong",null,D.name),`: ${D.text}`)))),E.length){let D=cr(E),S=Da(D,"application/zip");c.push(S),C.append(R("a",{class:"sl-btn sl-btn--primary sl-btn--block",href:S,download:"spritelathe-batch.zip",id:"batch-download"},`Download batch ZIP (${Pa(D.length)})`)),Ve(`Batch finished: ${L.filter(I=>I.ok).length} of ${y.length} models rendered.`,"ok")}else Ve("The batch produced no files. See the list for the reason.","danger")}return s.addBatchFiles=y=>{let A=new Set(x.map(b=>b.name.toLowerCase()));for(let b of y)A.has(b.name.toLowerCase())&&(x=x.filter(T=>T.name.toLowerCase()!==b.name.toLowerCase())),x.push(b);v()},v(),{render:m,isRunning:()=>a,markStale(){u&&(u.hidden=!1)},addBatchFiles:s.addBatchFiles}}oe();function Hu(){let s=typeof window<"u"&&window.SPRITELATHE_SITE?window.SPRITELATHE_SITE:{};return{itchUrl:typeof s.itchUrl=="string"&&/^https?:\/\//i.test(s.itchUrl.trim())?s.itchUrl.trim():"",priceUsd:typeof s.priceUsd=="number"?s.priceUsd:null}}function kp(s="sl-btn sl-btn--primary"){let{itchUrl:e,priceUsd:t}=Hu();return e?R("a",{class:s,href:e,target:"_blank",rel:"noopener","data-pro-link":""},t?`Get Pro on itch.io (USD ${t}, one time)`:"Get Pro on itch.io"):R("span",{class:"prosoon","data-pro-soon":""},"Pro version: coming soon on itch.io")}var Bp={"frame.width":"Frames larger than 96 px are part of Pro.","frame.height":"Frames larger than 96 px are part of Pro.","camera.directions":"16 and 32 directions are part of Pro.","animation.maxClips":"Exporting several clips into one sheet is part of Pro.","render.normalMap":"Normal-map sheets are part of Pro.","render.depthMap":"Depth-map sheets are part of Pro.","export.framesZip":"Single frames as a ZIP are part of Pro.","export.asepriteJson":"Aseprite-style JSON (for Phaser and PixiJS loaders) is part of Pro.",batch:"Batch rendering of many models is part of Pro."};function Fa(s){let e=An.free,t=An.pro,n=R("div",{class:"prodlg"},s&&Bp[s]?R("p",{class:"prodlg__topic"},Bp[s]):null,R("p",null,"The free version is complete for single sprites and has no watermark. Pro adds:"),R("ul",{class:"prodlg__list"},R("li",null,`Frames up to ${t.maxFrameSize} px (free: ${e.maxFrameSize} px)`),R("li",null,`${t.directions.slice(-2).join(" and ")} directions (free: ${e.directions.join(", ")})`),R("li",null,"All animation clips in one export (free: one clip per sheet)"),R("li",null,"Batch mode: many models, same settings, one ZIP"),R("li",null,"Normal-map and depth-map sheets"),R("li",null,"Single frames as ZIP and Aseprite-style JSON"),R("li",null,"Command-line tool, MCP server and agent skill for automated pipelines"),R("li",null,"A single HTML file that works offline")),R("p",{class:"prodlg__cta"},kp()));return ku({title:"Spritelathe Pro",body:n})}function _n(s){return R("kbd",{class:"sl-kbd"},s)}function Hr(s,...e){return R("section",{class:"help__section"},R("h3",null,s),e)}function zp(s){let e=s||{frameWidth:64,frameHeight:64,columns:9,rows:8,fps:8,name:"sprite"},t=`${e.frameWidth} x ${e.frameHeight}`,n=R("div",{class:"help"},Hr("How it works",R("ol",null,R("li",null,R("strong",null,"Open a model. "),'Click "Open model" or drop files anywhere: GLB, glTF with its .bin and textures, FBX (add separate animation FBX files in the same drop), or OBJ with .mtl. GLB is the best-tested format. Nothing is uploaded; the model stays in this browser tab.'),R("li",null,R("strong",null,"Pick a look. "),"Choose a style, the camera, the number of directions and the clip. The preview shows the exact frames of the export. Hide spare weapons under Model > Parts."),R("li",null,R("strong",null,"Render the sheet. "),"Download the PNG, the JSON and the GIF one by one or as one ZIP.")),R("p",null,"The renderer runs on the CPU and uses no random numbers: the same model, settings and Spritelathe version give the same pixels each time. In our tests a Chromium browser and the command-line tool (Node.js) wrote identical files. Other browsers were not compared.")),Hr("Import the sheet into your engine",R("p",null,"The sheet is a uniform grid: one row per direction, one column per frame. With the current settings a cell is ",R("strong",{class:"sl-mono"},`${t} px`),`, the sheet has ${e.columns} column${e.columns===1?"":"s"} and ${e.rows} row${e.rows===1?"":"s"}, and plays at ${e.fps} frames per second. The JSON file lists every frame, clip and direction.`),R("h4",null,"Godot 4"),R("ol",null,R("li",null,"Copy the PNG into the project. In Project Settings > Rendering > Textures set Default Texture Filter to Nearest."),R("li",null,"Add an AnimatedSprite2D, create a SpriteFrames resource and open it."),R("li",null,`Choose "Add frames from sprite sheet", set Horizontal to ${e.columns} and Vertical to ${e.rows}, then select the frames of one row for each animation.`),R("li",null,`Set the animation speed to ${e.fps} FPS.`)),R("h4",null,"Unity"),R("ol",null,R("li",null,"Select the PNG. Texture Type: Sprite (2D and UI). Sprite Mode: Multiple. Filter Mode: Point (no filter). Compression: None."),R("li",null,`Open the Sprite Editor, Slice > Type: Grid By Cell Size, Pixel Size ${t}, then Slice and Apply.`),R("li",null,`Select the frames of one row and drag them into the scene to create an animation clip. Set its sample rate to ${e.fps}.`)),R("h4",null,"GameMaker"),R("ol",null,R("li",null,"Create a sprite, click Edit Image, then Image > Import Strip Image and choose the PNG."),R("li",null,`Set Frame Width ${e.frameWidth}, Frame Height ${e.frameHeight}, Frames per Row ${e.columns} and Number of Frames ${e.columns} for one direction. Use the vertical cell offset to pick the row.`),R("li",null,`Set the sprite speed to ${e.fps} frames per second. Repeat for each direction, or set Sheet layout to "Single row" to get one long strip.`)),R("h4",null,"Phaser 3"),R("pre",{class:"help__code"},["// game config: { pixelArt: true }",`this.load.spritesheet('${e.name}', '${e.name}.png', { frameWidth: ${e.frameWidth}, frameHeight: ${e.frameHeight} });`,"",`// row = direction index, ${e.columns} frames per row`,"this.anims.create({","  key: 'walk-0',",`  frames: this.anims.generateFrameNumbers('${e.name}', { start: 0 * ${e.columns}, end: 0 * ${e.columns} + ${e.columns-1} }),`,`  frameRate: ${e.fps}, repeat: -1`,"});"].join(`
`))),Hr("Keyboard",R("dl",{class:"help__keys"},R("dt",null,_n("Space")),R("dd",null,"Play or pause the preview"),R("dt",null,_n("\u2190")," ",_n("\u2192")),R("dd",null,"Previous or next direction"),R("dt",null,_n(",")," ",_n(".")),R("dd",null,"Previous or next frame (while paused)"),R("dt",null,_n("+")," ",_n("-")," ",_n("0")),R("dd",null,"Zoom in, zoom out, zoom to fit"),R("dt",null,_n("O")),R("dd",null,"Open model"),R("dt",null,_n("R")),R("dd",null,"Render sheet"))),Hr("Licence",R("p",null,"Sprites you render with Spritelathe are yours. You may use them in free and commercial games without credit, as far as the licence of your 3D model allows it. The app itself may not be resold or redistributed."),R("p",null,"Spritelathe 1.0.0, Free version. Built with three.js (MIT), fflate (MIT) and jpeg-js (BSD-3-Clause).")),Hr("Sample credits",R("p",null,"The sample models are in the public domain (CC0 1.0). Thank you to their authors:"),R("ul",null,R("li",null,"Knight, Mage, Skeleton warrior, Taxi, Building and Chest: KayKit packs by Kay Lousberg (Adventurers, Skeletons, City Builder Bits, Dungeon Remastered)"),R("li",null,'Robot: "RobotExpressive" by Tom\xE1s Laulh\xE9 (Quaternius), modified by Don McCurdy'))),Hr("Pro version",R("p",null,"Larger frames, 16 and 32 directions, all clips at once, batch mode, normal and depth maps, a command-line tool and an MCP server."),R("p",null,kp("sl-btn sl-btn--outline"))));return ku({title:"Help",body:n,wide:!0})}var an="free",$p="spritelathe.settings.v1",Ba=48,Q={config:Mi($n(),an).config,adapter:null,model:null,autoName:"sprite",ui:{bg:"checker",bgColor:"#5b6777",view:"single"},prepared:null,result:null,loading:!1};function X_(){try{let s=JSON.parse(localStorage.getItem($p));if(!s||typeof s!="object")return;s.config&&(Q.config=Mi(qn(s.config).config,an).config),s.ui&&typeof s.ui=="object"&&(["checker","dark","light","custom"].indexOf(s.ui.bg)>=0&&(Q.ui.bg=s.ui.bg),/^#[0-9a-f]{6}$/i.test(s.ui.bgColor||"")&&(Q.ui.bgColor=s.ui.bgColor),(s.ui.view==="all"||s.ui.view==="single")&&(Q.ui.view=s.ui.view)),typeof s.autoName=="string"&&(Q.autoName=s.autoName)}catch{}}var qu=Bu(()=>{try{localStorage.setItem($p,JSON.stringify({config:Q.config,ui:Q.ui,autoName:Q.autoName}))}catch{}},300);function $_(s,e){let t=s.clips.map(n=>n.name);if(e&&t.indexOf(e)>=0)return e;for(let n of[/walk/i,/run/i,/idle/i]){let i=t.find(r=>n.test(r));if(i)return i}return t[0]}function q_(s,e){if(!Q.adapter)return s;let t=Q.adapter.clips.map(i=>i.name);if(t.length===0)return s;let n=s.animation.clips.filter(i=>t.indexOf(i)>=0);return n.length===0&&(n=[$_(Q.adapter,e)]),An[an].maxClips===1&&(n=n.slice(0,1)),n.length===s.animation.clips.length&&n.every((i,r)=>i===s.animation.clips[r])?s:mn(s,{animation:{clips:n}})}function gi(s,e={}){let t=qn(s),n=Mi(q_(t.config,e.preferredClip),an);if(e.report){let i=t.issues.filter(r=>r.kind!=="clamped").map(r=>r.message);i.length&&Ve(`Some settings were not understood and were left at their defaults: ${i.slice(0,3).join(" ")}`,"warn");for(let r of n.limited.slice(0,4))Ve(r,"warn")}Q.config=n.config,qu(),za.sync(),Yp(),qe.setConfig(Q.config,!!e.immediate),xi.markStale(),Zu()}var Xu=de("#stage-view"),qp=de("#stage-info"),Hi=de("#dir-select"),Vi=de("#preview-clip"),Vp=de("#stage-busy"),$u="",Hp="";function Gi(s,e){Vp.hidden=!s,Vp.classList.toggle("is-error",!!e),de("#stage-busy-text").textContent=s||""}var qe=Lp({canvas:de("#preview-canvas"),cells:de("#preview-cells"),wrap:de("#preview-wrap"),viewport:Xu,onPrepared(s,e){if(Q.prepared=s,e){Gi(`The preview could not be rendered: ${e.message}`,!0);return}Q.loading||Gi("");let t=s.plan,n=t.directions.map(r=>r.name).join(",");n!==Hp&&(Hp=n,tt(Hi),t.directions.forEach(r=>Hi.append(R("option",{value:String(r.index)},`${r.name}  (${r.index+1}/${t.directions.length})`)))),Hi.value=String(qe.state.direction);let i=t.clips.map(r=>r.name).join(`
`);Vi.dataset.key!==i&&(Vi.dataset.key=i,tt(Vi),t.clips.forEach(r=>Vi.append(R("option",{value:String(r.index)},r.name)))),Vi.value=String(qe.state.clip),de("#clip-picker").hidden=t.clips.length<2||Q.ui.view==="sheet",Y_(t),document.body.dataset.ready="1"},onFrame(s){let e=Q.prepared.plan,t=e.directions[s.direction],n=Q.ui.view==="all"?`${e.directions.length} directions \xB7 frame ${s.frame+1}/${s.frameCount} \xB7 ${e.frameWidth}\xD7${e.frameHeight}`:`${t?t.name:""} \xB7 frame ${s.frame+1}/${s.frameCount} \xB7 ${e.frameWidth}\xD7${e.frameHeight}`;n!==$u&&Q.ui.view!=="sheet"&&($u=n,qp.textContent=n),Yu()},onSelectDirection(s){qe.setDirection(s),Hi.value=String(s),Zs("single")}}),qs=Np({scroll:de("#sheet-scroll"),canvas:de("#sheet-canvas"),empty:de("#sheet-empty"),picker:de("#sheet-picker"),select:de("#sheet-select")});function Y_(s){let e=s.frameCount/s.directions.length,t=s.sheets[0],n=s.sheets.length>1?` (+${s.sheets.length-1} more)`:"";tt(de("#export-plan")).append(R("span",null,`${s.directions.length} direction${s.directions.length===1?"":"s"} \xD7 ${e} frame${e===1?"":"s"} = `),R("strong",null,`${s.frameCount} frames`),R("br"),R("span",null,`Sheet ${t.width} \xD7 ${t.height} px${n}`))}function Yu(){let s=Q.ui.view==="sheet"?qs.zoomLabel():`${qe.state.appliedZoom}x`,e=de("#zoom-fit");e.textContent!==(s||"Fit")&&(e.textContent=s||"Fit")}function Zs(s){Q.ui.view=s;for(let t of vn("[data-view]"))t.setAttribute("aria-pressed",String(t.dataset.view===s));let e=s==="sheet";de("#preview-wrap").hidden=e,de("#sheet-view").hidden=!e,de("#btn-play").hidden=e,de(".ctl--dir").hidden=e||s==="all",de("#clip-picker").hidden=e||!Q.prepared||Q.prepared.plan.clips.length<2,de("#sheet-picker").hidden=!e||qs.count()<2,qe.setVisible(!e),e?(qs.refit(),$u="",qp.textContent=Q.result?`${Q.result.sheets[0].width}\xD7${Q.result.sheets[0].height} px \xB7 drag to pan`:""):(qe.setView(s),qu()),Yu()}function Na(s,e){Q.ui.bg=s,e&&(Q.ui.bgColor=e),Xu.dataset.bg=s,Xu.style.setProperty("--stage-custom",Q.ui.bgColor);for(let t of vn(".bgbtn[data-bg]"))t.tagName==="BUTTON"?t.setAttribute("aria-pressed",String(t.dataset.bg===s)):t.classList.toggle("is-active",s==="custom");de(".bgbtn--custom").style.setProperty("--swatch",Q.ui.bgColor),qu()}function Oa(s){qe.setPlaying(s);let e=de("#btn-play");e.setAttribute("aria-pressed",String(s)),e.setAttribute("aria-label",s?"Pause":"Play")}function Gr(s){Q.ui.view==="sheet"?qs.zoomBy(s):qe.zoomBy(s),Yu()}var Ys=new Map,ka="",Gu=0;function Z_(){let s=tt(de("#style-gallery"));for(let e of Object.keys(nr)){let t=nr[e],n=R("canvas",{class:"sl-pixelated style__thumb",width:Ba,height:Ba,"aria-hidden":"true"}),i=R("button",{class:"style",type:"button","data-style":e,"aria-pressed":"false","data-help":t.description,onclick:()=>gi(as(Q.config,e),{immediate:!0})},R("span",{class:"style__art sl-checker"},n),R("span",{class:"style__name"},t.label));Ys.set(e,{button:i,canvas:n}),s.append(i)}}function Yp(){let s=JSON.stringify(Q.config),e=null;for(let t of Ys.keys())e===null&&JSON.stringify(Mi(as(Q.config,t),an).config)===s&&(e=t);for(let[t,n]of Ys)n.button.setAttribute("aria-pressed",String(t===e))}function Zp(){return Q.adapter?Q.adapter.meshes.filter(s=>!s.visible).map(s=>s.name):[]}var Zu=Bu(()=>{if(!Q.adapter||!Q.prepared)return;let s=Q.prepared.plan.clips[qe.state.clip]||Q.prepared.plan.clips[0],e=Q.config,t=JSON.stringify([Q.model&&Q.model.name,e.camera,e.frame.zoom,e.animation.static,e.animation.lockRoot,s.name,Zp()]);if(t===ka)return;ka=t,Gu+=1;let n=Gu,i=Q.adapter,r=s.times[Math.floor(s.frameCount/3)]||0,o=Array.from(Ys.keys()),a=()=>{let l=o.shift();if(!(!l||n!==Gu||i!==Q.adapter)){if(xi.isRunning()){o.unshift(l),setTimeout(a,250);return}try{let c=as(Q.config,l);c=mn(c,{frame:{width:Ba,height:Ba,padding:1},animation:{clips:s.source?[s.source]:[],static:s.source===null}}),c=Mi(c,an).config;let u=ur(i,c,{maxFrames:2}),h=u.plan.directions.length>4?1:0,f=ys(i,c,{time:r,direction:h,prepared:u});Ys.get(l).canvas.getContext("2d",{willReadFrequently:!0}).putImageData(new ImageData(new Uint8ClampedArray(f.rgba),f.width,f.height),0,0)}catch{}setTimeout(a,0)}};a()},350);function j_(){let s=tt(de("#model-card")),e=tt(de("#model-summary")),t=Q.model;if(!t)return;let n=Q.adapter.stats,i=Q.adapter.clips.length;e.append(R("strong",{class:"topbar__file"},t.name),R("span",{class:"sl-muted sl-mono"},`${La(n.triangles)} tris \xB7 ${i} clip${i===1?"":"s"}`)),s.append(R("div",null,R("div",{class:"modelcard"},R("div",{class:"modelcard__name",title:t.name},t.name),R("dl",{class:"modelcard__stats sl-mono"},R("div",null,R("dt",null,"Triangles"),R("dd",null,La(n.triangles))),R("div",null,R("dt",null,"Meshes"),R("dd",null,String(n.meshes))),R("div",null,R("dt",null,"Clips"),R("dd",null,String(i))),R("div",null,R("dt",null,"Format"),R("dd",null,String(t.format||"").toUpperCase()||"-")))),t.warnings.length?R("ul",{class:"notes notes--warn",id:"model-warnings"},t.warnings.map(a=>R("li",null,a))):null,R("button",{class:"sl-drop modeldrop",type:"button",onclick:()=>de("#file-input").click()},R("strong",null,"Open model"),R("span",null,"or drop files anywhere"),R("span",{class:"sl-help"},"GLB \xB7 glTF + .bin + textures \xB7 FBX + animation FBX \xB7 OBJ + .mtl"))));let r=tt(de("#parts-list")),o=Q.adapter.meshes;for(let a of o){let l=R("input",{type:"checkbox",checked:a.visible,"data-mesh":String(a.id)});l.addEventListener("change",()=>{Q.adapter.setMeshVisible(a.id,l.checked),Gp()}),r.append(R("label",{class:"part"},l,R("span",{class:"part__name",title:a.name},a.name||`Mesh ${a.id+1}`),R("span",{class:"part__tris sl-mono"},La(a.triangles))))}o.length>1&&r.append(R("button",{class:"sl-btn sl-btn--sm sl-btn--ghost",type:"button",onclick:()=>{for(let a of o)Q.adapter.setMeshVisible(a.id,!0);for(let a of vn("input",r))a.checked=!0;Gp()}},"Show all parts"));for(let a of vn("#sample-list .sample"))a.setAttribute("aria-pressed",String(a.dataset.sample===t.sampleId))}function Gp(){Q.adapter.meshes.every(s=>!s.visible)&&Ve("Every part is hidden: the sprite will be empty.","warn"),qe.refresh(),xi.markStale(),Zu()}async function jp(s,e={}){if(!Q.loading){if(xi.isRunning()){Ve("A render is running. Wait for it to finish or cancel it, then open the model.","warn");return}Q.loading=!0,Gi(e.label||"Loading model"),await new Promise(t=>requestAnimationFrame(()=>setTimeout(t,0)));try{let t=await Ra(s),n=Ia(t.object3d,t.clips);if(n.stats.triangles===0)throw new Error(`${t.mainFile} contains no triangles to render.`);let i=Q.adapter;Q.adapter=n,Q.model={name:t.mainFile,format:t.format,sampleId:e.sampleId||null,warnings:t.warnings.concat(n.warnings).filter((o,a,l)=>l.indexOf(o)===a)},Q.result=null,ka="",qe.setModel(n),za.setModel(n),j_();let r=Q.config;(r.export.name===Q.autoName||r.export.name==="sprite")&&(Q.autoName=Vr($s(t.mainFile)),r=uo(r,"export.name",Q.autoName)),Q.loading=!1,gi(r,{immediate:!0,preferredClip:e.defaultClip}),i&&i.dispose&&i.dispose(),Q.model.warnings.length&&!e.quiet&&Ve(`${t.mainFile} loaded with ${Q.model.warnings.length} note${Q.model.warnings.length===1?"":"s"}. See the Model panel.`,"warn"),Q.ui.view==="sheet"&&Zs("single")}catch(t){Q.loading=!1,Gi(Q.adapter?"":`No model loaded. ${t.message}`,!Q.adapter),Ve(t&&t.message?t.message:"The model could not be loaded.","danger")}}}async function Kp(s,e){if(!(Q.loading||xi.isRunning())){Gi(`Loading ${s.name}`);try{let t=await Pp(s);await jp([t],{label:`Loading ${s.name}`,sampleId:s.id,defaultClip:s.defaultClip,quiet:e})}catch(t){Gi(Q.adapter?"":t.message,!Q.adapter),Ve(t.message,"danger")}}}function K_(){let s=tt(de("#sample-list"));for(let e of zu())s.append(R("button",{class:"sample",type:"button","data-sample":e.id,"aria-pressed":"false",onclick:()=>Kp(e)},R("span",{class:"sample__name"},e.name),R("span",{class:"sample__kind"},e.kind==="character"?"animated":"prop")))}async function Jp(s){try{let e=JSON.parse(new TextDecoder().decode(s.data)),t=e&&e.config&&e.frames?e.config:e;if(!t||typeof t!="object"||Array.isArray(t))throw new Error("it is not a settings object");let n=Object.keys($n());if(!Object.keys(t).some(i=>n.indexOf(i)>=0))throw new Error("it holds no Spritelathe settings");gi(t,{immediate:!0,report:!0}),Ve(`Settings loaded from ${s.name}.`,"ok")}catch(e){Ve(`${s.name} could not be read as settings: ${e.message}`,"danger")}}async function Wp(s){let e=Array.from(s);if(e.length===0)return;let t=e.map(r=>zi(r.name)),n=t.some(r=>["glb","gltf","fbx","obj"].indexOf(r)>=0);if(!n&&e.length===1&&["hex","gpl","pal"].indexOf(t[0])>=0){za.importPalette(e[0]);return}let i;try{i=await mi(e)}catch{Ve("The files could not be read. If you dropped a folder, try selecting the files instead.","danger");return}if(!n&&e.length===1&&t[0]==="json"){Jp(i[0]);return}jp(i)}var za=Up({root:de("#settings"),tier:an,getConfig:()=>Q.config,change:(s,e)=>gi(uo(Q.config,s,e)),patch:s=>gi(mn(Q.config,s),{immediate:!0}),cameraPreset:s=>gi(nl(Q.config,s),{immediate:!0}),locked:s=>Fa(s)}),xi=Op({tier:an,getAdapter:()=>Q.adapter,getConfig:()=>Q.config,hiddenParts:Zp,sheetView:qs,onLocked:s=>Fa(s),onBusy(s){qe.suspend(s),de("#parts-list").inert=s,de("#sample-list").inert=s},onRendered(s){Q.result=s,Zs("sheet"),Ve(`Sheet rendered: ${s.stats.frames} frames in ${(s.elapsed/1e3).toFixed(1)} s.`,"ok")}});function Xp(){!Q.adapter||xi.isRunning()||(Qp("export"),xi.render())}function Qp(s){de("#layout").dataset.tab=s;for(let e of vn(".tabs__tab"))e.setAttribute("aria-selected",String(e.dataset.tab===s))}function J_(){if(!Q.prepared)return null;let s=Q.prepared.plan,e=s.layout&&s.layout.sheets?s.layout.sheets[0]:null,t=e&&e.columns?e.columns:Math.round(s.sheets[0].width/s.frameWidth),n=e&&e.rows?e.rows:Math.round(s.sheets[0].height/s.frameHeight);return{frameWidth:s.frameWidth,frameHeight:s.frameHeight,columns:t,rows:n,fps:Q.config.animation.fps,name:s.name}}function Q_(){let s=de("#file-input");de("#btn-open").addEventListener("click",()=>s.click()),s.addEventListener("change",()=>{let a=Array.from(s.files);s.value="",Wp(a)}),de("#btn-help").addEventListener("click",()=>zp(J_()));let e=de("#btn-pro");an==="free"&&(e.hidden=!1,e.addEventListener("click",()=>Fa(null)));for(let a of vn("[data-view]"))a.addEventListener("click",()=>Zs(a.dataset.view));for(let a of vn('[data-action="render"]'))a.addEventListener("click",Xp);de("#zoom-in").addEventListener("click",()=>Gr(1)),de("#zoom-out").addEventListener("click",()=>Gr(-1)),de("#zoom-fit").addEventListener("click",()=>Gr(0)),de("#btn-play").addEventListener("click",()=>Oa(!qe.state.playing)),de("#dir-prev").addEventListener("click",()=>Wu(-1)),de("#dir-next").addEventListener("click",()=>Wu(1)),Hi.addEventListener("change",()=>qe.setDirection(Number(Hi.value))),Vi.addEventListener("change",()=>{qe.setClip(Number(Vi.value)),ka="",Zu()});for(let a of vn("button.bgbtn"))a.addEventListener("click",()=>Na(a.dataset.bg));let t=de("#bg-color");t.addEventListener("input",()=>Na("custom",t.value)),t.addEventListener("click",()=>Na("custom",t.value));for(let a of vn(".tabs__tab"))a.addEventListener("click",()=>Qp(a.dataset.tab));let n=de("#settings-input");de("#btn-save-settings").addEventListener("click",()=>{Ua(`${Vr(Q.config.export.name)}.spritelathe.json`,"application/json",new TextEncoder().encode(`${JSON.stringify(Q.config,null,2)}
`))}),de("#btn-load-settings").addEventListener("click",()=>n.click()),n.addEventListener("change",async()=>{let a=await mi(n.files);n.value="",a[0]&&Jp(a[0])}),de("#btn-reset").addEventListener("click",()=>{let a=Q.config,l=mn($n(),{animation:{clips:a.animation.clips},export:{name:a.export.name}});gi(l,{immediate:!0});let c=Ve("All settings are back to their defaults.","ok",8e3);c.querySelector(".sl-toast__text").after(R("button",{class:"sl-btn sl-btn--sm",type:"button",onclick:()=>{gi(a,{immediate:!0}),c.remove()}},"Undo"))});let i=de("#dropveil"),r=0,o=a=>a.dataTransfer&&Array.from(a.dataTransfer.types||[]).indexOf("Files")>=0;window.addEventListener("dragenter",a=>{o(a)&&(a.preventDefault(),r+=1,i.hidden=!1)}),window.addEventListener("dragover",a=>{o(a)&&(a.preventDefault(),a.dataTransfer.dropEffect="copy")}),window.addEventListener("dragleave",a=>{o(a)&&(r=Math.max(0,r-1),r===0&&(i.hidden=!0))}),window.addEventListener("drop",async a=>{if(!o(a))return;a.preventDefault(),r=0,i.hidden=!0;let l=an==="pro"&&a.target instanceof Element&&a.target.closest("#batch"),c=await Cp(a.dataTransfer);l?xi.addBatchFiles(await mi(c)):Wp(c)}),document.addEventListener("keydown",a=>{if(a.defaultPrevented||a.ctrlKey||a.metaKey||a.altKey||document.querySelector("dialog[open]"))return;let l=a.target instanceof Element?a.target:document.body,c=l.tagName;if(c==="INPUT"||c==="TEXTAREA"||c==="SELECT"||l.isContentEditable)return;let u=c==="BUTTON"||c==="A"||c==="SUMMARY";if(a.key===" "||a.code==="Space"){if(u)return;a.preventDefault(),Oa(!qe.state.playing)}else a.key==="ArrowLeft"||a.key==="ArrowRight"?(a.preventDefault(),Wu(a.key==="ArrowLeft"?-1:1)):a.key===","||a.key==="."?(qe.state.playing&&Oa(!1),qe.stepFrame(a.key===","?-1:1)):a.key==="+"||a.key==="="?Gr(1):a.key==="-"?Gr(-1):a.key==="0"?Gr(0):a.key==="o"||a.key==="O"?s.click():(a.key==="r"||a.key==="R")&&Xp()})}function Wu(s){!Q.prepared||Q.ui.view==="sheet"||(qe.setDirection(qe.state.direction+s),Hi.value=String(qe.state.direction))}function e1(){X_(),Ep(),Z_(),K_(),Q_(),za.sync(),Yp(),Na(Q.ui.bg),de("#bg-color").value=Q.ui.bgColor,Zs(Q.ui.view),Rp()&&Oa(!1),window.spritelathe={version:"1.0.0",tier:an,get config(){return JSON.parse(JSON.stringify(Q.config))},get plan(){return Q.prepared?Q.prepared.plan:null},get result(){return Q.result},site:Hu()};let s=zu(),e=s.find(t=>t.id==="knight")||s[0];e?Kp(e,!0):Gi("Open a model to start.",!1)}e1();})();
