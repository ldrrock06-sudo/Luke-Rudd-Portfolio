const projects = {
  road: {title:"The Road of the Dead — Trailer",category:"Narrative design / Storyworld trailer",media:"road-of-the-dead-trailer.mp4",poster:"road-trailer.jpg",type:"video",description:"A cinematic introduction to an original post-apocalyptic setting. Follow the Roadburns as they uncover the mystery of an unusual zombie migration and the dangers threatening trade between five civilizations.",info:["Original storyworld","Narrative design","1:28"],credit:"Original story, characters, and world design by Luke Rudd. The trailer uses AI-generated imagery to visualize the storyworld; asset credits are included in the video."},
  cave: {title:"Underground Cave Sprint Level",category:"Level design / Unreal Engine",type:"gallery",description:"A timed third-person level in which the player must collect 50 diamonds within three minutes and thirty seconds. The underground environment challenges players to sprint, navigate platforms over lava, and reach campfire checkpoints. The screenshots highlight the level's traversal routes, crystal rooms, and player interface.",info:["Unreal Engine","Third-person traversal","Timed collection","Level design"],gallery:[
    {src:"cave-gameplay.webp",caption:"Gameplay: crossing lava platforms with the timer and diamond count visible"},
    {src:"cave-lava-platforms.webp",caption:"Lava chamber with stone platforms and diamond collectibles"},
    {src:"cave-vertical-route.webp",caption:"Elevated view of a platforming route between rock walls"},
    {src:"cave-crystal-room.webp",caption:"Rocky crystal chamber with green accent lighting and diamond collectibles"},
    {src:"cave-narrow-passage.webp",caption:"Narrow passage with a lava waterfall and a ledge"},
    {src:"cave-title.webp",caption:"Start screen with level rules and controls"}
  ]},
  penguin: {title:"Penguin Snowball Fight",category:"2D game development / Unity",type:"gallery",description:"A winter-themed 2D action game centered on a penguin throwing snowballs at enemies. The game includes a score and high-score display, heart-based health, a starting menu, and a rocket power-up. The screenshots show the game's interface and gameplay states.",info:["Unity","2D gameplay","Projectile mechanics","Score & health UI"],gallery:[
    {src:"penguin-gameplay.webp",caption:"Gameplay: snowball projectiles, approaching enemies and score display"},
    {src:"penguin-rocket.webp",caption:"Gameplay: penguin with a rocket power-up"},
    {src:"penguin-title.webp",caption:"Penguin Snowball Fight start screen"}
  ]},
  portal: {title:"Portal Visual Effects",category:"Motion design / 3D visual effects",media:"portal-final.mp4",poster:"portal-vfx.jpg",type:"video",description:"This project builds on an original After Effects portal sequence by replacing filmed landscapes with original Cinema 4D environments: grassy hills, a snowy mountain pass and a tropical jungle. Both versions demonstrate the development of the concept, compositing and integration of 3D CGI.",info:["Adobe After Effects","Cinema 4D","2:00 per version"],versions:[{name:"Final CGI version",media:"portal-final.mp4"},{name:"Original version",media:"portal-vfx.mp4"}],credit:"The comparison shows how the project evolved between the two submitted versions."},
  mountain: {title:"Mountain Diorama",category:"3D design / Animation",media:"mountain-diorama.mp4",poster:"mountain-diorama.jpg",type:"video",description:"A stylized 3D landscape featuring snow-capped mountains, trees and clouds arranged on a circular terrain. The rotating view reveals the composition and three-dimensional forms.",info:["Cinema 4D","3D environment","0:15"]},
  campus: {title:"Life in Oxford",category:"Video / Editing",media:"miami-campus.mp4",poster:"miami-campus.jpg",type:"video",description:"A video study of Miami University and Oxford, Ohio, combining campus footage and on-screen typography to communicate the student and campus experience.",info:["Video editing","Typography","1:06"]},
  acdc: {title:"AC/DC Tour Graphic",category:"Graphic design / Typography",media:"acdc-tour.jpg",type:"image",description:"A graphic design exercise inspired by AC/DC's PWR UP Tour. The design uses high-contrast orange and yellow typography, glowing blue lightning and a radial composition.",info:["Graphic design","Typography","Poster concept"],credit:"Unofficial fan/class design; not affiliated with AC/DC. Existing brand marks remain the property of their respective owners."},
  dragon: {title:"Dragon Ball Motion Study",category:"Motion graphics",media:"dragon-ball-motion.mp4",poster:"dragon-ball-motion.jpg",type:"video",description:"A short title animation featuring moving Dragon Balls and a landscape backdrop. The exercise explores timing, compositing and the presentation of a recognizable title.",info:["Adobe After Effects","Title animation","0:12"],credit:"Unofficial fan/class motion study using existing Dragon Ball imagery and branding. Original franchise assets remain the property of their respective owners."}
};
const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll(".project-grid .project-card")];
const projectGrid = document.querySelector(".project-grid");
filters.forEach(btn => btn.addEventListener("click", () => {
  const category = btn.dataset.filter;
  filters.forEach(other => other.setAttribute("aria-pressed",String(other===btn)));
  cards.forEach(card => card.hidden = category !== "all" && !card.dataset.category.split(" ").includes(category));
  projectGrid.classList.toggle("filtered",category!=="all");
  document.querySelector("#results").textContent=category==="all" ? "" : cards.filter(card=>!card.hidden).length+" matching project"+(cards.filter(card=>!card.hidden).length===1?"":"s");
}));
const dialog=document.querySelector("#project-dialog"), mediaContainer=document.querySelector("#detail-media");
let lastTrigger;
document.querySelectorAll("[data-project]").forEach(btn=>btn.addEventListener("click",()=>{
  const p=projects[btn.dataset.project];
  if(!p)return;
  lastTrigger=btn;
  mediaContainer.replaceChildren();
  if(p.type==="video"){
    const video=document.createElement("video");video.controls=true;video.playsInline=true;video.preload="metadata";video.poster=p.poster;video.src=p.media;video.setAttribute("aria-label",p.title+" video");
    if(p.versions){
      const switches=document.createElement("div");
      switches.className="version-switch";
      switches.setAttribute("role","group");
      switches.setAttribute("aria-label","Portal project version");
      p.versions.forEach((v,i)=>{
        const select=document.createElement("button");
        select.type="button";select.textContent=v.name;select.setAttribute("aria-pressed",String(i===0));
        select.addEventListener("click",()=>{video.pause();video.src=v.media;video.load();const link=mediaContainer.querySelector(".video-direct");if(link){link.href=video.src;link.textContent="Open video directly";}switches.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===select)));});
        switches.append(select);
      });
      mediaContainer.append(switches);
    }
    mediaContainer.append(video);
    const direct=document.createElement("a");direct.className="video-direct";direct.href=video.src;direct.target="_blank";direct.rel="noopener";direct.textContent="Open video directly";mediaContainer.append(direct);
    video.addEventListener("error",()=>{direct.textContent="Video unavailable — try opening the original MP4";});
    video.addEventListener("loadedmetadata",()=>{direct.href=video.src;direct.textContent="Open video directly";});
  }else if(p.type==="gallery"){
    let index=0;
    const stage=document.createElement("div");stage.className="gallery-stage";
    const img=document.createElement("img");stage.append(img);
    const controls=document.createElement("div");controls.className="gallery-controls";
    const prev=document.createElement("button");prev.type="button";prev.textContent="Previous";
    const next=document.createElement("button");next.type="button";next.textContent="Next";
    const label=document.createElement("p");label.className="gallery-text";label.setAttribute("aria-live","polite");
    controls.append(prev,label,next);
    const thumbs=document.createElement("div");thumbs.className="gallery-thumbs";thumbs.setAttribute("role","group");thumbs.setAttribute("aria-label","Select screenshot");
    const thumbButtons=p.gallery.map((item,i)=>{
      const b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Screenshot "+(i+1)+": "+item.caption);
      const t=document.createElement("img");t.src=item.src;t.alt="";b.append(t);b.addEventListener("click",()=>show(i));thumbs.append(b);return b;
    });
    function show(i){
      index=Math.max(0,Math.min(p.gallery.length-1,i));const item=p.gallery[index];
      img.src=item.src;img.alt=item.caption;label.textContent=(index+1)+" / "+p.gallery.length+" · "+item.caption;
      prev.disabled=index===0;next.disabled=index===p.gallery.length-1;
      thumbButtons.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===index)));
    }
    prev.addEventListener("click",()=>show(index-1));next.addEventListener("click",()=>show(index+1));
    controls.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){e.preventDefault();show(index-1);}if(e.key==="ArrowRight"){e.preventDefault();show(index+1);}});
    mediaContainer.append(stage,controls,thumbs);show(0);
  }else{
    const image=document.createElement("img");image.src=p.media;image.alt=p.title;mediaContainer.append(image);
  }
  document.querySelector("#detail-title").textContent=p.title;
  document.querySelector("#detail-category").textContent=p.category;
  document.querySelector("#detail-description").textContent=p.description;
  document.querySelector("#detail-info").replaceChildren(...p.info.map(str=>{const span=document.createElement("span");span.textContent=str;return span;}));
  const credit=document.querySelector("#detail-credit");credit.textContent=p.credit||"";credit.hidden=!p.credit;
  dialog.showModal();
  document.body.style.overflow="hidden";
  document.querySelector("#dialog-close").focus();
}));
document.querySelector("#dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close();}});
dialog.addEventListener("close",()=>{mediaContainer.querySelector("video")?.pause();mediaContainer.replaceChildren();document.body.style.overflow="";lastTrigger?.focus();});
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#nav");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("open",open);});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open");}));
