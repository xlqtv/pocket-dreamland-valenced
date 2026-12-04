// @ts-nocheck
// Reconstructed from the tested v1.0.10 bundle.
import { React, ReactNative } from "@valenced/react"
import { lookupModule } from "@valenced/modules/finders"
import { withProps } from "@valenced/modules/finders/filters"
function t(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function n(e,t,n){return t=s(t),u(e,l()?Reflect.construct(t,n||[],s(e).constructor):t.apply(e,n))}function r(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)}function i(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function a(e,t,n){return t&&i(e.prototype,t),n&&i(e,n),e}function o(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function s(e){return s=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)},s(e)}function c(e,t){if(typeof t!=`function`&&t!==null)throw TypeError(`Super expression must either be null or a function`);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&d(e,t)}function l(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(l=function(){return!!e})()}function u(e,n){return n&&(f(n)===`object`||typeof n==`function`)?n:t(e)}function d(e,t){return d=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e},d(e,t)}function f(e){"@swc/helpers - typeof";return e&&typeof Symbol<`u`&&e.constructor===Symbol?`symbol`:typeof e}var p=`pocket-dreamland-hearts`,m=null,h=!1,g=0,_=/* @__PURE__ */ new Set,v=/* @__PURE__ */ new Set;function y(){_.forEach(function(e){return e()})}function b(){var[e,t]=React.useState(h);return React.useEffect(function(){var e=function(){return t(h)};return _.add(e),e(),function(){_.delete(e)}},[]),e}var x=[{g:`♥`,size:12,duration:4e3,phase:2e3,points:[[5,12],[17,38],[28,72],[39,18],[47,86],[58,43],[69,9],[78,65],[88,28],[94,91],[12,57],[53,64]],path:[[0,0,20],[.35,5,-5],[.65,-4,-25],[1,8,-55]],opacity:[[0,0],[.15,.8],[.65,.7],[.85,.6],[1,0]]},{g:`♡`,size:21,duration:5e3,phase:3e3,points:[[8,32],[19,81],[31,11],[42,54],[54,93],[63,24],[73,48],[82,77],[92,15],[25,62],[46,29],[67,85]],path:[[0,3,30],[.4,-6,-10],[.7,5,-30],[1,-8,-60]],opacity:[[0,0],[.15,.75],[.7,.65],[1,0]]},{g:`♥`,size:27,duration:6e3,phase:4e3,points:[[11,19],[23,46],[35,88],[49,32],[61,70],[74,13],[85,56],[96,83],[16,94],[56,8],[79,39],[38,67]],path:[[0,-4,15],[.35,7,-15],[.65,-5,-35],[1,9,-65]],opacity:[[0,0],[.15,.6],[.65,.7],[1,0]]},{g:`♡`,size:10,duration:3e3,phase:1e3,points:[[3,49],[14,24],[26,95],[37,37],[48,15],[59,79],[71,53],[83,6],[93,69],[21,73],[65,34],[90,45]],path:[[0,0,25],[.4,-8,-10],[.75,6,-40],[1,-4,-70]],opacity:[[0,0],[.1,.9],[.75,.8],[1,0]]},{g:`♥`,size:18,duration:4500,phase:3e3,points:[[7,83],[18,14],[29,55],[41,96],[52,38],[64,61],[76,25],[87,89],[97,47],[33,22],[45,76],[81,58]],path:[[0,4,20],[.3,-5,0],[.65,8,-35],[1,-7,-60]],opacity:[[0,0],[.15,.85],[.65,.7],[1,0]]},{g:`♡`,size:32,duration:5500,phase:2e3,points:[[9,65],[22,28],[34,79],[43,12],[55,51],[66,92],[77,36],[89,73],[95,21],[15,42],[50,84],[72,17]],path:[[0,-3,30],[.4,9,-5],[.7,-7,-35],[1,4,-65]],opacity:[[0,0],[.15,.6],[.7,.65],[1,0]]}];function S({data:e,width:t,height:n}){var r=e.phase/e.duration,i=React.useRef(new ReactNative.Animated.Value(r)).current;React.useEffect(function(){var t=!1,n;i.setValue(r);var a=function(e){return ReactNative.Animated.timing(i,{toValue:1,duration:e,easing:ReactNative.Easing.linear,useNativeDriver:!0,isInteraction:!1})},o=a(e.duration*(1-r));return o.start(function({finished:r}){r&&!t&&(i.setValue(0),n=ReactNative.Animated.loop(a(e.duration)),n.start())}),function(){t=!0,o.stop(),n?.stop(),i.stopAnimation()}},[i]);var a=function(e,t,n=1){return i.interpolate({inputRange:e.map(function(e){return e[0]}),outputRange:e.map(function(e){return e[t]*n})})};return React.createElement(ReactNative.Animated.View,{pointerEvents:`none`,style:{...ReactNative.StyleSheet.absoluteFillObject,opacity:a(e.opacity,1),transform:[{translateX:a(e.path,1,t/100)},{translateY:a(e.path,2,n/100)}]}},e.points.map(function([r,i],a){return React.createElement(ReactNative.Text,{key:a,allowFontScaling:!1,style:{position:`absolute`,left:r*t/100,top:i*n/100,color:`#ffffff`,fontSize:e.size,includeFontPadding:!1}},e.g+`︎`)}))}function C(e=.5,t=.5,message=false){var n={id:++g,x:e,y:t,message,particles:Array.from({length:18},function(e,t){return{glyph:t%2?`♡`:`♥`,size:10+Math.random()*18,angle:t*Math.PI*2/18,distance:45+Math.random()*80}})};v.forEach(function(e){return e(n)})}function w({burst:e,width:t,height:n,onDone:r}){var i=React.useRef(new ReactNative.Animated.Value(0)).current;return React.useEffect(function(){if(e.message)dreamlandMessageStats.mounted++;var t=!1,n=ReactNative.Animated.timing(i,{toValue:1,duration:1e3,easing:ReactNative.Easing.out(ReactNative.Easing.cubic),useNativeDriver:!0,isInteraction:!1});return n.start(function({finished:n}){if(n&&!t){if(e.message)dreamlandMessageStats.completed++;r(e.id)}}),function(){t=!0,n.stop(),i.stopAnimation()}},[i]),React.createElement(ReactNative.View,{pointerEvents:`none`,style:ReactNative.StyleSheet.absoluteFillObject},e.particles.map(function(r,a){var o=Math.cos(r.angle)*r.distance,s=Math.sin(r.angle)*r.distance;return React.createElement(ReactNative.Animated.Text,{key:a,allowFontScaling:!1,style:{position:`absolute`,left:e.x*t-r.size/2,top:e.y*n-r.size/2,fontSize:r.size,color:`#ffffff`,includeFontPadding:!1,opacity:i.interpolate({inputRange:[0,.4,1],outputRange:[1,.8,0]}),transform:[{translateX:i.interpolate({inputRange:[0,.4,1],outputRange:[0,o,o*1.5]})},{translateY:i.interpolate({inputRange:[0,.4,1],outputRange:[0,s,s*1.5+25]})},{scale:i.interpolate({inputRange:[0,.4,1],outputRange:[.4,1.1,.3]})}]}},r.glyph+`︎`)}))}function T({explosions:e=!0}){var{width:t,height:n}=ReactNative.useWindowDimensions(),[r,i]=React.useState([]);React.useEffect(function(){if(e){var t=function(e){if(e.message)dreamlandMessageStats.received++;i(function(t){return[...t.slice(-3),e]})};return v.add(t),function(){v.delete(t)}}},[e]);function a(e){i(function(t){return t.filter(function(t){return t.id!==e})})}return React.createElement(ReactNative.View,{pointerEvents:`none`,accessible:!1,importantForAccessibility:`no-hide-descendants`,style:{...ReactNative.StyleSheet.absoluteFillObject,zIndex:999,overflow:`hidden`}},x.map(function(e,r){return React.createElement(S,{key:`heart-`+r,data:e,width:t,height:n})}),r.map(function(e){return React.createElement(w,{key:`burst-`+e.id,burst:e,width:t,height:n,onDone:a})}))}function E(){var[e]=lookupModule(withProps(`usePortal`),{cached:!1,returnNamespace:!0,initialize:!1}),t=e,n=[t?.usePortal,t?.default?.usePortal].find(function(e){return typeof e==`function`});if(!n)throw Error(`Dreamland portal hook unavailable.`);return n}
var dreamlandUnhook=null,dreamlandLast=0;
function dreamlandStopTouch(){if(dreamlandUnhook){try{dreamlandUnhook()}finally{dreamlandUnhook=null}}}
function dreamlandToggleTouch(){
 const lines=[];
 function probe(label,read){try{const value=read();lines.push(label+": "+(value==null?"NOT FOUND":typeof value));if(value&&(typeof value==="object"||typeof value==="function")){const keys=Object.getOwnPropertyNames(value).filter(k=>/event|touch|dispatch|register|responder/i.test(k));if(keys.length)lines.push("  "+keys.slice(0,20).join(", "));}}catch(err){lines.push(label+": unavailable");}}
 probe("Fabric UI manager",()=>globalThis.nativeFabricUIManager);
 probe("Fabric event registration",()=>globalThis.nativeFabricUIManager?.registerEventHandler);
 probe("Bridgeless",()=>globalThis.RN$Bridgeless);
 probe("Legacy bridge",()=>globalThis.__fbBatchedBridge);
 probe("RN version",()=>ReactNative.Platform.constants.reactNativeVersion);
 for(const key of ["receiveTouches","receiveEvent","dispatchEvent","registerEventHandler","getPublicInstanceFromInternalInstanceHandle"]){probe("Module "+key,()=>{const [mod]=lookupModule(withProps(key),{cached:false,returnNamespace:true,initialize:false});return mod;});}
 ReactNative.Alert.alert("Dreamland renderer diagnostic",lines.join("\n"));
}
function dreamlandFabricProbe(){
 const lines=[];
 try {
 const manager=globalThis.nativeFabricUIManager;
 const version=ReactNative.Platform.constants?.reactNativeVersion;
 lines.push("RN version: "+JSON.stringify(version));
 lines.push("Bridgeless: "+String(globalThis.RN$Bridgeless));
 lines.push("Fabric manager: "+typeof manager);
 if(manager){
 for(const key of ["registerEventHandler","dispatchEvent","receiveEvent","receiveTouches"]){
 let owner=manager, descriptor;
 for(let i=0;owner&&i<4;i++,owner=Object.getPrototypeOf(owner)){descriptor=Object.getOwnPropertyDescriptor(owner,key);if(descriptor)break;}
 lines.push(key+": "+typeof manager[key]+(descriptor?" / writable="+String(descriptor.writable)+" / configurable="+String(descriptor.configurable):" / no descriptor"));
 }
 }
 const internals=React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
 lines.push("React version: "+String(React.version));
 lines.push("React client internals: "+typeof internals);
 }catch(error){lines.push(String(error));}
 ReactNative.Alert.alert("Dreamland Fabric probe",lines.join("\n"));
}

