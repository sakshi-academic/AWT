let canvas=document.getElementById('canvas')
let  width=window.innerWidth;
let height=window.innerHeight;

canvas.width=width
canvas.height=height
canvas.style.background='rgb(150,100,100)'

let context=canvas.getContext('2d')

let backImg=new Image()
backImg.src='./images/background.png'

let platform=new Image()
platform.src='./images/platform.png'

let hillImg=new Image()
hillImg.src='./images/hills.png'

let spriteRunLeft=new Image()
spriteRunLeft.src="./images/spriteRunLeft.png"

let spriteRunRight=new Image()
spriteRunRight.src="./images/spriteRunRight.png"

let spriteStandLeft=new Image()
spriteStandLeft.src="./images/spriteStandLeft.png"

 let spriteStandRight=new Image()
 spriteStandRight.src="./images/spriteStandRight.png"

const leftLimit=100;
const rightLimit=width/2;
const keys={
    right:{
        pressed:false
    },
    left:{
        pressed:false
    }
}

let levelWidth=4000;
let offset=0;
let scrollspeed=0
let hillSpeed=0

class Hills{
     constructor(xpos,ypos,width,height){
         this.xpos=xpos;
         this.ypos=ypos;
         this.width=width;
         this.height=height;
         
    }

    draw(context){

        context.drawImage(hillImg,this.xpos,this.ypos,this.width,this.height)
    }
    update(){
        this.xpos+=hillSpeed
    }

    
}

class Platform{
    constructor(xpos,ypos,width,height,color){
         this.xpos=xpos;
         this.ypos=ypos;
         this.width=width;
         this.height=height;
         this.color=color;
    }
    draw(context){
        // context.fillStyle=this.color
        // context.fillRect(this.xpos,this.ypos,this.width,this.height);
        context.drawImage(platform,this.xpos,this.ypos,this.width,this.height)
    }
    update(){
        this.xpos+=scrollspeed;
    }
}

class Player{
    constructor(xpos,ypos,color,velocity,platform){
          this.xpos=xpos;
          this.ypos=ypos;
          this.width=66;
          this.height=150;
          this.color=color;
          this.velocity={
            x:0,
            y:velocity
          }
          this.gravity=0.5
          this.onGround=false
          this.jumpHold=false
          this.platforms=platform

          this.frames=0
          this.sprites={
            stand:{
             right:spriteStandRight,
             left:spriteStandLeft,
             cropwidth:177,
             width:66
                

            },
            run:{
                right:spriteRunRight,
                left:spriteRunLeft,
                cropwidth:341,
                width:127.50

            }
          }
          this.currentSpriteImage=this.sprites.stand.right
          this.currentCropWidth=177
         
    }
    draw(context){
        // context.fillStyle=this.color
        // context.fillRect(this.xpos,this.ypos,this.width,this.height)
        context.drawImage(this.currentSpriteImage,
            this.frames*this.currentCropWidth,0,this.currentCropWidth,400,
            this.xpos,this.ypos,this.width,this.height)
    }
    animate(context){
        this.frames++
        if(this.frames>56 && (this.sprites.stand.right===this.currentSpriteImage || this.sprites.stand.left===this.currentSpriteImage ))this.frames=0
        if(this.frames>29 &&(this.sprites.run.right===this.currentSpriteImage || this.sprites.run.left===this.currentSpriteImage )){
            this.frames=0
        }

        //   context.clearRect(0,0,width,height)
          
          if(this.jumpHold && this.velocity.y>=0){
            this.velocity.y+=this.gravity*0.5
           }else
          this.velocity.y+=this.gravity


          this.xpos+=this.velocity.x

          if(keys.left.pressed && this.xpos<=leftLimit){
            this.xpos=leftLimit;
            this.velocity.x=0
          }
          if(keys.right.pressed && this.xpos>=rightLimit){
            this.xpos=rightLimit;
            this.velocity.x=0
          }
          this.ypos+=this.velocity.y

      this.platforms.forEach((platform)=>{

         //platform collision
          if(this.velocity.y>=0 &&
            this.xpos+this.width>platform.xpos &&
            this.xpos<platform.xpos+platform.width &&
            this.ypos+this.height>=platform.ypos &&
            this.ypos + this.height - this.velocity.y <= platform.ypos
            
     ){
        console.log("platform collision")
        // console.log(platform.ypos)
        this.ypos=platform.ypos-this.height;
        this.velocity.y=0
        this.onGround=true;

     }

     // head Hit  collision
     if (
    this.velocity.y < 0 &&
    this.xpos + this.width > platform.xpos &&
    this.xpos < platform.xpos + platform.width &&
    this.ypos < platform.ypos + platform.height &&
    this.ypos - this.velocity.y >=platform.ypos + platform.height
) {
    this.ypos = platform.ypos + platform.height;
    this.velocity.y = 0;
    this.jumpHold = false;
}
// letft side collsion(player  moves toward right direction)
if(this.velocity.x>=0 &&
    this.ypos<platform.ypos+platform.height &&
    this.ypos+this.height>platform.ypos &&
    this.xpos+this.width>platform.xpos &&
    this.xpos+this.width-this.velocity.x<=platform.xpos
 ){
   this.xpos=platform.xpos-this.width;
   this.velocity.x=0
 }
 // Right side collsion(player  moves toward left direction)
if(this.velocity.x<0 &&
    this.ypos<platform.ypos+platform.height &&
    this.ypos+this.height>platform.ypos &&
    this.xpos<platform.xpos+platform.width &&
    this.xpos-this.velocity.x>=platform.xpos+platform.width
 ){
    // console.log("overlap toward left")
   this.xpos=platform.xpos+platform.width;
   this.velocity.x=0
 }

   

      })
          
        //   // ground collision
        //   if(this.ypos+this.height>=height){
             
        //      this.ypos=height-this.height
        //      this.velocity.y=0
        //      this.onGround=true
        //   }

          this.draw(context)
    }
}

