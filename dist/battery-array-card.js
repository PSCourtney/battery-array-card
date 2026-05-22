function t(t,e,i,o){var s,n=arguments.length,r=n<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,o);else for(var a=t.length-1;a>=0;a--)(s=t[a])&&(r=(n<3?s(r):n>3?s(e,i,r):s(e,i))||r);return n>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),s=new WeakMap;let n=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=s.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(e,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new n(i,t,o)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,o))(e)})(t):t,{is:c,defineProperty:l,getOwnPropertyDescriptor:h,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:_}=Object,u=globalThis,f=u.trustedTypes,g=f?f.emptyScript:"",m=u.reactiveElementPolyfillSupport,$=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!c(t,e),b={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,e);void 0!==o&&l(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){const{get:o,set:s}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:o,set(e){const n=o?.call(this);s?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty($("elementProperties")))return;const t=_(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,o)=>{if(i)t.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of o){const o=document.createElement("style"),s=e.litNonce;void 0!==s&&o.setAttribute("nonce",s),o.textContent=i.cssText,t.appendChild(o)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(void 0!==o&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(o):this.setAttribute(o,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,o=i._$Eh.get(t);if(void 0!==o&&this._$Em!==o){const t=i.getPropertyOptions(o),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=o;const n=s.fromAttribute(e,t.type);this[o]=n??this._$Ej?.get(o)??n,this._$Em=null}}requestUpdate(t,e,i,o=!1,s){if(void 0!==t){const n=this.constructor;if(!1===o&&(s=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??v)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:o,wrapped:s},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==s||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===o&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,o=this[e];!0!==t||this._$AL.has(e)||void 0===o||this.C(e,void 0,i,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[$("elementProperties")]=new Map,x[$("finalized")]=new Map,m?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const A=globalThis,w=t=>t,E=A.trustedTypes,C=E?E.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+k,P=`<${M}>`,O=document,H=()=>O.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,L=Array.isArray,U="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,N=/>/g,B=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,I=/"/g,j=/^(?:script|style|textarea|title)$/i,F=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),W=F(1),q=F(2),V=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),G=new WeakMap,Y=O.createTreeWalker(O,129);function J(t,e){if(!L(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(e):e}const Z=(t,e)=>{const i=t.length-1,o=[];let s,n=2===e?"<svg>":3===e?"<math>":"",r=R;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,h=0;for(;h<i.length&&(r.lastIndex=h,c=r.exec(i),null!==c);)h=r.lastIndex,r===R?"!--"===c[1]?r=z:void 0!==c[1]?r=N:void 0!==c[2]?(j.test(c[2])&&(s=RegExp("</"+c[2],"g")),r=B):void 0!==c[3]&&(r=B):r===B?">"===c[0]?(r=s??R,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,a=c[1],r=void 0===c[3]?B:'"'===c[3]?I:D):r===I||r===D?r=B:r===z||r===N?r=R:(r=B,s=void 0);const d=r===B&&t[e+1].startsWith("/>")?" ":"";n+=r===R?i+P:l>=0?(o.push(a),i.slice(0,l)+S+i.slice(l)+k+d):i+k+(-2===l?e:d)}return[J(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),o]};class Q{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let s=0,n=0;const r=t.length-1,a=this.parts,[c,l]=Z(t,e);if(this.el=Q.createElement(c,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=Y.nextNode())&&a.length<r;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(S)){const e=l[n++],i=o.getAttribute(t).split(k),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:s,name:r[2],strings:i,ctor:"."===r[1]?ot:"?"===r[1]?st:"@"===r[1]?nt:it}),o.removeAttribute(t)}else t.startsWith(k)&&(a.push({type:6,index:s}),o.removeAttribute(t));if(j.test(o.tagName)){const t=o.textContent.split(k),e=t.length-1;if(e>0){o.textContent=E?E.emptyScript:"";for(let i=0;i<e;i++)o.append(t[i],H()),Y.nextNode(),a.push({type:2,index:++s});o.append(t[e],H())}}}else if(8===o.nodeType)if(o.data===M)a.push({type:2,index:s});else{let t=-1;for(;-1!==(t=o.data.indexOf(k,t+1));)a.push({type:7,index:s}),t+=k.length-1}s++}}static createElement(t,e){const i=O.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,o){if(e===V)return e;let s=void 0!==o?i._$Co?.[o]:i._$Cl;const n=T(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),void 0===n?s=void 0:(s=new n(t),s._$AT(t,i,o)),void 0!==o?(i._$Co??=[])[o]=s:i._$Cl=s),void 0!==s&&(e=X(t,s._$AS(t,e.values),s,o)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,o=(t?.creationScope??O).importNode(e,!0);Y.currentNode=o;let s=Y.nextNode(),n=0,r=0,a=i[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new et(s,s.nextSibling,this,t):1===a.type?e=new a.ctor(s,a.name,a.strings,this,t):6===a.type&&(e=new rt(s,this,t)),this._$AV.push(e),a=i[++r]}n!==a?.index&&(s=Y.nextNode(),n++)}return Y.currentNode=O,o}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,o){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),T(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==V&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>L(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,o="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(e);else{const t=new tt(o,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=G.get(t.strings);return void 0===e&&G.set(t.strings,e=new Q(t)),e}k(t){L(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const s of t)o===e.length?e.push(i=new et(this.O(H()),this.O(H()),this,this.options)):i=e[o],i._$AI(s),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,o,s){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(t,e=this,i,o){const s=this.strings;let n=!1;if(void 0===s)t=X(this,t,e,0),n=!T(t)||t!==this._$AH&&t!==V,n&&(this._$AH=t);else{const o=t;let r,a;for(t=s[0],r=0;r<s.length-1;r++)a=X(this,o[i+r],e,r),a===V&&(a=this._$AH[r]),n||=!T(a)||a!==this._$AH[r],a===K?t=K:t!==K&&(t+=(a??"")+s[r+1]),this._$AH[r]=a}n&&!o&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ot extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}class st extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}}class nt extends it{constructor(t,e,i,o,s){super(t,e,i,o,s),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??K)===V)return;const i=this._$AH,o=t===K&&i!==K||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==K&&(i===K||o);o&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}let rt=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}};const at=A.litHtmlPolyfillSupport;at?.(Q,et),(A.litHtmlVersions??=[]).push("3.3.2");const ct=globalThis;let lt=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const o=i?.renderBefore??e;let s=o._$litPart$;if(void 0===s){const t=i?.renderBefore??null;o._$litPart$=s=new et(e.insertBefore(H(),t),t,void 0,i??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}};lt._$litElement$=!0,lt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:lt});const ht=ct.litElementPolyfillSupport;ht?.({LitElement:lt}),(ct.litElementVersions??=[]).push("4.2.2");const dt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:v},_t=(t=pt,e,i)=>{const{kind:o,metadata:s}=i;let n=globalThis.litPropertyMetadata.get(s);if(void 0===n&&globalThis.litPropertyMetadata.set(s,n=new Map),"setter"===o&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),"accessor"===o){const{name:o}=i;return{set(i){const s=e.get.call(this);e.set.call(this,i),this.requestUpdate(o,s,t,!0,i)},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===o){const{name:o}=i;return function(i){const s=this[o];e.call(this,i),this.requestUpdate(o,s,t,!0,i)}}throw Error("Unsupported decorator location: "+o)};function ut(t){return(e,i)=>"object"==typeof i?_t(t,e,i):((t,e,i)=>{const o=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),o?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ft(t){return ut({...t,state:!0,attribute:!1})}var gt,mt,$t;($t=gt||(gt={})).language="language",$t.system="system",$t.comma_decimal="comma_decimal",$t.decimal_comma="decimal_comma",$t.space_comma="space_comma",$t.none="none",function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(mt||(mt={}));var yt=["closed","locked","off"],vt=function(t,e,i,o){o=o||{},i=i??{};var s=new Event(e,{bubbles:void 0===o.bubbles||o.bubbles,cancelable:Boolean(o.cancelable),composed:void 0===o.composed||o.composed});return s.detail=i,t.dispatchEvent(s),s},bt=function(t){vt(window,"haptic",t)};function xt(t){return void 0!==t&&"none"!==t.action}const At="battery-array-card",wt="battery-array-card-editor";class Et{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}const Ct=(t,e)=>{t.dispatchEvent(new CustomEvent("action",{bubbles:!0,composed:!0,detail:{action:e}}))},St=(Ot=class extends Et{constructor(t){if(super(t),3!==t.type)throw new Error("actionHandler must be used as a property binding (.actionHandler=...)")}update(t,[e]){return((t,e)=>{const i=`${e.disabled?"d":""}${e.hasHold?"h":""}${e.hasDoubleClick?"x":""}`;if(t.__ahKey===i)return;if(t.__ahCleanup?.(),e.disabled)return t.__ahKey=i,void(t.__ahCleanup=()=>{delete t.__ahCleanup,delete t.__ahKey});let o,s,n=!1,r=0;const a=()=>{n=!1,e.hasHold&&(o=window.setTimeout(()=>{n=!0,o=void 0,Ct(t,"hold")},500))},c=()=>{void 0!==o&&(clearTimeout(o),o=void 0)},l=i=>{if(i.stopPropagation(),n)n=!1;else if(e.hasDoubleClick){const e=Date.now();e-r<250?(r=0,void 0!==s&&(clearTimeout(s),s=void 0),Ct(t,"double_tap")):(r=e,s=window.setTimeout(()=>{s=void 0,r=0,Ct(t,"tap")},250))}else Ct(t,"tap")};t.addEventListener("pointerdown",a),t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("click",l),t.__ahKey=i,t.__ahCleanup=()=>{t.removeEventListener("pointerdown",a),t.removeEventListener("pointerup",c),t.removeEventListener("pointercancel",c),t.removeEventListener("click",l),void 0!==o&&clearTimeout(o),void 0!==s&&clearTimeout(s),delete t.__ahCleanup,delete t.__ahKey}})(t.element,e??{}),V}render(t){}},(...t)=>({_$litDirective$:Ot,values:t})),kt=t=>!!t&&"object"==typeof t&&!!t.action&&"none"!==t.action,Mt=[{name:"title",selector:{text:{}}},{name:"demo_mode",selector:{boolean:{}}},{name:"hide_idle",selector:{boolean:{}}},{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}},{name:"double_tap_action",selector:{ui_action:{}}}],Pt=[{name:"name",selector:{text:{}}},{name:"soc_entity",selector:{entity:{domain:"sensor"}}},{name:"charge_entity",selector:{entity:{domain:"sensor"}}},{name:"discharge_entity",selector:{entity:{domain:"sensor"}}},{name:"tap_action",selector:{ui_action:{}}},{name:"hold_action",selector:{ui_action:{}}},{name:"double_tap_action",selector:{ui_action:{}}}];var Ot;let Ht=class extends lt{constructor(){super(...arguments),this._batteryLabel=t=>({name:"Battery name",soc_entity:"State-of-charge sensor (%)",charge_entity:"Charge power sensor (W) — optional",discharge_entity:"Discharge power sensor (W) — optional",tap_action:"Tap action",hold_action:"Hold action",double_tap_action:"Double-tap action"}[t.name]??t.name),this._cardLabel=t=>({title:"Title (optional)",demo_mode:"Demo mode (preview with fake values)",hide_idle:"Hide idle state label",tap_action:"Default tap action",hold_action:"Default hold action",double_tap_action:"Default double-tap action"}[t.name]??t.name),this._cardFormChanged=t=>{const e=t.detail.value,i={...this._config};e.title&&e.title.length>0?i.title=e.title:delete i.title,!0===e.demo_mode?i.demo_mode=!0:delete i.demo_mode,!0===e.hide_idle?i.hide_idle=!0:delete i.hide_idle,kt(e.tap_action)?i.tap_action=e.tap_action:delete i.tap_action,kt(e.hold_action)?i.hold_action=e.hold_action:delete i.hold_action,kt(e.double_tap_action)?i.double_tap_action=e.double_tap_action:delete i.double_tap_action,this._save(i)},this._addBattery=()=>{const t=[...this._config.batteries??[]];t.push({name:"New Battery",soc_entity:""}),this._save({...this._config,batteries:t})}}connectedCallback(){super.connectedCallback(),(async()=>{if(!(customElements.get("ha-form")&&customElements.get("ha-entity-picker")&&customElements.get("ha-expansion-panel"))){try{customElements.get("ha-form")||customElements.get("hui-button-card")?.getConfigElement?.(),customElements.get("ha-entity-picker")||customElements.get("hui-entities-card")?.getConfigElement?.()}catch{}if(!customElements.get("ha-form"))try{await(window.loadCardHelpers?.())}catch{}}})()}setConfig(t){this._config=t}render(){if(!this._config)return W``;const t=this._config.batteries??[],e={title:this._config.title??"",demo_mode:!0===this._config.demo_mode,hide_idle:!0===this._config.hide_idle,tap_action:this._config.tap_action,hold_action:this._config.hold_action,double_tap_action:this._config.double_tap_action};return W`
      <div class="root">
        <ha-form
          .hass=${this.hass}
          .data=${e}
          .schema=${Mt}
          .computeLabel=${this._cardLabel}
          @value-changed=${this._cardFormChanged}
        ></ha-form>

        <div class="state-colors">
          ${this._renderStateColor("charging_color","Charging color","#22c55e")}
          ${this._renderStateColor("discharging_color","Discharging color","#f97316")}
          ${this._renderStateColor("idle_color","Idle color","#9a9aa3")}
        </div>

        ${0===t.length?W`<div class="hint">
              No batteries yet — click below to add one.
            </div>`:t.map((t,e)=>this._renderBatteryPanel(t,e))}

        <button class="add" @click=${this._addBattery}>+ Add Battery</button>
      </div>
    `}_renderBatteryPanel(t,e){const i={name:t.name??"",soc_entity:t.soc_entity??"",charge_entity:t.charge_entity??"",discharge_entity:t.discharge_entity??"",tap_action:t.tap_action,hold_action:t.hold_action,double_tap_action:t.double_tap_action},o=t.name?.trim()||`Battery ${e+1}`,s=t.soc_entity||"—";return W`
      <ha-expansion-panel outlined class="battery-expander">
        <div slot="header" class="exp-header">
          <span class="exp-title">${o}</span>
          <span class="exp-meta exp-entity">${s}</span>
          <button
            class="remove icon"
            title="Remove battery"
            @click=${t=>this._removeBatteryClick(t,e)}
          >×</button>
        </div>

        <div class="exp-body">
          <ha-form
            .hass=${this.hass}
            .data=${i}
            .schema=${Pt}
            .computeLabel=${this._batteryLabel}
            @value-changed=${t=>this._batteryFormChanged(e,t.detail.value)}
          ></ha-form>

          <label class="color-row">
            <span>Color (active accent)</span>
            <input
              type="color"
              .value=${t.color??"#fbbf24"}
              @change=${t=>this._setBatteryColor(e,t.target.value)}
            />
            ${t.color?W`<button
                  class="clear"
                  title="Reset to default"
                  @click=${()=>this._setBatteryColor(e,void 0)}
                >reset</button>`:K}
          </label>
        </div>
      </ha-expansion-panel>
    `}_save(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}_removeBatteryClick(t,e){t.stopPropagation();const i=[...this._config.batteries??[]];i.splice(e,1),this._save({...this._config,batteries:i})}_batteryFormChanged(t,e){const i=[...this._config.batteries??[]],o={...i[t],soc_entity:e.soc_entity??""};e.name&&e.name.length>0?o.name=e.name:delete o.name,e.charge_entity&&e.charge_entity.length>0?o.charge_entity=e.charge_entity:delete o.charge_entity,e.discharge_entity&&e.discharge_entity.length>0?o.discharge_entity=e.discharge_entity:delete o.discharge_entity,kt(e.tap_action)?o.tap_action=e.tap_action:delete o.tap_action,kt(e.hold_action)?o.hold_action=e.hold_action:delete o.hold_action,kt(e.double_tap_action)?o.double_tap_action=e.double_tap_action:delete o.double_tap_action,i[t]=o,this._save({...this._config,batteries:i})}_renderStateColor(t,e,i){const o=this._config?.[t];return W`
      <label class="color-row">
        <span>${e}</span>
        <input
          type="color"
          .value=${o??i}
          @change=${e=>this._setCardColor(t,e.target.value)}
        />
        ${o?W`<button
              class="clear"
              title="Reset to default (SOC / per-battery)"
              @click=${()=>this._setCardColor(t,void 0)}
            >reset</button>`:K}
      </label>
    `}_setCardColor(t,e){const i={...this._config};void 0===e||""===e?delete i[t]:i[t]=e,this._save(i)}_setBatteryColor(t,e){const i=[...this._config.batteries??[]],o={...i[t]};void 0===e||""===e?delete o.color:o.color=e,i[t]=o,this._save({...this._config,batteries:i})}};Ht.styles=r`
    :host {
      display: block;
    }
    .root {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
    }
    .hint {
      font-size: 13px;
      color: var(--secondary-text-color);
      padding: 4px 0;
    }
    ha-textfield {
      width: 100%;
    }
    ha-expansion-panel {
      border-radius: 8px;
      --expansion-panel-summary-padding: 0 12px;
      --expansion-panel-content-padding: 0 12px 12px;
    }
    .exp-header {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .exp-title {
      flex: 0 0 auto;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .exp-meta {
      flex: 1 1 auto;
      min-width: 0;
      color: var(--secondary-text-color);
      font-size: 12px;
      text-align: right;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .exp-entity {
      font-family: ui-monospace, "SF Mono", Consolas, monospace;
      font-size: 11px;
    }
    .remove.icon {
      flex: 0 0 auto;
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 22px;
      line-height: 1;
      padding: 4px 8px;
      border-radius: 4px;
    }
    .remove.icon:hover {
      color: var(--error-color, #db4437);
      background: var(--secondary-background-color);
    }
    .exp-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 8px;
    }
    .add {
      padding: 10px;
      cursor: pointer;
      background: transparent;
      border: 1px dashed var(--divider-color);
      border-radius: 6px;
      color: var(--primary-text-color);
      font: inherit;
      text-align: center;
    }
    .add:hover {
      background: var(--secondary-background-color);
    }
    .color-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .color-row span {
      font-size: 13px;
      color: var(--primary-text-color);
    }
    .color-row input[type="color"] {
      width: 48px;
      height: 36px;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      cursor: pointer;
      padding: 2px;
      background: transparent;
    }
    .clear {
      background: transparent;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      cursor: pointer;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 4px 8px;
    }
    .clear:hover {
      color: var(--error-color, #db4437);
    }
  `,t([ut({attribute:!1})],Ht.prototype,"hass",void 0),t([ft()],Ht.prototype,"_config",void 0),Ht=t([dt(wt)],Ht);const Tt=new Set(["unavailable","unknown"]);console.info("%c BATTERY-ARRAY-CARD %c v1.0.0 ","color: white; background: #16a34a; font-weight: 700;","color: #16a34a; background: white; font-weight: 700;");const Lt=window;Lt.customCards=Lt.customCards||[],Lt.customCards.push({type:At,name:"Battery Array Card",description:"Visualize battery banks: state-of-charge and charge/discharge power",preview:!1});const Ut="var(--divider-color, #3a3a44)",Rt="var(--secondary-text-color, #c4c4cc)",zt="var(--secondary-text-color, #9a9aa3)",Nt="var(--primary-text-color, #ffffff)",Bt="ui-monospace, 'SF Mono', 'JetBrains Mono', Consolas, monospace",Dt="-apple-system, 'Segoe UI', Roboto, sans-serif",It=116,jt=154;let Ft=class extends lt{static async getConfigElement(){return document.createElement(wt)}static getStubConfig(){return{batteries:[{name:"House Bank",soc_entity:"",charge_entity:"",discharge_entity:""}]}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!Array.isArray(t.batteries))throw new Error("`batteries` must be a list");this._config=t}getCardSize(){return 1+2*(this._config?.batteries?.length??1)}_isOffline(t){if(!t)return!0;const e=this.hass?.states[t];return!e||Tt.has(e.state)}_num(t){if(!t)return 0;const e=this.hass?.states[t];if(!e||Tt.has(e.state))return 0;const i=parseFloat(e.state);return Number.isFinite(i)?i:0}_actionTarget(t,e){const i=t?.tap_action,o=t?.hold_action,s=t?.double_tap_action,n=t?.entity||e;let r=i;return!r&&n&&(r={action:"more-info"}),r||xt(o)||xt(s)?{config:{entity:n,tap_action:r,hold_action:o,double_tap_action:s},hasHold:xt(o),hasDouble:xt(s)}:null}_handleAction(t,e){this.hass&&t.detail?.action&&function(t,e,i,o){var s;"double_tap"===o&&i.double_tap_action?s=i.double_tap_action:"hold"===o&&i.hold_action?s=i.hold_action:"tap"===o&&i.tap_action&&(s=i.tap_action),function(t,e,i,o){if(o||(o={action:"more-info"}),!o.confirmation||o.confirmation.exemptions&&o.confirmation.exemptions.some(function(t){return t.user===e.user.id})||(bt("warning"),confirm(o.confirmation.text||"Are you sure you want to "+o.action+"?")))switch(o.action){case"more-info":(i.entity||i.camera_image)&&vt(t,"hass-more-info",{entityId:i.entity?i.entity:i.camera_image});break;case"navigate":o.navigation_path&&function(t,e,i){void 0===i&&(i=!1),i?history.replaceState(null,"",e):history.pushState(null,"",e),vt(window,"location-changed",{replace:i})}(0,o.navigation_path);break;case"url":o.url_path&&window.open(o.url_path);break;case"toggle":i.entity&&(function(t,e){!function(t,e,i){void 0===i&&(i=!0);var o,s=function(t){return t.substr(0,t.indexOf("."))}(e),n="group"===s?"homeassistant":s;switch(s){case"lock":o=i?"unlock":"lock";break;case"cover":o=i?"open_cover":"close_cover";break;default:o=i?"turn_on":"turn_off"}t.callService(n,o,{entity_id:e})}(t,e,yt.includes(t.states[e].state))}(e,i.entity),bt("success"));break;case"call-service":if(!o.service)return void bt("failure");var s=o.service.split(".",2);e.callService(s[0],s[1],o.service_data,o.target),bt("success");break;case"fire-dom-event":vt(t,"ll-custom",o)}}(t,e,i,s)}(this,this.hass,e,t.detail.action)}_demoHash(t){return(2654435761*t>>>0)%100}_demoBattery(t){const e=this._demoHash(137*t+7),i=this._demoHash(271*t+13),o=80+30*this._demoHash(53*t+29);return i<40?{soc:e,charging:!0,discharging:!1,watts:o}:i<75?{soc:e,charging:!1,discharging:!0,watts:o}:{soc:e,charging:!1,discharging:!1,watts:0}}_batteryState(t,e){if(!0===this._config?.demo_mode)return{...this._demoBattery(e),offline:!1};const i=this._isOffline(t.soc_entity),o=this._num(t.soc_entity),s=this._num(t.charge_entity),n=this._num(t.discharge_entity),r=s>0&&s>=n,a=n>0&&n>s;return{soc:o,charging:r,discharging:a,watts:r?s:a?n:0,offline:i}}_socColor(t){return t>=65?"#22c55e":t>=40?"#fbbf24":t>=15?"#f97316":"#ef4444"}_socIconPath(t){return t>=90?"M464 160c8.8 0 16 7.2 16 16l0 160c0 8.8-7.2 16-16 16L80 352c-8.8 0-16-7.2-16-16l0-160c0-8.8 7.2-16 16-16l384 0zM80 96C35.8 96 0 131.8 0 176L0 336c0 44.2 35.8 80 80 80l384 0c44.2 0 80-35.8 80-80l0-16c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l0-16c0-44.2-35.8-80-80-80L80 96zm368 96L96 192l0 128 352 0 0-128z":t>=65?"M464 160c8.8 0 16 7.2 16 16l0 160c0 8.8-7.2 16-16 16L80 352c-8.8 0-16-7.2-16-16l0-160c0-8.8 7.2-16 16-16l384 0zM80 96C35.8 96 0 131.8 0 176L0 336c0 44.2 35.8 80 80 80l384 0c44.2 0 80-35.8 80-80l0-16c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l0-16c0-44.2-35.8-80-80-80L80 96zm272 96L96 192l0 128 256 0 0-128z":t>=40?"M464 160c8.8 0 16 7.2 16 16l0 160c0 8.8-7.2 16-16 16L80 352c-8.8 0-16-7.2-16-16l0-160c0-8.8 7.2-16 16-16l384 0zM80 96C35.8 96 0 131.8 0 176L0 336c0 44.2 35.8 80 80 80l384 0c44.2 0 80-35.8 80-80l0-16c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l0-16c0-44.2-35.8-80-80-80L80 96zm208 96L96 192l0 128 192 0 0-128z":t>=15?"M464 160c8.8 0 16 7.2 16 16l0 160c0 8.8-7.2 16-16 16L80 352c-8.8 0-16-7.2-16-16l0-160c0-8.8 7.2-16 16-16l384 0zM80 96C35.8 96 0 131.8 0 176L0 336c0 44.2 35.8 80 80 80l384 0c44.2 0 80-35.8 80-80l0-16c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l0-16c0-44.2-35.8-80-80-80L80 96zm112 96l-96 0 0 128 96 0 0-128z":"M80 160c-8.8 0-16 7.2-16 16l0 160c0 8.8 7.2 16 16 16l384 0c8.8 0 16-7.2 16-16l0-160c0-8.8-7.2-16-16-16L80 160zM0 176c0-44.2 35.8-80 80-80l384 0c44.2 0 80 35.8 80 80l0 16c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32l0 16c0 44.2-35.8 80-80 80L80 416c-44.2 0-80-35.8-80-80L0 176z"}render(){if(!this._config||!this.hass)return W``;const t=this._config.batteries??[],e=this._config.title?.trim(),i=e?56:16,o=i+(t.length||1)*It+24;return W`
      <ha-card>
        <svg
          viewBox="0 0 ${560} ${o}"
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          ${e?this._renderTitle(e):q``}
          ${0===t.length?this._renderEmpty(o):t.map((t,e)=>this._renderBattery(t,e,i+e*It))}
        </svg>
      </ha-card>
    `}_renderTitle(t){return q`
      <text
        x=${30}
        y="38"
        style="fill: ${Nt}"
        font-family=${Dt}
        font-size="22"
        letter-spacing="3"
        font-weight="700"
      >${t.toUpperCase()}</text>
      <line
        x1=${30}
        y1="50"
        x2=${530}
        y2="50"
        style="stroke: ${Ut}"
        stroke-width="1.25"
      />
    `}_renderBattery(t,e,i){const{soc:o,charging:s,discharging:n,watts:r,offline:a}=this._batteryState(t,e),c=a?void 0:s?this._config?.charging_color||void 0:n?this._config?.discharging_color||void 0:this._config?.idle_color||void 0,l=t.color??c??this._socColor(o),h=!a&&(s||n),d=a?"var(--disabled-text-color, #7a7a85)":l,p=a?.6:h?1:.82,_=i+28,u=_+11.25,f=a?Rt:Nt,g=a?"OFFLINE":s?"CHARGING":n?"DISCHARGING":"IDLE",m=a?zt:h?l:c??zt,$=!(!a&&!s&&!n&&!0===this._config?.hide_idle),y=a?zt:l,v=a?"—":String(Math.round(o)),b=a?0:Math.min(1,Math.max(0,o/100)),x=r>=1e3,A=x?(r/1e3).toFixed(2):String(Math.round(r)),w=x?" kW":" W",E=this._actionTarget(t,t.soc_entity),C=q`
      <svg
        class="batt-icon"
        x=${30}
        y=${_}
        width=${104}
        height=${60}
        viewBox=${"0 0 576 512"}
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d=${this._socIconPath(o)}
          style="fill: ${d}"
          opacity=${p}
        />
      </svg>

      ${a?q`
              <line
                x1=${42}
                y1=${_+8}
                x2=${122}
                y2=${_+60-8}
                style="stroke: ${zt}"
                stroke-width="5"
                stroke-linecap="round"
              />
            `:q``}

      ${!a&&s?this._renderOverlay("0 0 448 512","M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z",48.25,u,l):q``}
      ${!a&&n?this._renderOverlay("0 0 384 512","M214.6 470.6c-12.5 12.5-32.8 12.5-45.3 0l-160-160c-9.2-9.2-11.9-22.9-6.9-34.9S19.1 256 32 256l96 0 0-176c0-26.5 21.5-48 48-48l32 0c26.5 0 48 21.5 48 48l0 176 96 0c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-160 160z",48.25,u,l):q``}

      <text
        x=${jt}
        y=${i+44}
        style="fill: ${f}"
        font-family=${Dt}
        font-size="22"
        letter-spacing="3"
        font-weight="700"
      >${(t.name??"").toUpperCase()}</text>
      ${$?q`
              <text
                x=${jt}
                y=${i+66}
                style="fill: ${m}"
                font-family=${Dt}
                font-size="13"
                letter-spacing="2"
                font-weight="600"
              >${g}</text>
            `:q``}

      ${a?q``:q`
              <rect
                x=${jt}
                y=${i+80}
                width=${260}
                height="6"
                rx="3"
                style="fill: ${Ut}"
              />
              ${b>.01?q`
                      <rect
                        x=${jt}
                        y=${i+80}
                        width=${260*b}
                        height="6"
                        rx="3"
                        style="fill: ${l}"
                      />
                    `:q``}
            `}

      <text
        x=${530}
        y=${i+50}
        text-anchor="end"
        style="fill: ${y}"
        font-family=${Bt}
        font-size="36"
        font-weight="600"
        letter-spacing="-0.5"
      >${v}<tspan
          font-size="18"
          style="fill: ${zt}"
          letter-spacing="0"
          font-weight="500"
        > %</tspan></text>

      ${a||r<=0?q``:q`
              <text
                x=${530}
                y=${i+82}
                text-anchor="end"
                style="fill: ${l}"
                font-family=${Bt}
                font-size="22"
                font-weight="600"
                letter-spacing="-0.5"
              >${A}<tspan
                  font-size="14"
                  style="fill: ${zt}"
                  letter-spacing="0"
                  font-weight="500"
                >${w}</tspan></text>
            `}
    `,S=q`
      <line
        x1=${30}
        y1=${i+It}
        x2=${530}
        y2=${i+It}
        style="stroke: ${Ut}"
        stroke-width="1.25"
      />
    `;return q`
      ${E?q`
              <g
                class="batt-row interactive"
                @action=${t=>this._handleAction(t,E.config)}
                .actionHandler=${St({hasHold:E.hasHold,hasDoubleClick:E.hasDouble})}
              >
                <rect
                  x=${30}
                  y=${i+4}
                  width=${500}
                  height=${108}
                  fill="transparent"
                />
                ${C}
              </g>
            `:C}
      ${S}
    `}_renderOverlay(t,e,i,o,s){return q`
      <circle cx=${i} cy=${o} r=${9} style="fill: ${Nt}" />
      <svg
        x=${i-5.5}
        y=${o-5.5}
        width=${11}
        height=${11}
        viewBox=${t}
        preserveAspectRatio="xMidYMid meet"
      >
        <path d=${e} style="fill: ${s}" />
      </svg>
    `}_renderEmpty(t){return q`
      <text
        x=${280}
        y=${t/2}
        text-anchor="middle"
        style="fill: ${Rt}"
        font-family=${Dt}
        font-size="20"
        letter-spacing="3"
        font-weight="600"
      >NO BATTERIES CONFIGURED</text>
    `}};Ft.styles=r`
    :host {
      display: block;
    }
    ha-card {
      padding: 0;
      overflow: hidden;
    }
    svg {
      width: 100%;
      height: auto;
      display: block;
    }
    .batt-icon {
      transition: opacity 0.18s ease;
    }
    .batt-row.interactive {
      cursor: pointer;
    }
    .batt-row.interactive:hover .batt-icon {
      opacity: 0.82;
    }
  `,t([ut({attribute:!1})],Ft.prototype,"hass",void 0),t([ft()],Ft.prototype,"_config",void 0),Ft=t([dt(At)],Ft);export{Ft as BatteryArrayCard};
