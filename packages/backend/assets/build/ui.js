import{LitElement as e,css as t,html as n,nothing as r,render as i,svg as a}from"lit";var o=`fb-theme`,s=[`system`,`light`,`dark`],c={system:a`<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/>`,light:a`<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.9 19.1 1.4-1.4"/><path d="m17.7 6.3 1.4-1.4"/>`,dark:a`<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>`};function l(){try{let e=localStorage.getItem(o);return s.includes(e)?e:`system`}catch{return`system`}}var u=class extends e{static properties={label:{},labels:{type:Object},theme:{state:!0}};constructor(){super(),this.label=`Appearance`,this.labels={system:`Like the system`,light:`Light`,dark:`Dark`},this.theme=l()}createRenderRoot(){return this}render(){return n`<div class="fb-segmented" role="group" aria-label=${this.label}>
            ${s.map(e=>n`<button type="button" class="fb-segmented__item"
                aria-pressed=${e===this.theme?`true`:`false`}
                title=${this.labels[e]??e}
                @click=${()=>this.choose(e)}>
                <svg class="fb-icon fb-icon--small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${c[e]}</svg>
                <span class="fb-visually-hidden">${this.labels[e]??e}</span>
            </button>`)}
        </div>`}choose(e){this.theme=e;try{e===`system`?localStorage.removeItem(o):localStorage.setItem(o,e)}catch{}e===`system`?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=e,this.dispatchEvent(new CustomEvent(`fb-theme-change`,{detail:{theme:e},bubbles:!0}))}};customElements.define(`fb-theme-switch`,u);async function d(e,t,n=ee()){let r,i=null;try{r=await fetch(m(`fb-actions`)+e,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`,"X-CSRF-Token":m(`fb-csrf`)},credentials:`same-origin`,body:JSON.stringify(t)}),i=await r.json().catch(()=>null)}catch{return{ok:!1,data:null,entry:null,problem:{detail:n,errors:[]}}}return r.ok?{ok:!0,data:i?.data??null,entry:i?.entry??null,problem:null}:{ok:!1,data:null,entry:null,problem:{detail:i?.detail??n,errors:i?.errors??[],status:r.status}}}async function f(e,{url:t=window.location.href,active:n=document.activeElement}={}){let r;try{let e=await fetch(t,{headers:{Accept:`text/html`},credentials:`same-origin`});if(!e.ok)return!1;r=await e.text()}catch{return!1}let i=new DOMParser().parseFromString(r,`text/html`),a=null;for(let t of e){let e=document.getElementById(t),r=i.getElementById(t);if(!e||!r)continue;let o=n instanceof Element&&e.contains(n),s=p(e),c=document.adoptNode(r);e.replaceWith(c),s(c),c.dispatchEvent(new CustomEvent(`fb-refreshed`,{bubbles:!0})),o&&(a=n.id&&c.querySelector(`[id="${CSS.escape(n.id)}"]`)||c.querySelector(`[data-fb-focus]`)||c)}return i.title&&(document.title=i.title),a&&(a.matches(`a[href], button, input, select, textarea, [tabindex]`)||(a.tabIndex=-1,a.dataset.fbReading=``),a.focus()),!0}function p(e){let t=e=>{let t=new Map;return e.map(e=>{let n=`${e.getAttribute(`action`)}|${e.getAttribute(`base`)??``}`,r=t.get(n)??0;return t.set(n,r+1),`${n}|${r}`})},n=new Map,r=[...e.querySelectorAll(`fb-form`)],i=t(r);return r.forEach((e,t)=>{e.hasAttribute(`dirty`)&&e.querySelector(`form`)&&n.set(i[t],[...e.querySelector(`form`).elements].filter(e=>e.name&&!e.disabled&&e.type!==`submit`&&e.type!==`button`).map(e=>({name:e.name,type:e.type,value:e.value,checked:e.checked})))}),e=>{if(n.size===0)return;let r=[...e.querySelectorAll(`fb-form`)],i=t(r);r.forEach((e,t)=>{let r=n.get(i[t]),a=e.querySelector(`form`);if(r&&a){for(let e of r)for(let t of a.querySelectorAll(`[name="${CSS.escape(e.name)}"]`))t.type===`checkbox`||t.type===`radio`?t.value===e.value&&(t.checked=e.checked):t.type===e.type&&(t.value=e.value);e.check?.()}})}}function m(e){return document.querySelector(`meta[name="${e}"]`)?.getAttribute(`content`)??``}function ee(){return document.body?.dataset.fbFailed||`The server cannot be reached. Check the connection and try again.`}var te=`<svg class="fb-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg>`,ne=5e3,h=null;function g(e){h||(h=document.createElement(`div`),h.className=`fb-toast-region`,h.setAttribute(`role`,`status`),document.body.append(h));let t=document.createElement(`div`);t.className=`fb-toast`,t.innerHTML=te;let n=document.createElement(`span`);t.append(n),h.replaceChildren(t),requestAnimationFrame(()=>{n.textContent=e}),setTimeout(()=>t.remove(),ne)}var _=`<svg class="fb-icon fb-icon--small" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><path d="M12 16.5v.5"/></svg>`,v=`fb-toast`,re=2e3,ie=10;function ae(e,t){let n=t.split(`/`).slice(1).filter(e=>e!==``),r=n.map(e=>e.replaceAll(`~1`,`/`).replaceAll(`~0`,`~`));for(let t=r.length;t>0;t--){let i=e.querySelector(`[data-fb-pointer="${CSS.escape(`/`+n.slice(0,t).join(`/`))}"]`);if(i)return i;let a=r.slice(0,t).join(`.`),o=e.elements.namedItem(a)??e.elements.namedItem(a+`[]`);if(o)return o instanceof RadioNodeList?o[0]:o}return null}function y(e,t){let n=e.split(`/`).filter(e=>e!==``&&!/^\d+$/.test(e)).pop();return n?`${n.replaceAll(`~1`,`/`).replaceAll(`~0`,`~`)}: ${t}`:t}function oe(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}T${n(t.getHours())}:${n(t.getMinutes())}`}function b(e,t,n,r){let i=t.split(`.`),a=i.pop(),o=e;for(let e of i)o[e]??={},o=o[e];r?o[a]=[...o[a]??[],...Array.isArray(n)?n:[n]]:o[a]=n}function x(e,t){return t.split(`.`).reduce((e,t)=>e?.[t],e)}function se(e){return e.name!==``&&!e.name.startsWith(`_`)&&!e.disabled&&e.type!==`submit`&&e.type!==`button`}function S(e){return e.type===`checkbox`||e.type===`radio`?e.checked?`1`:`0`:e.multiple?[...e.selectedOptions].map(e=>e.value).join(`
`):e.value??``}function ce(e,t){return e.replace(/\{([a-zA-Z0-9_.]+)\}/g,(e,n)=>{let r=x(t,n);return r==null?e:encodeURIComponent(String(r))})}function C(e){let t={};for(let n of e.elements){let e=n.name;if(!e||e.startsWith(`_`)||n.disabled||n.type===`submit`||n.type===`button`)continue;let r=e.endsWith(`[]`),i=r?e.slice(0,-2):e;if(n.type===`checkbox`){b(t,i,r?n.checked?[n.value]:[]:n.checked,r);continue}if(n.type===`radio`){n.checked&&b(t,i,n.value,!1);continue}let a=n.value;n.type===`number`||n.dataset.type===`number`?a=a.trim()===``?null:Number(a):n.dataset.type===`boolean`?a=a===`1`||a===`true`:n.dataset.type===`json`?a=a.trim()===``?null:JSON.parse(a):n.dataset.type===`datetime`?a=a===``?null:new Date(a).toISOString():n.dataset.type===`lines`?a=a.split(`
`).map(e=>e.trim()).filter(e=>e!==``):n.dataset.type===`comma`?a=a.split(`,`).map(e=>e.trim()).filter(e=>e!==``):n.multiple?a=[...n.selectedOptions].map(e=>e.value):a===``&&n.dataset.empty===`null`&&(a=null),b(t,i,a,r)}return t}var w=class extends e{static properties={action:{},next:{},done:{},failed:{},reset:{type:Boolean},show:{},refresh:{},until:{},again:{},base:{},busy:{type:Boolean,reflect:!0},dirty:{type:Boolean,reflect:!0}};constructor(){super(),this.action=``,this.next=null,this.done=null,this.failed=document.body?.dataset.fbFailed||`The server cannot be reached. Check the connection and try again.`,this.reset=!1,this.show=null,this.refresh=null,this.until=null,this.again=null,this.stopped=!1,this.base=``,this.busy=!1,this.dirty=!1,this.saved=null,this.values=new Map,this.onSubmit=this.onSubmit.bind(this),this.onChange=this.onChange.bind(this),this.onStop=this.onStop.bind(this),this.onLeave=this.onLeave.bind(this)}createRenderRoot(){return this}get form(){return this.querySelector(`form`)}connectedCallback(){super.connectedCallback(),this.addEventListener(`submit`,this.onSubmit),this.addEventListener(`input`,this.onChange),this.addEventListener(`change`,this.onChange),this.addEventListener(`click`,this.onStop);for(let e of this.querySelectorAll(`input[data-type="datetime"][data-value]`))e.value=oe(e.dataset.value);this.switchFields(),this.remember(),setTimeout(()=>{this.dirty||this.remember()})}disconnectedCallback(){this.removeEventListener(`submit`,this.onSubmit),this.removeEventListener(`input`,this.onChange),this.removeEventListener(`change`,this.onChange),this.removeEventListener(`click`,this.onStop),window.removeEventListener(`beforeunload`,this.onLeave),super.disconnectedCallback()}remember(){this.saved=this.form?JSON.stringify(C(this.form)):null,this.values=new Map([...this.form?.elements??[]].map(e=>[e,S(e)])),this.setDirty(!1)}check(){this.form&&this.saved!==null&&this.setDirty(JSON.stringify(C(this.form))!==this.saved)}switchFields(){let e=this.form;if(e)for(let t of e.querySelectorAll(`[data-fb-when]`)){let n=t.dataset.fbWhen,r=n.includes(`!=`),[i,a]=n.split(r?`!=`:`=`,2),o=e.elements.namedItem(i),s=o&&`value`in o?o.value:``,c=r?s!==(a??``):s===(a??``);t.hidden=!c;for(let e of t.matches(`input, select, textarea`)?[t]:t.querySelectorAll(`input, select, textarea`))e.disabled=!c}}onChange(e){e.type===`change`&&e.target instanceof Element&&e.target.closest(`fb-form`)===this&&this.switchFields(),e.target instanceof Element&&e.target.closest(`fb-form`)===this&&queueMicrotask(()=>this.check())}setDirty(e){this.dirty=e;let t=[...this.form?.querySelectorAll(`[type="submit"][data-fb-saves]`)??[]];for(let n of t)n.classList.toggle(`fb-button--primary`,e),n.classList.toggle(`fb-button--tonal`,!e);for(let t of this.form?.elements??[])t.toggleAttribute(`data-fb-changed`,e&&se(t)&&this.values.get(t)!==S(t));if(t.length===0)return;let n=this.querySelector(`.fb-form__status`);n||(n=document.createElement(`span`),n.className=`fb-form__status`,n.setAttribute(`role`,`status`),t[0].after(n)),n.textContent=e?document.body?.dataset.fbUnsaved||`Not saved`:``}async onSubmit(e){let t=e.target;if(!(t instanceof HTMLFormElement)||t.closest(`fb-form`)!==this||(e.preventDefault(),this.busy))return;let n=document.activeElement;this.clearErrors(),this.setBusy(!0);let r=this.show?document.getElementById(this.show):null;r&&(r.hidden=!0);let i=new CustomEvent(`fb-form-input`,{detail:{input:C(t)},bubbles:!0});this.dispatchEvent(i);let a=this.until?await this.repeat(i.detail.input,n):await d(this.action,i.detail.input,this.failed);if(this.setBusy(!1),a.ok&&this.stopped)return;if(!a.ok){this.showProblem(a.problem);return}this.remember();let o=a.data,s=new CustomEvent(`fb-form-success`,{detail:{data:o},bubbles:!0,cancelable:!0});if(!this.dispatchEvent(s))return;if(window.parent!==window&&window.parent.postMessage({type:`fb-form-success`,action:this.getAttribute(`action`)},window.location.origin),this.next){try{this.done&&sessionStorage.setItem(v,this.done)}catch{}window.location.assign(ce(this.next,o));return}this.reset&&(t.reset(),this.remember());let c=this.closest(`dialog`),l=n;c?.open&&(c.close(),l=document.activeElement),this.refresh&&await f(this.refresh.split(/\s+/).filter(e=>e!==``),{active:l});let u=this.show?document.getElementById(this.show):null;if(u){for(let e of u.querySelectorAll(`[data-fb-value]`))e.textContent=String(x(o,e.dataset.fbValue)??``);for(let e of u.querySelectorAll(`[data-fb-if], [data-fb-unless]`))e.hidden=!!x(o,e.dataset.fbIf??e.dataset.fbUnless)==(e.dataset.fbIf===void 0);for(let e of u.querySelectorAll(`[data-fb-entry]`)){e.value=a.entry===null?``:String(a.entry);let t=e.closest(`fb-form`);t&&(t.hidden=a.entry===null,t.remember?.())}u.hidden=!1,u.tabIndex=-1,u.dataset.fbReading=``,u.focus()}this.done&&g(this.done)}async repeat(e,t){let n=this.again?JSON.parse(this.again):{},r=(this.refresh??``).split(/\s+/).filter(e=>e!==``);this.stopped=!1,window.addEventListener(`beforeunload`,this.onLeave);try{let i=await this.step(e);for(;i.ok&&x(i.data,this.until)!==!0&&!this.stopped;)r.length&&await f(r,{active:t}),i=await this.step({...e,...n});return i.ok&&this.stopped&&r.length&&await f(r,{active:t}),i}finally{window.removeEventListener(`beforeunload`,this.onLeave)}}async step(e){let t=await d(this.action,e,this.failed);for(let n=1;!t.ok&&t.problem?.status===503&&n<=ie&&!this.stopped;n++)await new Promise(e=>setTimeout(e,re*Math.min(n,4))),t=await d(this.action,e,this.failed);return t}onStop(e){e.target instanceof Element&&e.target.closest(`[data-fb-stop]`)&&e.target.closest(`fb-form`)===this&&(e.preventDefault(),this.stopped=!0)}onLeave(e){e.preventDefault()}setBusy(e){this.busy=e;for(let t of this.form?.querySelectorAll(`[data-fb-stop]`)??[])t.hidden=!e;for(let t of this.form?.querySelectorAll(`[type="submit"]`)??[])t.disabled=e,t.toggleAttribute(`aria-busy`,e)}clearErrors(){this.querySelector(`.fb-form__summary`)?.remove();for(let e of this.querySelectorAll(`.fb-error[data-fb-form]`)){let t=this.querySelector(`[aria-describedby~="${e.id}"]`);if(t){let n=t.getAttribute(`aria-describedby`).split(` `).filter(t=>t!==e.id);n.length?t.setAttribute(`aria-describedby`,n.join(` `)):t.removeAttribute(`aria-describedby`),t.removeAttribute(`aria-invalid`)}e.remove()}}showProblem(e){let t=this.form,n=[];for(let{pointer:r,message:i}of e.errors){let e=ae(t,this.localPointer(r??`/`));if(!e||!e.id)n.push({text:y(r??``,i)});else if(e.dataset.fbPointer!==void 0){let t=y(this.localPointer(r??`/`).slice(e.dataset.fbPointer.length),i);this.markField(e,t),n.push({text:this.placeOf(e)+this.labelOf(e)+`: `+t,id:e.id})}else e.getAttribute(`aria-invalid`)!==`true`&&(this.markField(e,i),n.push({text:this.placeOf(e)+this.labelOf(e)+`: `+i,id:e.id}))}let r=e=>e.id?[...t.elements].findIndex(t=>t.id===e.id):-1;n.sort((e,t)=>r(e)-r(t));let i=document.createElement(`div`);i.className=`fb-alert fb-form__summary`,i.dataset.tone=`danger`,i.setAttribute(`role`,`alert`),i.tabIndex=-1,i.innerHTML=_;let a=document.createElement(`div`),o=document.createElement(`p`);if(o.className=n.length?`fb-alert__title`:``,o.textContent=e.detail,a.append(o),n.length){let e=document.createElement(`ul`);e.className=`fb-form__errors`;for(let t of n){let n=document.createElement(`li`);if(t.id){let e=document.createElement(`a`);e.href=`#`+t.id,e.textContent=t.text,e.addEventListener(`click`,e=>{e.preventDefault();let n=document.getElementById(t.id);n?.dispatchEvent(new CustomEvent(`fb-reveal`,{bubbles:!0})),n?.focus()}),n.append(e)}else n.textContent=t.text;e.append(n)}a.append(e)}i.append(a);let s=t.querySelector(`.fb-dialog__body > .fb-dialog__title`);s?s.after(i):t.prepend(i),i.focus(),this.dispatchEvent(new CustomEvent(`fb-form-error`,{detail:{problem:e},bubbles:!0}))}localPointer(e){return this.base?e.startsWith(this.base+`/`)?e.slice(this.base.length):`/`:e}markField(e,t){let n=document.createElement(`p`);n.className=`fb-error`,n.dataset.fbForm=``,n.innerHTML=_;let r=document.createElement(`span`);if(r.textContent=t,n.append(r),e.dataset.fbPointer!==void 0){n.id=`${e.id}-error-${e.querySelectorAll(`.fb-error[data-fb-form]`).length}`,(e.querySelector(`[data-fb-errors]`)??e).append(n);return}n.id=e.id+`-error`;let i=(e.getAttribute(`aria-describedby`)??``).split(` `).filter(e=>e!==``);e.setAttribute(`aria-describedby`,[...i,n.id].join(` `)),e.setAttribute(`aria-invalid`,`true`),(e.closest(`.fb-fieldset`)??e.closest(`.fb-field, .fb-check`)??e.parentElement).append(n)}placeOf(e){let t=e.closest(`[data-fb-panel]`);return t&&this.form.contains(t)?t.dataset.fbPanel+` · `:``}labelOf(e){if(e.dataset.fbLabel)return e.dataset.fbLabel;let t=e.closest(`fieldset`),n=e.type===`checkbox`||e.type===`radio`?t?.querySelector(`legend`):e.labels?.[0]??t?.querySelector(`legend`);if(!n)return e.name;let r=n.cloneNode(!0);return r.querySelectorAll(`.fb-label__optional`).forEach(e=>e.remove()),r.textContent.trim()}};function le(){let e=e=>[...e.querySelectorAll(`fb-form[dirty]`)].some(e=>!e.closest(`dialog:not([open])`));window.addEventListener(`beforeunload`,t=>{e(document)&&(t.preventDefault(),t.returnValue=``)}),document.addEventListener(`htmx:confirm`,t=>{let n=t.detail?.target;n instanceof Element&&e(n)&&(t.preventDefault(),window.confirm(document.body?.dataset.fbLeave||`Your changes are not saved. Leave anyway?`)&&t.detail.issueRequest(!0))})}function ue(){try{let e=sessionStorage.getItem(v);e&&(sessionStorage.removeItem(v),g(e))}catch{}}customElements.define(`fb-form`,w);var T=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase().replaceAll(`ß`,`ss`),de=`<svg class="fb-icon fb-icon--small" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><path d="M12 16.5v.5"/></svg>`;function fe(e,t){return getComputedStyle(t).direction===`rtl`?{ArrowLeft:`ArrowRight`,ArrowRight:`ArrowLeft`}[e]??e:e}var E=class t extends e{static LINK=`:is(a, button).fb-tree__link`;static properties={action:{},refresh:{},moved:{},failed:{},movable:{type:Boolean},roots:{type:Boolean},depth:{type:Number},remember:{}};constructor(){super(),this.action=``,this.refresh=``,this.moved=`{title}`,this.movable=!1,this.roots=!1,this.depth=0,this.remember=``,this.failed=document.body?.dataset.fbFailed||`The server cannot be reached. Check the connection and try again.`,this.dragged=null,this.busy=!1,this.onKeyDown=this.onKeyDown.bind(this),this.onClick=this.onClick.bind(this),this.onDragStart=this.onDragStart.bind(this),this.onDragOver=this.onDragOver.bind(this),this.onDragLeave=this.onDragLeave.bind(this),this.onDrop=this.onDrop.bind(this),this.onDragEnd=this.onDragEnd.bind(this)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this.onKeyDown),this.addEventListener(`click`,this.onClick),this.addEventListener(`dragstart`,this.onDragStart),this.addEventListener(`dragover`,this.onDragOver),this.addEventListener(`dragleave`,this.onDragLeave),this.addEventListener(`drop`,this.onDrop),this.addEventListener(`dragend`,this.onDragEnd),this.restore();let e=document.querySelector(`fb-tree-filter[for="${CSS.escape(this.id||` `)}"]`);if(e?.active()?e.apply():requestAnimationFrame(()=>this.scrollBack()),this.canMove())for(let e of this.items()){let t=e.querySelector(`:scope > .fb-tree__row`);t&&!e.hasAttribute(`data-fixed`)&&(t.draggable=!0),t?.querySelector(`.fb-tree__link`)?.setAttribute(`draggable`,`false`)}}disconnectedCallback(){this.id&&t.scrolls.set(this.id,this.scrollTop);for(let[e,t]of[[`keydown`,this.onKeyDown],[`click`,this.onClick],[`dragstart`,this.onDragStart],[`dragover`,this.onDragOver],[`dragleave`,this.onDragLeave],[`drop`,this.onDrop],[`dragend`,this.onDragEnd]])this.removeEventListener(e,t);super.disconnectedCallback()}canMove(){return(!!this.action||this.hasAttribute(`movable`))&&!this.hasAttribute(`data-filtering`)}items(){return[...this.querySelectorAll(`.fb-tree__item`)]}links(){return[...this.querySelectorAll(t.LINK)].filter(e=>!e.closest(`.fb-tree__item[data-collapsed] > .fb-tree__group, .fb-tree__item[hidden]`))}filter(e,n=``){let r=T(e).split(/\s+/).filter(e=>e!==``),i=this.items();if(r.length===0&&n===``){if(this.hasAttribute(`data-filtering`)){for(let e of i)e.hidden=!1,e.removeAttribute(`data-match`),t.mark(e,[]);this.removeAttribute(`data-filtering`),this.restore(this.before??{}),this.scrollToCurrent()}return null}this.hasAttribute(`data-filtering`)||(this.before=Object.fromEntries(i.map(e=>[e.dataset.id,!e.hasAttribute(`data-collapsed`)])),this.setAttribute(`data-filtering`,``));let a=0;for(let e of i.reverse()){let i=r.every(t=>T(e.dataset.terms??e.dataset.title??``).includes(t))&&(n===``||e.dataset.status===n),o=t.children(e.querySelector(`:scope > .fb-tree__group`)).some(e=>!e.hidden);e.hidden=!i&&!o,e.toggleAttribute(`data-match`,i),e.toggleAttribute(`data-collapsed`,e.querySelector(`:scope > .fb-tree__group`)!==null&&!o),e.querySelector(`:scope > .fb-tree__row > button.fb-tree__toggle`)?.setAttribute(`aria-expanded`,String(o)),t.mark(e,i?r:[]),a+=+!!i}return this.scrollTop=0,a}static mark(e,t){let n=e.querySelector(`:scope > .fb-tree__row .fb-tree__title`);if(!n)return;let r=e.dataset.title??n.textContent,i=``,a=[];for(let[e,t]of[...r].entries())for(let n of T(t))i+=n,a.push(e);let o=[...r],s=Array(o.length).fill(!1);for(let e of t){let t=i.indexOf(e);for(let n=t;t>=0&&n<t+e.length;n++)s[a[n]]=!0}n.replaceChildren();let c=``,l=!1,u=()=>{if(c!==``){if(l){let e=document.createElement(`mark`);e.className=`fb-tree__mark`,e.textContent=c,n.append(e)}else n.append(c);c=``}};for(let[e,t]of o.entries())s[e]!==l&&(u(),l=s[e]),c+=t;u()}toggle(e,t){let n=e.querySelector(`:scope > .fb-tree__row > button.fb-tree__toggle`);n&&(e.toggleAttribute(`data-collapsed`,!t),n.setAttribute(`aria-expanded`,String(t)),this.store({[e.dataset.id]:t}))}reveal(e){for(let n=t.parentItem(e);n;n=t.parentItem(n))n.hasAttribute(`data-collapsed`)&&this.toggle(n,!0)}stored(){try{let e=JSON.parse(localStorage.getItem(`fb-tree:${this.remember}`)??`{}`);return e&&typeof e==`object`?e:{}}catch{return{}}}store(e){if(this.remember)try{localStorage.setItem(`fb-tree:${this.remember}`,JSON.stringify({...this.stored(),...e}))}catch{}}restore(e=null){if(!this.remember&&!e)return;let n=e??this.stored();for(let e of this.items()){let t=e.querySelector(`:scope > .fb-tree__row > button.fb-tree__toggle`);t&&typeof n[e.dataset.id]==`boolean`&&(e.toggleAttribute(`data-collapsed`,!n[e.dataset.id]),t.setAttribute(`aria-expanded`,String(n[e.dataset.id])))}let r=this.querySelector(`.fb-tree__link[aria-current]`)?.closest(`.fb-tree__item`);for(let e=r&&t.parentItem(r);e;e=t.parentItem(e))e.removeAttribute(`data-collapsed`),e.querySelector(`:scope > .fb-tree__row > button.fb-tree__toggle`)?.setAttribute(`aria-expanded`,`true`)}onClick(e){let n=e.target.closest?.(`button.fb-tree__toggle`);if(n){let e=n.closest(`.fb-tree__item`);this.toggle(e,e.hasAttribute(`data-collapsed`));return}let r=e.target.closest?.(t.LINK);if(!(!r||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)){for(let e of this.links())e.removeAttribute(`aria-current`);r.setAttribute(`aria-current`,`page`)}}onKeyDown(e){let n=e.target.closest?.(`.fb-tree__link`);if(!n)return;let r=n.closest(`.fb-tree__item`),i=fe(e.key,this),a=this.links(),o=a.indexOf(n);if(!e.altKey){let n=r.querySelector(`:scope > .fb-tree__row > button.fb-tree__toggle`)!==null,s=r.hasAttribute(`data-collapsed`);if(i===`ArrowRight`&&n){e.preventDefault(),s?this.toggle(r,!0):a[o+1]?.focus();return}if(i===`ArrowLeft`){e.preventDefault(),n&&!s?this.toggle(r,!1):t.parentItem(r)?.querySelector(`:scope > .fb-tree__row ${t.LINK}`)?.focus();return}if(e.key===`ArrowUp`&&o===0){let t=document.querySelector(`fb-tree-filter[for="${CSS.escape(this.id||` `)}"] input`);if(t){e.preventDefault(),t.focus();return}}let c={ArrowDown:a[o+1],ArrowUp:a[o-1],Home:a[0],End:a.at(-1)}[e.key];c&&(e.preventDefault(),c.focus());return}if(!this.canMove()||r.hasAttribute(`data-fixed`)||![`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(i))return;e.preventDefault();let s=t.children(r.parentElement),c=s.indexOf(r),l=t.parentItem(r),u=null;e.key===`ArrowUp`&&c>0?u={parent:l,position:c-1}:e.key===`ArrowDown`&&c<s.length-1?u={parent:l,position:c+1}:i===`ArrowRight`&&c>0?u={parent:s[c-1],position:null}:i===`ArrowLeft`&&l&&(this.roots||t.parentItem(l))&&(u={parent:t.parentItem(l),position:t.children(l.parentElement).indexOf(l)+1}),u&&this.fits(r,u.parent)&&this.move(r,u.parent,u.position)}onDragStart(e){let t=e.target.closest?.(`.fb-tree__item`);!t||t.hasAttribute(`data-fixed`)||this.busy||!this.canMove()?e.preventDefault():(this.dragged=t,t.dataset.dragging=``,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t.dataset.title??``))}onDragOver(e){let t=this.dropAt(e);this.clearDrop(),t&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`,t.row.dataset.drop=t.where)}onDragLeave(e){this.contains(e.relatedTarget)||this.clearDrop()}onDrop(e){let n=this.dropAt(e),r=this.dragged;if(this.clearDrop(),!n||!r)return;if(e.preventDefault(),n.where===`inside`){this.move(r,n.item,null);return}let i=t.children(n.item.parentElement).filter(e=>e!==r).indexOf(n.item)+ +(n.where===`after`);this.move(r,t.parentItem(n.item),i)}onDragEnd(){this.clearDrop(),delete this.dragged?.dataset.dragging,this.dragged=null}dropAt(e){let n=e.target.closest?.(`.fb-tree__row`),r=n?.closest(`.fb-tree__item`);if(!this.dragged||!r||this.dragged.contains(r))return null;let i=n.getBoundingClientRect(),a=(e.clientY-i.top)/i.height,o=a<.25?`before`:a>.75?`after`:`inside`;return(r.hasAttribute(`data-fixed`)||!this.roots&&!t.parentItem(r))&&(o=`inside`),o===`inside`&&!this.fits(this.dragged,r)&&(o=a<.5?`before`:`after`),o!==`inside`&&(!this.roots&&!t.parentItem(r)||!this.fits(this.dragged,t.parentItem(r)))?null:{row:n,item:r,where:o}}clearDrop(){for(let e of this.querySelectorAll(`[data-drop]`))delete e.dataset.drop}fits(e,n){return n===null?this.roots:n.hasAttribute(`data-leaf`)||e===n||e.contains(n)?!1:!this.depth||t.level(n)+t.height(e)<=this.depth}async move(e,n,r){if(this.busy||!n&&!this.roots)return;this.busy=!0,this.setAttribute(`aria-busy`,`true`);let i=e.dataset.id,a={id:i,parentId:n?.dataset.id??null,position:r},o;if(this.action)o=await d(this.action,a,this.failed);else{let e=new CustomEvent(`fb-tree-move`,{detail:{...a,result:null},bubbles:!0});this.dispatchEvent(e),o=await(e.detail.result??{ok:!1,problem:{detail:this.failed,errors:[]}})}if(!o.ok){this.busy=!1,this.removeAttribute(`aria-busy`),this.showError(o.problem);return}let s=this.refresh.split(/\s+/).filter(e=>e!==``),c=s.length&&await f(s)?document.getElementById(this.id):this,l=c?.querySelector(`.fb-tree__item[data-id="${CSS.escape(i)}"]`);if(!l)return;(c===this?this:c).reveal?.(l),l.querySelector(`:scope > .fb-tree__row .fb-tree__link`)?.focus();let u=t.parentItem(l),p=t.children(l.parentElement);g(this.moved.replaceAll(`{title}`,l.dataset.title??``).replaceAll(`{parent}`,u?.dataset.title??``).replaceAll(`{position}`,String(p.indexOf(l)+1)).replaceAll(`{count}`,String(p.length))),c===this&&(this.busy=!1,this.removeAttribute(`aria-busy`))}showError(e){this.querySelector(`:scope > .fb-alert`)?.remove();let t=document.createElement(`div`);t.className=`fb-alert`,t.dataset.tone=`danger`,t.setAttribute(`role`,`alert`),t.innerHTML=de;let n=document.createElement(`p`);n.textContent=[e.detail,...e.errors.map(e=>e.message)].join(` `),t.append(n),this.prepend(t)}static scrolls=new Map;scrollBack(){this.scrollHeight<=this.clientHeight||(t.scrolls.has(this.id)?this.scrollTop=t.scrolls.get(this.id):this.scrollToCurrent())}scrollToCurrent(){let e=this.querySelector(`.fb-tree__link[aria-current]`)?.closest(`.fb-tree__row`);e&&this.scrollHeight>this.clientHeight&&(this.scrollTop+=e.getBoundingClientRect().top-this.getBoundingClientRect().top-(this.clientHeight-e.offsetHeight)/2)}static children(e){return[...e?.children??[]].filter(e=>e.classList.contains(`fb-tree__item`))}static parentItem(e){return e.parentElement?.closest(`.fb-tree__item`)??null}static level(e){let n=0;for(let r=e;r;r=t.parentItem(r))n++;return n}static height(e){let n=t.children(e.querySelector(`:scope > .fb-tree__group`));return 1+Math.max(0,...n.map(e=>t.height(e)))}},D=class extends HTMLElement{connectedCallback(){this.input=this.querySelector(`input`),this.select=this.querySelector(`select`),this.status=this.querySelector(`[role="status"]`),this.onInput=()=>this.apply(),this.onKeyDown=this.onKeyDown.bind(this),this.onShortcut=this.onShortcut.bind(this),this.input?.addEventListener(`input`,this.onInput),this.input?.addEventListener(`keydown`,this.onKeyDown),this.select?.addEventListener(`change`,this.onInput),document.addEventListener(`keydown`,this.onShortcut)}disconnectedCallback(){this.input?.removeEventListener(`input`,this.onInput),this.input?.removeEventListener(`keydown`,this.onKeyDown),this.select?.removeEventListener(`change`,this.onInput),document.removeEventListener(`keydown`,this.onShortcut)}tree(){return document.getElementById(this.getAttribute(`for`)??``)}query(){return this.input?.value.trim()??``}chosen(){return this.select?.value??``}active(){return this.query()!==``||this.chosen()!==``}apply(){let e=this.tree()?.filter?.(this.query(),this.chosen())??null;this.status&&(this.status.textContent=e===null?``:e===0?this.getAttribute(`empty`)??``:e===1?this.getAttribute(`one`)??`1`:(this.getAttribute(`found`)??`{count}`).replaceAll(`{count}`,String(e)))}first(){return this.tree()?.querySelector(`.fb-tree__item[data-match]:not([hidden]) > .fb-tree__row ${E.LINK}`)??null}onKeyDown(e){e.key===`Escape`&&this.input.value!==``?(e.preventDefault(),this.input.value=``,this.apply()):e.key===`ArrowDown`&&this.first()?(e.preventDefault(),this.first().focus()):e.key===`Enter`&&this.first()&&(e.preventDefault(),this.first().focus(),this.first().click())}onShortcut(e){let t=e.target;e.key!==`/`||e.metaKey||e.ctrlKey||e.altKey||t.closest?.(`input, textarea, select, [contenteditable]`)||(e.preventDefault(),this.input?.focus(),this.input?.select())}};customElements.define(`fb-tree-filter`,D),customElements.define(`fb-tree`,E);var pe={target:[`target`],url:[`url`],anchor:[`anchor`,`target`],phone:[`phone`],email:[`email`],heading:[],pages:[`target`,`depth`]},O=class t extends e{static properties={name:{},language:{},refresh:{},removed:{},failed:{}};constructor(){super(),this.name=``,this.language=``,this.refresh=``,this.removed=``,this.failed=document.body?.dataset.fbFailed||`The server cannot be reached. Check the connection and try again.`,this.onMove=this.onMove.bind(this),this.onInput=this.onInput.bind(this),this.onClick=this.onClick.bind(this),this.onChange=this.onChange.bind(this)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.addEventListener(`fb-tree-move`,this.onMove),this.addEventListener(`fb-form-input`,this.onInput),this.addEventListener(`click`,this.onClick),this.addEventListener(`change`,this.onChange),this.updateType()}disconnectedCallback(){this.removeEventListener(`fb-tree-move`,this.onMove),this.removeEventListener(`fb-form-input`,this.onInput),this.removeEventListener(`click`,this.onClick),this.removeEventListener(`change`,this.onChange),super.disconnectedCallback()}items(){try{let e=JSON.parse(this.getAttribute(`items`)??`[]`);return Array.isArray(e)?e:[]}catch{return[]}}get form(){return this.querySelector(`dialog form`)}path(){let e=this.form?.elements.namedItem(`_path`)?.value??``;return e===``?[]:e.split(`.`).map(Number)}onMove(e){let n=this.items(),r=t.find(n,t=>t.id===e.detail.id);if(!r)return;r.list.splice(r.index,1);let i=e.detail.parentId===null?null:t.find(n,t=>t.id===e.detail.parentId),a=i?i.item.children??=[]:n;a.splice(e.detail.position??a.length,0,r.item),e.detail.result=this.save(n)}onInput(e){if(e.target.querySelector?.(`form`)!==this.form)return;let n=this.items(),r=this.path(),i=r.length?t.at(n,r):null,a=t.item(e.detail.input,i);if(i){let e=r.length>1?t.at(n,r.slice(0,-1)).children:n;e[r.at(-1)]=a}else n.push(a);let o=i?r:[n.length-1];e.target.base=`/items/`+this.language+o.map((e,t)=>(t?`/children/`:`/`)+e).join(``),e.detail.input=this.input(n)}async onClick(e){let n=e.target instanceof Element?e.target:null;n?.closest(`[data-fb-fill]`)&&setTimeout(()=>this.updateType());let r=n?.closest(`[data-navigation-remove]`);if(!r||r.disabled)return;let i=this.items(),a=this.path();if(!a.length)return;(a.length>1?t.at(i,a.slice(0,-1)).children:i).splice(a.at(-1),1),r.disabled=!0;let o=await this.save(i);r.disabled=!1,o.ok?(this.querySelector(`dialog`)?.close(),await f(this.refreshIds()),this.removed&&g(this.removed)):this.querySelector(`dialog fb-form`)?.showProblem?.(o.problem)}onChange(e){e.target instanceof HTMLSelectElement&&e.target.name===`type`&&this.updateType()}updateType(){let e=this.form;if(!e)return;let t=e.elements.namedItem(`type`)?.value??``;for(let n of e.querySelectorAll(`[data-types]`)){let e=n.dataset.types.split(/\s+/).includes(t);n.hidden=!e;for(let t of n.querySelectorAll(`input, select, textarea`))t.disabled=!e}for(let e of this.querySelectorAll(`[data-navigation-remove]`))e.hidden=this.path().length===0}save(e){return d(`navigation.update`,this.input(e),this.failed)}input(e){return{name:this.name,items:{[this.language]:e}}}refreshIds(){return this.refresh.split(/\s+/).filter(e=>e!==``)}static item(e,t){let n=e.type,r={type:n};t?.id&&(r.id=t.id);for(let t of pe[n]??[])e[t]!==void 0&&e[t]!==``&&e[t]!==null&&(r[t]=e[t]);return typeof e.label==`string`&&e.label.trim()!==``&&(r.label=e.label),e.newWindow===!0&&(r.newWindow=!0),t?.options&&(r.options=t.options),t?.children?.length&&n!==`pages`&&(r.children=t.children),r}static at(e,t){return t.reduce((t,n,r)=>r?t?.children?.[n]:e[n],null)}static find(e,n){for(let[r,i]of e.entries()){if(n(i))return{item:i,list:e,index:r};let a=t.find(i.children??[],n);if(a)return a}return null}};customElements.define(`fb-navigation`,O);var me=`abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789`;function k(e=16){return[...crypto.getRandomValues(new Uint32Array(e))].map(e=>me[e%57]).join(``)}function he(e=document){e.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-fb-generate]`):null,n=t?document.getElementById(t.dataset.fbGenerate):null;n instanceof HTMLInputElement&&(e.preventDefault(),n.type=`text`,n.value=k(),n.dispatchEvent(new Event(`input`,{bubbles:!0})),n.focus(),n.select())})}var ge=200,A=new WeakMap;async function j(e,t){let n=new URL(e,location.href);n.searchParams.set(`title`,t);let r=await fetch(n,{headers:{Accept:`application/json`},credentials:`same-origin`});if(!r.ok)throw Error(`page.slug answered ${r.status}`);return(await r.json()).data}function _e(e=document){e.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement){if(t.dataset.fbSlug!==void 0)t.dataset.fbSlugTouched=t.value===``?``:`1`;else for(let e of document.querySelectorAll(`input[data-fb-slug="${CSS.escape(t.id)}"]`))ve(e,t.value)}}),e.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLSelectElement)||!t.dataset.fbPrefix)return;let n=t.selectedOptions[0]?.dataset.prefix,r=document.getElementById(t.dataset.fbPrefix)?.closest(`.fb-affix`)?.querySelector(`.fb-affix__text`);n!==void 0&&r&&(r.textContent=n)})}function ve(e,t){let n=A.get(e);clearTimeout(n?.timer);let r=(n?.asked??0)+1;if(t.trim()===``){A.set(e,{asked:r}),e.dataset.fbSlugTouched!==`1`&&(e.value=``);return}let i=setTimeout(async()=>{try{let n=await j(e.dataset.fbSlugQuery,t);A.get(e)?.asked===r&&e.dataset.fbSlugTouched!==`1`&&(e.value=n)}catch{}},ge);A.set(e,{asked:r,timer:i})}function ye(e=document){let t=new Intl.DateTimeFormat(document.documentElement.lang||void 0,{day:`2-digit`,month:`2-digit`,year:`numeric`,hour:`2-digit`,minute:`2-digit`});for(let n of e.querySelectorAll(`time[data-fb-time]`)){let e=new Date(n.dateTime);Number.isNaN(e.getTime())||(n.textContent=t.format(e))}}function be(e=document){e.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-fb-fill][data-fb-commandfor]`):null,n=t&&!t.disabled?document.getElementById(t.dataset.fbCommandfor):null;if(!(n instanceof HTMLDialogElement))return;let r;try{r=JSON.parse(t.dataset.fbFill)}catch{return}for(let e of n.querySelectorAll(`fb-form`))e.clearErrors?.();for(let e of n.querySelectorAll(`form`)){e.reset();for(let[t,n]of Object.entries(r))for(let r of e.querySelectorAll(`[name="${CSS.escape(t)}"]`))r.type===`checkbox`?r.checked=Array.isArray(n)?n.includes(r.value):!!n:r.type===`radio`?r.checked=r.value===String(n):r.value=n??``;M(e)}for(let e of n.querySelectorAll(`fb-form`))e.remember?.();n.open||n.showModal()}),e.addEventListener(`change`,e=>{e.target instanceof HTMLInputElement&&e.target.dataset.fbEnables!==void 0&&M(e.target.form??document)});for(let e of document.forms)M(e);document.addEventListener(`fb-refreshed`,e=>e.target.querySelectorAll?.(`form`).forEach(M)),document.addEventListener(`reset`,e=>queueMicrotask(()=>M(e.target)),!0)}function M(e){for(let t of e.querySelectorAll(`input[type="radio"][data-fb-enables]`)){let e=document.getElementById(t.dataset.fbEnables);e&&(e.disabled=!t.checked,e.closest(`.fb-field`)?.toggleAttribute(`hidden`,!t.checked))}}function xe(e=document){e.addEventListener(`click`,async e=>{let t=e.target instanceof Element?e.target.closest(`[data-fb-copy]`):null;if(!t)return;let n=t.dataset.fbCopy,r=n.startsWith(`/`)?new URL(n,window.location.origin).href:n;try{await navigator.clipboard.writeText(r),g(t.dataset.fbCopied||`Copied`)}catch{window.prompt(t.dataset.fbCopyManually||document.body?.dataset.fbCopyManually||`Copy the text:`,r)}})}var N=[`image/jpeg`,`image/png`,`image/webp`,`image/gif`,`image/heic`,`image/heif`,`.heic`,`.heif`,`image/svg+xml`,`.svg`],P=[`video/mp4`,`video/webm`],F=[`.pdf`,`.docx`,`.xlsx`,`.pptx`,`.odt`,`.ods`,`.odp`,`.txt`,`.csv`,`.zip`],I=2097152,L=3;function Se({multiple:e=!1,accept:t=[]}={},n){let r=document.createElement(`input`);r.type=`file`,r.multiple=e,r.accept=t.join(`,`),r.hidden=!0,r.tabIndex=-1,r.addEventListener(`change`,async()=>{try{await n([...r.files??[]])}finally{r.remove()}}),r.addEventListener(`cancel`,()=>r.remove()),document.body.append(r),r.click()}async function Ce(e,t,n){let r=e.slice(t,t+n);try{return new Blob([await r.arrayBuffer()],{type:e.type})}catch{return r}}async function we(e,t,{headers:n={},partBytes:r=I,progress:i=()=>{},failed:a=`The server cannot be reached.`}={}){let o=Math.max(4096,Number(r)||I),s=0,c=null,l=0;for(;;){let r=new FormData;r.append(`file`,await Ce(t,s,o),t.name),r.append(`name`,t.name),r.append(`total`,String(t.size)),r.append(`offset`,String(s)),c&&r.append(`upload`,c);let u=null,d=null;try{u=await fetch(e,{method:`POST`,headers:{Accept:`application/json`,...n},credentials:`same-origin`,body:r}),d=await u.json().catch(()=>null)}catch{u=null}if(u?.status===409&&u.headers.has(`Upload-Offset`)&&l<L)s=Number(u.headers.get(`Upload-Offset`)),l++;else if(!u&&l<L)l++;else{if(!u?.ok)return{ok:!1,data:null,problem:{detail:d?.detail??a,errors:d?.errors??[],status:u?.status??0}};if(l=0,c=d.data.upload,s=d.data.complete===!1?d.data.received:t.size,i(Math.min(s,t.size),t.size),d.data.complete!==!1)return{ok:!0,data:d.data,problem:null}}}}function R(e){return document.querySelector(`meta[name="${e}"]`)?.getAttribute(`content`)??``}function Te(){return document.body?.dataset.fbFailed||`The server cannot be reached. Check the connection and try again.`}function z(e,t,n=()=>{}){return we(e,t,{headers:{"X-CSRF-Token":R(`fb-csrf`)},partBytes:R(`fb-upload-part`),failed:Te(),progress:n})}async function B(e,t,n=null,r=null,i=null,a=()=>{}){let o=await z(e,t,a);return o.ok?i?d(`media.source-add`,{id:i,upload:o.data.upload}):r?d(`media.replace`,{id:r,upload:o.data.upload}):d(`media.create`,{upload:o.data.upload,folderId:n||null}):o}var V=class extends e{static properties={url:{},folder:{},refresh:{},label:{},progress:{},done:{},existing:{},replace:{},source:{},accept:{},disabled:{type:Boolean,reflect:!0},dragging:{type:Boolean,reflect:!0},busy:{type:Boolean,reflect:!0}};constructor(){super(),this.url=``,this.folder=``,this.refresh=``,this.label=`Drop images here to upload them`,this.progress=`Uploading {done} of {total} …`,this.done=null,this.existing=`{name} is already in the media library.`,this.replace=``,this.source=``,this.accept=``,this.disabled=!1,this.dragging=!1,this.busy=!1,this.depth=0,this.onClick=this.onClick.bind(this),this.onDragEnter=this.onDragEnter.bind(this),this.onDragOver=this.onDragOver.bind(this),this.onDragLeave=this.onDragLeave.bind(this),this.onDrop=this.onDrop.bind(this)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.dataset.fbDropLabel=this.label,this.addEventListener(`click`,this.onClick),this.addEventListener(`dragenter`,this.onDragEnter),this.addEventListener(`dragover`,this.onDragOver),this.addEventListener(`dragleave`,this.onDragLeave),this.addEventListener(`drop`,this.onDrop)}disconnectedCallback(){this.removeEventListener(`click`,this.onClick),this.removeEventListener(`dragenter`,this.onDragEnter),this.removeEventListener(`dragover`,this.onDragOver),this.removeEventListener(`dragleave`,this.onDragLeave),this.removeEventListener(`drop`,this.onDrop),super.disconnectedCallback()}choose(){this.disabled||this.busy||Se({multiple:!this.replace&&!this.source,accept:this.types()},e=>this.upload(e))}types(){return{image:N,video:P,document:F}[this.accept]??[...N,...P,...F]}onClick(e){e.target instanceof Element&&e.target.closest(`[data-fb-upload]`)?.closest(`fb-upload`)===this&&(e.preventDefault(),this.choose())}hasFiles(e){return!this.disabled&&[...e.dataTransfer?.types??[]].includes(`Files`)}onDragEnter(e){this.hasFiles(e)&&(e.preventDefault(),this.depth++,this.dragging=!0)}onDragOver(e){this.hasFiles(e)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)}onDragLeave(){this.depth=Math.max(0,this.depth-1),this.dragging=this.depth>0}onDrop(e){this.hasFiles(e)&&(e.preventDefault(),this.depth=0,this.dragging=!1,this.upload([...e.dataTransfer.files]))}status(e){let t=this.querySelector(`[data-fb-upload-status]`);t&&(t.textContent=e)}async upload(e){if(e.length===0||this.busy)return;e=this.replace||this.source?e.slice(0,1):e,this.busy=!0,this.querySelectorAll(`:scope > .fb-alert`).forEach(e=>e.remove());let t=[],n=[],r=[];for(let[i,a]of e.entries()){let o=t=>this.progress.replace(`{done}`,String(i+1)).replace(`{total}`,String(e.length)).replace(`{percent}`,String(t));this.status(o(0));let s=await B(this.url,a,this.folder,this.replace||null,this.source||null,(e,t)=>this.status(o(Math.round(e/Math.max(1,t)*100))));s.ok&&s.data.existing?r.push(this.existing.replace(`{name}`,s.data.fileName)):s.ok?t.push(s.data):n.push(`${a.name}: ${s.problem.errors?.[0]?.message??s.problem.detail}`)}this.busy=!1,this.status(``),r.length>0&&this.showAlert(r,`info`),n.length>0&&this.showAlert(n,`danger`),t.length!==0&&(this.dispatchEvent(new CustomEvent(`fb-uploaded`,{detail:{media:t},bubbles:!0})),this.refresh&&await f(this.refresh.split(/\s+/).filter(e=>e!==``)),this.done&&n.length===0&&g(this.done))}showAlert(e,t){let n=document.createElement(`div`);n.className=`fb-alert`,n.dataset.tone=t,n.setAttribute(`role`,t===`danger`?`alert`:`status`);let r=document.createElement(`ul`);for(let t of e){let e=document.createElement(`li`);e.textContent=t,r.append(e)}n.append(r),this.prepend(n)}};customElements.define(`fb-upload`,V);var H=.05,U=class extends e{static properties={x:{type:Number},y:{type:Number},label:{},position:{},disabled:{type:Boolean,reflect:!0}};constructor(){super(),this.x=.5,this.y=.5,this.label=`Focus point`,this.position=`{x} % from the left, {y} % from the top`,this.disabled=!1,this.marker=null,this.onClick=this.onClick.bind(this),this.onKeyDown=this.onKeyDown.bind(this)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.marker||(this.marker=document.createElement(`button`),this.marker.type=`button`,this.marker.className=`fb-focus__marker`,this.append(this.marker)),this.addEventListener(`click`,this.onClick),this.marker.addEventListener(`keydown`,this.onKeyDown)}disconnectedCallback(){this.removeEventListener(`click`,this.onClick),this.marker?.removeEventListener(`keydown`,this.onKeyDown),super.disconnectedCallback()}updated(){let e=Math.round(this.x*100),t=Math.round(this.y*100);this.marker.style.left=`${e}%`,this.marker.style.top=`${t}%`,this.marker.disabled=this.disabled,this.marker.setAttribute(`aria-label`,`${this.label}: ${this.position.replace(`{x}`,String(e)).replace(`{y}`,String(t))}`);for(let[e,t]of[[`focusX`,this.x],[`focusY`,this.y]]){let n=this.querySelector(`input[name="${e}"]`),r=String(Math.round(t*1e3)/1e3);n&&n.value!==r&&(n.value=r,this.rendered&&n.dispatchEvent(new Event(`input`,{bubbles:!0})))}this.rendered=!0}move(e,t){this.x=Math.min(1,Math.max(0,e)),this.y=Math.min(1,Math.max(0,t)),this.dispatchEvent(new CustomEvent(`fb-focus-change`,{detail:{x:this.x,y:this.y},bubbles:!0}))}onClick(e){let t=this.querySelector(`img`);if(this.disabled||!t||e.target===this.marker)return;let n=t.getBoundingClientRect();n.width!==0&&n.height!==0&&(this.move((e.clientX-n.left)/n.width,(e.clientY-n.top)/n.height),this.marker.focus())}onKeyDown(e){let t={ArrowLeft:[-.05,0],ArrowRight:[H,0],ArrowUp:[0,-.05],ArrowDown:[0,H]}[e.key];!this.disabled&&t&&(e.preventDefault(),this.move(this.x+t[0],this.y+t[1]))}};customElements.define(`fb-focus`,U);var Ee=120,De={search:`Search`,placeholder:`Search pages, media, users …`,close:`Close`,searching:`Searching …`,none:`Nothing found for “{q}”.`,found:`{count} hits`,failed:`The search did not answer. Try again.`,all:`Show all hits`,hint:`↑ ↓ to choose, ↵ to open, Esc to close`},Oe=()=>/mac|iphone|ipad/i.test(navigator.userAgentData?.platform??navigator.platform??``),W=class i extends e{static properties={src:{},shortcut:{type:Boolean},labels:{type:Object},static:{type:Boolean,reflect:!0},query:{},groups:{type:Object},state:{state:!0},active:{state:!0}};static styles=t`
        :host { display: contents; }

        dialog {
            width: min(var(--fb-size-dialog), calc(100% - var(--fb-space-8)));
            max-height: min(calc(var(--fb-size-dialog) * 1.1), calc(100% - var(--fb-space-16)));
            margin: var(--fb-space-16) auto auto;
            padding: 0;
            overflow: hidden;
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            background: var(--fb-surface);
            color: var(--fb-text);
            font-family: var(--fb-font-family);
            font-size: var(--fb-text-base);
            line-height: var(--fb-leading-normal);
            box-shadow: var(--fb-shadow-lg);
        }

        dialog[open] { display: flex; flex-direction: column; }

        dialog::backdrop { background: var(--fb-backdrop); }

        :host([static]) { display: block; }

        :host([static]) dialog { position: static; width: 100%; max-width: var(--fb-size-dialog); margin: 0; box-shadow: none; }

        form {
            display: flex;
            gap: var(--fb-space-3);
            align-items: center;
            padding: var(--fb-space-3) var(--fb-space-4);
            border-bottom: var(--fb-size-border) solid var(--fb-border);
        }

        svg { flex: none; inline-size: var(--fb-size-icon); block-size: var(--fb-size-icon); color: var(--fb-text-muted); }

        input {
            flex: 1;
            min-width: 0;
            min-height: var(--fb-size-control);
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            font-size: var(--fb-text-lg);
        }

        input:focus { outline: none; }

        input::-webkit-search-cancel-button { display: none; }

        .close {
            min-height: var(--fb-size-control-sm);
            padding: 0 var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: var(--fb-text-muted);
            font: inherit;
            font-size: var(--fb-text-sm);
            cursor: pointer;
        }

        .close:hover { background: var(--fb-surface-2); color: var(--fb-text); }

        .close:focus-visible, a:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }

        .results { flex: 1 1 auto; min-height: 0; padding: var(--fb-space-2); overflow-y: auto; }

        .results:empty { display: none; }

        .group {
            margin: 0;
            padding: var(--fb-space-3) var(--fb-space-3) var(--fb-space-1);
            color: var(--fb-text-muted);
            font-size: var(--fb-text-xs);
            font-weight: var(--fb-weight-semibold);
            letter-spacing: var(--fb-tracking-caps);
            text-transform: uppercase;
        }

        .option {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 0 var(--fb-space-3);
            align-items: baseline;
            min-height: var(--fb-size-control);
            padding: var(--fb-space-2) var(--fb-space-3);
            border-radius: var(--fb-radius-md);
            color: var(--fb-text);
            text-decoration: none;
        }

        .option:hover { background: var(--fb-surface-2); }

        .option[aria-selected="true"] { background: var(--fb-accent-soft); color: var(--fb-accent-text); }

        .title { font-weight: var(--fb-weight-medium); overflow-wrap: anywhere; }

        .meta { color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

        .excerpt {
            grid-column: 1 / -1;
            overflow: hidden;
            color: var(--fb-text-muted);
            font-size: var(--fb-text-sm);
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .footer {
            display: flex;
            flex-wrap: wrap;
            gap: var(--fb-space-2) var(--fb-space-4);
            align-items: center;
            justify-content: space-between;
            padding: var(--fb-space-3) var(--fb-space-4);
            border-top: var(--fb-size-border) solid var(--fb-border);
            color: var(--fb-text-muted);
            font-size: var(--fb-text-sm);
        }

        .footer a { color: var(--fb-accent-text); }

        .status:empty { display: none; }
    `;constructor(){super(),this.src=``,this.shortcut=!1,this.static=!1,this.labels={},this.query=``,this.groups=[],this.state=`idle`,this.active=-1,this.timer=0,this.request=null,this.onKey=this.onKey.bind(this)}connectedCallback(){super.connectedCallback(),this.static&&(this.state=`done`,this.active=0),this.shortcut&&document.addEventListener(`keydown`,this.onKey);for(let e of this.querySelectorAll(`[data-fb-keys]`))e.textContent=i.keys()}disconnectedCallback(){document.removeEventListener(`keydown`,this.onKey),super.disconnectedCallback()}get text(){return{...De,...this.labels}}static keys(){return Oe()?`⌘ K`:`Ctrl K`}open(){let e=this.renderRoot.querySelector(`dialog`);e&&!e.open&&(e.showModal(),this.renderRoot.querySelector(`input`).select())}close(){this.renderRoot.querySelector(`dialog`)?.close()}onKey(e){e.key.toLowerCase()===`k`&&(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&(e.preventDefault(),this.open())}onTrigger(e){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.open())}onInput(e){this.query=e.target.value,clearTimeout(this.timer),this.query.trim()===``?(this.request?.abort(),this.groups=[],this.state=`idle`,this.active=-1):(this.state=`searching`,this.timer=setTimeout(()=>this.find(this.query),Ee))}async find(e){this.request?.abort(),this.request=new AbortController;let t=new URL(this.src,location.href);t.searchParams.set(`q`,e);try{let n=await fetch(t,{headers:{Accept:`application/json`},credentials:`same-origin`,signal:this.request.signal});if(!n.ok)throw Error(String(n.status));let r=await n.json();if(e!==this.query)return;this.groups=Array.isArray(r?.data)?r.data:[],this.state=`done`,this.active=this.items().length>0?0:-1}catch(e){e.name!==`AbortError`&&(this.groups=[],this.state=`failed`,this.active=-1)}}items(){return this.groups.flatMap(e=>e.items??[])}onFieldKey(e){let t=this.items().length;(e.key===`ArrowDown`||e.key===`ArrowUp`)&&t>0&&(e.preventDefault(),this.active=e.key===`ArrowDown`?(this.active+1)%t:(this.active-1+t)%t,this.updateComplete.then(()=>this.renderRoot.querySelector(`[aria-selected="true"]`)?.scrollIntoView({block:`nearest`})))}onDialogKey(e){e.key===`Escape`&&!this.static&&(e.preventDefault(),e.stopPropagation(),this.close())}onSubmit(e){let t=this.items()[this.active];t&&this.state===`done`&&(e.preventDefault(),location.assign(t.url))}status(){let e=this.text,t=this.items().length;return{idle:``,searching:e.searching,failed:e.failed,done:t===0?e.none.replace(`{q}`,this.query.trim()):e.found.replace(`{count}`,String(t))}[this.state]}render(){let e=this.text,t=this.items(),i=-1;return n`
            <slot @click=${this.onTrigger}></slot>
            <dialog ?open=${this.static} aria-label=${e.search} @keydown=${this.onDialogKey} @close=${()=>this.dispatchEvent(new Event(`fb-search-close`))}>
                <form method="get" action=${this.src} role="search" @submit=${this.onSubmit}>
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/></svg>
                    <input type="search" name="q" autocomplete="off" spellcheck="false" maxlength="200"
                        role="combobox" aria-autocomplete="list" aria-controls="results" aria-expanded=${t.length>0?`true`:`false`}
                        aria-activedescendant=${this.active>=0?`option-${this.active}`:r}
                        aria-label=${e.search} placeholder=${e.placeholder} .value=${this.query}
                        @input=${this.onInput} @keydown=${this.onFieldKey}>
                    <button class="close" type="button" @click=${this.close}>${e.close}</button>
                </form>
                <div class="results" id="results" role="listbox" aria-label=${e.search}>${this.groups.map((e,t)=>n`<div role="group" aria-labelledby="group-${t}">
                    <p class="group" id="group-${t}" role="presentation">${e.title}</p>
                    ${(e.items??[]).map(e=>{i+=1;let t=i;return n`<a class="option" id="option-${t}" role="option" href=${e.url} tabindex="-1"
                            aria-selected=${t===this.active?`true`:`false`} @mousemove=${()=>{this.active=t}}>
                            <span class="title">${e.title}</span>${e.meta?n`<span class="meta">${e.meta}</span>`:r}
                            ${e.excerpt?n`<span class="excerpt">${e.excerpt}</span>`:r}
                        </a>`})}
                </div>`)}</div>
                <div class="footer">
                    <span class="status" role="status">${this.status()}</span>
                    ${this.state===`done`&&t.length>0?n`<a href=${`${this.src}?q=${encodeURIComponent(this.query.trim())}`}>${e.all}</a>`:n`<span>${e.hint}</span>`}
                </div>
            </dialog>
        `}};customElements.define(`fb-search`,W);var ke={help:`Help`,close:`Close`,open:`Open in the help`,loading:`Loading …`,failed:`The help could not be loaded. Try again.`,english:`This page is only available in English so far.`},G=t`
    .prose { display: flex; flex-direction: column; gap: var(--fb-space-3); line-height: var(--fb-leading-normal); }
    .prose > * { margin: 0; }
    .prose h2 { margin-block-start: var(--fb-space-4); font-size: var(--fb-text-lg); font-weight: var(--fb-weight-bold); line-height: var(--fb-leading-snug); }
    .prose h3, .prose h4, .prose h5, .prose h6 { margin-block-start: var(--fb-space-2); font-size: var(--fb-text-md); font-weight: var(--fb-weight-semibold); }
    .prose ul, .prose ol { display: flex; flex-direction: column; gap: var(--fb-space-1); padding-inline-start: var(--fb-space-6); }
    .prose a { color: var(--fb-accent-text); }
    .prose code { padding: 0 var(--fb-space-1); border-radius: var(--fb-radius-sm); background: var(--fb-surface-2); font-family: var(--fb-font-mono); font-size: var(--fb-text-sm); }
    .prose pre { padding: var(--fb-space-3); overflow-x: auto; border-radius: var(--fb-radius-md); background: var(--fb-surface-2); }
    .prose pre code { padding: 0; background: none; }
    .prose blockquote { padding: var(--fb-space-3) var(--fb-space-4); border-inline-start: var(--fb-size-indicator) solid var(--fb-accent); border-radius: var(--fb-radius-sm); background: var(--fb-accent-soft); }
    .prose blockquote > * { margin: 0; }
    .prose img { max-inline-size: 100%; height: auto; border: var(--fb-size-border) solid var(--fb-border); border-radius: var(--fb-radius-md); }
`,K=class extends e{static properties={src:{},base:{},labels:{type:Object},page:{state:!0},state:{state:!0}};static styles=[G,t`
        :host { display: contents; }

        dialog {
            position: fixed;
            inset: 0 0 0 auto;
            width: min(calc(var(--fb-size-dialog) * 0.8), 100%);
            max-width: 100%;
            height: 100%;
            max-height: 100%;
            margin: 0;
            padding: 0;
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-border);
            background: var(--fb-surface);
            color: var(--fb-text);
            font-family: var(--fb-font-family);
            font-size: var(--fb-text-base);
            box-shadow: var(--fb-shadow-lg);
        }

        :host(:dir(rtl)) dialog { inset: 0 auto 0 0; }

        dialog[open] { display: flex; flex-direction: column; }

        dialog::backdrop { background: var(--fb-backdrop); }

        header {
            display: flex;
            gap: var(--fb-space-3);
            align-items: center;
            justify-content: space-between;
            padding: var(--fb-space-3) var(--fb-space-4) var(--fb-space-3) var(--fb-space-6);
            border-bottom: var(--fb-size-border) solid var(--fb-border);
        }

        h2 { margin: 0; font-size: var(--fb-text-xl); font-weight: var(--fb-weight-bold); line-height: var(--fb-leading-snug); }

        .body { flex: 1; min-height: 0; padding: var(--fb-space-6); overflow-y: auto; }

        .note, .status { margin: 0 0 var(--fb-space-4); color: var(--fb-text-muted); font-size: var(--fb-text-sm); }

        footer { padding: var(--fb-space-3) var(--fb-space-6); border-top: var(--fb-size-border) solid var(--fb-border); font-size: var(--fb-text-sm); }

        footer a { color: var(--fb-accent-text); }

        .close {
            min-height: var(--fb-size-control-sm);
            padding: 0 var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: var(--fb-text-muted);
            font: inherit;
            font-size: var(--fb-text-sm);
            cursor: pointer;
        }

        .close:hover { background: var(--fb-surface-2); color: var(--fb-text); }

        .close:focus-visible, a:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }
    `];constructor(){super(),this.src=``,this.base=``,this.labels={},this.page=null,this.state=`idle`}get text(){return{...ke,...this.labels}}async open(e=this.src){let t=this.renderRoot.querySelector(`dialog`);t.open||t.showModal(),this.state=`loading`;try{let t=await fetch(e,{headers:{Accept:`application/json`},credentials:`same-origin`});if(!t.ok)throw Error(String(t.status));this.page=(await t.json()).data,this.state=`done`,await this.updateComplete,this.renderRoot.querySelector(`.body`).scrollTop=0,this.renderRoot.querySelector(`h2`)?.focus()}catch{this.page=null,this.state=`failed`}}close(){this.renderRoot.querySelector(`dialog`)?.close()}onTrigger(e){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.open())}onBodyClick(e){let t=e.composedPath().find(e=>e instanceof HTMLAnchorElement);if(!t||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=t.getAttribute(`href`)??``;if(n.startsWith(`#`)){e.preventDefault(),this.renderRoot.getElementById(decodeURIComponent(n.slice(1)))?.scrollIntoView({block:`start`});return}let r=new URL(t.href,location.href);this.base&&r.origin===location.origin&&r.pathname.startsWith(this.base)&&(e.preventDefault(),this.open(r.pathname).then(()=>r.hash&&this.renderRoot.getElementById(decodeURIComponent(r.hash.slice(1)))?.scrollIntoView({block:`start`})))}updated(){let e=this.renderRoot.querySelector(`.prose`);e&&this.page&&e.dataset.url!==this.page.url&&(e.innerHTML=this.page.html,e.dataset.url=this.page.url)}onKey(e){e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.close())}render(){let e=this.text,t=this.page;return n`
            <slot @click=${this.onTrigger}></slot>
            <dialog aria-labelledby="title" @keydown=${this.onKey}>
                <header>
                    <h2 id="title" tabindex="-1">${t?.title??e.help}</h2>
                    <button class="close" type="button" @click=${this.close}>${e.close}</button>
                </header>
                <div class="body" @click=${this.onBodyClick}>
                    ${this.state===`loading`?n`<p class="status" role="status">${e.loading}</p>`:r}
                    ${this.state===`failed`?n`<p class="status" role="alert">${e.failed}</p>`:r}
                    ${t&&t.translated===!1?n`<p class="note">${e.english}</p>`:r}
                    ${t&&this.state===`done`?n`<div class="prose"></div>`:r}
                </div>
                ${t?n`<footer><a href=${t.url}>${e.open}</a></footer>`:r}
            </dialog>
        `}};customElements.define(`fb-help`,K);var Ae={info:a`<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`,search:a`<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>`,pencil:a`<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>`,external:a`<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>`,collapse:a`<path d="m6 9 6 6 6-6"/>`,expand:a`<path d="m9 18 6-6-6-6"/>`,user:a`<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,signOut:a`<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>`,lock:a`<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,history:a`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>`,undo:a`<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>`,bold:a`<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>`,italic:a`<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>`,heading:a`<path d="M6 12h12"/><path d="M6 20V4"/><path d="M18 20V4"/>`,outline:a`<path d="M8 5h13"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="M3 10a2 2 0 0 0 2 2h3"/><path d="M3 5v12a2 2 0 0 0 2 2h3"/>`,list:a`<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>`,ordered:a`<path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/>`,quote:a`<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>`,direction:a`<path d="M10 3v11"/><path d="M10 9H7a1 1 0 0 1 0-6h8"/><path d="M14 3v11"/><path d="m18 14 4 4H2"/><path d="m22 18-4 4"/>`,alignLeft:a`<path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/>`,alignCenter:a`<path d="M21 5H3"/><path d="M17 12H7"/><path d="M19 19H5"/>`,alignRight:a`<path d="M21 5H3"/><path d="M21 12H9"/><path d="M21 19H7"/>`,link:a`<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`,close:a`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,left:a`<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`,right:a`<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`,up:a`<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>`,down:a`<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>`,parent:a`<path d="M20 20v-7a4 4 0 0 0-4-4H4"/><path d="M9 14 4 9l5-5"/>`,copy:a`<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`,trash:a`<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,sparkles:a`<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>`,eraser:a`<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>`,crop:a`<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>`,focus:a`<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>`,alt:a`<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>`,settings:a`<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>`,plus:a`<path d="M5 12h14"/><path d="M12 5v14"/>`,eye:a`<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>`,eyeOff:a`<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>`,insertAbove:a`<path d="M5 3h14"/><path d="m18 13-6-6-6 6"/><path d="M12 7v14"/>`,image:a`<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>`,video:a`<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>`,file:a`<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`,symbol:a`<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>`,code:a`<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>`,palette:a`<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>`,restore:a`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>`,warning:a`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,comment:a`<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>`,check:a`<path d="M20 6 9 17l-5-5"/>`,more:a`<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>`,text:a`<path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/>`,header:a`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>`,teaser:a`<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/>`,callout:a`<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>`,form:a`<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>`,drag:a`<circle cx="9" cy="5" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="19" r="1"/>`,devices:a`<rect width="10" height="14" x="3" y="8" rx="2"/><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4"/><path d="M8 18h.01"/>`,elements:a`<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`,structure:a`<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 17.5h7"/><path d="M17.5 14v7"/>`,columns:a`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>`,block:a`<rect width="18" height="18" x="3" y="3" rx="2"/>`,table:a`<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>`,headerRow:a`<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 10h18"/><path d="M5 7h14" stroke-width="3"/><path d="M10 10v10"/>`,headerColumn:a`<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M10 4v16"/><path d="M6.5 6v12" stroke-width="3"/><path d="M10 12h11"/>`,navigation:a`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 8h10"/><path d="M7 12h10"/><path d="M7 16h10"/>`,places:a`<rect x="3" y="4" width="18" height="6" rx="1.5" stroke-dasharray="3 2"/><rect x="3" y="14" width="18" height="6" rx="1.5" stroke-dasharray="3 2"/>`};function q(e){return n`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${Ae[e]}</svg>`}var je=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),Me=function(e){return`/`+e},Ne={},Pe=function(e){return e.pathname.endsWith(`.css`)},Fe=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Ie=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Me(t,n);let r=s(t),i=Pe(r);return Fe(Ne,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:je,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Le={formatting:`Formatting`,heading:`Heading`,subheading:`Subheading`,bold:`Bold`,italic:`Italic`,list:`List`,ordered:`Numbered list`,quote:`Quote`,link:`Link`,address:`Address of the link`,apply:`Apply`,remove:`Remove the link`,cancel:`Cancel`,loading:`Loading the editor …`},Re=[{name:`heading`,icon:`heading`,active:e=>e.isActive(`heading`,{level:1}),run:e=>e.toggleHeading({level:1})},{name:`subheading`,icon:`heading`,small:!0,active:e=>e.isActive(`heading`,{level:2}),run:e=>e.toggleHeading({level:2})},{name:`bold`,icon:`bold`,active:e=>e.isActive(`bold`),run:e=>e.toggleBold()},{name:`italic`,icon:`italic`,active:e=>e.isActive(`italic`),run:e=>e.toggleItalic()},{name:`list`,icon:`list`,active:e=>e.isActive(`bulletList`),run:e=>e.toggleBulletList()},{name:`ordered`,icon:`ordered`,active:e=>e.isActive(`orderedList`),run:e=>e.toggleOrderedList()},{name:`quote`,icon:`quote`,active:e=>e.isActive(`blockquote`),run:e=>e.toggleBlockquote()}],J=class extends HTMLElement{connectedCallback(){this.started||(this.started=!0,this.input=this.querySelector(`input`),this.labels={...Le,...JSON.parse(this.getAttribute(`labels`)||`{}`)},this.linking=null,this.frame=document.createElement(`div`),this.frame.className=`fb-rich-text__frame`,this.append(this.frame),this.paint(),this.load())}disconnectedCallback(){queueMicrotask(()=>{this.isConnected||(this.editor?.destroy(),this.editor=null,this.started=!1,this.frame?.remove())})}async load(){let{clean:e,contentOf:t,createEditor:n}=await Ie(async()=>{let{clean:e,contentOf:t,createEditor:n}=await import(`./chunks/richtext-oNH2gbpR.js`);return{clean:e,contentOf:t,createEditor:n}},[]),r=document.createElement(`div`);r.className=`fb-rich-text__content`,r.dataset.fbHeadings=`2`,this.clean=e,this.content=r;let i=null;try{i=JSON.parse(this.input?.value||`null`)}catch{i=null}this.editor=n(r,t(i),{update:()=>this.store(),selection:()=>this.paint(),blur:()=>this.paint()});let a=this.editor.view.dom;a.setAttribute(`role`,`textbox`),a.setAttribute(`aria-multiline`,`true`),this.hasAttribute(`labelledby`)&&a.setAttribute(`aria-labelledby`,this.getAttribute(`labelledby`)),this.input?.disabled&&this.editor.setEditable(!1),this.paint()}store(){this.input&&this.editor&&(this.input.value=JSON.stringify(this.editor.isEmpty?{type:`doc`,content:[]}:this.clean(this.editor.getJSON())),this.input.dispatchEvent(new Event(`input`,{bubbles:!0})),this.input.dispatchEvent(new Event(`change`,{bubbles:!0})),this.paint())}run(e){e.run(this.editor.chain().focus()).run()}openLink(){this.linking={href:this.editor.getAttributes(`link`).href??``},this.paint(),this.querySelector(`.fb-rich-text__link input`)?.focus()}applyLink(e){e.preventDefault();let t=this.querySelector(`.fb-rich-text__link input`)?.value.trim()??``,n=this.editor.chain().focus().extendMarkRange(`link`);(t===``?n.unsetLink():n.setLink({href:t})).run(),this.linking=null,this.paint()}closeLink(){this.linking=null,this.paint(),this.editor?.commands.focus()}onLinkKey(e){e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.closeLink())}paint(){let e=this.editor,t=this.labels,a=!e||this.input?.disabled;i(n`
            <div class="fb-rich-text__toolbar" role="toolbar" aria-label=${t.formatting}>
                ${Re.map(r=>n`<button class="fb-rich-text__tool${r.small?` fb-rich-text__tool--small`:``}" type="button" title=${t[r.name]} aria-label=${t[r.name]}
                    aria-pressed=${e?String(r.active(e)):`false`} ?disabled=${a} @mousedown=${e=>e.preventDefault()} @click=${()=>this.run(r)}>${q(r.icon)}</button>`)}
                <button class="fb-rich-text__tool" type="button" title=${t.link} aria-label=${t.link} aria-pressed=${e?String(e.isActive(`link`)):`false`}
                    ?disabled=${a} @mousedown=${e=>e.preventDefault()} @click=${()=>this.openLink()}>${q(`link`)}</button>
            </div>
            ${this.linking?n`<div class="fb-rich-text__link" @keydown=${e=>this.onLinkKey(e)}>
                <input class="fb-input" type="url" dir="ltr" aria-label=${t.address} placeholder="https://" .value=${this.linking.href} @keydown=${e=>e.key===`Enter`&&this.applyLink(e)}>
                <button class="fb-button fb-button--primary fb-button--small" type="button" @click=${e=>this.applyLink(e)}>${t.apply}</button>
                ${this.linking.href?n`<button class="fb-button fb-button--ghost fb-button--small" type="button" @click=${()=>{this.querySelector(`.fb-rich-text__link input`).value=``,this.applyLink(new Event(`click`))}}>${t.remove}</button>`:r}
                <button class="fb-button fb-button--ghost fb-button--small" type="button" @click=${()=>this.closeLink()}>${t.cancel}</button>
            </div>`:r}
            ${e?r:n`<p class="fb-rich-text__status" role="status">${t.loading}</p>`}
        `,this.frame),this.content&&this.content.parentNode!==this.frame&&this.frame.append(this.content)}};customElements.define(`fb-rich-text`,J);var ze=24,Be=300,Ve={choose:`Choose an image`,change:`Change`,remove:`Remove`,title:`Choose an image`,search:`Search the media`,more:`Show more`,close:`Close`,alt:`Alternative text`,altHint:`What the image shows, for people who cannot see it.`,decorative:`Decoration only`,decorativeHint:`The image says nothing the text does not, so screen readers skip it. Not for logos, linked images or pictures that carry information.`,none:`No images found.`,loading:`Loading …`,failed:`The media could not be loaded. Try again.`,text:`Text of the link`,textHint:`Empty for the title of the file.`},Y=class extends e{static properties={src:{},kind:{},preview:{},file:{},labels:{type:Object},value:{state:!0},state:{state:!0}};static styles=t`
        :host { display: block; }

        .chosen { display: flex; flex-wrap: wrap; gap: var(--fb-space-4); align-items: flex-start; }

        figure { display: flex; flex-direction: column; gap: var(--fb-space-1); margin: 0; }

        figure img {
            display: block;
            inline-size: calc(var(--fb-size-dialog) * 0.3);
            max-inline-size: 100%;
            block-size: auto;
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface-2);
        }

        figcaption { color: var(--fb-text-muted); font-size: var(--fb-text-sm); overflow-wrap: anywhere; }

        .side { display: flex; flex: 1; flex-direction: column; gap: var(--fb-space-3); min-inline-size: min(100%, calc(var(--fb-size-dialog) * 0.4)); }

        label { font-weight: var(--fb-weight-medium); font-size: var(--fb-text-sm); }
        label.check { display: flex; align-items: center; gap: var(--fb-space-2); font-weight: var(--fb-weight-regular); }

        .hint { margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-sm); }

        input[type="search"], input[type="text"] {
            box-sizing: border-box;
            inline-size: 100%;
            min-block-size: var(--fb-size-control);
            padding: 0 var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: var(--fb-text);
            font: inherit;
        }

        .buttons { display: flex; flex-wrap: wrap; gap: var(--fb-space-2); }

        button {
            min-block-size: var(--fb-size-control-sm);
            padding: 0 var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: var(--fb-text);
            font: inherit;
            font-size: var(--fb-text-sm);
            cursor: pointer;
        }

        button:hover { background: var(--fb-surface-2); }

        button:disabled { cursor: not-allowed; opacity: 0.6; }

        button:focus-visible, input:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }

        dialog {
            box-sizing: border-box;
            inline-size: min(var(--fb-size-dialog), 100% - 2 * var(--fb-space-4));
            max-block-size: calc(100% - 2 * var(--fb-space-6));
            padding: 0;
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            background: var(--fb-surface);
            color: var(--fb-text);
            font-family: var(--fb-font-family);
            font-size: var(--fb-text-base);
            box-shadow: var(--fb-shadow-lg);
        }

        dialog[open] { display: flex; flex-direction: column; }

        dialog::backdrop { background: var(--fb-backdrop); }

        header { display: flex; gap: var(--fb-space-3); align-items: center; justify-content: space-between; padding: var(--fb-space-4) var(--fb-space-6); border-block-end: var(--fb-size-border) solid var(--fb-border); }

        h2 { margin: 0; font-size: var(--fb-text-lg); font-weight: var(--fb-weight-bold); }

        .body { display: flex; flex: 1 1 auto; flex-direction: column; gap: var(--fb-space-4); min-block-size: 0; padding: var(--fb-space-4) var(--fb-space-6) var(--fb-space-6); overflow-y: auto; }

        ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(var(--fb-size-dialog) * 0.2), 1fr)); gap: var(--fb-space-3); margin: 0; padding: 0; list-style: none; }

        ul button { display: flex; flex-direction: column; gap: var(--fb-space-1); inline-size: 100%; padding: var(--fb-space-1); text-align: start; }

        ul button[aria-pressed="true"] { border-color: var(--fb-accent); outline: var(--fb-size-focus) solid var(--fb-accent); }

        ul img { display: block; inline-size: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: var(--fb-radius-sm); background: var(--fb-surface-2); }

        ul span { overflow: hidden; color: var(--fb-text-muted); font-size: var(--fb-text-sm); text-overflow: ellipsis; white-space: nowrap; }

        .status { margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-sm); }
    `;constructor(){super(),this.src=``,this.kind=`image`,this.preview=``,this.file=``,this.labels={},this.value=null,this.state={query:``,items:[],total:0,page:0,loading:!1,failed:!1},this.timer=null}get text(){return{...Ve,...this.labels}}get document(){return this.kind===`document`}get input(){return this.querySelector(`input`)}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(this.input?.value||`{}`);this.value=e&&typeof e.media==`string`?e:null}catch{this.value=null}}store(e){this.value=e,this.input&&(this.input.value=JSON.stringify(e??{}),this.input.dispatchEvent(new Event(`input`,{bubbles:!0})),this.input.dispatchEvent(new Event(`change`,{bubbles:!0})))}open(){this.renderRoot.querySelector(`dialog`).showModal(),this.renderRoot.querySelector(`input[type="search"]`)?.focus(),this.state.page===0&&this.load(1)}close(){this.renderRoot.querySelector(`dialog`)?.close(),this.renderRoot.querySelector(`.open`)?.focus()}async load(e){let t=new URLSearchParams({page:String(e),perPage:String(ze),kind:this.document?`document`:`image`}),n=this.state.query.trim();n!==``&&t.set(`search`,n),this.state={...this.state,loading:!0,failed:!1};let r=null;try{let e=await fetch(this.src+`?`+t,{headers:{Accept:`application/json`},credentials:`same-origin`});r=e.ok?await e.json():null}catch{r=null}if(n!==this.state.query.trim())return;let i=r?.data?.items??[];this.state={...this.state,loading:!1,failed:r===null,page:e,total:r?.data?.total??0,items:e===1?i:[...this.state.items,...i]}}search(e){this.state={...this.state,query:e},clearTimeout(this.timer),this.timer=setTimeout(()=>this.load(1),Be)}choose(e){this.preview=e.preview,this.file=e.fileName;let t=this.value?.media===e.id;this.store(this.document?{media:e.id,...t&&this.value.text?{text:this.value.text}:{}}:{media:e.id,...(t?this.value.decorative===!0:e.decorative===!0)?{decorative:!0}:{alt:t?this.value.alt??``:``}}),this.close()}remove(){this.preview=``,this.file=``,this.store(null)}onKey(e){e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.close())}render(){let e=this.text,t=this.input?.disabled??!1,i=this.value;return n`
            <slot></slot>
            ${i?n`<div class="chosen">
                <figure>${this.preview&&!this.document?n`<img src=${this.preview} alt="" decoding="async">`:r}<figcaption>${this.file||i.media}</figcaption></figure>
                <div class="side">
                    ${this.document?n`<label for="text">${e.text}</label>
                    <input id="text" type="text" maxlength="200" aria-describedby="text-hint" .value=${i.text??``} ?disabled=${t}
                        @input=${e=>this.store({...i,text:e.target.value})}>
                    <p class="hint" id="text-hint">${e.textHint}</p>`:n`<label for="alt">${e.alt}</label>
                    <input id="alt" type="text" maxlength="500" aria-describedby="alt-hint" .value=${i.decorative===!0?``:i.alt??``} ?disabled=${t||i.decorative===!0}
                        @input=${e=>this.store({...i,alt:e.target.value})}>
                    <p class="hint" id="alt-hint">${e.altHint}</p>
                    <label class="check"><input type="checkbox" .checked=${i.decorative===!0} ?disabled=${t} aria-describedby="decorative-hint"
                        @change=${e=>this.store(e.target.checked?{media:i.media,decorative:!0}:{media:i.media,alt:``})}>${e.decorative}</label>
                    <p class="hint" id="decorative-hint">${e.decorativeHint}</p>`}
                    <div class="buttons">
                        <button class="open" type="button" ?disabled=${t} @click=${()=>this.open()}>${e.change}</button>
                        <button type="button" ?disabled=${t} @click=${()=>this.remove()}>${e.remove}</button>
                    </div>
                </div>
            </div>`:n`<button class="open" type="button" ?disabled=${t} @click=${()=>this.open()}>${e.choose}</button>`}
            <dialog aria-labelledby="title" @keydown=${this.onKey}>
                <header>
                    <h2 id="title">${e.title}</h2>
                    <button type="button" @click=${()=>this.close()}>${e.close}</button>
                </header>
                <div class="body">
                    <input type="search" aria-label=${e.search} placeholder=${e.search} .value=${this.state.query} @input=${e=>this.search(e.target.value)}>
                    ${this.state.failed?n`<p class="status" role="alert">${e.failed}</p>`:r}
                    ${this.state.items.length>0?n`<ul>${this.state.items.map(e=>n`<li><button type="button" aria-pressed=${String(e.id===i?.media)} @click=${()=>this.choose(e)}>
                        ${this.document?r:n`<img src=${e.preview} alt="" loading="lazy" decoding="async">`}<span>${e.fileName}</span></button></li>`)}</ul>`:r}
                    ${!this.state.loading&&!this.state.failed&&this.state.page>0&&this.state.items.length===0?n`<p class="status">${e.none}</p>`:r}
                    ${this.state.loading?n`<p class="status" role="status">${e.loading}</p>`:r}
                    ${!this.state.loading&&this.state.items.length<this.state.total?n`<div><button type="button" @click=${()=>this.load(this.state.page+1)}>${e.more}</button></div>`:r}
                </div>
            </dialog>
        `}};customElements.define(`fb-image-input`,Y);var He=0,X=class extends e{static properties={label:{}};constructor(){super(),this.label=``,this.unsaved=document.body?.dataset.fbUnsaved||`Not saved`,this.errors=document.body?.dataset.fbTabErrors||`Errors: {count}`,this.tabs=[],this.panels=[],this.bar=null,this.observer=new MutationObserver(e=>{e.some(e=>!this.bar?.contains(e.target))&&this.scheduleMarks()}),this.pending=!1,this.onReveal=this.onReveal.bind(this),this.onKey=this.onKey.bind(this)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.build(),this.addEventListener(`fb-reveal`,this.onReveal),this.observer.observe(this,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`data-fb-changed`,`aria-invalid`]})}disconnectedCallback(){this.observer.disconnect(),this.removeEventListener(`fb-reveal`,this.onReveal),super.disconnectedCallback()}build(){if(this.bar)return;let e=[...this.children].filter(e=>e.tagName===`SECTION`&&e.id||e.tagName===`A`&&e.hasAttribute(`href`)),t=`fb-tab-panels-${++He}`;this.bar=document.createElement(`div`),this.bar.className=`fb-tabs fb-tab-panels__bar`,this.bar.setAttribute(`role`,`tablist`),this.label&&this.bar.setAttribute(`aria-label`,this.label),this.panels=e.map(e=>e.tagName===`SECTION`?e:null),this.tabs=e.map((e,n)=>e.tagName===`SECTION`?this.panelTab(e,`${t}-${n}`,n):this.linkTab(e)),this.bar.append(...this.tabs),this.bar.addEventListener(`keydown`,this.onKey),this.prepend(this.bar);let n=this.panels.findIndex(e=>e&&`#`+e.id===window.location.hash),r=this.panels.findIndex(e=>e!==null);this.tabs.forEach(e=>{e.tabIndex=-1}),r<0?this.tabs[0]&&(this.tabs[0].tabIndex=0):(this.select(n>=0?n:r,{address:!1}),this.marks())}panelTab(e,t,n){let r=e.querySelector(`:scope > :is(h2, h3, h4)`),i=r?.textContent.trim()||e.id,a=document.createElement(`button`);a.type=`button`,a.className=`fb-tabs__tab`,a.id=t,a.setAttribute(`role`,`tab`),a.setAttribute(`aria-controls`,e.id);let o=r?.querySelector(`.fb-icon`);o&&a.append(o.cloneNode(!0));let s=document.createElement(`span`);s.textContent=i,a.append(s),this.count(a,e);let c=document.createElement(`span`);c.className=`fb-tabs__dot`,c.hidden=!0;let l=document.createElement(`span`);l.className=`fb-tabs__errors`,l.hidden=!0,l.setAttribute(`aria-hidden`,`true`);let u=document.createElement(`span`);return u.className=`fb-tabs__state`,u.id=`${a.id}-state`,u.hidden=!0,a.append(c,l,u),a.addEventListener(`click`,()=>this.select(n)),r?.classList.add(`fb-visually-hidden`),e.setAttribute(`role`,`tabpanel`),e.setAttribute(`aria-labelledby`,a.id),e.dataset.fbPanel=i,a}linkTab(e){return e.classList.add(`fb-tabs__tab`),e.setAttribute(`role`,`tab`),e.setAttribute(`aria-selected`,`false`),e.addEventListener(`keydown`,t=>{t.key===` `&&(t.preventDefault(),e.click())}),e.querySelector(`.fb-tabs__count`)||this.count(e,e),e}count(e,t){if(t.dataset.count===void 0||t.dataset.count===``)return;let n=document.createElement(`span`);n.className=`fb-tabs__count`,n.textContent=t.dataset.count,e.append(n)}select(e,{focus:t=!1,address:n=!0}={}){let r=this.panels[e];if(!r)return;this.tabs.forEach((t,n)=>{let r=n===e;t.setAttribute(`aria-selected`,r?`true`:`false`),t.tabIndex=r?0:-1,this.panels[n]&&(this.panels[n].hidden=!r)});let i=this.tabs[e];this.bar.scrollLeft=Math.max(0,Math.min(this.bar.scrollLeft,i.offsetLeft),i.offsetLeft+i.offsetWidth-this.bar.clientWidth),t&&i.focus(),n&&window.location.hash!==`#`+r.id&&window.history.replaceState(window.history.state,``,`#`+r.id);for(let e of document.querySelectorAll(`a[data-fb-keeps-tab]`))e.href=e.href.split(`#`)[0]+`#`+r.id;this.dispatchEvent(new CustomEvent(`fb-tab-change`,{detail:{id:r.id},bubbles:!0}))}onKey(e){let t=this.tabs.indexOf(e.target);if(t<0||e.altKey||e.ctrlKey||e.metaKey)return;let n=getComputedStyle(this).direction===`rtl`?1:-1,r={ArrowLeft:t+n,ArrowRight:t-n,Home:0,End:this.tabs.length-1}[e.key];if(r===void 0)return;e.preventDefault();let i=(r+this.tabs.length)%this.tabs.length;this.panels[i]?this.select(i,{focus:!0}):this.tabs[i].focus()}onReveal(e){let t=this.panels.findIndex(t=>t?.contains(e.target));t>=0&&this.panels[t].hidden&&this.select(t)}scheduleMarks(){this.pending||(this.pending=!0,queueMicrotask(()=>{this.pending=!1,this.marks()}))}marks(){this.panels.forEach((e,t)=>{if(!e)return;let n=this.tabs[t],r=e.querySelectorAll(`[aria-invalid="true"]`).length,i=r===0&&e.querySelector(`[data-fb-changed]`)!==null,a=n.querySelector(`.fb-tabs__errors`),o=n.querySelector(`.fb-tabs__state`),s=r>0?this.errors.replace(`{count}`,String(r)):i?this.unsaved:``;a.hidden=r===0,n.querySelector(`.fb-tabs__dot`).hidden=!i,n.toggleAttribute(`data-invalid`,r>0),a.textContent!==String(r)&&(a.textContent=String(r)),o.textContent!==s&&(o.textContent=s),s===``?n.removeAttribute(`aria-describedby`):n.getAttribute(`aria-describedby`)!==o.id&&n.setAttribute(`aria-describedby`,o.id)})}};customElements.define(`fb-tab-panels`,X);var Z=`.fb-dropdown__item:not([aria-disabled="true"])`,Q=8,Ue=class extends HTMLElement{connectedCallback(){this.addEventListener(`toggle`,this.onToggle,!0),this.addEventListener(`keydown`,this.onKeydown),this.addEventListener(`click`,this.onClick),this.menu?.matches(`:popover-open`)&&this.onToggle({target:this.menu,newState:`open`})}disconnectedCallback(){this.unwatch()}get button(){return this.querySelector(`[popovertarget]`)}get menu(){return this.querySelector(`.fb-dropdown__menu`)}onToggle=e=>{let t=this.menu;if(e.target!==t)return;let n=e.newState===`open`;this.button?.setAttribute(`aria-expanded`,String(n)),n?(this.place(t),t.querySelector(Z)?.focus({preventScroll:!0}),this.watch()):this.unwatch()};onClick=e=>{e.target instanceof Element&&e.target.closest(Z)&&setTimeout(()=>this.hide())};onKeydown=e=>{let t=this.menu;if(!t?.matches(`:popover-open`)||!t.contains(e.target))return;let n=[...t.querySelectorAll(Z)],r=n.indexOf(document.activeElement),i=null;switch(e.key){case`ArrowDown`:i=n[(r+1)%n.length];break;case`ArrowUp`:i=n[(r-1+n.length)%n.length];break;case`Home`:i=n[0];break;case`End`:i=n.at(-1);break;case`Tab`:this.hide(),this.button?.focus();return;default:return}e.preventDefault(),i?.focus()};place(e){let t=this.button;if(!t)return;let n=t.getBoundingClientRect(),r=getComputedStyle(this).direction===`rtl`,i=e.offsetWidth,a=e.offsetHeight,o=r?n.left:n.right-i,s=n.bottom;o=Math.max(Q,Math.min(o,window.innerWidth-i-Q)),s+a>window.innerHeight-Q&&n.top-a>Q&&(s=n.top-a-Q),e.style.top=`${s}px`,e.style.left=`${o}px`,this.placedAt={top:n.top,left:n.left}}hide(){let e=this.menu;e?.matches(`:popover-open`)&&e.hidePopover()}close=()=>this.hide();follow=()=>{let e=this.button?.getBoundingClientRect();(!e||!this.placedAt||Math.abs(e.top-this.placedAt.top)>1||Math.abs(e.left-this.placedAt.left)>1)&&this.hide()};watch(){window.addEventListener(`scroll`,this.follow,{capture:!0,passive:!0}),window.addEventListener(`resize`,this.close,{passive:!0})}unwatch(){window.removeEventListener(`scroll`,this.follow,{capture:!0}),window.removeEventListener(`resize`,this.close)}};customElements.define(`fb-dropdown`,Ue);var We={assistant:`Assistant`,close:`Close`,restart:`New conversation`,intro:`Ask how something works, or say what to change. Changes land in drafts, you publish them.`,message:`Your message`,placeholder:`E.g. Which pages have no description?`,send:`Send`,thinking:`Thinking …`,failed:`The assistant could not answer. Try again.`,tooMany:`The assistant stopped after many steps. Write how it should go on.`,tooLong:`The answer got too long and was cut.`,refused:`The AI declined this request.`,confirm:`Confirm: {name}`,run:`Run`,decline:`Decline`,declined:`Declined`,undo:`Undo`,undone:`Undone`,searching:`Searches for “{query}”`,finding:`Looks for tools: {query}`,helpList:`Looks into the help`,helpShow:`Reads the help`,tree:`Reads the sitemap`,runs:`Runs {name}`,reads:`Reads {name}`,error:`failed`,costs:`Every answer costs and counts towards the monthly limit of the AI.`},Ge=25,Ke=3e4,qe=`fb-assistant`,Je=`The person declined to run this. Do not try it again unless they ask.`,Ye=`This tool does not exist or the person may not run it. Find tools with action_find.`;function Xe(e){let t=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),n=e=>t(e).replace(/`([^`]+)`/g,`<code>$1</code>`).replace(/\*\*([^*]+)\*\*/g,`<strong>$1</strong>`).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(e,t,n)=>/^(https?:\/\/|\/(?!\/))/i.test(n.replace(/&amp;/g,`&`))?`<a href="${n}">${t}</a>`:t),r=[],i=null;for(let t of String(e).split(`
