"""Generates public/models/Engine_single_cylinder.obj  (units: cm, Y up, crank axis = Z)."""
import math, os

verts, norms, parts = [], [], []   # parts: (name, [faces as ((vi,ni),...)])

def sub(a,b): return (a[0]-b[0],a[1]-b[1],a[2]-b[2])
def add(a,b): return (a[0]+b[0],a[1]+b[1],a[2]+b[2])
def mul(a,k): return (a[0]*k,a[1]*k,a[2]*k)
def dot(a,b): return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def norm(a):
    l=math.sqrt(dot(a,a)) or 1.0
    return (a[0]/l,a[1]/l,a[2]/l)

class Part:
    def __init__(self,name): self.name=name; self.faces=[]
    def v(self,p): verts.append(p); return len(verts)
    def n(self,p): norms.append(norm(p)); return len(norms)
    def quad(self,a,b,c,d,nrm=None):
        # a,b,c,d as 3D points, counter-clockwise seen from outside
        if nrm is None: nrm=cross(sub(b,a),sub(c,a))
        ni=self.n(nrm); ids=[self.v(p) for p in (a,b,c,d)]
        self.faces.append([(ids[0],ni),(ids[1],ni),(ids[2],ni)])
        self.faces.append([(ids[0],ni),(ids[2],ni),(ids[3],ni)])
    def tri_fan_cap(self,centre,ring,nrm):
        ni=self.n(nrm); c=self.v(centre); ids=[self.v(p) for p in ring]
        for i in range(len(ids)):
            self.faces.append([(c,ni),(ids[i],ni),(ids[(i+1)%len(ids)],ni)])

def frame(axis):
    a=norm(axis); h=(1,0,0) if abs(a[0])<0.9 else (0,1,0)
    u=norm(cross(a,h)); w=cross(a,u); return a,u,w

def cylinder(part,p0,p1,r0,r1=None,seg=48,caps=True):
    r1=r0 if r1 is None else r1
    a,u,w=frame(sub(p1,p0))
    ring=lambda p,r,i:(add(p,add(mul(u,r*math.cos(2*math.pi*i/seg)),mul(w,r*math.sin(2*math.pi*i/seg)))))
    slope=(r0-r1)/max(math.sqrt(dot(sub(p1,p0),sub(p1,p0))),1e-9)
    for i in range(seg):
        i2=i+1
        a0,a1=2*math.pi*i/seg,2*math.pi*i2/seg
        n0=add(add(mul(u,math.cos(a0)),mul(w,math.sin(a0))),mul(a,slope))
        n1=add(add(mul(u,math.cos(a1)),mul(w,math.sin(a1))),mul(a,slope))
        A,B,C,D=ring(p0,r0,i),ring(p0,r0,i2),ring(p1,r1,i2),ring(p1,r1,i)
        ids=[part.v(x) for x in (A,B,C,D)]; nn=[part.n(n0),part.n(n1),part.n(n1),part.n(n0)]
        part.faces.append([(ids[0],nn[0]),(ids[1],nn[1]),(ids[2],nn[2])])
        part.faces.append([(ids[0],nn[0]),(ids[2],nn[2]),(ids[3],nn[3])])
    if caps:
        part.tri_fan_cap(p0,[ring(p0,r0,i) for i in reversed(range(seg))],mul(a,-1))
        part.tri_fan_cap(p1,[ring(p1,r1,i) for i in range(seg)],a)

def box(part,c,s,rot=None):
    hx,hy,hz=s[0]/2,s[1]/2,s[2]/2
    def T(p):
        if rot: # rotation about Z by angle rot (radians)
            x,y=p[0]*math.cos(rot)-p[1]*math.sin(rot),p[0]*math.sin(rot)+p[1]*math.cos(rot); p=(x,y,p[2])
        return add(p,c)
    P=lambda x,y,z:T((x*hx,y*hy,z*hz))
    def N(n):
        if rot:
            return (n[0]*math.cos(rot)-n[1]*math.sin(rot),n[0]*math.sin(rot)+n[1]*math.cos(rot),n[2])
        return n
    part.quad(P(1,-1,-1),P(1,1,-1),P(1,1,1),P(1,-1,1),N((1,0,0)))
    part.quad(P(-1,-1,1),P(-1,1,1),P(-1,1,-1),P(-1,-1,-1),N((-1,0,0)))
    part.quad(P(-1,1,-1),P(-1,1,1),P(1,1,1),P(1,1,-1),N((0,1,0)))
    part.quad(P(-1,-1,1),P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),N((0,-1,0)))
    part.quad(P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1),N((0,0,1)))
    part.quad(P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1),N((0,0,-1)))

def new(name):
    p=Part(name); parts.append(p); return p

