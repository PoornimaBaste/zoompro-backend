// import React from 'react'
// import { useState,useRef } from 'react';
// import TextField from "@mui/material/TextField";
// import Button from '@mui/material/Button';
// import io from "socket.io-client";

// import "../styles/videoComponent.css"; 
// import { useEffect } from 'react';

// const server_url="http://localhost:8000";

// var connections={};

// const peerConfigConnections={
//     "iceServers":[
//         {"urls":"stun:stun.l.google.com:19302"}
//     ]
// }

// export default function VideoMeetComponent() {

//      var socketRef=useRef();
//      let socketIdRef=useRef();

//      let localVideoRef=useRef();

//      let [videoAvailable,setVideoAvailable]=useState(true);

//      let [audioAvailable,setAudioAvailable]=useState(true);

//      let [video,setVideo]=useState([]);

//      let [audio,setAudio]=useState();

//      let [screen,setScreen]=useState();

//      let [showModal,setModal]=useState();

//      let [screenAvailable,setScreenAvailable]=useState();

//      let [messages,setMessages]=useState([]);

//      let [message,setMessage]=useState("");

//      let [newMessages,setNewMessages]=useState(0);

//      let [askForUsername,setAskForUsername]=useState(true);

//      let [username,setUsername]=useState("");

//      const videoRef=useRef([])

//      let [videos,setVideos]=useState([]);

//      //TODO
//     //  if(isChrome()===false){

//     //  }

//     const getPermissions=async ()=>{
//         try{
//             const videoPermission=await navigator.mediaDevices.getUserMedia({video:true})

//             if(videoPermission){
//                 setVideoAvailable(true);
//             }else{
//                 setVideoAvailable(false);
//             }


//             const audioPermission=await navigator.mediaDevices.getUserMedia({audio:true})

//             if(audioPermission){
//                 setAudioAvailable(true);
//             }else{
//                 setAudioAvailable(false);
//             }


//             if(navigator.mediaDevices.getDisplayMedia){
//                 setScreenAvailable(true);
//             }else{
//                 setScreenAvailable(false);
//             }


//             if(videoAvailable||audioAvailable){
//                 const userMediaStream=await navigator.mediaDevices.getUserMedia({video:videoAvailable,audio:audioAvailable})

//                 if(userMediaStream){
//                     window.localStream=userMediaStream;
//                     if(localVideoRef.current){
//                         localVideoRef.current.srcObject=userMediaStream;
//                     }
//                 }
//             }


//         }catch(err){
//             console.log(err); 
//         }
//     }

//     useEffect(()=>{
//         getPermissions();
//     },[])


//     let getUserMediaSuccess=(stream)=>{

//         try{

//             window.localStream.getTracks().forEach(track=>track.stop())

//         }catch(e){console.log(e)}

//         window.localStream=stream;
//         localVideoRef.current.srcObject=stream;

//         for(let id in connections){
//             if(id===socketIdRef.current) continue;

//             // connections[id].addStream(window.localStream)

//             window.localStream.getTracks().forEach(track => {
//             connections[id].addTrack(track, window.localStream);
//             });

//             connections[id].createOffer().then((description)=>{

//                 console.log("Creating offer for", id);

//                  connections[id].setLocalDescription(description)
//                  .then(()=>{
//                     socketRef.current.emit("signal",id,JSON.stringify({"sdp":connections[id].localDescription}))
//                  })
//                  .catch(e=>console.log(e))
//             })
//         }

//         stream.getTracks().forEach(track=>track.onended=()=>{
//             setVideo(false);
//             setAudio(false);

//             try{
//                 let tracks=localVideoRef.current.srcObject.getTracks()
//                 tracks.forEach(track=>track.stop())
//             }catch(e){console.log(e)}

//             //TODO BLACKSILENCE
//             let blackSilence=(...args)=>new MediaStream([black(...args),silence()]);
//                     window.localStream=blackSilence();
//                     localVideoRef.current.srcObject=window.localStream;


//             for(let id in connections){
//                 // connections[id].addStream(window.localStream)


//                         window.localStream.getTracks().forEach(track => {
//                         connections[id].addTrack(track, window.localStream);
//                         });


//                 connections[id].createOffer().then((description)=>{
//                     connections[id].setLocalDescription(description)
//                     .then(()=>{
//                         socketRef.current.emit("signal",id,JSON.stringify({"sdp":connections[id].localDescription}))
//                     }).catch(e=>console.log(e))
//                 })
//             }



//         })

//     }


//     let silence=()=>{
//         let ctx=new AudioContext()
//         let oscillator=ctx.createOscillator();

//         let dst=oscillator.connect(ctx.createMediaStreamDestination());

//         oscillator.start();
//         ctx.resume();
//         return Object.assign(dst.stream.getAudioTracks()[0],{enabled:false})
//     }

//     let black = ({width=640,height=480}={})=>{
//         let canvas=Object.assign(document.createElement("canvas"),{width,height});

//         canvas.getContext('2d').fillRect(0,0,width,height);
//         let stream=canvas.captureStream();
//         return Object.assign(stream.getVideoTracks()[0],{enabled:false})
//     }