`)){let e=t.match(/^\s*(?:[-*]|(\d+)\.)\s+(.*)$/);if(e){let t=e[1]?`ol`:`ul`;i&&i.tag===t||(i={tag:t,items:[]},r.push(i)),i.items.push(n(e[2]));continue}i=null;let a=t.match(/^#{1,6}\s+(.*)$/);a?r.push({tag:`p`,text:`<strong>${n(a[1])}</strong>`}):t.trim()===``?r.push(null):r.length>0&&r[r.length-1]?.tag===`p`&&!r[r.length-1].heading?r[r.length-1].text+=`<br>`+n(t):r.push({tag:`p`,text:n(t)})}return r.filter(Boolean).map(e=>e.items?`<${e.tag}>${e.items.map(e=>`<li>${e}</li>`).join(``)}</${e.tag}>`:`<p>${e.text}</p>`).join(``)}function Ze(e,t=``,n=new URLSearchParams){for(let[r,i]of Object.entries(e??{})){let a=t?`${t}[${Array.isArray(e)?``:r}]`:r;i!=null&&(typeof i==`object`?Ze(i,a,n):n.append(a,typeof i==`boolean`?i?`true`:`false`:String(i)))}return n}var $=class extends e{static properties={queries:{},labels:{type:Object},static:{type:Boolean},sample:{type:Object},messages:{state:!0},calls:{state:!0},busy:{state:!0},problem:{state:!0}};static styles=[G,t`
        :host { display: contents; }

        dialog {
            position: fixed;
            inset: 0 0 0 auto;
            width: min(calc(var(--fb-size-dialog) * 0.8), 100%);
            max-width: 100%;
            height: 100%;
            max-height: 100%;
            margin: 0;
            padding: 0;
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-border);
            background: var(--fb-surface);
            color: var(--fb-text);
            font-family: var(--fb-font-family);
            font-size: var(--fb-text-base);
            box-shadow: var(--fb-shadow-lg);
        }

        :host(:dir(rtl)) dialog { inset: 0 auto 0 0; }

        dialog[open], .static { display: flex; flex-direction: column; }

        .static {
            max-width: calc(var(--fb-size-dialog) * 0.8);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: var(--fb-text);
        }

        dialog::backdrop { background: var(--fb-backdrop); }

        header {
            display: flex;
            gap: var(--fb-space-2);
            align-items: center;
            padding: var(--fb-space-3) var(--fb-space-4) var(--fb-space-3) var(--fb-space-6);
            border-bottom: var(--fb-size-border) solid var(--fb-border);
        }

        h2 { flex: 1; margin: 0; font-size: var(--fb-text-xl); font-weight: var(--fb-weight-bold); line-height: var(--fb-leading-snug); }

        .log { display: flex; flex: 1; flex-direction: column; gap: var(--fb-space-3); min-height: 0; padding: var(--fb-space-4) var(--fb-space-6); overflow-y: auto; }

        .intro, .hint { margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-sm); }

        .user {
            align-self: flex-end;
            max-width: 85%;
            margin: 0;
            padding: var(--fb-space-2) var(--fb-space-3);
            border-radius: var(--fb-radius-md);
            background: var(--fb-accent-soft);
            white-space: pre-wrap;
        }

        .step { display: flex; gap: var(--fb-space-2); align-items: center; margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-sm); }

        .step--failed { color: var(--fb-danger-text); }

        .card {
            display: flex;
            flex-direction: column;
            gap: var(--fb-space-2);
            padding: var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-warning-border);
            border-radius: var(--fb-radius-md);
            background: var(--fb-warning-bg);
            color: var(--fb-warning-text);
        }

        .card p { margin: 0; font-weight: var(--fb-weight-semibold); }

        .card dl { display: grid; grid-template-columns: auto 1fr; gap: var(--fb-space-1) var(--fb-space-3); margin: 0; font-size: var(--fb-text-sm); }

        .card dt { font-weight: var(--fb-weight-medium); }

        .card dd { margin: 0; overflow-wrap: anywhere; }

        .actions { display: flex; gap: var(--fb-space-2); }

        .status, .alert { margin: 0; font-size: var(--fb-text-sm); }

        .alert { color: var(--fb-danger-text); }

        form { display: flex; flex-direction: column; gap: var(--fb-space-2); padding: var(--fb-space-3) var(--fb-space-6) var(--fb-space-4); border-top: var(--fb-size-border) solid var(--fb-border); }

        label { font-size: var(--fb-text-sm); font-weight: var(--fb-weight-medium); }

        textarea {
            box-sizing: border-box;
            width: 100%;
            min-height: calc(var(--fb-size-control) * 2);
            padding: var(--fb-space-2) var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: var(--fb-text);
            font: inherit;
            resize: vertical;
        }

        .row { display: flex; gap: var(--fb-space-2); align-items: center; justify-content: space-between; }

        button {
            min-height: var(--fb-size-control-sm);
            padding: 0 var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: var(--fb-text);
            font: inherit;
            font-size: var(--fb-text-sm);
            cursor: pointer;
        }

        button:hover { background: var(--fb-surface-2); }

        button.primary { border-color: var(--fb-accent); background: var(--fb-accent); color: var(--fb-on-accent); }

        button.primary:hover { background: var(--fb-accent-hover); }

        button:disabled { cursor: default; opacity: 0.6; }

        button.link { min-height: auto; padding: 0; border: 0; background: none; color: var(--fb-accent-text); text-decoration: underline; }

        button:focus-visible, textarea:focus-visible, a:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }
    `];constructor(){super(),this.queries=``,this.labels={},this.messages=[],this.calls={},this.busy=!1,this.problem=null,this.rounds=0,this.static=!1,this.sample=null}get text(){return{...We,...this.labels}}say(e,t={}){return String(this.text[e]??e).replace(/\{(\w+)\}/g,(e,n)=>t[n]??e)}connectedCallback(){if(super.connectedCallback(),this.static)this.messages=this.sample?.messages??[],this.calls=this.sample?.calls??{};else try{let e=JSON.parse(sessionStorage.getItem(qe)??`null`);e&&Array.isArray(e.messages)&&(this.messages=e.messages,this.calls=e.calls??{},this.reopen=e.open===!0)}catch{}}firstUpdated(){this.reopen&&(this.store(),this.open())}store(e=!1){if(!this.static)try{sessionStorage.setItem(qe,JSON.stringify({messages:this.messages,calls:this.calls,open:e}))}catch{}}get dialog(){return this.renderRoot?.querySelector(`dialog`)}async open(){await this.updateComplete,this.dialog.open||this.dialog.showModal(),this.scrollDown(),this.renderRoot.querySelector(`textarea`)?.focus()}close(){this.dialog?.close(),this.store(!1)}restart(){this.messages=[],this.calls={},this.problem=null,this.store(),this.renderRoot.querySelector(`textarea`)?.focus()}onTrigger(e){e.composedPath().some(e=>e instanceof HTMLButtonElement||e instanceof HTMLAnchorElement)&&(e.preventDefault(),this.open())}onKey(e){e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.close())}onInputKey(e){e.key===`Enter`&&!e.shiftKey&&!e.isComposing&&(e.preventDefault(),this.renderRoot.querySelector(`form`).requestSubmit())}onLogClick(e){let t=e.composedPath().find(e=>e instanceof HTMLAnchorElement);t&&new URL(t.href,location.href).origin===location.origin&&this.store(!0)}async submit(e){e.preventDefault();let t=this.renderRoot.querySelector(`textarea`),n=t.value.trim();n===``||this.busy||this.static||(t.value=``,this.rounds=0,this.problem=null,this.messages=[...this.messages,{role:`user`,parts:[{type:`text`,text:n}]}],this.store(),await this.round())}async round(){if(++this.rounds>Ge){this.problem=this.say(`tooMany`);return}this.busy=!0,this.scrollDown();let e=await this.request(`POST`,this.action(`ai.chat`),{messages:this.messages});if(this.busy=!1,!e.ok){this.problem=e.detail??this.say(`failed`),this.scrollDown();return}let t=e.data;this.messages=[...this.messages,t.message];for(let e of t.calls)this.calls={...this.calls,[e.id]:{...e,state:`waiting`}};t.stop===`limit`?this.problem=this.say(`tooLong`):t.stop===`refused`&&(this.problem=this.say(`refused`)),this.store(),this.scrollDown(),await this.runCalls(t.calls.map(e=>e.id))}async runCalls(e){for(let t of e){let e=this.calls[t];e.state===`waiting`&&(e.name===null?this.finish(t,{content:Ye,error:!0,state:`failed`}):e.confirm?this.finish(t,{state:`confirm`}):await this.run(t))}await this.next(e)}async next(e=this.lastCalls()){e.length===0||e.some(e=>!(`content`in this.calls[e]))?this.store():(this.messages=[...this.messages,{role:`user`,parts:e.map(e=>({type:`result`,call:e,content:this.calls[e].content,error:this.calls[e].error}))}],this.store(),await this.round())}lastCalls(){let e=this.messages[this.messages.length-1];return e?.role===`assistant`?e.parts.filter(e=>e.type===`call`).map(e=>e.id):[]}async run(e){let t=this.calls[e];this.finish(e,{state:`running`});let n=t.action?await this.request(`POST`,this.action(t.name),t.input):await this.request(`GET`,this.queries+t.name+`?`+Ze(t.input));if(n.ok)this.finish(e,{content:JSON.stringify({data:n.data}).slice(0,Ke),error:!1,state:`done`,entry:n.entry??null});else{let t=n.errors&&typeof n.errors==`object`?Object.entries(n.errors).map(([e,t])=>`${e}: ${t}`).join(`
