(() => {
  'use strict';
  const $=s=>document.querySelector(s);
  const key='carlos-chaves-draft:'+location.pathname.replace(/[^/]*$/,'');
  const clone=x=>JSON.parse(JSON.stringify(x));
  const published=clone(window.CARLOS_CONTENT || {about:'',videos:[],projects:[]});
  let draft=clone(published), editing=null;
  const status=message=>{$('#status').textContent=message;};
  function validate(data){
    if(!data || typeof data.about!=='string' || !Array.isArray(data.videos) || !Array.isArray(data.projects)) throw new Error('Formato de arquivo inválido.');
    for(const group of ['videos','projects']) for(const item of data[group]) if(!item || typeof item.title!=='string') throw new Error('Publicação inválida.');
    return data;
  }
  try {const saved=localStorage.getItem(key);if(saved)draft=clone(validate(JSON.parse(saved)));} catch {}
  function persist(){
    try {localStorage.setItem(key,JSON.stringify(draft));status('Rascunho salvo neste navegador. Exporte para publicar.');}
    catch {status('Não foi possível salvar neste navegador. Exporte o arquivo antes de fechar.');}
  }
  function render(){
    $('#about').value=draft.about;
    document.querySelectorAll('[data-social]').forEach(input=>{input.value=draft.socials?.[input.dataset.social] || '';});
    for(const group of ['videos','projects']){
      const list=$('#'+group+'-list');list.replaceChildren();
      if(!draft[group].length){const p=document.createElement('p');p.textContent='Nenhum item no rascunho.';list.append(p);}
      draft[group].forEach((item,index)=>{
        const row=document.createElement('div');row.className='entry';
        const info=document.createElement('div');const title=document.createElement('strong');title.textContent=item.title;
        const meta=document.createElement('small');meta.textContent=(item.platform || item.category || 'Projeto')+(item.url?'':' · Sem link');info.append(title,meta);
        const actions=document.createElement('div');actions.className='entry-actions';
        const edit=document.createElement('button');edit.className='secondary';edit.textContent='Editar';edit.onclick=()=>open(group,index);
        const remove=document.createElement('button');remove.className='secondary';remove.textContent='Remover';remove.onclick=()=>{
          if(confirm('Remover este item do rascunho?')){draft[group].splice(index,1);persist();render();}
        };
        actions.append(edit,remove);row.append(info,actions);list.append(row);
      });
    }
  }
  function open(group,index=null){
    editing={group,index};const item=index===null?{}:draft[group][index];
    const video=group==='videos';
    $('#form-label').textContent=video?'VÍDEO':'PROJETO';$('#form-title').textContent=index===null?'Adicionar':'Editar';
    $('#platform-wrap').hidden=!video;$('#category-wrap').hidden=video;$('#cover-wrap').hidden=!video;
    $('#entry-title').value=item.title || '';$('#platform').value=item.platform || 'YouTube';
    $('#category').value=item.category || '';$('#description').value=item.description || '';
    $('#url').value=item.url || '';$('#cover').value=item.cover || '';$('#form-error').textContent='';
    $('#edit-dialog').showModal();
  }
  function https(value){try {return new URL(value).protocol==='https:';} catch{return false;}}
  document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>open(b.dataset.add));
  $('#cancel').onclick=()=>$('#edit-dialog').close();
  $('#entry-form').onsubmit=e=>{
    e.preventDefault();const url=$('#url').value.trim(),cover=$('#cover').value.trim();
    if(!https(url) || (editing.group==='videos' && cover && !https(cover))){$('#form-error').textContent='Use links completos começando com https://.';return;}
    const item={title:$('#entry-title').value.trim(),description:$('#description').value.trim(),url};
    if(!item.title){$('#form-error').textContent='Informe um título.';return;}
    if(editing.group==='videos'){item.platform=$('#platform').value;item.cover=cover;} else item.category=$('#category').value.trim();
    if(editing.index===null)draft[editing.group].unshift(item);else draft[editing.group][editing.index]=item;
    persist();render();$('#edit-dialog').close();
  };
  $('#about').oninput=()=>{draft.about=$('#about').value;persist();};
  for(const name of ['YouTube','TikTok','Instagram','LinkedIn','GitHub']){
    const label=document.createElement('label');label.htmlFor='social-'+name;label.textContent=name;
    const input=document.createElement('input');input.type='url';input.id=label.htmlFor;input.dataset.social=name;input.placeholder='https://';
    input.style.cssText='width:100%;padding:12px;border:1px solid var(--line);border-radius:10px;font:inherit';
    input.onchange=()=>{
      const value=input.value.trim();if(value&&!https(value)){input.setCustomValidity('Use um link HTTPS.');input.reportValidity();return;}
      input.setCustomValidity('');draft.socials=draft.socials || {};draft.socials[name]=value;persist();
    };
    $('#social-editor').append(label,input);
  }
  $('#reset').onclick=()=>{if(confirm('Descartar o rascunho local e restaurar a versão publicada?')){draft=clone(published);persist();render();}};
  $('#export').onclick=()=>{
    const blob=new Blob(['window.CARLOS_CONTENT = '+JSON.stringify(draft,null,2)+';\n'],{type:'text/javascript;charset=utf-8'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='content.js';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);status('Arquivo preparado. Envie content.js ao GitHub para publicar.');
  };
  $('#import').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    try {
      if(file.size>2000000)throw new Error('Arquivo muito grande.');
      const raw=(await file.text()).trim().replace(/^window\.CARLOS_CONTENT\s*=\s*/,'').replace(/;\s*$/,'');
      const data=validate(JSON.parse(raw));
      if(confirm('Substituir o rascunho pelo arquivo importado?')){draft=clone(data);persist();render();}
    }catch(err){status('Não foi possível importar. Use um content.js exportado pelo editor.');}
    e.target.value='';
  };
  render();
})();