//     let getUserMedia=()=>{
//         if((video && videoAvailable) || (audio && audioAvailable)){
//             navigator.mediaDevices.getUserMedia({video:video,audio:audio})
//             .then(getUserMediaSuccess)
//             .then((stream)=>{})
//             .catch((e)=>console.log(e))
//         }else{
//             try{
//                 let tracks=localVideoRef.current.srcObject.getTracks();
//                 tracks.forEach(track=>track.stop())
//                 }catch(e){

//             }
//         }
//     }

//     useEffect(()=>{
//         if(video !== undefined && audio !==undefined){
//             getUserMedia();
//         }
//     },[audio,video])


//     //TODo
//     let gotMessageFromServer=(fromId,message)=>{


//    console.log("SIGNAL RECEIVED");
// console.log(fromId);
// console.log(message);
// console.log(connections[fromId]);


//         var signal=JSON.parse(message)

//         console.log(signal);

//         if(fromId!==socketIdRef.current){
//             if(signal.sdp){
//                 connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(()=>{
//                     if(signal.sdp.type==="offer"){
//                         connections[fromId].createAnswer().then((description)=>{
//                             connections[fromId].setLocalDescription(description).then(()=>{
//                                 socketRef.current.emit("signal",fromId,JSON.stringify({"sdp":connections[fromId].localDescription}))
//                             }).catch(e=>console.log(e))
//                         }).catch(e=>console.log(e))
//                     }
//                 }).catch(e=>console.log(e))
//             }

//             if(signal.ice){
//                 connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e=>console.log(e));
//             }
//         }

//     }

//     //TODO addMessage
//     let addMessage=()=>{

//     }


//     let connectToSocketServer=()=>{

//         socketRef.current=io.connect(server_url,{secure:false})

//         socketRef.current.on('signal',gotMessageFromServer);

//         //console.log("SIGNAL RECEIVED", fromId, message);

//         socketRef.current.on("connect",()=>{
//             socketRef.current.emit("join-call",window.location.href)
//             socketIdRef.current=socketRef.current.id
//             socketRef.current.on("chat-message",addMessage)
//             socketRef.current.on("user-left",(id)=>{
//                 setVideos((videos)=>videos.filter((video)=>video.socketId!==id));
//             })

//             socketRef.current.on("user-joined",(id,clients)=>{

//                 console.log("USER JOINED");
//                 console.log(id);
//                 console.log(clients);





//                 clients.forEach((socketListId)=>{
//                    connections[socketListId]=new RTCPeerConnection(peerConfigConnections)



//                    console.log("Created peer", socketListId);
                   
//                    connections[socketListId].onicecandidate=(event)=>{



//                         console.log(event.candidate);

//                     if(event.candidate!==null){
//                         socketRef.current.emit("signal",socketListId,JSON.stringify({'ice':event.candidate}))
//                     }
//                    }

//                 //    connections[socketListId].onaddstream=(event)=>{


//                 //         console.log("REMOTE STREAM RECEIVED");

//                 //         let videoExists=videoRef.current.find(video=>video.socketId===socketListId);

//                 //         if(videoExists){
//                 //             setVideos(videos=>{
//                 //                 const updatedVideos=videos.map(video=>
//                 //                     video.socketId===socketListId?{...video,stream:event.stream}:video
//                 //                 );
//                 //                 videoRef.current=updatedVideos;
//                 //                 return updatedVideos
//                 //             })
//                 //         }else{

//                 //             let newVideo={
//                 //                 socketId:socketListId,
//                 //                 stream:event.stream,
//                 //                 autoPlay:true,
//                 //                 playsinline:true
//                 //             }

//                 //             setVideos(videos=>{
//                 //                 const updatedVidoes=[...videos,newVideo];
//                 //                 videoRef.current=updatedVidoes;
//                 //                 return updatedVidoes;
//                 //             });

//                 //         }
//                 //    };



//                 connections[socketListId].ontrack = (event) => {

//     console.log("Remote track received");

//     const stream = event.streams[0];

//     let videoExists = videoRef.current.find(
//         video => video.socketId === socketListId
//     );

//     if (videoExists) {

//         setVideos(videos => {
//             const updatedVideos = videos.map(video =>
//                 video.socketId === socketListId
//                     ? { ...video, stream }
//                     : video
//             );

//             videoRef.current = updatedVideos;
//             return updatedVideos;
//         });

//     } else {

//         const newVideo = {
//             socketId: socketListId,
//             stream
//         };

//         setVideos(videos => {
//             const updatedVideos = [...videos, newVideo];
//             videoRef.current = updatedVideos;
//             return updatedVideos;
//         });

//     }
// };

//                 //    if(window.localStream!==undefined && window.localStream!==null){
//                 //     connections[socketListId].addStream(window.localStream);
//                 //    }else{
//                 //     //TODO BLACKSILENCE
//                 //     //let blackSilence

//                 //     let blackSilence=(...args)=>new MediaStream([black(...args),silence()]);
//                 //     window.localStream=blackSilence();
//                 //     connections[socketListId].addStream(window.localStream);

//                 //    }


//                 if (window.localStream) {
//                     window.localStream.getTracks().forEach(track => {
//                     connections[socketListId].addTrack(track, window.localStream);
//                  });
//             } else {
//                 let blackSilence = (...args) =>
//                     new MediaStream([black(...args), silence()]);