`):``;this.finish(e,{content:[n.detail??this.say(`failed`),t].filter(Boolean).join(`
`),error:!0,state:`failed`})}}async decide(e,t){this.static||(t?await this.run(e):this.finish(e,{content:Je,error:!0,state:`declined`}),await this.next())}async undo(e){if(this.static)return;let t=await this.request(`POST`,this.action(`action.undo`),{id:this.calls[e].entry},!1);t.ok?(this.finish(e,{undone:!0}),this.store()):this.problem=t.detail??this.say(`failed`)}finish(e,t){this.calls={...this.calls,[e]:{...this.calls[e],...t}}}action(e){return document.querySelector(`meta[name="fb-actions"]`)?.content+e}async request(e,t,n=null,r=!0){let i={Accept:`application/json`,"X-CSRF-Token":document.querySelector(`meta[name="fb-csrf"]`)?.content??``};r&&(i[`Frootbox-Channel`]=`ai`),e===`POST`&&(i[`Content-Type`]=`application/json`);try{let r=await fetch(t,{method:e,headers:i,credentials:`same-origin`,body:e===`POST`?JSON.stringify(n??{}):void 0}),a=await r.json().catch(()=>null);return r.ok?{ok:!0,data:a?.data??null,entry:a?.entry??null}:{ok:!1,detail:a?.detail??null,errors:a?.errors??null}}catch{return{ok:!1,detail:null}}}async scrollDown(){await this.updateComplete;let e=this.renderRoot.querySelector(`.log`);e&&(e.scrollTop=e.scrollHeight)}describe(e){let t=e.input??{};switch(e.name){case`search.find`:return this.say(`searching`,{query:t.query??t.q??``});case`action.find`:return this.say(`finding`,{query:t.query??``});case`help.list`:return this.say(`helpList`);case`help.show`:return this.say(`helpShow`);case`page.tree`:return this.say(`tree`);default:return this.say(e.action?`runs`:`reads`,{name:e.name??e.tool})}}renderCall(e){if(e.state===`confirm`)return n`
                <div class="card" role="group" aria-label=${this.say(`confirm`,{name:e.name})}>
                    <p>${this.say(`confirm`,{name:e.name})}</p>
                    ${Object.keys(e.input??{}).length>0?n`<dl>${Object.entries(e.input).map(([e,t])=>n`<dt>${e}</dt><dd>${typeof t==`object`?JSON.stringify(t):String(t)}</dd>`)}</dl>`:r}
                    <div class="actions">
                        <button class="primary" type="button" @click=${()=>this.decide(e.id,!0)}>${this.say(`run`)}</button>
                        <button type="button" @click=${()=>this.decide(e.id,!1)}>${this.say(`decline`)}</button>
                    </div>
                </div>
            `;let t=e.state===`failed`;return n`
            <p class="step ${t?`step--failed`:``}">
                <span>${this.describe(e)}${e.state===`running`?` …`:``}${t?` (${this.say(`error`)})`:``}${e.state===`declined`?` (${this.say(`declined`)})`:``}</span>
                ${e.entry&&!e.undone?n`<button class="link" type="button" @click=${()=>this.undo(e.id)}>${this.say(`undo`)}</button>`:r}
                ${e.undone?n`<span>(${this.say(`undone`)})</span>`:r}
            </p>
        `}renderMessage(e){if(e.role===`user`){let t=e.parts.filter(e=>e.type===`text`).map(e=>e.text).join(`
