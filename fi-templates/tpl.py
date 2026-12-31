from PIL import Image as I, ImageDraw as D, ImageFont as F
import os
P='/usr/share/fonts/truetype/google-fonts/Poppins-%s.ttf'; R='/home/claude/'; S=2
B={
'LBB':dict(panel='#FFFFFF',box='#163A58',acc='#6CB644',name='#163A58',url='LegalBrandBuilders.com',font=P%'Bold',fs=38,logo=R+'legalbrandbuilders-site/public/img/2024/12/lbb-logo-150-px-t.webp',lh=122,slant=0,cats={'strategy':'Strategy','brand':'Brand','authority':'Authority'}),
'JB':dict(panel='#F3F0E8',box='#2A3566',acc='#D27232',name='#0A1628',url='JurisBranded.com',font=R+'w/corm.ttf',fs=52,logo=R+'jurisbranded-site/public/media/stage/jb-goat.webp',lh=88,word=True,slant=50,cats={'ai-in-the-firm':'AI in the Firm','firm-identity':'Firm Identity','authorship':'Authorship','ai-advances':'AI Advances','next-stage':'Next Stage','stage-and-sound':'Stage & Sound'}),
'BT20':dict(panel='#FFFFFF',box='#26245B',acc='#FFBA00',name='#5A239C',url='BeThe20.com',font=P%'Bold',fs=40,logo=R+'bethe20-site/public/img/2021/05/be20ogo-200px.webp',lh=128,slant=-60,cats={'mindset':'Mindset','business-profiles':'Business Profiles','directories':'Directories','social-media':'Social Media','messaging':'Messaging','seo':'SEO','conversion':'Conversion','reviews':'Reviews','follow-up':'Follow-Up','ideal-client':'Ideal Client'}),
'SHOF':dict(panel='#F4F8FD',box='#020381',acc='#2EA3F2',name='#020381',url='StudioHOF.com',font=P%'Bold',fs=40,logo=R+'studiohof-site/public/img/2019/04/logo.webp',lh=46,slant=90,cats={'clear-strategy':'Clear Strategy','get-found':'Get Found','good-name':'Good Name'}),
}
os.makedirs('fi/out',exist_ok=True)
for firm,b in B.items():
  for slug,name in b['cats'].items():
    W,H=1200*S,630*S; im=I.new('RGB',(W,H),b['panel']); ph=I.open(f'fi/{firm}_{slug}.jpg').convert('RGB')
    h=H; w=round(ph.width*h/ph.height); ph=ph.resize((w,h),I.LANCZOS); im.paste(ph,(0,0))
    d=D.Draw(im); sl=b['slant']; xt,xb=(650+sl/2)*S,(650-sl/2)*S; at=lambda y:xt+(xb-xt)*y/H; aw=14*S
    d.polygon([(xt,0),(W,0),(W,H),(xb,H)],fill=b['panel'])
    y1,y2=160*S,470*S; d.polygon([(at(y1),y1),(W,y1),(W,y2),(at(y2),y2)],fill=b['box'])
    d.polygon([(xt-aw,0),(xt,0),(xb,H),(xb-aw,H)],fill=b['acc'])
    f=F.truetype(b['font'],b['fs']*S); x=708*S; bb=d.textbbox((0,0),name,font=f); ty=112*S-bb[3]; d.text((x,ty),name,font=f,fill=b['name']); d.rectangle([x+2*S,124*S,x+92*S,130*S],fill=b['acc'])
    u=F.truetype(P%'Medium',21*S); d.text((at(550*S)+34*S,538*S),b['url'],font=u,fill=b['name'])
    lg=I.open(b['logo']).convert('RGBA'); lh=b['lh']*S; lw=round(lg.width*lh/lg.height); 
    if b.get('word'):
        wf=F.truetype(b['font'],34*S); w1=d.textlength('Juris',font=wf); w2=d.textlength('Branded',font=wf); x0=W-round(26*S+w1+w2); d.text((x0,532*S),'Juris',font=wf,fill=b['name']); d.text((x0+w1,532*S),'Branded',font=wf,fill=b['acc']); lx=x0-lw-6*S
        lg=lg.resize((lw,lh),I.LANCZOS); im.paste(lg,(int(lx),508*S),lg)
    else:
        lg=lg.resize((lw,lh),I.LANCZOS); im.paste(lg,(W-lw-24*S,(550*S-lh//2)),lg)
    im.resize((1200,630),I.LANCZOS).save(f'fi/out/{firm}_{slug}.jpg',quality=90,optimize=True)
