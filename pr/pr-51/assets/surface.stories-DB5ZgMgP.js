import{i as e}from"./preload-helper-B45gAKPr.js";import{ct as t,dt as n,ft as r,lt as i,mt as a,pt as o,st as s,ut as c}from"./iframe-BB9xmS2p.js";import{A as l,C as u,D as d,G as f,K as p,L as m,M as h,N as g,O as _,S as v,U as ee,V as y,X as te,_ as ne,b,g as x,j as re,m as ie,q as S,t as ae,v as C,w as oe,x as se,y as w}from"./cosmoz-slideout-panel-BHS4hyiE.js";import{n as ce,r as T,t as E}from"./story-docs-CVcPOcP0.js";import{n as D,t as le}from"./trusted-6AwRJoKi.js";import{a as O,c as ue,n as k,r as de,s as fe}from"./chrome-CH8cwJk6.js";import{t as pe}from"./cosmoz-slideout-BW55Ry_N.js";import{a as me,n as he,r as ge}from"./arg-types-BmyTjPTH.js";var A,_e=e((()=>{a(),h(),s(),A=l(class extends re{constructor(e){if(super(e),e.type!==g.PROPERTY&&e.type!==g.ATTRIBUTE&&e.type!==g.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!i(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[n]){if(n===r||n===c)return n;let i=e.element,a=e.name;if(e.type===g.PROPERTY){if(n===i[a])return r}else if(e.type===g.BOOLEAN_ATTRIBUTE){if(!!n===i.hasAttribute(a))return r}else if(e.type===g.ATTRIBUTE&&i.getAttribute(a)===n+``)return r;return t(e),n}})})),j,M,N=e((()=>{O(),b(),a(),se(),j=(e,{hint:t,label:n,invalid:r,errorMessage:i,compact:a,required:s})=>o`
		<!-- label: hidden in compact mode -->
		${v(!a&&n,()=>o`<label for="input" part="label"
					>${n}
					${v(s,()=>o`<span class="required">*</span>`)}
				</label>`)}
		<div class="wrap" part="wrap">
			<slot name="prefix"></slot>
			<div class="control" part="control">
				<slot name="control"></slot>
				${e}
			</div>
			<!-- compact: tooltip always visible, red icon when invalid -->
			${v(a&&r&&i,()=>o`<cosmoz-tooltip
						placement="top"
						description=${i}
						delay="300"
					>
						${ue({width:`16px`,height:`16px`})}
					</cosmoz-tooltip>`)}

			<slot name="suffix"></slot>
		</div>
		<!-- hint: visible when valid, hidden when invalid or compact -->
		${v(!a&&t&&!r,()=>o`<span class="hint" part="hint">${t}</span>`)}
		<!-- error: replaces hint when invalid, hidden in compact -->
		${v(!a&&r&&i,()=>o`<span class="error" part="error">${i}</span>`)}
	`,M=[`autocomplete`,`readonly`,`disabled`,`maxlength`,`invalid`]})),P,F=e((()=>{ie(),P=x`
	/* === Host === */

	:host {
		display: flex;
		flex-direction: column;
		gap: calc(var(--cz-spacing) * 1.5);
		position: relative;
		--control-height: var(--cz-control-height-md);
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		font-family: var(--cz-font-body);
	}

	:host(:not([compact])) {
		margin-bottom: calc(var(--cz-spacing) * 3);
	}

	:host(:focus-within) {
		caret-color: var(--cz-color-text-primary);
	}

	:host([disabled]) .wrap {
		color: var(--cz-color-text-disabled);
		background: var(--cz-color-bg-disabled-subtle);
		box-shadow: inset 0 0 0 1px var(--cz-color-border-disabled);
		cursor: not-allowed;
	}

	:host([disabled]) #input {
		color: var(--cz-color-text-disabled);
		cursor: not-allowed;
	}

	:host([readonly]) .wrap {
		background: var(--cz-color-bg-secondary);
		box-shadow: inset 0 0 0 1px var(--cz-color-border-secondary);
	}

	:host([invalid]) {
		caret-color: var(--cz-color-text-error);
	}

	:host([invalid]) .required,
	.error {
		color: var(--cz-color-text-error);
	}

	/* === Layout === */

	.wrap {
		display: flex;
		align-items: center;
		position: relative;
		width: 100%;
		border-radius: var(--cz-radius-md);
		background: var(--cz-color-bg-primary);
		box-shadow:
			inset 0 0 0 1px var(--cz-color-border-primary),
			var(--cz-shadow-xs);
		overflow: hidden;
		transition-duration: 0.1s;
		transition-timing-function: linear;
		transition-property: box-shadow, background;
	}

	.wrap:has(#input:focus) {
		box-shadow: var(--cz-focus-ring), var(--cz-shadow-xs);
	}

	:host([invalid]) .wrap {
		box-shadow:
			inset 0 0 0 1px var(--cz-color-border-error),
			var(--cz-shadow-xs);
	}

	:host([invalid]) .wrap:has(#input:focus) {
		box-shadow: var(--cz-focus-ring-error), var(--cz-shadow-xs);
	}

	.control {
		flex: 1;
		position: relative;
	}

	/* === Input === */

	#input {
		box-sizing: border-box;
		margin: 0;
		outline: none;
		border: none;
		width: 100%;
		display: block;
		background: transparent;
		line-height: inherit;
		font-size: inherit;
		font-family: inherit;
		resize: none;
		color: var(--cz-color-text-primary);
		padding-block: calc((var(--control-height) - 1lh) / 2);
		padding-inline: calc(var(--cz-spacing) * 3);
	}

	#input::placeholder {
		color: var(--cz-color-text-placeholder);
	}

	/* Paint over the browser's autofill background, which can't be overridden. */
	#input:autofill {
		box-shadow: inset 0 0 0 100vmax var(--cz-color-bg-primary);
		-webkit-text-fill-color: var(--cz-color-text-primary);
	}

	#input::-webkit-inner-spin-button {
		z-index: 1;
	}

	/* === Label === */

	label {
		position: relative;
		font-size: var(--cz-text-sm);
		font-weight: var(--cz-font-weight-medium);
		color: var(--cz-color-text-secondary);
	}

	/* === Hint & Error === */

	.hint {
		font-size: var(--cz-text-xs);
		color: var(--cz-color-text-tertiary);
	}

	.error {
		font-size: var(--cz-text-xs);
	}

	/* === Tooltip (fluid error indicator) === */

	cosmoz-tooltip {
		display: flex;
		align-items: center;
		margin-right: calc(var(--cz-spacing) * 2);
	}

	:host([invalid]) cosmoz-tooltip {
		color: var(--cz-color-text-error);
	}

	:host([variant='inline']) cosmoz-tooltip {
		display: none;
	}

	/* === Slots === */

	.wrap:has(#input:not(:placeholder-shown)) {
		slot[name='suffix']::slotted(*),
		slot[name='prefix']::slotted(*) {
			transform: translateY(var(--label-translate-y));
		}
	}

	/* === Variant: inline === */
	:host([variant='inline']) {
		margin-bottom: 0;
		font-size: var(--cz-text-base);
		line-height: var(--cz-text-base-line-height);
	}

	:host([variant='inline']) .wrap {
		margin-top: calc(var(--cz-spacing) * 2.5);
	}

	:host([variant='inline']) #input {
		padding-block: calc(var(--cz-spacing) * 2);
		padding-inline: 0;
	}

	:host([variant='inline']) #input::placeholder {
		color: transparent;
	}

	:host([variant='inline']) .wrap {
		border-radius: 0;
		background: transparent;
		box-shadow: none;
		padding-inline: 0;
	}

	:host([variant='inline']) .wrap:has(#input:focus) {
		box-shadow: none;
	}

	:host([variant='inline']) .hint,
	:host([variant='inline']) .error {
		display: none;
	}
	:host([variant='inline'][disabled]) label {
		color: var(--cz-color-text-disabled);
		opacity: 0.5;
		cursor: not-allowed;
	}
	:host([variant='inline']) label {
		position: absolute;
		font-weight: var(--cz-font-weight-regular);
		top: 25%;
		left: 0;
		width: 100%;
		pointer-events: none;
		transform-origin: left;
		transition:
			transform 0.25s,
			width 0.25s;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		z-index: 1;
	}

	:host([variant='inline']:focus-within) label,
	:host([variant='inline'][has-value]) label {
		transform: translateY(-75%) scale(0.85);
	}

	:host([variant='inline']) {
		slot[name='suffix']::slotted(*),
		slot[name='prefix']::slotted(*) {
			transform: translateY(0);
		}
	}

	/* === Variant: cell === */

	:host([variant='cell']) {
		margin-bottom: 0;
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
	}

	:host([variant='cell']) .wrap:has(#input) {
		border: 0.5px solid var(--cz-color-bg-quaternary);
		border-radius: 0;
		box-shadow: none;
	}

	:host([variant='cell']) .wrap:has(#input:focus) {
		background: var(--cz-color-bg-quaternary);
	}

	:host([variant='cell'][invalid]) .wrap:has(#input) {
		border-color: var(--cz-color-border-error);
		box-shadow: none;
	}

	:host([variant='cell'][invalid]) .wrap:has(#input:focus) {
		background: var(--cz-color-bg-error);
		border: 0.5px solid transparent;
	}

	:host([variant='cell']) #input {
		padding-block: calc(var(--cz-spacing) * 2);
	}

	:host([variant='cell']) label {
		display: none;
	}

	:host([variant='cell']) .error {
		position: absolute;
		left: calc(var(--cz-spacing) * 3);
		bottom: 50%;
		transform: translateY(50%);
		text-overflow: ellipsis;
		white-space: nowrap;
		overflow: hidden;
		max-width: calc(100% - calc(var(--cz-spacing) * 6));
	}

	:host([variant='cell']:focus-within) .error,
	:host([variant='cell'][has-value]) .error {
		visibility: hidden;
	}

	/* === No spinner === */

	:host([no-spinner]) #input::-webkit-inner-spin-button {
		display: none;
	}
	:host([no-spinner]) #input {
		-moz-appearance: textfield;
		appearance: textfield;
	}

	/* === Autosize === */

	:host([autosize]) {
		width: min-content;
	}
	:host([autosize]) #input {
		--_pad: calc(var(--cz-spacing) * 12);
		min-width: calc(2ch + var(--_pad));
		width: calc(var(--chars) + var(--_pad));
	}
	:host([autosize]) .control {
		max-width: 100%;
	}

	:host([autosize][type='number']) #input {
		--width: calc(var(--chars) + 0.25em);
	}
	:host([autosize][type='number']:not([no-spinner])) #input {
		width: calc(var(--width) + 15px + var(--_pad));
		min-width: calc(2ch + 0.25em + 15px + var(--_pad));
	}
	:host([autosize][type='number'][no-spinner]) #input {
		width: calc(var(--width) + var(--_pad));
		min-width: calc(2ch + 0.25em + var(--_pad));
	}
	slot[name='prefix']::slotted(*) {
		padding-inline-start: calc(var(--cz-spacing) * 2);
	}

	slot[name='suffix']::slotted(*) {
		padding-inline-end: calc(var(--cz-spacing) * 2);
	}
`})),I,ve=e((()=>{d(),I=e=>ee(()=>{if(e==null)return;let t=new RegExp(e,`u`);return e=>{!e.defaultPrevented&&e.data&&!t.test(e.data)&&e.preventDefault()}},[e])})),L,ye=e((()=>{d(),L=S(class extends p{values;constructor(e,t,n,r){super(e,t),Object.assign(t.host,n),this.values=r}update(e,t){this.hasChanged(t)&&(this.values=t,Object.assign(this.state.host,e))}hasChanged(e=[]){return e.some((e,t)=>this.values[t]!==e)}})})),be=e((()=>{d(),S(class extends p{update(){return this.state.host}})})),R,z,xe=e((()=>{d(),be(),R=/([A-Z])/gu,z=(e,t,n)=>{e[t]=n,e.dispatchEvent(new CustomEvent(t.replace(R,`-$1`).toLowerCase()+`-changed`,{detail:{value:n}}))}})),B,Se=e((()=>{ye(),xe(),d(),B=e=>{let t=m(void 0),n=y(e=>t.current=e,[]),r=e.shadowRoot,i=y(t=>e.dispatchEvent(new Event(t.type,{bubbles:t.bubbles})),[]),a=y(t=>z(e,`value`,t.target.value),[]),o=y(t=>z(e,`focused`,t.type===`focus`),[]),s=y(()=>{let n=t.current?.checkValidity();return e.toggleAttribute(`invalid`,!n),n},[]);return L({validate:s},[s]),f(()=>{let e=e=>{e.composedPath()[0]?.closest?.(`input, textarea, label`)||(e.preventDefault(),t.current?.focus())};return r.addEventListener(`mousedown`,e),()=>r.removeEventListener(`mousedown`,e)},[]),{onChange:i,onFocus:o,onInput:a,onRef:n}}})),V,H,Ce=e((()=>{V=({placeholder:e})=>e||` `,H=(e,t)=>t??(e===`date`?`9999-12-31`:void 0)})),U,W,we=e((()=>{d(),a(),C(),_e(),u(),N(),F(),ve(),Se(),Ce(),U=[`type`,`variant`,`hint`,`compact`,`required`,`pattern`,`allowed-pattern`,`min`,`max`,`step`,`autosize`,`label`,`placeholder`,...M],W=e=>{let{type:t=`text`,pattern:n,allowedPattern:r,autocomplete:i,value:a,readonly:s,disabled:c,min:l,max:u,step:d,maxlength:f,required:p}=e,{onChange:m,onFocus:h,onInput:g,onRef:_}=B(e),v=I(r);return e.toggleAttribute(`has-value`,!!a),j(o`
			<input
				${oe(_)}
				style="--chars: ${a?.toString()?.length??0}ch"
				id="input"
				part="input"
				type=${t}
				pattern=${w(n)}
				autocomplete=${w(i)}
				placeholder=${V({placeholder:e.placeholder})}
				?readonly=${s}
				aria-disabled=${c?`true`:`false`}
				?disabled=${c}
				?required=${p}
				.value=${A(a??``)}
				maxlength=${w(f)}
				@beforeinput=${v}
				@input=${g}
				@change=${m}
				@focus=${h}
				@blur=${h}
				min=${w(l)}
				max=${w(H(t,u))}
				step=${w(d)}
			/>
		`,e)},customElements.define(`cosmoz-input`,_(W,{observedAttributes:U,styleSheets:[te(P)],shadowRootInit:{mode:`open`,delegatesFocus:!0}}))})),G,K,q,J,Y,X,Z,Q,$;e((()=>{ne(),O(),we(),a(),C(),pe(),ae(),ge(),de(),ce(),le(),{expect:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q=e=>e.currentTarget.closest(`cosmoz-slideout`).close(),J={title:`CosmozSlideout`,component:`cosmoz-slideout`,tags:[`autodocs`],argTypes:{...me,panel:{control:`boolean`,description:"Use `<cosmoz-slideout-panel>` chrome (off: hand-composed chrome).",table:{category:`Content`,defaultValue:{summary:`true`}}},heading:{control:`text`,description:`Slotted panel header title (panel chrome).`,table:{category:`Content`}}},args:{...he,panel:!0,heading:`Supplier`},parameters:E("The low-level surface: it owns the popover, the `opened` lifecycle, focus and Escape, and exposes a **single blank slot** - no UI of its own. The Playground drives everything from the Controls: `opened`, `full-screen`, `no-escape`, the width, the `aria-label` and the slotted chrome (panel vs hand-composed).")},Y={parameters:T('Drive `opened` from the Controls or the buttons - the element is non-modal, so the page behind stays interactive (the counter proves it). `no-escape` holds against Esc; `full-screen` covers the viewport; the width and label are the `--cosmoz-slideout-*` / `aria-label` knobs. "Panel chrome" swaps hand-composed chrome for `<cosmoz-slideout-panel>`.'),render:e=>{let t=document.createElement(`div`),r=document.createElement(`p`);r.dataset.testid=`bg-count`,r.style.cssText=`margin: 0; color: var(--cz-color-text-tertiary);`;let i=0;r.textContent=`Background clicks: 0`;let a=()=>n(o`
					<cosmoz-slideout
						aria-label=${w(e[`aria-label`])}
						.opened=${e.opened??!1}
						?full-screen=${e[`full-screen`]}
						?no-escape=${e[`no-escape`]}
						style=${`--cosmoz-slideout-width: ${e.width};`}
						@opened-changed=${t=>{e.opened=t.detail.value,a()}}
					>
						${e.panel?o`
										<cosmoz-slideout-panel>
											${k(e.heading??`Supplier`,{subtitle:`Supplier #4021 · Malmö, SE`})}
											<p style="color: var(--cz-color-text-tertiary);">
												Slotted into the single blank slot.
											</p>
											<div
												slot="footer"
												style="display: flex; justify-content: flex-end;"
											>
												<cosmoz-button variant="primary" @click=${q}>
													Done
												</cosmoz-button>
											</div>
										</cosmoz-slideout-panel>
									`:o`
										<div
											style="display: flex; flex-direction: column; height: 100%;"
										>
											<header
												style="position: relative; padding: 20px 24px 4px; font: 600 20px/1.4 system-ui;"
											>
												Edit supplier
												<cosmoz-button
													style="position: absolute; top: 8px; right: 8px;"
													variant="tertiary"
													size="sm"
													aria-label="Close"
													@click=${q}
												>
													${fe({slot:`prefix`})}
												</cosmoz-button>
											</header>
											<div
												style="flex: 1; min-height: 0; overflow: auto; padding: 12px 24px; line-height: 1.6; color: var(--cz-color-text-tertiary);"
											>
												<p style="margin: 0 0 8px;">
													Acme Industries · Supplier #4021
												</p>
												<p style="margin: 0;">
													Net 30 terms · VAT SE556677889901.
												</p>
											</div>
											<footer
												style="display: flex; justify-content: flex-end; gap: 8px; padding: 16px 24px; border-top: 1px solid var(--cz-color-border-secondary);"
											>
												<cosmoz-button variant="secondary" @click=${q}>
													Cancel
												</cosmoz-button>
												<cosmoz-button variant="primary" @click=${q}
													>Save</cosmoz-button
												>
											</footer>
										</div>
									`}
					</cosmoz-slideout>
				`,t);return a(),o`
			<div
				style="display: flex; gap: calc(var(--cz-spacing) * 3); align-items: center;"
			>
				<cosmoz-button
					variant="primary"
					@click=${()=>{e.opened=!0,a()}}
				>
					Open
				</cosmoz-button>
				<cosmoz-button
					variant="secondary"
					@click=${()=>{e.opened=!1,a()}}
				>
					Close
				</cosmoz-button>
				<cosmoz-button variant="secondary" @click=${()=>{r.textContent=`Background clicks: ${++i}`}}>
					Background action
				</cosmoz-button>
				${r}
			</div>
			${t}
		`},play:async({args:e,canvas:t,canvasElement:n,step:r,userEvent:i})=>{await r(`opens from the args / the Open button`,async()=>{let e=n.querySelector(`cosmoz-slideout`);await i.click(await t.findByShadowRole(`button`,{name:/^open$/iu})),await K(()=>G(e.matches(`:popover-open`)).toBe(!0))}),await r(`the page behind stays interactive (non-modal)`,async()=>{await i.click(await t.findByShadowRole(`button`,{name:/background action/iu})),G(n.querySelector(`[data-testid="bg-count"]`).textContent).toBe(`Background clicks: 1`)}),await r("Esc honors the `no-escape` control",async()=>{let t=await D(r);if(!t)return;let i=n.querySelector(`cosmoz-slideout`);await t.keyboard(`{Escape}`),await new Promise(e=>window.setTimeout(e,100)),G(i.matches(`:popover-open`)).toBe(e[`no-escape`]??!1),e[`no-escape`]||await K(()=>G(i.matches(`:popover-open`)).toBe(!1))})}},X={parameters:T(`Focus moves into the first marked field on open, back to the opener on close.`),render:()=>{let e=document.createElement(`div`),t=!1,r=()=>n(o`
					<cosmoz-slideout
						aria-label="Edit profile"
						.opened=${t}
						@opened-changed=${e=>{t=e.detail.value,r()}}
					>
						<cosmoz-slideout-panel>
							${k(`Edit profile`,{subtitle:`Focus returns to the opener on close`})}
							<div style="display: grid; gap: calc(var(--cz-spacing) * 4);">
								<cosmoz-input
									autofocus
									.label=${`Full name`}
									.value=${`Alex Karlsson`}
								></cosmoz-input>
								<cosmoz-input
									.label=${`Email`}
									.value=${`alex@acme.se`}
								></cosmoz-input>
							</div>
						</cosmoz-slideout-panel>
					</cosmoz-slideout>
				`,e);return r(),o`
			<cosmoz-button
				variant="primary"
				@click=${()=>{t=!0,r()}}
			>
				Edit profile
			</cosmoz-button>
			${e}
		`},play:async({canvas:e,canvasElement:t,step:n,userEvent:r})=>{await r.click(await e.findByShadowRole(`button`,{name:/edit profile/iu}));let i=t.querySelector(`cosmoz-slideout`);await n(`focus is delegated to the first focusable content`,async()=>{await K(()=>G(i.matches(`:popover-open`)).toBe(!0));let e=i.querySelector(`cosmoz-input`);await K(()=>G(document.activeElement).toBe(e))}),await n(`returns focus to the opener after close`,async()=>{t.querySelector(`cosmoz-slideout-panel`).querySelector(`cosmoz-button[aria-label="Close"]`).click(),await K(()=>G(i.matches(`:popover-open`)).toBe(!1)),await K(()=>G(document.activeElement).toBe(t.querySelector(`cosmoz-button`)),{timeout:3e3})})}},Z={parameters:T(`Multiple slideouts stack; Escape closes only the top-most.`),render:()=>{let e=document.createElement(`div`),t=document.createElement(`div`),r=!1,i=!1,a=()=>n(o`
					<cosmoz-slideout
						aria-label="Second"
						.opened=${i}
						style="--cosmoz-slideout-width: min(320px, 100vw); --cosmoz-slideout-bg: var(--cz-color-bg-secondary);"
						@opened-changed=${e=>{i=e.detail.value,a()}}
					>
						<div style="display: flex; flex-direction: column; height: 100%;">
							<cosmoz-button
								variant="tertiary"
								size="sm"
								aria-label="Close"
								style="position: absolute; top: 8px; right: 8px; z-index: 3;"
								@click=${q}
							>
								✕
							</cosmoz-button>
							<h2
								style="margin: 0; padding: 20px 24px 4px; font: 600 20px/1.4 system-ui;"
							>
								Second
							</h2>
							<div
								style="padding: 12px 24px; color: var(--cz-color-text-tertiary);"
							>
								The top-most slideout. Press Esc to close just this one.
							</div>
						</div>
					</cosmoz-slideout>
				`,t),s=()=>{i=!0,a()},c=()=>n(o`
					<cosmoz-slideout
						aria-label="First"
						.opened=${r}
						@opened-changed=${e=>{r=e.detail.value,c()}}
					>
						<div style="display: flex; flex-direction: column; height: 100%;">
							<cosmoz-button
								variant="tertiary"
								size="sm"
								aria-label="Close"
								style="position: absolute; top: 8px; right: 8px; z-index: 3;"
								@click=${q}
							>
								✕
							</cosmoz-button>
							<h2
								style="margin: 0; padding: 20px 24px 4px; font: 600 20px/1.4 system-ui;"
							>
								First
							</h2>
							<div
								style="padding: 12px 24px; color: var(--cz-color-text-tertiary);"
							>
								<p style="margin: 0 0 12px;">The underlying slideout.</p>
								<cosmoz-button variant="secondary" size="sm" @click=${s}>
									Open a second slideout
								</cosmoz-button>
							</div>
						</div>
					</cosmoz-slideout>
				`,e);return c(),a(),o`
			<cosmoz-button
				variant="primary"
				@click=${()=>{r=!0,c()}}
			>
				Open first
			</cosmoz-button>
			${e}${t}
		`},play:async({canvas:e,canvasElement:t,step:n})=>{let r=()=>[...t.querySelectorAll(`cosmoz-slideout`)].filter(e=>e.matches(`:popover-open`)),i=()=>r().map(e=>e.getAttribute(`aria-label`)),a=await D(n);a&&(await a.click(await e.findByShadowRole(`button`,{name:/open first/iu})),await n(`opens a second slideout above the first`,async()=>{await K(()=>G(r().length).toBe(1)),await a.click(await e.findByShadowRole(`button`,{name:/open a second slideout/iu})),await K(()=>G(r().length).toBe(2))}),await n(`Escape closes the most recent slideout first`,async()=>{await a.keyboard(`{Escape}`),await K(()=>G(i()).toEqual([`First`]))}))}},Q={parameters:T("The surface event lifecycle: `opened-changed` (the cancelable intent) / `full-screen-changed` / `toggle` (the platform record). The element persists in the DOM across open/close cycles."),render:()=>{let e=document.createElement(`div`),t=document.createElement(`ol`);t.dataset.testid=`event-log`,t.style.cssText=`margin: calc(var(--cz-spacing) * 3) 0 0; color: var(--cz-color-text-tertiary); font-family: var(--cz-font-body); font-size: var(--cz-text-sm);`;let r=e=>{let n=document.createElement(`li`);n.textContent=e,t.append(n)},i=e=>e.currentTarget.closest(`cosmoz-slideout`),a=!1,s=()=>n(o`
					<cosmoz-slideout
						aria-label="Lifecycle"
						.opened=${a}
						@opened-changed=${e=>{a=e.detail.value,a&&r(`opened`),s()}}
						@full-screen-changed=${e=>r(`full-screen: ${String(e.detail.value)}`)}
						@toggle=${e=>r(`toggle: ${e.newState}`)}
					>
						<cosmoz-slideout-panel>
							${k(`Lifecycle`,{subtitle:`Events and imperative methods`})}
							<p>
								The element persists in the DOM. It emits
								<code>opened-changed</code> (cancelable intent) as it opens, and
								the platform's <code>toggle</code> as the recorded flip.
							</p>
							<div
								slot="footer"
								style="display: flex; justify-content: flex-end; gap: 8px;"
							>
								<cosmoz-button
									variant="secondary"
									@click=${e=>i(e)?.toggleFullScreen()}
								>
									Toggle full screen
								</cosmoz-button>
								<cosmoz-button
									variant="primary"
									@click=${e=>i(e)?.close()}
								>
									Close
								</cosmoz-button>
							</div>
						</cosmoz-slideout-panel>
					</cosmoz-slideout>
				`,e);s();let c=e.querySelector(`cosmoz-slideout`);return o`
			<cosmoz-button variant="primary" @click=${()=>{t.replaceChildren(),c.open()}}>
				Open lifecycle panel
			</cosmoz-button>
			${t}${e}
		`},play:async({canvas:e,canvasElement:t,step:n,userEvent:r})=>{let i=()=>[...t.querySelectorAll(`[data-testid="event-log"] li`)].map(e=>e.textContent);await r.click(await e.findByShadowRole(`button`,{name:/open lifecycle panel/iu}));let a=t.querySelector(`cosmoz-slideout`);await n(`logs opened when the surface opens`,async()=>{await K(()=>G(i()).toContain(`opened`))}),await n(`emits full-screen-changed with state detail`,async()=>{await r.click(await e.findByShadowRole(`button`,{name:/toggle full screen/iu})),await K(()=>G(i()).toContain(`full-screen: true`))}),await n(`records the flip through the platform toggle`,async()=>{a.querySelector(`cosmoz-button:last-of-type`).click(),await K(()=>G(a.matches(`:popover-open`)).toBe(!1)),await K(()=>G(i()).toContain(`toggle: closed`))})}},$=[`Playground`,`FocusRestore`,`Stacking`,`Events`]}))();export{Q as Events,X as FocusRestore,Y as Playground,Z as Stacking,$ as __namedExportsOrder,J as default};