let dreamlandChannelCleanup=null;
let dreamlandChannelStats={events:0,changes:0,bursts:0};
function dreamlandStopChannels(){const cleanup=dreamlandChannelCleanup;dreamlandChannelCleanup=null;if(cleanup)cleanup();}
function dreamlandToggleChannels(){
 const RN=ReactNative;
 try{
  if(dreamlandChannelCleanup){dreamlandStopChannels();RN.Alert.alert('Dreamland channels','Channel listener disabled.');return;}
  if(!h)throw Error('Enable global hearts first.');
  const dispatcher=dreamlandFind(['subscribe','dispatch'],o=>typeof o.subscribe==='function'&&typeof o.unsubscribe==='function'&&typeof o.dispatch==='function');
  if(!dispatcher)throw Error('Flux dispatcher not found.');
  const store=dreamlandFind(['getChannelId'],o=>typeof o.getChannelId==='function');
  let last=store?.getChannelId?.()||null,enabled=true;
  const pending=new Set();
  dreamlandChannelStats={events:0,changes:0,bursts:0};
  function listener(event){
   if(!enabled)return;
   try{
    dreamlandChannelStats.events++;
    const id=event?.channelId??event?.channel_id??event?.channel?.id;
    if(!id||String(id)===String(last))return;
    last=String(id);dreamlandChannelStats.changes++;
    const timer=setTimeout(()=>{pending.delete(timer);if(!enabled||!h)return;try{C(.5,.5);dreamlandChannelStats.bursts++;}catch(error){console.log('Dreamland channel burst error',error);}},150);
    pending.add(timer);
   }catch(error){console.log('Dreamland channel listener error',error);}
  }
  dreamlandChannelCleanup=()=>{enabled=false;pending.forEach(timer=>clearTimeout(timer));pending.clear();dispatcher.unsubscribe('CHANNEL_SELECT',listener);};
  try{dispatcher.subscribe('CHANNEL_SELECT',listener);}catch(error){try{dreamlandStopChannels()}catch{}throw error;}
  RN.Alert.alert('Dreamland channels','CHANNEL_SELECT listener installed. Switch between DMs or channels.');
 }catch(error){RN.Alert.alert('Dreamland channels',String(error));}
}
function dreamlandChannelReport(){ReactNative.Alert.alert('Dreamland channel report','Listener: '+(dreamlandChannelCleanup?'ON':'OFF')+'\nEvents: '+dreamlandChannelStats.events+'\nChannel changes: '+dreamlandChannelStats.changes+'\nBursts requested: '+dreamlandChannelStats.bursts);}

