import{h as ce}from"./htm.module-D5ksKIML.js";import{G as w,_ as he}from"./index-CiBeHHIM.js";import{_ as Z}from"./lodash-VM-_t6tq.js";const E=ce.bind(he);function h(c){return c??0}function re(c,m){let g=c;return m.split(".").forEach(a=>{g=g[a]}),g}function ae(c,m,g){if(m.split(".").length==1)return c[m]=g,c;let a=m.split(/\.(.*)/s),f=a[0],n=a[1];return c[f]=ae(c[f],n,g),c}function ee(c,m){if(m.split(".").length==1)return m=="*"?Object.keys(c):m;let g=m.split(/\.(.*)/s),a=g[0],f=g[1],n=[];return a=="*"?Object.keys(c).forEach(T=>{ee(c[T],f).forEach(S=>{n.push(T+"."+S)})}):ee(c[a],f).forEach(T=>{n.push(a+"."+T)}),n}function te(c,m,g){if(typeof m>"u")return NaN;if(typeof m=="number")return m;if(m=="this")return re(c,g);if(typeof m=="string")return re(c,m);let a=te(c,m.left,g),f=te(c,m.right,g);switch(m.operation){case"+":return a+f;case"-":return a-f;case"*":return a*f;case"/":return a/f;case"&":return a&f;case"|":return a|f;default:return NaN}}function ue(c,m){let g=Z.cloneDeep(m);return g.player=Z.cloneDeep(c),c.upgradeBundles.forEach(a=>{a.upgrades.forEach(f=>{let n=Z.cloneDeep(g);ee(n,f.target).forEach(T=>{ae(g,T,te(n,f,T))})})}),g.player}function pe(c,m,g){for(let a=m;a<m+4;a++)if((g&1<<(c+a+3)%4)>0)return a;return 1/0}async function me(c,m,g,a){var t,Y;let f={nickname:"Player2",offers:{lettuce:{num:50,pricePer:2500}},cropEfficiencies:{wheat:5,lettuce:13},money:1e5};var n={availableProducts:{wheat:{maxScored:1500,seasonsMap:12,basePrice:750,minSeasons:2,efficiencyMax:20,efficiencyMin:3,isCrop:!0},lettuce:{maxScored:1e3,seasonsMap:9,basePrice:750,minSeasons:2,efficiencyMax:13,efficiencyMin:1,isCrop:!0},bread:{maxScored:300,isCrop:!1}}};let T=f.nickname,S=f.offers||{};const q=E`<div class="flex flex-col items-center">
		<p>User <span class="font-bold">${T}</span></p>
		<table class="m-2 w-full items-center border-2 p-2 text-center">
			<tr>
				<td>Product</td>
				<td>Amount</td>
				<td>Price Per</td>
				<td>Their Efficiency</td>
			</tr>
		</table>
		<button class="w-full text-center">Trade!</button>
	</div>`;let B=document.createElement("div");w(q,B),c.appendChild(B.children[0]);let G=c.children[c.children.length-1],y=c.children[c.children.length-1].children[1];Object.keys(a).forEach(l=>{let s=E`<td>${l}</td>
			<td></td>
			<td></td>
			<td></td>`,L=document.createElement("tr");w(s,L),y.appendChild(L)}),y.children[y.children.length-1].classList.add("border-b-4","border-double"),B=document.createElement("div");let F=E`<tr>
		<td>Product</td>
		<td>Number</td>
		<td>Total Cost</td>
	</tr>`,H=E`<tr>
		<td><select class="text-center"></select></td>
		<td><input type="number" min="0" placeholder="0" class="w-20 text-center"></input></td>
		<td>0</td>
	</tr>`;w(F,B),y.appendChild(B.children[0]),B=document.createElement("div"),w(H,B),y.appendChild(B.children[0]);let k=y.children[y.children.length-1];k.children[0].children[0].addEventListener("change",l=>{k.children[1].children[0].value="",k.children[2].innerText=0}),k.children[1].children[0].addEventListener("input",l=>{var W,R,z,j;let s=parseInt(k.children[1].children[0].value);(isNaN(s)||s<0)&&(s=0);let L=k.children[0].children[0].value;s>h((W=S[L])==null?void 0:W.num)&&(s=h((R=S[L])==null?void 0:R.num),k.children[1].children[0].value=s,k.children[2].innerText=s*(((z=S[L])==null?void 0:z.pricePer)||0));let C=((j=S[L])==null?void 0:j.pricePer)||0,O=Math.round(C*s);O>f.money&&(s=Math.floor(f.money/C),k.children[1].children[0].value=s,O=Math.round(C*s)),k.children[2].innerText=O}),Object.keys(a).forEach(l=>{let s=document.createElement("option");s.innerHTML=l,s.value=l,y.children[y.children.length-1].children[0].children[0].appendChild(s)}),S=f.offers;let $=y.children;for(let l=1;l<$.length-2;l++){let s=$[l].children[0].innerText.toLowerCase();$[l].children[1].innerText=parseInt(h((t=S[s])==null?void 0:t.num))||0,$[l].children[2].innerText=parseInt(h((Y=S[s])==null?void 0:Y.pricePer))||0,$[l].children[3].innerText=parseInt(h(f.cropEfficiencies[s])),n.availableProducts[s].isCrop||$[l].children[3].classList.add("bg-amber-200","text-amber-200")}G.children[G.children.length-1].addEventListener("click",l=>{var O,W,R;let s=k.children[0].children[0].value,L=parseInt(k.children[1].children[0].value);isNaN(L)||L<=0||Math.round((((O=S[s])==null?void 0:O.pricePer)||0)*L)>f.money||(S[s].num=(((W=S[s])==null?void 0:W.num)||0)-L,k.children[1].children[0].value="",k.children[2].innerText=0,y.children[2].children[1].innerText=(R=S[s])==null?void 0:R.num)})}async function ye(c,m){const g=E`<div class="pointer-none select-none">
		<div class="flex w-full">
			<div class="flex-1/2">
				<div id="leftParams" class="w-45"><div>No Game ID</div>
				<div>Money: <span id="money"></span></div>
				<div>Season: <span id="season">Spring</span></div>
				<div>Stage: <span id="stage">Planting</span></div></div>
			</div>
			<div><div class="flex-1/2 text-right text-6xl w-45" id="timer">0:00</div></div>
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
							id="marketplaceButton"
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
							id="tradingStandsButton"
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
							id="openRecipebook"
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
			class="tooltip-transparent pointer-events-none absolute m-1 !hidden h-min w-fit bg-amber-300 p-2 z-50 rounded-2xl shadow-2xl"
			id="tooltip"
		></div>
		<div id="howToGuide" class="flex flex-col absolute m-1 bg-amber-300 p-2 z-50 rounded-2xl shadow-2xl w-70 h-fit" style="left:300px;top:10px">
			<p></p>
			<p class="mt-auto"><button class="pr-2" id="howToBackwards">≪</button><span></span><button class="pl-2" id="howToForwards">≫</button></p>
		</div>
	</div>`;window.addEventListener("contextmenu",function(e){e.preventDefault()}),w(g,c),document.querySelectorAll(".box-heading").forEach(e=>{e.addEventListener("click",function(){e.parentElement.children[1].classList.toggle("!hidden")})});let a=document.getElementById("plot"),f=document.getElementById("money");var n={productUtilityDecay:"linear",productWeight:1,plantingTime:120,normalizeProductUtility:!1,offeringTime:60,initialUtility:0,moneyWeight:0,plotHeight:6,roundSection:"Planting",pauseTimestamp:0,host:"EOdlBKGjzyRWmvMGzl8nivFcN443",season:0,endTimestamp:12e4,availableProducts:{wheat:{maxScored:1500,seasonsMap:12,basePrice:750,minSeasons:2,efficiencyMax:20,efficiencyMin:3,isCrop:!0},lettuce:{maxScored:1e3,seasonsMap:9,basePrice:2e3,minSeasons:2,efficiencyMax:13,efficiencyMin:1,isCrop:!0},bread:{maxScored:300,isCrop:!1}},specialUpgradesEnabled:!1,moneyUtilityFunction:"linear",plotWidth:6,currentRound:1,initialBlenderCost:2e4,blenderCostRate:15,useUpgrades:[],processId:-1,initialMoney:1e5,paused:!0,zeroBlendTime:!1,numRounds:10,tradingTime:80};document.getElementById("season").innerText=["Spring","Summer","Fall","Winter"][n.season],document.getElementById("stage").innerText=n.roundSection;let T=document.getElementById("recipebook"),S=document.getElementById("recipebookSearch"),q=document.getElementById("sendBlenderId"),B=document.getElementById("recipeMultiplier"),G=document.getElementById("blendButton"),y=-1,F=[];{let e={results:[{name:"bread",count:2}],time:20,ingredients:[{count:10,name:"wheat"}],cost:2250},i=E`<div
				class="flex w-full items-center justify-end rounded-2xl p-5 text-center odd:bg-amber-100 hover:bg-amber-200"
			>
				<div
					class="flex justify-items-center gap-2 [&>*]:relative [&>*]:m-auto [&>*]:h-[53.33px] [&>*]:w-[53.33px] [&>*]:justify-self-center [&>*]:bg-contain"
				></div>
				<div class="ml-auto justify-self-end text-right">
					<p>Time required: ${e.time}</p>
					<p>Cost: ${e.cost}</p>
				</div>
			</div>`,r=document.createElement("div");w(i,r),T.appendChild(r.children[0]);let P=T.children[T.children.length-1],u=E`<div
				class="flex items-center justify-center text-3xl"
			>
				+
			</div>`,U=E`<div
				class="flex items-center justify-center text-2xl"
			>
				→
			</div>`;e.ingredients.forEach(function(o){if(P.children[0].children.length>0){let x=document.createElement("div");w(u,x),P.children[0].appendChild(x.children[0])}let d=E`<div
					class="border-2"
					style="background-image: url('/products/${o.name}.png');background-position-y: 50%;background-repeat:no-repeat;"
				>
					<p class="absolute right-1 bottom-0 text-sm">
						${o.count}
					</p>
				</div>`,p=document.createElement("div");w(d,p),p.children[0].addEventListener("mouseenter",function(){l.numHover==0&&l.element.classList.remove("!hidden"),l.numHover++,w(E`${o.count} x ${o.name}`,l.element)}),p.children[0].addEventListener("mouseleave",function(){l.numHover==1&&l.element.classList.add("!hidden"),l.numHover--}),P.children[0].appendChild(p.children[0])});let D=document.createElement("div");w(U,D),P.children[0].appendChild(D.children[0]);let v=!1;e.results.forEach(function(o){if(v){let x=document.createElement("div");w(u,x),P.children[0].appendChild(x.children[0])}v=!0;let d=E`<div
					class="border-2"
					style="background-image: url('/products/${o.name}.png');background-position-y: 50%;background-repeat:no-repeat;"
				>
					<p class="absolute right-1 bottom-0 text-sm">
						${o.count}
					</p>
				</div>`,p=document.createElement("div");w(d,p),p.children[0].addEventListener("mouseenter",function(){l.numHover==0&&l.element.classList.remove("!hidden"),l.numHover++,w(E`${o.count} x ${o.name}`,l.element)}),p.children[0].addEventListener("mouseleave",function(){l.numHover==1&&l.element.classList.add("!hidden"),l.numHover--}),P.children[0].appendChild(p.children[0])});let b=T.children.length-1;P.addEventListener("click",function(){T.children[b].classList.add("!bg-amber-200"),y!=-1&&T.children[y].classList.remove("!bg-amber-200"),y==b?y=-1:y=b}),F=[{results:[{name:"bread",count:2}],time:20,ingredients:[{count:11,name:"wheat"}],cost:2250}],S.addEventListener("input",function(){let o=S.value.split(",");for(let d=0;d<snapshot.docs.length;d++){let p=!0;o.forEach(function(x){if(!p)return;let I=!1;F[d].ingredients.forEach(N=>{I||N.name.includes(x.toLowerCase())&&(I=!0)}),I!=!0&&(F[d].results.forEach(N=>{I||N.name.includes(x.toLowerCase())&&(I=!0)}),I==!1&&(p=!1))}),p?T.children[d].classList.remove("!hidden"):T.children[d].classList.add("!hidden")}}),B.addEventListener("input",function(){if(y==-1&&(B.value=""),B.value=="")return;let o=parseInt(B.value),d=F[y];d.time*o>1800&&(o=Math.floor(1800/d.time)),t.money<d.cost*o&&(o=Math.floor(t.money/d.cost)),d.ingredients.forEach(p=>{h(t.products[p.name])<p.count*o&&(o=Math.floor(h(t.products[p.name])/p.count))}),B.value=o}),G.addEventListener("click",function(){y!=-1&&(B.value==""||q.value==""||(B.value=""))})}var H=n.availableProducts,k=document.getElementById("timer");setInterval(function(){let e=Math.ceil((n.endTimestamp-Date.now())/1e3);n.paused&&(e=Math.ceil((n.endTimestamp-n.pauseTimestamp)/1e3)),isNaN(e)&&(e=0),e<0&&(e=0),e<=10?k.style.color="red":k.style.color="black",k.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")});var $=document.getElementById("specialUpgradeTimer");setInterval(function(){if(n.specialUpgradeBundle==null)return;let e=Math.ceil((n.specialUpgradeBundle.endTimestamp-Date.now())/1e3);isNaN(e)&&(e=0),e<0&&(e=0),e<=10?$.style.color="red":$.style.color="black",$.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")});var t={seeds:{},upgradeBundles:[],plotHeight:6,plotWidth:6,nickname:"a",offers:{},cropEfficiencies:{wheat:10,lettuce:2},plot:{},products:{},utility:0,money:1e5};t=ue(t,n),a.style.gridTemplateColumns=`repeat(${t.plotWidth}, minmax(0, 1fr)`,a.style.gridTemplateRows=`repeat(${t.plotHeight}, minmax(0, 1fr)`;let Y=Math.max(t.plotWidth,t.plotHeight);a.style.width=600/Y*t.plotWidth+"px",a.style.height=600/Y*t.plotHeight+"px";let l={element:document.getElementById("tooltip"),numHover:0};(function(){let e=[],i=!1;document.addEventListener("mousemove",function(r){l.element.style.left=r.clientX+"px",l.element.style.top=r.clientY+"px",i=!0}),setInterval(function(){e.push(i),e.length>125&&(e=e.slice(e.length-125,e.length)),i=!1;for(let r=0;r<e.length;r++)if(e[r]){l.element.classList.add("tooltip-transparent"),l.element.classList.remove("tooltip-opaque");return}l.element.classList.add("tooltip-opaque"),l.element.classList.remove("tooltip-transparent")})})();var s={},L={};let C="";function O(e,i,r){return r=="linear"?i-e+1:r=="hyperbolic"?i/e:1}function W(e,i,r){let P=0;for(let u=1;u<=Math.min(e,i);u++)P+=O(u,i,r);return P}Object.keys(H).forEach(e=>{var U,D;let i=document.createElement("div");i.style.backgroundImage=`url('/products/${e}.png')`,i.style.backgroundPositionY="50%";let r=E`<p class="absolute top-0 right-1 text-sm">
				≤${h(n.availableProducts[e].maxScored)}
			</p>
			<p class="absolute right-1 bottom-0 text-sm">
				${h(t.products[e])}
			</p>`;if(document.getElementById("products").appendChild(i),L[e]=i,w(r,i),i.addEventListener("mouseenter",function(){l.numHover++,l.numHover==1&&l.element.classList.remove("!hidden");let v=[];for(let d=0;d<4;d++)(n.availableProducts[e].seasonsMap&1<<d)>0&&v.push(["Spring","Summer","Fall","Winter"][d]);let b=W(h(t.products[e]),n.availableProducts[e].maxScored,n.productUtilityDecay);b*=n.productWeight,n.normalizeProductUtility&&(b/=W(n.availableProducts[e].maxScored,n.availableProducts[e].maxScored,n.productUtilityDecay),b*=100);let o;n.availableProducts[e].isCrop?o=E`<p>Crops of <span>${e}</span>.</p>
					<p>
						Harvests in${" "}
						<span>${v.join(", ")}.</span>
					</p>
					<p>
						Takes a minimum of
						<span
							>${" "+n.availableProducts[e].minSeasons+" "}</span
						>
						seasons to grow.
					</p>
					<p>
						A maximum of
						<span
							>${" "+n.availableProducts[e].maxScored+" "}</span
						>
						crops give utility.
					</p>
					<p>
						You harvest
						<span
							>${" "+t.cropEfficiencies[e]+" "}</span
						>
						crops per one seed.
					</p>
					<p>
						Your current utility from this crop is
						<span>${" "+b.toFixed(3)}</span>.
					</p>`:o=E`<p>Products of <span>${e}</span>.</p>
					<p>
						A maximum of
						<span
							>${" "+n.availableProducts[e].maxScored+" "}</span
						>
						products give utility.
					</p>
					<p>
						Your current utility from this product is
						<span>${" "+b.toFixed(3)}</span>.
					</p>`,w(o,l.element)}),i.addEventListener("mouseleave",function(){l.numHover--,l.numHover==0&&l.element.classList.add("!hidden")}),n.availableProducts[e].isCrop){let v=document.createElement("div");v.style.backgroundImage=`url('/products/${e}.png')`,v.style.backgroundPositionY="50%";let b=E`<p class="absolute top-0 right-1 text-sm">
					+1
				</p>
				<p class="absolute right-1 bottom-0 text-sm">
					${h(t.seeds[e])}
				</p>`;document.getElementById("seeds").appendChild(v),w(b,v),v.addEventListener("click",o=>{n.roundSection!="Planting"||n.currentRound==0||n.currentRound>n.numRounds||h(t.seeds[e])!=0&&(C!=""&&(s[C].style.borderWidth="1px"),C==e?C="":(C=e,s[C].style.borderWidth="3px"))}),s[e]=v,v.addEventListener("mouseenter",function(){l.numHover++,l.numHover==1&&l.element.classList.remove("!hidden");let o=[];for(let x=0;x<4;x++)(n.availableProducts[e].seasonsMap&1<<x)>0&&o.push(["Spring","Summer","Fall","Winter"][x]);let d=W(h(t.products[e]),n.availableProducts[e].maxScored,n.productUtilityDecay);d*=n.productWeight,n.normalizeProductUtility&&(d/=W(n.availableProducts[e].maxScored,n.availableProducts[e].maxScored,n.productUtilityDecay),d*=100);let p=E`<p>Seeds of <span>${e}</span>.</p>
					<p>
						Harvests in${" "}
						<span>${o.join(", ")}</span>.
					</p>
					<p>
						Takes a minimum of
						<span
							>${" "+n.availableProducts[e].minSeasons+" "}</span
						>
						seasons to grow.
					</p>
					<p>
						A maximum of
						<span
							>${" "+n.availableProducts[e].maxScored+" "}</span
						>
						products give utility.
					</p>
					<p>
						You harvest
						<span
							>${" "+t.cropEfficiencies[e]+" "}</span
						>
						crops per one seed.
					</p>
					<p>
						Your current utility from this product is
						<span>${" "+d.toFixed(3)}</span>.
					</p>`;w(p,l.element)}),v.addEventListener("mouseleave",function(){l.numHover--,l.numHover==0&&l.element.classList.add("!hidden")})}const P=E`<td>${e}</td>
			<td>
				<input type="number" placeholder="0" class="w-20 text-center" />
			</td>
			<td>
				<input type="number" placeholder="0" class="w-20 text-center" />
			</td>
			<td />`,u=document.createElement("tr");if(w(P,u),u.children[1].children[0].value=((U=t.offers[e])==null?void 0:U.num)||"",u.children[2].children[0].value=((D=t.offers[e])==null?void 0:D.pricePer)||"",u.children[1].children[0].addEventListener("input",v=>{var b,o,d,p;if(n.roundSection!="Offering"||n.currentRound==0||n.currentRound>n.numRounds){u.children[1].children[0].value=((b=t.offers[e])==null?void 0:b.num)||"";return}parseInt(u.children[1].children[0].value)>h(t.products[e])&&(u.children[1].children[0].value=h(t.products[e])),parseInt(u.children[1].children[0].value)>=0||(u.children[1].children[0].value=((o=t.offers[e])==null?void 0:o.num)||""),h((d=t.offers[e])==null?void 0:d.num)!=h(parseInt(u.children[1].children[0].value))&&(t.offers[e]={num:h(parseInt(u.children[1].children[0].value)),pricePer:h((p=t.offers[e])==null?void 0:p.pricePer)})}),u.children[2].children[0].addEventListener("input",v=>{var b,o,d,p;if(n.roundSection=="Trading"||n.currentRound==0||n.currentRound>n.numRounds){u.children[2].children[0].value=((b=t.offers[e])==null?void 0:b.pricePer)||"",v.preventDefault();return}parseInt(u.children[2].children[0].value)>=0||(u.children[2].children[0].value=((o=t.offers[e])==null?void 0:o.pricePer)||""),h((d=t.offers[e])==null?void 0:d.pricePer)!=h(parseInt(u.children[2].children[0].value))&&(t.offers[e]={pricePer:h(parseInt(u.children[2].children[0].value)),num:h((p=t.offers[e])==null?void 0:p.num)})}),document.getElementById("offers").appendChild(u),n.availableProducts[e].isCrop){let v=[];for(let x=0;x<4;x++)(n.availableProducts[e].seasonsMap&1<<x)>0&&v.push(["Spring","Summer","Fall","Winter"][x]);let b=E`<div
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
					<p>Harvests in ${v.join(", ")}.</p>
					<p>
						Minimum seasons:${" "}
						${H[e].minSeasons}.
					</p>
					<p>
						Maximum scored:${" "}
						${H[e].maxScored}.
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
								>${H[e].basePrice}.00</span
							>
						</p>
					</div>
					<button
						class="h-20 rounded bg-blue-500 px-4 py-2 text-white"
					>
						Buy
					</button>
				</div>
			</div>`,o=document.createElement("div");w(b,o);let d=o.children[0].children[2].children[0];d.children[0].addEventListener("input",x=>{let I=parseInt(d.children[0].value);I>=0||(I=0,d.children[0].value="");let N=Math.round(H[e].basePrice*Math.pow(I,.9));N>t.money&&(I=Math.floor(Math.pow(t.money/H[e].basePrice,1/.9)),d.children[0].value=I,N=Math.round(H[e].basePrice*Math.pow(I,.9)));let se=N/I||H[e].basePrice;d.children[1].children[0].innerText=N,d.children[2].children[0].innerText=se.toFixed(2)}),o.children[0].children[2].children[1].addEventListener("click",x=>{if(n.currentRound==0||n.currentRound>n.numRounds)return;let I=parseInt(d.children[0].value);if(isNaN(I)||I<=0)return;let N=Math.round(H.wheat.basePrice*Math.pow(I,.9));t.money-=N,t.seeds.wheat=h(t.seeds.wheat)+I,d.children[0].value=0,d.children[1].children[0].innerText=0,d.children[2].children[0].innerText=0}),document.getElementById("marketplace").appendChild(o.children[0])}});function R(e,i){let r=document.createElement("div");r.innerText="",r.addEventListener("click",function(){n.roundSection!="Planting"||n.currentRound==0||n.currentRound>n.numRounds||t.seeds[C]>0&&(t.plot[i]={type:C,stage:0},t.seeds[C]--)});let P=!1;r.addEventListener("mouseenter",function(){var u;((u=t.plot[i])==null?void 0:u.type)>""&&(l.numHover+=1,l.element.classList.remove("!hidden"),P=!0)}),r.addEventListener("mouseleave",function(){var u;((u=t.plot[i])==null?void 0:u.type)>""&&P&&(l.numHover-=1,P=!1),l.numHover==0&&l.element.classList.add("!hidden")}),r.addEventListener("mousemove",function(u){var U,D,v,b,o,d;if(((U=t.plot[i])==null?void 0:U.type)>""){l.element.classList.remove("!hidden");let p=E`<p>
						A ${(D=t.plot[i])==null?void 0:D.type} crop of stage
						${" "+((v=t.plot[i])==null?void 0:v.stage)}.
					</p>
					<p>
						Will be ready in${" "}
						${pe(n.season,n.availableProducts[(b=t.plot[i])==null?void 0:b.type].minSeasons-((o=t.plot[i])==null?void 0:o.stage),n.availableProducts[(d=t.plot[i])==null?void 0:d.type].seasonsMap)}
						${" "}season(s).
					</p>`;w(p,l.element)}}),e.appendChild(r)}f.innerText=t.money,t={_money:t.money,_plotWidth:t.plotWidth,_plotHeight:t.plotHeight,products:new Proxy(t.products,{set(e,i,r){return Object.keys(n.availableProducts).includes(i)&&(L[i].children[1].innerText=h(r)),e[i]=h(r),!0}}),seeds:new Proxy(t.seeds,{set(e,i,r){return s[i].children[1].innerText=h(r),e[i]=h(r),!0}}),plot:new Proxy(t.plot,{set(e,i,r){return i<0||i>=t.plotWidth*t.plotHeight?!1:(a.children[i].style.backgroundImage="url('/products/"+r.type+".png')",a.children[i].style.backgroundPositionY="40%",e[i]=r,!0)},deleteProperty(e,i){return i<0||i>=t.plotWidth*t.plotHeight?!1:(a.children[i].style.backgroundImage="",a.children[i].matches(":hover")&&(l.numHover--,l.numHover==0&&l.element.classList.add("!hidden")),delete e[i],!0)}}),cropEfficiencies:new Proxy(t.cropEfficiencies,{set(e,i,r){return s[i].children[0].innerText="+"+h(r),e[i]=h(r),!0}}),get money(){return this._money},set money(e){f.innerText=e,this._money=e},get plotWidth(){return this._plotWidth},set plotWidth(e){if(e<this._plotWidth)for(let r=e*this._plotHeight;r<this._plotWidth*this._plotHeight;r++)a.removeChild(a.children[e*this._plotHeight]);else for(let r=this._plotWidth*this._plotHeight;r<e*this._plotHeight;r++)R(a,r);this._plotWidth=e,a.style.gridTemplateColumns=`repeat(${t.plotWidth}, minmax(0, 1fr)`,a.style.gridTemplateRows=`repeat(${t.plotHeight}, minmax(0, 1fr)`;let i=Math.max(t.plotWidth,t.plotHeight);a.style.width=600/i*t.plotWidth+"px",a.style.height=600/i*t.plotHeight+"px"},get plotHeight(){return this._plotHeight},set plotHeight(e){if(e<this._plotHeight)for(let r=e*this._plotWidth;r<this._plotWidth*this._plotHeight;r++)a.removeChild(a.children[e*this._plotWidth]);else for(let r=this._plotWidth*this._plotHeight;r<e*this._plotWidth;r++)R(a,r);this._plotHeight=e,a.style.gridTemplateColumns=`repeat(${this._plotWidth}, minmax(0, 1fr)`,a.style.gridTemplateRows=`repeat(${this._plotHeight}, minmax(0, 1fr)`;let i=Math.max(this.plotWidth,this.plotHeight);a.style.width=600/i*this.plotWidth+"px",a.style.height=600/i*this.plotHeight+"px"},upgradeBundles:t.upgradeBundles,offers:t.offers};for(let e=0;e<t.plotWidth*t.plotHeight;e++)R(a,e);Object.keys(t.plot).forEach(e=>{e<0||e>=a.children.length||(a.children[e].style.backgroundImage="url('/products/"+t.plot[e].type+".png')",a.children[e].style.backgroundPositionY="40%")}),Object.keys(n.availableProducts).forEach(e=>{n.availableProducts[e].isCrop&&(s[e].children[0].innerText="+"+h(t.cropEfficiencies[e]),s[e].children[1].innerText=h(t.seeds[e]))}),me(document.getElementById("tradingStands"),"","",H);let z=[0],j=document.getElementById("blenderCost");j.innerText=n.initialBlenderCost;let X=document.getElementById("blenderFinishTimer");setInterval(function(){let e=z[parseInt(q.value)-1]-Date.now();isNaN(e)&&(e=0),e<0&&(e=0),y!=-1&&B.value!=""&&(e+=parseInt(B.value)*F[y].time*1e3),e=Math.ceil(e/1e3),e<=10?X.style.color="red":X.style.color="black",X.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")});let K=document.getElementById("blenderTimer"),de=document.getElementById("blenderTimeSelect");setInterval(function(){let e=z[parseInt(de.value)-1]-Date.now();isNaN(e)&&(e=0),e<0&&(e=0),e=Math.ceil(e/1e3),e<=10?K.style.color="red":K.style.color="black",K.innerText=Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")}),document.getElementById("buyBlender").addEventListener("click",function(){n.currentRound==0||n.currentRound>n.numRounds||parseFloat(j.innerText)>t.money||(t.money-=parseFloat(j.innerText),Array.from(document.getElementsByClassName("blenderSelect")).forEach(e=>{let i=document.createElement("option");i.innerText=e.children.length+1,i.value=e.children.length+1,e.appendChild(i)}))});let A=document.getElementById("howToGuide"),V=!1,ne=300,ie=10,M=0,_=[{text:"Welcome to crop trade sim! This simulation was started in a project to teach comparative advantage. Click the right arrow to continue.",highlight:[],advance:[],special:[]},{text:"First, look at the left side of the screen. One important part of this is the 'Stage,' which determines what you can and cannot do.",highlight:[document.getElementById("leftParams")],advance:[],special:[]},{text:"The right of the screen contains the timer, which tells you how much time is left in the current <em>stage</em>.",highlight:[document.getElementById("timer")],advance:[],special:[]},{text:"The goal of this game is to have the most utility, a measure of value. To gain utility, we need to buy some crops. Open the crop marketplace.",highlight:[document.getElementById("marketplaceButton")],advance:[{target:document.getElementById("marketplaceButton"),type:"click"}],special:[]},{text:"Now, click the input box to choose how many wheat you'd like to purchase. Try entering 10.",highlight:[document.getElementById("marketplace").children[0].children[2].children[0].children[0]],advance:[{target:document.getElementById("marketplace").children[0].children[2].children[0].children[0],type:"input"}],special:[]},{text:"Notice that the price for each crop lowers when buying in bulk. Now, buy the crops!",highlight:[document.getElementById("marketplace").children[0].children[2].children[1]],advance:[{target:document.getElementById("marketplace").children[0].children[2].children[1],type:"click"}],special:[]},{text:"Now, exit the marketplace by clicking outside of the window.",highlight:[],advance:[{target:document.getElementById("marketOverlay"),type:"click"}],special:[]},{text:"In the planting stage, we can plant our crops! First, let's hover over the crop icon to see the 'tooltip.'",highlight:[document.getElementById("seeds").children[0]],advance:[{target:document.getElementById("seeds").children[0],type:"mouseenter"}],special:[]},{text:"This can be very helpful when there are many crops and too many parameters to remember, such as when a crop will grow. Now, click to select the crop.",highlight:[document.getElementById("seeds").children[0]],advance:[{target:document.getElementById("seeds").children[0],type:"click"}],special:[]},{text:"Click the square to plant. The tooltip will appear again, showing the properties of this crop.",highlight:[document.getElementById("plot").children[0]],advance:[{target:document.getElementById("plot").children[0],type:"click"}],special:[]},{text:"Normally, you would have to wait until the end of the planting stage for your crops to get harvested, but just click the right arrow in this case.",highlight:[],advance:[],special:[]},{text:"You'll notice for each wheat crop, you got 10 wheat product! This is because your <em>crop efficiency</em> for wheat is 10.",highlight:[document.getElementById("products").children[0].children[1]],advance:[],special:[()=>{Object.keys(t.plot).forEach(e=>{delete t.plot[e],t.products.wheat=h(t.products.wheat),t.products.wheat+=t.cropEfficiencies.wheat})}]},{text:"Your efficiency is displayed in the seeds section with a plus sign before it, and is also displayed on the tooltip when hovering over the icons in the crops or products sections.",highlight:[document.getElementById("seeds").children[0].children[0]],advance:[],special:[]},{text:"Now, we are in the offering phase! Offer a few crops...",highlight:[document.getElementById("offers").children[1].children[1].children[0]],advance:[{target:document.getElementById("offers").children[1].children[1].children[0],type:"input"}],special:[()=>{document.getElementById("stage").innerText="Offering",n.roundSection="Offering"}]},{text:"...and set a price!",highlight:[document.getElementById("offers").children[1].children[2].children[0]],advance:[{target:document.getElementById("offers").children[1].children[2].children[0],type:"input"}],special:[]},{text:"After the offering stage, there is the trading stage. Open the trading stands.",highlight:[document.getElementById("tradingStandsButton")],advance:[{target:document.getElementById("tradingStandsButton"),type:"click"}],special:[()=>{document.getElementById("stage").innerText="Trading",n.roundSection="Trading"}]},{text:"You can trade with other players here! The possible trades are controlled by what other players have offered. Select 'lettuce.'",highlight:[document.getElementById("tradingStands").children[0].children[1].children[5].children[0].children[0]],advance:[{target:document.getElementById("tradingStands").children[0].children[1].children[5].children[0].children[0],type:"input"}],special:[]},{text:"Choose how many lettuce <em>product</em> you'd like to purchase!",highlight:[document.getElementById("tradingStands").children[0].children[1].children[5].children[1].children[0]],advance:[{target:document.getElementById("tradingStands").children[0].children[1].children[5].children[1].children[0],type:"input"}],special:[]},{text:"Now, click the trade button!",highlight:[document.getElementById("tradingStands").children[0].children[2]],advance:[{target:document.getElementById("tradingStands").children[0].children[2],type:"click"}],special:[]},{text:"Exit the trading stands.",highlight:[],advance:[{target:document.getElementById("tradeOverlay"),type:"click"}],special:[]},{text:"One more way to make products: the blender. First, buy a blender.",highlight:[document.getElementById("buyBlender")],advance:[{target:document.getElementById("buyBlender"),type:"click"}],special:[]},{text:"Then, open the recipebook!",highlight:[document.getElementById("openRecipebook")],advance:[{target:document.getElementById("openRecipebook"),type:"click"}],special:[]},{text:"Click the recipe...",highlight:[document.getElementById("recipebook").children[0]],advance:[{target:document.getElementById("recipebook").children[0],type:"click"}],special:[]},{text:"...enter the amount of the recipe you want to blend...",highlight:[document.getElementById("recipeMultiplier")],advance:[{target:document.getElementById("recipeMultiplier"),type:"input"}],special:[]},{text:"...and blend! In a real game, the timer will start, but alas deadlines...",highlight:[document.getElementById("blendButton")],advance:[{target:document.getElementById("blendButton"),type:"click"}],special:[]},{text:"Now, exit the recipebooks.",highlight:[],advance:[{target:document.getElementById("recipebookOverlay"),type:"click"}],special:[]},{text:"There's one more thing to talk about—how is everything scored? This depends on the specific parameters of each game.",highlight:[],advance:[],special:[]},{text:"One important concept this is built on is the <em>law of diminishing marginal utility</em>. This is the idea that each unit of product will yield less extra value.",highlight:[],advance:[],special:[]},{text:"In the default settings, the utility of each unit decreases <em>linearly</em>. In other words, each product will be valued at one less utility than the last, but this is clamped to never go below zero.",highlight:[],advance:[],special:[]},{text:"To control this, each crop has a 'maximum scored' property, in the products section before a less than or equal sign and also on the tooltip.",highlight:[],advance:[document.getElementById("products").children[0].children[0]],special:[]},{text:"If the maximum scored of some product is 1000, the first product will be worth 1000 utility, and the 1000th product will be worth 1 utility.",highlight:[],advance:[],special:[]},{text:"These utilities may be <em>normalized</em>, meaning the maximum utility from one product is set to equal the maximum utility from every other product. Now, hover over the wheat product icon.",highlight:[document.getElementById("products").children[0]],advance:[{target:document.getElementById("products").children[0],type:"mouseenter"}],special:[]},{text:"Your current utility gained from each crop is displayed here for convenience.",highlight:[],advance:[],special:[]},{text:"Additionally, there can be utility gained from saving money, but the default options do not turn this on. Be careful of what your game's settings are—they can change your score a lot.",highlight:[],advance:[],special:[]},{text:"That's all for now! Thank you for taking the time to play this game.",highlight:[],advance:[],special:[]}];function le(){_[M].highlight.forEach(e=>{e.classList.remove("highlight")}),_[M].advance.forEach(e=>{e.target.removeEventListener(e.type,Q)})}function J(){_[M].special.forEach(e=>{e()}),A.children[0].innerHTML=_[M].text,_[M].highlight.forEach(e=>{e.classList.add("highlight")}),A.children[1].children[1].innerText=M+1+"/"+_.length,setTimeout(function(){_[M].advance.forEach(e=>{e.target.addEventListener(e.type,Q)})},10)}function Q(){M!=_.length-1&&(le(),M++,J())}function oe(){M!=0&&(le(),M--,J())}document.getElementById("howToBackwards").addEventListener("click",oe),document.getElementById("howToForwards").addEventListener("click",Q),document.addEventListener("mousemove",function(e){V&&(ne+=e.movementX,ie+=e.movementY,A.style.left=ne+"px",A.style.top=ie+"px")}),document.querySelectorAll(".overlay-button").forEach(e=>{let i=document.getElementById(e.dataset.pointer);i.children[0].addEventListener("click",r=>{r.stopPropagation()}),i.addEventListener("click",r=>{i.classList.toggle("!hidden")}),e.addEventListener("click",r=>{i.classList.toggle("!hidden")})}),A.addEventListener("mousedown",function(e){V=!0}),document.addEventListener("mouseup",function(e){V=!1}),J()}export{ye as renderElement};