let hills = [
    new Hills(0,200,levelWidth,300),
    new Hills(600,50,levelWidth,300),
    new Hills(1200,50,levelWidth,300)
];

let groundPlatforms = [
    new Platform(0, height - 50, 600, 50),     // first part
    new Platform(800, height - 50, 500, 50),   // second part, leaves gap between 600-800
    new Platform(1400, height - 50, 600, 50)   // third part
]
let platforms=[
    ...groundPlatforms,
    new Platform(250,250,200,50,'rgb(37, 237, 51)'),
     new Platform(100,height-80,20,80,'rgb(37, 237, 51)'),
,new Platform(600,300,150,50,'rgb(37, 237, 51)'),
    new Platform(800,80,100,50,'rgb(37, 237, 51)'),
    new Platform(5700,50,50,50,'rgb(37, 237, 51)'),
    // new Platform(250,250,200,50,'rgb(37, 237, 51)'),
    // new Platform(250,250,200,50,'rgb(37, 237, 51)'),
]

let player1=new Player(200,200,'rgb(239, 239, 53)',5,platforms)
player1.draw(context)

function animatePlayer(){
    context.clearRect(0,0,width,height)
    requestAnimationFrame(animatePlayer)
    context.drawImage(backImg,0,0,width,height)// (image,xpos,ypos,width,height)
    // player1.animate(context)
    if(player1.ypos>height){
        location.reload();
        return;
    }
    scrollspeed=0
    hillSpeed=0
    if(keys.left.pressed && player1.xpos<=leftLimit  ){
        if(offset>0){
            scrollspeed=5
            offset -=5
            hillSpeed=3
        }
    }
    if(keys.right.pressed && player1.xpos>=rightLimit){
        if(offset<levelWidth-width){
        scrollspeed =-5
        offset +=5
        hillSpeed=-3
        }
    }
    
    hills.forEach((hill)=>{
       hill.draw(context)
    })
   

    platforms.forEach((platform)=>{
       platform.draw(context)
    })

    player1.animate(context)
    platforms.forEach((platform)=>{
        platform.update()
    })
    hills.forEach((hill)=>{
       hill.update()
    })
   
}
animatePlayer()

window.addEventListener('keydown',(e)=>{
   console.log(e.key)
   if(e.key==="ArrowUp" && player1.onGround ){
    console.log("arrowup key pressed")
    player1.velocity.y=-10
    player1.jumpHold=true

   }
   if(e.key==="ArrowLeft"){
    player1.currentSpriteImage=player1.sprites.run.left
    player1.currentCropWidth=player1.sprites.run.cropwidth
    player1.width=player1.sprites.run.width
    player1.velocity.x=-5
    keys.left.pressed=true;
   }
   if(e.key==="ArrowRight"){
     player1.currentSpriteImage=player1.sprites.run.right
    player1.currentCropWidth=player1.sprites.run.cropwidth
    player1.width=player1.sprites.run.width
 
        player1.velocity.x=5
        keys.right.pressed=true;
   }
})
window.addEventListener('keyup',(e)=>{
    if(e.key==='ArrowUp'){
        player1.jumpHold=false
    }
if(e.key==="ArrowLeft"){
        player1.currentSpriteImage=player1.sprites.stand.left
    player1.currentCropWidth=player1.sprites.stand.cropwidth
    player1.width=player1.sprites.stand.width
    player1.velocity.x=0
    keys.left.pressed=false;
}
if(e.key==="ArrowRight"){
     player1.currentSpriteImage=player1.sprites.stand.right
    player1.currentCropWidth=player1.sprites.stand.cropwidth
    player1.width=player1.sprites.stand.width

    player1.velocity.x=0
    keys.right.pressed=false
}

})