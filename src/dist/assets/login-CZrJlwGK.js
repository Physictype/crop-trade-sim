import{s as a,h as s,f as r}from"./firebase-D3dhZIln.js";import{G as d,_ as l}from"./index-CRmyIa6K.js";const m=s.bind(l);function h(i,c){const t=m`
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
				your spam folder in case it was blocked by the email server.
			</p>
		</div>
	`;d(t,i),document.getElementById("sendLink").addEventListener("click",function(){document.getElementById("confirmation").classList.add("hidden");let e=document.getElementById("email").value;var o={url:location.origin+"/finishLogin",handleCodeInApp:!0,iOS:{bundleId:"com.example.ios"},android:{packageName:"com.example.android",installApp:!0,minimumVersion:"12"}};a(r,e,o).then(()=>{document.getElementById("confirmation").classList.remove("hidden"),window.localStorage.setItem("email",e)}).catch(n=>{console.error("Firebase Error Code:",n.code),console.error("Firebase Error Message:",n.message)})})}export{h as renderElement};
