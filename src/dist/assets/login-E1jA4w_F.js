import{s as a,h as r,f as l}from"./firebase-JZ5KUJlZ.js";import{E as s,_ as d}from"./index-3d-ppFYq.js";const m=r.bind(d);function p(t,c){const o=m`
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
	`;s(o,t),document.getElementById("sendLink").addEventListener("click",function(){let e=document.getElementById("email").value;var i={url:"http://localhost:5173/finishLogin",handleCodeInApp:!0,iOS:{bundleId:"com.example.ios"},android:{packageName:"com.example.android",installApp:!0,minimumVersion:"12"}};a(l,e,i).then(()=>{console.log("yay!"),window.localStorage.setItem("email",e)}).catch(n=>{console.error("Firebase Error Code:",n.code),console.error("Firebase Error Message:",n.message)})})}export{p as renderElement};