//                     window.localStream = blackSilence();

//                     window.localStream.getTracks().forEach(track => {
//                     connections[socketListId].addTrack(track, window.localStream);
//                 });
//             }

//                 })


//                 // if(id===socketIdRef.current){
//                 //     for(let id2 in connections){
//                 //         if(id2===socketIdRef.current) continue
//                 //         try{
//                 //             connections[id2].addStream(window.localStream)
//                 //         }catch(e){}

//                 if(id===socketIdRef.current){
//                     for(let id2 in connections){
//                         if(id2===socketIdRef.current) continue;




//                 //             try{
//                 //                 window.localStream.getTracks().forEach(track=>{
//                 //                 connections[id2].addTrack(track, window.localStream);
//                 //              });
//                 //         }catch(e){
//                 //             console.log(e);
//                 // }

//                         // connections[id2].createOffer().then((description)=>{
//                         //     socketRef.current.emit("signal",id2,JSON.stringify({"sdp":connections[id2].localDescription}))
//                         // })
//                         connections[id2]
//     .createOffer()
//     .then(description => {
//     console.log("Offer created");
//     console.log(description);
//     return connections[id2].setLocalDescription(description);
// })
//     .then((description) => {
//         return connections[id2].setLocalDescription(description);
//     })
//     .then(() => {
//     console.log("LOCAL SDP");
//     console.log(connections[id2].localDescription)})
//     .then(() => {
//         socketRef.current.emit(
//             "signal",
//             id2,
//             JSON.stringify({
//                 sdp: connections[id2].localDescription
//             })
//         );
//     })
    
//                         .catch(e=>console.log(e))
//                     }
//                 }

//             })
//         })

//     }

//     let getMedia=()=>{
//         setVideo(videoAvailable);
//         setAudio(audioAvailable);
        
//         connectToSocketServer()
//     }


//     let connect = () => {
//     setAskForUsername(false);
//     getMedia();
//     }


//     console.log(videos);

//   return (
//     <div>
      
//         {askForUsername===true?

//             <div>

//                 <h2>Enter into Lobby</h2>
//                 {username}
//                 <TextField id="outlined-basic" label="Username" value={username} onChange={e=>setUsername(e.target.value)} variant="outlined" />
//                 <Button variant="contained" onClick={connect}>Connect</Button>


//                 <div>
//                     <video ref={localVideoRef} autoPlay muted></video>
//                 </div>

//             </div>:<>
//     <video
//         ref={localVideoRef}
//         autoPlay
//         muted
//         playsInline
//     ></video>

//     <div className="conferenceView">
//         {videos.map((video) => (
//             <div key={video.socketId}>
//                 <h2>{video.socketId}</h2>

//                 <video
//                     data-socket={video.socketId}
//                     autoPlay
//                     playsInline
//                     ref={(ref) => {
//                         if (ref && video.stream) {
//                             ref.srcObject = video.stream;
//                         }
//                     }}
//                 ></video>
//             </div>
//         ))}
//     </div>
// </>

                
    
    
//         }


//     </div>
//   )
// }

// import React, { useEffect, useRef, useState } from 'react'
// import io from "socket.io-client";
// import { Badge, IconButton, TextField } from '@mui/material';
// import { Button } from '@mui/material';
// import VideocamIcon from '@mui/icons-material/Videocam';
// import VideocamOffIcon from '@mui/icons-material/VideocamOff'
// import styles from "../styles/videoComponent.module.css";
// import CallEndIcon from '@mui/icons-material/CallEnd'
// import MicIcon from '@mui/icons-material/Mic'
// import MicOffIcon from '@mui/icons-material/MicOff'
// import ScreenShareIcon from '@mui/icons-material/ScreenShare';
// import StopScreenShareIcon from '@mui/icons-material/StopScreenShare'
// import ChatIcon from '@mui/icons-material/Chat'
// import server from '../environment';

// const server_url = server;

// const peerConfigConnections = {
//     "iceServers": [
//         { "urls": "stun:stun.l.google.com:19302" }
//     ]
// }

// export default function VideoMeetComponent() {

//     const socketRef = useRef();
//     const socketIdRef = useRef();

//     const localVideoref = useRef();

//     // Per-connection RTCPeerConnection map (replaces the old global `connections`)
//     const connections = useRef({});

//     // The camera/mic stream. Kept alive for the whole call so toggling
//     // mute/camera never has to re-acquire media or touch senders.
//     const cameraStreamRef = useRef(null);

//     // The screen-share stream, only set while actively sharing.
//     const screenStreamRef = useRef(null);

//     const videoRef = useRef([])

//     let [videoAvailable, setVideoAvailable] = useState(true);
//     let [audioAvailable, setAudioAvailable] = useState(true);

//     let [video, setVideo] = useState(true);
//     let [audio, setAudio] = useState(true);
//     let [screen, setScreen] = useState(false);

//     let [showModal, setModal] = useState(true);
//     let [screenAvailable, setScreenAvailable] = useState();

//     let [messages, setMessages] = useState([])
//     let [message, setMessage] = useState("");
//     let [newMessages, setNewMessages] = useState(3);

