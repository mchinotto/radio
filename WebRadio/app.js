const stations=[
  {name:'RTL 102.5',url:'https://shoutcast.rtl.it:3010/'},
  {name:'Radio Deejay',url:'https://radiodeejay-lh.akamaihd.net/i/RadioDeejay_Live_1@189857/master.m3u8'},
  {name:'Radio 105',url:'https://icecast.105.net/105.mp3'},
  {name:'RDS 100% Grandi Successi',url:'https://stream1.rds.it:8000/rds64k'},
  {name:'R101',url:'https://icecast.unitedradio.it/r101'},
  {name:'Virgin Radio',url:'https://icecast.unitedradio.it/Virgin.mp3'},
  {name:'Radio Monte Carlo',url:'https://icecast.unitedradio.it/rmc.mp3'},
  {name:'Radio Capital',url:'https://radiocapital-lh.akamaihd.net/i/RadioCapital_Live_1@196312/master.m3u8'},
  {name:'Radio m2o',url:'https://radiom2o-lh.akamaihd.net/i/RadioM2o_Live_1@42518/master.m3u8'},
  {name:'Radio Kiss Kiss',url:'https://ice07.fluidstream.net:8080/KissKiss.mp3'},
  {name:'Rai Radio 1',url:'https://icestreaming.rai.it/1.mp3'},
  {name:'Rai Radio 2',url:'https://icestreaming.rai.it/2.mp3'},
  {name:'Rai Radio 3',url:'https://icestreaming.rai.it/3.mp3'}
];
const list=document.getElementById('stations'),player=document.getElementById('player'),current=document.getElementById('current'),search=document.getElementById('search');
let hls=null;
function playStation(s){
  if(hls){hls.destroy();hls=null;}
  const isM3u8=s.url.includes('.m3u8');
  if(isM3u8 && window.Hls && window.Hls.isSupported()){
    hls=new Hls();
    hls.loadSource(s.url);
    hls.attachMedia(player);
    hls.on(Hls.Events.MANIFEST_PARSED,()=>player.play());
  }else{
    player.src=s.url;
    player.play();
  }
  current.textContent=s.name;
}
function draw(f=''){
  list.innerHTML='';
  stations.filter(s=>s.name.toLowerCase().includes(f.toLowerCase())).forEach(s=>{
    const d=document.createElement('div');
    d.className='radio';
    const t=document.createElement('span');
    t.textContent=s.name;
    const b=document.createElement('button');
    b.textContent='▶ Play';
    b.onclick=()=>playStation(s);
    d.append(t,b);
    list.appendChild(d);
  });
}
search.oninput=()=>draw(search.value);
draw();
