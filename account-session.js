(function(){
  const PROJECT_REF="yfjvqxnrohqxyghbytfn";
  const DEFAULT_KEY="sb-"+PROJECT_REF+"-auth-token";
  const ACTIVE_KEY="dma26_active_auth_storage";
  const ACCOUNTS_KEY="dma26_saved_accounts";
  function readAccounts(){try{const v=JSON.parse(localStorage.getItem(ACCOUNTS_KEY)||"[]");return Array.isArray(v)?v:[]}catch(_){return []}}
  function writeAccounts(v){localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(v))}
  function activeStorageKey(){return localStorage.getItem(ACTIVE_KEY)||DEFAULT_KEY}
  function storageKeyForEmail(email){
    const normalized=String(email||"").trim().toLowerCase();
    const known=readAccounts().find(a=>a.email&&a.email.toLowerCase()===normalized);
    return known?.storageKey||("dma26-auth-"+encodeURIComponent(normalized));
  }
  function authOptions(storageKey){return {auth:{storageKey:storageKey||activeStorageKey(),persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}}
  function createClientForEmail(email){return window.supabase.createClient("https://yfjvqxnrohqxyghbytfn.supabase.co","sb_publishable_zYrO-tjmnhybxD_N_E0svg_ZP5hgZuX",authOptions(storageKeyForEmail(email)))}
  function activateAccount(user,email,storageKey){
    if(!user||!user.id)return;
    const key=storageKey||activeStorageKey();
    localStorage.setItem(ACTIVE_KEY,key);
    const accounts=readAccounts().filter(a=>a.userId!==user.id);
    accounts.unshift({userId:user.id,email:email||user.email||"",nickname:user.user_metadata?.nickname||user.user_metadata?.full_name||"",storageKey:key,addedAt:new Date().toISOString()});
    writeAccounts(accounts);
  }
  function registerCurrentAccount(user){activateAccount(user,user?.email,activeStorageKey())}
  window.DMA26={authOptions,activeStorageKey,storageKeyForEmail,createClientForEmail,activateAccount,registerCurrentAccount,getAccounts:readAccounts,setAccounts:writeAccounts,activeAccount:()=>readAccounts().find(a=>a.storageKey===activeStorageKey())||null};
})();