//     let [askForUsername, setAskForUsername] = useState(true);
//     let [username, setUsername] = useState("");

//     let [videos, setVideos] = useState([])

//     // Runs once on mount. Cleans up listeners/connections/socket on unmount.
//     useEffect(() => {
//         getPermissions();

//         return () => {
//             if (socketRef.current) {
//                 socketRef.current.off('signal', gotMessageFromServer)
//                 socketRef.current.off('chat-message', addMessage)
//                 socketRef.current.off('user-left')
//                 socketRef.current.off('user-joined')
//                 socketRef.current.off('connect')
//                 socketRef.current.disconnect();
//             }
//             Object.values(connections.current).forEach(pc => pc.close());
//         };
//     }, []);

//     // Fixed: uses local variables instead of reading the (stale, async) state
//     // right after calling setVideoAvailable/setAudioAvailable.
//     const getPermissions = async () => {
//         let hasVideo = false;
//         let hasAudio = false;

//         try {
//             const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
//             hasVideo = !!videoPermission;
//             setVideoAvailable(hasVideo);
//         } catch (error) {
//             console.log(error);
//         }

//         try {
//             const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
//             hasAudio = !!audioPermission;
//             setAudioAvailable(hasAudio);
//         } catch (error) {
//             console.log(error);
//         }

//         setScreenAvailable(!!navigator.mediaDevices.getDisplayMedia);

//         if (hasVideo || hasAudio) {
//             try {
//                 const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: hasVideo, audio: hasAudio });
//                 cameraStreamRef.current = userMediaStream;
//                 if (localVideoref.current) {
//                     localVideoref.current.srcObject = userMediaStream;
//                 }
//                 setVideo(hasVideo);
//                 setAudio(hasAudio);
//             } catch (error) {
//                 console.log(error);
//             }
//         }
//     };

//     // Adds the camera stream's tracks to a brand-new peer connection.
//     // This is the ONLY place addTrack is called for the camera stream -
//     // every later change (mute, unmute, screen share) reuses these senders
//     // via replaceTrack, so no duplicate senders are ever created.
//     const addCameraTracksToConnection = (pc) => {
//         let stream = cameraStreamRef.current
//         if (!stream) {
//             let blackSilence = (...args) => new MediaStream([black(...args), silence()])
//             stream = blackSilence()
//             cameraStreamRef.current = stream
//         }
//         stream.getTracks().forEach(track => {
//             pc.addTrack(track, stream)
//         })
//     }

//     let gotMessageFromServer = (fromId, message) => {
//         var signal = JSON.parse(message)

//         if (fromId !== socketIdRef.current) {
//             if (signal.sdp) {
//                 connections.current[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
//                     if (signal.sdp.type === 'offer') {
//                         connections.current[fromId].createAnswer().then((description) => {
//                             connections.current[fromId].setLocalDescription(description).then(() => {
//                                 socketRef.current.emit('signal', fromId, JSON.stringify({ 'sdp': connections.current[fromId].localDescription }))
//                             }).catch(e => console.log(e))
//                         }).catch(e => console.log(e))
//                     }
//                 }).catch(e => console.log(e))
//             }

//             if (signal.ice) {
//                 connections.current[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e => console.log(e))
//             }
//         }
//     }

//     let connectToSocketServer = () => {
//         socketRef.current = io.connect(server_url, { secure: false })

//         socketRef.current.on('signal', gotMessageFromServer)

//         socketRef.current.on('connect', () => {
//             socketRef.current.emit('join-call', window.location.href)
//             socketIdRef.current = socketRef.current.id

//             socketRef.current.on('chat-message', addMessage)

//             socketRef.current.on('user-left', (id) => {
//                 setVideos((videos) => videos.filter((video) => video.socketId !== id))
//                 connections.current[id]?.close()
//                 delete connections.current[id]
//             })

//             socketRef.current.on('user-joined', (id, clients) => {
//                 clients.forEach((socketListId) => {
//                     if (connections.current[socketListId]) return // already set up, don't recreate

//                     connections.current[socketListId] = new RTCPeerConnection(peerConfigConnections)

//                     connections.current[socketListId].onicecandidate = function (event) {
//                         if (event.candidate != null) {
//                             socketRef.current.emit('signal', socketListId, JSON.stringify({ 'ice': event.candidate }))
//                         }
//                     }

//                     connections.current[socketListId].ontrack = (event) => {
//                         const stream = event.streams[0]

//                         let videoExists = videoRef.current.find(video => video.socketId === socketListId);

//                         if (videoExists) {
//                             setVideos(videos => {
//                                 const updatedVideos = videos.map(video =>
//                                     video.socketId === socketListId ? { ...video, stream } : video
//                                 );
//                                 videoRef.current = updatedVideos;
//                                 return updatedVideos;
//                             });
//                         } else {
//                             let newVideo = {
//                                 socketId: socketListId,
//                                 stream,
//                                 autoplay: true,
//                                 playsinline: true
//                             };

//                             setVideos(videos => {
//                                 const updatedVideos = [...videos, newVideo];
//                                 videoRef.current = updatedVideos;
//                                 return updatedVideos;
//                             });
//                         }
//                     };

