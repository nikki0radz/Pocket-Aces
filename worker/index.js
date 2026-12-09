export default {
  async fetch(request,env) {
    const url=new URL(request.url);

    let path;
    try {path=decodeURIComponent(url.pathname);}catch{return new Response('Invalid URL',{status:400});}
    const asset=ASSETS[path==='/'?'/index.html':path];
    if(!asset)return new Response('Not found',{status:404});
    if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
    const body=Uint8Array.from(atob(asset.data),c=>c.charCodeAt(0));
    return new Response(request.method==='HEAD'?null:body,{headers:{'content-type':asset.type,'cache-control':'no-cache','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'}});
  }
};
