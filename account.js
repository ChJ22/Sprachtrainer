(() => {
 'use strict';
 const $ = id => document.getElementById(id);
 const cfg = window.TRAINER_CONFIG || {};
 let client = null, user = null, revision = 0, remote = new Map(), pending = [], storageOK = true;
 const guestAttempts=new Map(), masteryCache=new Map();
 let pipeline = Promise.resolve(), busy = false, ready = false;
 let recovery = null, initializing = true, authEventVersion = 0;
 const initialHash = new URLSearchParams(location.hash.slice(1));
 const initialSearch = new URLSearchParams(location.search);
 const incomingRecovery = initialHash.get('type') === 'recovery';
 let incomingToken = incomingRecovery ? initialHash.get('access_token') : null;
 initialHash.delete('access_token');initialHash.delete('refresh_token');
 const incomingLinkError = initialHash.has('error') || initialHash.has('error_code') || initialSearch.has('error') || initialSearch.has('error_code');
 const table = 'trainer_attempts_test', dialogueTable='trainer_dialog_attempts_test';
 const project = String(cfg.supabaseUrl || '').replace(/\/$/, '');
 const redirect = location.origin + location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
 const storagePrefix = 'trainer-test-v1:' + project + ':';
 const keyFor = uid => storagePrefix + uid;
 const recoveryKey = storagePrefix + 'recovery:' + location.pathname.replace(/index\.html$/, '');
 function rememberRecovery(uid) {
  try {
   if(uid) sessionStorage.setItem(recoveryKey, JSON.stringify({uid, until:Date.now()+3600000}));
   else sessionStorage.removeItem(recoveryKey);
  } catch {}
 }
 function rememberedRecovery() {
  try {const value=JSON.parse(sessionStorage.getItem(recoveryKey)||'null');return value?.until>Date.now()?value.uid:null;}catch{return null;}
 }
 const savedRecovery=rememberedRecovery();
 const passwordFields=['account-password','account-new-password','account-confirm-password'];
 let resetStatusKey='', noticeKey='';
 function notice(key){noticeKey=key;$('account-auth-notice').textContent=key?t(key):'';}
 function resetStatus(key){resetStatusKey=key;$('account-reset-status').textContent=key?t(key):'';}
 function displayPassword(id, visible) {
  const input=$(id), button=$(id+'-toggle');
  input.type=visible?'text':'password';
  button.dataset.i18n=visible?'passwordHide':'passwordShow';
  button.textContent=t(button.dataset.i18n);
 }
 for(const id of passwordFields) $(id+'-toggle').onclick=()=>displayPassword(id,$(id).type==='password');
 function clearPasswords(ids=passwordFields) {
  for(const id of ids){$(id).value='';displayPassword(id,false);}
 }
 function renderAuthControls() {
  for(const id of ['account-login','account-signup','account-forgot','account-logout','account-reset-submit','account-reset-cancel']) $(id).disabled=!ready||busy;
 }
 function setBusy(value){busy=value;renderAuthControls();}
 function beginRecovery(session) {
  if(!session?.user?.id) return;
  if(recovery?.id!==session.user.id) {
   clearPasswords();
   resetStatus('');notice('');
  }
  recovery=session.user;
  rememberRecovery(recovery.id);
  $('account-box').open=true;
  setUser(null);
 }
 function leaveRecovery(next, key) {
  recovery=null;rememberRecovery(null);clearPasswords();resetStatus('');
  setUser(next||null);if(!next)status('guestStatus');notice(key);
 }
 function cleanAuthErrorUrl(){
  if(!incomingLinkError)return;
  const url=new URL(location.href);
  for(const key of ['error','error_code','error_description']) url.searchParams.delete(key);
  if(initialHash.has('error')||initialHash.has('error_code')) url.hash='';
  try{history.replaceState(history.state,'',url.href);}catch{}
 }
 let statusKey='', statusParams={};
 const status = (key,params={}) => { statusKey=key;statusParams=params;$('account-status').textContent=t(key,params); };
 const itemKey = (base, lang, mode, entry) => JSON.stringify([base, lang, mode, entry.category, entry.de, entry.target, entry.prompt || '']);
 function merged() {
  const map = new Map(remote);
  for (const row of pending) map.set(row.id, row);
  return [...map.values()].sort((a,b) => a.answered_at.localeCompare(b.answered_at) || a.id.localeCompare(b.id));
 }
 function writeQueue() {
  if (!user) return;
  try { localStorage.setItem(keyFor(user.id), JSON.stringify(pending)); storageOK = true; }
  catch { storageOK = false; }
 }
 function readQueue(uid) {
  try { const value = JSON.parse(localStorage.getItem(keyFor(uid)) || '[]'); return Array.isArray(value) ? value.filter(x => x.user_id === uid && x.id && x.item_key && x.answered_at) : []; }
  catch { return []; }
 }
 function latest(scope,includeGuest=false) {
  const map = new Map();
  for (const row of (!user&&includeGuest?[...guestAttempts.values()]:merged())) {
   if (row.base_language !== scope.base_language || row.language !== scope.language || row.mode !== scope.mode || row.direction !== scope.direction) continue;
   map.set(row.item_key, row);
  }
  return map;
 }
 function wrongEntries(scope, entries) {
  const saved = latest(scope);
  return entries.filter(entry => saved.get(itemKey(scope.base_language,scope.language,scope.mode,entry))?.correct === false);
 }
 function render() {
  masteryCache.clear();
  if(statusKey)$('account-status').textContent=t(statusKey,statusParams);
  if(noticeKey)notice(noticeKey);
  for(const id of passwordFields) displayPassword(id,$(id).type==='text');
  if(resetStatusKey) resetStatus(resetStatusKey);
  $('account-label').textContent = recovery ? t('passwordResetTitle') : user ? t('signedIn',{name:user.user_metadata?.display_name || user.email || t('learner')}) : t('guestLabel');
  $('account-reset-form').hidden = !recovery;
  $('account-reset-identity').textContent = recovery?.email ? t('passwordAccount',{email:recovery.email}) : '';
  $('account-form').hidden = !!user || !!recovery;
  renderAuthControls();
  $('account-logout').hidden = !user;
  $('account-sync').hidden = !user;
  $('progress-open').disabled = !user;
  $('progress-content').replaceChildren();
  if (!user) { $('progress-panel').hidden = true; window.dispatchEvent(new Event('trainer-progresschange')); return; }
  const baseLanguage = $('ui-language').value, targetLanguage = $('language').value;
  const rows = merged().filter(row => row.base_language === baseLanguage && row.language === targetLanguage);
  if (!rows.length) { const p = document.createElement('p');p.textContent=t('noPairAnswers',{base:languageName(baseLanguage),target:languageName(targetLanguage)});$('progress-content').append(p); }
  for (const pair of new Set(rows.map(x => x.base_language+'|'+x.language))) {
   const [base,target]=pair.split('|');
   const subset = rows.filter(x => x.base_language === base && x.language === target);
   if (!subset.length) continue;
   const section = document.createElement('section'), heading = document.createElement('h3');heading.textContent=languageName(base)+' ↔ '+languageName(target);section.append(heading);
   for (const [mode,name] of [['words','progressWords'],['sentences','progressSentences'],['grammar','progressGrammar'],['dialogues','progressDialogues']]) {
    const attempts=subset.filter(x=>x.mode===mode), last=new Map();
    for(const x of attempts) last.set(x.item_key+'|'+x.direction,x);
    const errors=[...last.values()].filter(x=>!x.correct).length;
    const card=document.createElement('article'), header=document.createElement('div');
    card.classList.add('progress-category');
    card.classList.add(errors ? 'has-errors' : 'no-errors');
    header.classList.add('progress-category-header');
    const title=document.createElement('h4');title.textContent=t(name);
    const badge=document.createElement('div'), count=document.createElement('strong'), label=document.createElement('span');
    badge.classList.add('progress-error-badge');
    count.textContent=String(errors);label.textContent=t('progressOpenErrors');
    badge.append(count,label);header.append(title,badge);
    const detail=document.createElement('p');
    detail.textContent=t('progressDetails',{correct:attempts.filter(x=>x.correct).length,total:attempts.length,tasks:last.size});
    card.append(header,detail);section.append(card);
   }
   $('progress-content').append(section);
  }
  window.dispatchEvent(new Event('trainer-progresschange'));
 }
 async function syncNow(uid, token, pull) {
  if (!client || !uid || user?.id !== uid || revision !== token) return;
  const outgoing = pending.slice();
  try {
   for(const destination of [table,dialogueTable]){const scoped=outgoing.filter(x=>(x.mode==='dialogues'?dialogueTable:table)===destination);for(let i=0;i<scoped.length;i+=100) {
    if(user?.id!==uid || revision!==token) return;
    const batch=scoped.slice(i,i+100);
    const { error }=await client.from(destination).upsert(batch,{onConflict:'id',ignoreDuplicates:true});
    if(error) throw error;
    if(user?.id!==uid || revision!==token) return;
    for(const row of batch) remote.set(row.id,row);
    const ids=new Set(batch.map(x=>x.id));pending=pending.filter(x=>!ids.has(x.id));writeQueue();
   }
   }
   if(pull) {
    const downloaded=new Map();
    for(const destination of [table,dialogueTable]){for(let from=0;;from+=1000) {
     const {data,error}=await client.from(destination).select('*').eq('user_id',uid).order('answered_at').order('id').range(from,from+999);
     if(error){if(destination===dialogueTable&&['42P01','PGRST205'].includes(error.code))break;throw error;}
     if(user?.id!==uid || revision!==token) return;
     for(const row of data || []) downloaded.set(row.id,row);
     if(!data || data.length<1000) break;
    }
    }
    remote=downloaded;
   }
   if(user?.id!==uid || revision!==token) return;
   status(pending.length ? 'syncPending' : 'syncDone',{count:pending.length});render();
  } catch {
   if(user?.id!==uid || revision!==token) return;
   status(storageOK ? 'syncOffline' : 'syncStorageError');render();
  }
 }
 function scheduleSync(pull=false) {
  const uid=user?.id, token=revision;
  pipeline=pipeline.then(()=>syncNow(uid,token,pull)).catch(()=>{});
  return pipeline;
 }
 function setUser(next) {
  if((user?.id || null)===(next?.id || null)) {user=next;render();return;}
  clearPasswords(['account-password']);notice('');
  revision++;guestAttempts.clear();user=next;remote=new Map();pending=user ? readQueue(user.id) : [];render();
  window.dispatchEvent(new Event('trainer-userchange'));
  if(user) {status('progressLoading');scheduleSync(true);} else status('guestStatus');
 }
 function record({base_language,language,mode,direction,entry,chosen,correct}) {
  if(!user){masteryCache.clear();const key=itemKey(base_language,language,mode,entry);guestAttempts.set(JSON.stringify([key,direction]),{base_language,language,mode,direction,item_key:key,correct:!!correct});window.dispatchEvent(new Event("trainer-progresschange"));return;}
  const row={id:crypto.randomUUID(),user_id:user.id,base_language,language,mode,direction,item_key:itemKey(base_language,language,mode,entry),question:mode==='grammar'||mode==='dialogues'?entry.prompt:direction==='de'?entry.de:entry.target,expected:mode==='grammar'||mode==='dialogues'?entry.answer:direction==='de'?entry.target:entry.de,chosen,correct:!!correct,answered_at:new Date().toISOString()};
  pending.push(row);writeQueue();render();
  status(storageOK ? 'answerSaving' : 'answerOnline');scheduleSync();
 }
 function mastery(scope,entries){
  const key=JSON.stringify([scope.base_language,scope.language,scope.mode,scope.direction]);
  if(!masteryCache.has(key))masteryCache.set(key,latest(scope,true));
  const saved=masteryCache.get(key);
  let seen=0,correct=0;
  for(const entry of entries){const row=saved.get(itemKey(scope.base_language,scope.language,scope.mode,entry));if(row){seen++;if(row.correct)correct++;}}
  return {seen,correct,total:entries.length};
 }
 window.TrainerStore={record,wrongEntries,mastery,isLoggedIn:()=>!!user,refresh:()=>scheduleSync(true)};
 $('progress-open').onclick=()=>{ $('progress-panel').hidden=!$('progress-panel').hidden;render();if(!$('progress-panel').hidden)scheduleSync(true); };
 $('account-sync').onclick=()=>scheduleSync(true);
 function message(error) {
  if(error?.message?.includes('Invalid login credentials')) return 'invalidLogin';
  if(error?.message?.includes('Email not confirmed')) return 'emailUnconfirmed';
  return 'accountError';
 }
 async function accountAction(kind) {
  if(!client || !ready || busy || recovery || user) return;
  const form=$('account-form');if(!form.reportValidity()) return;
  notice('');setBusy(true);
  try {
   const email=$('account-email').value.trim(),password=$('account-password').value;
   if(kind==='signup') {
    const {data,error}=await client.auth.signUp({email,password,options:{emailRedirectTo:redirect,data:{display_name:$('account-name').value.trim() || t('learner')}}});
    if(error)throw error;
    clearPasswords(['account-password']);
    if(data.session){setUser(data.session.user);}else status('confirmSignup');
   }else{
    const {data,error}=await client.auth.signInWithPassword({email,password});if(error)throw error;
    clearPasswords(['account-password']);setUser(data.user);
   }
  }catch(error){status(message(error));}
  finally{setBusy(false);}
 }
 $('account-form').onsubmit=event=>{event.preventDefault();accountAction('login');};
 $('account-signup').onclick=()=>accountAction('signup');
 $('account-forgot').onclick=async()=>{
  if(!client||!ready||busy||user||recovery)return;
  const field=$('account-email');field.value=field.value.trim();
  if(!field.reportValidity()){field.focus();return;}
  clearPasswords(['account-password']);notice('');setBusy(true);status('passwordWait');
  try{
   const {error}=await client.auth.resetPasswordForEmail(field.value,{redirectTo:redirect});
   if(error)throw error;
   status('passwordSent');
  }catch{status('passwordSendError');}
  finally{setBusy(false);}
 };
 $('account-reset-form').onsubmit=async event=>{
  event.preventDefault();
  if(!client||!ready||busy||!recovery||!$('account-reset-form').reportValidity())return;
  const password=$('account-new-password').value;
  if(password!==$('account-confirm-password').value){resetStatus('passwordMismatch');return;}
  const uid=recovery.id;setBusy(true);resetStatus('passwordWait');
  try {
   // Never update a different account if the shared browser session changed.
   const {data:sessionData,error:sessionError}=await client.auth.getSession();
   if(sessionError||sessionData.session?.user?.id!==uid||recovery?.id!==uid){
    leaveRecovery(sessionData?.session?.user,'passwordLinkError');return;
   }
   const {data,error}=await client.auth.updateUser({password});
   if(error)throw error;
   clearPasswords();
   // Require a fresh login with the new password on this device.
   let signoutError;
   try{({error:signoutError}=await client.auth.signOut({scope:'local'}));}catch(error){signoutError=error;}
   if(signoutError)leaveRecovery(data.user,'passwordChangedSignedIn');
   else leaveRecovery(null,'passwordChanged');
  }catch{resetStatus('passwordSaveError');}
  finally{setBusy(false);}
 };
 $('account-reset-cancel').onclick=async()=>{
  if(!client||!ready||busy||!recovery)return;
  setBusy(true);resetStatus('passwordWait');
  try {
   const {error}=await client.auth.signOut({scope:'local'});
   if(error)throw error;
   leaveRecovery(null,'passwordCancelled');
  }catch{resetStatus('logoutError');}
  finally{setBusy(false);}
 };
 $('account-logout').onclick=async()=>{
  if(!client || !ready || busy || recovery)return;
  notice('');setBusy(true);
  try {await scheduleSync();const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;setUser(null);}catch{status('logoutError');}
  finally{setBusy(false);}
 };
 window.addEventListener('trainer-languagechange',render);
 window.addEventListener('online',()=>scheduleSync(true));
 async function init() {
  render();
  if(incomingRecovery||incomingLinkError||savedRecovery)$('account-box').open=true;
  if(!project || !cfg.supabasePublishableKey) { status('accountsUnconfigured');return; }
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(project) || !/^sb_publishable_/.test(cfg.supabasePublishableKey)) {status('accountConfigError');return;}
  try {
   if(!window.supabase)await new Promise((resolve,reject)=>{const s=document.createElement('script');const timeout=setTimeout(()=>reject(new Error('SDK timeout')),10000);s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=()=>{clearTimeout(timeout);resolve();};s.onerror=()=>{clearTimeout(timeout);reject(new Error('SDK unavailable'));};document.head.append(s);});
   client=window.supabase.createClient(project,cfg.supabasePublishableKey,{auth:{storageKey:storagePrefix+'auth',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit'}});
   client.auth.onAuthStateChange((event,session)=>{
    const version=++authEventVersion;
    if(event==='PASSWORD_RECOVERY'&&session?.user&&!incomingLinkError) {
     // Capture immediately; do not call additional Supabase APIs inside its callback.
     beginRecovery(session);return;
    }
    if(initializing)return;
    setTimeout(()=>{
     if(version!==authEventVersion)return;
     if(recovery){
      if(session?.user?.id===recovery.id)return;
      if(busy)return;
      leaveRecovery(session?.user,'passwordLinkError');return;
     }
     setUser(session?.user||null);
    },0);
   });
   const {data,error}=await client.auth.getSession();
   initializing=false;ready=true;
   const session=data?.session;
   if(incomingLinkError){
    cleanAuthErrorUrl();leaveRecovery(session?.user,'passwordLinkError');
   }else if(recovery&&session?.user?.id===recovery.id){
    render();
   }else if(!error&&session?.user&&((incomingRecovery&&incomingToken&&session.access_token===incomingToken)||(!incomingRecovery&&savedRecovery===session.user.id))){
    // Fallback if the event arrived before listener registration, or this tab was refreshed.
    beginRecovery(session);
   }else if(incomingRecovery||savedRecovery){
    leaveRecovery(session?.user,'passwordLinkError');
   }else{
    if(error)throw error;
    setUser(session?.user||null);
    if(!user)status('accountWelcome');
   }
   incomingToken=null;renderAuthControls();
  }catch{initializing=false;ready=false;incomingToken=null;renderAuthControls();status('accountUnavailable');}
 }
 init();
})();