//                     // Tracks are added exactly once here, when the connection is created.
//                     addCameraTracksToConnection(connections.current[socketListId])
//                 })

//                 if (id === socketIdRef.current) {
//                     for (let id2 in connections.current) {
//                         if (id2 === socketIdRef.current) continue

//                         connections.current[id2].createOffer().then((description) => {
//                             connections.current[id2].setLocalDescription(description)
//                                 .then(() => {
//                                     socketRef.current.emit('signal', id2, JSON.stringify({ 'sdp': connections.current[id2].localDescription }))
//                                 })
//                                 .catch(e => console.log(e))
//                         })
//                     }
//                 }
//             })
//         })
//     }

//     let silence = () => {
//         let ctx = new AudioContext()
//         let oscillator = ctx.createOscillator()
//         let dst = oscillator.connect(ctx.createMediaStreamDestination())
//         oscillator.start()
//         ctx.resume()
//         return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false })
//     }
//     let black = ({ width = 640, height = 480 } = {}) => {
//         let canvas = Object.assign(document.createElement("canvas"), { width, height })
//         canvas.getContext('2d').fillRect(0, 0, width, height)
//         let stream = canvas.captureStream()
//         return Object.assign(stream.getVideoTracks()[0], { enabled: false })
//     }

//     // Toggling only flips track.enabled - no re-acquisition of media, no
//     // replaceTrack, no renegotiation. The sender keeps sending the same
//     // track; muted/disabled tracks just send black frames / silence.
//     let handleVideo = () => {
//         const nextVideo = !video
//         setVideo(nextVideo);
//         cameraStreamRef.current?.getVideoTracks().forEach(track => {
//             track.enabled = nextVideo
//         })
//     }
//     let handleAudio = () => {
//         const nextAudio = !audio
//         setAudio(nextAudio)
//         cameraStreamRef.current?.getAudioTracks().forEach(track => {
//             track.enabled = nextAudio
//         })
//     }

//     // Swaps the outgoing video track on every connection's existing sender.
//     // No addTrack, no createOffer - replaceTrack needs no renegotiation.
//     const replaceOutgoingVideoTrack = (newTrack) => {
//         Object.values(connections.current).forEach(pc => {
//             const videoSender = pc.getSenders().find(s => s.track && s.track.kind === 'video')
//             if (videoSender) {
//                 videoSender.replaceTrack(newTrack)
//             }
//         })
//     }

//     const stopScreenShare = () => {
//         const cameraVideoTrack = cameraStreamRef.current?.getVideoTracks()[0]
//         if (cameraVideoTrack) {
//             replaceOutgoingVideoTrack(cameraVideoTrack)
//         }

//         screenStreamRef.current?.getTracks().forEach(track => track.stop())
//         screenStreamRef.current = null

//         if (localVideoref.current && cameraStreamRef.current) {
//             localVideoref.current.srcObject = cameraStreamRef.current
//         }
//     }

//     const startScreenShare = () => {
//         if (!navigator.mediaDevices.getDisplayMedia) return

//         navigator.mediaDevices.getDisplayMedia({ video: true })
//             .then((stream) => {
//                 screenStreamRef.current = stream
//                 localVideoref.current.srcObject = stream

//                 const screenTrack = stream.getVideoTracks()[0]
//                 replaceOutgoingVideoTrack(screenTrack)

//                 // Browser-native "Stop sharing" button ends the track directly.
//                 screenTrack.onended = () => {
//                     setScreen(false)
//                     stopScreenShare()
//                 }
//             })
//             .catch((e) => {
//                 console.log(e)
//                 setScreen(false)
//             })
//     }

//     useEffect(() => {
//         if (screen) {
//             startScreenShare();
//         } else if (screenStreamRef.current) {
//             stopScreenShare();
//         }
//     }, [screen])

//     let handleScreen = () => {
//         setScreen(!screen);
//     }

//     let handleEndCall = () => {
//         try {
//             cameraStreamRef.current?.getTracks().forEach(track => track.stop())
//             screenStreamRef.current?.getTracks().forEach(track => track.stop())
//         } catch (e) { }
//         window.location.href = "/"
//     }

//     let openChat = () => {
//         setModal(true);
//         setNewMessages(0);
//     }
//     let closeChat = () => {
//         setModal(false);
//     }
//     let handleMessage = (e) => {
//         setMessage(e.target.value);
//     }

//     const addMessage = (data, sender, socketIdSender) => {
//         setMessages((prevMessages) => [
//             ...prevMessages,
//             { sender: sender, data: data }
//         ]);
//         if (socketIdSender !== socketIdRef.current) {
//             setNewMessages((prevNewMessages) => prevNewMessages + 1);
//         }
//     };

//     let sendMessage = () => {
//         socketRef.current.emit('chat-message', message, username)
//         setMessage("");
//     }

//     let connect = () => {
//         setAskForUsername(false);
//         connectToSocketServer();
//     }

//     return (
//         <div>

//             {askForUsername === true ?

//                 <div>

//                     <h2>Enter into Lobby </h2>
//                     <TextField id="outlined-basic" label="Username" value={username} onChange={e => setUsername(e.target.value)} variant="outlined" />
//                     <Button variant="contained" onClick={connect}>Connect</Button>

