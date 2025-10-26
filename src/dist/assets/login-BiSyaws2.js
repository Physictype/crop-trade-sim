import{h as r}from"./htm.module-D5ksKIML.js";import{G as a,_ as d}from"./index-CiBeHHIM.js";import{s,f as m}from"./firebase-DeO2JE-o.js";const l=r.bind(d);function b(i,c){const t=l`
		<div class="items-center self-center">
			<h2>Login</h2>
			<input id="email" type="email" class="border-1 border-black" />
			<br />
			<button
				id="sendLink"
				class="rounded-xl bg-blue-500 p-2 text-amber-50"
			>
				Send Link
			</button>
			<p id="confirmation" class="hidden">
				A link has been sent to your email address. Make sure to check
				your spam folder if you don't recieve it.
			</p>
		</div>
	`;a(t,i),document.getElementById("sendLink").addEventListener("click",function(){document.getElementById("confirmation").classList.add("hidden");let e=document.getElementById("email").value;var o={url:location.origin+"/finishLogin",handleCodeInApp:!0,iOS:{bundleId:"com.example.ios"},android:{packageName:"com.example.android",installApp:!0,minimumVersion:"12"}};s(m,e,o).then(()=>{document.getElementById("confirmation").classList.remove("hidden"),window.localStorage.setItem("email",e)}).catch(n=>{console.error("Firebase Error Code:",n.code),console.error("Firebase Error Message:",n.message)})})}export{b as renderElement};