let dreamlandMessageCleanup = null;
let dreamlandMessageStats = {events:0, own:0, bursts:0, received:0, mounted:0, completed:0, subscribers:0};
const dreamlandPending = new Set();
function dreamlandFind(keys, test){
 for(const key of keys){
  const [mod]=lookupModule(withProps(key),{cached:false,returnNamespace:true,initialize:false});
  for(const candidate of [mod,mod?.default]){if(candidate && test(candidate))return candidate;}
 }
 return null;
}
function dreamlandToggleMessages(){
 const RN=ReactNative;
 try{
  if(dreamlandMessageCleanup){dreamlandStopMessages();RN.Alert.alert("Dreamland messages","Message listener disabled.");return;}
  if(!h)throw Error("Enable global hearts first.");
  const dispatcher=dreamlandFind(["subscribe","dispatch"],o=>typeof o.subscribe==="function"&&typeof o.unsubscribe==="function"&&typeof o.dispatch==="function");
  const users=dreamlandFind(["getCurrentUser"],o=>typeof o.getCurrentUser==="function");
  if(!dispatcher)throw Error("Flux dispatcher not found.");
  if(!users?.getCurrentUser()?.id)throw Error("Current user store unavailable.");
  const seen=new Set();let enabled=true;
  dreamlandMessageStats={events:0,own:0,bursts:0,received:0,mounted:0,completed:0,subscribers:0};
  function listener(event){
   if(!enabled)return;
   try{
    dreamlandMessageStats.events++;
    const message=event?.message;
    const user=users.getCurrentUser();
    if(!message?.author?.id || !user?.id || String(message.author.id)!==String(user.id))return;
    dreamlandMessageStats.own++;
    if(!h || !message.id)return;
    const id=String(message.id);
    if(seen.has(id))return;
    seen.add(id);if(seen.size>256)seen.delete(seen.values().next().value);
    const timer=setTimeout(()=>{dreamlandPending.delete(timer);if(!enabled||!h)return;try{dreamlandMessageStats.bursts++;dreamlandMessageStats.subscribers=v.size;C(.5,.5,true);}catch(error){console.log("Dreamland burst error",error);}},150);dreamlandPending.add(timer);
   }catch(error){console.log("Dreamland message listener error",error);}
  }
  dreamlandMessageCleanup=()=>{enabled=false;dreamlandPending.forEach(timer=>clearTimeout(timer));dreamlandPending.clear();dispatcher.unsubscribe("MESSAGE_CREATE",listener);seen.clear();};
  try{dispatcher.subscribe("MESSAGE_CREATE",listener);}catch(error){try{dreamlandStopMessages()}catch{}throw error;}
  RN.Alert.alert("Dreamland messages","MESSAGE_CREATE listener installed. Send a test message in a DM.");
 }catch(error){RN.Alert.alert("Dreamland messages",String(error));}
}
function dreamlandStopMessages(){const cleanup=dreamlandMessageCleanup;dreamlandMessageCleanup=null;if(cleanup)cleanup();}
function dreamlandMessageReport(){ReactNative.Alert.alert("Dreamland message report","Listener: "+(dreamlandMessageCleanup?"ON":"OFF")+"\nEvents: "+dreamlandMessageStats.events+"\nYour messages: "+dreamlandMessageStats.own+"\nBursts requested: "+dreamlandMessageStats.bursts+"\nOverlay subscribers: "+dreamlandMessageStats.subscribers+"\nReceived: "+dreamlandMessageStats.received+"\nMounted: "+dreamlandMessageStats.mounted+"\nCompleted: "+dreamlandMessageStats.completed);}