//                     <div>
//                         <video ref={localVideoref} autoPlay muted></video>
//                     </div>

//                 </div> :

//                 <div className={styles.meetVideoContainer}>

//                     {showModal ? <div className={styles.chatRoom}>

//                         <div className={styles.chatContainer}>
//                             <h1>Chat</h1>

//                             <div className={styles.chattingDisplay}>

//                                 {messages.length !== 0 ? messages.map((item, index) => {
//                                     return (
//                                         <div style={{ marginBottom: "20px" }} key={index}>
//                                             <p style={{ fontWeight: "bold" }}>{item.sender}</p>
//                                             <p>{item.data}</p>
//                                         </div>
//                                     )
//                                 }) : <p>No Messages Yet</p>}

//                             </div>

//                             <div className={styles.chattingArea}>
//                                 <TextField value={message} onChange={(e) => setMessage(e.target.value)} id="outlined-basic" label="Enter Your chat" variant="outlined" />
//                                 <Button variant='contained' onClick={sendMessage}>Send</Button>
//                             </div>

//                         </div>
//                     </div> : <></>}

//                     <div className={styles.buttonContainers}>
//                         <IconButton onClick={handleVideo} style={{ color: "white" }}>
//                             {(video === true) ? <VideocamIcon /> : <VideocamOffIcon />}
//                         </IconButton>
//                         <IconButton onClick={handleEndCall} style={{ color: "red" }}>
//                             <CallEndIcon />
//                         </IconButton>
//                         <IconButton onClick={handleAudio} style={{ color: "white" }}>
//                             {audio === true ? <MicIcon /> : <MicOffIcon />}
//                         </IconButton>

//                         {screenAvailable === true ?
//                             <IconButton onClick={handleScreen} style={{ color: "white" }}>
//                                 {screen === true ? <ScreenShareIcon /> : <StopScreenShareIcon />}
//                             </IconButton> : <></>}

//                         <Badge badgeContent={newMessages} max={999} color='orange'>
//                             <IconButton onClick={() => setModal(!showModal)} style={{ color: "white" }}>
//                                 <ChatIcon />
//                             </IconButton>
//                         </Badge>

//                     </div>

//                     <video className={styles.meetUserVideo} ref={localVideoref} autoPlay muted></video>

//                     <div className={styles.conferenceView}>
//                         {videos.map((video) => (
//                             <div key={video.socketId}>
//                                 <video
//                                     data-socket={video.socketId}
//                                     ref={ref => {
//                                         if (ref && video.stream) {
//                                             ref.srcObject = video.stream;
//                                         }
//                                     }}
//                                     autoPlay
//                                 >
//                                 </video>
//                             </div>
//                         ))}
//                     </div>

//                 </div>

//             }

//         </div>
//     )
// }

import React, { useEffect, useRef, useState } from 'react'
import io from "socket.io-client";
import { Badge, IconButton, TextField } from '@mui/material';
import { Button } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff'
import styles from "../styles/videoComponent.module.css";
import CallEndIcon from '@mui/icons-material/CallEnd'
import MicIcon from '@mui/icons-material/Mic'
import MicOffIcon from '@mui/icons-material/MicOff'
import ScreenShareIcon from '@mui/icons-material/ScreenShare';
import StopScreenShareIcon from '@mui/icons-material/StopScreenShare'
import ChatIcon from '@mui/icons-material/Chat'
import server from '../environment';

const server_url = server;

var connections = {};

const peerConfigConnections = {
    "iceServers": [
        { "urls": "stun:stun.l.google.com:19302" }
    ]
}

