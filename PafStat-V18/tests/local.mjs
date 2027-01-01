import {endpoint} from "../netlify/functions/admin.mjs";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { act } from "../netlify/functions/social.mjs";
function memory(){
 let data,etag=0
 return {getWithMetadata:async()=>data?{data:structuredClone(data),etag}:null,setJSON:async(k,v,opts)=>{
 if(opts.onlyIfNew?!!data:opts.onlyIfMatch!==etag)return {modified:false}
 data=structuredClone(v);etag++;return {modified:true}
 }}
}
const store=memory()
let db = { users: {}, groups: {} };
http
  .createServer(async (req, res) => {
    try {
      if(req.url==="/.netlify/functions/admin"){
        let body=''
        for await(const chunk of req)body+=chunk
        const reply=await endpoint(new Request("http://"+req.headers.host+req.url,{method:req.method,headers:req.headers,...(body?{body}:{})}),store,f=>f(db))
        res.statusCode=reply.status
        return res.end(await reply.text())
      }
      if (req.url === "/.netlify/functions/social") {
        let body = "";
        for await (let c of req) body += c;
        let copy = structuredClone(db),
          out = act(
            copy,
            JSON.parse(body),
            new Date().toLocaleDateString("sv-SE", {
              timeZone: "Europe/Paris",
            }),
          );
        db = copy;
        return res.end(JSON.stringify(out));
      }
      let p = req.url === "/" ? "index.html" : req.url.slice(1).split("?")[0];
      if(p==="admin/"||p==="admin")p="admin/index.html"
      if (!/^(admin\/)?[a-z0-9.-]+$/.test(p)) throw Error();
      let file = await readFile("public/" + p);
      res.setHeader(
        "content-type",
        {
          js: "application/javascript",
          css: "text/css",
          html: "text/html",
          svg: "image/svg+xml",
          webmanifest: "application/json",
          png: "image/png",
          webp: "image/webp",
        }[p.split(".").pop()] || "application/octet-stream",
      );
      res.end(file);
    } catch (e) {
      res.statusCode = 400;
      res.end(JSON.stringify({ error: e.message }));
    }
  })
  .listen(8053, "127.0.0.1");