function D(){try{dreamlandStopChannels()}catch(error){console.log("Dreamland channel cleanup",error)}try{try{dreamlandStopMessages()}catch(error){console.log("Dreamland message cleanup",error)}dreamlandStopTouch();m&&m()}finally{m=null,h=!1,y()}}var O=/*#__PURE__*/ function(e){"use strict";c(t,e);function t(){r(this,t);var e=n(this,t,arguments);return o(e,`state`,{failed:!1}),e}return a(t,[{key:`componentDidCatch`,value:function(e){console.log(`Dreamland portal error`,e),ReactNative.Alert.alert(`Dreamland Error`,String(e))}},{key:`render`,value:function(){return this.state.failed?null:this.props.children}}],[{key:`getDerivedStateFromError`,value:function(){return{failed:!0}}}]),t}(React.Component);function k({usePortal:e}){var t=e(`root`),n=b(),r=typeof t?.addPortal==`function`&&typeof t?.removePortal==`function`;function i(){try{if(h){D();return}if(!r)throw Error(`Portal API unavailable.`);D(),m=function(){t.removePortal(p)},t.addPortal(p,React.createElement(O,null,React.createElement(T,{explosions:!0}))),h=!0,y()}catch(e){try{D()}catch{}ReactNative.Alert.alert(`Dreamland Error`,String(e))}}return React.createElement(ReactNative.View,null,React.createElement(ReactNative.Text,{style:{color:n?`#85e6ad`:`#aaaaaa`,fontSize:15,marginVertical:15}},n?`♡ Floating hearts registered`:`♡ Floating hearts inactive`),React.createElement(ReactNative.Button,{title:n?`Disable global hearts ♡`:`Enable global hearts ♡`,disabled:!r,onPress:i}),React.createElement(ReactNative.View,{style:{height:20}}),React.createElement(ReactNative.Button,{title:`Test heart explosion ♡`,disabled:!n,onPress:function(){return C(.5,.5)}}),React.createElement(ReactNative.Text,{style:{color:`#aaaaaa`,marginTop:10,fontSize:13}},r?`♡ Global portal ready`:`Portal unavailable`))}function A(){var[e,t]=React.useState(`Tap the test area ♡`),[n,r]=React.useState(0),i=React.useRef(0);function a(){var e=[`UIManager`,`Pressable`,`DeviceEventEmitter`,`NativeEventEmitter`,`TouchableOpacity`,`TouchableWithoutFeedback`,`View`].map(function(e){return e+`: `+(ReactNative[e]?`FOUND`:`NOT FOUND`)}).join(`
`);ReactNative.Alert.alert(`♡ Dreamland Touch Diagnostic`,e)}function o(e){var{pageX:n,pageY:a,locationX:o,locationY:s}=e.nativeEvent,c=Date.now(),l=c-i.current>=100;r(function(e){return e+1});var u=`♡ Cooldown active`;if(!h)u=`♡ Enable global hearts first`;else if(!Number.isFinite(n)||!Number.isFinite(a))u=`♡ Coordinates unavailable`;else if(dreamlandUnhook)u=`♡ Global observer active`;else if(l){var d=ReactNative.Dimensions.get(`window`);d.width>0&&d.height>0&&(i.current=c,C(Math.max(0,Math.min(1,n/d.width)),Math.max(0,Math.min(1,a/d.height))),u=`♡ Explosion triggered`)}t(`Screen X: `+n+`
Screen Y: `+a+`
Local X: `+o+`
Local Y: `+s+`
`+u)}return React.createElement(ReactNative.View,{style:{marginVertical:20}},React.createElement(ReactNative.Button,{title:`Touch Diagnostic ♡`,onPress:a}),React.createElement(ReactNative.View,{onTouchStart:o,style:{height:180,marginTop:15,borderWidth:1,borderColor:`#ffffff`,borderRadius:15,backgroundColor:`#000000`,alignItems:`center`,justifyContent:`center`}},React.createElement(ReactNative.View,{pointerEvents:`none`,style:{alignItems:`center`}},React.createElement(ReactNative.Text,{style:{color:`#ffffff`,fontSize:32}},`♡`),React.createElement(ReactNative.Text,{style:{color:`#ffffff`,fontSize:14}},`Tap anywhere in this box`))),React.createElement(ReactNative.Text,{style:{color:`#ffffff`,marginTop:15,lineHeight:23}},`Touches: `+n+`
`+e))}function j(){var[e,t]=React.useState(!1),[n,r]=React.useState(null);function i(){try{r({hook:E()})}catch(e){ReactNative.Alert.alert(`Dreamland Portal Error`,String(e))}}function a(){t(!1);try{D()}catch(e){ReactNative.Alert.alert(`Dreamland Cleanup Error`,String(e))}}return React.createElement(ReactNative.ScrollView,{contentContainerStyle:{padding:20}},React.createElement(ReactNative.Text,{style:{color:`#ffffff`,fontSize:22,marginBottom:10}},`♡ Pocket Dreamland V1.0.17`),React.createElement(ReactNative.Text,{style:{color:`#cccccc`,fontSize:15,marginBottom:25}},`Channel Heart Explosion Edition`),React.createElement(ReactNative.Button,{title:`Connect global portal ♡`,onPress:i}),n?React.createElement(O,null,React.createElement(k,{usePortal:n.hook})):null,React.createElement(A),React.createElement(ReactNative.Button,{title:`Toggle message explosions ♡`,onPress:dreamlandToggleMessages}),React.createElement(ReactNative.Button,{title:`Message event report ♡`,onPress:dreamlandMessageReport}),React.createElement(ReactNative.Button,{title:`Toggle channel explosions ♡`,onPress:dreamlandToggleChannels}),React.createElement(ReactNative.Button,{title:`Channel event report ♡`,onPress:dreamlandChannelReport}),React.createElement(ReactNative.Button,{title:`Preview floating hearts ♡`,onPress:function(){return t(!0)}}),React.createElement(ReactNative.View,{style:{height:20}}),React.createElement(ReactNative.Button,{title:`Stop all Dreamland effects`,onPress:a}),React.createElement(ReactNative.Text,{style:{color:`#aaaaaa`,fontSize:13,marginTop:25,lineHeight:24}},`♡ 72 original floating hearts
♡ Infinite animations
♡ 18-particle heart explosions
♡ Filled and outlined hearts
♡ Automatic particle cleanup
