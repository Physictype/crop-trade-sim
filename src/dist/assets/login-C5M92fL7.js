import{s as r,h as a,f as l}from"./firebase-B2M6WZni.js";import{E as s,_ as d}from"./index-BihSBLEO.js";const m=a.bind(d);function b(o,c){const i=m`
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
		</div>
	`;s(i,o),document.getElementById("sendLink").addEventListener("click",function(){let e=document.getElementById("email").value;console.log(location.origin);var t={url:location.origin+"/finishLogin",handleCodeInApp:!0,iOS:{bundleId:"com.example.ios"},android:{packageName:"com.example.android",installApp:!0,minimumVersion:"12"}};r(l,e,t).then(()=>{console.log("yay!"),window.localStorage.setItem("email",e)}).catch(n=>{console.error("Firebase Error Code:",n.code),console.error("Firebase Error Message:",n.message)})})}export{b as renderElement};
