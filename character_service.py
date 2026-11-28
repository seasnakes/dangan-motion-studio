"""Local anime sprite preparation; no image is uploaded to an external service."""
import base64, io, math, threading, time

LOCK = threading.Lock()
_segment = _detector = None

def models():
    global _segment, _detector
    import torch
    from rembg import new_session
    from anime_face_detector import create_detector
    torch.set_num_threads(4)
    if _segment is None:
        _segment = new_session('isnet-anime', providers=['CPUExecutionProvider'])
    if _detector is None:
        _detector = create_detector('yolov3', device='cpu', flip_test=True)
    return _segment, _detector

def palette(image):
    """Foreground-only, alpha-weighted bins; prefer a readable chromatic theme."""
    import numpy as np
    a = np.asarray(image.resize((160,160)))
    rgb = a[:,:,:3].astype(float) / 255
    mask = a[:,:,3] > 180
    pixels = rgb[mask]
    if not len(pixels): raise ValueError('未找到人物主体')
    bins = (pixels * 7).round().astype(int)
    keys, inverse, counts = np.unique(bins, axis=0, return_inverse=True, return_counts=True)
    colors = np.stack([pixels[inverse==i].mean(axis=0) for i in range(len(keys))])
    sat = colors.max(axis=1)-colors.min(axis=1)
    bright = colors.mean(axis=1)
    score = counts.astype(float) * (0.25+sat*2)
    score[(bright>.89)|(bright<.12)] *= .08
    order = sorted(range(len(keys)), key=lambda i:score[i], reverse=True)
    chosen=[]
    for i in order:
        if all(np.linalg.norm(colors[i]-c)>.20 for c in chosen):chosen.append(colors[i])
        if len(chosen)==5:break
    return ['#'+''.join(f'{int(round(x*255)):02x}' for x in c) for c in chosen]

def process(data, remove_mode='auto'):
    import numpy as np
    from PIL import Image, ImageOps
    from rembg import remove
    started=time.monotonic()
    Image.MAX_IMAGE_PIXELS=40_000_000
    original=Image.open(io.BytesIO(data))
    if original.format not in ('PNG','JPEG','WEBP'):
        raise ValueError('请使用 PNG、JPG 或 WebP 图片')
    if original.width*original.height>40_000_000:raise ValueError('图片像素上限为 40 MP')
    original=ImageOps.exif_transpose(original)
    original.load()
    if original.width<64 or original.height<64:raise ValueError('图片至少需要 64 × 64 像素')
    original.thumbnail((2048,2048))
    original=original.convert('RGBA')
    alpha=np.asarray(original.getchannel('A'))
    has_alpha=float((alpha<16).mean())>.015 and float((alpha>180).mean())>.02
    seg, detector=models()
    cut=original if remove_mode=='keep' or (remove_mode=='auto' and has_alpha) else remove(original,session=seg)
    alpha=np.asarray(cut.getchannel('A'))
    y,x=np.where(alpha>32)
    if len(x)<100 or len(x)<alpha.size*.001:raise ValueError('抠图未找到有效主体，请尝试保留原图')
    pad=max(12,int(max(x.max()-x.min(),y.max()-y.min())*.035))
    box=(max(0,int(x.min())-pad),max(0,int(y.min())-pad),min(cut.width,int(x.max())+pad+1),min(cut.height,int(y.max())+pad+1))
    cut=cut.crop(box)
    w,h=cut.size
    # White compositing avoids transparent RGB contaminating the face detector.
    backing=Image.new('RGBA',cut.size,'white');backing.alpha_composite(cut)
    preds=detector(np.asarray(backing.convert('RGB'))[:,:,::-1].copy())
    faces=[]
    for pred in preds:
        kp=pred['keypoints'];bbox=pred['bbox']
        left=kp[11:17,:2].mean(axis=0);right=kp[17:23,:2].mean(axis=0)
        left,right=sorted([left,right],key=lambda p:p[0])
        confidence=float(min(bbox[4],kp[11:23,2].mean()))
        distance=float(np.linalg.norm(right-left))
        if confidence<.45 or distance<3:continue
        faces.append({'leftEye':[float(left[0]/w),float(left[1]/h)],'rightEye':[float(right[0]/w),float(right[1]/h)],'confidence':round(min(1,confidence),3),'bbox':[float(bbox[0]/w),float(bbox[1]/h),float(bbox[2]/w),float(bbox[3]/h)]})
    faces.sort(key=lambda f:(f['bbox'][2]-f['bbox'][0])*(f['bbox'][3]-f['bbox'][1]),reverse=True)
    face=faces[0] if faces else None
    portrait=bool(face and (face['bbox'][3]-face['bbox'][1])>.32)
    recommendation='breathe' if portrait or w/h>.88 else 'sway'
    colors=palette(cut)
    buff=io.BytesIO();cut.save(buff,format='PNG')
    return {'image':'data:image/png;base64,'+base64.b64encode(buff.getvalue()).decode(),'width':w,'height':h,'palette':colors,'color':colors[0],'faces':faces,'face':face,'recommendedPreset':recommendation,'composition':'半身 / 近景' if portrait else '立绘 / 全身','background':'保留原图' if remove_mode=='keep' else '已有透明背景' if has_alpha and remove_mode=='auto' else '已自动抠图','models':{'segmentation':'isnet-anime','landmarks':'YOLOv3 + HRNetV2 (28 points)'},'seconds':round(time.monotonic()-started,2)}
