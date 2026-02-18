let canvas=document.getElementById('canvas')
let width=window.innerWidth;
let height=window.innerHeight;
canvas.width=width;
canvas.height=height;
canvas.style.background='rgb(247, 251, 221)'
let context=canvas.getContext('2d')


// let backImage=new Image()
// backImage.src='./images/background.png'

// let platformImg=new Image()
// platformImg.src='./images/platform.png'

let leftLimit=100;
let rightLimit=800;
let offset=0;
let levelWidth=3000
let scrollSpeed=0

const keys={
    right:{
        pressed:false
    },
    left:{
        pressed:false
    }
}
let backImage=new Image()
backImage.src='./images/background.png'
let platformImg=new Image()
platformImg.src='./images/platform.png'
let hillsImage=new Image()
hillsImage.src='./images/hills.png'

class Background{
    constructor(image,speedFactor){
        this.image=image,
        this.x=200,
         this.y= 30; // position on canvas
        this.speedFactor = speedFactor; // <1 for parallax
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
    constructor(xpos,ypos,width,height,color,velocity,platform){
          this.xpos=xpos;
          this.ypos=ypos;
          this.width=width;
          this.height=height;
          this.color=color;
          this.velocity={
            x:0,
            y:velocity
          }
          this.gravity=0.5
          this.onGround=false
          this.jumpHold=false
          this.platforms=platform
    }
    draw(context){
        context.fillStyle=this.color
        context.fillRect(this.xpos,this.ypos,this.width,this.height)
    }
    animate(context){
        //   context.clearRect(0,0,width,height)
          
          if(this.jumpHold && this.velocity.y<0){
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
,new Platform(600,300,150,50,'rgb(37, 237, 51)'),
    new Platform(800,80,100,50,'rgb(37, 237, 51)'),
    new Platform(5700,50,50,50,'rgb(37, 237, 51)'),
    // new Platform(250,250,200,50,'rgb(37, 237, 51)'),
    // new Platform(250,250,200,50,'rgb(37, 237, 51)'),
]

let player1=new Player(200,200,50,50,'rgb(239, 239, 53)',5,platforms)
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
            scrollspeed+=5
            offset -=5
            hillSpeed+=3
        }
    }
    if(keys.right.pressed && player1.xpos>=rightLimit){
        if(offset<levelWidth-width){
        scrollspeed -=5
        offset +=5
        hillSpeed-=3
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
    player1.velocity.x=-5
    keys.left.pressed=true;
   }
   if(e.key==="ArrowRight"){
        player1.velocity.x=5
        keys.right.pressed=true;
   }
})
window.addEventListener('keyup',(e)=>{
    if(e.key==='ArrowUp'){
        player1.jumpHold=false
    }
if(e.key==="ArrowLeft"){
    player1.velocity.x=0
    keys.left.pressed=false;
}
if(e.key==="ArrowRight"){
    player1.velocity.x=0
    keys.right.pressed=false
}

})

    }
     draw() {
        context.drawImage(this.image, this.x, this.y);
        // Draw second copy to fill screen
        context.drawImage(this.image, this.x + this.image.width, this.y);
    }
       update() {
        this.x += scrollSpeed * this.speedFactor;

    
}}

