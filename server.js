const express = require('express');
const session = require('express-session');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'content.json');
const UPLOAD_DIR = path.join(__dirname, 'public', 'uploads');
fs.mkdirSync(UPLOAD_DIR, {recursive:true});

app.use(express.json({limit:'5mb'}));
app.use(session({
  secret: process.env.SESSION_SECRET || 'change-this-session-secret-before-production',
  resave: false, saveUninitialized: false,
  cookie: {httpOnly:true, sameSite:'lax', secure: process.env.NODE_ENV === 'production', maxAge: 8*60*60*1000}
}));
app.use(express.static(path.join(__dirname,'public')));

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE,'utf8'));
const writeData = data => fs.writeFileSync(DATA_FILE, JSON.stringify(data,null,2),'utf8');
const requireAdmin = (req,res,next) => req.session && req.session.admin ? next() : res.status(401).json({error:'请先登录后台'});
const upload = multer({
  storage: multer.diskStorage({
    destination: (req,file,cb)=>cb(null,UPLOAD_DIR),
    filename: (req,file,cb)=>cb(null,Date.now()+'-'+Math.random().toString(16).slice(2)+path.extname(file.originalname).toLowerCase())
  }),
  limits:{fileSize:8*1024*1024},
  fileFilter:(req,file,cb)=> {
    const ok=/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype);
    cb(ok?null:new Error('仅支持 JPG、PNG、WEBP、GIF 图片'),ok);
  }
});

app.get('/api/content',(req,res)=>res.json(readData()));
app.post('/api/login',(req,res)=>{
  const {username,password}=req.body||{};
  const adminUser=process.env.ADMIN_USER||'admin';
  const adminPass=process.env.ADMIN_PASSWORD||'ChangeMe_2026!';
  if(username===adminUser && password===adminPass){req.session.admin=true;return res.json({ok:true});}
  res.status(401).json({error:'用户名或密码错误'});
});
app.post('/api/logout',(req,res)=>req.session.destroy(()=>res.json({ok:true})));
app.get('/api/session',(req,res)=>res.json({loggedIn:!!(req.session&&req.session.admin)}));
app.post('/api/upload',requireAdmin,upload.single('image'),(req,res)=>{
  if(!req.file)return res.status(400).json({error:'请选择图片'});
  res.json({url:'/uploads/'+req.file.filename});
});
app.put('/api/content/:section',requireAdmin,(req,res)=>{
  const allowed=['settings','slides','business','profile','news','qualifications','partners','video'];
  const section=req.params.section;
  if(!allowed.includes(section))return res.status(404).json({error:'未知内容模块'});
  const data=readData();
  data[section]=req.body;
  writeData(data);
  res.json({ok:true});
});
app.get('/admin',(req,res)=>res.sendFile(path.join(__dirname,'public','admin.html')));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
app.listen(PORT,()=>console.log(`Shanghai Chunchun site running at http://localhost:${PORT}`));
