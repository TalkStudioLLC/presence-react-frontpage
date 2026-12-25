import{ad as O,ae as v,af as b,ag as T,ah as k,ai as x,aj as z,ak as B,al as j,am as A,an as G,$ as U,ao as C,ap as q,aq as K,f as W}from"./firebase-D6wCW0xM.js";import{h as Pe,at as Se,av as $e,aB as Le,ar as Oe,az as ke,aA as ze,o as Be,aw as je,ax as Ge,ay as Ue,l as qe,as as Ke,au as We,w as Ye}from"./firebase-D6wCW0xM.js";import{m as Ne,l as He,h as Je,g as Qe,i as Xe,p as Ze,q as et,r as tt,b as at,f as nt,n as it,o as st,e as rt,c as ot,j as ct,d as lt,k as dt}from"./main-ChNIiHqo.js";import"./sell-CqFaRbtZ.js";import"./arrow-left-dT1WWc-i.js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y="analytics",Y="firebase_id",V="origin",N=60*1e3,H="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",I="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d=new O("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},f=new k("analytics","Analytics",J);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Q(e){if(!e.startsWith(I)){const t=f.create("invalid-gtag-resource",{gtagURL:e});return d.warn(t.message),""}return e}function P(e){return Promise.all(e.map(t=>t.catch(a=>a)))}function X(e,t){let a;return window.trustedTypes&&(a=window.trustedTypes.createPolicy(e,t)),a}function Z(e,t){const a=X("firebase-js-sdk-policy",{createScriptURL:Q}),i=document.createElement("script"),n=`${I}?l=${e}&id=${t}`;i.src=a?a?.createScriptURL(n):n,i.async=!0,document.head.appendChild(i)}function ee(e){let t=[];return Array.isArray(window[e])?t=window[e]:window[e]=t,t}async function te(e,t,a,i,n,s){const r=i[n];try{if(r)await t[r];else{const c=(await P(a)).find(l=>l.measurementId===n);c&&await t[c.appId]}}catch(o){d.error(o)}e("config",n,s)}async function ae(e,t,a,i,n){try{let s=[];if(n&&n.send_to){let r=n.send_to;Array.isArray(r)||(r=[r]);const o=await P(a);for(const c of r){const l=o.find(m=>m.measurementId===c),u=l&&t[l.appId];if(u)s.push(u);else{s=[];break}}}s.length===0&&(s=Object.values(t)),await Promise.all(s),e("event",i,n||{})}catch(s){d.error(s)}}function ne(e,t,a,i){async function n(s,...r){try{if(s==="event"){const[o,c]=r;await ae(e,t,a,o,c)}else if(s==="config"){const[o,c]=r;await te(e,t,a,i,o,c)}else if(s==="consent"){const[o,c]=r;e("consent",o,c)}else if(s==="get"){const[o,c,l]=r;e("get",o,c,l)}else if(s==="set"){const[o]=r;e("set",o)}else e(s,...r)}catch(o){d.error(o)}}return n}function ie(e,t,a,i,n){let s=function(...r){window[i].push(arguments)};return window[n]&&typeof window[n]=="function"&&(s=window[n]),window[n]=ne(s,e,t,a),{gtagCore:s,wrappedGtag:window[n]}}function se(e){const t=window.document.getElementsByTagName("script");for(const a of Object.values(t))if(a.src&&a.src.includes(I)&&a.src.includes(e))return a;return null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const re=30,oe=1e3;class ce{constructor(t={},a=oe){this.throttleMetadata=t,this.intervalMillis=a}getThrottleMetadata(t){return this.throttleMetadata[t]}setThrottleMetadata(t,a){this.throttleMetadata[t]=a}deleteThrottleMetadata(t){delete this.throttleMetadata[t]}}const S=new ce;function le(e){return new Headers({Accept:"application/json","x-goog-api-key":e})}async function de(e){var t;const{appId:a,apiKey:i}=e,n={method:"GET",headers:le(i)},s=H.replace("{app-id}",a),r=await fetch(s,n);if(r.status!==200&&r.status!==304){let o="";try{const c=await r.json();!((t=c.error)===null||t===void 0)&&t.message&&(o=c.error.message)}catch{}throw f.create("config-fetch-failed",{httpStatus:r.status,responseMessage:o})}return r.json()}async function fe(e,t=S,a){const{appId:i,apiKey:n,measurementId:s}=e.options;if(!i)throw f.create("no-app-id");if(!n){if(s)return{measurementId:s,appId:i};throw f.create("no-api-key")}const r=t.getThrottleMetadata(i)||{backoffCount:0,throttleEndTimeMillis:Date.now()},o=new me;return setTimeout(async()=>{o.abort()},N),$({appId:i,apiKey:n,measurementId:s},r,o,t)}async function $(e,{throttleEndTimeMillis:t,backoffCount:a},i,n=S){var s;const{appId:r,measurementId:o}=e;try{await ue(i,t)}catch(c){if(o)return d.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${o} provided in the "measurementId" field in the local Firebase config. [${c?.message}]`),{appId:r,measurementId:o};throw c}try{const c=await de(e);return n.deleteThrottleMetadata(r),c}catch(c){const l=c;if(!pe(l)){if(n.deleteThrottleMetadata(r),o)return d.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${o} provided in the "measurementId" field in the local Firebase config. [${l?.message}]`),{appId:r,measurementId:o};throw c}const u=Number((s=l?.customData)===null||s===void 0?void 0:s.httpStatus)===503?A(a,n.intervalMillis,re):A(a,n.intervalMillis),m={throttleEndTimeMillis:Date.now()+u,backoffCount:a+1};return n.setThrottleMetadata(r,m),d.debug(`Calling attemptFetch again in ${u} millis`),$(e,m,i,n)}}function ue(e,t){return new Promise((a,i)=>{const n=Math.max(t-Date.now(),0),s=setTimeout(a,n);e.addEventListener(()=>{clearTimeout(s),i(f.create("fetch-throttle",{throttleEndTimeMillis:t}))})})}function pe(e){if(!(e instanceof G)||!e.customData)return!1;const t=Number(e.customData.httpStatus);return t===429||t===500||t===503||t===504}class me{constructor(){this.listeners=[]}addEventListener(t){this.listeners.push(t)}abort(){this.listeners.forEach(t=>t())}}async function he(e,t,a,i,n){if(n&&n.global){e("event",a,i);return}else{const s=await t,r=Object.assign(Object.assign({},i),{send_to:s});e("event",a,r)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ge(){if(B())try{await j()}catch(e){return d.warn(f.create("indexeddb-unavailable",{errorInfo:e?.toString()}).message),!1}else return d.warn(f.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function ye(e,t,a,i,n,s,r){var o;const c=fe(e);c.then(p=>{a[p.measurementId]=p.appId,e.options.measurementId&&p.measurementId!==e.options.measurementId&&d.warn(`The measurement ID in the local Firebase config (${e.options.measurementId}) does not match the measurement ID fetched from the server (${p.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(p=>d.error(p)),t.push(c);const l=ge().then(p=>{if(p)return i.getId()}),[u,m]=await Promise.all([c,l]);se(s)||Z(s,u.measurementId),n("js",new Date);const g=(o=r?.config)!==null&&o!==void 0?o:{};return g[V]="firebase",g.update=!0,m!=null&&(g[Y]=m),n("config",u.measurementId,g),u.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class we{constructor(t){this.app=t}_delete(){return delete h[this.app.options.appId],Promise.resolve()}}let h={},D=[];const E={};let w="dataLayer",Ie="gtag",M,L,R=!1;function ve(){const e=[];if(z()&&e.push("This is a browser extension environment."),K()||e.push("Cookies are not available."),e.length>0){const t=e.map((i,n)=>`(${n+1}) ${i}`).join(" "),a=f.create("invalid-analytics-context",{errorInfo:t});d.warn(a.message)}}function be(e,t,a){ve();const i=e.options.appId;if(!i)throw f.create("no-app-id");if(!e.options.apiKey)if(e.options.measurementId)d.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${e.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw f.create("no-api-key");if(h[i]!=null)throw f.create("already-exists",{id:i});if(!R){ee(w);const{wrappedGtag:s,gtagCore:r}=ie(h,D,E,w,Ie);L=s,M=r,R=!0}return h[i]=ye(e,D,E,t,M,w,a),new we(e)}function Te(e=U()){e=x(e);const t=C(e,y);return t.isInitialized()?t.getImmediate():Ae(e)}function Ae(e,t={}){const a=C(e,y);if(a.isInitialized()){const n=a.getImmediate();if(q(t,a.getOptions()))return n;throw f.create("already-initialized")}return a.initialize({options:t})}function De(e,t,a,i){e=x(e),he(L,h[e.app.options.appId],t,a,i).catch(n=>d.error(n))}const F="@firebase/analytics",_="0.10.8";function Ee(){v(new b(y,(t,{options:a})=>{const i=t.getProvider("app").getImmediate(),n=t.getProvider("installations-internal").getImmediate();return be(i,n,a)},"PUBLIC")),v(new b("analytics-internal",e,"PRIVATE")),T(F,_),T(F,_,"esm2017");function e(t){try{const a=t.getProvider(y).getImmediate();return{logEvent:(i,n,s)=>De(a,i,n,s)}}catch(a){throw f.create("interop-component-reg-failed",{reason:a})}}}Ee();console.log("%c🚀 Using Optimized Firebase (Tracing Disabled)","color: blue; font-weight: bold; font-size: 14px");let Me;typeof window<"u"&&(Me=Te(W));export{Me as analytics,W as app,Ne as collection,Pe as db,He as deleteDoc,Je as doc,Se as endAt,$e as endBefore,Le as equalTo,Qe as get,Xe as getDoc,Ze as getDocs,et as getTracingInfo,tt as isTracingEnabled,Oe as limit,ke as limitToFirst,ze as limitToLast,at as onValue,Be as orderBy,je as orderByChild,Ge as orderByKey,Ue as orderByValue,nt as push,it as query,st as ref,rt as remove,qe as rtdb,ot as set,ct as setDoc,Ke as startAfter,We as startAt,lt as update,dt as updateDoc,Ye as where};