export default function VideoMeetComponent() {

    var socketRef = useRef();
    let socketIdRef = useRef();

    let localVideoref = useRef();

    let [videoAvailable, setVideoAvailable] = useState(true);

    let [audioAvailable, setAudioAvailable] = useState(true);

    let [video, setVideo] = useState([]);

    let [audio, setAudio] = useState();

    let [screen, setScreen] = useState();

    let [showModal, setModal] = useState(true);

    let [screenAvailable, setScreenAvailable] = useState();

    let [messages, setMessages] = useState([])

    let [message, setMessage] = useState("");

    let [newMessages, setNewMessages] = useState(3);

    let [askForUsername, setAskForUsername] = useState(true);

    let [username, setUsername] = useState("");

    const videoRef = useRef([])

    let [videos, setVideos] = useState([])

    // TODO
    // if(isChrome() === false) {


    // }

    useEffect(() => {
        console.log("HELLO")
        getPermissions();

    })

    let getDislayMedia = () => {
        if (screen) {
            if (navigator.mediaDevices.getDisplayMedia) {
                navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
                    .then(getDislayMediaSuccess)
                    .then((stream) => { })
                    .catch((e) => console.log(e))
            }
        }
    }

    const getPermissions = async () => {
        try {
            const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoPermission) {
                setVideoAvailable(true);
                console.log('Video permission granted');
            } else {
                setVideoAvailable(false);
                console.log('Video permission denied');
            }

            const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (audioPermission) {
                setAudioAvailable(true);
                console.log('Audio permission granted');
            } else {
                setAudioAvailable(false);
                console.log('Audio permission denied');
            }

            if (navigator.mediaDevices.getDisplayMedia) {
                setScreenAvailable(true);
            } else {
                setScreenAvailable(false);
            }

            if (videoAvailable || audioAvailable) {
                const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: videoAvailable, audio: audioAvailable });
                if (userMediaStream) {
                    window.localStream = userMediaStream;
                    if (localVideoref.current) {
                        localVideoref.current.srcObject = userMediaStream;
                    }
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (video !== undefined && audio !== undefined) {
            getUserMedia();
            console.log("SET STATE HAS ", video, audio);

        }


    }, [video, audio])
    let getMedia = () => {
        setVideo(videoAvailable);
        setAudio(audioAvailable);
        connectToSocketServer();

    }




    let getUserMediaSuccess = (stream) => {
        try {
            window.localStream.getTracks().forEach(track => track.stop())
        } catch (e) { console.log(e) }

        window.localStream = stream
        localVideoref.current.srcObject = stream

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            connections[id].addStream(window.localStream)

            connections[id].createOffer().then((description) => {
                console.log(description)
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setVideo(false);
            setAudio(false);

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            for (let id in connections) {
                connections[id].addStream(window.localStream)

                connections[id].createOffer().then((description) => {
                    connections[id].setLocalDescription(description)
                        .then(() => {
                            socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                        })
                        .catch(e => console.log(e))
                })
            }
        })
    }

    let getUserMedia = () => {
        if ((video && videoAvailable) || (audio && audioAvailable)) {
            navigator.mediaDevices.getUserMedia({ video: video, audio: audio })
                .then(getUserMediaSuccess)
                .then((stream) => { })
                .catch((e) => console.log(e))
        } else {
            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { }
        }
    }





    let getDislayMediaSuccess = (stream) => {
        console.log("HERE")
        try {
            window.localStream.getTracks().forEach(track => track.stop())
        } catch (e) { console.log(e) }

        window.localStream = stream
        localVideoref.current.srcObject = stream

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            connections[id].addStream(window.localStream)

            connections[id].createOffer().then((description) => {
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setScreen(false)

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            getUserMedia()

        })
    }

    let gotMessageFromServer = (fromId, message) => {
        var signal = JSON.parse(message)

        if (fromId !== socketIdRef.current) {
            if (signal.sdp) {
                connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
                    if (signal.sdp.type === 'offer') {
                        connections[fromId].createAnswer().then((description) => {
                            connections[fromId].setLocalDescription(description).then(() => {
                                socketRef.current.emit('signal', fromId, JSON.stringify({ 'sdp': connections[fromId].localDescription }))
                            }).catch(e => console.log(e))
                        }).catch(e => console.log(e))
                    }
                }).catch(e => console.log(e))
            }

            if (signal.ice) {
                connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e => console.log(e))
            }
        }
    }




    let connectToSocketServer = () => {
        socketRef.current = io.connect(server_url, { secure: false })

        socketRef.current.on('signal', gotMessageFromServer)

        socketRef.current.on('connect', () => {
            socketRef.current.emit('join-call', window.location.href)
            socketIdRef.current = socketRef.current.id

            socketRef.current.on('chat-message', addMessage)

            socketRef.current.on('user-left', (id) => {
                setVideos((videos) => videos.filter((video) => video.socketId !== id))
            })

            socketRef.current.on('user-joined', (id, clients) => {
                clients.forEach((socketListId) => {

                    connections[socketListId] = new RTCPeerConnection(peerConfigConnections)
                    // Wait for their ice candidate       
                    connections[socketListId].onicecandidate = function (event) {
                        if (event.candidate != null) {
                            socketRef.current.emit('signal', socketListId, JSON.stringify({ 'ice': event.candidate }))
                        }
                    }

                    // Wait for their video stream
                    connections[socketListId].onaddstream = (event) => {
                        console.log("BEFORE:", videoRef.current);
                        console.log("FINDING ID: ", socketListId);

                        let videoExists = videoRef.current.find(video => video.socketId === socketListId);

                        if (videoExists) {
                            console.log("FOUND EXISTING");

                            // Update the stream of the existing video
                            setVideos(videos => {
                                const updatedVideos = videos.map(video =>
                                    video.socketId === socketListId ? { ...video, stream: event.stream } : video
                                );
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        } else {
                            // Create a new video
                            console.log("CREATING NEW");
                            let newVideo = {
                                socketId: socketListId,
                                stream: event.stream,
                                autoplay: true,
                                playsinline: true
                            };

                            setVideos(videos => {
                                const updatedVideos = [...videos, newVideo];
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        }
                    };


                    // Add the local video stream
                    if (window.localStream !== undefined && window.localStream !== null) {
                        connections[socketListId].addStream(window.localStream)
                    } else {
                        let blackSilence = (...args) => new MediaStream([black(...args), silence()])
                        window.localStream = blackSilence()
                        connections[socketListId].addStream(window.localStream)
                    }
                })

                if (id === socketIdRef.current) {
                    for (let id2 in connections) {
                        if (id2 === socketIdRef.current) continue

                        try {
                            connections[id2].addStream(window.localStream)
                        } catch (e) { }

                        connections[id2].createOffer().then((description) => {
                            connections[id2].setLocalDescription(description)
                                .then(() => {
                                    socketRef.current.emit('signal', id2, JSON.stringify({ 'sdp': connections[id2].localDescription }))
                                })
                                .catch(e => console.log(e))
                        })
                    }
                }
            })
        })
    }

    let silence = () => {
        let ctx = new AudioContext()
        let oscillator = ctx.createOscillator()
        let dst = oscillator.connect(ctx.createMediaStreamDestination())
        oscillator.start()
        ctx.resume()
        return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false })
    }
    let black = ({ width = 640, height = 480 } = {}) => {
        let canvas = Object.assign(document.createElement("canvas"), { width, height })
        canvas.getContext('2d').fillRect(0, 0, width, height)
        let stream = canvas.captureStream()
        return Object.assign(stream.getVideoTracks()[0], { enabled: false })
    }

    let handleVideo = () => {
        setVideo(!video);
        // getUserMedia();
    }
    let handleAudio = () => {
        setAudio(!audio)
        // getUserMedia();
    }

    useEffect(() => {
        if (screen !== undefined) {
            getDislayMedia();
        }
    }, [screen])
    let handleScreen = () => {
        setScreen(!screen);
    }

    let handleEndCall = () => {
        try {
            let tracks = localVideoref.current.srcObject.getTracks()
            tracks.forEach(track => track.stop())
        } catch (e) { }
        window.location.href = "/"
    }

    let openChat = () => {
        setModal(true);
        setNewMessages(0);
    }
    let closeChat = () => {
        setModal(false);
    }
    let handleMessage = (e) => {
        setMessage(e.target.value);
    }

    const addMessage = (data, sender, socketIdSender) => {
        setMessages((prevMessages) => [
            ...prevMessages,
            { sender: sender, data: data }
        ]);
        if (socketIdSender !== socketIdRef.current) {
            setNewMessages((prevNewMessages) => prevNewMessages + 1);
        }
    };



    let sendMessage = () => {
        console.log(socketRef.current);
        socketRef.current.emit('chat-message', message, username)
        setMessage("");

        // this.setState({ message: "", sender: username })
    }

    
    let connect = () => {
        setAskForUsername(false);
        getMedia();
    }


    return (
        <div>

            {askForUsername === true ?

                <div>


                    <h2>Enter into Lobby </h2>
                    <TextField id="outlined-basic" label="Username" value={username} onChange={e => setUsername(e.target.value)} variant="outlined" />
                    <Button variant="contained" onClick={connect}>Connect</Button>


                    <div>
                        <video ref={localVideoref} autoPlay muted></video>
                    </div>

                </div> :


                <div className={styles.meetVideoContainer}>

                    {showModal ? <div className={styles.chatRoom}>

                        <div className={styles.chatContainer}>
                            <h1>Chat</h1>

                            <div className={styles.chattingDisplay}>

                                {messages.length !== 0 ? messages.map((item, index) => {

                                    console.log(messages)
                                    return (
                                        <div style={{ marginBottom: "20px" }} key={index}>
                                            <p style={{ fontWeight: "bold" }}>{item.sender}</p>
                                            <p>{item.data}</p>
                                        </div>
                                    )
                                }) : <p>No Messages Yet</p>}


                            </div>

                            <div className={styles.chattingArea}>
                                <TextField value={message} onChange={(e) => setMessage(e.target.value)} id="outlined-basic" label="Enter Your chat" variant="outlined" />
                                <Button variant='contained' onClick={sendMessage}>Send</Button>
                            </div>


                        </div>
                    </div> : <></>}


                    <div className={styles.buttonContainers}>
                        <IconButton onClick={handleVideo} style={{ color: "white" }}>
                            {(video === true) ? <VideocamIcon /> : <VideocamOffIcon />}
                        </IconButton>
                        <IconButton onClick={handleEndCall} style={{ color: "red" }}>
                            <CallEndIcon  />
                        </IconButton>
                        <IconButton onClick={handleAudio} style={{ color: "white" }}>
                            {audio === true ? <MicIcon /> : <MicOffIcon />}
                        </IconButton>

                        {screenAvailable === true ?
                            <IconButton onClick={handleScreen} style={{ color: "white" }}>
                                {screen === true ? <ScreenShareIcon /> : <StopScreenShareIcon />}
                            </IconButton> : <></>}

                        <Badge badgeContent={newMessages} max={999} color='orange'>
                            <IconButton onClick={() => setModal(!showModal)} style={{ color: "white" }}>
                                <ChatIcon />                        </IconButton>
                        </Badge>

                    </div>


                    <video className={styles.meetUserVideo} ref={localVideoref} autoPlay muted></video>

                    <div className={styles.conferenceView}>
                        {videos.map((video) => (
                            <div key={video.socketId}>
                                <video

                                    data-socket={video.socketId}
                                    ref={ref => {
                                        if (ref && video.stream) {
                                            ref.srcObject = video.stream;
                                        }
                                    }}
                                    autoPlay
                                >
                                </video>
                            </div>

                        ))}

                    </div>

                </div>

            }

        </div>
    )
}