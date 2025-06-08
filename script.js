function video(){
    let trailer=document.querySelector('.trailer');
    let video=document.querySelector('.trailer video');
    if (video){
        video.play()
    }
    trailer.classList.toggle('active')
}

function changeBg(bg,title){
    let banner=document.querySelector('.banner');
    let content=document.querySelector('.content');
    banner.style.background=`url("Images/full/${bg})`
    banner.style.backgroundSize='cover'
    banner.style.backgroundPosition='center'
    content.forEach((content)=>{content.classList.remove('active')
        if(content.classList.contains(title)){
            content.classList.add('active')
        }
    })

}
Images\full\1.jpg