const mobile = window.innerWidth <= 768;

const videos = [

{
    div:"video1",
    id:"13C_WsjaVNxGMQYFPQL6g3Q7wVZLHF9nB"
},

{
    div:"video2",
    id:"1vZmJiRkZUGxFOHnUSZeqB5F0MPZdjlGx"
}

];

videos.forEach(video=>{

    const div=document.getElementById(video.div);

    if(mobile){

        div.innerHTML=`

<a class="thumb"
href="https://drive.google.com/file/d/${video.id}/view"
target="_blank">

<img
src="https://drive.google.com/thumbnail?id=${video.id}&sz=w1000"
alt="Vídeo"
onerror="this.onerror=null;this.src='thumb-padrao.jpg';">

<div class="play">▶</div>

</a>

`;

    }

    else{

        div.innerHTML=`

<iframe
src="https://drive.google.com/file/d/${video.id}/preview"
allow="autoplay; fullscreen"
allowfullscreen>
</iframe>

`;

    }

});