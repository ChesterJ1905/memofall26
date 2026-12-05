const songs = [
['Tired of Love','Penelope Road','Evan Oh','Chester Johnston','Evan Oh'],
['Somebody That I Used To Know','Gotye ft. Kimbra','Jack Johnson and Smaira Sanduja','Chester Johnston','Jason Fieler'],
['Somebody to Love','Queen','Meredith Miller','Chester Johnston','Nathan Rusli'],
['Superstition','Stevie Wonder','Danielle Kessler','Jack Johnson','Jason Fieler'],
['Rivers & Roads','The Head and the Heart','Evan Oh, Eden Kim, Jesus Miranda','Jack Johnson','Christina Ju, Ryan Kitchen, Evan Pfost'],
['Talk it Up','Sammy Rae','Smaira Sanduja','Chester Johnston','Evan Oh'],
['Comin’ Home Baby','Michael Buble, Boyz II Men','Lucas Philput and Meredith Miller','Chester Johnson','Haley Khaitan'],
['Fall In Love Alone','Stacey Ryan','Lilli Harding','Chester Johnston','Evan Oh'],
['She Looks So Perfect','5 Seconds of Summer','Jesus Miranda','Chester Johnston','Jason Fieler'],
['Alumni Song','','Lilli Harding and Danielle Kessler','Chester Johnston','MEMO Alumni'],
['Red Wine Supernova','Chappell Roan','Meredith Miller and Ossyris Bury','Chester Johnston','Harrison Rosson'],
['Counting Stars','OneRepublic','Christian Parker','Chester Johnston','Evan Oh'],
['Don’t You Worry ’Bout A Thing','Tori Kelly','Christina Rizos','Chester Johnston','Evan Oh']];
const roster={Sopranos:['Lilli Harding','Christina Rizos','Alora Williams','Danielle Kessler'],Altos:['Smaira Sanduja','Eden Kim','Ossyris Bury','Suzanne Fox','Alexsa McKeown'],Tenors:['Jack Johnson','Meredith Miller','Jesus Miranda','Thomas Herbert','Christian Parker'],Basses:['Sam Yun','Evan Oh','Lucas Philput','Chester “The Jester” Johnston']};
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;}
songs.forEach(([title,artist,solo,vp,arr],i)=>{const card=el('article',null,'song');card.append(el('span',String(i+1).padStart(2,'0'),'number'));const body=el('div');body.append(el('h4',title));if(artist)body.append(el('p',artist,'artist'));const dl=el('dl');for(const [label,value] of [['Soloist(s)',solo],['VP',vp],['ARR',arr]]){dl.append(el('dt',label),el('dd',value));}body.append(dl);card.append(body);document.getElementById(i<6?'first':i<12?'second':'extra').append(card);});
Object.entries(roster).forEach(([part,names])=>{const card=el('article',null,'voice');card.append(el('h3',part));const list=el('ul');names.forEach(name=>list.append(el('li',name)));card.append(list);document.getElementById('roster').append(card);});
const button=document.getElementById('theme');let dark=matchMedia('(prefers-color-scheme: dark)').matches;try{const saved=localStorage.getItem('memo-theme');if(saved)dark=saved==='dark';}catch{}function apply(){document.documentElement.dataset.theme=dark?'dark':'light';button.textContent=dark?'Light mode':'Dark mode';button.setAttribute('aria-pressed',String(dark));}apply();button.addEventListener('click',()=>{dark=!dark;apply();try{localStorage.setItem('memo-theme',dark?'dark':'light');}catch{}});
