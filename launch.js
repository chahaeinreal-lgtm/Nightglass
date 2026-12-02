const name='nightglass-tmdb-'+location.pathname.replace(/index\.html$/,'');
export const token=()=>sessionStorage.getItem(name)||'';
async function launch(){
 if(!token()){
  const main=document.querySelector('main');
  const form=document.createElement('form');form.className='content page';
  const title=document.createElement('h1');title.textContent='Connect your movie catalog';
  const label=document.createElement('label');label.textContent='TMDB API key or read access token ';
  const input=document.createElement('input');input.type='password';input.required=true;input.autocomplete='off';label.append(input);
  const submit=document.createElement('button');submit.className='glass';submit.textContent='Open Nightglass';
  const message=document.createElement('p');message.textContent='Your key stays in this browser tab and is sent only to TMDB.';
  form.append(title,label,submit,message);main.replaceChildren(form);
  form.onsubmit=async event=>{
   event.preventDefault();submit.disabled=true;
   try{
    const key=input.value.trim();const response=await tmdb('configuration',{},key,AbortSignal.timeout(10000));
    if(!response.ok)throw Error(response.status===401?'TMDB rejected this key.':'TMDB is unavailable.');
    sessionStorage.setItem(name,key);location.reload();
   }catch(e){message.textContent=e.message;submit.disabled=false}
  };
 }else await import('./app.js');
}
export function tmdb(path,query,key,signal){
 const url=new URL('https://api.themoviedb.org/3/'+path);url.search=new URLSearchParams(query);
 const headers={Accept:'application/json'};
 if(/^[a-f0-9]{32}$/i.test(key))url.searchParams.set('api_key',key);else headers.Authorization='Bearer '+key;
 return fetch(url,{headers,signal,redirect:'error'});
}
launch();
