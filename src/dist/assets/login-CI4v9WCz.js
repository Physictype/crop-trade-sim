import{s as a,h as s,f as r}from"./firebase-B2M6WZni.js";import{E as d,_ as l}from"./index-BbF0xjOE.js";const m=s.bind(l);function g(i,c){const o=m`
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
	`;d(o,i),document.getElementById("sendLink").addEventListener("click",function(){document.getElementById("confirmation").classList.add("hidden");let e=document.getElementById("email").value;console.log(location.origin);var t={url:location.origin+"/finishLogin",handleCodeInApp:!0,iOS:{bundleId:"com.example.ios"},android:{packageName:"com.example.android",installApp:!0,minimumVersion:"12"}};a(r,e,t).then(()=>{document.getElementById("confirmation").classList.remove("hidden"),window.localStorage.setItem("email",e)}).catch(n=>{console.error("Firebase Error Code:",n.code),console.error("Firebase Error Message:",n.message)})})}export{g as renderElement};
