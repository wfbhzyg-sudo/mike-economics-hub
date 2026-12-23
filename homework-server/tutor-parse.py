"""Read student material in a short-lived process, never open external relationships."""
import io, sys, os, json, re, resource, subprocess, tempfile, zipfile
from xml.etree import ElementTree as ET

MAX_PAGES = 120
if sys.platform.startswith('linux'):
    resource.setrlimit(resource.RLIMIT_AS, (650 << 20, 650 << 20))
resource.setrlimit(resource.RLIMIT_CPU, (15, 16))
resource.setrlimit(resource.RLIMIT_FSIZE, (18 << 20, 18 << 20))
pages = []
def add(n, text='', reason='', ocr=False):
    if len(pages) >= MAX_PAGES or len(text) > 30000:
        raise ValueError()
    pages.append(dict(n=n, text=text, reason=reason, ocr=ocr))

def run(*args, timeout=5):
    return subprocess.run(args, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL, timeout=timeout, check=True).stdout.decode('utf8')

def pdf(raw):
    if not raw.startswith(b'%PDF-'):
        raise ValueError()
    with tempfile.TemporaryDirectory() as tmp:
        os.chdir(tmp)
        with open('input.pdf','wb') as f:
            f.write(raw)
        info = run('pdfinfo','input.pdf')
        count = int(re.search(r'^Pages:\s+(\d+)',info,re.M)[1])
        if count > MAX_PAGES or re.search(r'^Encrypted:\s+yes',info,re.M):
            raise ValueError()
        run('pdftotext','-enc','UTF-8','-layout','input.pdf','out.txt')
        with open('out.txt',encoding='utf8') as f:
            texts = f.read().split('\f')
        if len(texts) != count+1:
            raise ValueError()
        attempts=0
        for n,text in enumerate(texts[:-1],1):
            if len(re.sub(r'\s','',text)) >= 14:
                add(n,text)
                continue
            attempts+=1
            if attempts>6:
                add(n,reason='扫描页超过 6 页，请拆分文件')
                continue
            try:
                run('pdftoppm','-f',str(n),'-l',str(n),'-singlefile','-scale-to','1450','-gray','input.pdf','scan')
                add(n,run('tesseract','scan.pgm','stdout','-l','eng+chi_sim'),ocr=True)
            except (OSError,subprocess.SubprocessError):
                add(n,reason='扫描页识别失败')
        os.chdir('/')

def office(raw,fmt):
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        entries=z.infolist()
        if len(entries)>4000 or len(set(z.namelist()))!=len(entries):
            raise ValueError()
        budget=20<<20
        def xml(path):
            nonlocal budget
            f=z.getinfo(path)
            budget-=f.file_size
            if budget<0 or f.file_size>6<<20 or f.compress_type not in (0,8):
                raise ValueError()
            data=z.read(f)
            if b'\0' in data or re.search(br'<!DOCTYPE|<!ENTITY',data,re.I):
                raise ValueError()
            return ET.fromstring(data)
        if fmt=='pptx':
            rels={x.get('Id'):x.get('Target','') for x in xml('ppt/_rels/presentation.xml.rels')
                  if x.get('Type','').endswith('/slide') and x.get('TargetMode')!='External'}
            for n,item in enumerate(xml('ppt/presentation.xml').findall('./{*}sldIdLst/{*}sldId'),1):
                ref=next(v for k,v in item.attrib.items() if k.endswith('}id'))
                path=rels[ref].removeprefix('/ppt/')
                if not re.fullmatch(r'slides/slide[0-9]+\.xml',path):
                    raise ValueError()
                slide=xml('ppt/'+path)
                if slide.get('show','1') in ('0','false','off'):
                    add(n,reason='隐藏页')
                    continue
                for shape in slide.findall('.//{*}sp'):
                    if any(x.get('hidden') in ('true','1') for x in shape.findall('.//{*}cNvPr')):
                        shape.clear()
                add(n,'\n'.join(''.join(t.text or '' for t in p.findall('.//{*}t')) for p in slide.findall('.//{*}p')))
        else:
            doc=xml('word/document.xml')
            for tag in ('del','moveFrom','txbxContent','instrText'):
                for item in doc.findall('.//{*}'+tag):
                    item.clear()
            for n,p in enumerate(doc.findall('.//{*}body//{*}p'),1):
                text=''.join(t.text or '' for r in p.findall('.//{*}r')
                             if r.find('.//{*}vanish') is None and r.find('.//{*}webHidden') is None
                             for t in r.findall('./{*}t'))
                if text.strip():
                    add(n,text)

try:
    raw=sys.stdin.buffer.read((16<<20)+1)
    if not raw or len(raw)>16<<20:
        raise ValueError()
    fmt=sys.argv[1]
    if fmt=='pdf':
        pdf(raw)
    elif fmt in ('pptx','docx'):
        office(raw,fmt)
    elif fmt=='txt':
        for n,line in enumerate(raw.decode('utf-8-sig').splitlines(),1):
            if line.strip():
                add(n,line)
    if not pages or sum(len(p['text']) for p in pages)>180000:
        raise ValueError()
    print(json.dumps(pages,ensure_ascii=False))
except Exception:
    sys.exit(2)
