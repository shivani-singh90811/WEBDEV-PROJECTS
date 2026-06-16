let btn=document.querySelector('#btn');
let content=document.querySelector('#content');

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text);
    text_speak.rate=1;
    text_speak.pitch=1;
    text_speak.volume=1;
    text_speak.lang='hi-GN';
    window.speechSynthesis.speak(text_speak);
}

function wishMe(){
    let day=new Date();
    let hours=day.getHours();
    if(hours>=0 && hours<12){
        speak("Good Morning");
    }
    else if(hours>=12 && hours<16){
        speak("Good Afternoon");
    }
    else{
        speak("Good Evening");
    }
}
window.addEventListener('load', ()=>{
    wishMe();
});
let SpeechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition=new SpeechRecognition();
recognition.onresult=(event)=>{
    console.log(event);
}
btn.addEventListener('click', ()=>{
    recognition.start();
});
