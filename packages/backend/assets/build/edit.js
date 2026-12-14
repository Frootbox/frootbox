import{a as e,i as t,n,o as r,r as i}from"./chunks/edit-place-Xsl8f87D.js";var a=globalThis,o=a.ShadowRoot&&(a.ShadyCSS===void 0||a.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,s=Symbol(),c=new WeakMap,l=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(o&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=c.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&c.set(t,e))}return e}toString(){return this.cssText}},u=e=>new l(typeof e==`string`?e:e+``,void 0,s),d=(e,...t)=>new l(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,s),f=(e,t)=>{if(o)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=a.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},p=o?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return u(t)})(e):e,{is:m,defineProperty:h,getOwnPropertyDescriptor:ee,getOwnPropertyNames:te,getOwnPropertySymbols:ne,getPrototypeOf:re}=Object,g=globalThis,ie=g.trustedTypes,ae=ie?ie.emptyScript:``,oe=g.reactiveElementPolyfillSupport,_=(e,t)=>e,se={toAttribute(e,t){switch(t){case Boolean:e=e?ae:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ce=(e,t)=>!m(e,t),le={attribute:!0,type:String,converter:se,reflect:!1,useDefault:!1,hasChanged:ce};Symbol.metadata??=Symbol(`metadata`),g.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=le){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&h(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ee(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??le}static _$Ei(){if(this.hasOwnProperty(_(`elementProperties`)))return;let e=re(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_(`properties`))){let e=this.properties,t=[...te(e),...ne(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(p(e))}else e!==void 0&&t.push(p(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return f(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?se:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?se:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ce)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:`open`},v[_(`elementProperties`)]=new Map,v[_(`finalized`)]=new Map,oe?.({ReactiveElement:v}),(g.reactiveElementVersions??=[]).push(`2.1.2`);var ue=globalThis,de=e=>e,y=ue.trustedTypes,fe=y?y.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,pe=`$lit$`,b=`lit$${Math.random().toFixed(9).slice(2)}$`,me=`?`+b,he=`<${me}>`,x=document,S=()=>x.createComment(``),C=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ge=Array.isArray,_e=e=>ge(e)||typeof e?.[Symbol.iterator]==`function`,ve=`[ 	
\f\r]`,w=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ye=/-->/g,be=/>/g,T=RegExp(`>|${ve}(?:([^\\s"'>=/]+)(${ve}*=${ve}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),xe=/'/g,Se=/"/g,Ce=/^(?:script|style|textarea|title)$/i,we=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),E=we(1),D=we(2),O=Symbol.for(`lit-noChange`),k=Symbol.for(`lit-nothing`),Te=new WeakMap,A=x.createTreeWalker(x,129);function Ee(e,t){if(!ge(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return fe===void 0?t:fe.createHTML(t)}var De=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=w;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===w?c[1]===`!--`?o=ye:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=T):(Ce.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=T):o=be:o===T?c[0]===`>`?(o=i??w,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?T:c[3]===`"`?Se:xe):o===Se||o===xe?o=T:o===ye||o===be?o=w:(o=T,i=void 0);let d=o===T&&e[t+1].startsWith(`/>`)?` `:``;a+=o===w?n+he:l>=0?(r.push(s),n.slice(0,l)+pe+n.slice(l)+b+d):n+b+(l===-2?t:d)}return[Ee(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Oe=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=De(t,n);if(this.el=e.createElement(l,r),A.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=A.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(pe)){let t=u[o++],n=i.getAttribute(e).split(b),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Me:r[1]===`?`?Ne:r[1]===`@`?Pe:je}),i.removeAttribute(e)}else e.startsWith(b)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Ce.test(i.tagName)){let e=i.textContent.split(b),t=e.length-1;if(t>0){i.textContent=y?y.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],S()),A.nextNode(),c.push({type:2,index:++a});i.append(e[t],S())}}}else if(i.nodeType===8){if(i.data===me)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(b,e+1))!==-1;)c.push({type:7,index:a}),e+=b.length-1}}a++}}static createElement(e,t){let n=x.createElement(`template`);return n.innerHTML=e,n}};function j(e,t,n=e,r){if(t===O)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=C(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=j(e,i._$AS(e,t.values),i,r)),t}var ke=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??x).importNode(t,!0);A.currentNode=r;let i=A.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Ae(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Fe(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=A.nextNode(),a++)}return A.currentNode=x,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Ae=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=j(this,e,t),C(e)?e===k||e==null||e===``?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==O&&this._(e):e._$litType$===void 0?e.nodeType===void 0?_e(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&C(this._$AH)?this._$AA.nextSibling.data=e:this.T(x.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Oe.createElement(Ee(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ke(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Te.get(e.strings);return t===void 0&&Te.set(e.strings,t=new Oe(e)),t}k(t){ge(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(S()),this.O(S()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=de(e).nextSibling;de(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},je=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=k}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=j(this,e,t,0),a=!C(e)||e!==this._$AH&&e!==O,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=j(this,r[n+o],t,o),s===O&&(s=this._$AH[o]),a||=!C(s)||s!==this._$AH[o],s===k?e=k:e!==k&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Me=class extends je{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}},Ne=class extends je{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}},Pe=class extends je{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=j(this,e,t,0)??k)===O)return;let n=this._$AH,r=e===k&&n!==k||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==k&&(n===k||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Fe=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){j(this,e)}},Ie=ue.litHtmlPolyfillSupport;Ie?.(Oe,Ae),(ue.litHtmlVersions??=[]).push(`3.3.3`);var Le=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Ae(t.insertBefore(S(),e),e,void 0,n??{})}return i._$AI(e),i},Re=globalThis,M=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Le(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};M._$litElement$=!0,M.finalized=!0,Re.litElementHydrateSupport?.({LitElement:M});var ze=Re.litElementPolyfillSupport;ze?.({LitElement:M}),(Re.litElementVersions??=[]).push(`4.2.2`);var Be=120,Ve={search:`Search`,placeholder:`Search pages, media, users …`,close:`Close`,searching:`Searching …`,none:`Nothing found for “{q}”.`,found:`{count} hits`,failed:`The search did not answer. Try again.`,all:`Show all hits`,hint:`↑ ↓ to choose, ↵ to open, Esc to close`},He=()=>/mac|iphone|ipad/i.test(navigator.userAgentData?.platform??navigator.platform??``),Ue=class e extends M{static properties={src:{},shortcut:{type:Boolean},labels:{type:Object},static:{type:Boolean,reflect:!0},query:{},groups:{type:Object},state:{state:!0},active:{state:!0}};static styles=d`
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
    `;constructor(){super(),this.src=``,this.shortcut=!1,this.static=!1,this.labels={},this.query=``,this.groups=[],this.state=`idle`,this.active=-1,this.timer=0,this.request=null,this.onKey=this.onKey.bind(this)}connectedCallback(){super.connectedCallback(),this.static&&(this.state=`done`,this.active=0),this.shortcut&&document.addEventListener(`keydown`,this.onKey);for(let t of this.querySelectorAll(`[data-fb-keys]`))t.textContent=e.keys()}disconnectedCallback(){document.removeEventListener(`keydown`,this.onKey),super.disconnectedCallback()}get text(){return{...Ve,...this.labels}}static keys(){return He()?`⌘ K`:`Ctrl K`}open(){let e=this.renderRoot.querySelector(`dialog`);e&&!e.open&&(e.showModal(),this.renderRoot.querySelector(`input`).select())}close(){this.renderRoot.querySelector(`dialog`)?.close()}onKey(e){e.key.toLowerCase()===`k`&&(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&(e.preventDefault(),this.open())}onTrigger(e){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.open())}onInput(e){this.query=e.target.value,clearTimeout(this.timer),this.query.trim()===``?(this.request?.abort(),this.groups=[],this.state=`idle`,this.active=-1):(this.state=`searching`,this.timer=setTimeout(()=>this.find(this.query),Be))}async find(e){this.request?.abort(),this.request=new AbortController;let t=new URL(this.src,location.href);t.searchParams.set(`q`,e);try{let n=await fetch(t,{headers:{Accept:`application/json`},credentials:`same-origin`,signal:this.request.signal});if(!n.ok)throw Error(String(n.status));let r=await n.json();if(e!==this.query)return;this.groups=Array.isArray(r?.data)?r.data:[],this.state=`done`,this.active=this.items().length>0?0:-1}catch(e){e.name!==`AbortError`&&(this.groups=[],this.state=`failed`,this.active=-1)}}items(){return this.groups.flatMap(e=>e.items??[])}onFieldKey(e){let t=this.items().length;(e.key===`ArrowDown`||e.key===`ArrowUp`)&&t>0&&(e.preventDefault(),this.active=e.key===`ArrowDown`?(this.active+1)%t:(this.active-1+t)%t,this.updateComplete.then(()=>this.renderRoot.querySelector(`[aria-selected="true"]`)?.scrollIntoView({block:`nearest`})))}onDialogKey(e){e.key===`Escape`&&!this.static&&(e.preventDefault(),e.stopPropagation(),this.close())}onSubmit(e){let t=this.items()[this.active];t&&this.state===`done`&&(e.preventDefault(),location.assign(t.url))}status(){let e=this.text,t=this.items().length;return{idle:``,searching:e.searching,failed:e.failed,done:t===0?e.none.replace(`{q}`,this.query.trim()):e.found.replace(`{count}`,String(t))}[this.state]}render(){let e=this.text,t=this.items(),n=-1;return E`
            <slot @click=${this.onTrigger}></slot>
            <dialog ?open=${this.static} aria-label=${e.search} @keydown=${this.onDialogKey} @close=${()=>this.dispatchEvent(new Event(`fb-search-close`))}>
                <form method="get" action=${this.src} role="search" @submit=${this.onSubmit}>
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/></svg>
                    <input type="search" name="q" autocomplete="off" spellcheck="false" maxlength="200"
                        role="combobox" aria-autocomplete="list" aria-controls="results" aria-expanded=${t.length>0?`true`:`false`}
                        aria-activedescendant=${this.active>=0?`option-${this.active}`:k}
                        aria-label=${e.search} placeholder=${e.placeholder} .value=${this.query}
                        @input=${this.onInput} @keydown=${this.onFieldKey}>
                    <button class="close" type="button" @click=${this.close}>${e.close}</button>
                </form>
                <div class="results" id="results" role="listbox" aria-label=${e.search}>${this.groups.map((e,t)=>E`<div role="group" aria-labelledby="group-${t}">
                    <p class="group" id="group-${t}" role="presentation">${e.title}</p>
                    ${(e.items??[]).map(e=>{n+=1;let t=n;return E`<a class="option" id="option-${t}" role="option" href=${e.url} tabindex="-1"
                            aria-selected=${t===this.active?`true`:`false`} @mousemove=${()=>{this.active=t}}>
                            <span class="title">${e.title}</span>${e.meta?E`<span class="meta">${e.meta}</span>`:k}
                            ${e.excerpt?E`<span class="excerpt">${e.excerpt}</span>`:k}
                        </a>`})}
                </div>`)}</div>
                <div class="footer">
                    <span class="status" role="status">${this.status()}</span>
                    ${this.state===`done`&&t.length>0?E`<a href=${`${this.src}?q=${encodeURIComponent(this.query.trim())}`}>${e.all}</a>`:E`<span>${e.hint}</span>`}
                </div>
            </dialog>
        `}};customElements.define(`fb-search`,Ue);var We={help:`Help`,close:`Close`,open:`Open in the help`,loading:`Loading …`,failed:`The help could not be loaded. Try again.`,english:`This page is only available in English so far.`},Ge=d`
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
`,Ke=class extends M{static properties={src:{},base:{},labels:{type:Object},page:{state:!0},state:{state:!0}};static styles=[Ge,d`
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
    `];constructor(){super(),this.src=``,this.base=``,this.labels={},this.page=null,this.state=`idle`}get text(){return{...We,...this.labels}}async open(e=this.src){let t=this.renderRoot.querySelector(`dialog`);t.open||t.showModal(),this.state=`loading`;try{let t=await fetch(e,{headers:{Accept:`application/json`},credentials:`same-origin`});if(!t.ok)throw Error(String(t.status));this.page=(await t.json()).data,this.state=`done`,await this.updateComplete,this.renderRoot.querySelector(`.body`).scrollTop=0,this.renderRoot.querySelector(`h2`)?.focus()}catch{this.page=null,this.state=`failed`}}close(){this.renderRoot.querySelector(`dialog`)?.close()}onTrigger(e){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.open())}onBodyClick(e){let t=e.composedPath().find(e=>e instanceof HTMLAnchorElement);if(!t||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=t.getAttribute(`href`)??``;if(n.startsWith(`#`)){e.preventDefault(),this.renderRoot.getElementById(decodeURIComponent(n.slice(1)))?.scrollIntoView({block:`start`});return}let r=new URL(t.href,location.href);this.base&&r.origin===location.origin&&r.pathname.startsWith(this.base)&&(e.preventDefault(),this.open(r.pathname).then(()=>r.hash&&this.renderRoot.getElementById(decodeURIComponent(r.hash.slice(1)))?.scrollIntoView({block:`start`})))}updated(){let e=this.renderRoot.querySelector(`.prose`);e&&this.page&&e.dataset.url!==this.page.url&&(e.innerHTML=this.page.html,e.dataset.url=this.page.url)}onKey(e){e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.close())}render(){let e=this.text,t=this.page;return E`
            <slot @click=${this.onTrigger}></slot>
            <dialog aria-labelledby="title" @keydown=${this.onKey}>
                <header>
                    <h2 id="title" tabindex="-1">${t?.title??e.help}</h2>
                    <button class="close" type="button" @click=${this.close}>${e.close}</button>
                </header>
                <div class="body" @click=${this.onBodyClick}>
                    ${this.state===`loading`?E`<p class="status" role="status">${e.loading}</p>`:k}
                    ${this.state===`failed`?E`<p class="status" role="alert">${e.failed}</p>`:k}
                    ${t&&t.translated===!1?E`<p class="note">${e.english}</p>`:k}
                    ${t&&this.state===`done`?E`<div class="prose"></div>`:k}
                </div>
                ${t?E`<footer><a href=${t.url}>${e.open}</a></footer>`:k}
            </dialog>
        `}};customElements.define(`fb-help`,Ke);var qe={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Je=e=>(...t)=>({_$litDirective$:e,values:t}),Ye=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},N=class extends Ye{constructor(e){if(super(e),this.it=k,e.type!==qe.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===k||e==null)return this._t=void 0,this.it=e;if(e===O)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};N.directiveName=`unsafeHTML`,N.resultType=1;var Xe=Je(N),Ze=class extends N{};Ze.directiveName=`unsafeSVG`,Ze.resultType=2;var Qe=Je(Ze),$e=e=>e.dir===`rtl`,et=(e,t)=>Math.max(0,$e(e)?t.left:e.clientWidth-t.right),tt=(e,t)=>$e(e)?e.clientWidth-t:t,nt=`[data-fb-block]`,rt=`[data-fb-field], [data-fb-block], fb-area[data-fb-area]`,it=/^\d+$/;function P(e){return e.parentElement?.closest(nt)??null}function at(e){let t=e.split(`/`);return t.flatMap((e,n)=>n>0&&it.test(e)?[t.slice(0,n+1).join(`/`)]:[])}function ot(e){let t=e[0];for(;t&&!e.every(e=>t.contains(e));)t=t.parentElement;return t}function st(e,t){let n=new Set(e),r=t=>[...t.querySelectorAll(rt)].some(t=>!n.has(t)&&!e.some(e=>e.contains(t))),i=ot(e);if(!i||i===t||r(i))return null;for(;i.parentElement&&i.parentElement!==t&&i.parentElement!==document.body&&!r(i.parentElement);)i=i.parentElement;for(;i.children.length===1&&e.every(e=>i.children[0].contains(e));)i=i.children[0];return i}function ct(){let e=new Map;for(let t of document.querySelectorAll(`[data-fb-field]:not([data-fb-site]):not([data-fb-object])`)){let n=P(t);for(let r of at(t.dataset.fbField)){let i=`${n?.dataset.fbBlock??``} ${r}`,a=e.get(i)??{owner:n,path:r,fields:[]};a.fields.push(t),e.set(i,a)}}for(let{owner:t,path:n,fields:r}of e.values()){let e=st(r,t);e&&!e.hasAttribute(`data-fb-entry`)&&(e.dataset.fbEntry=n)}}function lt(e){let t=e instanceof Element?e.closest(`[data-fb-entry]`):null;if(!t)return null;let n=P(t),r=t.dataset.fbEntry,i=r.slice(0,r.lastIndexOf(`/`)),a=Number(r.slice(r.lastIndexOf(`/`)+1)),o=[...(n??document).querySelectorAll(`[data-fb-entry]`)].filter(e=>P(e)===n&&e.dataset.fbEntry.startsWith(i+`/`)&&it.test(e.dataset.fbEntry.slice(i.length+1))).sort((e,t)=>Number(e.dataset.fbEntry.slice(i.length+1))-Number(t.dataset.fbEntry.slice(i.length+1)));return{element:t,owner:n,path:r,list:i,index:a,count:o.length,siblings:o}}function ut(e){let t=e.siblings.map(e=>e.getBoundingClientRect().top);return t.some((e,n)=>n>0&&Math.abs(e-t[n-1])<4)}function dt(e){return[...e.element.querySelectorAll(`[data-fb-field]`),...e.element.matches(`[data-fb-field]`)?[e.element]:[]].filter(t=>P(t)===e.owner&&t.dataset.fbField.startsWith(e.path+`/`)).sort((e,t)=>e===t?0:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)}var ft=new Set([`page.update-field`,`page.add-list-entry`,`page.move-list-entry`,`page.remove-list-entry`,`ai.field-write`]);function pt(e,t){let n=t?document.querySelector(`${nt}[data-fb-block="${CSS.escape(t)}"]`):null,r=null;try{r=JSON.parse(n?.dataset.fbEntries??`null`)}catch{return e}if(!r||typeof e!=`string`)return e;let i=e.split(`/`);return i.map((e,t)=>{if(t%2==0||!it.test(e))return e;let n=r[i.slice(0,t).join(`/`)]?.[Number(e)];return typeof n==`string`?n:e}).join(`/`)}function mt(e,t){return ft.has(e)&&t&&typeof t.path==`string`?{...t,path:pt(t.path,t.block)}:t}var ht={info:D`<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`,search:D`<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>`,pencil:D`<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>`,external:D`<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>`,collapse:D`<path d="m6 9 6 6 6-6"/>`,expand:D`<path d="m9 18 6-6-6-6"/>`,user:D`<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,signOut:D`<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>`,lock:D`<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,history:D`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>`,undo:D`<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>`,bold:D`<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>`,italic:D`<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>`,heading:D`<path d="M6 12h12"/><path d="M6 20V4"/><path d="M18 20V4"/>`,outline:D`<path d="M8 5h13"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="M3 10a2 2 0 0 0 2 2h3"/><path d="M3 5v12a2 2 0 0 0 2 2h3"/>`,list:D`<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>`,ordered:D`<path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/>`,quote:D`<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>`,direction:D`<path d="M10 3v11"/><path d="M10 9H7a1 1 0 0 1 0-6h8"/><path d="M14 3v11"/><path d="m18 14 4 4H2"/><path d="m22 18-4 4"/>`,alignLeft:D`<path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/>`,alignCenter:D`<path d="M21 5H3"/><path d="M17 12H7"/><path d="M19 19H5"/>`,alignRight:D`<path d="M21 5H3"/><path d="M21 12H9"/><path d="M21 19H7"/>`,link:D`<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`,close:D`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,left:D`<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`,right:D`<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`,up:D`<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>`,down:D`<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>`,parent:D`<path d="M20 20v-7a4 4 0 0 0-4-4H4"/><path d="M9 14 4 9l5-5"/>`,copy:D`<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`,trash:D`<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,sparkles:D`<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>`,eraser:D`<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>`,crop:D`<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>`,focus:D`<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>`,alt:D`<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>`,settings:D`<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>`,plus:D`<path d="M5 12h14"/><path d="M12 5v14"/>`,eye:D`<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>`,eyeOff:D`<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>`,insertAbove:D`<path d="M5 3h14"/><path d="m18 13-6-6-6 6"/><path d="M12 7v14"/>`,image:D`<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>`,video:D`<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>`,file:D`<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`,symbol:D`<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>`,code:D`<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>`,palette:D`<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>`,restore:D`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>`,warning:D`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,comment:D`<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>`,check:D`<path d="M20 6 9 17l-5-5"/>`,more:D`<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>`,text:D`<path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/>`,header:D`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>`,teaser:D`<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/>`,callout:D`<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>`,form:D`<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>`,drag:D`<circle cx="9" cy="5" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="19" r="1"/>`,devices:D`<rect width="10" height="14" x="3" y="8" rx="2"/><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4"/><path d="M8 18h.01"/>`,elements:D`<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`,structure:D`<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 17.5h7"/><path d="M17.5 14v7"/>`,columns:D`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>`,block:D`<rect width="18" height="18" x="3" y="3" rx="2"/>`,table:D`<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>`,headerRow:D`<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 10h18"/><path d="M5 7h14" stroke-width="3"/><path d="M10 10v10"/>`,headerColumn:D`<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M10 4v16"/><path d="M6.5 6v12" stroke-width="3"/><path d="M10 12h11"/>`,navigation:D`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 8h10"/><path d="M7 12h10"/><path d="M7 16h10"/>`,places:D`<rect x="3" y="4" width="18" height="6" rx="1.5" stroke-dasharray="3 2"/><rect x="3" y="14" width="18" height="6" rx="1.5" stroke-dasharray="3 2"/>`};function F(e){return E`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ht[e]}</svg>`}var gt=6,I=48;function _t(e,t,n){let r=Math.max(n.left-e,0,e-n.right),i=Math.max(n.top-t,0,t-n.bottom);return Math.hypot(r,i)}var vt=class{constructor(e){this.bar=e,this.state=null,this.onMove=e=>this.move(e),this.onUp=e=>this.end(e),this.onCancel=()=>this.cancel(),this.onKey=e=>{e.key===`Escape`&&this.state&&(e.preventDefault(),e.stopPropagation(),this.cancel())}}get active(){return this.state?.active===!0}start(e,t){this.state||e.button>0||!e.isPrimary||(e.preventDefault(),this.state={source:t,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,x:e.clientX,y:e.clientY,active:!1,places:[],place:null,frame:0},addEventListener(`pointermove`,this.onMove,{capture:!0,passive:!1}),addEventListener(`pointerup`,this.onUp,{capture:!0}),addEventListener(`pointercancel`,this.onCancel,{capture:!0}),addEventListener(`keydown`,this.onKey,{capture:!0}))}move(e){let t=this.state;if(t&&e.pointerId===t.pointerId){if(t.x=e.clientX,t.y=e.clientY,!t.active){if(Math.hypot(t.x-t.startX,t.y-t.startY)<gt)return;t.active=!0,t.places=t.source.places(),document.body.style.userSelect=`none`,document.body.style.cursor=`grabbing`,this.bar.requestUpdate(),this.tick()}e.preventDefault(),this.choose()}}choose(){let e=this.state,t=null,n=1/0;for(let r of e.places){let i=_t(e.x,e.y,r.rect);i<n&&(n=i,t=r)}t!==e.place&&(e.place=t),this.bar.requestUpdate()}tick(){let e=this.state;if(!e?.active)return;let t=e.source.scroller?.()??null,n=t?t.getBoundingClientRect():{top:0,bottom:innerHeight,left:0,right:innerWidth},r=0;if(e.y<n.top+I&&e.y>=n.top-I?r=-Math.ceil((n.top+I-e.y)/4):e.y>n.bottom-I&&e.y<=n.bottom+I&&(r=Math.ceil((e.y-(n.bottom-I))/4)),r!==0){let n=t?t.scrollTop:scrollY;(t??window).scrollBy(0,r),(t?t.scrollTop:scrollY)!==n&&(e.places=e.source.places(),this.choose())}e.frame=requestAnimationFrame(()=>this.tick())}end(e){let t=this.state;if(!t||e.pointerId!==t.pointerId)return;let n=t.active&&t.place?t.place.target:null,r=t.source;if(this.cleanup(),n){let e=e=>{e.stopPropagation(),e.preventDefault()};addEventListener(`click`,e,{capture:!0,once:!0}),setTimeout(()=>removeEventListener(`click`,e,{capture:!0}),0),r.drop(n)}}cancel(){this.cleanup()}cleanup(){let e=this.state;e&&(cancelAnimationFrame(e.frame),removeEventListener(`pointermove`,this.onMove,{capture:!0}),removeEventListener(`pointerup`,this.onUp,{capture:!0}),removeEventListener(`pointercancel`,this.onCancel,{capture:!0}),removeEventListener(`keydown`,this.onKey,{capture:!0}),document.body.style.userSelect=``,document.body.style.cursor=``,this.state=null,this.bar.requestUpdate())}view(){let e=this.state;if(!e?.active)return k;let t=e.place,n=t?.rect,r=k;return n&&t.box?r=E`<div class="drop-box" style="top: ${n.top}px; left: ${n.left}px; width: ${n.width}px; height: ${n.height}px"></div>`:n&&(r=E`<div class="drop-line ${t.horizontal?`horizontal`:`vertical`}" style="top: ${n.top}px; left: ${n.left}px; width: ${n.width}px; height: ${n.height}px"></div>`),E`${r}<div class="drag-label" style="top: ${e.y}px; left: ${e.x}px">${e.source.label}</div>`}};function L(e,t){switch(t){case`top`:return{rect:{left:e.left,top:e.top-2,width:e.width,height:4,right:e.right,bottom:e.top+2},horizontal:!0};case`bottom`:return{rect:{left:e.left,top:e.bottom-2,width:e.width,height:4,right:e.right,bottom:e.bottom+2},horizontal:!0};case`left`:return{rect:{left:e.left-2,top:e.top,width:4,height:e.height,right:e.left+2,bottom:e.bottom},horizontal:!1};default:return{rect:{left:e.right-2,top:e.top,width:4,height:e.height,right:e.right+2,bottom:e.bottom},horizontal:!1}}}var yt=d`
    .drop-line, .drop-box, .drag-label { position: fixed; z-index: 3; pointer-events: none; }

    .drop-line {
        border-radius: var(--fb-radius-sm);
        background: var(--fb-accent);
        box-shadow: 0 0 0 var(--fb-size-border) var(--fb-surface);
    }

    .drop-box {
        box-sizing: border-box;
        border: var(--fb-size-focus) dashed var(--fb-accent);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-accent-soft);
        opacity: 0.8;
    }

    .drag-label {
        max-inline-size: calc(var(--fb-space-16) * 3);
        padding: var(--fb-space-1) var(--fb-space-2);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-text);
        color: var(--fb-surface);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        transform: translate(var(--fb-space-3), var(--fb-space-3));
        box-shadow: var(--fb-shadow-md);
    }

    :host([dir="rtl"]) .drag-label { transform: translate(calc(-100% - var(--fb-space-3)), var(--fb-space-3)); }
`;function bt(e){return e.startsWith(`page:`)?{target:e}:e.startsWith(`media:`)?{media:e.slice(6)}:{url:e}}function xt(e){return e?.target??(e?.media?`media:`+e.media:null)??e?.url??``}var St=`fb-edit-restore:`,R=`[data-fb-block]`,Ct=[`headline`,`text`,`link`,`image`,`video`,`icon`,`file`],wt=8,Tt=20,Et=`#site`,Dt=`#all`,Ot={header:`header`,heading:`heading`,text:`text`,media:`image`,teaser:`teaser`,callout:`callout`,list:`list`,form:`form`,structure:`columns`};function kt(e,t){return e?new URL(e,location.href).pathname.endsWith(`.svg`)?E`<span class="preview"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false"><use href="${e}#preview"></use></svg></span>`:E`<span class="preview"><img src=${e} alt="" loading="lazy" decoding="async"></span>`:E`<span class="preview none">${F(Ot[t]??`block`)}</span>`}function z(e){return e.parentElement?.closest(R)??null}function At(e,t){return[...(e??document).querySelectorAll(`${R}[data-fb-area="${CSS.escape(t)}"]`)].filter(t=>z(t)===e)}function jt(e,t){if(e?.plugin?.id===t)return e.plugin;for(let n of Object.values(e?.areas??{}))for(let e of Array.isArray(n)?n:[]){if(e?.id===t)return e;let n=jt(e,t);if(n)return n}return null}function Mt(e){try{let t=sessionStorage.getItem(e);return sessionStorage.removeItem(e),t?JSON.parse(t):null}catch{return null}}function Nt(e,t){try{sessionStorage.setItem(e,JSON.stringify(t))}catch{}}function Pt(e,t,n,r){let i=t&&typeof t==`object`?{...t}:{text:typeof t==`string`?t:null};(e!==null||n===null)&&(i.text=e),n!==null&&(i[n]=r);let a=Object.fromEntries(Object.entries(i).filter(([e,t])=>e!==`text`&&typeof t==`string`&&t.trim()!==``));return Object.keys(a).length===0?i.text??null:i.text===null||i.text===void 0?a:{text:i.text,...a}}function Ft(e,t,n,r){for(let n of t){let t=n.type===`headline`&&e?.[n.name]&&typeof e[n.name]==`object`?e[n.name].text:e?.[n.name];if((n.type===`headline`||n.type===`text`)&&typeof t==`string`&&t.trim()!==``)return t.replace(/\s*\n\s*/g,` `)}return r.entry.replace(`{number}`,String(n))}var It=48,Lt=d`
    .block-tools {
        position: absolute;
        display: flex;
        align-items: center;
        gap: var(--fb-space-0);
        padding: var(--fb-space-0);
        pointer-events: auto;
        background: var(--fb-surface);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
        box-shadow: var(--fb-shadow-sm);
        translate: 0 -100%;
    }

    .block-tools.inside { translate: none; }

    /* Inside the corner of the entry, so it does not cover the buttons of the block. */
    .entry-tools { margin-inline-end: var(--fb-space-1); translate: 0 var(--fb-space-1); }

    .block-tools button {
        justify-content: center;
        min-inline-size: var(--fb-size-control-sm);
        padding-inline: var(--fb-space-1);
    }

    .block-tools button[disabled] { cursor: default; opacity: 0.4; }
    .block-tools .note { white-space: nowrap; }

    /* Asking before deleting: the question with room, then two buttons with text. */
    .block-tools.confirming { gap: var(--fb-space-1); padding-inline-start: var(--fb-space-3); }

    .block-tools.confirming .note {
        display: inline-flex;
        align-items: center;
        gap: var(--fb-space-2);
        margin-inline-end: var(--fb-space-2);
        font-size: var(--fb-text-sm);
    }

    .block-tools.confirming .note .icon { color: var(--fb-danger-text); }
    .block-tools.confirming button.text { padding-inline: var(--fb-space-3); font-size: var(--fb-text-sm); }

    dialog.picker { inline-size: min(100% - var(--fb-space-8), var(--fb-size-form)); }
    dialog.picker.grouped { inline-size: min(100% - var(--fb-space-8), var(--fb-size-content)); }

    .picker-body {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: var(--fb-space-4);
        align-items: start;
    }

    /* Same height for every group, so the dialog does not jump. */
    .grouped .picker-body {
        grid-template-columns: auto minmax(0, 1fr);
        block-size: min(60vh, calc(var(--fb-space-16) * 8));
    }

    .grouped .picker-body > ul { max-block-size: 100%; }

    @media (max-width: 40rem) {
        .grouped .picker-body { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
        .grouped .picker-groups { display: flex; overflow-x: auto; }
        .grouped .picker-groups button { white-space: nowrap; }

        .grouped .picker-groups .lead + li:not(.lead) {
            margin-block-start: 0;
            padding-block-start: 0;
            border-block-start: 0;
            margin-inline-start: var(--fb-space-1);
            padding-inline-start: var(--fb-space-1);
            border-inline-start: var(--fb-size-border) solid var(--fb-border);
        }
    }

    .picker-groups, .picker-cards {
        margin: 0;
        padding: var(--fb-space-1);
        overflow-y: auto;
        list-style: none;
        max-block-size: min(60vh, calc(var(--fb-space-16) * 8));
    }

    .picker-groups { display: grid; align-content: start; gap: var(--fb-space-0); }

    .picker-groups button {
        justify-content: space-between;
        gap: var(--fb-space-4);
        inline-size: 100%;
        border-color: transparent;
        font-weight: var(--fb-weight-regular);
        text-align: start;
    }

    .picker-groups button[aria-pressed="true"] {
        background: var(--fb-accent-soft);
        color: var(--fb-accent-text);
        font-weight: var(--fb-weight-semibold);
    }

    .picker-groups .count { color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

    /* A line between "For this website" and "Show all" and the groups (decision 0202). */
    .picker-groups .lead + li:not(.lead) {
        margin-block-start: var(--fb-space-1);
        padding-block-start: var(--fb-space-1);
        border-block-start: var(--fb-size-border) solid var(--fb-border);
    }

    .picker-cards {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(calc(var(--fb-space-16) * 3), 1fr));
        gap: var(--fb-space-3);
        align-content: start;
    }

    .picker-cards button {
        display: grid;
        align-content: start;
        gap: var(--fb-space-1);
        inline-size: 100%;
        block-size: 100%;
        padding: var(--fb-space-2);
        border-color: var(--fb-border);
        text-align: start;
    }

    .picker-cards small {
        color: var(--fb-text-muted);
        font-weight: var(--fb-weight-regular);
        line-height: var(--fb-leading-snug);
    }

    /* 16:10, cut at the bottom; it shows the website's own colours, so it gets a frame. */
    .preview {
        display: grid;
        place-items: center;
        overflow: hidden;
        aspect-ratio: 16 / 10;
        margin-block-end: var(--fb-space-1);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-surface-2);
        color: var(--fb-text-muted);
    }

    .preview svg:not(.icon), .preview img {
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
        object-position: top;
    }

    .preview.none .icon { inline-size: var(--fb-space-8); block-size: var(--fb-space-8); }

    .panel label.choice .preview { inline-size: 100%; margin: 0; }

    .panel {
        position: absolute;
        inset-block-start: var(--fb-space-4);
        inset-block-end: calc(var(--bar-block-size, 0px) + 2 * var(--fb-space-4));
        inset-inline-end: var(--fb-space-4);
        display: flex;
        flex-direction: column;
        inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-narrow));
        pointer-events: auto;
        background: var(--fb-surface);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-lg);
        box-shadow: var(--fb-shadow-lg);
    }

    .panel header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--fb-space-2);
        padding: var(--fb-space-3) var(--fb-space-3) var(--fb-space-3) var(--fb-space-5);
        border-block-end: var(--fb-size-border) solid var(--fb-border);
    }

    .panel h2 {
        margin: 0;
        font-size: var(--fb-text-lg);
        font-weight: var(--fb-weight-bold);
    }

    .panel h2:focus { outline: none; }

    .panel form {
        display: grid;
        align-content: start;
        gap: var(--fb-space-5);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .panel fieldset {
        display: grid;
        gap: var(--fb-space-3);
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }

    .panel legend, .panel h3 {
        margin: 0 0 var(--fb-space-2);
        padding: 0;
        color: var(--fb-text-muted);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        letter-spacing: var(--fb-tracking-caps);
        text-transform: uppercase;
    }

    .block-tools button.drag { cursor: grab; touch-action: none; }

    .panel .tabs {
        display: flex;
        gap: var(--fb-space-1);
        padding: var(--fb-space-1);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface-2);
    }

    /* Like ui.segmented: equal parts, the label in the middle of each. */
    .panel .tabs [role="tab"] {
        flex: 1;
        justify-content: center;
        text-align: center;
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-1) var(--fb-space-3);
        border: 0;
        border-radius: var(--fb-radius-sm);
        background: none;
        color: var(--fb-text-muted);
        font: inherit;
        font-weight: var(--fb-weight-semibold);
        cursor: pointer;
    }

    .panel .tabs [role="tab"]:hover { color: var(--fb-text); }

    .panel .tabs [role="tab"][aria-selected="true"] { background: var(--fb-surface); color: var(--fb-text); box-shadow: var(--fb-shadow-sm); }

    .panel .tabs [role="tab"]:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: calc(-1 * var(--fb-size-focus)); }

    .panel .tab-panel { display: grid; gap: var(--fb-space-5); }

    .panel label { display: grid; gap: var(--fb-space-1); font-weight: var(--fb-weight-semibold); }
    .panel label.check { display: flex; align-items: flex-start; gap: var(--fb-space-2); }

    /* Radio, preview and text each in a column of their own, so they line up from one variant to the next. */
    .panel label.choice {
        grid-template-columns: auto minmax(0, 1fr);
        align-items: start;
        gap: var(--fb-space-2);
    }

    .panel label.choice:has(.preview) { grid-template-columns: auto calc(var(--fb-space-16) * 1.5) minmax(0, 1fr); }
    .panel label.choice span { display: grid; gap: var(--fb-space-0); }
    .panel label.choice small { color: var(--fb-text-muted); font-weight: var(--fb-weight-regular); }
    .panel .choices { display: grid; gap: var(--fb-space-1); }
    .panel .choices > span { font-weight: var(--fb-weight-semibold); }
    .panel .choices label.check { font-weight: var(--fb-weight-regular); }

    .panel input[type="text"], .panel input[type="number"], .panel select, .panel textarea {
        min-block-size: var(--fb-size-control);
        padding: var(--fb-space-2) var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
        font-weight: var(--fb-weight-regular);
    }

    .panel textarea { resize: vertical; line-height: var(--fb-leading-normal); }

    .panel input[type="checkbox"], .panel input[type="radio"] {
        inline-size: var(--fb-size-check);
        block-size: var(--fb-size-check);
        margin: 0;
        accent-color: var(--fb-accent);
    }

    .panel :is(input, select, textarea):focus-visible {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    .panel .link-field {
        justify-content: space-between;
        min-block-size: var(--fb-size-control);
        border-color: var(--fb-border-strong);
        font-weight: var(--fb-weight-regular);
    }

    .panel .icon-choice svg {
        flex: none;
        inline-size: var(--fb-space-6);
        block-size: var(--fb-space-6);
    }

    .entries {
        display: grid;
        gap: var(--fb-space-2);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .entries > li {
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
    }

    .entries .entry-head {
        display: flex;
        align-items: center;
        gap: var(--fb-space-0);
        padding: var(--fb-space-1);
    }

    .entries .entry-toggle {
        display: flex;
        flex: 1;
        align-items: center;
        gap: var(--fb-space-2);
        min-inline-size: 0;
        padding-inline: var(--fb-space-2);
        font-weight: var(--fb-weight-regular);
        text-align: start;
    }

    .entries .entry-toggle span, span.entry-toggle {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .entries .entry-fields { display: grid; gap: var(--fb-space-3); padding: var(--fb-space-2) var(--fb-space-3) var(--fb-space-3); }
    .entries .entry-head button:not(.entry-toggle) { min-inline-size: var(--fb-size-control-sm); justify-content: center; padding-inline: var(--fb-space-1); }
    .entries .entry-head button[disabled] { cursor: default; opacity: 0.4; }
    .panel .add { justify-self: start; border-color: var(--fb-border); }

    /* The history of a block (decision 0174). */
    .panel .history { display: grid; gap: var(--fb-space-4); margin: 0; padding: 0; list-style: none; }
    .panel .history li { display: grid; gap: var(--fb-space-2); }
    .panel .history p { margin: 0; }
    .panel .history-title { font-weight: var(--fb-weight-semibold); }
    .panel .history-badge { color: var(--fb-text-muted); font-size: var(--fb-text-xs); font-weight: var(--fb-weight-regular); }
    .panel .change { display: grid; gap: var(--fb-space-1); }
    .panel .change :is(.old, .new) {
        padding-inline-start: var(--fb-space-2);
        border-inline-start: calc(var(--fb-size-border) * 2) solid currentcolor;
        white-space: pre-line;
        overflow-wrap: anywhere;
    }
    .panel .change .old { color: var(--fb-danger-text); text-decoration: line-through; }
    .panel .change .new { color: var(--fb-success-text); }
    .panel .history-link { justify-self: start; border-color: var(--fb-border); }

    /* The objects of a plugin at its block (decision 0412). */
    .panel .objects-new { justify-self: start; display: inline-flex; align-items: center; gap: var(--fb-space-2); }
    .panel .objects-new svg { inline-size: 1rem; block-size: 1rem; }
    .panel .objects { display: grid; gap: var(--fb-space-3); margin: 0; padding: 0; list-style: none; }
    .panel .object { display: grid; gap: var(--fb-space-2); padding-block-end: var(--fb-space-3); border-block-end: var(--fb-size-border) solid var(--fb-border); }
    .panel .object-title { margin: 0; font-weight: var(--fb-weight-semibold); }
    .panel .object-title a { color: inherit; }
    .panel .object-badge { display: inline-block; padding: 0 var(--fb-space-2); border-radius: var(--fb-radius-full); background: var(--fb-surface-2); color: var(--fb-text-muted); font-size: var(--fb-text-xs); font-weight: var(--fb-weight-regular); }
    .panel .object-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--fb-space-1); }
    .panel .object-actions .note { flex-basis: 100%; font-size: var(--fb-text-sm); }
    .panel .object-actions button { min-block-size: calc(var(--fb-size-control) * 0.8); padding-inline: var(--fb-space-2); font-size: var(--fb-text-sm); }
`,Rt=class{constructor(e){this.bar=e,this.block=null,this.entry=null,this.confirming=!1,this.picker=null,this.panel=null,this.blocks=null,this.layouts=null,this.busy=!1,this.onKey=e=>this.key(e),this.onClick=e=>this.click(e)}get labels(){return this.bar.labels}get restoreKey(){return St+(this.bar.config.page?.id??``)}start(){for(let e of document.querySelectorAll(`${R}, fb-area[data-fb-area]`))e.tabIndex<0&&(e.tabIndex=0);ct(),this.holdEmptyLists(),document.addEventListener(`keydown`,this.onKey,!0),document.addEventListener(`click`,this.onClick,!0),this.restore()}holdEmptyLists(){for(let e of document.querySelectorAll(`${R}[data-fb-empty-lists]`)){let t={};try{t=JSON.parse(e.dataset.fbEmptyLists??`{}`)}catch{continue}for(let[n,r]of Object.entries(t)){if(e.querySelector(`:scope > fb-list[data-fb-list="${CSS.escape(n)}"]`))continue;let t=document.createElement(`fb-list`);t.dataset.fbList=n,t.dataset.fbLabel=r,t.dataset.fbHint=this.labels.emptyList.replace(`{list}`,r),t.dataset.fbEmpty=``,t.tabIndex=0,t.setAttribute(`role`,`button`),t.setAttribute(`aria-label`,t.dataset.fbHint),e.append(t)}}}addFirstEntry(e){let t=e.closest(R);return this.change(`page.add-list-entry`,{block:t?.dataset.fbBlock,path:e.dataset.fbList},()=>t?.dataset.fbBlock??null,!1,`${e.dataset.fbList}/0/`)}stop(){document.removeEventListener(`keydown`,this.onKey,!0),document.removeEventListener(`click`,this.onClick,!0)}restore(){let e=Mt(this.restoreKey),t=e?.block?document.querySelector(`${R}[data-fb-block="${CSS.escape(e.block)}"]`):null,n=e?.field?.endsWith(`/`)?`^=`:`=`,r=(e?.field?[...(t??document).querySelectorAll(`[data-fb-field${n}"${CSS.escape(e.field)}"]:not([data-fb-site]):not([data-fb-object])`)].find(e=>P(e)===t):null)??t;if(!r)return;let i=r.getBoundingClientRect(),a=this.bar.renderRoot.querySelector(`.bar`)?.getBoundingClientRect().top??innerHeight;(i.bottom<0||i.top>a-It)&&r.scrollIntoView({block:`center`}),r.focus({preventScroll:!0}),this.select(r),e.panel&&!r.hasAttribute(`data-fb-missing`)&&this.openPanel(r,e.tab??`content`)}remember(e,t=!1,n=null){Nt(this.restoreKey,{block:e,panel:t,tab:n})}select(e){if(!(e instanceof Element)||e===this.bar||this.picker||this.bar.drag?.active)return;let t=e.closest(R),n=lt(e),r=n&&n.owner===t?n:null;t!==this.block&&(this.block=t,this.confirming=!1,this.bar.requestUpdate()),r?.element!==this.entry?.element&&(this.entry=r,this.bar.requestUpdate(),r&&this.describe().then(()=>this.bar.requestUpdate()))}key(e){let t=e.target instanceof Element?e.target:null;if(!t||t===this.bar)return;if(e.key===`F10`&&e.altKey&&!t.closest(`[data-fb-type="richtext"], [data-fb-type="table"]`)){let n=t.closest(`[data-fb-field]`)??t.closest(`[data-fb-navigation]`);n&&this.bar.hasFieldTools(n)?(e.preventDefault(),this.bar.focusFieldTools(n)):this.reachTools(t)&&e.preventDefault();return}if(t.matches(`fb-list[data-fb-list]`)&&(e.key===`Enter`||e.key===` `)){e.preventDefault(),this.addFirstEntry(t);return}let n=t.matches(`fb-area[data-fb-area]`)?t:null;n&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.openPicker(this.targetIn(n)))}reachTools(e){let t=e.closest(R),n=lt(e);return n&&n.owner===t?(this.select(e),this.entryReturn=e,this.focusTools(`.entry-tools`),!0):t?(this.select(t),this.focusTools(),!0):!1}click(e){let t=e.target instanceof Element?e.target.closest(`fb-list[data-fb-list]`):null;if(t){e.preventDefault(),this.addFirstEntry(t);return}let n=e.target instanceof Element?e.target.closest(`fb-area[data-fb-area]`):null;n&&(e.preventDefault(),this.openPicker(this.targetIn(n)))}targetIn(e){let t=z(e);return{parent:t?.dataset.fbBlock??null,parentName:t?.dataset.fbName??null,area:e.dataset.fbArea,after:null}}targetAbove(e){return{...this.targetBelow(e),after:null}}targetBelow(e){let t=z(e);return{parent:t?.dataset.fbBlock??null,parentName:t?.dataset.fbName??null,area:e.dataset.fbArea,after:e.dataset.fbBlock}}focusTools(e=`.block-tools`){this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(`${e} button:not([disabled])`)?.focus())}tools(){let e=this.block;if(!e?.isConnected||this.panel?.id===e.dataset.fbBlock&&this.panel.busy)return k;let t=e.getBoundingClientRect();if(t.bottom<0||t.top>innerHeight||t.width===0)return k;let n=this.labels,r=t.top<It,i=r?Math.max(t.top,0):t.top,a=et(this.bar,t),o=z(e),s=At(o,e.dataset.fbArea),c=s.indexOf(e),l=e.dataset.fbTitle??``,u=e.hasAttribute(`data-fb-missing`),d=e.hasAttribute(`data-fb-hidden`),f=(e,t,n,r=!1,i=``)=>E`<button type="button" class=${i}
            aria-label=${t} title=${t} ?disabled=${r||this.busy} @click=${n}>${F(e)}</button>`,p=this.confirming?E`<span class="note">${F(`trash`)}${n.removeConfirm.replace(`{block}`,l)}</span>
                <button type="button" class="text" @click=${()=>this.confirm(!1)}>${n.cancel}</button>
                <button type="button" class="text danger solid" ?disabled=${this.busy} @click=${()=>this.remove(e)}>${n.removeYes}</button>`:e.hasAttribute(`data-fb-fixed`)?E`${this.pluginOf(e)?.create?f(`plus`,this.pluginOf(e).create,()=>this.createEntry()):k}
                ${f(`settings`,n.blockSettings,()=>this.openPanel(e))}`:E`
                <button type="button" class="drag" aria-label=${n.dragBlock} title=${n.dragBlockHint} ?disabled=${this.busy}
                    @pointerdown=${t=>this.startDrag(t,e)} @click=${()=>this.bar.structure?.show(e.dataset.fbBlock)}>${F(`drag`)}</button>
                ${o?f(`parent`,n.parentBlock,()=>this.selectParent(o)):k}
                ${f(`up`,n.moveUp,()=>this.move(e,s,c-1),c<=0)}
                ${f(`down`,n.moveDown,()=>this.move(e,s,c+1),c>=s.length-1)}
                ${u?k:f(`copy`,n.copyBlock,()=>this.copy(e))}
                ${u?k:f(d?`eyeOff`:`eye`,d?n.showBlock:n.hideBlock,()=>this.hide(e,!d))}
                ${u?k:f(`settings`,n.blockSettings,()=>this.openPanel(e))}
                ${this.bar.config.history?f(`history`,n.blockHistory,()=>this.openHistory(e)):k}
                ${c===0?f(`insertAbove`,n.insertAbove,()=>this.openPicker(this.targetAbove(e))):k}
                ${f(`plus`,n.insertBelow,()=>this.openPicker(this.targetBelow(e)))}
                ${f(`trash`,n.removeBlock,()=>this.confirm(!0),!1,`danger`)}`;return E`<div class="block-tools ${r?`inside`:``} ${this.confirming?`confirming`:``}" role="toolbar"
            aria-label=${n.blockTools.replace(`{block}`,l)}
            style="inset-block-start: ${i}px; inset-inline-end: ${a}px"
            @keydown=${t=>this.toolsKey(t,e)}>${p}</div>`}listOf(e){let t=(e.owner?this.blocks?.find(t=>t.name===e.owner.dataset.fbName):this.layouts?.find(e=>e.name===this.bar.config.page?.layout))?.fields??[],n=null;for(let r of e.list.split(`/`))/^\d+$/.test(r)||(n=t.find(e=>e.name===r)??null,t=n?.fields??[]);return n}entryTools(){let e=this.entry;if(!e?.element.isConnected||this.picker||this.panel?.busy)return k;let t=e.element.getBoundingClientRect();if(t.bottom<0||t.top>innerHeight||t.width===0)return k;let n=this.labels,r=this.listOf(e),i=r?.label||n.entry.replace(`{number}`,``).trim(),a=String(e.index+1),o=r?.max!=null&&e.count>=r.max,s=(r?.min??0)>=e.count,c=ut(e),l=(e,t,n,r=!1,i=``,a=``)=>E`<button type="button" class=${a}
            aria-label=${t} title=${r&&i?i:t} ?disabled=${r||this.busy} @click=${n}>${F(e)}</button>`;return E`<div class="block-tools entry-tools" role="toolbar"
            aria-label=${n.entryTools.replace(`{number}`,a).replace(`{list}`,i)}
            style="inset-block-start: ${Math.max(t.top,0)}px; inset-inline-end: ${et(this.bar,t)}px"
            @keydown=${e=>this.entryToolsKey(e)}>
            ${l(c?`left`:`up`,n.moveEarlier,()=>this.moveEntry(e,e.index-1),e.index===0)}
            ${l(c?`right`:`down`,n.moveLater,()=>this.moveEntry(e,e.index+1),e.index>=e.count-1)}
            ${l(`plus`,n.insertEntry,()=>this.addEntry(e),o,n.entriesMax.replace(`{count}`,String(r?.max)))}
            ${l(`trash`,n.removeEntry,()=>this.removeEntry(e),s,n.entriesMin.replace(`{count}`,String(r?.min)),`danger`)}
        </div>`}entryToolsKey(e){let t=[...this.bar.renderRoot.querySelectorAll(`.entry-tools button:not([disabled])`)],n=t.indexOf(this.bar.renderRoot.activeElement);e.key===`Escape`?(e.preventDefault(),(this.entryReturn?.isConnected?this.entryReturn:this.entry?dt(this.entry)[0]:null)?.focus()):e.key===`F10`&&e.altKey?(e.preventDefault(),this.focusTools()):(e.key===`ArrowRight`||e.key===`ArrowLeft`)&&(e.preventDefault(),t[(n+(e.key===`ArrowRight`?1:-1)+t.length)%t.length]?.focus())}fieldAt(e,t,n=null){let r=dt(e),i=this.listOf(e),a=i?r.find(t=>!i.fields.find(n=>t.dataset.fbField===`${e.path}/${n.name}`)?.optional):null,o=n??a??r[0];return o?`${e.list}/${t}/${o.dataset.fbField.slice(e.path.length+1)}`:null}entryInput(e){return e.owner?{block:e.owner.dataset.fbBlock}:{}}focusedField(e){let t=document.activeElement?.closest?.(`[data-fb-field]`);return t&&e.element.contains(t)?t:null}moveEntry(e,t){let n=this.fieldAt(e,t,this.focusedField(e));return this.change(`page.move-list-entry`,{...this.entryInput(e),path:e.path,to:t},()=>e.owner?.dataset.fbBlock??null,!1,n)}addEntry(e){let t=this.fieldAt(e,e.index+1);return this.change(`page.add-list-entry`,{...this.entryInput(e),path:e.list,index:e.index+1},()=>e.owner?.dataset.fbBlock??null,!1,t)}removeEntry(e){let t=e.index<e.count-1?e.index:e.index-1,n=t>=0?this.fieldAt(e,t):null;return this.change(`page.remove-list-entry`,{...this.entryInput(e),path:e.path},()=>e.owner?.dataset.fbBlock??null,!1,n)}confirm(e){this.confirming=e,this.bar.requestUpdate(),this.focusTools()}toolsKey(e,t){let n=[...this.bar.renderRoot.querySelectorAll(`.block-tools button:not([disabled])`)],r=n.indexOf(this.bar.renderRoot.activeElement);e.key===`Escape`?(e.preventDefault(),this.confirming=!1,this.bar.requestUpdate(),t.focus()):(e.key===`ArrowRight`||e.key===`ArrowLeft`)&&(e.preventDefault(),n[(r+(e.key===`ArrowRight`?1:-1)+n.length)%n.length]?.focus())}selectParent(e){e.focus({preventScroll:!0}),this.select(e),this.focusTools()}async move(e,t,n){let r=z(e),i=t.filter(t=>t!==e),a=n>0?i[n-1].dataset.fbBlock:null;await this.change(`page.move-block`,{block:e.dataset.fbBlock,parent:r?.dataset.fbBlock??null,area:e.dataset.fbArea,after:a},()=>e.dataset.fbBlock)}areasOnPage(){let e=this.layouts?.find(e=>e.name===this.bar.config.page?.layout)??null,t=[],n=(e,r)=>{let i=e??document,a=[...i.querySelectorAll(R)].filter(t=>z(t)===e),o=[...i.querySelectorAll(`fb-area[data-fb-area]`)].filter(t=>z(t)===e),s=[...new Set([...(r?.areas??[]).map(e=>e.name),...[...a,...o].map(e=>e.dataset.fbArea)])].filter(Boolean);for(let n of s){let i=r?.areas?.find(e=>e.name===n)??null;t.push({parent:e,parentName:e?.dataset.fbName??null,area:n,label:i?.label||o.find(e=>e.dataset.fbArea===n)?.dataset.fbLabel||n,allow:i?.allow??null,max:i?.max??null,empty:o.find(e=>e.dataset.fbArea===n)??null,blocks:a.filter(e=>e.dataset.fbArea===n)})}for(let e of a)n(e,this.blocks?.find(t=>t.name===e.dataset.fbName)??null)};return n(null,e),t}fitsArea(e,t){let n=t.blocks.filter(t=>t!==e.element).length;return t.max!==null&&n>=t.max||e.element&&(t.parent===e.element||e.element.contains(t.parent))?!1:t.allow?t.allow.includes(e.name):!e.widget}dropPlaces(e){let t=[];for(let n of this.areasOnPage()){if(!this.fitsArea(e,n))continue;let r=e=>({parent:n.parent?.dataset.fbBlock??null,parentName:n.parentName,area:n.area,after:e}),i=n.blocks.map(e=>({block:e,rect:e.getBoundingClientRect()})).filter(({rect:e})=>e.width>0&&e.height>0);if(i.length===0){let e=n.empty?.getBoundingClientRect();e&&e.width>0&&t.push({...L(e,`top`),box:!0,rect:{left:e.left,top:e.top,width:e.width,height:Math.max(e.height,24),right:e.right,bottom:e.top+Math.max(e.height,24)},target:r(null)});continue}let a=i.length>1&&i[1].rect.top<i[0].rect.bottom-1&&Math.abs(i[1].rect.top-i[0].rect.top)<i[0].rect.height,o=getComputedStyle(i[0].block).direction===`rtl`,s=a?o?`right`:`left`:`top`,c=a?o?`left`:`right`:`bottom`,l=i.map(({block:e})=>e).indexOf(e.element);l!==0&&t.push({...L(i[0].rect,s),target:r(null)}),i.forEach(({block:n,rect:i},a)=>{n!==e.element&&a!==l-1&&t.push({...L(i,c),target:r(n.dataset.fbBlock)})})}return t}startDrag(e,t){let n=t.dataset.fbBlock,r={name:t.dataset.fbName??``,widget:this.blocks?.find(e=>e.name===t.dataset.fbName)?.widget===!0,element:t};this.describe().then(()=>this.bar.requestUpdate()),this.bar.drag?.start(e,{label:t.dataset.fbTitle??``,places:()=>this.dropPlaces(r),drop:e=>this.change(`page.move-block`,{block:n,parent:e.parent,area:e.area,after:e.after},()=>n)})}async hide(e,t){await this.change(`page.hide-block`,{block:e.dataset.fbBlock,hidden:t},()=>e.dataset.fbBlock)}async copy(e){await this.change(`page.copy-block`,{block:e.dataset.fbBlock},e=>e.block)}async remove(e){let t=z(e),n=At(t,e.dataset.fbArea),r=n.indexOf(e),i=n[r+1]??n[r-1]??t;await this.change(`page.remove-block`,{block:e.dataset.fbBlock},()=>i?.dataset.fbBlock??null)}async change(e,t,n,r=!1,i=null){this.busy=!0,this.bar.requestUpdate(),await this.bar.editing?.flushAll();let a=await this.bar.run(e,{id:this.bar.config.page.id,language:this.bar.config.language,...t});if(!a.ok)return this.busy=!1,this.confirming=!1,this.panel&&={...this.panel,busy:!1},this.bar.requestUpdate(),!1;this.bar.changed(a.data?.entry??null),Nt(this.restoreKey,{block:n(a.data??{}),panel:r,field:i});let o=[`structure`,`elements`].filter(e=>this.bar[e]?.state).map(e=>[e,this.bar[e].state]),s=await this.bar.refresh();for(let[e,t]of o)await s?.[e]?.show(null,t);return s??!0}async query(e,t=null){let n=t?`?`+new URLSearchParams(t):``;try{let t=await fetch(this.bar.config.queries+e+n,{headers:{Accept:`application/json`},credentials:`same-origin`});return t.ok?(await t.json()).data:null}catch{return null}}async describe(){if(!this.blocks){let[e,t,n]=await Promise.all([this.query(`block.list`),this.query(`layout.list`),this.query(`block.groups`)]);this.blocks=e??[],this.layouts=t??[],this.groups=n??[]}}async pageData(){let e=await this.query(`page.show`,{id:this.bar.config.page.id});return e?.draft??e?.published??null}async openPicker(e){this.picker={...e,query:``,loading:!0,info:null},this.bar.requestUpdate(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`dialog.picker`)?.showModal();let[,t]=await Promise.all([this.describe(),e.parentName?null:this.pageData()]);if(!this.picker)return;let n=(e.parentName?this.blocks.find(t=>t.name===e.parentName):this.layouts.find(e=>e.name===t?.layout))?.areas?.find(t=>t.name===e.area)??null,r=At(e.parent?document.querySelector(`${R}[data-fb-block="${CSS.escape(e.parent)}"]`):null,e.area).length,i=this.blocks.filter(e=>e.offered!==!1&&(n?.allow?n.allow.includes(e.name):!e.widget)),a=i.length>wt?this.groupsOf(i):[];this.picker={...this.picker,loading:!1,info:n,full:n?.max!=null&&r>=n.max,choices:i,groups:a,group:a.find(e=>e.name===Et||!e.lead)?.name??null},this.bar.requestUpdate(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`dialog.picker :is(input, .picker-cards button)`)?.focus()}closePicker(){let e=this.picker;this.bar.renderRoot.querySelector(`dialog.picker`)?.close(),this.picker=null,this.bar.requestUpdate();let t=e?.after??e?.parent;(t?document.querySelector(`${R}[data-fb-block="${CSS.escape(t)}"]`):null)?.focus({preventScroll:!0})}groupsOf(e){let t=this.labels,n=new Set((this.groups??[]).map(e=>e.name)),r=(this.groups??[]).map(n=>({name:n.name,title:t.groups?.[n.name]??n.title,blocks:e.filter(e=>e.group===n.name)}));r.push({name:``,title:t.otherGroup,blocks:e.filter(e=>!n.has(e.group))});let i=r.filter(e=>e.blocks.length>0);if(i.length<2)return[];let a=e.filter(e=>e.tailored),o=i.flatMap(e=>e.blocks);return[...a.length>0&&a.length<e.length?[{name:Et,title:t.siteGroup,blocks:o.filter(e=>e.tailored),lead:!0}]:[],{name:Dt,title:t.allGroup,blocks:o,lead:!0},...i]}pickGroup(e){this.picker={...this.picker,group:e,query:``},this.bar.requestUpdate()}pickerDialog(){let e=this.picker;if(!e)return k;let t=this.labels,n=e.query.trim().toLowerCase(),r=e.groups??[],i=e=>r.find(t=>!t.lead&&t.blocks.includes(e))?.title??``,a=e=>[e.title,e.description,...e.keywords??[],i(e)].some(e=>e.toLowerCase().includes(n)),o=e.choices??[];n===``?r.length>0&&(o=r.find(t=>t.name===e.group)?.blocks??[]):o=o.filter(a);let s=e.info?.label||e.area,c=n===``?r.find(t=>t.name===e.group):null,l;return l=e.loading?E`<p class="hint">${t.loading}</p>`:e.full?E`<p class="hint">${t.areaFull.replace(`{area}`,s)}</p>`:(e.choices??[]).length===0?E`<p class="hint">${t.noBlocks}</p>`:E`
                ${e.choices.length>6?E`<label>${t.search}
                    <input type="text" .value=${e.query} autocomplete="off"
                        @input=${e=>{this.picker={...this.picker,query:e.target.value},this.bar.requestUpdate()}}></label>`:k}
                <div class="picker-body">
                    ${r.length>0?E`<ul class="picker-groups" aria-label=${t.blockGroups}>
                        ${r.map(e=>E`<li class=${e.lead?`lead`:k}><button type="button" aria-pressed=${String(e===c)} @click=${()=>this.pickGroup(e.name)}>
                            <span>${e.title}</span><span class="count">${e.blocks.length}</span></button></li>`)}
                    </ul>`:k}
                    <ul class="picker-cards" aria-label=${c?.title??t.addBlock}>
                        ${o.map(e=>E`<li><button type="button" ?disabled=${this.busy} @click=${()=>this.add(e)}>
                            ${kt(e.preview,e.group)}
                            <span>${e.title}</span>${e.description?E`<small>${e.description}</small>`:k}</button></li>`)}
                        ${o.length===0?E`<li class="hint">${t.noBlocks}</li>`:k}
                    </ul>
                </div>`,E`<dialog class="picker ${(e.groups??[]).length>0?`grouped`:``}" aria-labelledby="fb-picker-title" @cancel=${e=>{e.preventDefault(),this.closePicker()}}>
            <form @submit=${e=>e.preventDefault()}>
                <h2 id="fb-picker-title">${t.addBlock}</h2>
                ${s?E`<p class="hint">${t.intoArea.replace(`{area}`,s)}</p>`:k}
                ${l}
                <div class="actions"><button type="button" @click=${()=>this.closePicker()}>${t.cancel}</button></div>
            </form>
        </dialog>`}async add(e){let t=this.picker;await this.change(`page.add-block`,{name:e.name,parent:t.parent,area:t.area,after:t.after},e=>e.block)}async openPanel(e,t=`content`){let n=e.dataset.fbBlock;this.bar.design?.hide(),this.bar.pagePanel?.hide(),this.bar.navigationPanel?.hide(),this.bar.comments?.hide(),this.bar.outline?.hide(),this.bar.structure?.hide(),this.bar.elements?.hide(),this.panel={id:n,title:e.dataset.fbTitle??``,tab:t,loading:!0,busy:!1},this.bar.requestUpdate();let[,r]=await Promise.all([this.describe(),this.pageData()]),i=jt(r?.translations?.[this.bar.config.language]?.content??null,n),a=this.blocks.find(t=>t.name===(i?.block??e.dataset.fbName))??null;this.panel?.id===n&&(this.panel={...this.panel,loading:!1,data:i,summary:a},this.bar.requestUpdate(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`.panel h2`)?.focus())}async openHistory(e){let t=e.dataset.fbBlock;this.bar.design?.hide(),this.bar.pagePanel?.hide(),this.bar.navigationPanel?.hide(),this.bar.comments?.hide(),this.bar.outline?.hide(),this.bar.structure?.hide(),this.bar.elements?.hide(),this.panel={id:t,title:e.dataset.fbTitle??``,mode:`history`,loading:!0,busy:!1},this.bar.requestUpdate();let n=await this.query(`page.history`,{id:this.bar.config.page?.id??``,block:t,language:this.bar.config.language,limit:String(Tt)});this.panel?.id===t&&this.panel.mode===`history`&&(this.panel={...this.panel,loading:!1,entries:n?.entries??null,more:!!n?.next},this.bar.requestUpdate(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`.panel h2`)?.focus())}historyView(e){let t=this.labels;if(e.loading)return E`<p class="hint">${t.loading}</p>`;if(!e.entries)return E`<p class="hint">${t.historyFailed}</p>`;let n=this.bar.config.history.names,r=new Intl.DateTimeFormat(this.bar.config.ui?.language||void 0,{dateStyle:`medium`,timeStyle:`short`}),i=this.bar.config.history.screen+`?block=`+encodeURIComponent(e.id);return E`${e.entries.length===0?E`<p class="hint">${t.noHistory}</p>`:E`<ol class="history">${e.entries.map(e=>E`<li>
                <p class="history-title">${n.actions[e.action]??e.action}${e.undone?E` <span class="history-badge">${t.undone}</span>`:k}</p>
                <p class="hint">${r.format(new Date(e.createdAt))} · ${e.actorType===`system`?t.system:e.actorName??t.unknown} · ${n.channels[e.channel]??e.channel}${e.device?` · ${e.device}`:``}</p>
                ${e.changes.filter(e=>e.block!==null||e.path!==``).map(e=>this.changeView(e,n))}
            </li>`)}</ol>`}${e.more?E`<p class="hint">${t.moreHistory}</p>`:k}
            <a class="history-link" href=${i}>${t.wholeHistory}</a>`}changeView(e,t){let n=this.labels,r=[e.block===this.panel?.id?null:e.blockTitle,e.field].filter(Boolean);e.block!==null&&e.path===``&&r.push(e.old===null?n.historyAdded:e.new===null?n.historyRemoved:n.historyChanged);let i=t.states[e.state];return E`<div class="change">
            ${r.length||i?E`<p class="hint">${[...r,i].filter(Boolean).join(` · `)}</p>`:k}
            ${e.oldText?E`<p class="old"><span class="visually-hidden">${n.before} </span>${e.oldText}</p>`:k}
            ${e.newText?E`<p class="new"><span class="visually-hidden">${n.after} </span>${e.newText}</p>`:k}
        </div>`}closePanel(){let e=this.panel?.id;this.panel=null,this.bar.requestUpdate(),(e?document.querySelector(`${R}[data-fb-block="${CSS.escape(e)}"]`):null)?.focus({preventScroll:!0})}panelView(){let e=this.panel;if(!e)return k;let t=this.labels,n;return n=e.mode===`history`?this.historyView(e):e.loading?E`<p class="hint">${t.loading}</p>`:!e.data||!e.summary?E`<p class="hint">${t.blockGone}</p>`:this.settings(e.data,e.summary),E`<section class="panel" role="region" aria-labelledby="fb-panel-title"
            @keydown=${e=>{e.key===`Escape`&&(e.preventDefault(),this.closePanel())}}>
            <header>
                <h2 id="fb-panel-title" tabindex="-1">${(e.mode===`history`?t.historyOf:t.settingsOf).replace(`{block}`,e.title)}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.closePanel()}>${F(`close`)}</button>
            </header>
            <form @submit=${e=>e.preventDefault()}>
                <fieldset ?disabled=${e.busy}>${n}</fieldset>
            </form>
        </section>`}settings(e,t){let n=this.labels,r=e.variant??`Default`,i=t.variants.find(e=>e.name===r)??t.variants[0],a=i?.options??[],o=t.fields.filter(e=>Ct.includes(e.type)),s=t.fields.filter(e=>e.type===`list`),c=t.variants.some(e=>e.preview),l=t.variants.length>1||a.length>0,u=o.length>0||s.length>0,d=this.bar.config.plugin?.block===t.name?this.bar.config.plugin:null;if(!l&&!u&&!d)return E`<p class="hint">${n.noSettings}</p>`;let f=E`
            ${t.variants.length>1?E`<fieldset>
                <legend>${n.variant}</legend>
                ${t.variants.map(n=>E`<label class="choice">
                    <input type="radio" name="variant" .value=${n.name} .checked=${n.name===i?.name}
                        @change=${()=>this.setVariant(e,t,n)}>
                    ${c?kt(n.preview,t.group):k}
                    <span>${n.title}${n.description?E`<small>${n.description}</small>`:k}</span>
                </label>`)}
            </fieldset>`:k}
            ${a.length>0?E`<fieldset>
                <legend>${n.options}</legend>
                ${a.map(t=>this.optionInput(e,t))}
            </fieldset>`:k}`,p=E`
            ${o.length>0?E`<fieldset>
                ${l?k:E`<legend>${n.content}</legend>`}
                ${o.map(t=>this.fieldInput(e,t,t.name,e.fields?.[t.name]??null))}
            </fieldset>`:k}
            ${s.map(t=>this.listView(e,t))}`,m=[...d?[[`entries`,d.label]]:[],...u?[[`content`,n.contentTab]]:[],...l?[[`appearance`,n.appearance]]:[]];if(m.length===1)return d?this.entriesView(d):u?p:f;let h=m.some(([e])=>e===this.panel?.tab)?this.panel.tab:m[0][0];return E`<div class="tabs" role="tablist" aria-label=${n.settingsOf.replace(`{block}`,this.panel?.title??``)}
                @keydown=${e=>this.tabsKey(e,m.map(([e])=>e),h)}>
                ${m.map(([e,t])=>E`<button type="button" role="tab" id=${`fb-panel-tab-${e}`} aria-selected=${e===h?`true`:`false`}
                    aria-controls=${`fb-panel-${e}`} tabindex=${e===h?`0`:`-1`} @click=${()=>this.showTab(e)}>${t}</button>`)}
            </div>
            <div class="tab-panel" role="tabpanel" id=${`fb-panel-${h}`} aria-labelledby=${`fb-panel-tab-${h}`}>
                ${h===`entries`?this.entriesView(d):h===`content`?p:f}
            </div>`}pluginOf(e){let t=this.bar.config.plugin;return t&&e?.dataset.fbName===t.block?t:null}createEntry(){let e=this.bar.config.plugin;e?.create&&this.bar.openEmbed(e.new,e.create)}entriesView(e){let t=this.labels,n=e=>e.published?e.draft?t.entryChanged:null:t.entryDraft,r=this.panel?.confirmDelete??null,i=(e,t,n=``)=>E`<button type="button" class=${n} ?disabled=${this.panel?.busy} @click=${t}>${e}</button>`;return E`
            ${e.create?E`<button type="button" class="objects-new" @click=${()=>this.createEntry()}>${F(`plus`)}${e.create}</button>`:k}
            ${e.entries.length===0?E`<p class="hint">${t.noEntries}</p>`:E`<ul class="objects">${e.entries.map(a=>E`<li class="object">
                    <p class="object-title">
                        ${a.url?E`<a href=${a.url}>${a.title||t.entryUntitled}</a>`:E`<span>${a.title||t.entryUntitled}</span>`}
                        ${n(a)?E` <span class="object-badge">${n(a)}</span>`:k}
                    </p>
                    ${r===a.id?E`<div class="object-actions">
                            <span class="note">${t.entryDeleteConfirm.replace(`{title}`,a.title||t.entryUntitled)}</span>
                            ${i(t.entryDelete,()=>this.entryAction(`${e.type}.delete`,{id:a.id}),`danger solid`)}
                            ${i(t.cancel,()=>this.confirmDelete(null))}
                        </div>`:E`<div class="object-actions">
                            ${i(t.entryEdit,()=>this.bar.openEmbed(a.edit,a.title||t.entryUntitled))}
                            ${a.publish?i(t.entryPublish,()=>this.entryAction(`${e.type}.publish`,{ids:[a.id]}),`primary`):k}
                            ${a.unpublish?i(t.entryUnpublish,()=>this.entryAction(`${e.type}.unpublish`,{id:a.id})):k}
                            ${a.discard?i(t.entryDiscard,()=>this.entryAction(`${e.type}.discard`,{id:a.id})):k}
                            ${a.delete?i(t.entryDelete,()=>this.confirmDelete(a.id),`danger`):k}
                        </div>`}
                </li>`)}</ul>`}`}confirmDelete(e){this.panel&&(this.panel={...this.panel,confirmDelete:e},this.bar.requestUpdate())}async entryAction(e,t){if(!this.panel)return;this.panel={...this.panel,busy:!0,confirmDelete:null},this.bar.requestUpdate();let n=await this.bar.action(e,t);n?.ok?(this.remember(this.panel.id,!0,`entries`),await this.bar.refresh()):(this.panel={...this.panel,busy:!1},this.bar.requestUpdate(),this.bar.fail(n))}showTab(e){this.panel&&this.panel.tab!==e&&(this.panel={...this.panel,tab:e},this.bar.requestUpdate())}tabsKey(e,t,n){let r=t.indexOf(n),i={ArrowRight:1,ArrowLeft:-1}[e.key],a=i?t[(r+i+t.length)%t.length]:{Home:t[0],End:t.at(-1)}[e.key];a&&(e.preventDefault(),this.showTab(a),this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(`#fb-panel-tab-${a}`)?.focus()))}optionInput(e,t){let n=e.options?.[t.name]??t.default,r=n=>this.setOption(e,t.name,n),i=t.description?E`<small class="hint">${t.description}</small>`:k,a=this.labels;switch(t.type){case`boolean`:return E`<label class="check"><input type="checkbox" .checked=${n===!0}
                    @change=${e=>r(e.target.checked)}>${t.label}</label>`;case`choice`:return t.multiple?this.choicesInput(t,n,r,i):E`<label>${t.label}
                    <select @change=${e=>r(e.target.value)}>
                        ${t.default===``?E`<option value="" ?selected=${n===``}>${a.noChoice}</option>`:k}
                        ${t.choices.map(e=>E`<option .value=${String(e.value)} ?selected=${String(e.value)===String(n)}>${e.label}</option>`)}
                    </select>${i}</label>`;case`number`:return E`<label>${t.label}
                    <input type="number" .value=${String(n??``)} min=${t.min??k} max=${t.max??k}
                        @change=${e=>r(e.target.value===``?t.default:Number(e.target.value))}>${i}</label>`;default:return E`<label>${t.label}
                    <input type="text" .value=${String(n??``)}
                        @change=${e=>r(e.target.value)}>${i}</label>`}}choicesInput(e,t,n,r){let i=(Array.isArray(t)?t:[]).map(String),a=e.choices.find(e=>String(e.value)===``),o=e.choices.filter(e=>String(e.value)!==``),s=(e,t)=>{let r=t?[...i,String(e.value)]:i.filter(t=>t!==String(e.value));n(o.filter(e=>r.includes(String(e.value))).map(e=>String(e.value)))};return E`<div class="choices" role="group" aria-label=${e.label}>
            <span>${e.label}</span>
            ${a?E`<label class="check"><input type="checkbox" .checked=${i.length===0}
                @change=${e=>e.target.checked?n([]):e.target.checked=!0}>${a.label}</label>`:k}
            ${o.map(e=>E`<label class="check"><input type="checkbox" .checked=${i.includes(String(e.value))}
                @change=${t=>s(e,t.target.checked)}>${e.label}</label>`)}
            ${r}
        </div>`}fieldInput(e,t,n,r){if(t.type===`link`){let i=r?r.text||r.target||(r.media?this.labels.linkFile:null)||r.url:this.labels.noLink;return E`<div><span class="hint">${t.label}</span>
                <button type="button" class="link-field" @click=${()=>this.editLink(e,n,r)}>
                    <span>${i}</span>${F(`link`)}</button></div>`}if(t.type===`image`)return E`<div><span class="hint">${t.label}</span>
                <button type="button" class="link-field" @click=${()=>this.editImage(e,n,r,`image`,t.caption===!0,t.recommended??null)}>
                    <span>${r?.media?this.labels.imageChosen:this.labels.noImage}</span>${F(`image`)}</button></div>`;if(t.type===`video`)return E`<div><span class="hint">${t.label}</span>
                <button type="button" class="link-field" @click=${()=>this.editImage(e,n,r,`video`)}>
                    <span>${r?.media?this.labels.videoChosen:this.labels.noVideo}</span>${F(`video`)}</button></div>`;if(t.type===`file`)return E`<div><span class="hint">${t.label}</span>
                <button type="button" class="link-field" @click=${()=>this.editImage(e,n,r,`file`)}>
                    <span>${r?.media?r.text||this.labels.documentChosen:this.labels.noDocument}</span>${F(`file`)}</button></div>`;if(t.type===`icon`){let i=this.bar.icons.describe(r);return E`<div><span class="hint">${t.label}</span>
                <button type="button" class="link-field icon-choice" @click=${()=>this.editIcon(e,n,r)}>
                    <span>${r?i?.label??r:this.labels.noIcon}</span>${i?Qe(i.svg):F(`symbol`)}</button></div>`}let i=t.type===`headline`&&Array.isArray(t.settings?.parts)?t.settings.parts:[],a=i.length>0&&r&&typeof r==`object`?r.text??null:r,o=t=>{let a=t.target.value.trim()===``?null:t.target.value;this.setField(e,n,r,i.length>0?Pt(a,r,null,null):a)},s=e=>{e.key===`Enter`&&!(e.shiftKey&&e.target.tagName===`TEXTAREA`)&&(e.preventDefault(),e.target.blur())};return E`<label>${t.label}
            ${t.type===`text`?E`<textarea rows="3" .value=${r??``} placeholder=${t.placeholder||k} @change=${o}></textarea>`:typeof a==`string`&&a.includes(`
`)?E`<textarea rows="2" .value=${a} placeholder=${t.placeholder||k} @change=${o} @keydown=${s}></textarea>`:E`<input type="text" .value=${a??``} placeholder=${t.placeholder||k} @change=${o} @keydown=${s}>`}
        </label>
        ${i.map(t=>E`<label class="part">${this.labels[t]??t}
            <input type="text" .value=${r&&typeof r==`object`?r[t]??``:``} @keydown=${s}
                @change=${i=>this.setField(e,n,r,Pt(null,r,t,i.target.value.trim()===``?null:i.target.value.trim()))}>
        </label>`)}`}listView(e,t){let n=this.labels,r=Array.isArray(e.fields?.[t.name])?e.fields[t.name]:[],i=t.fields.filter(e=>Ct.includes(e.type)),a=this.panel.open??[],o=r.length-1,s=e=>{this.panel={...this.panel,open:a.includes(e)?a.filter(t=>t!==e):[...a,e]},this.bar.requestUpdate()};return E`<fieldset>
            <legend>${t.label}</legend>
            <ol class="entries">
                ${r.map((r,c)=>{let l=Ft(r,t.fields,c+1,n),u=`${t.name}/${c}`,d=a.includes(u);return E`<li>
                        <div class="entry-head">
                            ${i.length>0?E`<button type="button" class="entry-toggle" aria-expanded=${d?`true`:`false`}
                                    @click=${()=>s(u)}>${F(d?`collapse`:`expand`)}<span>${l}</span></button>`:E`<span class="entry-toggle">${l}</span>`}
                            <button type="button" aria-label="${n.moveUp}: ${l}" title=${n.moveUp} ?disabled=${c===0}
                                @click=${()=>this.listChange(`page.move-list-entry`,e,{path:u,to:c-1})}>${F(`up`)}</button>
                            <button type="button" aria-label="${n.moveDown}: ${l}" title=${n.moveDown} ?disabled=${c===o}
                                @click=${()=>this.listChange(`page.move-list-entry`,e,{path:u,to:c+1})}>${F(`down`)}</button>
                            <button type="button" class="danger" aria-label="${n.removeEntry}: ${l}" title=${n.removeEntry}
                                @click=${()=>this.listChange(`page.remove-list-entry`,e,{path:u})}>${F(`trash`)}</button>
                        </div>
                        ${d?E`<div class="entry-fields">
                            ${i.map(t=>this.fieldInput(e,t,`${u}/${t.name}`,r?.[t.name]??null))}
                        </div>`:k}
                    </li>`})}
            </ol>
            <button type="button" class="add" @click=${()=>this.listChange(`page.add-list-entry`,e,{path:t.name})}>${F(`plus`)}${n.addEntry}</button>
        </fieldset>`}panelChange(e,t){return this.panel={...this.panel,busy:!0},this.bar.requestUpdate(),this.change(e,t,()=>this.panel.id,!0)}setVariant(e,t,n){let r=n.options.map(e=>e.name),i=Object.fromEntries(Object.entries(e.options??{}).filter(([e])=>r.includes(e)));return this.panelChange(`page.update-block`,{block:e.id,variant:n.name,options:i})}setOption(e,t,n){return this.panelChange(`page.update-block`,{block:e.id,options:{...e.options??{},[t]:n}})}setField(e,t,n,r){return(n??null)===(r??null)?null:this.panelChange(`page.update-field`,{block:e.id,path:t,value:r,previous:n})}listChange(e,t,n){return this.panelChange(e,{block:t.id,...n})}editImage(e,t,n,r=`image`,i=!1,a=null){let o=this.bar.renderRoot.activeElement;this.bar.media.open({kind:r,value:n,caption:i,recommended:a,apply:r=>this.panelChange(`page.update-field`,{block:e.id,path:t,value:r,previous:n}),remove:()=>this.panelChange(`page.update-field`,{block:e.id,path:t,value:null,previous:n}),done:()=>o?.focus()})}editIcon(e,t,n){let r=this.bar.renderRoot.activeElement;this.bar.icons.open({value:n,apply:r=>this.panelChange(`page.update-field`,{block:e.id,path:t,value:r,previous:n}),remove:()=>this.panelChange(`page.update-field`,{block:e.id,path:t,value:null,previous:n}),done:()=>r?.focus()})}editLink(e,t,n){let r=this.bar.renderRoot.activeElement;this.bar.openLink({withText:!0,text:n?.text??``,href:xt(n),withFile:!0,newWindow:n?.newWindow===!0,apply:({text:r,href:i,newWindow:a})=>{let o=bt(i);r&&(o.text=r),a&&(o.newWindow=!0),this.panelChange(`page.update-field`,{block:e.id,path:t,value:o,previous:n})},remove:()=>this.panelChange(`page.update-field`,{block:e.id,path:t,value:null,previous:n}),done:()=>r?.focus()})}},zt=class{constructor(e){this.bar=e,this.threads=[],this.state=null,this.picking=!1,this.onPick=e=>this.pick(e),this.onKey=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.stopPicking())}}get labels(){return this.bar.labels}get config(){return this.bar.config?.comments??null}get pageId(){return this.bar.config?.page?.id??null}get designPage(){return!!this.bar.config?.designPage}get available(){return!!(this.config&&(this.pageId||this.designPage))}get open(){return this.threads.filter(e=>e.status===`open`).length}async load(){if(!this.available)return;let e=this.designPage?`design=true`:`pageId=${encodeURIComponent(this.pageId)}`;try{let t=await fetch(`${this.bar.config.queries}comment.list?${e}`,{headers:{Accept:`application/json`},credentials:`same-origin`});this.threads=t.ok?(await t.json()).data??[]:[]}catch{this.threads=[]}this.bar.requestUpdate()}async show(e=null){this.bar.design?.hide(),this.bar.pagePanel?.hide(),this.bar.navigationPanel?.hide(),this.bar.outline?.hide(),this.bar.structure?.hide(),this.bar.elements?.hide(),this.bar.arranging?.panel&&this.bar.arranging.closePanel(),this.state={current:e,composing:null,confirming:null,error:null,busy:!1},this.bar.requestUpdate(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`#fb-comments-title`)?.focus(),this.bar.renderRoot.querySelector(`[data-thread="${e}"]`)?.scrollIntoView({block:`nearest`})}hide(){this.state=null,this.stopPicking(),this.bar.requestUpdate()}async close(){this.hide(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`[data-fb-comments]`)?.focus()}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}startPicking(){this.picking=!0,this.bar.requestUpdate(),document.addEventListener(`click`,this.onPick,!0),document.addEventListener(`keydown`,this.onKey,!0)}stopPicking(){this.picking&&(this.picking=!1,document.removeEventListener(`click`,this.onPick,!0),document.removeEventListener(`keydown`,this.onKey,!0),this.bar.requestUpdate())}pick(e){if(!i(e.target))return;e.preventDefault(),e.stopPropagation(),this.stopPicking();let t=r(e.target,{event:e,labels:this.labels});this.update({composing:t,error:null}),this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(`.panel.comments textarea`)?.focus())}async run(e,t,n=null){this.update({busy:!0,error:null});let r=await this.bar.action(e,t);if(!r?.ok){let e=r?await r.json().catch(()=>null):null,t=Array.isArray(e?.errors)?e.errors.map(e=>e.message):[];return this.update({busy:!1,error:t.length>0?t.join(` `):e?.detail??this.labels.commentFailed}),!1}return await this.load(),this.update({busy:!1,...n??{}}),!0}async create(e,t){e.preventDefault();let n=new FormData(e.currentTarget).get(`body`),r=this.designPage?t?.design??`page`:null;await this.run(`comment.create`,{pageId:r?null:this.pageId,design:r,body:n,blockId:t?.blockId??null,field:t?.field??null,site:t?.site??!1,landmark:t?.landmark??null,pointX:t?.pointX??null,pointY:t?.pointY??null,language:this.bar.config.language,path:r?location.pathname+location.search:location.pathname,excerpt:t?.excerpt??null,viewport:window.innerWidth},{composing:null})&&this.update({current:this.threads[0]?.id??null})}async reply(e,t){e.preventDefault();let n=e.currentTarget;await this.run(`comment.reply`,{commentId:t.id,body:new FormData(n).get(`body`)},{current:t.id})&&n.reset()}reveal(e){let t=n(e);t&&(t.scrollIntoView({block:`center`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}),this.update({current:e.id}))}button(){if(!this.available)return k;let e=this.labels,t=this.open,n=t?`${e.comments}, ${e.openCount.replace(`{count}`,t)}`:e.comments;return E`<button type="button" data-fb-comments aria-label=${n} title=${n} aria-expanded=${this.state?`true`:`false`}
            @click=${()=>this.state?this.close():this.show()}>${F(`comment`)}${t?E`<span class="comment-count" aria-hidden="true">${t}</span>`:k}</button>`}pins(){let e=this.state?.composing;if(!this.config||this.threads.length===0&&!e?.element)return k;let t=this.labels,r=this.threads.map((e,r)=>{let i=n(e),a=i?this.pinStyle(e,i):null;if(!a)return k;let o=this.threads.length-r;return E`<button type="button" class="comment-pin ${e.status===`done`?`done`:``} ${this.state?.current===e.id?`current`:``}"
                style=${a}
                aria-label=${t.commentPin.replace(`{number}`,o).replace(`{text}`,e.comment.body.slice(0,60))}
                @click=${()=>this.show(e.id)}>${o}</button>`}),i=e?.element?.isConnected?this.pinStyle(e,e.element):null;return i?[...r,E`<span class="comment-pin draft" aria-hidden="true" style=${i}>+</span>`]:r}pinStyle(e,n){let{x:r,y:i,rect:a,point:o}=t(e,n);if(a.bottom<0||a.top>innerHeight||a.width===0&&a.height===0)return null;let s=tt(this.bar,r),[c,l]=o?[`${i}px - var(--fb-size-icon)`,`${s}px`]:[`${i}px - var(--fb-size-icon) / 2`,`${s}px - var(--fb-size-icon) / 2`];return`inset-block-start: max(0px, calc(${c})); inset-inline-start: max(0px, calc(${l}))`}pickHint(){if(!this.picking)return k;let e=this.labels;return E`<div class="comment-hint" role="status">
            <span>${e.pickHint}</span>
            <button type="button" @click=${()=>{this.stopPicking(),this.update({composing:{blockId:null,field:null,site:!1,landmark:null,label:null,excerpt:null,element:null,pointX:null,pointY:null}})}}>${e.wholePage}</button>
            <button type="button" @click=${()=>this.stopPicking()}>${e.cancel}</button>
        </div>`}view(){let e=this.state;if(!e)return k;let t=this.labels;return E`<section class="panel comments" role="region" aria-labelledby="fb-comments-title"
            @keydown=${e=>{e.key===`Escape`&&!this.picking&&(e.preventDefault(),this.close())}}>
            <header>
                <h2 id="fb-comments-title" tabindex="-1">${t.comments}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <div class="comments-body">
                ${e.error?E`<p class="comment-error" role="alert">${e.error}</p>`:k}
                ${e.composing?this.composer(e.composing):E`<button type="button" class="primary" ?disabled=${this.picking}
                    @click=${()=>this.startPicking()}>${F(`plus`)}${t.comment}</button>`}
                ${this.threads.length===0?E`<p class="hint">${t.noComments}</p>`:this.threads.map(e=>this.thread(e))}
            </div>
        </section>`}composer(e){let t=this.labels,n=this.state.busy;return E`<form class="comment-form" @submit=${t=>this.create(t,e)}>
            <p class="hint">${e.label?t.about.replace(`{place}`,e.label):t.aboutPage}</p>
            ${e.excerpt?E`<blockquote>${e.excerpt.length>120?`${e.excerpt.slice(0,120)} …`:e.excerpt}</blockquote>`:k}
            <label>${t.yourComment}<textarea name="body" required maxlength="2000"></textarea></label>
            <div class="comment-actions">
                <button type="submit" class="primary" ?disabled=${n}>${t.send}</button>
                <button type="button" ?disabled=${n} @click=${()=>this.update({composing:null})}>${t.cancel}</button>
            </div>
        </form>`}thread(t){let r=this.labels,i=t.status===`done`,a=n(t),o=this.state.busy,s=this.state.confirming===t.id;return E`<article class="comment-thread ${this.state.current===t.id?`current`:``}" data-thread=${t.id}>
            <div class="comment-meta">
                <span class="comment-badge ${i?`done`:``}">${i?r.doneThread:r.openThread}</span>
                <span class="hint">${e(t,r)??r.aboutPage}</span>
                ${a?E`<button type="button" class="small" @click=${()=>this.reveal(t)}>${r.showPlace}</button>`:k}
            </div>
            ${this.message(t.comment)}
            ${t.replies.map(e=>E`<div class="comment-reply">${this.message(e)}</div>`)}
            ${i&&t.resolvedBy?E`<p class="hint">${r.doneBy.replace(`{name}`,t.resolvedBy)}</p>`:k}
            <form class="comment-form" @submit=${e=>this.reply(e,t)}>
                <label>${r.reply}<textarea name="body" required maxlength="2000"></textarea></label>
                <div class="comment-actions">
                    <button type="submit" ?disabled=${o}>${r.sendReply}</button>
                    ${this.config.resolve?E`<button type="button" ?disabled=${o}
                        @click=${()=>this.run(i?`comment.reopen`:`comment.resolve`,{id:t.id},{current:t.id})}>${i?r.reopen:r.resolve}</button>`:k}
                    ${this.config.delete&&!s?E`<button type="button" class="danger" ?disabled=${o}
                        @click=${()=>this.update({confirming:t.id})}>${r.deleteThread}</button>`:k}
                </div>
                ${s?E`<div class="comment-actions" role="group" aria-label=${r.deleteThread}>
                    <span class="hint">${r.deleteThreadConfirm}</span>
                    <button type="button" class="danger" ?disabled=${o} @click=${()=>this.run(`comment.delete`,{id:t.id},{confirming:null})}>${r.deleteThread}</button>
                    <button type="button" ?disabled=${o} @click=${()=>this.update({confirming:null})}>${r.cancel}</button>
                </div>`:k}
            </form>
        </article>`}message(e){let t=e.createdAt?new Intl.DateTimeFormat(document.documentElement.lang||void 0,{dateStyle:`short`,timeStyle:`short`}).format(new Date(e.createdAt)):``;return E`<div class="comment-message">
            <div class="comment-meta"><strong>${e.authorName}</strong>${e.guest?E`<span class="comment-badge guest">${this.labels.guest}</span>`:k}<span class="hint">${t}</span></div>
            <p>${e.body}</p>
        </div>`}},Bt=d`
    .panel.comments .comments-body {
        display: grid;
        align-content: start;
        gap: var(--fb-space-4);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .panel.comments .comments-body > .primary { justify-self: start; }

    .panel .comment-form { display: grid; gap: var(--fb-space-2); padding: 0; overflow: visible; }

    .panel .comment-actions { display: flex; flex-wrap: wrap; gap: var(--fb-space-2); align-items: center; }

    .panel blockquote {
        margin: 0;
        padding-inline-start: var(--fb-space-2);
        border-inline-start: var(--fb-size-indicator) solid var(--fb-border-strong);
        color: var(--fb-text-muted);
    }

    .comment-thread {
        display: grid;
        gap: var(--fb-space-2);
        padding: var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
    }

    .comment-thread.current { border-color: var(--fb-accent); }

    .comment-meta { display: flex; flex-wrap: wrap; gap: var(--fb-space-1) var(--fb-space-2); align-items: center; }

    .comment-message p { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; }

    .comment-reply { padding-inline-start: var(--fb-space-3); border-inline-start: var(--fb-size-border) solid var(--fb-border); }

    .comment-badge {
        padding: 0 var(--fb-space-2);
        border-radius: var(--fb-radius-full);
        background: var(--fb-info-bg);
        color: var(--fb-info-text);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-medium);
    }

    .comment-badge.done { background: var(--fb-success-bg); color: var(--fb-success-text); }

    .comment-badge.guest { background: var(--fb-surface-2); color: var(--fb-text-muted); }

    .comment-error { margin: 0; color: var(--fb-danger-text); }

    /* The number of open comments on the button of the editor bar. */
    .comment-count {
        min-inline-size: var(--fb-size-icon-sm);
        padding-inline: var(--fb-space-1);
        border-radius: var(--fb-radius-full);
        background: var(--fb-accent);
        color: var(--fb-on-accent);
        font-size: var(--fb-text-xs);
        line-height: var(--fb-size-icon-sm);
        text-align: center;
    }

    .comment-pin {
        position: absolute;
        min-inline-size: var(--fb-size-icon);
        min-block-size: var(--fb-size-icon);
        padding: 0 var(--fb-space-1);
        pointer-events: auto;
        border: var(--fb-size-border) solid var(--fb-on-accent);
        border-radius: var(--fb-radius-full);
        border-end-start-radius: 0;
        background: var(--fb-accent);
        color: var(--fb-on-accent);
        font-size: var(--fb-text-xs);
        box-shadow: var(--fb-shadow-sm);
    }

    .comment-pin.done { background: var(--fb-surface-2); color: var(--fb-text-muted); }

    .comment-pin.current { outline: var(--fb-size-focus) solid var(--fb-focus); }

    .comment-pin.draft { display: grid; place-items: center; pointer-events: none; border-color: var(--fb-accent); background: var(--fb-surface); color: var(--fb-accent); }

    .comment-hint {
        position: absolute;
        inset-block-start: var(--fb-space-4);
        inset-inline-start: var(--fb-space-4);
        display: flex;
        flex-wrap: wrap;
        gap: var(--fb-space-2) var(--fb-space-3);
        align-items: center;
        max-inline-size: min(var(--fb-size-form), calc(100vw - 2 * var(--fb-space-4)));
        padding: var(--fb-space-2) var(--fb-space-2) var(--fb-space-2) var(--fb-space-4);
        pointer-events: auto;
        border-radius: var(--fb-radius-lg);
        background: var(--fb-inverse-bg);
        color: var(--fb-inverse-text);
        box-shadow: var(--fb-shadow-lg);
    }
`,Vt=400,Ht=4.5,Ut=[[`color`,`designColors`],[`font`,`designFonts`],[`length`,`designSizes`],[`choice`,`designMore`]];function B(e){let t=String(e).trim().toLowerCase();return/^#[0-9a-f]{3}$/.test(t)?[1,2,3].map(e=>parseInt(t[e]+t[e],16)):/^#[0-9a-f]{6}$/.test(t)?[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)):null}function Wt([e,t,n]){let[r,i,a]=[e,t,n].map(e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4});return .2126*r+.7152*i+.0722*a}function Gt(e,t){let n=B(e),r=B(t);if(!n||!r)return null;let[i,a]=[Wt(n),Wt(r)].sort((e,t)=>t-e);return Math.round((i+.05)/(a+.05)*100)/100}var Kt=class{constructor(e){this.bar=e,this.state=null,this.pending={},this.timer=null,this.saving=Promise.resolve()}get labels(){return this.bar.labels}get open(){return this.state!==null}async show(){this.bar.arranging?.closePanel?.(),this.bar.comments?.hide(),this.bar.outline?.hide(),this.bar.structure?.hide(),this.bar.elements?.hide(),this.bar.pagePanel?.hide(),this.bar.navigationPanel?.hide(),this.state={loading:!0,design:null,busy:!1,confirming:!1},this.bar.requestUpdate();let e=null;try{let t=await fetch(this.bar.config.queries+`design.show`,{headers:{Accept:`application/json`},credentials:`same-origin`});e=t.ok?await t.json():null}catch{e=null}this.state&&(this.update({loading:!1,design:e?.data??null}),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`#fb-design-title`)?.focus())}async close(){this.hide(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`[data-fb-more]`)?.focus()}hide(){this.state&&(this.flush(),this.state=null,this.bar.requestUpdate())}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}token(e){return this.state?.design?.tokens.find(t=>t.name===e)??null}cssOf(e,t){return e.options.find(e=>e.value===t)?.css??t}change(e,t){let n=t??e.default;document.documentElement.style.setProperty(`--${e.name}`,this.cssOf(e,n)),this.replace(e.name,{value:n,css:this.cssOf(e,n)}),this.pending={...this.pending,[e.name]:t},clearTimeout(this.timer),this.timer=setTimeout(()=>this.flush(),Vt)}replace(e,t){let n=this.state.design;this.update({design:{...n,draft:!0,tokens:n.tokens.map(n=>n.name===e?{...n,...t}:n)}})}async flush(){clearTimeout(this.timer);let e=this.pending;this.pending={},Object.keys(e).length>0&&(this.saving=this.saving.then(()=>this.save(e),()=>this.save(e))),await this.saving}async save(e){let t=await this.bar.run(`design.update`,{tokens:e});t.ok&&this.state&&Object.keys(this.pending).length===0&&this.apply(t.data)}apply(e){for(let t of e.tokens)document.documentElement.style.setProperty(`--${t.name}`,t.css);this.update({design:e,busy:!1,confirming:!1})}async publish(){await this.flush(),this.update({busy:!0});let e=await this.bar.run(`design.publish`,{});e.ok?(this.apply(e.data),this.bar.message={tone:`success`,text:this.labels.designIsPublished}):this.update({busy:!1})}async discard(){clearTimeout(this.timer),this.pending={},this.update({busy:!0}),await this.saving;let e=await this.bar.run(`design.discard`,{});e.ok?(this.apply(e.data),this.bar.message={tone:`info`,text:this.labels.designIsDiscarded}):this.update({busy:!1,confirming:!1})}view(){let e=this.state;if(!e)return k;let t=this.labels,n=e.design,r;return r=e.loading?E`<p class="hint">${t.loading}</p>`:n?n.tokens.length===0?E`<p class="hint">${t.designNone}</p>`:E`${Ut.map(([e,r])=>this.group(n.tokens.filter(t=>t.type===e),t[r]))}`:E`<p class="hint">${t.failed}</p>`,E`<section class="panel design" role="region" aria-labelledby="fb-design-title"
            @keydown=${e=>{e.key===`Escape`&&(e.preventDefault(),this.close())}}>
            <header>
                <h2 id="fb-design-title" tabindex="-1">${t.designTitle}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <form @submit=${e=>e.preventDefault()}>
                ${n?E`<p class="hint" role="status">${n.draft?t.designDraft:t.designLive}</p>`:k}
                <fieldset ?disabled=${e.busy}>${r}</fieldset>
            </form>
            ${n?this.footer(n):k}
        </section>`}footer(e){let t=this.labels;return this.state.confirming?E`<footer>
                <p class="hint">${t.designDiscardConfirm}</p>
                <div class="actions">
                    <button type="button" @click=${()=>this.update({confirming:!1})}>${t.cancel}</button>
                    <button type="button" class="danger solid" ?disabled=${this.state.busy} @click=${()=>this.discard()}>${t.discardYes}</button>
                </div>
            </footer>`:E`<footer class="actions">
            ${e.draft&&this.bar.config.design.discard?E`<button type="button" class="danger" ?disabled=${this.state.busy}
                @click=${()=>this.update({confirming:!0})}>${t.designDiscard}</button>`:k}
            ${this.bar.config.design.publish?E`<button type="button" class="primary" ?disabled=${this.state.busy||!e.draft}
                @click=${()=>this.publish()}>${t.designPublish}</button>`:k}
        </footer>`}group(e,t){return e.length===0?k:E`<fieldset><legend>${t}</legend>${e.map(e=>this.field(e))}</fieldset>`}field(e){let t=`fb-design-${e.name}`,n=e.value===e.default?k:E`<button type="button" class="reset" aria-label=${this.labels.designResetOf.replace(`{token}`,e.label)} title=${this.labels.designReset}
                @click=${()=>this.change(e,null)}>${F(`restore`)}</button>`;switch(e.type){case`color`:return E`<div class="token">
                    <label for=${t}>${e.label}</label>
                    <div class="row">
                        <input type="color" id=${t} .value=${B(e.value)?e.value:`#000000`} @input=${t=>this.change(e,t.target.value)}>
                        <input type="text" class="hex" .value=${e.value} maxlength="7" spellcheck="false" aria-label=${this.labels.designHex.replace(`{token}`,e.label)}
                            @change=${t=>this.typed(e,t.target)}>
                        ${n}
                    </div>
                    ${this.contrastHint(e)}
                </div>`;case`font`:return E`<div class="token">
                    <label for=${t}>${e.label}</label>
                    <div class="row">
                        <select id=${t} style="font-family: ${e.css}" @change=${t=>this.change(e,t.target.value)}>
                            ${e.options.map(t=>E`<option value=${t.value} ?selected=${t.value===e.value} style="font-family: ${t.css}">${this.labels.fontNames?.[t.value]??t.label}</option>`)}
                        </select>
                        ${n}
                    </div>
                </div>`;case`length`:{let r=parseFloat(e.value);return E`<div class="token">
                    <label for=${t}>${e.label}</label>
                    <div class="row">
                        <input type="range" id=${t} min=${e.min??0} max=${e.max??Math.max(100,r*2)} step=${e.step??1} .value=${String(r)}
                            aria-valuetext=${`${r} ${e.unit}`} @input=${t=>this.change(e,`${t.target.value}${e.unit}`)}>
                        <output for=${t}>${r} ${e.unit}</output>
                        ${n}
                    </div>
                </div>`}default:return E`<fieldset class="token">
                    <legend>${e.label}</legend>
                    ${e.options.map(n=>E`<label class="choice"><input type="radio" name=${t} value=${n.value} .checked=${n.value===e.value}
                        @change=${()=>this.change(e,n.value)}><span>${n.label}</span></label>`)}
                    ${n}
                </fieldset>`}}typed(e,t){let n=t.value.trim();n=n.startsWith(`#`)?n:`#${n}`,B(n)?this.change(e,n.toLowerCase()):t.value=e.value}contrastHint(e){let t=e.contrast?.token;if(!t)return k;let n=this.token(t),r=n?n.css:getComputedStyle(document.documentElement).getPropertyValue(`--${t}`),i=Gt(e.css,r);return i===null||i>=Ht?k:E`<p class="warning">${F(`warning`)}<span>${this.labels.designContrast.replace(`{ratio}`,i.toLocaleString(this.bar.config.language)).replace(`{other}`,n?.label??t)}</span></p>`}},qt=d`
    /* The list scrolls, the buttons below stay in view. */
    .panel.design form { flex: 1; min-block-size: 0; }

    .panel.design footer {
        display: grid;
        gap: var(--fb-space-3);
        padding: var(--fb-space-4) var(--fb-space-5);
        border-block-start: var(--fb-size-border) solid var(--fb-border);
    }

    .panel.design footer.actions { display: flex; }

    .panel .token { display: grid; gap: var(--fb-space-1); }

    .panel .token > label { font-weight: var(--fb-weight-semibold); }

    .panel .row { display: flex; align-items: center; gap: var(--fb-space-2); }

    .panel .row select { flex: 1; }

    .panel .row input[type="range"] { flex: 1; accent-color: var(--fb-accent); }

    .panel .row output { min-inline-size: calc(var(--fb-space-12) + var(--fb-space-2)); color: var(--fb-text-muted); font-variant-numeric: tabular-nums; }

    .panel input[type="color"] {
        inline-size: var(--fb-size-control);
        block-size: var(--fb-size-control);
        padding: var(--fb-space-0);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        cursor: pointer;
    }

    .panel input.hex {
        inline-size: calc(var(--fb-space-16) + var(--fb-space-8));
        min-block-size: var(--fb-size-control);
        padding-inline: var(--fb-space-2);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
        font-family: var(--fb-font-mono);
    }

    .panel .reset { padding-inline: var(--fb-space-2); border-color: transparent; }

    .panel .warning {
        display: flex;
        gap: var(--fb-space-2);
        margin: 0;
        color: var(--fb-warning-text);
        font-size: var(--fb-text-sm);
        line-height: var(--fb-leading-snug);
    }

    .panel .warning svg { flex: none; margin-block-start: var(--fb-space-0); }
`,Jt=[`rephrase`,`shorten`,`expand`,`correct`];async function Yt(e,t,n){let r=await e.action(t,n),i=r?await r.json().catch(()=>null):null;return r?.ok?{ok:!0,data:i?.data}:{ok:!1,error:i?.errors?.[0]?.message??i?.detail??e.labels.failed}}function Xt(e,t){return!!(t.config.ai&&t.config.page?.id)&&[`headline`,`text`,`richtext`].includes(e.dataset.fbType)&&e.dataset.fbSite===void 0&&e.dataset.fbObject===void 0&&e.dataset.fbPart===void 0}var Zt=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}sources(){return(this.bar.config.page?.settings?.languages??[]).filter(e=>e.exists&&e.code!==this.bar.config.language)}open(e){let t=this.sources();this.state={element:e,label:this.bar.labelAt(e),current:e.innerText.trim(),from:t[0]?.code??``,instruction:``,asking:!1,last:null,suggestion:null,error:null},this.bar.requestUpdate(),this.bar.updateComplete.then(()=>{this.bar.renderRoot.querySelector(`dialog.writing`)?.showModal(),this.bar.renderRoot.querySelector(`dialog.writing ${this.state.current===``?`textarea`:`.tasks button`}`)?.focus()})}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}async ask(e){let t=this.state,n=t.element,r={task:e,instruction:t.instruction.trim()||null,from:e===`translate`?t.from:null};this.update({asking:!0,error:null,suggestion:null,last:r}),await this.bar.editing?.flushAll(),await this.bar.editing?.queues.get(n);let i=await Yt(this.bar,`ai.field-write`,{id:this.bar.config.page.id,language:this.bar.config.language,path:n.dataset.fbField,block:n.closest(`[data-fb-block]`)?.dataset.fbBlock??null,task:e,...r.instruction?{instruction:r.instruction}:{},...r.from?{from:r.from}:{}});this.state?.last===r&&(this.update(i.ok?{asking:!1,suggestion:i.data,current:n.innerText.trim()}:{asking:!1,error:i.error}),this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(i.ok?`dialog.writing .suggestion-actions .primary`:`dialog.writing .writing-error`)?.focus()))}again(){let e=this.state.last;e&&(this.update({instruction:e.instruction??``,from:e.from??this.state.from}),this.ask(e.task))}discard(){this.update({suggestion:null,error:null}),this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(`dialog.writing .tasks button, dialog.writing textarea`)?.focus())}apply(){let{element:e,suggestion:t}=this.state;this.close(),this.bar.editing?.save(e,t.value,!0)}close(){let e=this.state?.element;this.bar.renderRoot.querySelector(`dialog.writing`)?.close(),this.state=null,this.bar.requestUpdate(),e?.focus()}dialog(){let e=this.state;if(!e)return k;let t=this.labels,n=e.current===``,r=this.sources(),i=e.asking,a=e.element.dataset.fbType===`richtext`;return E`<dialog class="writing" aria-labelledby="fb-writing-title" @cancel=${e=>{e.preventDefault(),this.close()}}>
            <header>
                <h2 id="fb-writing-title">${F(`sparkles`)}<span>${t.aiWriteAt.replace(`{field}`,e.label)}</span></h2>
                <button type="button" class="close" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <section class="texts">
                <div class="text">
                    <h3>${t.aiCurrent}</h3>
                    ${n?E`<p class="hint">${t.aiEmptyField}</p>`:E`<div class="plain">${e.current}</div>`}
                </div>
                ${e.suggestion?E`<div class="text suggestion" tabindex="-1">
                    <h3>${t.aiSuggestion}</h3>
                    ${a?E`<div class="rich">${Xe(e.suggestion.text)}</div>`:E`<div class="plain">${e.suggestion.text}</div>`}
                </div>`:k}
            </section>
            <p class="hint" role="status">${i?t.aiWriting:``}</p>
            ${e.error?E`<p class="writing-error" role="alert" tabindex="-1">${F(`warning`)}<span>${e.error}</span></p>`:k}
            ${e.suggestion?E`<div class="actions suggestion-actions">
                    <button type="button" ?disabled=${i} @click=${()=>this.discard()}>${t.aiDiscard}</button>
                    <button type="button" ?disabled=${i} @click=${()=>this.again()}>${t.aiAgain}</button>
                    <button type="button" class="primary" ?disabled=${i} @click=${()=>this.apply()}>${t.aiApply}</button>
                </div>`:E`${n?k:E`<div class="tasks" role="group" aria-label=${t.aiTasks}>
                        ${Jt.map(e=>E`<button type="button" ?disabled=${i} @click=${()=>this.ask(e)}>${t[{rephrase:`aiRephrase`,shorten:`aiShorten`,expand:`aiExpand`,correct:`aiCorrect`}[e]]}</button>`)}
                    </div>
                    ${r.length>0?E`<div class="translate">
                        <label>${t.aiTranslateFrom}
                            <select .value=${e.from} ?disabled=${i} @change=${e=>this.update({from:e.target.value})}>
                                ${r.map(t=>E`<option value=${t.code} ?selected=${t.code===e.from}>${t.title}</option>`)}
                            </select></label>
                        <button type="button" ?disabled=${i} @click=${()=>this.ask(`translate`)}>${t.aiTranslate}</button>
                    </div>`:k}`}
                    <form class="instruct" @submit=${e=>{e.preventDefault(),this.ask(`instruct`)}}>
                        <label>${t.aiInstruction}
                            <textarea rows="3" maxlength="2000" .value=${e.instruction} ?disabled=${i} aria-describedby="fb-writing-hint"
                                placeholder=${n?t.aiInstructionEmpty:t.aiInstructionExample}
                                @input=${e=>this.update({instruction:e.target.value})}
                                @keydown=${e=>{e.key===`Enter`&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),this.ask(`instruct`))}}></textarea></label>
                        <div class="actions">
                            <button type="submit" class="primary" ?disabled=${i||e.instruction.trim()===``}>${t.aiWrite}</button>
                        </div>
                    </form>`}
            <p class="hint" id="fb-writing-hint">${t.aiCostHint}</p>
        </dialog>`}},Qt=d`
    dialog.writing {
        inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-dialog-wide, 48rem));
    }

    dialog.writing[open] { display: grid; gap: var(--fb-space-3); }

    dialog.writing header { display: flex; align-items: center; gap: var(--fb-space-3); }

    dialog.writing h2 { display: flex; flex: 1; align-items: center; gap: var(--fb-space-2); }

    dialog.writing h2 svg { flex: none; inline-size: 1.25rem; block-size: 1.25rem; color: var(--fb-accent); }

    dialog.writing .close {
        display: inline-grid;
        place-items: center;
        inline-size: var(--fb-size-control);
        block-size: var(--fb-size-control);
        padding: 0;
        border: 0;
        border-radius: var(--fb-radius-md);
        background: transparent;
        color: inherit;
        cursor: pointer;
    }

    dialog.writing .close:hover { background: var(--fb-surface-2); }

    dialog.writing .close svg { inline-size: 1.25rem; block-size: 1.25rem; }

    dialog.writing .texts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--fb-space-16) * 4)), 1fr));
        gap: var(--fb-space-3);
    }

    dialog.writing .text {
        display: grid;
        align-content: start;
        gap: var(--fb-space-2);
        max-block-size: calc(var(--fb-space-16) * 5);
        padding: var(--fb-space-3);
        overflow-y: auto;
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface-2);
    }

    dialog.writing .suggestion { border-color: var(--fb-accent); background: var(--fb-accent-soft); }

    dialog.writing h3 {
        margin: 0;
        color: var(--fb-text-muted);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        text-transform: uppercase;
    }

    dialog.writing .plain { white-space: pre-line; overflow-wrap: anywhere; }

    dialog.writing .rich :is(p, ul, ol, blockquote, h2, h3, h4, h5, h6) { margin-block: 0 var(--fb-space-2); }

    dialog.writing .rich :is(h2, h3, h4, h5, h6) { font-size: var(--fb-text-md); }

    dialog.writing .tasks, dialog.writing .translate { display: flex; flex-wrap: wrap; align-items: end; gap: var(--fb-space-2); }

    dialog.writing .instruct { display: grid; gap: var(--fb-space-2); }

    dialog.writing textarea {
        padding: var(--fb-space-2) var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
        font-weight: var(--fb-weight-regular);
        resize: vertical;
    }

    dialog.writing textarea:focus-visible {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    :is(dialog.writing, dialog.media) .writing-error {
        display: flex;
        gap: var(--fb-space-2);
        margin: 0;
        color: var(--fb-danger-text);
        font-size: var(--fb-text-sm);
    }

    :is(dialog.writing, dialog.media) .writing-error svg { flex: none; }

    dialog.media .alt-ai { align-items: center; }
`,$t=new Map;function V(e,t){$t.set(e,[...$t.get(e)??[],t])}function en(e,t){return($t.get(e.dataset.fbType)??[]).flatMap(n=>n(e,t)??[])}function tn(e){let t=e.closest(`a[href]`)??e.querySelector(`a[href]`);return t?new URL(t.getAttribute(`href`),location.href):null}function nn(e,t=!1){e&&(t||e.origin!==location.origin?window.open(e.href,`_blank`,`noopener`):location.assign(e.href))}function H(e){return e.hasAttribute(`data-fb-optional`)&&e.dataset.fbValue!==void 0}V(`link`,(e,t)=>{let n=t.labels,r=tn(e);return[{icon:`pencil`,label:n.editLink,run:()=>t.editing?.editLink(e)},{icon:`external`,label:n.openLink,title:n.openLinkHint,run:()=>nn(r),disabled:!r},...H(e)?[{icon:`trash`,label:n.removeLink,run:()=>t.editing?.save(e,null),tone:`danger`}]:[]]}),V(`image`,(e,t)=>{let n=t.labels,r=e.dataset.fbValue!==void 0,i=e.querySelector(`img`)?.getAttribute(`src`)?.split(`?`)[0].endsWith(`.svg`)??!1;return[{icon:`image`,label:r?n.imageChosen:n.chooseImage,run:()=>t.editing?.editImage(e)},...r?[{icon:`alt`,label:n.altHere,run:()=>t.editing?.editImage(e,`alt`)}]:[],...r&&!i&&t.config.mayUpdateMedia?[{icon:`focus`,label:n.setFocusPoint,run:()=>t.editing?.editImage(e,`focus`)}]:[],...r&&!i?[{icon:`crop`,label:n.cropImage,run:()=>t.editing?.editImage(e,`crop`)}]:[],...H(e)?[{icon:`trash`,label:n.removeImage,run:()=>t.editing?.save(e,null),tone:`danger`}]:[]]}),V(`text`,(e,t)=>{let n=(e.dataset.fbSizes??``).split(` `).filter(Boolean),r=(t.config.textSizes??[]).filter(e=>n.includes(e.name));return r.length===0||e.dataset.fbSite!==void 0||e.dataset.fbObject!==void 0||!t.config.page?[]:[{label:t.labels.textSize,choices:[{value:``,label:t.labels.normalSize},...r.map(e=>({value:e.name,label:e.label}))],value:n.includes(e.dataset.fbSize)?e.dataset.fbSize:``,change:n=>t.editing?.size(e,n||null)}]});for(let e of[`headline`,`text`,`richtext`])V(e,(e,t)=>[...Xt(e,t)?[{icon:`sparkles`,label:t.labels.aiWriteField,run:()=>t.writing?.open(e)}]:[],...H(e)?[{icon:`eraser`,label:t.labels.clearField,run:()=>t.editing?.clear(e),tone:`danger`}]:[]]);V(`video`,(e,t)=>{let n=t.labels;return[{icon:`video`,label:e.dataset.fbValue===void 0?n.chooseVideo:n.videoChosen,run:()=>t.editing?.editImage(e)},...H(e)?[{icon:`trash`,label:n.removeVideo,run:()=>t.editing?.save(e,null),tone:`danger`}]:[]]}),V(`file`,(e,t)=>{let n=t.labels;return[{icon:`file`,label:e.dataset.fbValue===void 0?n.chooseDocument:n.documentChosen,run:()=>t.editing?.editImage(e)},...H(e)?[{icon:`trash`,label:n.removeDocument,run:()=>t.editing?.save(e,null),tone:`danger`}]:[]]}),V(`html`,(e,t)=>{let n=t.labels;return t.config.mayEditHtml?[{icon:`code`,label:n.editHtml,run:()=>t.editing?.editHtml(e)},...H(e)?[{icon:`trash`,label:n.removeHtml,run:()=>t.editing?.save(e,null),tone:`danger`}]:[]]:[]}),V(`icon`,(e,t)=>{let n=t.labels;return[{icon:`symbol`,label:n.chooseIcon,run:()=>t.editing?.editIcon(e)},...H(e)?[{icon:`trash`,label:n.removeIcon,run:()=>t.editing?.save(e,null),tone:`danger`}]:[]]});var rn=`fb-unsaved:`,an=class{constructor(e){this.key=e?`${rn}${e}`:null}all(){if(!this.key)return{};let e={};try{e=JSON.parse(localStorage.getItem(this.key)??`{}`)??{}}catch{return{}}let t=Date.now()-6048e5,n=Object.fromEntries(Object.entries(e).filter(([,e])=>e&&typeof e.at==`number`&&e.at>=t));return Object.keys(n).length!==Object.keys(e).length&&this.write(n),n}keep(e,t,n){let r=this.all();r[e]={value:t??null,previous:r[e]?.previous??n??null,at:Date.now()},this.write(r)}saved(e,t,n){let r=this.all();r[e]&&n(r[e].value,t)&&(delete r[e],this.write(r))}forget(e){let t=this.all();t[e]&&(delete t[e],this.write(t))}write(e){if(this.key)try{Object.keys(e).length===0?localStorage.removeItem(this.key):localStorage.setItem(this.key,JSON.stringify(e))}catch{}}},on=[`image/jpeg`,`image/png`,`image/webp`,`image/gif`,`image/heic`,`image/heif`,`.heic`,`.heif`,`image/svg+xml`,`.svg`],sn=[`video/mp4`,`video/webm`],cn=[`.pdf`,`.docx`,`.xlsx`,`.pptx`,`.odt`,`.ods`,`.odp`,`.txt`,`.csv`,`.zip`],ln=2097152,un=3;function dn({multiple:e=!1,accept:t=[]}={},n){let r=document.createElement(`input`);r.type=`file`,r.multiple=e,r.accept=t.join(`,`),r.hidden=!0,r.tabIndex=-1,r.addEventListener(`change`,async()=>{try{await n([...r.files??[]])}finally{r.remove()}}),r.addEventListener(`cancel`,()=>r.remove()),document.body.append(r),r.click()}async function fn(e,t,n){let r=e.slice(t,t+n);try{return new Blob([await r.arrayBuffer()],{type:e.type})}catch{return r}}async function pn(e,t,{headers:n={},partBytes:r=ln,progress:i=()=>{},failed:a=`The server cannot be reached.`}={}){let o=Math.max(4096,Number(r)||ln),s=0,c=null,l=0;for(;;){let r=new FormData;r.append(`file`,await fn(t,s,o),t.name),r.append(`name`,t.name),r.append(`total`,String(t.size)),r.append(`offset`,String(s)),c&&r.append(`upload`,c);let u=null,d=null;try{u=await fetch(e,{method:`POST`,headers:{Accept:`application/json`,...n},credentials:`same-origin`,body:r}),d=await u.json().catch(()=>null)}catch{u=null}if(u?.status===409&&u.headers.has(`Upload-Offset`)&&l<un)s=Number(u.headers.get(`Upload-Offset`)),l++;else if(!u&&l<un)l++;else{if(!u?.ok)return{ok:!1,data:null,problem:{detail:d?.detail??a,errors:d?.errors??[],status:u?.status??0}};if(l=0,c=d.data.upload,s=d.data.complete===!1?d.data.received:t.size,i(Math.min(s,t.size),t.size),d.data.complete!==!1)return{ok:!0,data:d.data,problem:null}}}}var mn=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),hn=function(e){return`/`+e},gn={},_n=function(e){return e.pathname.endsWith(`.css`)},vn=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},yn=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=hn(t,n);let r=s(t),i=_n(r);return vn(gn,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:mn,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},U=[`headline`,`text`],bn=[`image`,`video`,`file`],xn=1e3;function Sn(e,t){return e===`image`?t.type.startsWith(`image/`)||/\.(heic|heif|svg)$/i.test(t.name):e===`video`?sn.includes(t.type):cn.some(e=>t.name.toLowerCase().endsWith(e))}function Cn(e){if(e.dataset.fbValue===void 0)return null;try{return JSON.parse(e.dataset.fbValue)}catch{return null}}function W(e,t){return JSON.stringify(G(e))===JSON.stringify(G(t))}function G(e){return Array.isArray(e)?e.map(G):e&&typeof e==`object`?Object.fromEntries(Object.keys(e).sort().map(t=>[t,G(e[t])])):e??null}function wn(e){let t=``;for(let n of e.childNodes)if(n.nodeType===Node.TEXT_NODE)t+=n.nodeValue;else if(n.nodeName===`BR`)t+=`
`;else if(n.nodeType===Node.ELEMENT_NODE){let e=[`DIV`,`P`,`LI`].includes(n.nodeName)&&t!==``&&!t.endsWith(`
`);t+=(e?`
`:``)+wn(n)}return t}function Tn(e){return e.replace(/^\s*\n|\s*\n\s*$/g,``)}function En(e){let t=e.dataset.fbType===`headline`,n=wn(e).replace(/ /g,` `).replace(/\n+$/,``);return t&&e.dataset.fbPart!==void 0?n=n.replace(/\s*\n\s*/g,` `).trim():t&&(n=n.replace(/[^\S\n]*\n\s*/g,`
`).replace(/^\n+|\n+$/g,``)),n===``?null:n}function Dn(e){return e.dataset.fbType===`headline`?(e.dataset.fbParts??``).split(` `).filter(Boolean):[]}function On(e,t){let n=null,r={};for(let i of e){let e=i.dataset.fbPart,a=En(i);e===void 0?n=a:a!==null&&t.includes(e)&&(r[e]=a)}return Object.keys(r).length===0?n:n===null?r:{text:n,...r}}function kn(e,t){return t&&typeof t==`object`?t[e.dataset.fbPart??`text`]??``:e.dataset.fbPart===void 0?t??``:``}var An=class{constructor(e){this.bar=e,this.saved=new WeakMap,this.timers=new Map,this.queues=new WeakMap,this.editors=new WeakMap,this.contents=new WeakMap,this.loading=null,this.pointer=null,this.unsaved=new an(e.config.user??null),this.dueRefresh=new WeakSet,this.onFocus=e=>this.focus(e),this.onBlur=e=>this.blur(e),this.onInput=e=>this.input(e),this.onKey=e=>this.key(e),this.onClick=e=>this.click(e),this.onPointer=e=>{this.pointer={left:e.clientX,top:e.clientY,at:Date.now()}},this.onLeave=e=>this.leave(e),this.onDrag=e=>this.drag(e),this.onDrop=e=>this.drop(e),this.onHover=e=>{this.hovered=e.type===`mouseout`&&!e.relatedTarget?null:this.droppable(e.target)},this.onPaste=e=>this.paste(e),this.dropping=null,this.hovered=null}start(){for(let e of document.querySelectorAll(`[data-fb-field]`))U.includes(e.dataset.fbType)&&(e.contentEditable=`plaintext-only`);document.addEventListener(`focusin`,this.onFocus,!0),document.addEventListener(`focusout`,this.onBlur,!0),document.addEventListener(`input`,this.onInput,!0),document.addEventListener(`keydown`,this.onKey,!0),document.addEventListener(`click`,this.onClick,!0),document.addEventListener(`pointerdown`,this.onPointer,!0),document.addEventListener(`dragenter`,this.onDrag,!0),document.addEventListener(`dragover`,this.onDrag,!0),document.addEventListener(`dragleave`,this.onDrag,!0),document.addEventListener(`drop`,this.onDrop,!0),document.addEventListener(`mouseover`,this.onHover,!0),document.addEventListener(`mouseout`,this.onHover,!0),document.addEventListener(`paste`,this.onPaste),addEventListener(`beforeunload`,this.onLeave),this.offer()}stop(){document.removeEventListener(`focusin`,this.onFocus,!0),document.removeEventListener(`focusout`,this.onBlur,!0),document.removeEventListener(`input`,this.onInput,!0),document.removeEventListener(`keydown`,this.onKey,!0),document.removeEventListener(`click`,this.onClick,!0),document.removeEventListener(`pointerdown`,this.onPointer,!0),document.removeEventListener(`dragenter`,this.onDrag,!0),document.removeEventListener(`dragover`,this.onDrag,!0),document.removeEventListener(`dragleave`,this.onDrag,!0),document.removeEventListener(`drop`,this.onDrop,!0),document.removeEventListener(`mouseover`,this.onHover,!0),document.removeEventListener(`mouseout`,this.onHover,!0),document.removeEventListener(`paste`,this.onPaste),removeEventListener(`beforeunload`,this.onLeave)}field(e){return e instanceof Element?e.closest(`[data-fb-field]`):null}twins(e){let t=e.dataset.fbSite!==void 0,n=e.dataset.fbObject,r=e.closest(`[data-fb-block]`),i=[...document.querySelectorAll(`[data-fb-field="${CSS.escape(e.dataset.fbField)}"]`)].filter(e=>n===void 0?e.dataset.fbObject===void 0&&e.dataset.fbSite!==void 0===t&&(t||e.closest(`[data-fb-block]`)===r):e.dataset.fbObject===n);return i.includes(e)?i:[e,...i]}fieldKey(e){let t=e.dataset.fbObject,n=e.dataset.fbSite!==void 0;return[t?`object:${t}`:n?`site`:`page:${this.bar.config.page?.id??``}`,t?e.dataset.fbLanguage??this.bar.config.language:this.bar.config.language,t||n?``:e.closest(`[data-fb-block]`)?.dataset.fbBlock??``,e.dataset.fbField].join(`|`)}offer(){let e=this.unsaved.all(),t=new Map;for(let n of document.querySelectorAll(`[data-fb-field]`)){let r=this.fieldKey(n),i=e[r];if(!i||n.dataset.fbPart!==void 0||t.has(r))continue;let a=Cn(n);W(a,i.value)?this.unsaved.forget(r):t.set(r,{key:r,element:n,value:i.value,changed:!W(a,i.previous)})}t.size>0&&this.bar.offerUnsaved([...t.values()])}restore(e){return this.save(e.element,e.value,!0)}forgetUnsaved(e){for(let t of e)this.unsaved.forget(t.key)}savedValue(e){return this.saved.has(e)?this.saved.get(e):Cn(e)}focus(e){let t=this.field(e.target);[`richtext`,`table`].includes(t?.dataset.fbType)&&!this.editors.has(t)&&this.richText(t)}blur(e){let t=this.field(e.target);t&&U.includes(t.dataset.fbType)&&this.flush(t).then(()=>this.refreshIfDue(t))}async refreshIfDue(e){this.dueRefresh.has(e)&&!e.contains(document.activeElement)&&(this.dueRefresh.delete(e),await this.bar.refresh())}input(e){let t=this.field(e.target);t&&U.includes(t.dataset.fbType)&&(En(t)===null&&t.childNodes.length>0&&t.replaceChildren(),this.later(t,()=>this.read(t)))}read(e){let t=Dn(e);return t.length>0?On(this.twins(e),t):En(e)}key(e){let t=this.field(e.target);if(!t)return;let n=t.dataset.fbType;if(U.includes(n))e.key===`Escape`?(e.preventDefault(),this.cancel(t),t.innerText=kn(t,this.savedValue(t)),t.blur()):e.key!==`Enter`||n!==`headline`||e.shiftKey&&t.dataset.fbPart===void 0||(e.preventDefault(),e.shiftKey||t.blur());else if(n===`link`&&(e.key===`Enter`||e.key===` `))e.preventDefault(),this.editLink(t);else if([`image`,`video`,`file`].includes(n)&&(e.key===`Enter`||e.key===` `))e.preventDefault(),this.editImage(t);else if(n===`icon`&&(e.key===`Enter`||e.key===` `))e.preventDefault(),this.editIcon(t);else if(n===`html`&&e.key===`Enter`)e.preventDefault(),this.editHtml(t);else if([`richtext`,`table`].includes(n)&&e.key===`F10`&&e.altKey)e.preventDefault(),this.bar.focusToolbar();else if([`richtext`,`table`].includes(n)&&e.key===`Escape`){let n=this.editors.get(t);n&&(e.preventDefault(),this.cancel(t),n.commands.setContent(this.contents.get(t)(this.savedValue(t)),{emitUpdate:!1}),n.commands.blur(),t.blur())}}click(e){let t=this.field(e.target),n=e.target instanceof Element?e.target.closest(`a`):null;n&&(t||n.querySelector(`[data-fb-field]`))&&e.preventDefault(),t?.dataset.fbType===`link`&&(e.ctrlKey||e.metaKey)?(e.preventDefault(),nn(tn(t),!0)):t?.dataset.fbType===`link`?(e.preventDefault(),this.editLink(t)):[`image`,`video`,`file`].includes(t?.dataset.fbType)?(e.preventDefault(),this.editImage(t)):t?.dataset.fbType===`icon`?(e.preventDefault(),this.editIcon(t)):t?.dataset.fbType===`html`&&(e.preventDefault(),this.editHtml(t))}dropTarget(e){return this.droppable(e.target)}droppable(e){let t=this.field(e);return!t||!bn.includes(t.dataset.fbType)?null:t.dataset.fbPart===void 0?t:this.twins(t).find(e=>e.dataset.fbPart===void 0)??t}drag(e){if(!e.dataTransfer?.types?.includes(`Files`))return;e.preventDefault();let t=e.type===`dragleave`?null:this.dropTarget(e);e.type===`dragleave`&&this.dropping&&e.relatedTarget instanceof Node&&this.dropping.contains(e.relatedTarget)||(e.dataTransfer.dropEffect=t?`copy`:`none`,this.dropping&&this.dropping!==t&&(delete this.dropping.dataset.fbDropping,this.dropping=null),t&&(t.dataset.fbDropping=``,this.dropping=t))}async drop(e){if(!e.dataTransfer?.types?.includes(`Files`))return;e.preventDefault();let t=this.dropTarget(e),n=[...e.dataTransfer.files];this.dropping&&=(delete this.dropping.dataset.fbDropping,null),t&&n.length>0&&await this.receive(t,n)}async paste(e){let t=[...e.clipboardData?.files??[]];if(e.defaultPrevented)return;if(t.length===0){this.pasteText(e);return}let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;let r=n instanceof HTMLElement&&(n.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(n.tagName)),i=this.droppable(n)??(r?null:this.hovered);i?.isConnected&&i.dataset.fbUploading===void 0&&(e.preventDefault(),await this.receive(i,t))}pasteText(e){let t=this.field(e.target),n=e.clipboardData?.getData(`text/plain`)??``;if(!t||!U.includes(t.dataset.fbType)||!t.isContentEditable)return;let r=Tn(n);r!==n&&(e.preventDefault(),document.execCommand(`insertText`,!1,r))}async receive(e,t){let n=e.dataset.fbType,r=this.bar.labels,i=t.filter(e=>Sn(n,e));if(i.length===0){this.bar.message={tone:`danger`,text:{image:r.dropImagesOnly,video:r.dropVideosOnly}[n]??r.dropDocumentsOnly};return}let a=e.dataset.fbSite===void 0&&e.dataset.fbObject===void 0?/^(?<list>.+)\/(?<index>\d+)\/(?<name>[^/]+)$/.exec(e.dataset.fbField):null,o=a?i:i.slice(0,1),s=[];e.dataset.fbUploading=``;for(let[e,t]of o.entries()){let n=t=>r.uploading.replace(`{done}`,String(e+1)).replace(`{total}`,String(o.length)).replace(`{percent}`,String(t));this.bar.message={tone:`info`,text:n(0)};let i=await this.bar.media.receive(t,e=>{this.bar.message={tone:`info`,text:n(e)}});i&&s.push(i)}if(delete e.dataset.fbUploading,s.length===0)return;let c=this.savedValue(e),l=n===`image`&&typeof c?.caption==`string`&&c.caption!==``?{caption:c.caption}:{};if(await this.save(e,{media:s[0].id,...l}),s.length===1&&c?.media===s[0].id){await this.bar.refresh();return}if(s.length===1||!a)return;let u=e.closest(`[data-fb-block]`)?.dataset.fbBlock??null;for(let[e,t]of s.slice(1).entries()){let n=await this.bar.run(`page.add-list-entry`,{id:this.bar.config.page.id,language:this.bar.config.language,block:u,path:a.groups.list,index:Number(a.groups.index)+1+e,fields:{[a.groups.name]:{media:t.id}}});if(!n.ok)break;this.bar.changed(n.data?.entry??null)}await this.bar.refresh()}leave(e){let t=this.timers.size>0;this.flushAll(),(t||this.bar.saving>0)&&e.preventDefault()}flushAll(){let e=[...this.timers.keys()].map(e=>this.flush(e));return Promise.all(e)}later(e,t){clearTimeout(this.timers.get(e)?.timer),this.timers.set(e,{read:t,timer:setTimeout(()=>this.flush(e),xn)}),this.unsaved.keep(this.fieldKey(e),t(),this.savedValue(e))}flush(e){let t=this.timers.get(e);return t?(clearTimeout(t.timer),this.timers.delete(e),this.save(e,t.read())):Promise.resolve(!0)}cancel(e){clearTimeout(this.timers.get(e)?.timer),this.timers.delete(e),this.unsaved.forget(this.fieldKey(e))}save(e,t,n=!1){this.unsaved.keep(this.fieldKey(e),t,this.savedValue(e));let r=(this.queues.get(e)??Promise.resolve()).then(()=>this.send(e,t,n));return this.queues.set(e,r.catch(()=>{})),r}async send(e,t,n=!1){let r=this.savedValue(e),i=this.fieldKey(e);if(W(r,t))return this.unsaved.saved(i,t,W),!0;let a=e.dataset.fbSite!==void 0,o=e.dataset.fbObject??null,s=o?await this.bar.run(`object.update-field`,{target:o,language:e.dataset.fbLanguage??this.bar.config.language,name:e.dataset.fbField,value:t,previous:r}):a?await this.bar.run(`site.update-field`,{language:this.bar.config.language,path:e.dataset.fbField,value:t,previous:r}):await this.bar.run(`page.update-field`,{id:this.bar.config.page.id,language:this.bar.config.language,path:e.dataset.fbField,block:e.closest(`[data-fb-block]`)?.dataset.fbBlock??null,value:t,previous:r});if(!s.ok)return this.bar.keptUnsaved(),!1;let c=s.data;this.unsaved.saved(i,t,W);for(let t of this.twins(e))this.saved.set(t,c.value),c.value===null?delete t.dataset.fbValue:t.dataset.fbValue=JSON.stringify(c.value),t.dataset.fbPart!==void 0&&!U.includes(t.dataset.fbType)?t.innerHTML=c.parts?.[t.dataset.fbPart]??``:[`link`,`image`,`video`,`icon`,`file`,`html`].includes(t.dataset.fbType)?(t.innerHTML=c.html,c.value!==null&&delete t.dataset.fbEmpty):n&&this.show(t,c);return this.bar.changed(c.entry,a,o),c.value!==null&&this.bar.solved(e),e.dataset.fbType===`html`&&/<script\b/i.test(c.html??``)&&location.reload(),e.dataset.fbRefresh===void 0?e.dataset.fbType===`image`&&c.value===null&&await this.bar.refresh():(this.dueRefresh.add(e),await this.refreshIfDue(e)),!0}async size(e,t){let n=await this.bar.run(`page.size-field`,{id:this.bar.config.page.id,language:this.bar.config.language,path:e.dataset.fbField,block:e.closest(`[data-fb-block]`)?.dataset.fbBlock??null,size:t});if(!n.ok)return!1;for(let t of this.twins(e))t.classList.remove(...[...t.classList].filter(e=>e.startsWith(`text-size-`))),n.data.class?(t.classList.add(n.data.class),t.dataset.fbSize=n.data.size):delete t.dataset.fbSize;return n.data.entry!==null&&this.bar.changed(n.data.entry,!1,null),this.bar.requestUpdate(),!0}clear(e){let t=this.savedValue(e);if(e.dataset.fbPart!==void 0&&t&&typeof t==`object`){let{[e.dataset.fbPart]:n,...r}=t,i=Object.keys(r).filter(e=>e!==`text`);return this.save(e,i.length===0?r.text??null:r,!0)}return this.save(e,null,!0)}show(e,t){let n=this.editors.get(e);U.includes(e.dataset.fbType)?e.innerText=kn(e,t.value):n?n.commands.setContent(this.contents.get(e)(t.value),{emitUpdate:!1}):e.innerHTML=t.html}editLink(e){let t=this.savedValue(e)??{};this.bar.openLink({withText:!0,text:t.text??``,href:xt(t),withFile:!0,newWindow:t.newWindow===!0,apply:({text:t,href:n,newWindow:r})=>{let i=bt(n);t&&(i.text=t),r&&(i.newWindow=!0),this.save(e,i)},remove:()=>this.save(e,null),done:()=>e.focus(),openUrl:tn(e)})}editImage(e,t=null){this.bar.media.open({kind:[`video`,`file`].includes(e.dataset.fbType)?e.dataset.fbType:`image`,value:this.savedValue(e),caption:(e.dataset.fbParts??``).split(` `).includes(`caption`),focus:t??e.dataset.fbPart??null,recommended:JSON.parse(this.twins(e).find(e=>e.dataset.fbImage)?.dataset.fbImage??`null`),apply:t=>this.save(e,t),remove:()=>this.save(e,null),done:()=>e.focus()})}editHtml(e){this.bar.config.mayEditHtml&&this.bar.openHtml({value:this.savedValue(e)??``,optional:e.hasAttribute(`data-fb-optional`)&&this.savedValue(e)!==null,apply:t=>this.save(e,t.trim()===``?null:t),remove:()=>this.save(e,null),done:()=>e.focus()})}editIcon(e){this.bar.icons.open({value:this.savedValue(e),apply:t=>this.save(e,t),remove:()=>this.save(e,null),done:()=>e.focus()})}async richText(e){let{createEditor:t,valueOf:n,contentOf:r}=await(e.dataset.fbType===`table`?this.tableLoading??=yn(()=>import(`./chunks/edit-table-B-CWDYAP.js`),[]):this.loading??=yn(()=>import(`./chunks/edit-richtext-B4uUkq3X.js`),[]));if(this.editors.has(e))return;let i=this.pointer&&Date.now()-this.pointer.at<2e3?this.pointer:null,a=t(e,this.savedValue(e),{update:()=>this.later(e,()=>n(a)),selection:()=>this.bar.showToolbar(a),blur:t=>{t.relatedTarget!==this.bar&&(this.flush(e),this.bar.hideToolbar(a))}});this.editors.set(e,a),this.contents.set(e,r);let o=i?a.view.posAtCoords(i):null;e.blur(),a.commands.focus(o?o.pos:`end`,{scrollIntoView:!1})}},jn=120,Mn=300,Nn=[`image/svg+xml`,`.svg`],Pn=class{constructor(e){this.bar=e,this.state=null,this.seen=new Map,this.asked=new Set}get labels(){return this.bar.labels}open({value:e,apply:t,remove:n,done:r}){this.state={value:e,chosen:e??null,query:``,set:``,apply:t,remove:n,done:r,items:[],total:0,page:1,sets:[],loading:!0,uploading:null,problems:[]},this.load(1),this.bar.requestUpdate(),this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(`dialog.icons`)?.showModal())}async fetch(e){try{let t=await fetch(this.bar.config.queries+`icon.list?`+new URLSearchParams(e),{headers:{Accept:`application/json`},credentials:`same-origin`}),n=t.ok?await t.json():null;return(n?.data?.items??[]).forEach(e=>this.seen.set(e.name,e)),n?.data??null}catch{return null}}async load(e){let t=this.state,n={page:String(e),perPage:String(jn)};t.query.trim()!==``&&(n.search=t.query.trim()),t.set!==``&&(n.set=t.set),this.update({loading:!0});let r=await this.fetch(n),i=e===1&&this.state?.items.length===0;this.state!==null&&this.state.query===t.query&&this.state.set===t.set&&(this.update({loading:!1,page:e,total:r?.total??0,sets:r?.sets??this.state.sets,items:e===1?r?.items??[]:[...this.state.items,...r?.items??[]],problems:r?[]:[this.labels.failed]}),i&&this.bar.updateComplete.then(()=>{(this.bar.renderRoot.querySelector(`dialog.icons .icon-grid [aria-pressed="true"]`)??this.bar.renderRoot.querySelector(`dialog.icons input[type="search"]`))?.focus()}))}describe(e){return!e||this.seen.has(e)?e?this.seen.get(e):null:(this.asked.has(e)||(this.asked.add(e),this.fetch({name:e,perPage:`1`}).then(()=>this.bar.requestUpdate())),null)}search(e){this.update({query:e}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.load(1),Mn)}choose(e){this.update({set:e,items:[],total:0}),this.load(1)}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}pickFile(){dn({accept:Nn},e=>e[0]&&this.upload(e[0]))}async upload(e){let t=this.labels,n=e=>t.uploading.replace(`{done}`,`1`).replace(`{total}`,`1`).replace(`{percent}`,String(e));this.update({uploading:n(0),problems:[]});let r=await pn(this.bar.config.uploads,e,{headers:{"X-CSRF-Token":this.bar.config.csrf??``},partBytes:this.bar.config.uploadPart,failed:t.failed,progress:(e,t)=>this.state&&this.update({uploading:n(Math.round(e/Math.max(1,t)*100))})});if(!this.state)return;if(!r.ok){this.update({uploading:null,problems:[`${e.name}: ${r.problem.errors?.[0]?.message??r.problem.detail}`]});return}let i=await this.bar.run(`media.create`,{upload:r.data.upload});this.state&&(!i.ok||i.data.type!==`image/svg+xml`?this.update({uploading:null,problems:[`${e.name}: ${i.ok?t.notAnSvg:this.bar.message?.text??t.failed}`]}):(this.update({uploading:null,query:``,set:`media`,items:[],chosen:`media:`+i.data.id}),await this.load(1)))}apply(){let e=this.state;e?.chosen&&this.close(e.chosen===e.value?null:()=>e.apply(e.chosen))}close(e=null){let t=this.state;clearTimeout(this.timer),this.bar.renderRoot.querySelector(`dialog.icons`)?.close(),this.state=null,this.bar.requestUpdate(),e?.(),t?.done?.()}dialog(){let e=this.state;if(!e)return k;let t=this.labels,n=this.bar.config.mayUpload,r=e.sets.filter(t=>t.count>0||t.name===`media`&&n||t.name===e.set),i=e.sets.reduce((e,t)=>e+t.count,0),a=e.items.length<e.total,o;if(e.items.length===0){let n=e.set===`media`?t.noOwnIcons:i===0?t.noIcons:t.noIconFound;o=E`<p class="hint">${e.loading?t.loading:n}</p>`}else o=E`<ul class="icon-grid" aria-label=${t.icons}>
                ${e.items.map(t=>E`<li><button type="button" aria-pressed=${String(t.name===e.chosen)}
                    @click=${()=>this.update({chosen:t.name})} @dblclick=${()=>{this.update({chosen:t.name}),this.apply()}}>
                    ${Qe(t.svg)}<span>${t.label}</span></button></li>`)}
            </ul>
            ${a?E`<button type="button" class="more" ?disabled=${e.loading} @click=${()=>this.load(e.page+1)}>${t.loadMore}</button>`:k}`;return E`<dialog class="icons" aria-labelledby="fb-icons-title" @cancel=${e=>{e.preventDefault(),this.close()}}>
            <form @submit=${e=>{e.preventDefault(),this.apply()}}>
                <h2 id="fb-icons-title">${t.chooseIcon}</h2>
                <div class="media-tools">
                    ${r.length>1?E`<label>${t.iconSet}
                        <select @change=${e=>this.choose(e.target.value)}>
                            <option value="" ?selected=${e.set===``}>${t.allIconSets}</option>
                            ${r.map(t=>E`<option .value=${t.name} ?selected=${t.name===e.set}>${t.label} (${t.count})</option>`)}
                        </select></label>`:k}
                    <label>${t.search}
                        <input type="search" .value=${e.query} autocomplete="off" @input=${e=>this.search(e.target.value)}></label>
                    ${n?E`<button type="button" ?disabled=${e.uploading!==null} @click=${()=>this.pickFile()}>${t.uploadSvg}</button>`:k}
                </div>
                <p class="hint" role="status">${e.uploading??``}</p>
                ${e.problems.length>0?E`<ul class="problems" role="alert">${e.problems.map(e=>E`<li>${e}</li>`)}</ul>`:k}
                ${o}
                <div class="actions">
                    ${e.value?E`<button type="button" class="danger" @click=${()=>this.close(e.remove)}>${t.removeIcon}</button>`:k}
                    <button type="button" @click=${()=>this.close()}>${t.cancel}</button>
                    <button type="submit" class="primary" ?disabled=${!e.chosen}>${t.apply}</button>
                </div>
            </form>
        </dialog>`}},Fn=d`
    dialog.icons { inline-size: min(100% - var(--fb-space-8), var(--fb-size-content)); }

    .icon-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(calc(var(--fb-space-16) * 1.5), 1fr));
        gap: var(--fb-space-2);
        max-block-size: calc(var(--fb-space-16) * 5);
        margin: 0;
        padding: var(--fb-space-1);
        overflow-y: auto;
        list-style: none;
    }

    .icon-grid button {
        display: grid;
        justify-items: center;
        gap: var(--fb-space-1);
        inline-size: 100%;
        padding: var(--fb-space-2) var(--fb-space-1);
        border-color: transparent;
        font-weight: var(--fb-weight-regular);
    }

    .icon-grid svg {
        inline-size: var(--fb-space-8);
        block-size: var(--fb-space-8);
        color: var(--fb-text);
    }

    .icon-grid span {
        max-inline-size: 100%;
        overflow: hidden;
        font-size: var(--fb-text-xs);
        color: var(--fb-text-muted);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .icon-grid button[aria-pressed="true"] {
        border-color: var(--fb-accent);
        background: var(--fb-accent-soft);
        box-shadow: inset 0 0 0 var(--fb-size-focus) var(--fb-accent);
    }

    dialog.icons .more { justify-self: start; }
`,In=`important`,Ln=` !`+In,K=Je(class extends Ye{constructor(e){if(super(e),e.type!==qe.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(Ln);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?In:``):n[e]=r}}return O}}),Rn=.05,zn=class extends M{static properties={x:{type:Number},y:{type:Number},label:{},position:{},disabled:{type:Boolean,reflect:!0}};constructor(){super(),this.x=.5,this.y=.5,this.label=`Focus point`,this.position=`{x} % from the left, {y} % from the top`,this.disabled=!1,this.marker=null,this.onClick=this.onClick.bind(this),this.onKeyDown=this.onKeyDown.bind(this)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.marker||(this.marker=document.createElement(`button`),this.marker.type=`button`,this.marker.className=`fb-focus__marker`,this.append(this.marker)),this.addEventListener(`click`,this.onClick),this.marker.addEventListener(`keydown`,this.onKeyDown)}disconnectedCallback(){this.removeEventListener(`click`,this.onClick),this.marker?.removeEventListener(`keydown`,this.onKeyDown),super.disconnectedCallback()}updated(){let e=Math.round(this.x*100),t=Math.round(this.y*100);this.marker.style.left=`${e}%`,this.marker.style.top=`${t}%`,this.marker.disabled=this.disabled,this.marker.setAttribute(`aria-label`,`${this.label}: ${this.position.replace(`{x}`,String(e)).replace(`{y}`,String(t))}`);for(let[e,t]of[[`focusX`,this.x],[`focusY`,this.y]]){let n=this.querySelector(`input[name="${e}"]`),r=String(Math.round(t*1e3)/1e3);n&&n.value!==r&&(n.value=r,this.rendered&&n.dispatchEvent(new Event(`input`,{bubbles:!0})))}this.rendered=!0}move(e,t){this.x=Math.min(1,Math.max(0,e)),this.y=Math.min(1,Math.max(0,t)),this.dispatchEvent(new CustomEvent(`fb-focus-change`,{detail:{x:this.x,y:this.y},bubbles:!0}))}onClick(e){let t=this.querySelector(`img`);if(this.disabled||!t||e.target===this.marker)return;let n=t.getBoundingClientRect();n.width!==0&&n.height!==0&&(this.move((e.clientX-n.left)/n.width,(e.clientY-n.top)/n.height),this.marker.focus())}onKeyDown(e){let t={ArrowLeft:[-.05,0],ArrowRight:[Rn,0],ArrowUp:[0,-.05],ArrowDown:[0,Rn]}[e.key];!this.disabled&&t&&(e.preventDefault(),this.move(this.x+t[0],this.y+t[1]))}};customElements.define(`fb-focus`,zn);var Bn=.01,q=.02,Vn=class extends M{static properties={x:{type:Number},y:{type:Number},width:{type:Number},height:{type:Number},ratio:{type:Number},imageWidth:{type:Number,attribute:`image-width`},imageHeight:{type:Number,attribute:`image-height`},label:{},position:{}};constructor(){super(),this.x=0,this.y=0,this.width=1,this.height=1,this.ratio=null,this.imageWidth=1,this.imageHeight=1,this.label=`Part of the image`,this.position=`{x} % from the left, {y} % from the top, {width} % wide, {height} % high`,this.frame=null,this.hole=null,this.drag=null,this.onPointerDown=this.onPointerDown.bind(this),this.onPointerMove=this.onPointerMove.bind(this),this.onPointerUp=this.onPointerUp.bind(this),this.onKeyDown=this.onKeyDown.bind(this)}createRenderRoot(){return this}connectedCallback(){if(super.connectedCallback(),!this.frame){let e=document.createElement(`span`);e.className=`fb-crop__shade`,this.hole=document.createElement(`span`),this.hole.className=`fb-crop__hole`,e.append(this.hole),this.append(e),this.frame=document.createElement(`button`),this.frame.type=`button`,this.frame.className=`fb-crop__frame`;for(let e of[`nw`,`ne`,`sw`,`se`]){let t=document.createElement(`span`);t.className=`fb-crop__handle`,t.dataset.corner=e,this.frame.append(t)}this.append(this.frame)}this.addEventListener(`pointerdown`,this.onPointerDown),this.addEventListener(`pointermove`,this.onPointerMove),this.addEventListener(`pointerup`,this.onPointerUp),this.addEventListener(`pointercancel`,this.onPointerUp),this.frame.addEventListener(`keydown`,this.onKeyDown)}disconnectedCallback(){this.removeEventListener(`pointerdown`,this.onPointerDown),this.removeEventListener(`pointermove`,this.onPointerMove),this.removeEventListener(`pointerup`,this.onPointerUp),this.removeEventListener(`pointercancel`,this.onPointerUp),this.frame?.removeEventListener(`keydown`,this.onKeyDown),super.disconnectedCallback()}updated(){let e=e=>`${Math.round(e*1e4)/100}%`,t={left:e(this.x),top:e(this.y),width:e(this.width),height:e(this.height)};Object.assign(this.frame.style,t),Object.assign(this.hole.style,t);let n=this.position.replace(`{x}`,String(Math.round(this.x*100))).replace(`{y}`,String(Math.round(this.y*100))).replace(`{width}`,String(Math.round(this.width*100))).replace(`{height}`,String(Math.round(this.height*100)));this.frame.setAttribute(`aria-label`,`${this.label}: ${n}`)}get shareRatio(){return this.ratio>0?this.ratio*this.imageHeight/this.imageWidth:null}set(e,t,n,r){this.x=e,this.y=t,this.width=n,this.height=r,this.dispatchEvent(new CustomEvent(`fb-crop-change`,{detail:{x:e,y:t,width:n,height:r},bubbles:!0}))}point(e){let t=this.querySelector(`img`)?.getBoundingClientRect();return!t||t.width===0||t.height===0?null:{x:Math.min(1,Math.max(0,(e.clientX-t.left)/t.width)),y:Math.min(1,Math.max(0,(e.clientY-t.top)/t.height))}}onPointerDown(e){let t=this.point(e);if(!t||e.button!==0)return;let n=e.target.closest?.(`.fb-crop__handle`)?.dataset.corner,r=e.target.closest?.(`.fb-crop__frame`);if(n){let e={x:n.includes(`w`)?this.x+this.width:this.x,y:n.includes(`n`)?this.y+this.height:this.y};this.drag={kind:`resize`,anchor:e}}else this.drag=r?{kind:`move`,start:t,from:{x:this.x,y:this.y}}:{kind:`resize`,anchor:t};e.preventDefault(),this.setPointerCapture(e.pointerId),this.frame.focus({preventScroll:!0})}onPointerMove(e){let t=this.drag?this.point(e):null;if(t){if(this.drag.kind===`move`){let e=Math.min(1-this.width,Math.max(0,this.drag.from.x+t.x-this.drag.start.x)),n=Math.min(1-this.height,Math.max(0,this.drag.from.y+t.y-this.drag.start.y));this.set(e,n,this.width,this.height)}else this.resize(this.drag.anchor,t)}}onPointerUp(e){this.drag&&(this.drag=null,this.releasePointerCapture?.(e.pointerId))}resize(e,t){let n=t.x>=e.x,r=t.y>=e.y,i={width:n?1-e.x:e.x,height:r?1-e.y:e.y},a=Math.min(i.width,Math.max(q,Math.abs(t.x-e.x))),o=Math.min(i.height,Math.max(q,Math.abs(t.y-e.y))),s=this.shareRatio;s&&({width:a,height:o}=Hn(Math.max(a,o*s),s,i)),this.set(n?e.x:e.x-a,r?e.y:e.y-o,a,o)}onKeyDown(e){let t={ArrowLeft:[-.01,0],ArrowRight:[Bn,0],ArrowUp:[0,-.01],ArrowDown:[0,Bn]}[e.key];if(!t)return;if(e.preventDefault(),!e.shiftKey){this.set(Math.min(1-this.width,Math.max(0,this.x+t[0])),Math.min(1-this.height,Math.max(0,this.y+t[1])),this.width,this.height);return}let n=this.shareRatio,r={width:1-this.x,height:1-this.y},i=Math.min(r.width,Math.max(q,this.width+t[0]+(n?t[1]*n:0))),a=Math.min(r.height,Math.max(q,this.height+t[1]));n&&({width:i,height:a}=Hn(i,n,r)),this.set(this.x,this.y,i,a)}};function Hn(e,t,n){let r=e/t;return e>n.width&&(e=n.width,r=e/t),r>n.height&&(r=n.height,e=r*t),{width:Math.max(Math.min(q,n.width),e),height:Math.max(Math.min(q,n.height),r)}}function Un(e,t,n,r={x:.5,y:.5}){if(!(n>0))return{x:0,y:0,width:1,height:1};let i=n*t/e,a=Math.min(1,i),o=a/i;return{x:Math.min(1-a,Math.max(0,r.x-a/2)),y:Math.min(1-o,Math.max(0,r.y-o/2)),width:a,height:o}}customElements.define(`fb-crop`,Vn);var Wn=24,Gn=300,Kn=class{constructor(e){this.bar=e,this.state=null,this.timer=null,this.opened=0}get labels(){return this.bar.labels}open({kind:e=`image`,value:t,caption:n=!1,focus:r=null,apply:i,remove:a,done:o,picked:s=null,recommended:c=null}){this.opened++,this.state={kind:e,recommended:c,tab:`media`,value:t,apply:i,remove:a,done:o,picked:s,chosen:t?.media??null,poster:t?.poster??null,seen:{},alt:t?.alt??``,decorative:typeof t?.decorative==`boolean`?t.decorative:null,text:t?.text??``,withCaption:e===`image`&&n,caption:t?.caption??``,copyright:t?.copyright??``,ai:null,point:null,crop:t?.crop??null,cropping:!1,refresh:!1,query:``,items:[],total:0,page:0,loading:!0,uploading:null,question:null,replaced:!1,applying:!1,describing:!1,describeError:null,problems:[],notices:[]},this.load(1);let l=[t?.media,t?.poster].filter(Boolean).map(e=>this.show(e)),u=this.opened;this.bar.requestUpdate(),this.bar.updateComplete.then(async()=>{if(this.bar.renderRoot.querySelector(`dialog.media`)?.showModal(),[`focus`,`crop`].includes(r)&&this.state?.chosen&&(await Promise.all(l),r===`crop`&&this.opened===u&&this.croppable(this.item(this.state.chosen))&&this.update({cropping:!0}),await this.bar.updateComplete),this.opened!==u)return;let e=!r||!this.state?.chosen?null:r===`focus`?`dialog.media .fb-focus__marker`:r===`crop`?`dialog.media .fb-crop__frame`:`dialog.media [name="${r}"]`;((e&&this.bar.renderRoot.querySelector(e))??this.bar.renderRoot.querySelector(`dialog.media input[type="search"]`))?.focus()})}async show(e){let t=this.opened,n=null;try{let t=await fetch(this.bar.config.queries+`media.show?`+new URLSearchParams({id:e}),{headers:{Accept:`application/json`},credentials:`same-origin`});n=t.ok?await t.json():null}catch{n=null}n?.data&&this.state&&this.opened===t&&this.update({seen:{...this.state.seen,[e]:n.data}})}item(e,t=this.state){return e?t.items.find(t=>t.id===e)??t.seen[e]??null:null}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}listKind(e=this.state){return e.kind===`file`?`document`:e.kind===`video`&&e.tab===`media`?`video`:`image`}picked(e=this.state){return e.tab===`poster`?e.poster:e.chosen}pick(e){let t=this.state.items.find(t=>t.id===e),n=t?{...this.state.seen,[e]:t}:this.state.seen,r=e===this.state.chosen?this.state.crop:null;this.update(this.state.tab===`poster`?{poster:e,seen:n}:{chosen:e,seen:n,ai:null,point:null,crop:r,cropping:!1})}tab(e){this.state.tab!==e&&(this.update({tab:e,items:[],total:0,problems:[],notices:[]}),this.load(1))}async load(e){let t=this.state,n=new URLSearchParams({page:String(e),perPage:String(Wn),kind:this.listKind(t)});t.query.trim()!==``&&n.set(`search`,t.query.trim()),this.update({loading:!0});let r=null;try{let e=await fetch(this.bar.config.queries+`media.list?`+n,{headers:{Accept:`application/json`},credentials:`same-origin`});r=e.ok?await e.json():null}catch{r=null}if(this.state!==null&&this.state.query===t.query&&this.state.tab===t.tab){let t=r?.data?.items??[];this.update({loading:!1,page:e,total:r?.data?.total??0,items:e===1?t:[...this.state.items,...t],problems:r?[]:[this.labels.failed]})}}search(e){this.update({query:e}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.load(1),Gn)}async upload(e){let t=[],n=[],r=this.state.tab===`media`?this.state.value?.media??null:null;for(let[i,a]of e.entries()){let o=t=>this.labels.uploading.replace(`{done}`,String(i+1)).replace(`{total}`,String(e.length)).replace(`{percent}`,String(t));this.update({uploading:o(0)});let s=await pn(this.bar.config.uploads,a,{headers:{"X-CSRF-Token":this.bar.config.csrf??``},partBytes:this.bar.config.uploadPart,failed:this.labels.failed,progress:(e,t)=>this.state&&this.update({uploading:o(Math.round(e/Math.max(1,t)*100))})});if(!s.ok){t.push(`${a.name}: ${s.problem.errors?.[0]?.message??s.problem.detail}`);continue}let c=e.length===1&&r&&this.bar.config.mayReplace?await this.elsewhere(r):0;if(c>0&&this.state){this.update({uploading:null,problems:t,notices:n,question:{upload:s.data.upload,name:a.name,media:r,places:c+1}});return}await this.create(s.data.upload,a.name,t,n)}this.state&&this.update({uploading:null,problems:t,notices:n})}async receive(e,t=()=>{}){let n=await pn(this.bar.config.uploads,e,{headers:{"X-CSRF-Token":this.bar.config.csrf??``},partBytes:this.bar.config.uploadPart,failed:this.labels.failed,progress:(e,n)=>t(Math.round(e/Math.max(1,n)*100))});if(!n.ok)return this.bar.message={tone:`danger`,text:`${e.name}: ${n.problem.errors?.[0]?.message??n.problem.detail}`},null;let r=await this.bar.run(`media.create`,{upload:n.data.upload});return r.ok?(this.bar.mediaChosen(r.data),r.data):null}async elsewhere(e){let t=null;try{let n=await fetch(this.bar.config.queries+`media.usages?`+new URLSearchParams({id:e}),{headers:{Accept:`application/json`},credentials:`same-origin`});t=n.ok?await n.json():null}catch{t=null}let n=this.bar.config.page?.id??null,r=this.bar.config.language;return(t?.data??[]).filter(e=>e.type!==`page`||e.id!==n||e.language!==r).length}async create(e,t,n,r){let i=await this.bar.run(`media.create`,{upload:e});if(i.ok&&this.state){let e=this.state.items.filter(e=>e.id!==i.data.id);this.update({items:[i.data,...e],total:this.state.total+ +!i.data.existing}),this.pick(i.data.id),i.data.existing&&r.push(this.labels.alreadyInLibrary.replace(`{name}`,i.data.fileName))}else i.ok||n.push(`${t}: ${this.bar.message?.text??this.labels.failed}`)}async answer(e){let t=this.state?.question;if(!t)return;let n=[],r=[];if(this.update({question:null,uploading:this.labels.uploading.replace(`{done}`,`1`).replace(`{total}`,`1`)}),!e)await this.create(t.upload,t.name,n,r);else{let e=await this.bar.run(`media.replace`,{id:t.media,upload:t.upload});if(e.ok&&this.state){let t=this.state.items.filter(t=>t.id!==e.data.id);this.update({items:[e.data,...t],replaced:!0}),this.pick(e.data.id),r.push(e.data.draft?this.labels.replacedInDraft:this.labels.replacedEverywhere)}else e.ok||n.push(`${t.name}: ${this.bar.message?.text??this.labels.failed}`)}this.state&&this.update({uploading:null,problems:n,notices:r})}choose(){dn({multiple:!0,accept:{video:sn,document:cn}[this.listKind()]??on},e=>this.upload(e))}paste(e){let t=[...e.clipboardData?.files??[]],n=this.state;if(t.length===0||!n||(e.preventDefault(),!this.bar.config.mayUpload||n.uploading!==null||n.question!==null))return;let r=this.listKind(),i=t.filter(e=>r===`video`?sn.includes(e.type):r===`document`?cn.some(t=>e.name.toLowerCase().endsWith(t)):e.type.startsWith(`image/`)||/\.(heic|heif|svg)$/i.test(e.name));i.length===0?this.update({problems:[{video:this.labels.dropVideosOnly,document:this.labels.dropDocumentsOnly}[r]??this.labels.dropImagesOnly],notices:[]}):this.upload(i)}async apply(){let e=this.state;if(!e?.chosen||e.applying)return;let t=this.opened,n={media:e.chosen},r=t=>this.item(t,e);if(this.bar.mediaChosen(r(e.chosen)),e.picked?.(r(e.chosen)),e.kind===`video`)e.poster&&(n.poster=e.poster,this.bar.mediaChosen(r(e.poster)));else if(e.kind===`file`)e.text.trim()!==``&&(n.text=e.text.trim());else{let i=r(e.chosen),a=i?.decorative===!0,o=e.decorative??a;o!==a&&(n.decorative=o),!o&&e.alt.trim()!==``&&(n.alt=e.alt.trim()),e.withCaption&&e.caption.trim()!==``&&(n.caption=e.caption.trim());let s=this.croppable(i)?qn(e.crop):null;s&&(n.crop=s);let c=e.copyright.trim();if(c!==``&&c!==(i?.copyright??``)&&(this.toMedium(i)&&await this.saveCopyright(i,c)||(n.copyright=c)),e.ai!==null&&i&&e.ai!==(i.ai??`none`)&&this.bar.config.mayUpdateMedia&&await this.saveMedium(i,{ai:e.ai})&&this.state&&this.update({refresh:!0}),e.point&&this.focusable(i)&&!Jn(e.point,i.focus)&&await this.saveMedium(i,{focusX:J(e.point.x),focusY:J(e.point.y)})&&this.state&&this.update({refresh:!0}),!this.state||this.opened!==t)return}this.close(()=>e.apply(n))}focusable(e){return!!(e&&e.kind===`image`&&e.type!==`image/svg+xml`&&e.focus&&this.bar.config.mayUpdateMedia)}describable(e){return!!(this.bar.config.ai&&e&&e.kind===`image`&&e.type!==`image/svg+xml`)}async describe(e){let t=this.opened;this.update({describing:!0,describeError:null});let n=await Yt(this.bar,`ai.alt-text`,{id:e.id,language:this.bar.config.language,...this.bar.config.page?.id?{page:this.bar.config.page.id}:{}});this.state&&t===this.opened&&(this.update(n.ok?{describing:!1,alt:n.data.text}:{describing:!1,describeError:n.error}),n.ok&&(await this.bar.updateComplete,this.bar.renderRoot.querySelector(`dialog.media input[name="alt"]`)?.focus()))}croppable(e){return!!(e&&e.kind===`image`&&e.type!==`image/svg+xml`&&e.width>0&&e.height>0)}ratio(e=this.state){let[t,n]=(e.recommended?.ratio??``).split(`:`).map(Number);return t>0&&n>0?Math.max(.25,t/n):null}frame(e,t){let n=this.ratio(e),r=e.crop;if(!r)return Un(t.width,t.height,n,e.point??t.focus??void 0);if(!n)return r;let i=Un(r.width*t.width,r.height*t.height,n);return{x:r.x+i.x*r.width,y:r.y+i.y*r.height,width:i.width*r.width,height:i.height*r.height}}toMedium(e){return!!(e&&this.bar.config.mayUpdateMedia&&(e.copyright??``)===``)}async saveCopyright(e,t){return this.saveMedium(e,{copyright:t})}async saveMedium(e,t){this.update({applying:!0});let n=await this.bar.run(`media.update`,{id:e.id,...t});return this.state&&this.update({applying:!1}),n.ok?(this.bar.mediaChosen(n.data),!0):!1}close(e=null){let t=this.state;clearTimeout(this.timer),this.bar.renderRoot.querySelector(`dialog.media`)?.close(),this.state=null,this.bar.requestUpdate();let n=e?.();t?.done?.(),(t?.replaced||t?.refresh)&&Promise.resolve(n).finally(()=>this.bar.refresh())}preview(e){return e?E`<figure class="media-chosen">${e.kind===`document`?E`<span class="file-tile" aria-hidden="true">${F(`file`)}<b>${e.format}</b></span>`:e.kind===`video`?E`<video src=${e.preview} preload="metadata" muted playsinline aria-hidden="true"></video>`:E`<img src=${e.preview} alt="" width=${e.width} height=${e.height} decoding="async">`}<figcaption>${e.fileName}</figcaption></figure>`:k}recommendation(e,t){let n=e.recommended;if(!n||e.kind!==`image`)return k;let r=this.labels,i=n.height?`${n.width} × ${n.height} px`:`${n.width} px`,a=(n.ratio?r.imageRecommended:r.imageRecommendedWidth).replace(`{ratio}`,n.ratio??``).replace(`{size}`,i),o=null;if(t?.kind===`image`&&t.width>0&&t.height>0&&!t.type?.includes(`svg`)){let r=qn(e.crop),i=Math.round(t.width*(r?.width??1)),a=Math.round(t.height*(r?.height??1)),[s,c]=(n.ratio??``).split(`:`).map(Number),l=n.ratio?Math.abs(Math.max(.25,s/c)-i/a)>=.01:!1;o=i<n.width||n.height!==null&&a<n.height?`small`:l?`cut`:`fits`}return E`<p class="hint recommendation" data-fit=${o??k}>${a}
            ${o?E` <b>${{fits:r.imageFits,cut:r.imageCropped.replace(`{ratio}`,n.ratio),small:r.imageTooSmall}[o]}</b>`:k}</p>`}place(e){let t=this.labels,n=this.picked(e),r=this.item(n,e);if(!n)return E`<p class="hint">${{video:t.pickVideoFirst,document:t.pickDocumentFirst}[this.listKind(e)]??t.pickImageFirst}</p>`;if(e.kind===`video`)return E`${this.preview(r)}
                ${e.tab===`poster`?E`<p class="hint">${t.posterHint}</p>
                        <div class="actions start"><button type="button" @click=${()=>this.update({poster:null})}>${t.noPoster}</button></div>`:E`<p class="hint">${t.videoHint}</p>`}`;if(e.kind===`file`)return E`${this.preview(r)}
                <label>${t.linkTextHere}
                    <input type="text" name="text" .value=${e.text} maxlength="200" placeholder=${r?.texts?.[this.bar.config.language]?.title??``} aria-describedby="fb-media-text-hint"
                        @input=${e=>this.update({text:e.target.value})}></label>
                <p class="hint" id="fb-media-text-hint">${t.linkTextHereHint}</p>`;let i=r?.copyright??``,a=i===``?this.toMedium(r)?t.copyrightToMedium:t.copyrightOnlyHere:t.copyrightHereHint,o=e.point??r?.focus,s=e.decorative??r?.decorative===!0,c=this.croppable(r)?qn(e.crop):null,l=c?E`<span class="media-shade" aria-hidden="true"><span style=${K({left:`${c.x*100}%`,top:`${c.y*100}%`,width:`${c.width*100}%`,height:`${c.height*100}%`})}></span></span>`:k;return E`${this.focusable(r)?E`<figure class="media-chosen">
                    <fb-focus class="fb-focus" .x=${o.x} .y=${o.y} label=${t.focusPoint} position=${t.focusPosition}
                        style=${K({"--ratio":`${r.width} / ${r.height}`})}
                        @fb-focus-change=${e=>this.update({point:{x:e.detail.x,y:e.detail.y}})}>
                        <img src=${r.preview} alt="" width=${r.width} height=${r.height} decoding="async">
                        ${l}
                    </fb-focus>
                    <figcaption>${r.fileName}</figcaption></figure>
                    <p class="hint">${t.focusPointHint}</p>`:c?E`<figure class="media-chosen"><span class="media-part" style=${K({"--ratio":`${r.width} / ${r.height}`})}>
                        <img src=${r.preview} alt="" width=${r.width} height=${r.height} decoding="async">${l}</span>
                    <figcaption>${r.fileName}</figcaption></figure>`:this.preview(r)}
            ${this.croppable(r)?E`<div class="actions start">
                    <button type="button" class="crop-start" @click=${()=>this.startCrop()}>${F(`crop`)} ${t.cropImage}</button>
                    ${c?E`<button type="button" @click=${()=>this.update({crop:null})}>${t.wholeImage}</button>`:k}
                </div>
                ${c?E`<p class="hint">${t.croppedHere}</p>`:k}`:k}
            ${this.recommendation(e,r)}
            <label>${t.altHere}
                <input type="text" name="alt" .value=${s?``:e.alt} maxlength="500" placeholder=${s?``:r?.texts?.[this.bar.config.language]?.alt??``} aria-describedby="fb-media-alt-hint"
                    ?disabled=${s} @input=${e=>this.update({alt:e.target.value})}></label>
            <p class="hint" id="fb-media-alt-hint">${t.altHereHint}</p>
            ${this.describable(r)&&!s?E`<div class="actions start alt-ai">
                <button type="button" ?disabled=${e.describing} @click=${()=>this.describe(r)}>${F(`sparkles`)} ${t.aiAltText}</button>
                <p class="hint" role="status">${e.describing?t.aiWriting:``}</p>
            </div>
            ${e.describeError?E`<p class="writing-error" role="alert">${F(`warning`)}<span>${e.describeError}</span></p>`:k}`:k}
            <label class="check"><input type="checkbox" name="decorative" .checked=${s} aria-describedby="fb-media-decorative-hint"
                @change=${e=>this.update({decorative:e.target.checked})}>${t.decorative}</label>
            <p class="hint" id="fb-media-decorative-hint">${t.decorativeHint}</p>
            ${e.withCaption?E`<label>${t.captionHere}
                <input type="text" name="caption" .value=${e.caption} maxlength="300"
                    @input=${e=>this.update({caption:e.target.value})}></label>`:k}
            <label>${t.copyrightHere}
                <input type="text" name="copyright" .value=${e.copyright} maxlength="300" placeholder=${i===``?t.copyrightExample:i} aria-describedby="fb-media-copyright-hint"
                    @input=${e=>this.update({copyright:e.target.value})}></label>
            <p class="hint" id="fb-media-copyright-hint">${a}</p>
            <label>${t.ai}
                <select name="ai" .value=${e.ai??r?.ai??`none`} ?disabled=${!this.bar.config.mayUpdateMedia} aria-describedby="fb-media-ai-hint"
                    @change=${e=>this.update({ai:e.target.value})}>
                    ${[`none`,`generated`,`edited`].map(n=>E`<option value=${n} ?selected=${(e.ai??r?.ai??`none`)===n}>${t[{none:`aiNone`,generated:`aiGenerated`,edited:`aiEdited`}[n]]}</option>`)}
                </select></label>
            <p class="hint" id="fb-media-ai-hint">${t.aiHint}</p>`}async startCrop(){this.update({cropping:!0}),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`dialog.media .fb-crop__frame`)?.focus()}async endCrop(){this.update({cropping:!1}),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`dialog.media .crop-start`)?.focus()}cropView(e){let t=this.labels,n=this.item(e.chosen,e),r=this.frame(e,n),i=this.ratio(e);return E`<section class="media-crop" aria-labelledby="fb-media-crop">
            <h3 id="fb-media-crop">${t.cropImage}</h3>
            <fb-crop class="fb-crop" .x=${r.x} .y=${r.y} .width=${r.width} .height=${r.height} .ratio=${i}
                .imageWidth=${n.width} .imageHeight=${n.height} label=${t.cropFrame} position=${t.cropPosition}
                style=${K({"--ratio":`${n.width} / ${n.height}`})}
                @fb-crop-change=${e=>this.update({crop:{...e.detail}})}>
                <img src=${n.preview} alt="" width=${n.width} height=${n.height} decoding="async" draggable="false">
            </fb-crop>
            <p class="hint">${i?t.cropHintRatio.replace(`{ratio}`,e.recommended.ratio):t.cropHint}</p>
            ${this.recommendation(e,n)}
            <div class="actions start">
                <button type="button" @click=${()=>this.update({crop:null})}>${t.wholeImage}</button>
                <button type="button" @click=${()=>this.endCrop()}>${t.done}</button>
            </div>
        </section>`}dialog(){let e=this.state;if(!e)return k;let t=this.labels,n=e.items.length<e.total,r=e.kind===`video`,i=e.kind===`file`,a=this.picked(e),o;if(e.items.length===0){let n={video:t.noVideos,document:t.noDocuments}[this.listKind(e)]??t.noMedia;o=E`<p class="hint">${e.loading?t.loading:e.query.trim()===``?n:t.noMediaFound}</p>`}else o=E`<ul class="media-grid" aria-label=${t.mediaLibrary}>
                ${e.items.map(e=>E`<li><button type="button" aria-pressed=${String(e.id===a)}
                    @click=${()=>this.pick(e.id)} @dblclick=${()=>{this.pick(e.id),this.apply()}}>
                    ${e.kind===`document`?E`<span class="file-tile" aria-hidden="true">${F(`file`)}<b>${e.format}</b></span>`:e.kind===`video`?E`<video src=${e.preview} preload="metadata" muted playsinline aria-hidden="true"></video>`:E`<img src=${e.preview} alt="" width=${e.width} height=${e.height} loading="lazy" decoding="async">`}
                    <span>${e.fileName}</span></button></li>`)}
            </ul>
            ${n?E`<button type="button" ?disabled=${e.loading} @click=${()=>this.load(e.page+1)}>${t.loadMore}</button>`:k}`;let s=r?E`<div class="media-tabs" role="group" aria-label=${t.chooseVideo}>
                ${[[`media`,t.videoTab],[`poster`,t.posterTab]].map(([t,n])=>E`<button type="button" aria-pressed=${String(e.tab===t)} @click=${()=>this.tab(t)}>${n}</button>`)}
            </div>`:k;return E`<dialog class="media" aria-labelledby="fb-media-title" @paste=${e=>this.paste(e)} @cancel=${t=>{t.preventDefault(),e.cropping?this.endCrop():this.close()}}>
            <form @submit=${e=>{e.preventDefault(),this.apply()}}>
                <h2 id="fb-media-title">${r?t.chooseVideo:i?t.chooseDocument:t.chooseImage}</h2>
                ${e.cropping?this.cropView(e):E`${s}
                <div class="media-columns">
                    <section class="media-library" aria-labelledby="fb-media-library">
                        <h3 id="fb-media-library">${t.mediaLibrary}</h3>
                        <div class="media-tools">
                            <label>${t.search}
                                <input type="search" .value=${e.query} autocomplete="off" @input=${e=>this.search(e.target.value)}></label>
                            ${this.bar.config.mayUpload?E`<button type="button" ?disabled=${e.uploading!==null||e.question!==null} @click=${()=>this.choose()}>${t.upload}</button>`:k}
                        </div>
                        <p class="hint" role="status">${e.uploading??``}</p>
                        ${e.question?E`<div class="question" role="group" aria-labelledby="fb-media-question">
                            <p id="fb-media-question">${t.replaceWhere.replace(`{name}`,e.question.name)}</p>
                            <div class="actions">
                                <button type="button" @click=${()=>this.answer(!1)}>${t.replaceHere}</button>
                                <button type="button" class="primary" @click=${()=>this.answer(!0)}>${t.replaceEverywhere.replace(`{count}`,String(e.question.places))}</button>
                            </div>
                        </div>`:k}
                        ${e.problems.length>0?E`<ul class="problems" role="alert">${e.problems.map(e=>E`<li>${e}</li>`)}</ul>`:k}
                        ${e.notices.length>0?E`<ul class="notices" role="status">${e.notices.map(e=>E`<li>${e}</li>`)}</ul>`:k}
                        ${o}
                    </section>
                    <section class="media-place" aria-labelledby="fb-media-place">
                        <h3 id="fb-media-place">${t.atThisPlace}</h3>
                        ${this.place(e)}
                    </section>
                </div>`}
                <div class="actions">
                    ${e.value?E`<button type="button" class="danger" @click=${()=>this.close(e.remove)}>${r?t.removeVideo:i?t.removeDocument:t.removeImage}</button>`:k}
                    <button type="button" @click=${()=>this.close()}>${t.cancel}</button>
                    <button type="submit" class="primary" ?disabled=${!e.chosen||e.question!==null||e.applying}>${t.apply}</button>
                </div>
            </form>
        </dialog>`}};function J(e){return Math.round(Math.min(1,Math.max(0,e))*1e3)/1e3}function qn(e){if(!e)return null;let t=e=>Math.round(Math.min(1,Math.max(0,e))*1e4)/1e4,n={x:t(e.x),y:t(e.y),width:t(e.width),height:t(e.height)};return n.width<=0||n.height<=0||n.x===0&&n.y===0&&n.width===1&&n.height===1?null:n}function Jn(e,t){return!!t&&J(e.x)===J(t.x)&&J(e.y)===J(t.y)}var Yn=d`
    dialog.media { inline-size: min(100% - var(--fb-space-8), var(--fb-size-content)); }

    /* The recommended size and whether the chosen image fits (decision 0416). */
    .recommendation b { font-weight: var(--fb-weight-semibold); }
    .recommendation[data-fit="fits"] b { color: var(--fb-success-text); }
    .recommendation[data-fit="cut"] b { color: var(--fb-warning-text); }
    .recommendation[data-fit="small"] b { color: var(--fb-danger-text); }

    /* Choosing and setting apart (decision 0203): side by side, stacked once narrow. */
    .media-columns { display: flex; flex-wrap: wrap; gap: var(--fb-space-4); align-items: stretch; }

    /* The library takes the height of the column beside it, the grid fills what the tools leave. */
    .media-library { display: flex; flex: 999 1 0; flex-direction: column; gap: var(--fb-space-3); min-inline-size: 55%; min-block-size: 0; }

    .media-place {
        display: grid;
        flex: 1 1 calc(var(--fb-size-narrow) - var(--fb-space-16));
        gap: var(--fb-space-3);
        padding: var(--fb-space-4);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface-2);
    }

    .media-columns h3 { margin: 0; font-size: var(--fb-text-md); font-weight: var(--fb-weight-bold); }

    .media-chosen { display: grid; gap: var(--fb-space-1); margin: 0; }

    .media-chosen :is(img, video, .file-tile) {
        inline-size: 100%;
        block-size: auto;
        max-block-size: calc(var(--fb-space-16) * 3);
        object-fit: contain;
        border-radius: var(--fb-radius-sm);
        background: var(--fb-surface);
    }

    /* The focus point on the chosen image (decision 0346): the box is the image itself. */
    .media-chosen .fb-focus {
        position: relative;
        display: block;
        inline-size: min(100%, calc(var(--fb-space-16) * 3 * var(--ratio, 1)));
        justify-self: center;
        cursor: crosshair;
    }

    /* Sized by its ratio before it loads, so the point sits right at once. */
    .media-chosen .fb-focus img {
        display: block;
        inline-size: 100%;
        block-size: auto;
        max-block-size: none;
        aspect-ratio: var(--ratio, auto);
        object-fit: fill;
    }

    .fb-focus__marker {
        position: absolute;
        inline-size: var(--fb-size-control-sm);
        block-size: var(--fb-size-control-sm);
        padding: 0;
        border: calc(var(--fb-size-focus) * 1.5) solid var(--fb-inverse-text);
        border-radius: var(--fb-radius-full);
        background: transparent;
        box-shadow: 0 0 0 var(--fb-size-focus) var(--fb-inverse-bg), inset 0 0 0 var(--fb-size-focus) var(--fb-inverse-bg);
        cursor: grab;
        translate: -50% -50%;
    }

    .fb-focus__marker:focus-visible {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    /* The part of this place on the preview (decision 0427): the rest is dimmed. */
    .media-chosen .media-part {
        position: relative;
        display: block;
        inline-size: min(100%, calc(var(--fb-space-16) * 3 * var(--ratio, 1)));
        justify-self: center;
    }

    .media-chosen .media-part img {
        display: block;
        inline-size: 100%;
        block-size: auto;
        max-block-size: none;
        aspect-ratio: var(--ratio, auto);
        object-fit: fill;
    }

    /* A layer that clips the dimming, so marker and handles are not cut at the edge. */
    :is(.media-shade, .fb-crop__shade) {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
    }

    :is(.media-shade > span, .fb-crop__hole) {
        position: absolute;
        box-shadow: 0 0 0 100vmax var(--fb-backdrop);
    }

    .media-shade > span { outline: var(--fb-size-border) solid var(--fb-inverse-text); }

    .crop-start .icon { inline-size: var(--fb-space-4); block-size: var(--fb-space-4); }

    /* Cropping (decision 0427): the image as large as the dialog allows, the frame on it. */
    .media-crop { display: grid; gap: var(--fb-space-3); }

    .media-crop h3 { margin: 0; font-size: var(--fb-text-md); font-weight: var(--fb-weight-bold); }

    .fb-crop {
        position: relative;
        display: block;
        inline-size: min(100%, calc(var(--fb-space-16) * 8 * var(--ratio, 1)));
        justify-self: center;
        touch-action: none;
        cursor: crosshair;
        user-select: none;
    }

    .fb-crop img {
        display: block;
        inline-size: 100%;
        block-size: auto;
        aspect-ratio: var(--ratio, auto);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-surface);
        pointer-events: none;
    }

    .fb-crop__frame {
        position: absolute;
        min-block-size: 0;
        padding: 0;
        border: var(--fb-size-focus) solid var(--fb-inverse-text);
        border-radius: 0;
        background: transparent;
        box-shadow: inset 0 0 0 var(--fb-size-border) var(--fb-inverse-bg);
        cursor: move;
    }

    .fb-crop__frame:focus-visible {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    .fb-crop__handle {
        position: absolute;
        inline-size: var(--fb-space-4);
        block-size: var(--fb-space-4);
        border: var(--fb-size-border) solid var(--fb-inverse-bg);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-inverse-text);
        translate: -50% -50%;
    }

    .fb-crop__handle[data-corner="nw"] { top: 0; left: 0; cursor: nwse-resize; }
    .fb-crop__handle[data-corner="ne"] { top: 0; left: 100%; cursor: nesw-resize; }
    .fb-crop__handle[data-corner="sw"] { top: 100%; left: 0; cursor: nesw-resize; }
    .fb-crop__handle[data-corner="se"] { top: 100%; left: 100%; cursor: nwse-resize; }

    .media-chosen figcaption {
        overflow: hidden;
        font-size: var(--fb-text-xs);
        color: var(--fb-text-muted);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .media-place input { background: var(--fb-surface); }

    dialog input[type="search"] {
        min-block-size: var(--fb-size-control);
        padding-inline: var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
        font-weight: var(--fb-weight-regular);
    }

    .media-tools { display: flex; flex-wrap: wrap; gap: var(--fb-space-3); align-items: end; }

    .media-tools label { flex: 1 1 calc(var(--fb-space-16) * 3); }

    .media-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(calc(var(--fb-space-16) * 2), 1fr));
        flex: 1 1 0;
        gap: var(--fb-space-3);
        align-content: start;
        min-block-size: calc(var(--fb-space-16) * 4);
        margin: 0;
        padding: var(--fb-space-1);
        overflow-y: auto;
        list-style: none;
    }

    .media-grid button {
        display: grid;
        gap: var(--fb-space-1);
        inline-size: 100%;
        padding: var(--fb-space-1);
        border-color: transparent;
        font-weight: var(--fb-weight-regular);
        text-align: start;
    }

    .media-tabs { display: flex; gap: var(--fb-space-2); }

    .media-tabs button[aria-pressed="true"] {
        border-color: var(--fb-accent);
        background: var(--fb-accent-soft);
        color: var(--fb-accent-text);
    }

    .actions.start { justify-content: flex-start; }

    .media-grid :is(img, video) {
        inline-size: 100%;
        block-size: auto;
        aspect-ratio: 1;
        object-fit: cover;
        border-radius: var(--fb-radius-sm);
        background: var(--fb-surface-2);
    }

    .file-tile {
        display: grid;
        place-content: center;
        justify-items: center;
        gap: var(--fb-space-1);
        aspect-ratio: 1;
        border-radius: var(--fb-radius-sm);
        background: var(--fb-surface-2);
        color: var(--fb-text-muted);
    }

    .file-tile svg { inline-size: var(--fb-space-8); block-size: var(--fb-space-8); }

    .file-tile b { font-size: var(--fb-text-xs); font-weight: var(--fb-weight-semibold); }

    .media-grid > li > button > span:last-child {
        overflow: hidden;
        font-size: var(--fb-text-xs);
        color: var(--fb-text-muted);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .media-grid button[aria-pressed="true"] {
        border-color: var(--fb-accent);
        background: var(--fb-accent-soft);
        box-shadow: inset 0 0 0 var(--fb-size-focus) var(--fb-accent);
    }

    .problems { margin: 0; padding-inline-start: var(--fb-space-4); color: var(--fb-danger-text); }

    .notices { margin: 0; padding-inline-start: var(--fb-space-4); color: var(--fb-text-muted); }

    .question {
        display: grid;
        gap: var(--fb-space-3);
        padding: var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface-2);
    }

    .question p { margin: 0; }
`,Y=`h1, h2, h3, h4, h5, h6`,Xn=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}async show(){this.bar.design?.hide(),this.bar.pagePanel?.hide(),this.bar.navigationPanel?.hide(),this.bar.comments?.hide(),this.bar.structure?.hide(),this.bar.elements?.hide(),this.bar.arranging?.panel&&this.bar.arranging.closePanel(),this.state={loading:!0,headings:[],error:!1},this.bar.requestUpdate(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`#fb-outline-title`)?.focus(),await this.load()}async load(){let e=this.bar.config?.page;if(!e)return;let t=new URLSearchParams({id:e.id,language:this.bar.config.language});try{let e=await fetch(`${this.bar.config.queries}page.outline?${t}`,{headers:{Accept:`application/json`},credentials:`same-origin`}),n=e.ok?(await e.json()).data??[]:null;this.state=this.state&&{loading:!1,headings:n??[],error:n===null}}catch{this.state=this.state&&{loading:!1,headings:[],error:!0}}this.bar.requestUpdate()}hide(){this.state=null,this.bar.requestUpdate()}async close(){this.hide(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`[data-fb-more]`)?.focus()}elementOf(e){let t=[...document.querySelectorAll(Y)],n=t=>t.textContent.replace(/\s+/g,` `).trim()===e.text;if(e.field){let t=[...(e.blockId?document.querySelector(`[data-fb-block="${CSS.escape(e.blockId)}"]`):document)?.querySelectorAll(`[data-fb-field="${CSS.escape(e.field)}"]`)??[]].filter(t=>e.blockId||!t.parentElement?.closest(`[data-fb-block]`));for(let e of t){if(e.matches(Y))return e;let t=[...e.querySelectorAll(Y)].find(n);if(t)return t}}return t.find(t=>t.localName===`h${e.level}`&&n(t))??null}jump(e){let t=this.elementOf(e);t&&(t.scrollIntoView({block:`center`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}),t.closest(`[data-fb-field][tabindex]`)?.focus({preventScroll:!0}))}notes(e){let t=this.labels,n={adjusted:t.outlineAdjusted,fixed:t.outlineFixed,skips:t.outlineSkips,secondMain:t.outlineSecondMain,added:t.outlineAdded};return(e.notes??[]).map(e=>n[e]).filter(Boolean)}view(){let e=this.state;if(!e)return k;let t=this.labels,n=e.headings.some(e=>(e.notes??[]).includes(`added`));return E`<section class="panel outline-panel" role="region" aria-labelledby="fb-outline-title"
            @keydown=${e=>{e.key===`Escape`&&(e.preventDefault(),this.close())}}>
            <header>
                <h2 id="fb-outline-title" tabindex="-1">${t.outline}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <div class="outline-body" aria-busy=${e.loading?`true`:`false`}>
                <p class="hint">${t.outlineHint}</p>
                ${e.error?E`<p class="outline-error" role="alert">${t.outlineFailed}</p>`:k}
                ${n?E`<p class="outline-note" role="status">${t.outlineAdded}</p>`:k}
                ${e.loading?E`<p class="hint">${t.loading}</p>`:k}
                ${!e.loading&&!e.error&&e.headings.length===0?E`<p class="hint">${t.outlineEmpty}</p>`:k}
                ${e.headings.length>0?E`<ol class="outline-list">
                    ${e.headings.map(e=>{let n=this.notes(e).filter(e=>e!==t.outlineAdded);return E`<li style="--depth: ${e.level-1}">
                            <button type="button" class=${n.length>0?`noted`:``} @click=${()=>this.jump(e)}>
                                <span class="outline-level" aria-label=${t.outlineLevel.replace(`{level}`,e.level)}>H${e.level}</span>
                                <span class="outline-text">${e.text}</span>
                            </button>
                            ${n.map(e=>E`<p class="hint">${e}</p>`)}
                        </li>`})}
                </ol>`:k}
            </div>
        </section>`}badges(){return[...document.querySelectorAll(Y)].filter(e=>!e.classList.contains(`fb-visually-hidden`)).map(e=>{let t=e.getBoundingClientRect();return t.width===0||t.height===0?k:E`<span class="level-badge" aria-hidden="true"
                style="inset-block-start: ${t.top}px; inset-inline-end: ${et(this.bar,t)}px">H${e.localName.slice(1)}</span>`})}},Zn=d`
    .panel.outline-panel .outline-body {
        display: grid;
        align-content: start;
        gap: var(--fb-space-3);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .outline-list { display: grid; gap: var(--fb-space-1); margin: 0; padding: 0; list-style: none; }

    .outline-list li { padding-inline-start: calc(var(--depth) * var(--fb-space-4)); }

    .outline-list button {
        display: flex;
        gap: var(--fb-space-2);
        align-items: baseline;
        inline-size: 100%;
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-1) var(--fb-space-2);
        border: 0;
        border-radius: var(--fb-radius-sm);
        background: none;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
    }

    .outline-list button:hover { background: var(--fb-surface-2); }

    .outline-list button:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: calc(-1 * var(--fb-size-focus)); }

    .outline-list .hint { padding-inline-start: calc(var(--fb-space-2) + var(--fb-space-8)); }

    .outline-level {
        flex: none;
        min-inline-size: var(--fb-space-8);
        color: var(--fb-text-muted);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        font-variant-numeric: tabular-nums;
    }

    .outline-list button.noted .outline-level { color: var(--fb-warning-text); }

    .outline-text { overflow-wrap: anywhere; }

    .outline-note, .outline-error {
        margin: 0;
        padding: var(--fb-space-2) var(--fb-space-3);
        border-radius: var(--fb-radius-md);
        background: var(--fb-warning-bg);
        color: var(--fb-warning-text);
    }

    .outline-error { background: var(--fb-danger-bg); color: var(--fb-danger-text); }

    .level-badge {
        position: absolute;
        padding: var(--fb-space-0) var(--fb-space-1);
        border-radius: 0;
        border-end-start-radius: var(--fb-radius-sm);
        background: var(--fb-text);
        color: var(--fb-surface);
        font-size: var(--fb-text-2xs);
        font-weight: var(--fb-weight-semibold);
        pointer-events: none;
    }
`,Qn=`[data-fb-block]`,X=`[role="treeitem"]`;function $n(e){return e.parentElement?.closest(Qn)??null}function er(e,t){return e===t?0:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var tr=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}get arranging(){return this.bar.arranging??null}async show(e=`title`){this.arranging&&this.bar.config?.page&&(this.bar.design?.hide(),this.bar.pagePanel?.hide(),this.bar.navigationPanel?.hide(),this.bar.comments?.hide(),this.bar.outline?.hide(),this.bar.elements?.hide(),this.arranging.panel&&this.arranging.closePanel(),this.state={loading:!0,status:``},this.bar.requestUpdate(),await this.arranging.describe(),this.state&&(this.state={...this.state,loading:!1},this.bar.requestUpdate(),await this.bar.updateComplete,e===`title`?this.bar.renderRoot.querySelector(`#fb-structure-title`)?.focus():e&&this.rowOf(e)?.focus()))}hide(){this.state=null,this.bar.requestUpdate()}async close(){this.hide(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`[data-fb-more]`)?.focus()}rowOf(e){return this.bar.renderRoot.querySelector(`.structure-tree ${X}[data-id="${CSS.escape(e)}"]`)}rows(){return[...this.bar.renderRoot.querySelectorAll(`.structure-tree ${X}`)]}tree(){let e=this.arranging?.layouts?.find(e=>e.name===this.bar.config.page?.layout)??null;return this.areasOf(null,e)}areasOf(e,t){let n=e??document,r=[...n.querySelectorAll(Qn)].filter(t=>$n(t)===e),i=[...n.querySelectorAll(`fb-area[data-fb-area]`)].filter(t=>$n(t)===e),a=[],o=e=>{e&&!a.includes(e)&&a.push(e)};for(let e of t?.areas??[])o(e.name);for(let e of[...r,...i].sort(er))o(e.dataset.fbArea);return a.map(n=>{let a=t?.areas?.find(e=>e.name===n)??null;return{name:n,label:a?.label||i.find(e=>e.dataset.fbArea===n)?.dataset.fbLabel||n,allow:a?.allow??null,max:a?.max??null,parent:e,parentName:e?.dataset.fbName??null,blocks:r.filter(e=>e.dataset.fbArea===n).map(e=>this.nodeOf(e))}})}nodeOf(e){let t=this.arranging?.blocks?.find(t=>t.name===e.dataset.fbName)??null;return{element:e,id:e.dataset.fbBlock,title:e.dataset.fbTitle??``,name:e.dataset.fbName??``,widget:t?.widget===!0,fixed:e.hasAttribute(`data-fb-fixed`),missing:e.hasAttribute(`data-fb-missing`),hidden:e.hasAttribute(`data-fb-hidden`),areas:this.areasOf(e,t)}}places(e,t=[]){for(let n of e)n.blocks.forEach((e,r)=>{t.push({node:e,area:n,index:r}),this.places(e.areas,t)});return t}fits(e,t){let n=t.blocks.filter(t=>t.id!==e.id).length;return e.missing||t.max!==null&&n>=t.max?!1:t.allow?t.allow.includes(e.name):!e.widget}jump(e){let t=e.element;t?.isConnected&&(t.scrollIntoView({block:`center`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}),t.focus({preventScroll:!0}),this.arranging?.select(t))}insert(e){this.arranging?.openPicker({parent:e.parent?.dataset.fbBlock??null,parentName:e.parentName,area:e.name,after:e.blocks.at(-1)?.id??null})}async move(e,t){let n=await this.arranging.change(`page.move-block`,{block:e.id,parent:t.parent?.dataset.fbBlock??null,area:t.area,after:t.after},()=>null),r=n&&n!==!0?n.structure:null;if(!r?.state)return;let i=r.places(r.tree()).find(t=>t.node.id===e.id);i&&(r.state={...r.state,status:r.labels.structureMoved.replace(`{block}`,i.node.title).replace(`{area}`,i.area.label).replace(`{position}`,String(i.index+1)).replace(`{count}`,String(i.area.blocks.length))},n.requestUpdate()),await n.updateComplete,r.rowOf(e.id)?.focus()}areaRowOf(e){return this.bar.renderRoot.querySelector(`.structure-tree ${X}[data-area="${CSS.escape(e.name)}"][data-parent="${CSS.escape(e.parent?.dataset.fbBlock??``)}"]`)}treePlaces(e){let t=[],n=this.bar.renderRoot.querySelector(`.structure-body`)?.getBoundingClientRect(),r=e=>n&&e.bottom>n.top&&e.top<n.bottom,i=n=>{for(let a of n){if(!(a.parent===e.element||e.element.contains(a.parent))&&this.fits(e,a)){let n=e=>({parent:a.parent,area:a.name,after:e}),i=a.blocks.map(e=>({child:e,rect:this.rowOf(e.id)?.getBoundingClientRect()})).filter(({rect:e})=>e&&r(e));if(a.blocks.length===0){let e=this.areaRowOf(a)?.getBoundingClientRect();e&&r(e)&&t.push({box:!0,rect:e,horizontal:!0,target:n(null)})}else{let r=a.blocks.indexOf(e);r!==0&&i[0]?.child===a.blocks[0]&&t.push({...L(i[0].rect,`top`),target:n(null)});for(let{child:o,rect:s}of i){let i=a.blocks.indexOf(o);if(o===e||i===r-1)continue;let c=[...this.rowOf(o.id)?.closest(`li`)?.querySelectorAll(X)??[]].at(-1)?.getBoundingClientRect()??s;t.push({...L({left:s.left,right:s.right,width:s.width,top:c.top,bottom:c.bottom,height:c.height},`bottom`),target:n(o.id)})}}}for(let t of a.blocks)t!==e&&i(t.areas)}};return i(this.tree()),t}startDrag(e,t){t.fixed||this.arranging?.busy||this.bar.drag?.start(e,{label:t.title,places:()=>this.treePlaces(t),drop:e=>this.move(t,e),scroller:()=>this.bar.renderRoot.querySelector(`.structure-body`)})}moveTarget(e,t){let{node:n,area:r,index:i}=t,a=r.blocks.filter(e=>e.id!==n.id),o=e=>({parent:r.parent,area:r.name,after:e>0?a[e-1].id:null});if(e===`ArrowUp`)return i>0?o(i-1):null;if(e===`ArrowDown`)return i<r.blocks.length-1?o(i+1):null;if(e===`ArrowRight`){let e=r.blocks[i-1],t=e?.areas.find(e=>this.fits(n,e));return t?{parent:e.element,area:t.name,after:t.blocks.at(-1)?.id??null}:null}if(e===`ArrowLeft`&&r.parent){let e=this.places(this.tree()).find(e=>e.node.element===r.parent);return e&&this.fits(n,e.area)?{parent:e.area.parent,area:e.area.name,after:e.node.id}:null}return null}inlineKey(e){return this.bar.dir===`rtl`?{ArrowLeft:`ArrowRight`,ArrowRight:`ArrowLeft`}[e]??e:e}key(e){let t=e.target instanceof Element?e.target.closest(X):null;if(!t)return;let n=this.rows(),r=n.indexOf(t),i=this.inlineKey(e.key);if(e.altKey){if(!t.dataset.id||![`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(i)||this.arranging?.busy)return;e.preventDefault();let n=this.places(this.tree()).find(e=>e.node.id===t.dataset.id);if(!n||n.node.fixed)return;let r=this.moveTarget(i,n);r&&this.move(n.node,r);return}let a=null;i===`ArrowDown`?a=n[r+1]:i===`ArrowUp`?a=n[r-1]:e.key===`Home`?a=n[0]:e.key===`End`?a=n.at(-1):i===`ArrowRight`?a=t.closest(`li`)?.querySelector(`ul ${X}`)??null:i===`ArrowLeft`&&(a=t.closest(`li`)?.parentElement?.closest(`li`)?.querySelector(X)??null),a&&(e.preventDefault(),a.focus())}view(){let e=this.state;if(!e)return k;let t=this.labels,n=e.loading?[]:this.tree(),r=this.arranging?.block?.dataset.fbBlock??null,i=this.places(n).map(e=>e.node.id),a=i.includes(r)?r:null,o=!e.loading&&i.length===0;return E`<section class="panel structure-panel" role="region" aria-labelledby="fb-structure-title"
            @keydown=${e=>{e.key===`Escape`&&(e.preventDefault(),this.close())}}>
            <header>
                <h2 id="fb-structure-title" tabindex="-1">${t.structure}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <div class="structure-body" aria-busy=${e.loading?`true`:`false`}>
                <p class="hint">${t.structureHint}</p>
                <p class="hint structure-status" role="status">${e.status}</p>
                ${e.loading?E`<p class="hint">${t.loading}</p>`:k}
                ${o?E`<p class="hint">${t.structureEmpty}</p>`:k}
                ${n.length>0?E`<ul class="structure-tree" role="tree" aria-label=${t.structure} @keydown=${e=>this.key(e)}>
                    ${n.map((e,t)=>this.areaView(e,1,r,a??(t===0?`first`:null)))}
                </ul>`:k}
            </div>
        </section>`}areaView(e,t,n,r){let i=this.labels;return E`<li role="none">
            <button type="button" class="row area" role="treeitem" aria-level=${t} aria-expanded="true"
                tabindex=${r===`first`?`0`:`-1`} style="--depth: ${t-1}" data-area=${e.name} data-parent=${e.parent?.dataset.fbBlock??``}
                aria-label=${i.structureArea.replace(`{area}`,e.label)} title=${i.structureInsert.replace(`{area}`,e.label)}
                @click=${()=>this.insert(e)}>
                <span class="row-label">${e.label}</span>${F(`plus`)}
            </button>
            ${e.blocks.length>0?E`<ul role="group">
                ${e.blocks.map(e=>this.blockView(e,t+1,n,r))}
            </ul>`:k}
        </li>`}blockView(e,t,n,r){let i=e.id===n;return E`<li role="none">
            <button type="button" class="row block ${i?`current`:``} ${e.missing?`missing`:``} ${e.hidden?`hidden-block`:``}" role="treeitem" aria-level=${t}
                aria-expanded=${e.areas.length>0?`true`:k} aria-current=${i?`true`:k}
                tabindex=${r===e.id?`0`:`-1`} data-id=${e.id} style="--depth: ${t-1}"
                @pointerdown=${t=>this.startDrag(t,e)} @click=${()=>this.jump(e)}>
                ${F(e.areas.length>0?`columns`:`block`)}<span class="row-label">${e.title}</span>
                ${e.hidden?E`<span class="row-note">${this.bar.labels.hiddenBlock}</span>`:k}
            </button>
            ${e.areas.length>0?E`<ul role="group">
                ${e.areas.map(e=>this.areaView(e,t+1,n,r))}
            </ul>`:k}
        </li>`}},nr=d`
    .panel.structure-panel .structure-body {
        display: grid;
        align-content: start;
        gap: var(--fb-space-3);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .structure-status:empty { display: none; }

    .structure-tree, .structure-tree ul { margin: 0; padding: 0; list-style: none; }

    .structure-tree { display: grid; gap: var(--fb-space-0); }

    .structure-tree .row {
        display: flex;
        gap: var(--fb-space-2);
        align-items: center;
        inline-size: 100%;
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-1) var(--fb-space-2);
        padding-inline-start: calc(var(--fb-space-2) + var(--depth) * var(--fb-space-4));
        border: 0;
        border-radius: var(--fb-radius-sm);
        background: none;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
    }

    .structure-tree .row svg { flex: none; inline-size: var(--fb-space-4); block-size: var(--fb-space-4); color: var(--fb-text-muted); }

    .structure-tree .row-label { flex: 1; min-inline-size: 0; overflow-wrap: anywhere; }

    .structure-tree .row.area {
        color: var(--fb-text-muted);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        letter-spacing: var(--fb-tracking-caps);
        text-transform: uppercase;
    }

    .structure-tree .row.area svg { opacity: 0; }

    .structure-tree .row.area:is(:hover, :focus-visible) svg { opacity: 1; }

    .structure-tree .row.block { font-weight: var(--fb-weight-semibold); cursor: grab; }

    .structure-tree .row.missing { color: var(--fb-danger-text); }

    .structure-tree .row.hidden-block .row-label { opacity: 0.55; }

    .structure-tree .row-note { flex: none; color: var(--fb-text-muted); font-size: var(--fb-text-xs); font-weight: var(--fb-weight-regular); }

    .structure-tree .row:hover { background: var(--fb-surface-2); }

    .structure-tree .row.current { background: var(--fb-accent-soft); color: var(--fb-text); }

    .structure-tree .row.current svg { color: var(--fb-accent); }

    .structure-tree .row:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: calc(-1 * var(--fb-size-focus)); }
`,rr=`[data-fb-block]`,ir=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}get arranging(){return this.bar.arranging??null}async show(e=`title`,t=null){if(!this.arranging||!this.bar.config?.page||(this.bar.design?.hide(),this.bar.pagePanel?.hide(),this.bar.navigationPanel?.hide(),this.bar.comments?.hide(),this.bar.outline?.hide(),this.bar.structure?.hide(),this.arranging.panel&&this.arranging.closePanel(),this.state={loading:!0,query:``,group:null,choices:[],groups:[],message:``},this.bar.requestUpdate(),await this.arranging.describe(),!this.state))return;let n=this.arranging.areasOnPage(),r=(this.arranging.blocks??[]).filter(e=>e.offered!==!1&&n.some(t=>this.arranging.fitsArea({name:e.name,widget:e.widget,element:null},t))),i=this.arranging.groupsOf(r),a=i.some(e=>e.name===t?.group)?t.group:i.find(e=>e.name===`#site`||!e.lead)?.name??null;this.state={...this.state,loading:!1,choices:r,groups:i,group:a,query:t?.query??``},this.bar.requestUpdate(),await this.bar.updateComplete,e===`title`&&this.bar.renderRoot.querySelector(`#fb-elements-title`)?.focus()}hide(){this.state=null,this.bar.requestUpdate()}async close(){this.hide(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`[data-fb-more]`)?.focus()}moving(e){return{name:e.name,widget:e.widget===!0,element:null}}startDrag(e,t){this.bar.drag?.start(e,{label:t.title,places:()=>this.arranging.dropPlaces(this.moving(t)),drop:e=>this.insert(t,e)})}insertByClick(e){let t=this.arranging,n=t.block,r=t.areasOnPage(),i=this.moving(e),a=null;if(n?.isConnected){let o=n.parentElement?.closest(rr)??null,s=r.find(e=>e.parent===o&&e.area===n.dataset.fbArea);if(a=s&&t.fitsArea(i,s)?s:null,a)return this.insert(e,{parent:o?.dataset.fbBlock??null,area:a.area,after:n.dataset.fbBlock})}return a=r.find(e=>t.fitsArea(i,e))??null,a?this.insert(e,{parent:a.parent?.dataset.fbBlock??null,area:a.area,after:a.blocks.at(-1)?.dataset.fbBlock??null}):(this.state={...this.state,message:this.labels.elementsNowhere},this.bar.requestUpdate(),null)}insert(e,t){return this.arranging.change(`page.add-block`,{name:e.name,parent:t.parent,area:t.area,after:t.after},e=>e.block)}pickGroup(e){this.state={...this.state,group:e,query:``},this.bar.requestUpdate()}view(){let e=this.state;if(!e)return k;let t=this.labels,n=e.query.trim().toLowerCase(),r=e.groups,i=e=>r.find(t=>!t.lead&&t.blocks.includes(e))?.title??``,a=e=>[e.title,e.description,...e.keywords??[],i(e)].some(e=>e.toLowerCase().includes(n)),o=e.choices;n===``?r.length>0&&(o=r.find(t=>t.name===e.group)?.blocks??[]):o=o.filter(a);let s=n===``?r.find(t=>t.name===e.group):null,c=this.arranging?.busy===!0;return E`<section class="panel elements-panel" role="region" aria-labelledby="fb-elements-title"
            @keydown=${e=>{e.key===`Escape`&&(e.preventDefault(),this.close())}}>
            <header>
                <h2 id="fb-elements-title" tabindex="-1">${t.elements}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <div class="elements-body" aria-busy=${e.loading?`true`:`false`}>
                <p class="hint">${t.elementsHint}</p>
                <p class="hint elements-message" role="status">${e.message}</p>
                ${e.loading?E`<p class="hint">${t.loading}</p>`:k}
                ${!e.loading&&e.choices.length===0?E`<p class="hint">${t.elementsNone}</p>`:k}
                ${e.choices.length>0?E`
                    <label class="elements-search">${t.search}
                        <input type="search" .value=${e.query} autocomplete="off"
                            @input=${e=>{this.state={...this.state,query:e.target.value},this.bar.requestUpdate()}}></label>
                    ${r.length>0?E`<ul class="elements-groups" aria-label=${t.blockGroups}>
                        ${r.map(e=>E`<li class=${e.lead?`lead`:k}><button type="button" aria-pressed=${String(e===s)} @click=${()=>this.pickGroup(e.name)}>
                            <span>${e.title}</span><span class="count">${e.blocks.length}</span></button></li>`)}
                    </ul>`:k}
                    <ul class="picker-cards elements-cards" aria-label=${s?.title??t.elements}>
                        ${o.map(e=>E`<li><button type="button" ?disabled=${c} title=${e.description||e.title}
                            @pointerdown=${t=>this.startDrag(t,e)} @click=${()=>this.insertByClick(e)}>
                            ${kt(e.preview,e.group)}
                            <span>${e.title}</span></button></li>`)}
                        ${o.length===0?E`<li class="hint">${t.noBlocks}</li>`:k}
                    </ul>`:k}
            </div>
        </section>`}},ar=d`
    .panel.elements-panel .elements-body {
        display: grid;
        align-content: start;
        gap: var(--fb-space-3);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .elements-message:empty { display: none; }

    .elements-search { display: grid; gap: var(--fb-space-1); font-weight: var(--fb-weight-semibold); }

    .elements-search input {
        inline-size: 100%;
        min-block-size: var(--fb-size-control);
        padding: var(--fb-space-1) var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
    }

    .elements-search input:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }

    .elements-groups {
        display: flex;
        flex-wrap: wrap;
        gap: var(--fb-space-1);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .elements-groups button {
        display: flex;
        gap: var(--fb-space-1);
        align-items: baseline;
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-0) var(--fb-space-2);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-full, 999px);
        background: none;
        color: inherit;
        font: inherit;
        font-size: var(--fb-text-xs);
        cursor: pointer;
    }

    .elements-groups button[aria-pressed="true"] { border-color: var(--fb-accent); background: var(--fb-accent-soft); }

    .elements-groups button:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }

    .elements-groups .count { color: var(--fb-text-muted); }

    .elements-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }

    .elements-cards button { cursor: grab; touch-action: none; font-size: var(--fb-text-sm); }

    .elements-cards button:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }
`,or=`#fb-preview-`,sr=[`desktop`,`tablet`,`phone`],cr=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}get framed(){return window.parent!==window}get available(){return!this.framed&&!!this.bar.config?.page}widthOf(e){return e===`desktop`?null:this.bar.config?.screens?.[e]??null}start(){let e=location.hash.startsWith(or)?location.hash.slice(12):null;e&&sr.includes(e)&&this.available&&this.show(e)}show(e=`tablet`){if(!this.available)return;let t=this.state===null;this.state={screen:e,url:this.state?.url??location.pathname+location.search},history.replaceState(null,``,location.pathname+location.search+or+e),t&&(document.documentElement.style.setProperty(`overflow`,`hidden`),this.bar.menu=!1),this.bar.requestUpdate(),this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(`.preview-screens [aria-pressed="true"]`)?.focus())}leave(){let e=this.bar.renderRoot.querySelector(`.preview-frame`),t=location.pathname+location.search;try{let n=e?.contentWindow?.location;n&&n.origin===location.origin&&(t=n.pathname+n.search)}catch{}this.state=null,document.documentElement.style.removeProperty(`overflow`),history.replaceState(null,``,location.pathname+location.search),location.replace(t)}key(e){e.key===`Escape`&&(e.preventDefault(),this.leave())}view(){let e=this.state;if(!e)return k;let t=this.labels,n=this.widthOf(e.screen),r={desktop:t.previewDesktop,tablet:t.previewTablet,phone:t.previewPhone};return E`<div class="preview-shell" role="dialog" aria-modal="true" aria-label=${t.preview} @keydown=${e=>this.key(e)}>
            <div class="preview-bar" role="region" aria-label=${t.preview}>
                <span class="preview-title">${F(`devices`)}${t.preview}</span>
                <div class="preview-screens" role="group" aria-label=${t.preview}>
                    ${sr.map(n=>E`<button type="button" aria-pressed=${n===e.screen?`true`:`false`}
                        title=${this.widthOf(n)?t.previewWidth.replace(`%width%`,String(this.widthOf(n))):r[n]}
                        @click=${()=>this.show(n)}>${r[n]}</button>`)}
                </div>
                <span class="preview-width" role="status">${n?t.previewWidth.replace(`%width%`,String(n)):k}</span>
                <button type="button" class="preview-leave" @click=${()=>this.leave()}>${F(`close`)}${t.previewLeave}</button>
            </div>
            <div class="preview-stage" data-screen=${e.screen}>
                <iframe class="preview-frame" title=${t.previewFrame} src=${e.url} style=${n?`inline-size: ${n}px`:k}></iframe>
            </div>
        </div>`}},lr=d`
    .preview-shell {
        position: fixed;
        inset: 0;
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        pointer-events: auto;
        background: var(--fb-bg);
        color: var(--fb-text);
    }

    .preview-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--fb-space-3);
        padding: var(--fb-space-2) var(--fb-space-4);
        background: var(--fb-surface);
        border-block-end: var(--fb-size-border) solid var(--fb-border);
        box-shadow: var(--fb-shadow-sm);
    }

    .preview-title {
        display: inline-flex;
        align-items: center;
        gap: var(--fb-space-2);
        font-weight: var(--fb-weight-semibold);
    }

    .preview-screens {
        display: inline-flex;
        margin-inline: auto;
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-full);
        overflow: hidden;
    }

    .preview-screens button, .preview-leave {
        display: inline-flex;
        align-items: center;
        gap: var(--fb-space-1);
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-0) var(--fb-space-3);
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }

    .preview-screens button + button { border-inline-start: var(--fb-size-border) solid var(--fb-border); }

    .preview-screens button[aria-pressed="true"] { background: var(--fb-accent); color: var(--fb-on-accent); }

    .preview-screens button:focus-visible, .preview-leave:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: calc(-1 * var(--fb-size-focus)); }

    .preview-width { color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

    .preview-leave { border: var(--fb-size-border) solid var(--fb-border); border-radius: var(--fb-radius-md); }

    .preview-leave:hover { background: var(--fb-surface-2); }

    .preview-stage {
        display: grid;
        justify-items: center;
        align-items: stretch;
        padding: var(--fb-space-4);
        overflow: auto;
    }

    .preview-stage[data-screen="desktop"] { padding: 0; }

    .preview-frame {
        inline-size: 100%;
        max-inline-size: 100%;
        block-size: 100%;
        border: 0;
        background: var(--fb-surface);
    }

    .preview-stage:not([data-screen="desktop"]) .preview-frame {
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-lg);
        box-shadow: var(--fb-shadow-lg);
    }
`,ur={target:[`target`],url:[`url`],anchor:[`anchor`,`target`],phone:[`phone`],email:[`email`],heading:[],pages:[`target`,`depth`]},dr=Object.keys(ur),fr=[`target`,`url`,`anchor`];function pr(e){return e?.draft??e?.published??{}}function Z(e){return JSON.parse(JSON.stringify(e??[]))}function Q(e,t){let n=e;for(let e of t.slice(0,-1))n=n[e].children??=[];return[n,t.at(-1)]}function mr(e,t){let[n,r]=Q(e,t);return n[r]??null}function hr(e){return 1+Math.max(0,...(e.children??[]).map(hr))}var gr=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}get config(){return this.bar.config.navigations??null}get language(){return this.bar.config.language}get available(){return!!(this.bar.config.editing&&this.bar.config.marking&&this.config?.list?.length)}definition(e){return this.config?.list.find(t=>t.name===e)??null}title(e){return this.definition(e)?.title??e}async show(e=null,t=null){this.bar.arranging?.closePanel?.(),this.bar.design?.hide(),this.bar.comments?.hide(),this.bar.outline?.hide(),this.bar.structure?.hide(),this.bar.elements?.hide(),this.bar.pagePanel?.hide();let n=this.definition(e??this.state?.name)?.name??this.config.list[0].name;this.state={name:n,loading:!0,details:null,form:null,busy:!1,error:null},this.bar.requestUpdate(),this.bar.loadPages();let r=null;try{let e=await fetch(`${this.bar.config.queries}navigation.show?name=${encodeURIComponent(n)}`,{headers:{Accept:`application/json`},credentials:`same-origin`});r=e.ok?await e.json():null}catch{r=null}this.state&&this.state.name===n&&(this.update({loading:!1,details:r?.data??null}),await this.bar.updateComplete,this.focus(t))}focus(e){let t=this.bar.renderRoot,n=null;if(e?.path){let r=t.querySelector(`.nav-panel li[data-path="${e.path.join(`.`)}"]`),i=r?.querySelector(`:scope > .nav-row [data-action="${e.action}"]`);n=i&&!i.disabled?i:r?.querySelector(`:scope > .nav-row [data-action="edit"]`)}else e===`add`?n=t.querySelector(`.nav-panel [data-nav-add]`):e===`name`&&(n=t.querySelector(`#fb-navigation-name`));(n??t.querySelector(`#fb-navigation-heading`))?.focus()}async close(){this.hide(),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`[data-fb-more]`)?.focus()}hide(){this.state&&(this.state=null,this.bar.requestUpdate())}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}get own(){let e=pr(this.state?.details);return Array.isArray(e[this.language])?e[this.language]:null}get source(){let e=pr(this.state?.details);return(this.config.chain??[]).find(t=>t!==this.language&&Array.isArray(e[t])&&e[t].length>0)??null}async save(e,t){this.update({busy:!0,error:null}),this.bar.saving++,this.bar.message={tone:`info`,text:this.labels.saving};let n=await this.bar.action(`navigation.update`,{name:this.state.name,items:{[this.language]:e}}),r=n?await n.json().catch(()=>null):null;if(this.bar.saving--,!n?.ok){let e=(Array.isArray(r?.errors)?r.errors[0]?.message:null)??r?.detail??this.labels.failed;return this.bar.message={tone:`danger`,text:e,reload:n?.status===409},this.state&&this.update({busy:!1,error:e}),!1}return this.bar.message={tone:`info`,text:this.labels.saved},this.bar.saved(),await this.reopen(t),!0}async reopen(e){let t=this.state.name;await(await this.bar.refresh())?.navigationPanel?.show(t,e)}async copyFrom(e){this.update({busy:!0});let t=await this.bar.action(`navigation.copy`,{name:this.state.name,from:e,to:this.language});t?.ok?(this.bar.saved(),await this.reopen(`add`)):(this.update({busy:!1}),this.bar.fail(t))}move(e,t){let n=Z(this.own),[r,i]=Q(n,e),[a]=r.splice(i,1);r.splice(i+t,0,a),this.save(n,{path:[...e.slice(0,-1),i+t],action:t<0?`up`:`down`})}indent(e){let t=Z(this.own),[n,r]=Q(t,e),[i]=n.splice(r,1),a=n[r-1];a.children=[...a.children??[],i],this.save(t,{path:[...e.slice(0,-1),r-1,a.children.length-1],action:`indent`})}outdent(e){let t=Z(this.own),[n,r]=Q(t,e),[i]=n.splice(r,1),a=e.slice(0,-1),[o,s]=Q(t,a),c=o[s];c.children?.length===0&&delete c.children,o.splice(s+1,0,i),this.save(t,{path:[...a.slice(0,-1),s+1],action:`outdent`})}remove(e){let t=Z(this.own),[n,r]=Q(t,e);n.splice(r,1);let i=n.length===0?null:[...e.slice(0,-1),Math.min(r,n.length-1)];this.save(t,i?{path:i,action:`edit`}:`add`)}edit(e=null){let t=e?mr(this.own??[],e):null,n=t?Z(t):{type:`target`,target:this.bar.config.page?.id?`page:${this.bar.config.page.id}`:``};delete n.children,this.update({form:{path:e,values:n,error:null}}),this.bar.updateComplete.then(()=>this.bar.renderRoot.querySelector(`#fb-navigation-type`)?.focus())}cancel(){let e=this.state.form?.path;this.update({form:null}),this.bar.updateComplete.then(()=>this.focus(e?{path:e,action:`edit`}:`add`))}setValue(e,t){this.update({form:{...this.state.form,values:{...this.state.form.values,[e]:t}}})}setOption(e,t){let n={...this.state.form.values.options??{},[e]:t};this.setValue(`options`,n)}itemOf(e){let t=e.type,n={type:t};e.id&&(n.id=e.id);for(let r of ur[t]){let t=r===`depth`?Number(e.depth||1):String(e[r]??``).trim();t!==``&&(n[r]=t)}let r=String(e.label??``).trim();r!==``&&(n.label=r),fr.includes(t)&&e.newWindow&&(n.newWindow=!0);let i=Object.fromEntries(Object.entries(e.options??{}).filter(([,e])=>e!==``&&e!=null));return Object.keys(i).length>0&&(n.options=i),n}apply(){let e=this.state.form,t=Z(this.own??[]),n=this.itemOf(e.values),r=e.path;if(r){let[e,i]=Q(t,r),a=e[i].children;e[i]=a&&n.type!==`pages`?{...n,children:a}:n}else t.push(n),r=[t.length-1];this.save(t,{path:r,action:`edit`}).then(e=>{!e&&this.state?.form&&this.update({form:{...this.state.form,error:this.state.error}})})}describe(e){let t=this.labels,n=(e.target?this.bar.pages?.find(t=>`page:${t.id}`===e.target):null)?.title??(this.bar.pages?t.navMissingPage:`…`),r=t.navKinds[e.type]??e.type;return e.type===`pages`?{text:t.navSubpagesOf.replace(`{page}`,n),kind:r}:{text:e.label??(e.type===`phone`?e.phone:e.type===`email`?e.email:e.type===`url`?e.url:n)??``,kind:e.type===`anchor`?`${r} #${e.anchor??``}`:r}}menuEntry(){return this.available?E`<button type="button" role="menuitem" @click=${()=>this.bar.choose(()=>this.show())}>${F(`navigation`)}${this.labels.navigations}</button>`:k}view(){let e=this.state;if(!e)return k;let t=this.labels,n=this.definition(e.name),r;return r=e.loading?E`<p class="hint">${t.loading}</p>`:e.details?e.form?this.form(n):this.tree(n):E`<p class="hint">${t.failed}</p>`,E`<section class="panel nav-panel" role="region" aria-labelledby="fb-navigation-heading"
            @keydown=${t=>{t.key===`Escape`&&!t.defaultPrevented&&(t.preventDefault(),e.form?this.cancel():this.close())}}>
            <header>
                <h2 id="fb-navigation-heading" tabindex="-1">${n?.title??t.navigations}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <div class="page-body">
                ${this.config.list.length>1&&!e.form?E`<div class="page-field">
                    <label for="fb-navigation-name">${t.navigations}</label>
                    <select id="fb-navigation-name" ?disabled=${e.busy} @change=${e=>this.show(e.target.value,`name`)}>
                        ${this.config.list.map(t=>E`<option value=${t.name} ?selected=${t.name===e.name}>${t.title}</option>`)}
                    </select>
                </div>`:k}
                ${r}
            </div>
        </section>`}tree(e){let t=this.labels,n=this.state,r=this.own,i=r===null?this.source:null,a=this.config.languages??{},o=a[this.language]??this.language,s=r??(i?pr(n.details)[i]:[]);return E`
            ${i?E`<div class="nav-fallback">
                <p class="hint">${t.navFallback.replace(`{language}`,o).replace(`{source}`,a[i]??i)}</p>
                <button type="button" ?disabled=${n.busy} @click=${()=>this.copyFrom(i)}>${F(`copy`)}${t.navCopy.replace(`{language}`,o)}</button>
            </div>`:k}
            ${s.length===0?E`<p class="hint">${t.navEmpty}</p>`:E`<ol class="nav-items" aria-label=${t.navItems} lang=${i??this.language}>${this.rows(s,[],e,i===null)}</ol>`}
            ${i?k:E`<button type="button" class="nav-add" data-nav-add ?disabled=${n.busy} @click=${()=>this.edit()}>${F(`plus`)}${t.navAdd}</button>`}
            <p class="hint">${t.navDraftNote}</p>
            <a class="all" href=${`${this.config.screen}/${encodeURIComponent(n.name)}?language=${encodeURIComponent(this.language)}`}>${F(`external`)}${t.navBackend}</a>`}rows(e,t,n,r){let i=this.labels,a=n?.depth??1,o=this.state.busy;return e.map((s,c)=>{let l=[...t,c],{text:u,kind:d}=this.describe(s),f=t.length,p=e[c-1],m=p&&p.type!==`pages`&&f+1+hr(s)<=a,h=(e,t,n,r,i)=>E`<button type="button" data-action=${e} aria-label=${n.replace(`{item}`,u)}
                title=${n.replace(`{item}`,u)} ?disabled=${o||!r} @click=${i}>${F(t)}</button>`;return E`<li data-path=${l.join(`.`)}>
                <div class="nav-row">
                    ${r?E`<span class="nav-label"><button type="button" data-action="edit" aria-label=${i.navEditItem.replace(`{item}`,u)} ?disabled=${o}
                            @click=${()=>this.edit(l)}>${u}</button><small>${d}</small></span>
                            <span class="nav-buttons">
                                ${h(`up`,`up`,i.navUp,c>0,()=>this.move(l,-1))}
                                ${h(`down`,`down`,i.navDown,c<e.length-1,()=>this.move(l,1))}
                                ${a>1?h(`outdent`,`left`,i.navOutdent,f>0,()=>this.outdent(l)):k}
                                ${a>1?h(`indent`,`right`,i.navIndent,m,()=>this.indent(l)):k}
                                ${h(`remove`,`trash`,i.navRemove,!0,()=>this.remove(l))}
                            </span>`:E`<span class="nav-label"><span>${u}</span><small>${d}</small></span>`}
                </div>
                ${s.children?.length?E`<ol>${this.rows(s.children,l,n,r)}</ol>`:k}
            </li>`})}form(e){let t=this.labels,n=this.state,r=n.form,i=r.values,a=i.type,o=this.bar.pages??[],s=(e,t,{kind:n=`text`,hint:r=null,dir:a=null,required:o=!1}={})=>{let s=`fb-navigation-${e}`;return E`<div class="page-field">
                <label for=${s}>${t}</label>
                <input type=${n} id=${s} .value=${String(i[e]??(n===`number`?1:``))} ?required=${o}
                    min=${n===`number`?1:k} max=${n===`number`?5:k} dir=${a??k}
                    aria-describedby=${r?`${s}-hint`:k} @input=${t=>this.setValue(e,t.target.value)}>
                ${r?E`<p class="hint" id=${`${s}-hint`}>${r}</p>`:k}
            </div>`},c=i.target?o.find(e=>`page:${e.id}`===i.target):null,l=a===`target`?c?.title??``:a===`phone`?i.phone??``:a===`email`?i.email??``:``,u=this.config.languages??{};return E`<form class="nav-form" novalidate @submit=${e=>{e.preventDefault(),this.apply()}}>
            <h3>${(r.path?t.navItemIn:t.navNewItemIn).replace(`{language}`,u[this.language]??this.language)}</h3>
            <div class="page-field">
                <label for="fb-navigation-type">${t.navKind}</label>
                <select id="fb-navigation-type" @change=${e=>this.setValue(`type`,e.target.value)}>
                    ${dr.map(e=>E`<option value=${e} ?selected=${e===a}>${t.navKindChoices[e]}</option>`)}
                </select>
            </div>
            ${ur[a].includes(`target`)?E`<div class="page-field">
                <label for="fb-navigation-target">${t.navPage}</label>
                <select id="fb-navigation-target" @change=${e=>this.setValue(`target`,e.target.value)}>
                    ${i.target&&!c?E`<option value=${i.target} selected>${this.bar.pages?t.navMissingPage:`…`}</option>`:k}
                    ${a===`anchor`?E`<option value="" ?selected=${!i.target}>${t.navThisPage}</option>`:k}
                    ${o.map(e=>E`<option value=${`page:${e.id}`} ?selected=${i.target===`page:${e.id}`}>${e.title} (${e.path})</option>`)}
                </select>
            </div>`:k}
            ${a===`url`?s(`url`,t.navAddress,{kind:`url`,dir:`ltr`,required:!0}):k}
            ${a===`anchor`?s(`anchor`,t.navAnchor,{hint:t.navAnchorHint,required:!0}):k}
            ${a===`phone`?s(`phone`,t.navPhone,{kind:`tel`,dir:`ltr`,required:!0}):k}
            ${a===`email`?s(`email`,t.navEmail,{kind:`email`,dir:`ltr`,required:!0}):k}
            ${a===`pages`?s(`depth`,t.navLevels,{kind:`number`,hint:t.navLevelsHint}):k}
            ${a===`pages`?k:E`<div class="page-field">
                <label for="fb-navigation-label">${t.navText}</label>
                <input type="text" id="fb-navigation-label" .value=${i.label??``} placeholder=${l||k} lang=${this.language}
                    aria-describedby="fb-navigation-label-hint" @input=${e=>this.setValue(`label`,e.target.value)}>
                <p class="hint" id="fb-navigation-label-hint">${t.navTextHint}</p>
            </div>`}
            ${fr.includes(a)?E`<label class="check"><input type="checkbox" .checked=${!!i.newWindow}
                @change=${e=>this.setValue(`newWindow`,e.target.checked)}>${t.newWindow}</label>`:k}
            ${(e?.options??[]).map(e=>this.option(e,i.options?.[e.name]))}
            ${r.error?E`<p class="error" role="alert">${F(`warning`)}<span>${r.error}</span></p>`:k}
            <div class="page-actions">
                <button type="button" ?disabled=${n.busy} @click=${()=>this.cancel()}>${t.cancel}</button>
                <button type="submit" class="primary" ?disabled=${n.busy}>${t.apply}</button>
            </div>
        </form>`}option(e,t){let n=`fb-navigation-option-${e.name}`;if(e.type===`boolean`)return E`<label class="check"><input type="checkbox" id=${n} .checked=${t===!0}
                @change=${t=>this.setOption(e.name,t.target.checked?!0:null)}>${e.label}</label>`;let r=e.type===`choice`?E`<select id=${n} @change=${t=>this.setOption(e.name,t.target.value)}>
                <option value="" ?selected=${t==null}>${this.labels.navDefault}</option>
                ${e.choices.map(e=>E`<option value=${e.value} ?selected=${String(t)===e.value}>${e.label}</option>`)}
            </select>`:E`<input type=${e.type===`number`?`number`:`text`} id=${n} .value=${t==null?``:String(t)}
                @input=${t=>this.setOption(e.name,e.type===`number`&&t.target.value!==``?Number(t.target.value):t.target.value)}>`;return E`<div class="page-field"><label for=${n}>${e.label}</label>${r}</div>`}},_r=d`
    .panel .nav-items, .panel .nav-items ol { display: grid; gap: var(--fb-space-1); margin: 0; padding: 0; list-style: none; }

    .panel .nav-items ol { margin-block-start: var(--fb-space-1); padding-inline-start: var(--fb-space-5); border-inline-start: var(--fb-size-border) solid var(--fb-border); }

    .panel .nav-row { display: flex; align-items: center; gap: var(--fb-space-1); }

    .panel .nav-label { display: grid; flex: 1; min-inline-size: 0; justify-items: start; }

    .panel .nav-label > :is(button, span) {
        display: block;
        max-inline-size: 100%;
        padding: 0;
        overflow: hidden;
        border: 0;
        background: none;
        font-weight: var(--fb-weight-semibold);
        text-align: start;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .panel .nav-label > button:hover { text-decoration: underline; }

    .panel .nav-label small { color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

    .panel .nav-buttons { display: flex; flex: none; }

    .panel .nav-buttons button { padding: var(--fb-space-1); border-color: transparent; }

    .panel .nav-buttons button:disabled { opacity: 0.35; }

    .panel .nav-add { justify-self: start; }

    .panel .nav-fallback { display: grid; gap: var(--fb-space-2); justify-items: start; }

    .panel .nav-form { display: grid; gap: var(--fb-space-4); padding: 0; overflow: visible; }

    .panel .nav-form h3 { margin: 0; }

    .panel .nav-form .error { display: flex; gap: var(--fb-space-2); margin: 0; color: var(--fb-danger-text); font-size: var(--fb-text-sm); }
`,vr=`#fb-page`,yr=[`title`,`slug`,`seoTitle`,`description`];function $(e){return e?.draft??e?.published??null}var br=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}get settings(){return this.bar.config.page?.settings??null}get language(){return this.bar.config.language}get available(){return!!(this.bar.config.editing&&this.settings)}async show(e={},t=`title`){this.bar.arranging?.closePanel?.(),this.bar.design?.hide(),this.bar.comments?.hide(),this.bar.outline?.hide(),this.bar.structure?.hide(),this.bar.elements?.hide(),this.bar.navigationPanel?.hide(),this.state={loading:!0,details:null,values:null,errors:e,busy:!1},this.bar.requestUpdate();let n=null;try{let e=await fetch(`${this.bar.config.queries}page.show?id=${encodeURIComponent(this.bar.config.page.id)}`,{headers:{Accept:`application/json`},credentials:`same-origin`});n=e.ok?await e.json():null}catch{n=null}if(!this.state)return;let r=n?.data??null,i=$(r)?.translations?.[this.language]??null;this.update({loading:!1,details:r,values:i?Object.fromEntries(yr.map(e=>[e,i[e]??``])):null}),await this.bar.updateComplete;let a=Object.keys(this.state?.errors??{})[0];(a?this.bar.renderRoot.querySelector(`#fb-page-${a}`):this.bar.renderRoot.querySelector(`#fb-page-${t}`))?.focus()}async close(){this.hide(),await this.bar.updateComplete;let e=this.bar.renderRoot.querySelector(`[data-fb-page]`);(e?.getClientRects().length?e:this.bar.renderRoot.querySelector(`[data-fb-more]`))?.focus()}hide(){this.state&&(this.state=null,this.bar.requestUpdate())}async snippet(){let e=this.state;this.update({snippet:!0,snippetError:null,snippetDone:!1}),await this.bar.editing?.flushAll();let t=await Yt(this.bar,`ai.page-snippet`,{id:this.bar.config.page.id,language:this.language});this.state?.details===e.details&&this.update(t.ok?{snippet:!1,snippetDone:!0,values:{...this.state.values,seoTitle:t.data.title,description:t.data.description}}:{snippet:!1,snippetError:t.error})}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}async save(e){this.update({busy:!0,errors:{}}),this.bar.saving++,this.bar.message={tone:`info`,text:this.labels.saving};let t=await this.bar.action(`page.update`,{id:this.bar.config.page.id,...e}),n=t?await t.json().catch(()=>null):null;if(this.bar.saving--,t?.ok)return this.bar.message={tone:`info`,text:this.labels.saved},this.bar.saved(),n?.data??null;let r={},i=[];for(let e of Array.isArray(n?.errors)?n.errors:[]){let t=String(e.pointer??``).match(/^\/translations\/[^/]+\/([a-zA-Z]+)$/);t&&yr.includes(t[1])?r[t[1]]??=e.message:i.push(e.message)}let a=i[0]??n?.detail??this.labels.failed;if(this.bar.message={tone:`danger`,text:a,reload:t?.status===409},this.state){this.update({busy:!1,errors:r}),await this.bar.updateComplete;let e=Object.keys(r)[0];this.bar.renderRoot.querySelector(e?`#fb-page-${e}`:`#fb-page-title`)?.focus()}return null}async saveGeneral(){let e=this.state.values,t=$(this.state.details)?.translations?.[this.language]??{},n=Object.fromEntries(yr.filter(e=>!(e===`slug`&&this.settings.start)).filter(n=>(e[n]??``)!==(t[n]??``)).map(t=>[t,e[t]]));if(Object.keys(n).length===0){this.bar.message={tone:`info`,text:this.labels.saved},this.bar.saved();return}let r=await this.save({translations:{[this.language]:n}});if(!r)return;let i=$(r)?.translations?.[this.language]?.slug??``,a=this.settings.languages.find(e=>e.code===this.language)?.base;`slug`in n&&i!==(t.slug??``)&&a?location.assign(a+i+vr):await this.reopen()}async reopen(e=`title`){await(await this.bar.refresh())?.pagePanel?.show({},e)}async addVersion(e){let t=$(this.state.details),n=t?.translations?.[this.settings.default]?.title??t?.translations?.[this.language]?.title??``,r=await this.save({translations:{[e.code]:{title:n}}});if(!r)return;let i=$(r)?.translations?.[e.code]?.slug??``;e.base?location.assign((this.settings.start?e.base:e.base+i)+vr):await this.reopen()}async saveVisibility(e,t){await this.save({[e]:t})&&await this.reopen(e)}button(){if(!this.available)return k;let e=this.labels;return E`<button type="button" data-fb-page aria-expanded=${this.state?`true`:`false`} title=${e.pageTitle}
            @click=${()=>this.state?this.close():this.show()}>${F(`file`)}<span class="button-text">${e.page}</span></button>`}view(){let e=this.state;if(!e)return k;let t=this.labels,n;return n=e.loading?E`<p class="hint">${t.loading}</p>`:e.details?E`${this.general()}${this.languages()}${this.visibility()}
                <a class="all" href=${this.bar.config.page.backend}>${F(`external`)}${t.pageAllSettings}</a>`:E`<p class="hint">${t.failed}</p>`,E`<section class="panel page-panel" role="region" aria-labelledby="fb-page-title-heading"
            @keydown=${e=>{e.key===`Escape`&&(e.preventDefault(),this.close())}}>
            <header>
                <h2 id="fb-page-title-heading" tabindex="-1">${t.pageTitle}</h2>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.close()}>${F(`close`)}</button>
            </header>
            <div class="page-body">${n}</div>
        </section>`}field(e,t,{hint:n=null,prefix:r=null,multiline:i=!1,placeholder:a=``,maxlength:o=null,lang:s=null,dir:c=null}={}){let l=this.state,u=`fb-page-${e}`,d=l.errors[e]??null,f=[n?`${u}-hint`:null,d?`${u}-error`:null].filter(Boolean).join(` `)||k,p=t=>this.update({values:{...l.values,[e]:t.target.value}}),m=!this.settings.editable||l.busy,h=i?E`<textarea id=${u} rows="3" .value=${l.values[e]??``} ?disabled=${m} maxlength=${o??k}
                lang=${s??k} dir=${c??k} aria-invalid=${d?`true`:k} aria-describedby=${f} @input=${p}></textarea>`:E`<input type="text" id=${u} .value=${l.values[e]??``} ?disabled=${m} maxlength=${o??k}
                placeholder=${a||k} lang=${s??k} dir=${c??k}
                aria-invalid=${d?`true`:k} aria-describedby=${f} @input=${p}>`;return E`<div class="page-field">
            <label for=${u}>${t}</label>
            ${r?E`<div class="prefixed"><span class="prefix" dir="ltr">${r}</span>${h}</div>`:h}
            ${d?E`<p class="error" id=${`${u}-error`}>${F(`warning`)}<span>${d}</span></p>`:k}
            ${n?E`<p class="hint" id=${`${u}-hint`}>${n}</p>`:k}
        </div>`}general(){let e=this.labels,t=this.settings,n=t.languages.find(e=>e.code===this.language);if(!this.state.values)return k;let r=n?.code??null,i=n?.direction??null,a=this.state.values.title??``,o=n?.site??t.site,s=t.start?o:o?`${a} – ${o}`:a;return E`<form @submit=${e=>{e.preventDefault(),this.saveGeneral()}} novalidate>
            <fieldset>
                <legend>${e.pageGeneral}</legend>
                ${t.editable?k:E`<p class="hint">${e.pageReadOnly}</p>`}
                ${this.field(`title`,e.pageName,{lang:r,dir:i})}
                ${t.start?E`<div class="page-field"><span class="label">${e.pageAddress}</span>
                        <p class="prefix static" dir="ltr">${n?.prefix??``}</p><p class="hint">${e.pageStartAddress}</p></div>`:this.field(`slug`,e.pageAddress,{hint:e.pageAddressHint,prefix:n?.prefix,dir:`ltr`})}
                ${this.field(`seoTitle`,e.pageSeoTitle,{hint:e.pageSeoTitleHint,placeholder:s,maxlength:120,lang:r,dir:i})}
                ${this.field(`description`,e.pageDescription,{hint:e.pageDescriptionHint,multiline:!0,maxlength:300,lang:r,dir:i})}
                ${t.editable&&this.bar.config.ai?E`<div class="page-ai">
                    <button type="button" ?disabled=${this.state.busy||this.state.snippet} @click=${()=>this.snippet()}>${F(`sparkles`)}${e.aiSnippet}</button>
                    <p class="hint" role="status">${this.state.snippet?e.aiWriting:this.state.snippetDone?e.aiSnippetDone:``}</p>
                    ${this.state.snippetError?E`<p class="error" role="alert">${F(`warning`)}<span>${this.state.snippetError}</span></p>`:k}
                </div>`:k}
            </fieldset>
            ${t.editable?E`<div class="page-actions">
                <button type="submit" class="primary" ?disabled=${this.state.busy}>${e.pageSave}</button>
                <p class="hint">${e.pageDraftNote}</p>
            </div>`:k}
        </form>`}languages(){let e=this.labels,t=this.settings;return t.languages.length<2?k:E`<section class="page-section" aria-labelledby="fb-page-languages">
            <h3 id="fb-page-languages">${e.pageLanguages}</h3>
            <ul class="page-languages">${t.languages.map(n=>{let r=k,i=e.pageAvailable;return n.code===this.language?i=e.pageThisLanguage:n.exists&&n.url?r=E`<a href=${n.url+vr}>${e.pageOpenVersion.replace(`{language}`,n.title)}</a>`:n.exists||(i=e.pageNoVersion,r=t.editable?E`<button type="button" ?disabled=${this.state.busy}
                    @click=${()=>this.addVersion(n)}>${F(`plus`)}${e.pageAddVersion.replace(`{language}`,n.title)}</button>`:k),E`<li data-language=${n.code}>
                <span class="language" lang=${n.code}>${n.title}</span>
                <span class="hint">${i}</span>
                ${r}
            </li>`})}</ul>
        </section>`}visibility(){let e=this.labels,t=this.settings,n=$(this.state.details),r=[[`none`,e.pageInclude],[`page`,e.pageLeaveOut],[`branch`,e.pageLeaveOutBranch]],i=(i,a,o,s)=>{let c=`fb-page-${i}`;return E`<div class="page-field">
                <label for=${c}>${a}</label>
                <select id=${c} ?disabled=${!t.editable||this.state.busy} aria-describedby=${`${c}-hint`}
                    @change=${e=>this.saveVisibility(i,e.target.value)}>
                    ${r.map(([e,t])=>E`<option value=${e} ?selected=${(n?.[i]??`none`)===e}>${t}</option>`)}
                </select>
                <p class="hint" id=${`${c}-hint`}>${o?e.pageInherited.replace(`{page}`,o):s}</p>
            </div>`};return E`<section class="page-section" aria-labelledby="fb-page-visibility">
            <h3 id="fb-page-visibility">${e.pageVisibility}</h3>
            ${i(`excludeFromSearchEngines`,e.pageSearchEngines,t.inherited.searchEngines,e.pageSearchEnginesHint)}
            ${i(`excludeFromSiteSearch`,e.pageSiteSearch,t.inherited.siteSearch,e.pageSiteSearchHint)}
        </section>`}},xr=d`
    .panel .page-body {
        display: grid;
        align-content: start;
        gap: var(--fb-space-6);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .panel .page-body form { padding: 0; overflow: visible; }

    .panel .page-field { display: grid; gap: var(--fb-space-1); }

    .panel .page-field > .label { font-weight: var(--fb-weight-semibold); }

    .panel .page-field .hint { line-height: var(--fb-leading-snug); }

    .panel .prefixed {
        display: flex;
        align-items: stretch;
        min-inline-size: 0;
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
    }

    .panel .prefixed:focus-within {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    .panel .prefixed input { flex: 1; min-inline-size: 0; padding-inline-start: var(--fb-space-0); border: 0; }

    .panel .prefixed input:focus-visible { outline: none; }

    .panel .prefix {
        display: flex;
        align-items: center;
        max-inline-size: 60%;
        padding-inline-start: var(--fb-space-3);
        overflow: hidden;
        color: var(--fb-text-muted);
        font-size: var(--fb-text-sm);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .panel .prefix.static { max-inline-size: none; margin: 0; padding: 0; }

    .panel [aria-invalid="true"], .panel .prefixed:has([aria-invalid="true"]) { border-color: var(--fb-danger); }

    .panel .page-ai { display: grid; justify-items: start; gap: var(--fb-space-1); }

    .panel :is(.page-field, .page-ai) .error {
        display: flex;
        gap: var(--fb-space-2);
        margin: 0;
        color: var(--fb-danger-text);
        font-size: var(--fb-text-sm);
        line-height: var(--fb-leading-snug);
    }

    .panel :is(.page-field, .page-ai) .error svg { flex: none; margin-block-start: var(--fb-space-0); }

    .panel .page-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--fb-space-3); }

    .panel .page-actions .hint { flex: 1; min-inline-size: calc(var(--fb-space-16) * 2); }

    .panel .page-section { display: grid; gap: var(--fb-space-3); }

    .panel .page-languages { display: grid; gap: var(--fb-space-3); margin: 0; padding: 0; list-style: none; }

    .panel .page-languages li { display: flex; flex-wrap: wrap; align-items: center; gap: var(--fb-space-1) var(--fb-space-3); }

    .panel .page-languages .language { font-weight: var(--fb-weight-semibold); }

    .panel .page-languages :is(a, button) { flex-basis: 100%; justify-content: flex-start; }

    .panel .page-languages button { justify-self: start; flex-basis: auto; border-color: var(--fb-border); }

    .panel .page-body a { color: var(--fb-accent-text); }

    .panel .page-body .all { display: inline-flex; align-items: center; gap: var(--fb-space-2); justify-self: start; }
`,Sr=`[data-fb-block]`;function Cr(e){return e.parentElement?.closest(Sr)??null}function wr(e){return e.split(`/`).filter(e=>e!==``).map(e=>e.replaceAll(`~1`,`/`).replaceAll(`~0`,`~`))}function Tr(e,t,n){let r=`[data-fb-field="${CSS.escape(t)}"]`;return[...(e??document).querySelectorAll(r)].find(t=>!t.hasAttribute(`data-fb-object`)&&t.hasAttribute(`data-fb-site`)===n&&(n||Cr(t)===e))??null}function Er(e){let t=wr(e),n=null;for(;t[0]===`areas`&&t.length>=3;){let[,e,r]=t;if(n=[...document.querySelectorAll(`${Sr}[data-fb-area="${CSS.escape(e)}"]`)].filter(e=>Cr(e)===n)[Number(r)]??null,!n)return{element:null,block:null,path:t.join(`/`)};t=t.slice(3)}if(t[0]!==`fields`||t.length<2)return{element:n,block:n,path:``};let r=t.slice(1).join(`/`);return{element:Tr(n,r,!1),block:n,path:r}}function Dr(e,t,n){return e.map(({pointer:e=``,message:r=``})=>{let i=e.match(/^\/ids\/(\d+)\/translations\/([^/]+)\/content(\/.*)?$/);if(i&&t&&t.publish[Number(i[1])]===t.id&&i[2]===n)return{...Er(i[3]??``),message:r};let a=e.match(/^\/ids\/(\d+)\/translations\/([^/]+)\/(title|slug|seoTitle|description)$/);if(a&&t&&t.publish[Number(a[1])]===t.id&&a[2]===n)return{element:null,block:null,path:``,panel:a[3],message:r};let o=e.match(/^\/languages\/([^/]+)\/(.+)$/);if(o&&o[1]===n){let e=wr(o[2]).join(`/`);return{element:Tr(null,e,!0),block:null,path:e,message:r}}return{element:null,block:null,path:``,message:r}})}var Or=`fb-edit-config`,kr=null;document.addEventListener(`pointermove`,e=>{kr={x:e.clientX,y:e.clientY}},{capture:!0,passive:!0});function Ar(e,t){return t!==null&&e.clientX===t.x&&e.clientY===t.y}function jr(e,t=null){let n=document.createElement(`fb-editor-bar`);return n.config=e,n.held=t,n.lang=e.ui?.language??``,n.dir=e.ui?.direction??`ltr`,document.body.append(n),n}function Mr(e){return e instanceof HTMLScriptElement&&[``,`module`,`text/javascript`,`application/javascript`].includes((e.getAttribute(`type`)??``).toLowerCase())}function Nr(e){let t=document.createElement(`script`);for(let{name:n,value:r}of e.attributes)t.setAttribute(n,r);return t.textContent=e.textContent,t}function Pr(e){let t=new Set([...document.head.querySelectorAll(`link[href]`)].map(e=>e.href)),n=new Set([...document.querySelectorAll(`script[src]`)].map(e=>e.src)),r=new Set([...document.head.querySelectorAll(`style`)].map(e=>e.textContent));for(let i of e.head.children)i instanceof HTMLLinkElement&&i.getAttribute(`href`)&&!t.has(new URL(i.getAttribute(`href`),location.href).href)?document.head.append(document.importNode(i,!0)):i instanceof HTMLScriptElement&&i.getAttribute(`src`)&&!n.has(new URL(i.getAttribute(`src`),location.href).href)?document.head.append(Nr(i)):i instanceof HTMLStyleElement&&!r.has(i.textContent)&&document.head.append(document.importNode(i,!0));let i=document.getElementById(Or),a=e.getElementById(Or);i&&a&&(i.textContent=a.textContent),document.title=e.title}function Fr(e){let t=new Set([...document.querySelectorAll(`script[src]`)].map(e=>e.src));for(let e of[...document.body.childNodes])Mr(e)||e.remove();let n=[...document.body.children].find(Mr)??null;for(let r of[...e.body.childNodes])if(Mr(r)){let e=r.getAttribute(`src`);e&&!t.has(new URL(e,location.href).href)&&document.body.append(Nr(r))}else document.body.insertBefore(document.importNode(r,!0),n);for(let{name:t}of[...document.body.attributes])e.body.hasAttribute(t)||document.body.removeAttribute(t);for(let{name:t,value:n}of e.body.attributes)document.body.setAttribute(t,n)}async function Ir(e){let t=null;try{let e=await fetch(location.href,{credentials:`same-origin`,cache:`no-store`,headers:{Accept:`text/html`}});e.ok&&!e.redirected&&(t=new DOMParser().parseFromString(await e.text(),`text/html`))}catch{t=null}let n=t?.getElementById(Or);if(!t||!n){location.reload();return}let r=scrollX,i=scrollY;Pr(t),e.remove(),Fr(t),scrollTo(r,i);let a=jr(JSON.parse(n.textContent??`{}`),kr);return document.dispatchEvent(new CustomEvent(`frootbox:refresh`)),a}var Lr=class{constructor(e){this.bar=e,this.state=null}get labels(){return this.bar.labels}get config(){return this.bar.config.preview}show(e=null){let t=this.config.durations.find(e=>e.selected)??this.config.durations[0];this.state={note:``,expiresAt:t?.value??null,busy:!1,error:null,link:null,copied:!1,done:e},this.bar.requestUpdate(),this.bar.updateComplete.then(()=>{this.bar.renderRoot.querySelector(`dialog.share`)?.showModal(),this.bar.renderRoot.querySelector(`dialog.share input`)?.focus()})}update(e){this.state={...this.state,...e},this.bar.requestUpdate()}async create(){if(this.state.busy)return;this.update({busy:!0,error:null});let e=this.state.note.trim(),t=await this.bar.action(`preview.create`,{note:e===``?null:e,expiresAt:this.state.expiresAt,pageId:this.bar.config.page?.id??null}),n=t?await t.json().catch(()=>null):null;if(!t?.ok){this.update({busy:!1,error:n?.errors?.[0]?.message??n?.detail??this.labels.failed});return}let r=n?.data??{},i=r.url??(r.path?new URL(r.path,window.location.origin).href:null);this.update({busy:!1,link:i}),await this.bar.updateComplete,this.bar.renderRoot.querySelector(`dialog.share [data-fb-copy-link]`)?.focus()}async copy(){try{await navigator.clipboard.writeText(this.state.link),this.update({copied:!0})}catch{let e=this.bar.renderRoot.querySelector(`dialog.share output input`);e?.focus(),e?.select()}}close(){let e=this.state?.done;this.bar.renderRoot.querySelector(`dialog.share`)?.close(),this.state=null,this.bar.requestUpdate(),e?.()}dialog(){let e=this.state;if(!e)return k;let t=this.labels;return E`<dialog class="share" aria-labelledby="fb-share-title" @cancel=${e=>{e.preventDefault(),this.close()}}>
            ${e.link?this.result(e):E`<form @submit=${e=>{e.preventDefault(),this.create()}}>
                <h2 id="fb-share-title">${t.shareTitle}</h2>
                ${e.error?E`<p class="error" role="alert">${e.error}</p>`:k}
                <label>${t.shareNote}
                    <input type="text" maxlength="200" .value=${e.note} placeholder=${t.shareNotePlaceholder} aria-describedby="fb-share-note-hint"
                        @input=${e=>this.update({note:e.target.value})}></label>
                <p class="hint" id="fb-share-note-hint">${t.shareNoteHint}</p>
                <label>${t.shareDays}
                    <select @change=${e=>this.update({expiresAt:e.target.value})}>
                        ${this.config.durations.map(t=>E`<option value=${t.value} ?selected=${t.value===e.expiresAt}>${t.label}</option>`)}
                    </select></label>
                <p class="hint">${t.shareHint}</p>
                <div class="actions">
                    <button type="button" @click=${()=>this.close()}>${t.cancel}</button>
                    <button type="submit" class="primary" ?disabled=${e.busy} aria-busy=${e.busy?`true`:`false`}>${t.shareCreate}</button>
                </div>
            </form>`}
        </dialog>`}result(e){let t=this.labels;return E`<div class="share-result">
            <h2 id="fb-share-title">${t.shareReady}</h2>
            <output><input type="text" readonly .value=${e.link} aria-label=${t.shareLink} @focus=${e=>e.target.select()}></output>
            <p class="hint" role="status">${e.copied?t.shareCopied:``}</p>
            <div class="actions">
                ${this.config.manage?E`<a class="open" href=${this.config.manage}>${t.shareManage}</a>`:k}
                <button type="button" @click=${()=>this.close()}>${t.shareDone}</button>
                <button type="button" class="primary" data-fb-copy-link @click=${()=>this.copy()}>${F(`copy`)}${t.shareCopy}</button>
            </div>
        </div>`}},Rr=d`
    dialog.share select {
        min-block-size: var(--fb-size-control);
        padding-inline: var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
        font-weight: var(--fb-weight-regular);
    }

    dialog.share select:focus-visible {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    .share-result { display: grid; gap: var(--fb-space-3); }

    .share-result output { display: grid; }

    .share-result output input {
        min-block-size: var(--fb-size-control);
        padding-inline: var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface-2);
        color: inherit;
        font: inherit;
        font-family: var(--fb-font-mono);
        font-size: var(--fb-text-sm);
    }

    .share-result .open {
        align-self: center;
        color: var(--fb-accent-text);
    }

    dialog.share .error { margin: 0; color: var(--fb-danger-text); }
`,zr=`fb-editor-bar-collapsed`,Br=`fb-theme`,Vr=`fb-edit-undo:`;function Hr(e){let t=e.state.doc.firstChild,n=[];t?.forEach(e=>n.push(e));let r=e=>e?.type.name===`tableHeader`,i=n.length>0&&n[0].childCount>0&&Array.from({length:n[0].childCount},(e,t)=>n[0].child(t)).every(r),a=n.slice(+!!i);return{row:i,column:a.length>0&&a.every(e=>r(e.firstChild))}}function Ur(e){let{$from:t}=e.state.selection;for(let e=t.depth;e>0;e--)if(t.node(e).attrs.dir)return!0;return!1}function Wr(e){let{parent:t}=e.state.selection.$from;return t.type.name===`paragraph`?t.attrs.size??null:null}function Gr(e){let{parent:t}=e.state.selection.$from;return[`paragraph`,`heading`].includes(t.type.name)?t.attrs.align??null:null}function Kr(e,t,n){if(!e.commands.setTextAlignment)return[];let{node:r,offset:i}=e.view.domAtPos(e.state.selection.from),a=r.nodeType===Node.ELEMENT_NODE?r.childNodes[i]??r:r.parentElement,o=getComputedStyle(a instanceof Element?a:e.view.dom).direction===`rtl`,s=Gr(e),c=(e,t,r)=>[e,()=>s===t,r,()=>n(e=>e.setTextAlignment(s===t?null:t))];return[c(`alignLeft`,o?`end`:`start`,t.alignLeft),c(`alignCenter`,`center`,t.alignCenter),c(`alignRight`,o?`start`:`end`,t.alignRight)]}var qr=`[data-fb-field], [data-fb-block], fb-area[data-fb-area], fb-list[data-fb-list]`;function Jr(e){try{return localStorage.getItem(e)}catch{return null}}function Yr(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Xr(e){return e.dataset.fbLabel??e.dataset.fbTitle??e.dataset.fbArea??``}function Zr(e,t,n=[],r=[]){for(let i of e){let e=i.slugs?.[t]??Object.values(i.slugs??{})[0]??``,a=e?[...n,e]:n,o=i.titles?.[t]??Object.values(i.titles??{})[0]??i.id;r.push({id:i.id,title:o,path:`/`+a.join(`/`)}),Zr(i.children??[],t,a,r)}return r}function Qr(e){return/^([a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(e)||ei(e)}function $r(e){try{return new URL(ei(e)&&!/^[a-z][a-z0-9+.-]*:/i.test(e)?`https://${e}`:e,location.href)}catch{return null}}function ei(e){return/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(e)}function ti(e){try{return JSON.parse(sessionStorage.getItem(e)??`[]`)}catch{return[]}}function ni(e,t){try{t.length===0?sessionStorage.removeItem(e):sessionStorage.setItem(e,JSON.stringify(t))}catch{}}function ri(e){return e.hasAttribute(`data-fb-field`)?`field`:e.hasAttribute(`data-fb-block`)?`block`:e.hasAttribute(`data-fb-navigation`)?`navigation`:e.hasAttribute(`data-fb-entry`)?`entry`:`area`}function ii(e){return getComputedStyle(e).direction===`rtl`?`rtl`:`ltr`}var ai={block:28,inline:240};function oi(e,t,n){let r=n?t.right-e.right:e.left-t.left;return Math.abs(e.top-t.top)<ai.block&&r<ai.inline}var si=class extends M{static fieldTools(e,t){V(e,t)}static properties={config:{attribute:!1},collapsed:{state:!0},busy:{state:!0},message:{state:!0},confirming:{state:!0},confirmingPublish:{state:!0},showAll:{state:!0},current:{state:!0},undo:{state:!0},link:{state:!0},htmlEdit:{state:!0},embed:{state:!0},toolbar:{state:!0},menu:{state:!0},flash:{state:!0},details:{state:!0},problems:{state:!0},unsaved:{state:!0}};static styles=[d`
        :host {
            all: initial !important;
            display: block !important;
            position: fixed !important;
            inset: 0 !important;
            z-index: var(--fb-layer-edit) !important;
            pointer-events: none !important;
            font-family: var(--fb-font-family) !important;
            font-size: var(--fb-text-sm) !important;
            line-height: var(--fb-leading-tight) !important;
            color: var(--fb-text) !important;
        }

        *, *::before, *::after { box-sizing: border-box; }

        .bar, .round {
            position: absolute;
            inset-block-end: var(--fb-space-4);
            inset-inline-start: 50%;
            translate: -50% 0;
            pointer-events: auto;
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            box-shadow: var(--fb-shadow-lg);
        }

        .bar {
            --pad: var(--fb-space-2);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: var(--fb-space-2);
            inline-size: max-content;
            max-inline-size: calc(100vw - 2 * var(--fb-space-4));
            padding: var(--pad);
            border-radius: var(--fb-radius-lg);
        }

        .round {
            display: grid;
            place-items: center;
            inline-size: var(--fb-size-control);
            block-size: var(--fb-size-control);
            padding: 0;
            border-radius: var(--fb-radius-full);
            color: var(--fb-accent-text);
            cursor: pointer;
        }

        button, a {
            display: inline-flex;
            align-items: center;
            gap: var(--fb-space-2);
            min-block-size: var(--fb-size-control-sm);
            padding-inline: var(--fb-space-3);
            border: var(--fb-size-border) solid transparent;
            border-radius: var(--fb-radius-md);
            background: transparent;
            color: inherit;
            font: inherit;
            font-weight: var(--fb-weight-semibold);
            text-decoration: none;
            cursor: pointer;
            transition: background-color var(--fb-motion-fast);
        }

        button:hover, a:hover { background: var(--fb-surface-2); }

        button:focus-visible, a:focus-visible, .round:focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        button[disabled] { cursor: progress; opacity: 0.6; }

        .primary { background: var(--fb-accent); color: var(--fb-on-accent); }
        .primary:hover { background: var(--fb-accent-hover); }

        .danger { color: var(--fb-danger-text); }
        .danger:hover { background: var(--fb-danger-bg); }
        .danger.solid { background: var(--fb-danger); color: var(--fb-on-danger); }
        .danger.solid:hover { background: var(--fb-danger-text); }

        [aria-pressed="true"] { background: var(--fb-accent-soft); color: var(--fb-accent-text); }

        .icon {
            inline-size: var(--fb-size-icon-sm);
            block-size: var(--fb-size-icon-sm);
            flex: none;
        }

        .switch-track {
            position: relative;
            inline-size: calc(2 * var(--fb-size-check));
            block-size: var(--fb-size-check);
            border-radius: var(--fb-radius-full);
            background: var(--fb-border-strong);
            transition: background-color var(--fb-motion-fast);
        }

        .switch-track::after {
            content: "";
            position: absolute;
            inset-block-start: var(--fb-space-0);
            inset-inline-start: var(--fb-space-0);
            inline-size: calc(var(--fb-size-check) - 2 * var(--fb-space-0));
            block-size: calc(var(--fb-size-check) - 2 * var(--fb-space-0));
            border-radius: var(--fb-radius-full);
            background: var(--fb-surface);
            transition: translate var(--fb-motion-fast);
        }

        [role="switch"][aria-checked="true"] .switch-track { background: var(--fb-accent); }
        [role="switch"][aria-checked="true"] .switch-track::after { translate: var(--fb-size-check) 0; }

        .note { padding-inline: var(--fb-space-2); color: var(--fb-text-muted); }

        /*
         * The status docks at the end of the bar (decision 0140). All its
         * texts lie on top of each other in one grid cell and only the
         * current one is visible, so its width is that of the longest text
         * in every language and the bar never jumps.
         */
        .state-wrap {
            position: relative;
            display: flex;
            align-self: stretch;
            margin-block: calc(-1 * var(--pad));
            margin-inline-end: calc(-1 * var(--pad));
        }

        .state {
            display: flex;
            align-items: center;
            gap: var(--fb-space-2);
            padding-inline: var(--fb-space-4);
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-border);
            border-radius: 0;
            border-start-end-radius: var(--fb-radius-lg);
            border-end-end-radius: var(--fb-radius-lg);
            font-weight: var(--fb-weight-semibold);
            cursor: default;
            transition: background-color var(--fb-motion-fast), color var(--fb-motion-fast);
        }

        button.state { cursor: pointer; }

        .state[data-tone="success"] { background: var(--fb-success-bg); color: var(--fb-success-text); }
        .state[data-tone="warning"] { background: var(--fb-warning-bg); color: var(--fb-warning-text); }
        .state[data-tone="danger"], .state[data-tone="danger"]:hover { background: var(--fb-danger-bg); color: var(--fb-danger-text); }

        .state-labels { display: grid; }

        .state-labels > span {
            grid-area: 1 / 1;
            display: flex;
            align-items: center;
            gap: var(--fb-space-2);
            white-space: nowrap;
            visibility: hidden;
        }

        .state-labels > .current { visibility: visible; }

        /* Dot, check and warning take the same room, so the check does not widen the bar. */
        .state-mark {
            display: grid;
            place-items: center;
            inline-size: var(--fb-size-icon-sm);
            block-size: var(--fb-size-icon-sm);
            flex: none;
        }

        .state-dot {
            inline-size: var(--fb-size-dot);
            block-size: var(--fb-size-dot);
            flex: none;
            border-radius: var(--fb-radius-full);
            background: currentcolor;
        }

        .state-dot.ring { background: transparent; box-shadow: inset 0 0 0 var(--fb-size-focus) currentcolor; }

        /* Saving is no state of its own, the mark pulses (decision 0141). */
        .state-dot.pulse { animation: fb-pulse calc(5 * var(--fb-motion-normal)) ease-in-out infinite; }

        @keyframes fb-pulse {
            50% { opacity: 0.25; }
        }

        .details {
            position: absolute;
            inset-block-end: calc(100% + var(--fb-space-2));
            inset-inline-end: 0;
            display: grid;
            gap: var(--fb-space-2);
            inline-size: max-content;
            max-inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-narrow));
            padding: var(--fb-space-3);
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            box-shadow: var(--fb-shadow-lg);
            color: var(--fb-text);
            font-weight: var(--fb-weight-regular);
        }

        .details[data-tone="danger"] { color: var(--fb-danger-text); }
        .details p, .details ul { margin: 0; }
        .details ul { padding-inline-start: var(--fb-space-4); }
        .details button { justify-self: start; color: var(--fb-text); }
        .details .choices { display: flex; flex-wrap: wrap; gap: var(--fb-space-2); }

        [aria-disabled="true"] { cursor: default; opacity: 0.5; }
        [aria-disabled="true"]:hover { background: transparent; }
        .primary[aria-disabled="true"], .primary[aria-disabled="true"]:hover { background: var(--fb-surface-2); color: var(--fb-text-muted); opacity: 1; }

        .outline {
            position: absolute;
            border: var(--fb-size-focus) solid var(--fb-accent);
            border-radius: var(--fb-radius-sm);
        }

        .outline[data-kind="block"], .outline[data-kind="area"], .outline[data-kind="entry"] { border-style: dashed; }
        .outline[data-kind="entry"] .label { display: none; }

        /* The corner under the tab is square, so frame and tab meet as one (decision 0204). */
        .outline:not([data-kind="entry"]) { border-start-start-radius: 0; }
        .outline.below:not([data-kind="entry"]) { border-start-start-radius: var(--fb-radius-sm); border-end-start-radius: 0; }
        .outline[data-kind="area"] { background: var(--fb-accent-soft); opacity: 0.8; }
        .outline[data-kind="problem"] { border-color: var(--fb-danger); }
        .outline[data-kind="problem"] .label { background: var(--fb-danger); color: var(--fb-on-danger); }

        .label {
            position: absolute;
            inset-block-end: 100%;
            inset-inline-start: calc(-1 * var(--fb-size-focus));
            padding: var(--fb-space-0) var(--fb-space-2);
            border-radius: var(--fb-radius-sm) var(--fb-radius-sm) 0 0;
            background: var(--fb-accent);
            color: var(--fb-on-accent);
            font-size: var(--fb-text-2xs);
            font-weight: var(--fb-weight-semibold);
            white-space: nowrap;
        }

        /* The tab of the field under the pointer or with the focus carries its buttons (decision 0150). */
        .label.tools {
            display: flex;
            align-items: center;
            padding: 0;
            pointer-events: auto;
        }

        .label.tools > span { padding-inline: var(--fb-space-2); }

        .label.tools button {
            display: grid;
            place-items: center;
            min-inline-size: var(--fb-space-6);
            min-block-size: var(--fb-space-6);
            padding: 0;
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-accent-hover);
            border-radius: 0;
            background: transparent;
            color: inherit;
            cursor: pointer;
        }

        .label.tools button:last-child { border-start-end-radius: var(--fb-radius-sm); }
        .label.tools button:hover { background: var(--fb-accent-hover); }
        .label.tools button:focus-visible { outline-offset: calc(-1 * var(--fb-size-focus)); outline-color: var(--fb-on-accent); }
        .label.tools button[disabled] { cursor: default; opacity: 0.5; }
        .label.tools .icon { inline-size: var(--fb-size-icon-sm); block-size: var(--fb-size-icon-sm); }

        /* A choice on the tab, e.g. the text size of a field (decision 0399). */
        .label.tools select {
            min-block-size: var(--fb-space-6);
            padding-block: 0;
            padding-inline: var(--fb-space-1);
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-accent-hover);
            border-radius: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            cursor: pointer;
        }

        .label.tools select:hover { background: var(--fb-accent-hover); }
        .label.tools select:focus-visible { outline-offset: calc(-1 * var(--fb-size-focus)); outline-color: var(--fb-on-accent); }
        .label.tools select option { color: var(--fb-text); }
        .outline.below .label.tools button:last-child { border-start-end-radius: 0; border-end-end-radius: var(--fb-radius-sm); }

        .outline.below .label {
            inset-block: 100% auto;
            border-radius: 0 0 var(--fb-radius-sm) var(--fb-radius-sm);
        }

        .visually-hidden {
            position: absolute;
            inline-size: 1px;
            block-size: 1px;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
        }


        .more { position: relative; display: flex; }

        .more > button { padding-inline: var(--fb-space-2); }

        .menu {
            position: absolute;
            inset-block-end: calc(100% + 2 * var(--fb-space-2));
            inset-inline-end: calc(-1 * var(--fb-space-2));
            display: grid;
            gap: var(--fb-space-0);
            min-inline-size: calc(var(--fb-size-narrow) / 2);
            padding: var(--fb-space-1);
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            box-shadow: var(--fb-shadow-lg);
        }

        .menu [role="group"], .menu form { display: grid; gap: var(--fb-space-0); margin: 0; }

        .menu [role="group"] + [role="group"] {
            margin-block-start: var(--fb-space-1);
            padding-block-start: var(--fb-space-1);
            border-block-start: var(--fb-size-border) solid var(--fb-border);
        }

        .menu-heading {
            padding: var(--fb-space-1) var(--fb-space-3);
            color: var(--fb-text-muted);
            font-size: var(--fb-text-xs);
            font-weight: var(--fb-weight-semibold);
        }

        .menu [role^="menuitem"] {
            justify-content: flex-start;
            inline-size: 100%;
            font-weight: var(--fb-weight-regular);
            white-space: nowrap;
        }

        .menu .narrow-only { display: none; }

        .menu [role="menuitemcheckbox"][aria-checked="true"] { background: var(--fb-accent-soft); color: var(--fb-accent-text); }

        .toolbar {
            position: absolute;
            /* Over the bar when the selection is at the foot of the window, else the bar takes its clicks. */
            z-index: 1;
            display: flex;
            gap: var(--fb-space-1);
            padding: var(--fb-space-1);
            pointer-events: auto;
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-md);
            box-shadow: var(--fb-shadow-sm);
            translate: 0 calc(-100% - var(--fb-space-2));
        }

        .toolbar.below { translate: 0 var(--fb-space-2); }

        .toolbar button {
            justify-content: center;
            min-inline-size: var(--fb-size-control-sm);
            padding-inline: var(--fb-space-1);
        }

        .toolbar select {
            min-block-size: var(--fb-size-control-sm);
            padding-inline: var(--fb-space-2);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: inherit;
            font: inherit;
            font-size: var(--fb-text-sm);
        }

        .toolbar select:focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        dialog {
            pointer-events: auto;
            inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-dialog));
            padding: var(--fb-space-5);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            background: var(--fb-surface);
            color: var(--fb-text);
            box-shadow: var(--fb-shadow-lg);
            font: inherit;
        }

        dialog::backdrop { background: var(--fb-backdrop); }

        dialog form { display: grid; gap: var(--fb-space-3); }

        dialog h2 {
            margin: 0;
            font-size: var(--fb-text-lg);
            font-weight: var(--fb-weight-bold);
        }

        dialog label { display: grid; gap: var(--fb-space-1); font-weight: var(--fb-weight-semibold); }

        dialog input:not([type]), dialog input[type="text"], dialog select {
            min-block-size: var(--fb-size-control);
            padding-inline: var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: inherit;
            font: inherit;
            font-weight: var(--fb-weight-regular);
        }

        dialog :is(input, select):focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        dialog .check { display: flex; align-items: center; gap: var(--fb-space-2); font-weight: var(--fb-weight-regular); }

        .hint { margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

        .results {
            display: grid;
            gap: var(--fb-space-0);
            max-block-size: calc(6 * var(--fb-size-control));
            margin: 0;
            padding: 0;
            overflow-y: auto;
            list-style: none;
        }

        .results button {
            inline-size: 100%;
            justify-content: space-between;
            font-weight: var(--fb-weight-regular);
            text-align: start;
        }

        .results small, .chosen small { color: var(--fb-text-muted); }

        .chosen {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: var(--fb-space-2);
            min-block-size: var(--fb-size-control);
            padding-inline: var(--fb-space-3);
            border-radius: var(--fb-radius-md);
            background: var(--fb-accent-soft);
        }

        dialog.link .file { justify-self: start; }

        /* Raw HTML in a text area with a fixed-width font (decision 0403). */
        dialog.html { inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-dialog-wide, 48rem)); }

        /* A screen of the backend in a frame, e.g. the form of a job (decision 0412). */
        dialog.embed {
            inline-size: min(calc(100vw - 2 * var(--fb-space-4)), 64rem);
            block-size: min(calc(100dvh - 2 * var(--fb-space-4)), 60rem);
            padding: 0;
            overflow: hidden;
        }

        dialog.embed[open] { display: grid; grid-template-rows: auto minmax(0, 1fr); }

        dialog.embed header {
            display: flex;
            align-items: center;
            gap: var(--fb-space-3);
            padding: var(--fb-space-3) var(--fb-space-3) var(--fb-space-3) var(--fb-space-5);
            border-block-end: var(--fb-size-border) solid var(--fb-border);
        }

        dialog.embed header h2 { flex: 1; }
        dialog.embed header .hint { flex: 2; margin: 0; }

        dialog.embed header button {
            display: inline-grid;
            place-items: center;
            inline-size: var(--fb-size-control);
            block-size: var(--fb-size-control);
            padding: 0;
            border: 0;
            border-radius: var(--fb-radius-md);
            background: transparent;
            color: inherit;
            cursor: pointer;
        }

        dialog.embed header button:hover { background: var(--fb-surface-2); }
        dialog.embed header button svg { inline-size: 1.25rem; block-size: 1.25rem; }
        dialog.embed iframe { inline-size: 100%; block-size: 100%; border: 0; background: var(--fb-surface); }

        dialog.html textarea {
            min-block-size: 14rem;
            padding: var(--fb-space-2) var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: inherit;
            font-family: var(--fb-font-mono, ui-monospace, monospace);
            font-size: var(--fb-text-sm);
            font-weight: var(--fb-weight-regular);
            line-height: 1.5;
            resize: vertical;
            tab-size: 2;
            white-space: pre;
        }

        dialog.html textarea:focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        .actions { display: flex; flex-wrap: wrap; gap: var(--fb-space-2); justify-content: flex-end; }
        .actions .open { margin-inline-end: auto; }

        /*
         * On a phone the bar stays one line: the status is a dot like in
         * the sitemap, the switch and "Undo" are icons (their text stays
         * for screen readers and in the tooltip), and only "Publish" may
         * shorten its text if the screen is very narrow.
         */
        @media (max-width: 30rem) {
            .bar { --pad: var(--fb-space-1); flex-wrap: nowrap; gap: var(--fb-space-1); }
            .bar > * { flex-shrink: 0; }
            .bar > [data-fb-page] { display: none; }
            .menu .narrow-only { display: flex; }
            .bar > button, .bar > fb-search > button, .bar > fb-help > button { padding-inline: var(--fb-space-2); }
            .state { padding-inline: var(--fb-space-1); }

            .bar > .primary {
                display: block;
                flex-shrink: 1;
                min-inline-size: 0;
                overflow: hidden;
                line-height: var(--fb-size-control-sm);
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .state-text, .button-text {
                position: absolute;
                inline-size: 1px;
                block-size: 1px;
                overflow: hidden;
                clip-path: inset(50%);
                white-space: nowrap;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            * { transition: none !important; animation: none !important; }
        }
    `,Lt,Yn,Fn,qt,Rr,Bt,Zn,nr,ar,yt,lr,xr,_r,Qt];constructor(){super(),this.config=null,this.collapsed=Jr(zr)===`1`,this.busy=!1,this.message=null,this.confirming=!1,this.confirmingPublish=!1,this.showAll=!1,this.current=null,this.undo=[],this.link=null,this.htmlEdit=null,this.embed=null,this.toolbar=null,this.menu=!1,this.flash=!1,this.flashTimer=0,this.details=!1,this.problems=[],this.problemsText=``,this.unsaved=[],this.onMessage=e=>{e.origin===location.origin&&e.data?.type===`fb-form-success`&&this.embed&&(this.embed={...this.embed,changed:!0})},this.onOutside=e=>{let t=e.composedPath();this.menu&&!t.includes(this.renderRoot.querySelector(`.more`))&&(this.menu=!1),this.details&&!t.includes(this.renderRoot.querySelector(`.state-wrap`))&&(this.details=!1)},this.saving=0,this.pages=null,this.editing=null,this.arranging=null,this.media=new Kn(this),this.icons=new Pn(this),this.writing=new Zt(this),this.design=new Kt(this),this.share=new Lr(this),this.comments=new zt(this),this.outline=new Xn(this),this.structure=new tr(this),this.elements=new ir(this),this.drag=new vt(this),this.preview=new cr(this),this.pagePanel=new br(this),this.navigationPanel=new gr(this),this.frame=0,this.redraw=()=>{this.frame===0&&(this.current||this.showAll||this.toolbar||this.arranging?.block||this.drag?.active||this.problems.length>0||this.comments.threads.length>0)&&(this.frame=requestAnimationFrame(()=>{this.frame=0,this.requestUpdate()}))},this.onPoint=e=>{Ar(e,this.held??null)||(this.held=null,this.point(e.target))},this.onLeave=e=>{e.relatedTarget||(this.current=null)},this.onFocus=e=>this.point(e.target),this.onToggle=e=>{e.newState===`open`&&e.target!==this&&e.target.matches?.(`:popover-open`)&&this.raise(!0)}}createRenderRoot(){let e=super.createRenderRoot(),t=new CSSStyleSheet;return t.replaceSync(this.config?.tokens??``),e.adoptedStyleSheets=[t,...e.adoptedStyleSheets],e}connectedCallback(){super.connectedCallback(),this.raise(),document.addEventListener(`pointerdown`,this.onOutside,!0),document.addEventListener(`toggle`,this.onToggle,!0),addEventListener(`message`,this.onMessage);let e=Jr(Br);(e===`light`||e===`dark`)&&(this.dataset.theme=e),this.marking?(this.undo=ti(this.undoKey),this.editing=new An(this),this.editing.start(),this.arranging=new Rt(this),this.arranging.start(),document.addEventListener(`pointerover`,this.onPoint,!0),document.addEventListener(`pointerout`,this.onLeave,!0),document.addEventListener(`focusin`,this.onFocus,!0),addEventListener(`scroll`,this.redraw,{passive:!0,capture:!0}),addEventListener(`resize`,this.redraw,{passive:!0})):this.config?.editing&&this.config?.comments&&(addEventListener(`scroll`,this.redraw,{passive:!0,capture:!0}),addEventListener(`resize`,this.redraw,{passive:!0})),this.config?.editing&&this.comments.load(),location.hash===`#fb-design`&&this.config?.design&&this.config.editing&&(history.replaceState(null,``,location.pathname+location.search),this.updateComplete.then(()=>this.design.show())),location.hash===`#fb-page`&&this.pagePanel.available&&(history.replaceState(null,``,location.pathname+location.search),this.updateComplete.then(()=>this.pagePanel.show())),this.preview.start()}raise(e=!1){typeof this.showPopover==`function`&&(this.popover=`manual`,e&&this.matches(`:popover-open`)&&this.hidePopover(),this.matches(`:popover-open`)||this.showPopover())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`pointerdown`,this.onOutside,!0),document.removeEventListener(`toggle`,this.onToggle,!0),removeEventListener(`message`,this.onMessage),this.editing?.stop(),this.arranging?.stop(),this.comments.stopPicking(),document.removeEventListener(`pointerover`,this.onPoint,!0),document.removeEventListener(`pointerout`,this.onLeave,!0),document.removeEventListener(`focusin`,this.onFocus,!0),removeEventListener(`scroll`,this.redraw,{capture:!0}),removeEventListener(`resize`,this.redraw)}updated(){let e=this.renderRoot.querySelector(`.bar, .round`),t=e?`${Math.ceil(e.getBoundingClientRect().height)}px`:`0px`;this.style.getPropertyValue(`--bar-block-size`)!==t&&(this.style.setProperty(`--bar-block-size`,t),this.makeRoom(e?`${t} + 2rem`:null))}makeRoom(e){if(this.room&&=(this.room.element.style.paddingBlockEnd=this.room.inline,null),!e)return;let t=[...document.body.children].reverse().find(e=>e!==this&&![`SCRIPT`,`STYLE`,`LINK`,`TEMPLATE`,`DIALOG`].includes(e.tagName)&&!e.tagName.startsWith(`FB-`)&&![`none`,`contents`].includes(getComputedStyle(e).display)&&![`absolute`,`fixed`].includes(getComputedStyle(e).position))??document.body,n=getComputedStyle(t).paddingBlockEnd;this.room={element:t,inline:t.style.paddingBlockEnd},t.style.paddingBlockEnd=`calc(${n} + ${e})`}get marking(){return!!(this.config?.editing&&this.config?.marking)}get undoKey(){return Vr+(this.config?.page?.id??``)}get labels(){return this.config?.labels??{}}render(){if(!this.config)return k;let e=this.arranging;return this.preview.state?this.preview.view():E`${this.outlines()}${this.config.editing?this.comments.pins():k}${this.comments.pickHint()}${e?.tools()??k}${e?.entryTools()??k}${this.toolbarView()}${e?.panelView()??k}${this.design.view()}${this.pagePanel.view()}${this.navigationPanel.view()}${this.comments.view()}${this.outline.view()}${this.structure.view()}${this.elements.view()}${this.collapsed?this.round():this.bar()}${e?.pickerDialog()??k}${this.linkDialog()}${this.htmlDialog()}${this.embedDialog()}${this.media.dialog()}${this.icons.dialog()}${this.writing.dialog()}${this.share.dialog()}${this.drag.view()}`}round(){return E`<button type="button" class="round" aria-label=${this.labels.expand} title=${this.labels.expand}
            aria-expanded="false" @click=${()=>this.collapse(!1)}>${F(`pencil`)}</button>`}bar(){let{editing:e,page:t}=this.config,n=this.labels;return E`<div class="bar" role="region" aria-label=${n.bar}>
            <button type="button" role="switch" aria-checked=${e?`true`:`false`} ?disabled=${this.busy} title=${n.edit}
                @click=${()=>this.toggle(!e)}>
                <span class="switch-track" aria-hidden="true"></span><span class="button-text">${n.edit}</span>
            </button>
            ${e?this.pageControls(t):k}
            ${e&&!this.confirming&&!this.confirmingPublish?this.pagePanel.button():k}
            ${e?this.comments.button():k}
            ${this.search()}
            ${this.help()}
            ${this.more()}
            <button type="button" aria-label=${n.collapse} title=${n.collapse} aria-expanded="true"
                @click=${()=>this.collapse(!0)}>${F(`collapse`)}</button>
            ${this.stateView()}
            <p class="visually-hidden" role="status">${this.message?.text??``}</p>
        </div>`}get state(){let e=this.config.editing?this.config.page:null;return this.message?.tone===`danger`||this.problems.length>0||this.unsaved.length>0?`error`:e?this.drafts(e).status:null}stateView(){let e=this.state;if(e===null)return k;let t=this.labels,n={published:`success`,changed:`warning`,draft:`warning`,error:`danger`},r=this.config.editing&&this.config.page?.locked,i=t[e]??e,a=t=>t===`error`?F(`warning`):t===e&&this.flash&&this.saving===0?F(`check`):E`<span class="state-dot ${t===`draft`?`ring`:``} ${t===e&&this.saving>0?`pulse`:``}"></span>`;return E`<div class="state-wrap" @keydown=${e=>this.detailsKey(e)}>
            <button type="button" class="state" data-state=${e} data-tone=${n[e]}
                title=${e===`error`?t.showError:t.explainStatus}
                aria-expanded=${this.details?`true`:`false`} aria-controls="fb-state-details"
                @click=${()=>{this.details=!this.details}}>
                <span class="visually-hidden">${t.status}: ${i}${r?`, ${t.locked}`:``}</span>
                ${r?F(`lock`):k}
                <span class="state-labels" aria-hidden="true">${Object.keys(n).map(n=>E`<span class=${n===e?`current`:``}><span class="state-mark">${a(n)}</span><span class="state-text">${t[n]??n}</span></span>`)}</span>
            </button>
            ${this.details?E`<div class="details" id="fb-state-details" data-tone=${n[e]}>${this.explanation(e,r)}</div>`:k}
        </div>`}explanation(e,t){let n=this.labels;if(e===`error`&&this.unsaved.length>0&&this.message?.tone!==`danger`)return this.unsavedView();if(e===`error`&&this.problems.length>0)return this.problemsView();if(e===`error`)return E`<p>${this.message.text}</p>
                ${this.message.reload?E`<button type="button" @click=${()=>location.reload()}>${n.reload}</button>`:k}`;let r=e===`published`?k:E`<p>${this.saving>0?n.saving:n.allSaved}</p>`;return E`<p>${n[`explain${e[0].toUpperCase()}${e.slice(1)}`]}</p>
            ${r}
            ${t?E`<p>${n.locked}.</p>`:k}
            ${this.config.editing&&this.config.page?.protected?E`<p>${n.protectedPage}</p>`:k}
            ${this.config.protection?E`<p>${n.protectedSite}</p>`:k}`}problemsView(){let e=this.labels,t=this.problems.length,n=this.problems.filter(e=>e.element?.isConnected),r=this.problems.filter(e=>!e.element?.isConnected),i=this.problems.filter(e=>e.panel),a=e=>[e.block?.dataset.fbTitle,e.path].filter(Boolean).join(` · `);return E`<p>${this.problemsText}</p>
            <p>${t===1?e.oneProblem:e.problems.replace(`{count}`,t)}</p>
            ${r.length>0?E`<ul>${r.map(e=>E`<li>${a(e)?`${a(e)}: `:``}${e.message}</li>`)}</ul>`:k}
            ${n.length>0?E`<button type="button" data-fb-first-problem @click=${()=>this.showProblem(n[0].element)}>${e.firstProblem}</button>`:k}
            ${i.length>0&&this.pagePanel.available?E`<button type="button" data-fb-page-problem @click=${()=>this.showPageProblems(i)}>${e.pageShowProblem}</button>`:k}`}showPageProblems(e){this.details=!1,this.pagePanel.show(Object.fromEntries(e.map(e=>[e.panel,e.message])))}unsavedView(){let e=this.labels,t=this.unsaved.length,n=e=>[e.element.closest(`[data-fb-block]`)?.dataset.fbTitle,e.element.dataset.fbLabel].filter(Boolean).join(` · `)||e.element.dataset.fbField;return E`<p>${t===1?e.oneUnsaved:e.unsaved.replace(`{count}`,t)}</p>
            <ul>${this.unsaved.map(t=>E`<li>${n(t)}${t.changed?` (${e.unsavedChanged})`:``}</li>`)}</ul>
            <div class="choices">
                <button type="button" data-fb-restore @click=${()=>this.restoreUnsaved()}>${e.restoreUnsaved}</button>
                <button type="button" data-fb-forget @click=${()=>this.forgetUnsaved()}>${e.forgetUnsaved}</button>
            </div>`}offerUnsaved(e){this.unsaved=e,this.details=!0}async restoreUnsaved(){let e=this.unsaved;this.unsaved=[],this.details=!1;for(let t of e)await this.editing.restore(t)}forgetUnsaved(){this.editing.forgetUnsaved(this.unsaved),this.unsaved=[],this.details=!1}keptUnsaved(){this.message?.tone===`danger`&&this.editing?.unsaved.key&&(this.message={...this.message,text:`${this.message.text} ${this.labels.keptUnsaved}`})}showProblem(e){this.details=!1,e.scrollIntoView({block:`center`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}),e.focus({preventScroll:!0})}solved(e){this.problems.some(t=>t.element===e)&&(this.problems=this.problems.filter(t=>t.element!==e),this.problems.length===0&&(this.details=!1))}detailsKey(e){e.key===`Escape`&&this.details&&(e.preventDefault(),e.stopPropagation(),this.details=!1,this.renderRoot.querySelector(`.state`)?.focus())}saved(){clearTimeout(this.flashTimer),this.flash=!0,this.flashTimer=setTimeout(()=>{this.flash=!1},2e3)}drafts(e){let t=this.siteDraft,n=this.mediaDrafts.length>0,r=n&&this.config.media.publish,i=this.objectDrafts.some(e=>e.publish),a=this.navigationDrafts.length>0;return{status:e.status===`published`&&(t||r||i||a)?`changed`:e.status,canPublish:e.canPublish||t&&this.config.site.publish||r||i||a&&this.config.navigations.publish,canDiscard:e.canDiscard||t&&this.config.site.discard||n&&this.config.media.discard||this.objectDrafts.some(e=>e.discard)||a&&this.config.navigations.discard}}help(){let e=this.config.help;return e?E`<fb-help src=${e.src} base=${e.base} .labels=${e.labels}>
            <button type="button" aria-label=${e.labels.help} title=${e.labels.help}>${F(`info`)}</button>
        </fb-help>`:k}search(){let e=this.config.search;return e?E`<fb-search src=${e.src} shortcut .labels=${e.labels}>
            <button type="button" aria-label=${e.labels.search} title=${`${e.labels.search} (${Ue.keys()})`}
                aria-keyshortcuts="Control+K Meta+K">${F(`search`)}</button>
        </fb-search>`:k}more(){let{editing:e,page:t}=this.config,n=this.labels,r=e&&t&&!this.confirming&&this.drafts(t).canDiscard,i=[this.marking?E`<button type="button" role="menuitemcheckbox" aria-checked=${this.showAll?`true`:`false`}
                @click=${()=>this.choose(()=>{this.showAll=!this.showAll})}>${F(`places`)}${n.showAll}</button>`:k,e&&t?E`<button type="button" role="menuitem"
                @click=${()=>this.choose(()=>this.outline.show())}>${F(`outline`)}${n.outline}</button>`:k,e&&t?E`<button type="button" role="menuitem"
                @click=${()=>this.choose(()=>this.structure.show())}>${F(`structure`)}${n.structure}</button>`:k,e&&t?E`<button type="button" role="menuitem"
                @click=${()=>this.choose(()=>this.elements.show())}>${F(`elements`)}${n.elements}</button>`:k,this.preview.available?E`<button type="button" role="menuitem" title=${n.previewHint}
                @click=${()=>this.choose(()=>this.preview.show())}>${F(`devices`)}${n.preview}</button>`:k,this.pagePanel.available?E`<button type="button" role="menuitem" class="narrow-only"
                @click=${()=>this.choose(()=>this.pagePanel.show())}>${F(`file`)}${n.pageTitle}</button>`:k,t?E`<a role="menuitem" href=${t.backend}>${F(`external`)}${n.backend}</a>`:k,r?E`<button type="button" role="menuitem" class="danger" ?disabled=${this.busy}
                @click=${()=>this.choose(()=>this.confirm())}>${F(`trash`)}${n.discard}</button>`:k].filter(e=>e!==k),a=[this.config.design&&e?E`<button type="button" role="menuitem"
                @click=${()=>this.choose(()=>this.design.show())}>${F(`palette`)}${n.design}</button>`:k,this.navigationPanel.menuEntry(),this.config.preview?E`<button type="button" role="menuitem"
                @click=${()=>this.choose(()=>this.share.show(()=>this.renderRoot.querySelector(`[data-fb-more]`)?.focus()))}>${F(`link`)}${n.share}</button>`:k,this.config.access?E`<a role="menuitem" href=${this.config.access}>${F(`lock`)}${n.access}</a>`:k].filter(e=>e!==k),o=[this.config.account?E`<a role="menuitem" href=${this.config.account}>${F(`user`)}${n.account}</a>`:k,this.config.logout?E`<form method="post" action=${this.config.logout}><input type="hidden" name="_csrf" .value=${this.config.csrf??``}>
                <button type="submit" role="menuitem">${F(`signOut`)}${n.signOut}</button></form>`:k].filter(e=>e!==k);if(i.length===0&&a.length===0&&o.length===0)return k;let s=(e,t,n)=>n.length===0?k:E`<div role="group" aria-labelledby=${e}>
            <div class="menu-heading" id=${e} role="presentation">${t}</div>${n}</div>`;return E`<div class="more" @focusout=${e=>this.leaveMenu(e)} @mousedown=${e=>e.preventDefault()}>
            <button type="button" data-fb-more aria-haspopup="menu" aria-expanded=${this.menu?`true`:`false`} aria-controls="fb-more-menu"
                aria-label=${n.more} title=${n.more} @click=${()=>this.menu?this.closeMenu():this.openMenu(!0)}
                @keydown=${e=>this.moreKey(e)}>${F(`more`)}</button>
            ${this.menu?E`<div class="menu" id="fb-more-menu" role="menu" aria-label=${n.more} @keydown=${e=>this.menuKey(e)}>
                ${s(`fb-more-page`,n.thisPage,i)}${s(`fb-more-site`,n.website,a)}${s(`fb-more-you`,n.you,o)}
            </div>`:k}
        </div>`}get menuItems(){return[...this.renderRoot.querySelectorAll(`.menu [role^="menuitem"]`)].filter(e=>e.getClientRects().length>0)}async openMenu(e,t=!1){if(this.menu=e,e){await this.updateComplete;let e=this.menuItems;(t?e.at(-1):e[0])?.focus()}}async closeMenu(){this.menu=!1,await this.updateComplete,this.renderRoot.querySelector(`[data-fb-more]`)?.focus()}choose(e){this.menu=!1,e()}moreKey(e){(e.key===`ArrowUp`||e.key===`ArrowDown`)&&(e.preventDefault(),this.openMenu(!0,e.key===`ArrowUp`))}menuKey(e){let t=this.menuItems,n=t.indexOf(this.renderRoot.activeElement),r={ArrowDown:(n+1)%t.length,ArrowUp:(n-1+t.length)%t.length,Home:0,End:t.length-1}[e.key];r===void 0?e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),this.closeMenu()):e.key===`Tab`&&(this.menu=!1):(e.preventDefault(),t[r]?.focus())}leaveMenu(e){this.menu&&!e.currentTarget.contains(e.relatedTarget)&&(this.menu=!1)}async confirm(){this.confirming=!0,await this.updateComplete,this.renderRoot.querySelector(`[data-fb-cancel]`)?.focus()}async cancelConfirm(){this.confirming=!1,await this.updateComplete,this.renderRoot.querySelector(`[data-fb-more]`)?.focus()}pageControls(e){let t=this.labels;if(!e)return E`<span class="note">${this.config.designPage?t.designPage:t.readOnly}</span>`;if(this.confirmingPublish)return E`<span class="note">${t.mediaElsewhere.replace(`{images}`,this.imageNames(this.mediaDrafts.filter(e=>e.elsewhere>0)))}</span>
                <button type="button" class="primary" ?disabled=${this.busy} @click=${()=>this.publish(!0)}>${t.publish}</button>
                <button type="button" data-fb-cancel @click=${()=>this.cancelPublish()}>${t.cancel}</button>`;if(this.confirming)return E`<span class="note">${t.discardConfirm}</span>
                <button type="button" class="danger solid" ?disabled=${this.busy} @click=${()=>this.discard()}>${t.discardYes}</button>
                <button type="button" data-fb-cancel @click=${()=>this.cancelConfirm()}>${t.cancel}</button>`;let{canPublish:n}=this.drafts(e),r=e.mayPublish||this.config.site?.publish||this.config.media?.publish,i=this.undo.length>0;return E`
            ${this.config.marking?k:E`<span class="note">${t.readOnly}</span>`}
            ${this.config.marking?E`<button type="button" ?disabled=${this.busy} aria-disabled=${i?`false`:`true`}
                title=${i?t.undo:t.nothingToUndo}
                @click=${()=>{i&&this.undoLast()}}>${F(`undo`)}<span class="button-text">${t.undo}</span></button>`:k}
            ${r?E`<button type="button" class="primary" ?disabled=${this.busy} aria-disabled=${n?`false`:`true`}
                title=${n?e.canPublish&&e.offlineParents.length?t.offlineParents.replace(`{pages}`,e.offlineParents.join(`, `)):k:t.allPublished}
                @click=${()=>{n&&this.publish()}}>${t.publish}</button>`:k}`}outlines(){if(!this.marking)return k;let e=this.arranging?.block,t=this.arranging?.entry?.element,n=this.showAll?[...document.querySelectorAll(`${this.markedSelector}, [data-fb-entry]`)]:[...new Set([e,t,this.current].filter(e=>e?.isConnected))],r=new Set(this.problems.map(e=>e.element)),i=n.filter(e=>!r.has(e)),a=i.filter(e=>ri(e)!==`field`&&ri(e)!==`entry`).map(e=>({element:e,rect:e.getBoundingClientRect()}));return E`${this.showAll?this.outline.badges():k}${this.problemOutlines()}${i.map(e=>{let t=e.getBoundingClientRect();if(t.width===0&&t.height===0)return k;let n=ri(e);return E`<div class="outline ${t.top<24||n===`field`&&a.some(n=>n.element!==e&&n.element.contains(e)&&oi(t,n.rect,ii(e)===`rtl`))?`below`:``}" data-kind=${n}
                dir=${ii(e)} style="top: ${t.top}px; left: ${t.left}px; width: ${t.width}px; height: ${t.height}px">
                ${this.fieldTab(e,this.labelAt(e))}
            </div>`})}`}problemOutlines(){return this.problems.filter(e=>e.element?.isConnected).map(({element:e,message:t})=>{let n=e.getBoundingClientRect();return n.width===0&&n.height===0?k:E`<div class="outline ${n.top<24?`below`:``}" data-kind="problem"
                dir=${ii(e)} style="top: ${n.top}px; left: ${n.left}px; width: ${n.width}px; height: ${n.height}px">
                ${this.fieldTab(e,e===this.current?`${this.labelAt(e)}: ${t}`:this.labelAt(e))}
            </div>`})}fieldTab(e,t){let n=e===this.current?this.toolsAt(e):[];return n.length===0?E`<span class="label">${t}</span>`:E`<div class="label tools" role="toolbar" aria-label=${this.labels.fieldTools.replace(`{field}`,this.labelAt(e))}
            @keydown=${t=>this.fieldToolsKey(t,e)}>
            <span>${t}</span>
            ${n.map(e=>e.choices?E`<select aria-label=${e.label} title=${e.title??e.label} ?disabled=${e.disabled||this.busy}
                    @change=${t=>e.change(t.target.value)}>
                    ${e.choices.map(t=>E`<option value=${t.value} ?selected=${t.value===e.value}>${t.label}</option>`)}
                </select>`:E`<button type="button" class=${e.tone??``} aria-label=${e.label} title=${e.title??e.label}
                    ?disabled=${e.disabled||this.busy} @click=${()=>e.run()}>${F(e.icon)}</button>`)}
        </div>`}get markedSelector(){return this.navigationPanel?.available?`${qr}, [data-fb-navigation]`:qr}labelAt(e){let t=e.dataset.fbNavigation?this.navigationPanel.title(e.dataset.fbNavigation):Xr(e);return e.hasAttribute(`data-fb-hidden`)?`${t} · ${this.labels.hiddenBlock}`:t}toolsAt(e){if(e.hasAttribute(`data-fb-field`))return this.editing?en(e,this):[];if(e.dataset.fbNavigation&&this.navigationPanel.available){let t=e.dataset.fbNavigation;return[{icon:`pencil`,label:this.labels.navEdit.replace(`{navigation}`,this.navigationPanel.title(t)),run:()=>this.navigationPanel.show(t)}]}return[]}hasFieldTools(e){return this.toolsAt(e).length>0}focusFieldTools(e){this.current=e,this.requestUpdate(),this.updateComplete.then(()=>this.renderRoot.querySelector(`.label.tools :is(button, select):not([disabled])`)?.focus())}fieldToolsKey(e,t){let n=[...this.renderRoot.querySelectorAll(`.label.tools :is(button, select):not([disabled])`)],r=n.indexOf(this.renderRoot.activeElement);e.key===`Escape`?(e.preventDefault(),(t.dataset.fbNavigation?t.querySelector(`a[href], summary`):t)?.focus()):e.key===`F10`&&e.altKey?(e.preventDefault(),this.arranging?.reachTools(t)):(e.key===`ArrowRight`||e.key===`ArrowLeft`)&&(e.preventDefault(),n[(r+(e.key===`ArrowRight`?1:-1)+n.length)%n.length]?.focus())}point(e){if(e===this||this.drag?.active||this.preview?.state)return;this.arranging?.select(e);let t=e instanceof Element?e.closest(this.markedSelector):null;t!==this.current&&(this.current=t)}collapse(e){this.collapsed=e,Yr(zr,e?`1`:null),this.updateComplete.then(()=>this.renderRoot.querySelector(e?`.round`:`[role="switch"]`)?.focus())}async toggle(e){this.busy=!0;let t=await this.send(this.config.toggle,new URLSearchParams({on:e?`1`:`0`}));t?.ok?this.go(e):this.fail(t)}go(e){let t=this.config.page,n=t?e?t.draftUrl:t.visitorUrl??t.backend:null;n&&new URL(n,location.href).pathname!==location.pathname?location.assign(n):location.reload()}get siteDraft(){return!!this.config?.site?.draft}get navigationDrafts(){return(this.config?.navigations?.list??[]).filter(e=>e.draft)}get objectDrafts(){return(this.config?.objects??[]).filter(e=>e.draft)}get mediaDrafts(){return this.config?.media?.drafts??[]}mediaChosen(e){e?.draft&&this.config.media&&!this.mediaDrafts.some(t=>t.id===e.id)&&(this.config={...this.config,media:{...this.config.media,drafts:[...this.mediaDrafts,{id:e.id,name:e.fileName,elsewhere:0}]}})}imageNames(e){return e.map(e=>`„${e.name}“`).join(`, `)}async cancelPublish(){this.confirmingPublish=!1,await this.updateComplete,this.renderRoot.querySelector(`button.primary`)?.focus()}async publish(e=!1){let t=this.config.page,n=this.config.media,r=n?.publish&&this.mediaDrafts.length>0;if(!e&&r&&this.mediaDrafts.some(e=>e.elsewhere>0)){this.confirmingPublish=!0,await this.updateComplete,this.renderRoot.querySelector(`[data-fb-cancel]`)?.focus();return}this.confirmingPublish=!1,this.busy=!0,this.problems=[],await this.editing?.flushAll();let i=t.canPublish;if(t.canPublish){let e=await this.action(`page.publish`,{ids:t.publish});if(!e?.ok){this.busy=!1,this.fail(e,!0);return}this.config={...this.config,page:{...t,status:`published`,published:!0,canPublish:!1,canDiscard:!1,offlineParents:[],visitorUrl:t.draftUrl}}}if(this.siteDraft&&this.config.site.publish){let e=await this.action(`site.publish`,{});if(!e?.ok){this.busy=!1,this.fail(e,!0);return}this.config={...this.config,site:{...this.config.site,draft:!1}}}if(this.navigationDrafts.length>0&&this.config.navigations.publish){let e=await this.action(`navigation.publish`,{names:this.navigationDrafts.map(e=>e.name)});if(!e?.ok){this.busy=!1,this.fail(e,!0);return}let t=this.config.navigations;this.config={...this.config,navigations:{...t,list:t.list.map(e=>({...e,draft:!1}))}}}if(r){let e=await this.action(`media.publish`,{ids:this.mediaDrafts.map(e=>e.id)});if(!e?.ok){this.busy=!1,this.fail(e,!0);return}this.config={...this.config,media:{...n,drafts:[]}}}let a=new Map;for(let e of this.objectDrafts.filter(e=>e.publish))a.set(e.type,[...a.get(e.type)??[],e]);for(let[e,t]of a){let n=await this.action(`${e}.publish`,{ids:t.map(e=>e.id)});if(!n?.ok){this.busy=!1,this.fail(n,!0);return}this.objectsSettled(t)}this.busy=!1,this.forget(),this.message=this.mediaDrafts.length>0?{tone:`info`,text:this.labels.mediaStayOpen.replace(`{images}`,this.imageNames(this.mediaDrafts))}:this.objectDrafts.length>0?{tone:`info`,text:this.labels.objectsStayOpen.replace(`{objects}`,this.imageNames(this.objectDrafts))}:{tone:`info`,text:i?this.labels.publishDone:this.labels.changesPublished}}async discard(){let e=this.config.page;this.busy=!0;let t=[...e.canDiscard?[[`page.discard`,{id:e.id}]]:[],...this.siteDraft&&this.config.site.discard?[[`site.discard`,{}]]:[],...this.config.navigations?.discard?this.navigationDrafts.map(e=>[`navigation.discard`,{name:e.name}]):[],...this.config.media?.discard?this.mediaDrafts.map(e=>[`media.discard`,{id:e.id}]):[],...this.objectDrafts.filter(e=>e.discard).map(e=>[`${e.type}.discard`,{id:e.id}])];for(let[e,n]of t){let t=await this.action(e,n);if(!t?.ok){this.busy=!1,this.confirming=!1,this.fail(t);return}}this.forget(),e.published&&e.visitorUrl&&new URL(e.visitorUrl,location.href).pathname!==location.pathname?location.assign(e.visitorUrl):e.published||!e.canDiscard?await this.refresh():location.assign(this.config.pages)}async run(e,t){this.state===`error`&&(this.details=!1),this.saving++,this.message={tone:`info`,text:this.labels.saving};let n=await this.action(e,t),r=n?await n.json().catch(()=>null):null;if(this.saving--,n?.ok)return this.saving===0&&(this.message={tone:`info`,text:this.labels.saved},this.saved()),{ok:!0,data:r?.data};let i=r?.errors?.[0]?.message??r?.detail??this.labels.failed;return this.message={tone:`danger`,text:i,reload:n?.status===409},{ok:!1,status:n?.status??0}}objectsSettled(e){let t=new Set(e.map(e=>e.target));this.config={...this.config,objects:(this.config.objects??[]).map(e=>t.has(e.target)?{...e,draft:!1}:e)}}changed(e,t=!1,n=null){let r=this.config.page;e&&(this.undo=[...this.undo,e],ni(this.undoKey,this.undo)),this.config=n?{...this.config,objects:(this.config.objects??[]).map(e=>e.target===n?{...e,draft:!0}:e)}:t?{...this.config,site:{...this.config.site,draft:!0}}:{...this.config,page:{...r,status:r.published?`changed`:`draft`,canPublish:r.mayPublish,canDiscard:r.mayDiscard}}}async undoLast(){this.busy=!0,await this.editing?.flushAll();let e=this.undo.at(-1),t=await this.action(`action.undo`,{id:e});t?.ok?(ni(this.undoKey,this.undo.slice(0,-1)),await this.refresh()):this.fail(t)}refresh(){return Ir(this)}forget(){this.undo=[],ni(this.undoKey,[])}showToolbar(e){(e.view.hasFocus()||this.link)&&(this.toolbar=e,this.requestUpdate())}hideToolbar(e){this.toolbar===e&&!this.link&&(this.toolbar=null)}focusToolbar(){this.renderRoot.querySelector(`.toolbar :is(button, select)`)?.focus()}toolbarView(){let e=this.toolbar;if(!e||e.isDestroyed)return k;let t=this.labels,n=e.view.coordsAtPos(e.state.selection.from),r=n.top<64,i=r?n.bottom:n.top,a=this.renderRoot.querySelector(`.toolbar`)?.offsetWidth||320,o=Math.max(8,Math.min(tt(this,n.left),this.clientWidth-a-8)),s=t=>t(e.chain().focus()).run(),c=t=>!!(e.schema.nodes[t]??e.schema.marks[t]),l=c(`table`)?Hr(e):null,u=[[`bold`,`bold`,t.bold,()=>s(e=>e.toggleBold())],[`italic`,`italic`,t.italic,()=>s(e=>e.toggleItalic())],[`list`,`bulletList`,t.bulletList,()=>s(e=>e.toggleBulletList())],[`ordered`,`orderedList`,t.orderedList,()=>s(e=>e.toggleOrderedList())],[`quote`,`blockquote`,t.quote,()=>s(e=>e.toggleBlockquote())],[`link`,`link`,t.link,()=>this.richLink(e)],...Kr(e,t,s),...e.commands.toggleBlockDirection?[[`direction`,()=>Ur(e),t.otherDirection,()=>s(e=>e.toggleBlockDirection())]]:[],...l?[[`headerRow`,()=>l.row,t.headerRow,()=>s(e=>e.toggleHeaderRow())],[`headerColumn`,()=>l.column,t.headerColumn,()=>s(e=>e.toggleHeaderColumn())]]:[]].filter(([,e])=>typeof e!=`string`||c(e));return E`<div class="toolbar ${r?`below`:``}" role="toolbar" aria-label=${t.formatting}
            style="inset-block-start: ${i}px; inset-inline-start: ${o}px"
            @keydown=${t=>this.toolbarKey(t,e)}
            @focusout=${t=>this.toolbarLeft(t,e)}>
            ${this.headingSelect(e,s)}
            ${this.tableSelect(e,s)}
            ${u.map(([t,n,r,i])=>E`<button type="button" aria-label=${r} title=${r} aria-pressed=${(typeof n==`function`?n():Array.isArray(n)?e.isActive(...n):e.isActive(n))?`true`:`false`}
                    @mousedown=${e=>e.preventDefault()} @click=${i}>${F(t)}</button>`)}
        </div>`}headingSelect(e,t){let n=t=>e.extensionManager.extensions.find(e=>e.name===t),r=n(`heading`)?.options.levels??[],i=n(`textSize`)?.options.sizes??[],a=(this.config?.textSizes??[]).filter(e=>i.includes(e.name));if(r.length===0&&a.length===0)return k;let o=this.labels,s={1:o.heading,2:o.subheading,3:o.smallHeading},c=r.find(t=>e.isActive(`heading`,{level:t})),l=c?`heading:${c}`:`size:${Wr(e)??``}`,u=n=>{let[r,i]=n.target.value.split(`:`);t(t=>r===`heading`?t.setHeading({level:Number(i)}):e.commands.setTextSize?t.setTextSize(i||null):t.setParagraph())},d=(e,t)=>E`<option value=${e} ?selected=${l===e}>${t}</option>`;return E`<select aria-label=${o.textStyle} title=${o.textStyleHint} @change=${u}>
            ${d(`size:`,o.normalText)}
            ${a.map(e=>d(`size:${e.name}`,e.label))}
            ${r.map(e=>d(`heading:${e}`,s[e]))}
        </select>`}tableSelect(e,t){if(!e.schema.nodes.table)return k;let n=this.labels,r=[[`addRowBefore`,n.rowAbove],[`addRowAfter`,n.rowBelow],[`addColumnBefore`,n.columnBefore],[`addColumnAfter`,n.columnAfter],[`deleteRow`,n.deleteRow],[`deleteColumn`,n.deleteColumn]],i=e.can();return E`<select aria-label=${n.rowsAndColumns} title=${n.rowsAndColumns} @change=${e=>{let n=e.target.value;e.target.value=``,n&&t(e=>e[n]())}}>
            <option value="" selected>${n.rowsAndColumns}</option>
            ${r.map(([e,t])=>E`<option value=${e} ?disabled=${!i[e]()}>${t}</option>`)}
        </select>`}toolbarKey(e,t){let n=[...this.renderRoot.querySelectorAll(`.toolbar :is(button, select)`)],r=n.indexOf(this.renderRoot.activeElement);e.key===`Escape`?(e.preventDefault(),t.commands.focus()):(e.key===`ArrowRight`||e.key===`ArrowLeft`)&&(e.preventDefault(),n[(r+(e.key===`ArrowRight`?1:-1)+n.length)%n.length]?.focus())}toolbarLeft(e,t){let n=e.relatedTarget;!this.link&&!(n instanceof Node&&(this.renderRoot.contains(n)||t.view.dom.contains(n)))&&(this.toolbar=null)}richLink(e){let t=e.getAttributes(`link`),n=e.isActive(`link`);this.openLink({withText:!1,href:t.href??``,newWindow:t.target===`_blank`,existing:n,apply:({href:t,newWindow:r,label:i})=>{let a={href:t,target:r?`_blank`:null},o=e.chain().focus();e.state.selection.empty&&!n?o.insertContent({type:`text`,text:i,marks:[{type:`link`,attrs:a}]}):o.extendMarkRange(`link`).setLink(a),o.run()},remove:()=>e.chain().focus().extendMarkRange(`link`).unsetLink().run(),done:()=>e.commands.focus()})}openLink(e){let t=e.href.startsWith(`page:`)?{id:e.href.slice(5),title:``,path:``}:null,n=e.withFile&&e.href.startsWith(`media:`)?{id:e.href.slice(6),name:``}:null;this.link={existing:e.href!==``,...e,query:t||n?``:e.href,page:t,file:n},this.loadPages(),n&&this.loadFileName(n.id),this.showLink()}showLink(){this.updateComplete.then(()=>{this.renderRoot.querySelector(`dialog.link`)?.showModal(),this.renderRoot.querySelector(`dialog.link input`)?.focus()})}async loadFileName(e){try{let t=await fetch(this.config.queries+`media.show?`+new URLSearchParams({id:e}),{headers:{Accept:`application/json`},credentials:`same-origin`}),n=t.ok?await t.json():null;this.link?.file?.id===e&&n?.data?.fileName&&(this.link={...this.link,file:{id:e,name:n.data.fileName}})}catch{}}chooseLinkFile(){let e=this.link;this.renderRoot.querySelector(`dialog.link`)?.close(),this.media.open({kind:`file`,value:e.file?{media:e.file.id}:null,picked:t=>{this.link===e&&t&&(e.file={id:t.id,name:t.fileName??``})},apply:()=>{this.link===e&&(this.link={...e,query:``,page:null})},done:()=>{this.link&&this.showLink()}})}async loadPages(){if(!this.pages){try{let e=await fetch(this.config.queries+`page.tree`,{headers:{Accept:`application/json`},credentials:`same-origin`}),t=e.ok?await e.json():null;this.pages=Zr(t?.data??[],this.config.language)}catch{this.pages=[]}this.requestUpdate()}}linkDialog(){let e=this.link;if(!e)return k;let t=this.labels,n=e.page?this.pages?.find(t=>t.id===e.page.id)??e.page:null,r=e.query.trim(),i=!n&&!e.file&&r!==``&&!Qr(r),a=r.toLowerCase(),o=i&&this.pages?this.pages.filter(e=>e.title.toLowerCase().includes(a)||e.path.includes(a)).slice(0,8):[],s=e.file??null,c=n!==null||s!==null||r!==``&&Qr(r),l=n||e.file?e.openUrl&&e.href===(n?`page:${n.id}`:`media:${e.file.id}`)?e.openUrl:null:c?$r(r):null,u=e=>{this.link={...this.link,...e}};return E`<dialog class="link" aria-labelledby="fb-link-title" @cancel=${e=>{e.preventDefault(),this.closeLink()}}>
            <form @submit=${e=>{e.preventDefault(),this.applyLink(n,r,s)}}>
                <h2 id="fb-link-title">${t.link}</h2>
                ${e.withText?E`<label>${t.linkText}
                    <input type="text" .value=${e.text??``} @input=${e=>u({text:e.target.value})}></label>`:k}
                ${n?E`<div><span class="hint">${t.linkTarget}</span><div class="chosen">
                        <span>${t.linkPage}: ${n.title||n.id} <small>${n.path}</small></span>
                        <button type="button" aria-label=${t.removeLink} title=${t.removeLink}
                            @click=${()=>u({page:null,query:``})}>${F(`close`)}</button></div></div>`:s?E`<div><span class="hint">${t.linkTarget}</span><div class="chosen">
                        <span>${t.linkFile}: ${s.name||s.id}</span>
                        <button type="button" aria-label=${t.removeLink} title=${t.removeLink}
                            @click=${()=>u({file:null,query:``})}>${F(`close`)}</button></div></div>`:E`<label>${t.linkTarget}
                        <input type="text" .value=${e.query} autocomplete="off" aria-describedby="fb-link-hint"
                            @input=${e=>u({query:e.target.value})}></label>
                        <p class="hint" id="fb-link-hint">${t.linkHint}</p>
                        ${e.withFile?E`<button type="button" class="file" @click=${()=>this.chooseLinkFile()}>${F(`file`)}${t.linkChooseFile}</button>`:k}`}
                ${i?E`<ul class="results" aria-label=${t.linkPage}>
                    ${this.pages&&o.length===0?E`<li class="hint">${t.noPages}</li>`:k}
                    ${o.map(e=>E`<li><button type="button" @click=${()=>u({page:e,query:``})}>
                        <span>${e.title}</span><small>${e.path}</small></button></li>`)}
                </ul>`:k}
                <label class="check"><input type="checkbox" .checked=${e.newWindow}
                    @change=${e=>u({newWindow:e.target.checked})}>${t.newWindow}</label>
                <div class="actions">
                    ${l?E`<button type="button" class="open" @click=${()=>nn(l,!0)}>${F(`external`)}${t.openLink}</button>`:k}
                    ${e.existing?E`<button type="button" class="danger" @click=${()=>this.closeLink(e.remove)}>${t.removeLink}</button>`:k}
                    <button type="button" @click=${()=>this.closeLink()}>${t.cancel}</button>
                    <button type="submit" class="primary" ?disabled=${!c}>${t.apply}</button>
                </div>
            </form>
        </dialog>`}openHtml(e){this.htmlEdit={...e,text:e.value??``},this.updateComplete.then(()=>{this.renderRoot.querySelector(`dialog.html`)?.showModal(),this.renderRoot.querySelector(`dialog.html textarea`)?.focus()})}htmlDialog(){let e=this.htmlEdit;if(!e)return k;let t=this.labels;return E`<dialog class="html" aria-labelledby="fb-html-title" @cancel=${e=>{e.preventDefault(),this.closeHtml()}}>
            <form @submit=${t=>{t.preventDefault(),this.closeHtml(()=>e.apply(this.htmlEdit?.text??e.text))}}>
                <h2 id="fb-html-title">${t.html}</h2>
                <label>${t.html}
                    <textarea rows="12" spellcheck="false" autocomplete="off" autocapitalize="off" aria-describedby="fb-html-hint" .value=${e.text}
                        @input=${e=>{this.htmlEdit={...this.htmlEdit,text:e.target.value}}}></textarea></label>
                <p class="hint" id="fb-html-hint">${t.htmlHint}</p>
                <div class="actions">
                    ${e.optional?E`<button type="button" class="danger" @click=${()=>this.closeHtml(e.remove)}>${t.removeHtml}</button>`:k}
                    <button type="button" @click=${()=>this.closeHtml()}>${t.cancel}</button>
                    <button type="submit" class="primary">${t.apply}</button>
                </div>
            </form>
        </dialog>`}closeHtml(e=null){let t=this.htmlEdit;this.renderRoot.querySelector(`dialog.html`)?.close(),this.htmlEdit=null,e?.(),t?.done?.()}openEmbed(e,t){this.embed={url:e,title:t,changed:!1},this.updateComplete.then(()=>{this.renderRoot.querySelector(`dialog.embed`)?.showModal(),this.renderRoot.querySelector(`dialog.embed iframe`)?.focus()})}embedDialog(){let e=this.embed;if(!e)return k;let t=this.labels;return E`<dialog class="embed" aria-labelledby="fb-embed-title" @cancel=${e=>{e.preventDefault(),this.closeEmbed()}}>
            <header>
                <h2 id="fb-embed-title">${e.title}</h2>
                <p class="hint">${t.formDialog}</p>
                <button type="button" aria-label=${t.close} title=${t.close} @click=${()=>this.closeEmbed()}>${F(`close`)}</button>
            </header>
            <iframe src=${e.url} title=${e.title}></iframe>
        </dialog>`}async closeEmbed(){let e=this.embed;if(this.renderRoot.querySelector(`dialog.embed`)?.close(),this.embed=null,!e?.changed)return;let t=this.arranging?.panel,n=t?.id??document.querySelector(`[data-fb-block][data-fb-name="${CSS.escape(this.config.plugin?.block??``)}"]`)?.dataset.fbBlock??null;n&&this.arranging?.remember(n,!!t,t?`entries`:null),await this.refresh()}applyLink(e,t,n=null){let r=this.link;if(n){this.closeLink(()=>r.apply({text:(r.text??``).trim(),href:`media:`+n.id,newWindow:r.newWindow,label:n.name||n.id}));return}let i=e?`page:`+e.id:ei(t)?`https://`+t:t;(e||Qr(t))&&this.closeLink(()=>r.apply({text:(r.text??``).trim(),href:i,newWindow:r.newWindow,label:e?.title||t}))}closeLink(e=null){let t=this.link;this.renderRoot.querySelector(`dialog.link`)?.close(),this.link=null,e?.(),t?.done?.()}action(e,t){return this.send(this.config.actions+e,JSON.stringify(mt(e,t)),`application/json`)}async send(e,t,n=null){let r={Accept:`application/json`,"X-CSRF-Token":this.config.csrf??``};n&&(r[`Content-Type`]=n);try{return await fetch(e,{method:`POST`,headers:r,body:t,credentials:`same-origin`})}catch{return null}}async fail(e,t=!1){this.busy=!1;let n=e?await e.json().catch(()=>null):null,r=n?.detail??this.labels.failed,i=Array.isArray(n?.errors)?n.errors:[];t&&i.length>0?(this.problemsText=r,this.problems=Dr(i,this.config.page,this.config.language),this.message={tone:`info`,text:`${r} ${i.length===1?this.labels.oneProblem:this.labels.problems.replace(`{count}`,i.length)}`},this.details=!0):this.message={tone:`danger`,text:r}}};customElements.define(`fb-editor-bar`,si);var ci=document.getElementById(`fb-edit-config`);ci&&jr(JSON.parse(ci.textContent??`{}`));