class Platform{
   constructor(xpos,ypos,width,height,color){
      this.xpos=xpos;
      this.ypos=ypos;
      this.width=width;
      this.height=height;
      this.color=color;
     
   }
   draw(context){
    //   context.fillStyle=this.color;
    //    context.fillRect(this.xpos,this.ypos,this.width,this.height)

    context.drawImage(platformImg,this.xpos,this.ypos,this.width,this.height)


   }
   animatePlatform(){
    this.xpos+=scrollSpeed
   }
  
}
class Player{
    constructor(xpos,ypos,width,height,velocity,platforms){
        this.xpos=xpos;
        this.ypos=ypos;
        this.width=width;
        this.height=height;
        this.velocity={
            x:0,
            y:velocity
        }
        this.gravity=0.5
        this.onGround=false
        this.platforms=platforms;
        this.jumpHold=false
    }
    draw(context){
        context.fillStyle='rgb(231, 147, 99)'
     context.fillRect(this.xpos,this.ypos,this.width,this.height)
    }
    animate(context){
      //   context.clearRect(0,0,width,height)
     

      
      if(this.jumpHold && this.velocity.y>=0){
        this.velocity.y+=this.gravity*0.3
      }else
     this.velocity.y+=this.gravity

       this.xpos+=this.velocity.x
       this.ypos+=this.velocity.y;

       // limit  the  player  to  specific  width
       if(keys.left.pressed && this.xpos<leftLimit){
        this.xpos=leftLimit;
        this.velocity.x=0;
       }
       else if(keys.right.pressed && this.xpos>rightLimit){
        this.xpos=rightLimit;
        this.velocity.x=0;
       }


     this.platforms.forEach((platform)=>{
        let relativeSpeed=this.velocity.x-scrollSpeed;

    // platform collision
       if(this.velocity.y>=0 &&
         this.xpos+this.width>platform.xpos &&
         this.xpos<platform.xpos+platform.width &&
         this.ypos+this.height>platform.ypos &&
         this.ypos+this.height-this.velocity.y<=platform.ypos

       ){
         this.ypos=platform.ypos-this.height;
         this.velocity.y=0;
         this.onGround=true

       }

       // head hit  collision
      if(this.velocity.y<0 &&
          this.xpos+this.width>platform.xpos &&
         this.xpos<platform.xpos+platform.width &&
         this.ypos<=platform.ypos+platform.height &&
         this.ypos-this.velocity.y>=platform.ypos+platform.height
 ){
   console.log("headHit")
   this.ypos=platform.ypos+platform.height;
   this.velocity.y=0
   this.jumpHold=false
 }

 // right side collision detection

//  relatve speed

 if(relativeSpeed>0 &&
   this.ypos<platform.ypos+platform.height &&
   
   this.ypos+this.height>platform.ypos  &&
   this.xpos+this.width>platform.xpos &&
   this.xpos+this.width-relativeSpeed<=platform.xpos
 ){
   this.xpos=platform.xpos-this.width;
   this.velocity.x=0
 }
 // left side collision
 if(
  relativeSpeed<0 &&
   this.ypos<=platform.ypos+platform.height &&
   this.ypos+this.height>=platform.ypos &&
   this.xpos<platform.xpos+platform.width &&
   this.xpos-relativeSpeed>=platform.xpos+platform.width
 ){
     this.xpos=platform.xpos+platform.width;
     this.velocity.x=0 
 }

})
       

     

    //    ground collision
    //    if(this.ypos+this.height>height){
    //      this.ypos=height-this.height;
    //      this.velocity.y=0
    //      this.onGround=true

    //    }

      
       this.draw(context)

    }
}
let groundPlatforms = [
    new Platform(0, height - 50, 600, 50),     // first part
    new Platform(800, height - 50, 500, 50),   // second part, leaves gap between 600-800
    new Platform(1400, height - 50, 600, 50)   // third part
]
let platforms=[
    ...groundPlatforms,
    new Platform(250,250,200,50,'rgb(37, 237, 51)'),
    new Platform(100,height-80,20,80,'rgb(37, 237, 51)'),
    new Platform(600,300,150,50,'rgb(37, 237, 51)'),
    new Platform(800,80,100,50,'rgb(37, 237, 51)'),
    new Platform(5700,50,50,50,'rgb(37, 237, 51)'),
    // new Platform(250,250,200,50,'rgb(37, 237, 51)'),
    // new Platform(250,250,200,50,'rgb(37, 237, 51)'),
]

  let hills = new Background(hillsImage, 0.3);
let player1=new Player(200,200,50,50,5,platforms)
player1.draw(context)

function animatePlayer(){
    context.clearRect(0,0,width,height)
    requestAnimationFrame(animatePlayer)
     context.drawImage(backImage, 0, 0, width, height)

    if((player1.ypos+player1.height)>height){

     setTimeout(()=>{
        //        player1.velocity.x = 0;
        // player1.velocity.y = 0;
        // scrollspeed = 0;
            location.reload();
       return;
        },1000)
    }

    scrollSpeed=0

    if(keys.left.pressed && player1.xpos<=leftLimit ){
        if(offset>0)
        {
            scrollSpeed=5
      offset-=5 
        }
     

    }
    if(keys.right.pressed && player1.xpos>=rightLimit ){
        if(offset<levelWidth-width){
           scrollSpeed=-5
        offset+=5
        }
        

    }

  
    hills.update();
   hills.draw();
    platforms.forEach((platform)=>{
        platform.animatePlatform()
    })
    player1.animate(context)

    platforms.forEach((platform)=>{
    
        platform.draw(context)
     
    })
}
animatePlayer()

window.addEventListener('keydown',(e)=>{

     

//    console.log(e.key)
   if(e.key==='ArrowUp' && player1.onGround ){
      player1.velocity.y=-12
      player1.jumpHold=true;
       
      
 }
 else if(e.key==='ArrowLeft'){
    keys.left.pressed=true;
    player1.velocity.x=-5;
 }
 else if(e.key==='ArrowRight'){
    keys.right.pressed=true;
    player1.velocity.x=5;
 }
})

window.addEventListener('keyup',(e)=>{
   if(e.key==='ArrowLeft'){
     keys.left.pressed=false;
      player1.velocity.x=0

   }
   if(e.key==="ArrowRight"){
      keys.right.pressed=false;
      player1.velocity.x=0
   }
   if(e.key=='ArrowUp'){
      player1.jumpHold=false
   }
})