Z=lambda z:(0,0,z)
# ---------- geometry ----------
BORE=3.4
# Crankcase
p=new("Crankcase")
box(p,(0,-0.5,0),(13,9,9))
cylinder(p,(0,-0.5,-4.5),(0,-0.5,-5.2),3.6)           # bearing boss rear
cylinder(p,(0,-0.5,4.5),(0,-0.5,5.2),3.6)             # bearing boss front
# Oil sump
p=new("Oil_Sump"); box(p,(0,-6.2,0),(10.5,3.4,8.2))
# Cylinder block with cooling fins
p=new("Cylinder_Block")
cylinder(p,(0,4,0),(0,12,0),BORE)
for i in range(7):
    y=5.2+i*1.0; cylinder(p,(0,y,0),(0,y+0.45,0),BORE+1.15)
box(p,(0,4.2,0),(8.6,0.8,8.6))
# Cylinder head
p=new("Cylinder_Head")
cylinder(p,(0,12,0),(0,15,0),BORE+0.5)
box(p,(0,13.5,0),(8.8,3,6.2))
# Valve cover
p=new("Valve_Cover")
box(p,(0,15.6,0),(7.6,1.4,5.2)); cylinder(p,(0,16.2,0),(0,16.6,0),1.4)
# Head bolts
for i,(x,z) in enumerate([(3.6,2.7),(-3.6,2.7),(3.6,-2.7),(-3.6,-2.7)]):
    p=new(f"Head_Bolt_{i+1}"); cylinder(p,(x,15.0,z),(x,16.0,z),0.55,seg=6); cylinder(p,(x,16.0,z),(x,16.3,z),0.4,seg=24)
# Spark plug
p=new("Spark_Plug")
cylinder(p,(2.4,14.3,0),(5.4,16.2,0),0.55)
cylinder(p,(5.4,16.2,0),(7.0,17.2,0),0.9,0.5)
# Intake manifold + exhaust
p=new("Intake_Manifold")
cylinder(p,(-4.4,13.6,0),(-7.6,13.6,0),1.5); cylinder(p,(-7.6,13.6,0),(-10.0,14.8,0),1.9,1.3)
p=new("Exhaust_Pipe")
cylinder(p,(4.4,13.0,-1.2),(7.4,13.0,-1.2),1.1); cylinder(p,(7.4,13.0,-1.2),(7.4,5.0,-1.2),1.1)
cylinder(p,(7.4,5.0,-1.2),(7.4,3.0,-1.2),1.5)
# Piston
p=new("Piston")
py=7.4
cylinder(p,(0,py-1.7,0),(0,py+1.7,0),BORE-0.2)
for k in (0.7,1.2): cylinder(p,(0,py+k,0),(0,py+k+0.12,0),BORE-0.05,seg=48)
cylinder(p,(-BORE+0.3,py-0.3,0),(BORE-0.3,py-0.3,0),0.5)  # wrist pin
# Crankshaft: main journal along Z, webs, crank pin
CR=2.2; ang=math.radians(35)
cx,cy=CR*math.sin(ang),CR*math.cos(ang)
cx,cy=-cx,cy
p=new("Crankshaft")
cylinder(p,(0,-0.5,-5.4),(0,-0.5,5.9),1.0)
for z in (-1.2,1.2): cylinder(p,(0,-0.5,z-0.35),(0,-0.5,z+0.35),2.6)
cylinder(p,(cx,cy-0.5,-1.4),(cx,cy-0.5,1.4),0.95)
# Connecting rod: wrist pin (0,py-0.3) -> crank pin (cx,cy-0.5)
top=(0,py-0.3); bot=(cx,cy-0.5)
L=math.hypot(top[0]-bot[0],top[1]-bot[1]); mid=((top[0]+bot[0])/2,(top[1]+bot[1])/2)
th=math.atan2(top[1]-bot[1],top[0]-bot[0])-math.pi/2  # rotate a Y-long box
p=new("Connecting_Rod")
box(p,(mid[0],mid[1],0),(0.9,L,1.2),rot=th)
cylinder(p,(top[0],top[1],-0.7),(top[0],top[1],0.7),0.95); cylinder(p,(bot[0],bot[1],-0.9),(bot[0],bot[1],0.9),1.45)
# Flywheel + cover
p=new("Flywheel")
cylinder(p,(0,-0.5,5.0),(0,-0.5,6.6),5.2)
cylinder(p,(0,-0.5,6.6),(0,-0.5,7.0),1.4)
p=new("Gear_Cover"); cylinder(p,(0,-0.5,-5.2),(0,-0.5,-6.4),4.2,3.4)

# ---------- write ----------
out=os.path.join(os.path.dirname(__file__),"..","public","models","Engine_single_cylinder.obj")
with open(out,"w") as f:
    f.write("# Kinesis sample: single-cylinder engine assembly (generated by tools/make_engine.py)\n# units: cm, Y up\n")
    for v in verts: f.write("v %.4f %.4f %.4f\n"%v)
    for n in norms: f.write("vn %.4f %.4f %.4f\n"%n)
    for pt in parts:
        f.write(f"o {pt.name}\n")
        for tri in pt.faces: f.write("f "+" ".join(f"{v}//{n}" for v,n in tri)+"\n")
print("wrote",os.path.normpath(out),len(parts),"parts",len(verts),"verts",os.path.getsize(out)//1024,"KB")