`);return t?n`<p class="user">${t}</p>`:r}return e.parts.map(e=>e.type===`text`&&e.text.trim()!==``?n`<div class="prose" .innerHTML=${Xe(e.text)}></div>`:e.type===`call`&&this.calls[e.id]?this.renderCall(this.calls[e.id]):r)}panel(){let e=this.text;return n`
            <header>
                <h2 id="title">${e.assistant}</h2>
                ${this.messages.length>0?n`<button type="button" @click=${this.restart} ?disabled=${this.busy}>${e.restart}</button>`:r}
                ${this.static?r:n`<button type="button" @click=${this.close}>${e.close}</button>`}
            </header>
            <div class="log" @click=${this.onLogClick} aria-live="polite">
                ${this.messages.length===0?n`<p class="intro">${e.intro}</p>`:r}
                ${this.messages.map(e=>this.renderMessage(e))}
                ${this.busy?n`<p class="status" role="status">${e.thinking}</p>`:r}
                ${this.problem?n`<p class="alert" role="alert">${this.problem}</p>`:r}
            </div>
            <form @submit=${this.submit}>
                <label for="message">${e.message}</label>
                <textarea id="message" rows="2" placeholder=${e.placeholder} @keydown=${this.onInputKey}></textarea>
                <div class="row">
                    <p class="hint">${e.costs}</p>
                    <button class="primary" type="submit" ?disabled=${this.busy}>${e.send}</button>
                </div>
            </form>
        `}render(){return this.static?n`<section class="static" aria-labelledby="title">${this.panel()}</section>`:n`
            <slot @click=${this.onTrigger}></slot>
            <dialog aria-labelledby="title" @keydown=${this.onKey} @close=${()=>this.store(!1)}>${this.panel()}</dialog>
        `}};customElements.define(`fb-assistant`,$);export{$ as Assistant,F as DOCUMENT_TYPES,Ue as Dropdown,U as Focus,w as Form,K as Help,N as IMAGE_TYPES,Y as ImageInput,O as Navigation,J as RichTextInput,W as Search,X as TabPanels,u as ThemeSwitch,E as Tree,D as TreeFilter,V as Upload,P as VIDEO_TYPES,xe as bindCopies,be as bindFills,_e as bindSlugs,C as formInput,he as generatePasswords,le as guardUnsaved,ye as localTimes,Xe as markdown,G as proseStyles,k as randomPassword,f as refresh,d as runAction,z as sendUpload,ue as showPendingToast,g as showToast,j as slugify,B as uploadMedium};