import{h as fe}from"./htm.module-D5ksKIML.js";import{G as I,_ as ve}from"./index-CiBeHHIM.js";import{d as K,a as F,b as V,g as oe,c as G,o as z}from"./firebase-DeO2JE-o.js";import{_ as A}from"./lodash-VM-_t6tq.js";const S=fe.bind(ve);function h(p){return p??0}function ce(p,s){let f=p;return s.split(".").forEach(r=>{f=f[r]}),f}function re(p,s,f){if(s.split(".").length==1)return p[s]=f,p;let r=s.split(/\.(.*)/s),y=r[0],B=r[1];return p[y]=re(p[y],B,f),p}function X(p,s){if(s.split(".").length==1)return s=="*"?Object.keys(p):s;let f=s.split(/\.(.*)/s),r=f[0],y=f[1],B=[];return r=="*"?Object.keys(p).forEach(P=>{X(p[P],y).forEach(_=>{B.push(P+"."+_)})}):X(p[r],y).forEach(P=>{B.push(r+"."+P)}),B}function Q(p,s,f){if(typeof s>"u")return NaN;if(typeof s=="number")return s;if(s=="this")return ce(p,f);if(typeof s=="string")return ce(p,s);let r=Q(p,s.left,f),y=Q(p,s.right,f);switch(s.operation){case"+":return r+y;case"-":return r-y;case"*":return r*y;case"/":return r/y;case"&":return r&y;case"|":return r|y;default:return NaN}}function le(p,s){let f=A.cloneDeep(s);return f.player=A.cloneDeep(p),p.upgradeBundles.forEach(r=>{r.upgrades.forEach(y=>{let B=A.cloneDeep(f);X(B,y.target).forEach(P=>{re(f,P,Q(B,y,P))})})}),f.player}function ge(p,s,f){let r=A.cloneDeep(s);return r.player=A.cloneDeep(p),f.forEach(y=>{y.upgrades.forEach(B=>{let P=A.cloneDeep(r);X(P,B.target).forEach(_=>{re(r,_,Q(P,B,_))}),r.player.upgradeBundles.push(y)})}),r.player}function be(p,s,f){for(let r=s;r<s+4;r++)if((f&1<<(p+r+3)%4)>0)return r;return 1/0}async function ye(p,s,f,r){let y=K(F,"games",f),B=K(F,"games",f,"players",s),P=(await V(B)).data(),_=P.nickname||s,j=P.offers||{};const l=S`<div class="flex flex-col items-center">
		<p>User <span class="font-bold">${_}</span></p>
		<table class="m-2 w-full items-center border-2 p-2 text-center">
			<tr>
				<td>Product</td>
				<td>Amount</td>
				<td>Price Per</td>
				<td>Their Efficiency</td>
			</tr>
		</table>
		<button class="w-full text-center">Trade!</button>
	</div>`;let L=document.createElement("div");I(l,L),p.appendChild(L.children[0]);let Y=p.children[p.children.length-1],$=p.children[p.children.length-1].children[1];Object.keys(r).forEach(k=>{let m=S`<td>${k}</td>
			<td></td>
			<td></td>
			<td></td>`,g=document.createElement("tr");I(m,g),$.appendChild(g)}),$.children[$.children.length-1].classList.add("border-b-4","border-double"),L=document.createElement("div");let W=S`<tr>
		<td>Product</td>
		<td>Number</td>
		<td>Total Cost</td>
	</tr>`,Z=S`<tr>
		<td><select class="text-center"></select></td>
		<td><input type="number" min="0"  placeholder="0" class="w-20 text-center"></input></td>
		<td>0</td>
	</tr>`;I(W,L),$.appendChild(L.children[0]),L=document.createElement("div"),I(Z,L),$.appendChild(L.children[0]);let v=$.children[$.children.length-1];v.children[0].children[0].addEventListener("change",k=>{v.children[1].children[0].value=0,v.children[2].innerText=0}),v.children[1].children[0].addEventListener("input",k=>{var n,O,a,R;let m=parseInt(v.children[1].children[0].value);(isNaN(m)||m<0)&&(m=0);let g=v.children[0].children[0].value;m>h((n=j[g])==null?void 0:n.num)&&(m=h((O=j[g])==null?void 0:O.num),v.children[1].children[0].value=m,v.children[2].innerText=m*(((a=j[g])==null?void 0:a.pricePer)||0));let C=((R=j[g])==null?void 0:R.pricePer)||0,M=Math.round(C*m);M>P.money&&(m=Math.floor(P.money/C),v.children[1].children[0].value=m,M=Math.round(C*m)),v.children[2].innerText=M}),Object.keys(r).forEach(k=>{let m=document.createElement("option");m.innerHTML=k,m.value=k,$.children[$.children.length-1].children[0].children[0].appendChild(m)}),z(B,async k=>{var m,g;if(k.exists()){let C=k.data(),M=(await V(y)).data();C=le(C,M),j=C.offers;let n=$.children;for(let O=1;O<n.length-2;O++){let a=n[O].children[0].innerText.toLowerCase();n[O].children[1].innerText=parseInt(h((m=j[a])==null?void 0:m.num))||0,n[O].children[2].innerText=parseInt(h((g=j[a])==null?void 0:g.pricePer))||0,n[O].children[3].innerText=parseInt(h(C.cropEfficiencies[a])),M.availableProducts[a].isCrop||n[O].children[3].classList.add("bg-amber-200","text-amber-200")}}}),Y.children[Y.children.length-1].addEventListener("click",k=>{var M;let m=v.children[0].children[0].value,g=parseInt(v.children[1].children[0].value);isNaN(g)||g<=0||Math.round((((M=j[m])==null?void 0:M.pricePer)||0)*g)>P.money||(v.children[1].children[0].value="",v.children[2].innerText=0,fetch("https://api.crop-trade-sim.physictype.dev/tradeFromOffer",{method:"POST",credentials:"include",body:JSON.stringify({gameId:f,targetId:s,product:m,num:g}),headers:{"Content-type":"application/json; charset=UTF-8"}}))})}async function Ie(p,s){const f=S`<div class="pointer-none select-none">
		<div class="flex w-full">
			<div class="flex-1/2">
				<div>Game ID <span id="gameId"></span></div>
				<div>Money: <span id="money"></span></div>
				<div>Season: <span id="season">Spring</span></div>
				<div>Stage: <span id="stage">Planting</span></div>
			</div>
			<div class="flex-1/2 text-right text-6xl" id="timer">0:00</div>
		</div>
		<br />
		<div class="flex gap-1">
			<div
				class="grid border-1 bg-amber-100 [&>*]:h-full [&>*]:w-full [&>*]:border-1 [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain"
				id="plot"
			></div>
			<div class="flex flex-col gap-1">
				<div class="border-4 p-2">
					<h3 class="box-heading w-75 text-center">Seeds</h3>
					<div>
						<div
							class="grid-rows-auto grid w-75 grid-cols-5 gap-2 [&>*]:relative [&>*]:h-[53.33px] [&>*]:w-full [&>*]:border-1 [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain pb-2 mt-2"
							id="seeds"
						></div>
						<button
							class="overlay-button w-full text-center bg-amber-100 border-2 rounded-md"
							data-pointer="marketOverlay"
						>
							Open crop marketplace
						</button>
					</div>
				</div>
				<div class="border-4 p-2">
					<h3 class="box-heading w-75 text-center">Products</h3>
					<div
						class="grid-rows-auto grid w-75 grid-cols-5 gap-2 [&>*]:relative [&>*]:h-[53.33px] [&>*]:w-full [&>*]:border-1 [&>*]:bg-contain [&>*]:bg-no-repeat [&>*]:object-contain mt-2"
						id="products"
					></div>
				</div>
			</div>
			<div class="flex w-75 flex-col items-center gap-1">
				<div class="w-full border-4 p-2">
					<h3 class="box-heading w-full text-center">Offers</h3>
                    <table class="m-2 w-full items-center p-2 text-center mt-2" id="offers">
                        <tr>
                            <td>Product</td>
                            <td>Amount</td>
                            <td>Price Per</td>
                        </tr>
                    </table>
				</div>
				<div class="w-full border-4 p-2">
					<h3 class="box-heading w-full text-center">Trading</h3>
					<div id="tradingSection">
						<button
							class="overlay-button w-full text-center bg-amber-100 border-2 rounded-md mt-2"
							data-pointer="tradeOverlay"
						>
							Open trading stands
						</button>
					</div>
				</div>
				<div class="w-full border-4 p-2">
					<h3 class="box-heading w-full text-center">Blenders</h3>
					<!-- <select id="blenderSelect"></select>
					<p
						>Time until all finished:
						<span id="blenderFinishTime"></span
					></p> -->
					<div
						>
                        <p class="mt-2">Blender <select id="blenderTimeSelect" class="blenderSelect"></select> will be finished in <span id="blenderTimer"></span>.</p>
                        <button
							class="overlay-button w-full text-center bg-amber-100 border-2 rounded-md"
							data-pointer="recipebookOverlay"
						>
							Open recipebook
						</button>
                        <hr class="mt-2 mb-2 h-[2px] border-0 bg-black"/>
                        <p>Next blender cost: <span id="blenderCost"></span>. <button id="buyBlender" class="w-full text-center bg-amber-100 border-2 rounded-md">Buy blender</button></p>
					</div>
				</div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="tradeOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white pt-5 pl-6 pr-6 pb-6 opacity-100 shadow-lg flex flex-col"
			>
				<h3 class="text-center mb-3">Trading stands</h3>
				<div
					class="grid w-full grid-cols-2 gap-15 pl-6 pr-6 overflow-y-scroll"
					id="tradingStands"
				></div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="marketOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white pt-5 pl-6 pr-6 pb-6 opacity-100 shadow-lg flex flex-col"
			>
				<h3 class="text-center mb-3">Marketplace</h3>
				<div
					class="flex w-full flex-col overflow-y-scroll"
					id="marketplace"
				></div>
			</div>
		</div>
		<div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="recipebookOverlay"
		>
			<div
				class="h-[90%] w-[90%] rounded-2xl bg-white pt-5 pl-6 pr-6 pb-6 opacity-100 shadow-lg flex flex-col"
			>
				<h3 class="text-center mb-3">Recipebook</h3>
                <p class="indent-[3px]">Click a recipe to select it.</p>
                <input type="text" id="recipebookSearch" class="w-full" placeholder="Search for recipes..."/>
                <div class="flex text-center flex-col p-3 rounded-2xl overflow-y-scroll" id="recipebook">
                </div>
                <div class="flex gap-6 h-min pt-2 mt-auto justify-self-end justify-start [&>*]:content-center">
                    <div>
                        <label>Blender to send to: </label>
                        <select id="sendBlenderId" class="blenderSelect"></select>
                    </div>
                    <div>
                        <label>Recipe multiplier: </label>
                        <input type="number" min="1" id="recipeMultiplier"></input>
                    </div>
                    <div class="justify-self-end ml-auto">
                        <p>
                            Time until finish: <span id="blenderFinishTimer">0:00</span>
                        </p>
                    </div>
                    <button class="border-2 p-1" id="blendButton">Blend!</button>
                </div>
			</div>
		</div>
        <div
			class="fixed inset-0 z-50 !hidden flex h-full w-full items-center justify-center bg-black/20"
			id="finishedOverlay"
		>
			<div
				class="h-[90%] w-[650px] rounded-2xl bg-white p-6 opacity-100 shadow-lg flex flex-col"
			>
				<p class="text-center text-4xl">Game Finished!</p>
                <br/>
                <p class="text-center text-2xl">With your utility of <span id="finalUtility" class="font-semibold">100.00</span>, you got</p>
                <br/>
                <h3 class="text-center text-7xl" id="finalPlace"></h3>
			</div>
		</div>
        <div
			class="tooltip-transparent pointer-events-none absolute m-1 !hidden h-min w-fit bg-amber-300 p-2 z-50 rounded-2xl shadow-2xl"
			id="tooltip"
		></div>
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),I(f,p),document.querySelectorAll(".overlay-button").forEach(e=>{let t=document.getElementById(e.dataset.pointer);t.children[0].addEventListener("click",i=>{i.stopPropagation()}),t.addEventListener("click",i=>{t.classList.toggle("!hidden")}),e.addEventListener("click",i=>{t.classList.toggle("!hidden")})}),document.querySelectorAll(".box-heading").forEach(e=>{e.addEventListener("click",function(){e.parentElement.children[1].classList.toggle("!hidden")})});let r=document.getElementById("plot"),y=document.getElementById("money");var B=K(F,"games",s.gameId);const P=K(F,"games",s.gameId,"players",s.playerId);var[_,j]=await Promise.all([V(B),V(P)]);if(document.getElementById("infoDialog"),_.exists()==!1){window.sendInfoDialog("error","Game not found. Try joining again.",!0),window.location.replace("/join");return}if(j.exists()==!1){window.sendInfoDialog("error","You are not in that game. Please try joining it.",!0),window.location.replace("/join");return}var l=_.data();document.getElementById("season").innerText=["Spring","Summer","Fall","Winter"][l.season],document.getElementById("stage").innerText=l.roundSection;let L=document.getElementById("recipebook"),Y=document.getElementById("recipebookSearch"),$=document.getElementById("sendBlenderId"),W=document.getElementById("recipeMultiplier"),Z=document.getElementById("blendButton"),v=-1,k=[],m=[];oe(G(F,"recipes")).then(function(e){e.docs.forEach(function(t){let i=t.data(),o=S`<div
				class="flex w-full items-center justify-end rounded-2xl p-5 text-center odd:bg-amber-100 hover:bg-amber-200"
			>
				<div
					class="flex justify-items-center gap-2 [&>*]:relative [&>*]:m-auto [&>*]:h-[53.33px] [&>*]:w-[53.33px] [&>*]:justify-self-center [&>*]:bg-contain"
				></div>
				<div class="ml-auto justify-self-end text-right">
					<p>Time required: ${i.time}</p>
					<p>Cost: ${i.cost}</p>
				</div>
			</div>`,d=document.createElement("div");I(o,d),L.appendChild(d.children[0]);let c=L.children[L.children.length-1],D=S`<div
				class="flex items-center justify-center text-3xl"
			>
				+
			</div>`,E=S`<div
				class="flex items-center justify-center text-2xl"
			>
				→
			</div>`;i.ingredients.forEach(function(T){if(c.children[0].children.length>0){let U=document.createElement("div");I(D,U),c.children[0].appendChild(U.children[0])}let H=S`<div
					class="border-2"
					style="background-image: url('/products/${T.name}.png');background-position-y: 50%;background-repeat:no-repeat;"
				>
					<p class="absolute right-1 bottom-0 text-sm">
						${T.count}
					</p>
				</div>`,x=document.createElement("div");I(H,x),x.children[0].addEventListener("mouseenter",function(){a.numHover==0&&a.element.classList.remove("!hidden"),a.numHover++,I(S`${T.count} x ${T.name}`,a.element)}),x.children[0].addEventListener("mouseleave",function(){a.numHover==1&&a.element.classList.add("!hidden"),a.numHover--}),c.children[0].appendChild(x.children[0])});let w=document.createElement("div");I(E,w),c.children[0].appendChild(w.children[0]);let b=!1;i.results.forEach(function(T){if(b){let U=document.createElement("div");I(D,U),c.children[0].appendChild(U.children[0])}b=!0;let H=S`<div
					class="border-2"
					style="background-image: url('/products/${T.name}.png');background-position-y: 50%;background-repeat:no-repeat;"
				>
					<p class="absolute right-1 bottom-0 text-sm">
						${T.count}
					</p>
				</div>`,x=document.createElement("div");I(H,x),x.children[0].addEventListener("mouseenter",function(){a.numHover==0&&a.element.classList.remove("!hidden"),a.numHover++,I(S`${T.count} x ${T.name}`,a.element)}),x.children[0].addEventListener("mouseleave",function(){a.numHover==1&&a.element.classList.add("!hidden"),a.numHover--}),c.children[0].appendChild(x.children[0])});let u=L.children.length-1;c.addEventListener("click",function(){L.children[u].classList.add("!bg-amber-200"),v!=-1&&L.children[v].classList.remove("!bg-amber-200"),v==u?v=-1:v=u})}),k=e.docs.map(t=>t.id),m=e.docs.map(t=>t.data()),Y.addEventListener("input",function(){let t=Y.value.split(",");for(let i=0;i<e.docs.length;i++){let o=!0;t.forEach(function(d){if(!o)return;let c=!1;m[i].ingredients.forEach(D=>{c||D.name.includes(d.toLowerCase())&&(c=!0)}),c!=!0&&(m[i].results.forEach(D=>{c||D.name.includes(d.toLowerCase())&&(c=!0)}),c==!1&&(o=!1))}),o?L.children[i].classList.remove("!hidden"):L.children[i].classList.add("!hidden")}}),W.addEventListener("input",function(){if(v==-1&&(W.value=""),W.value=="")return;let t=parseInt(W.value),i=m[v];i.time*t>1800&&(t=Math.floor(1800/i.time)),n.money<i.cost*t&&(t=Math.floor(n.money/i.cost)),i.ingredients.forEach(o=>{h(n.products[o.name])<o.count*t&&(t=Math.floor(h(n.products[o.name])/o.count))}),W.value=t}),Z.addEventListener("click",function(){v!=-1&&(W.value==""||$.value==""||(fetch("https://api.crop-trade-sim.physictype.dev/queueBlend",{method:"POST",credentials:"include",body:JSON.stringify({gameId:s.gameId,blenderId:$.value-1,recipeId:k[v],count:parseInt(W.value)}),headers:{"Content-type":"application/json; charset=UTF-8"}}),W.value=""))})});var g=l.availableProducts,C=document.getElementById("timer");setInterval(function(){let e=Math.ceil((l.endTimestamp-Date.now())/1e3);l.paused&&(e=Math.ceil((l.endTimestamp-l.pauseTimestamp)/1e3)),isNaN(e)&&(e=0),e<0&&(e=0),e<=10?C.style.color="red":C.style.color="black",C.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")});var M=document.getElementById("specialUpgradeTimer");setInterval(function(){if(l.specialUpgradeBundle==null)return;let e=Math.ceil((l.specialUpgradeBundle.endTimestamp-Date.now())/1e3);isNaN(e)&&(e=0),e<0&&(e=0),e<=10?M.style.color="red":M.style.color="black",M.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")});var n=j.data();n=le(n,l),r.style.gridTemplateColumns=`repeat(${n.plotWidth}, minmax(0, 1fr)`,r.style.gridTemplateRows=`repeat(${n.plotHeight}, minmax(0, 1fr)`;let O=Math.max(n.plotWidth,n.plotHeight);r.style.width=600/O*n.plotWidth+"px",r.style.height=600/O*n.plotHeight+"px";let a={element:document.getElementById("tooltip"),numHover:0};(function(){let e=[],t=!1;document.addEventListener("mousemove",function(i){a.element.style.left=i.clientX+"px",a.element.style.top=i.clientY+"px",t=!0}),setInterval(function(){e.push(t),e.length>125&&(e=e.slice(e.length-125,e.length)),t=!1;for(let i=0;i<e.length;i++)if(e[i]){a.element.classList.add("tooltip-transparent"),a.element.classList.remove("tooltip-opaque");return}a.element.classList.add("tooltip-opaque"),a.element.classList.remove("tooltip-transparent")})})();var R={},de={};let N="";function pe(e,t,i){return i=="linear"?t-e+1:i=="hyperbolic"?t/e:1}function J(e,t,i){let o=0;for(let d=1;d<=Math.min(e,t);d++)o+=pe(d,t,i);return o}Object.keys(g).forEach(e=>{var c,D;let t=document.createElement("div");t.style.backgroundImage=`url('/products/${e}.png')`,t.style.backgroundPositionY="50%";let i=S`<p class="absolute top-0 right-1 text-sm">
				≤${h(l.availableProducts[e].maxScored)}
			</p>
			<p class="absolute right-1 bottom-0 text-sm">
				${h(n.products[e])}
			</p>`;if(document.getElementById("products").appendChild(t),de[e]=t,I(i,t),t.addEventListener("mouseenter",function(){a.numHover++,a.numHover==1&&a.element.classList.remove("!hidden");let E=[];for(let u=0;u<4;u++)(l.availableProducts[e].seasonsMap&1<<u)>0&&E.push(["Spring","Summer","Fall","Winter"][u]);let w=J(h(n.products[e]),l.availableProducts[e].maxScored,l.productUtilityDecay);w*=l.productWeight,l.normalizeProductUtility&&(w/=J(l.availableProducts[e].maxScored,l.availableProducts[e].maxScored,l.productUtilityDecay),w*=100);let b;l.availableProducts[e].isCrop?b=S`<p>Crops of <span>${e}</span>.</p>
					<p>
						Harvests in${" "}
						<span>${E.join(", ")}.</span>
					</p>
					<p>
						Takes a minimum of
						<span
							>${" "+l.availableProducts[e].minSeasons+" "}</span
						>
						seasons to grow.
					</p>
					<p>
						A maximum of
						<span
							>${" "+l.availableProducts[e].maxScored+" "}</span
						>
						crops give utility.
					</p>
					<p>
						You harvest
						<span
							>${" "+n.cropEfficiencies[e]+" "}</span
						>
						crops per one seed.
					</p>
					<p>
						Your current utility from this crop is
						<span>${" "+w.toFixed(3)}</span>.
					</p>`:b=S`<p>Products of <span>${e}</span>.</p>
					<p>
						A maximum of
						<span
							>${" "+l.availableProducts[e].maxScored+" "}</span
						>
						products give utility.
					</p>
					<p>
						Your current utility from this product is
						<span>${" "+w.toFixed(3)}</span>.
					</p>`,I(b,a.element)}),t.addEventListener("mouseleave",function(){a.numHover--,a.numHover==0&&a.element.classList.add("!hidden")}),l.availableProducts[e].isCrop){let E=document.createElement("div");E.style.backgroundImage=`url('/products/${e}.png')`,E.style.backgroundPositionY="50%";let w=S`<p class="absolute top-0 right-1 text-sm">
					+1
				</p>
				<p class="absolute right-1 bottom-0 text-sm">
					${h(n.seeds[e])}
				</p>`;document.getElementById("seeds").appendChild(E),I(w,E),E.addEventListener("click",b=>{l.roundSection!="Planting"||l.currentRound==0||l.currentRound>l.numRounds||h(n.seeds[e])!=0&&(N!=""&&(R[N].style.borderWidth="1px"),N==e?N="":(N=e,R[N].style.borderWidth="3px"))}),R[e]=E,E.addEventListener("mouseenter",function(){a.numHover++,a.numHover==1&&a.element.classList.remove("!hidden");let b=[];for(let H=0;H<4;H++)(l.availableProducts[e].seasonsMap&1<<H)>0&&b.push(["Spring","Summer","Fall","Winter"][H]);let u=J(h(n.products[e]),l.availableProducts[e].maxScored,l.productUtilityDecay);u*=l.productWeight,l.normalizeProductUtility&&(u/=J(l.availableProducts[e].maxScored,l.availableProducts[e].maxScored,l.productUtilityDecay),u*=100);let T=S`<p>Seeds of <span>${e}</span>.</p>
					<p>
						Harvests in${" "}
						<span>${b.join(", ")}</span>.
					</p>
					<p>
						Takes a minimum of
						<span
							>${" "+l.availableProducts[e].minSeasons+" "}</span
						>
						seasons to grow.
					</p>
					<p>
						A maximum of
						<span
							>${" "+l.availableProducts[e].maxScored+" "}</span
						>
						products give utility.
					</p>
					<p>
						You harvest
						<span
							>${" "+n.cropEfficiencies[e]+" "}</span
						>
						crops per one seed.
					</p>
					<p>
						Your current utility from this product is
						<span>${" "+u.toFixed(3)}</span>.
					</p>`;I(T,a.element)}),E.addEventListener("mouseleave",function(){a.numHover--,a.numHover==0&&a.element.classList.add("!hidden")})}const o=S`<td>${e}</td>
			<td>
				<input type="number" placeholder="0" class="w-20 text-center" />
			</td>
			<td>
				<input type="number" placeholder="0" class="w-20 text-center" />
			</td>
			<td />`,d=document.createElement("tr");if(I(o,d),d.children[1].children[0].value=((c=n.offers[e])==null?void 0:c.num)||"",d.children[2].children[0].value=((D=n.offers[e])==null?void 0:D.pricePer)||"",d.children[1].children[0].addEventListener("input",E=>{var w,b,u,T;if(l.roundSection!="Offering"||l.currentRound==0||l.currentRound>l.numRounds){d.children[1].children[0].value=((w=n.offers[e])==null?void 0:w.num)||"";return}parseInt(d.children[1].children[0].value)>h(n.products[e])&&(d.children[1].children[0].value=h(n.products[e])),parseInt(d.children[1].children[0].value)>=0||(d.children[1].children[0].value=((b=n.offers[e])==null?void 0:b.num)||""),h((u=n.offers[e])==null?void 0:u.num)!=h(parseInt(d.children[1].children[0].value))&&(n.offers[e]={num:h(parseInt(d.children[1].children[0].value)),pricePer:h((T=n.offers[e])==null?void 0:T.pricePer)},fetch("https://api.crop-trade-sim.physictype.dev/offerProduct",{method:"POST",credentials:"include",body:JSON.stringify({gameId:s.gameId,product:e,num:parseInt(d.children[1].children[0].value)||0,price:parseFloat(d.children[2].children[0].value)||0}),headers:{"Content-type":"application/json; charset=UTF-8"}}))}),d.children[2].children[0].addEventListener("input",E=>{var w,b,u,T;if(l.roundSection=="Trading"||l.currentRound==0||l.currentRound>l.numRounds){d.children[2].children[0].value=((w=n.offers[e])==null?void 0:w.pricePer)||"",E.preventDefault();return}parseInt(d.children[2].children[0].value)>=0||(d.children[2].children[0].value=((b=n.offers[e])==null?void 0:b.pricePer)||""),h((u=n.offers[e])==null?void 0:u.pricePer)!=h(parseInt(d.children[2].children[0].value))&&(n.offers[e]={pricePer:h(parseInt(d.children[2].children[0].value)),num:h((T=n.offers[e])==null?void 0:T.num)},fetch("https://api.crop-trade-sim.physictype.dev/offerProduct",{method:"POST",credentials:"include",body:JSON.stringify({gameId:s.gameId,product:e,num:parseInt(d.children[1].children[0].value)||0,price:parseFloat(d.children[2].children[0].value)||0}),headers:{"Content-type":"application/json; charset=UTF-8"}}))}),document.getElementById("offers").appendChild(d),l.availableProducts[e].isCrop){let E=[];for(let H=0;H<4;H++)(l.availableProducts[e].seasonsMap&1<<H)>0&&E.push(["Spring","Summer","Fall","Winter"][H]);let w=S`<div
				class="flex h-min w-full gap-10 rounded-2xl p-3 odd:bg-amber-100 hover:bg-amber-200"
			>
				<div class="flex h-24 w-min items-center text-center">
					<div
						class="h-20 w-20 bg-contain bg-no-repeat"
						style="background-image: url('/products/${e}.png');background-position-y: 25%;background-repeat:no-repeat;"
					></div>
				</div>
				<div class="w-[320px]">
					<p><b>${e}</b></p>
					<p>Harvests in ${E.join(", ")}.</p>
					<p>
						Minimum seasons:${" "}
						${g[e].minSeasons}.
					</p>
					<p>
						Maximum scored:${" "}
						${g[e].maxScored}.
					</p>
				</div>
				<div class="ml-auto flex items-center gap-5">
					<div class="text-right">
						<input
							class="w-30 text-right"
							type="number"
							min="0"
							placeholder="0"
						/>
						<p>Total cost: <span>0</span></p>
						<p>
							Price per:${" "}
							<span
								>${g[e].basePrice}.00</span
							>
						</p>
					</div>
					<button
						class="h-20 rounded bg-blue-500 px-4 py-2 text-white"
					>
						Buy
					</button>
				</div>
			</div>`,b=document.createElement("div");I(w,b);let u=b.children[0].children[2].children[0];u.children[0].addEventListener("input",H=>{let x=parseInt(u.children[0].value);x>=0||(x=0,u.children[0].value="");let U=Math.round(g[e].basePrice*Math.pow(x,.9));U>n.money&&(x=Math.floor(Math.pow(n.money/g[e].basePrice,1/.9)),u.children[0].value=x,U=Math.round(g[e].basePrice*Math.pow(x,.9)));let me=U/x||g[e].basePrice;u.children[1].children[0].innerText=U,u.children[2].children[0].innerText=me.toFixed(2)}),b.children[0].children[2].children[1].addEventListener("click",H=>{if(l.currentRound==0||l.currentRound>l.numRounds)return;let x=parseInt(u.children[0].value);if(isNaN(x)||x<=0)return;let U=Math.round(g[e].basePrice*Math.pow(x,.9));n.money-=U,n.seeds[e]=h(n.seeds[e])+x,u.children[0].value=0,u.children[1].children[0].innerText=0,u.children[2].children[0].innerText=0,fetch("https://api.crop-trade-sim.physictype.dev/buySeed",{method:"POST",credentials:"include",body:JSON.stringify({gameId:s.gameId,seed:e,count:parseInt(x)||0}),headers:{"Content-type":"application/json; charset=UTF-8"}})}),document.getElementById("marketplace").appendChild(b.children[0])}});function ee(e,t){let i=document.createElement("div");i.innerText="",i.addEventListener("click",function(){l.roundSection!="Planting"||l.currentRound==0||l.currentRound>l.numRounds||n.seeds[N]>0&&(fetch("https://api.crop-trade-sim.physictype.dev/plantSeed",{method:"POST",credentials:"include",body:JSON.stringify({gameId:s.gameId,seed:N,idx:parseInt(t)}),headers:{"Content-type":"application/json; charset=UTF-8"}}),n.plot[t]={type:N,stage:0},n.seeds[N]--)});let o=!1;i.addEventListener("mouseenter",function(){var d;((d=n.plot[t])==null?void 0:d.type)>""&&(a.numHover+=1,a.element.classList.remove("!hidden"),o=!0)}),i.addEventListener("mouseleave",function(){var d;((d=n.plot[t])==null?void 0:d.type)>""&&o&&(a.numHover-=1,o=!1),a.numHover==0&&a.element.classList.add("!hidden")}),i.addEventListener("mousemove",function(d){var c,D,E,w,b,u;if(((c=n.plot[t])==null?void 0:c.type)>""){a.element.classList.remove("!hidden");let T=S`<p>
						A ${(D=n.plot[t])==null?void 0:D.type} crop of stage
						${" "+((E=n.plot[t])==null?void 0:E.stage)}.
					</p>
					<p>
						Will be ready in${" "}
						${be(l.season,l.availableProducts[(w=n.plot[t])==null?void 0:w.type].minSeasons-((b=n.plot[t])==null?void 0:b.stage),l.availableProducts[(u=n.plot[t])==null?void 0:u.type].seasonsMap)}
						${" "}season(s).
					</p>`;I(T,a.element)}}),e.appendChild(i)}y.innerText=n.money,n={_money:n.money,_plotWidth:n.plotWidth,_plotHeight:n.plotHeight,products:new Proxy(n.products,{set(e,t,i){return Object.keys(l.availableProducts).includes(t)&&(de[t].children[1].innerText=h(i)),e[t]=h(i),!0}}),seeds:new Proxy(n.seeds,{set(e,t,i){return R[t].children[1].innerText=h(i),e[t]=h(i),!0}}),plot:new Proxy(n.plot,{set(e,t,i){return t<0||t>=n.plotWidth*n.plotHeight?!1:(r.children[t].style.backgroundImage="url('/products/"+i.type+".png')",r.children[t].style.backgroundPositionY="40%",e[t]=i,!0)},deleteProperty(e,t){return t<0||t>=n.plotWidth*n.plotHeight?!1:(r.children[t].style.backgroundImage="",r.children[t].matches(":hover")&&(a.numHover--,a.numHover==0&&a.element.classList.add("!hidden")),delete e[t],!0)}}),cropEfficiencies:new Proxy(n.cropEfficiencies,{set(e,t,i){return R[t].children[0].innerText="+"+h(i),e[t]=h(i),!0}}),get money(){return this._money},set money(e){y.innerText=e,this._money=e},get plotWidth(){return this._plotWidth},set plotWidth(e){if(e<this._plotWidth)for(let i=e*this._plotHeight;i<this._plotWidth*this._plotHeight;i++)r.removeChild(r.children[e*this._plotHeight]);else for(let i=this._plotWidth*this._plotHeight;i<e*this._plotHeight;i++)ee(r,i);this._plotWidth=e,r.style.gridTemplateColumns=`repeat(${n.plotWidth}, minmax(0, 1fr)`,r.style.gridTemplateRows=`repeat(${n.plotHeight}, minmax(0, 1fr)`;let t=Math.max(n.plotWidth,n.plotHeight);r.style.width=600/t*n.plotWidth+"px",r.style.height=600/t*n.plotHeight+"px"},get plotHeight(){return this._plotHeight},set plotHeight(e){if(e<this._plotHeight)for(let i=e*this._plotWidth;i<this._plotWidth*this._plotHeight;i++)r.removeChild(r.children[e*this._plotWidth]);else for(let i=this._plotWidth*this._plotHeight;i<e*this._plotWidth;i++)ee(r,i);this._plotHeight=e,r.style.gridTemplateColumns=`repeat(${this._plotWidth}, minmax(0, 1fr)`,r.style.gridTemplateRows=`repeat(${this._plotHeight}, minmax(0, 1fr)`;let t=Math.max(this.plotWidth,this.plotHeight);r.style.width=600/t*this.plotWidth+"px",r.style.height=600/t*this.plotHeight+"px"},upgradeBundles:n.upgradeBundles,offers:n.offers};for(let e=0;e<n.plotWidth*n.plotHeight;e++)ee(r,e);document.getElementById("gameId").innerText=s.gameId,Object.keys(n.plot).forEach(e=>{e<0||e>=r.children.length||(r.children[e].style.backgroundImage="url('/products/"+n.plot[e].type+".png')",r.children[e].style.backgroundPositionY="40%")}),Object.keys(l.availableProducts).forEach(e=>{l.availableProducts[e].isCrop&&(R[e].children[0].innerText="+"+h(n.cropEfficiencies[e]),R[e].children[1].innerText=h(n.seeds[e]))}),z(G(B,"players"),e=>{e.docChanges().forEach(t=>{t.type=="added"&&t.doc.id!=s.playerId&&ye(document.getElementById("tradingStands"),t.doc.id,s.gameId,g)})});let q=[0],ue=G(F,"games",s.gameId,"players",s.playerId,"blenders"),ae=!1,se=document.getElementById("blenderCost");z(ue,e=>{let t=[];e.docs.forEach(i=>{let o=i.data(),d=o.endTimestamp;o.queuedBlends.slice(1).forEach(c=>{d+=m[k.findIndex(c.recipeId)]*c.count}),t.push(d)}),q=t,ae||(ae=!0,Array.from(document.getElementsByClassName("blenderSelect")).forEach(i=>{for(let o=0;o<q.length;o++){let d=document.createElement("option");d.innerText=o+1,d.value=o+1,i.appendChild(d)}})),se.innerText=l.initialBlenderCost*Math.pow(l.blenderCostRate,h(q.length))});let te=document.getElementById("blenderFinishTimer");setInterval(function(){let e=q[parseInt($.value)-1]-Date.now();isNaN(e)&&(e=0),e<0&&(e=0),v!=-1&&W.value!=""&&(e+=parseInt(W.value)*m[v].time*1e3),e=Math.ceil(e/1e3),e<=10?te.style.color="red":te.style.color="black",te.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")});let ne=document.getElementById("blenderTimer"),he=document.getElementById("blenderTimeSelect");setInterval(function(){let e=q[parseInt(he.value)-1]-Date.now();isNaN(e)&&(e=0),e<0&&(e=0),e=Math.ceil(e/1e3),e<=10?ne.style.color="red":ne.style.color="black",ne.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")});let ie=!1;z(B,async e=>{let t=e.data();if(t.currentRound>l.numRounds){let i=(await oe(G(F,"games",s.gameId,"players"))).docs;i=Array.from(i).sort((d,c)=>c.data().utility-d.data().utility);let o=1;i.forEach(d=>{if(d.id==s.playerId){document.getElementById("finalUtility").innerText=d.data().utility;let c=document.getElementById("finalPlace");o==1?(c.classList.add("result-1st"),c.innerText="1st place!!!"):o==2?(c.classList.add("result-2nd"),c.innerText="2nd place!!"):o==3?(c.classList.add("result-3rd"),c.innerText="3rd place!"):o<20?c.innerText=o+"th place":o%10==1?c.innerText=o+"st place":o%10==2?c.innerText=o+"rd place":c.innerText=o+"th place"}o++}),document.getElementById("finishedOverlay").classList.remove("!hidden");return}if(l.paused=t.paused,l.pauseTimestamp=t.pauseTimestamp,t.specialUpgradesEnabled&&(l.specialUpgradeBundle.currentBid=t.specialUpgradeBundle.currentBid,l.specialUpgradeBundle.currentHolder=t.specialUpgradeBundle.currentHolder,l.specialUpgradeBundle.endTimestamp=t.specialUpgradeBundle.endTimestamp,l.specialUpgradeBundle.upgradeBundle=t.specialUpgradeBundle.upgradeBundle),C.innerText=="0:00"||t.roundSection!=l.roundSection||t.roundSection=="Trading"){ie=!0,l.availableProducts=t.availableProducts,l.currentRound=t.currentRound,l.endTimestamp=t.endTimestamp,l.plotHeight=t.plotHeight,l.plotWidth=t.plotWidth,l.roundSection=t.roundSection,l.season=t.season,l.specialUpgradesEnabled=t.specialUpgradesEnabled,document.getElementById("season").innerText=["Spring","Summer","Fall","Winter"][t.season],document.getElementById("stage").innerText=t.roundSection;let i=Math.ceil((t.endTimestamp-Date.now())/1e3);i<0&&(i=0),C.innerText=Math.floor(i/60)+":"+(i%60).toString().padStart(2,"0");let o=document.getElementById("offers"),d=document.getElementById("tradingSection");l.roundSection=="Trading"?(o.classList.add("!hidden"),d.classList.remove("!hidden"),Array.from(o.children).forEach(c=>{c.children[1].disabled=!0,c.children[2].disabled=!0})):(o.classList.remove("!hidden"),d.classList.add("!hidden"),Array.from(o.children).forEach(c=>{c.children[1].disabled=!1,c.children[2].disabled=!1}))}}),document.getElementById("buyBlender").addEventListener("click",function(){l.currentRound==0||l.currentRound>l.numRounds||parseFloat(se.innerText)>n.money||(fetch("https://api.crop-trade-sim.physictype.dev/buyBlender",{method:"POST",credentials:"include",body:JSON.stringify({gameId:s.gameId}),headers:{"Content-type":"application/json; charset=UTF-8"}}),Array.from(document.getElementsByClassName("blenderSelect")).forEach(e=>{let t=document.createElement("option");t.innerText=e.children.length+1,t.value=e.children.length+1,e.appendChild(t)}))}),z(P,e=>{let t=e.data();t.upgradeBundles.length>n.upgradeBundles.length&&ge(n,l,t.upgradeBundles.slice(n.upgradeBundles.length)),t=le(t,l),Object.keys(t.products).forEach(i=>{n.products[i]=t.products[i]}),(C.innerText=="0:00"||ie||l.roundSection=="Trading")&&(ie=!1,n.money=t.money,n.plotWidth=t.plotWidth,n.plotHeight=t.plotHeight,Object.keys(t.plot).forEach(i=>{i<0||i>=r.children.length||(n.plot[i]=t.plot[i])}),Object.keys(n.plot).forEach(i=>{Object.keys(t.plot).includes(i)||delete n.plot[i]}),Object.keys(t.seeds).forEach(i=>{n.seeds[i]=t.seeds[i]}),Object.keys(t.cropEfficiencies).forEach(i=>{n.cropEfficiencies[i]=t.cropEfficiencies[i]}))})}export{Ie as renderElement};
