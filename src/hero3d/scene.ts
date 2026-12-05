import {
  CanvasTexture,
  CapsuleGeometry,
  CurvePath,
  ExtrudeGeometry,
  Group,
  LineCurve3,
  Mesh,
  MeshMatcapMaterial,
  PerspectiveCamera,
  QuadraticBezierCurve3,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  BoxGeometry,
  type BufferGeometry,
  type Material,
} from 'three';

/**
 * 🪙 مشهد الـ Hero: عملة ميركادو بوشّين (بينك = دعاية وتسويق، زيتي = طباعة)
 * وحواليها أشكال 3D بنفس اللونين.
 *
 * ⚡ ليه خفيف؟
 * - خامات Matcap: صورة صغيرة فيها الإضاءة جاهزة → مفيش حسابات إضاءة خالص
 * - مفيش ظل ولا انعكاس ولا مؤثرات
 * - بيترسم بس لما الـ scroll يتحرك (مش 60 مرة في الثانية طول الوقت)
 */

const PINK = '#EC2987';
const TEAL = '#1496A2';

/* ---------------- خامات Matcap مرسومة بالكود ---------------- */

function matcap(base: string, light: string, shadow: string, rim: string) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;

  // الكورة نفسها: لمعة فوق على الشمال ← اللون ← ضل على الأطراف
  const body = ctx.createRadialGradient(size * 0.36, size * 0.3, size * 0.02, c, c, size * 0.52);
  body.addColorStop(0, light);
  body.addColorStop(0.38, base);
  body.addColorStop(0.82, shadow);
  body.addColorStop(1, shadow);
  ctx.fillStyle = body;
  ctx.fillRect(0, 0, size, size);

  // إضاءة جانبية باللون التاني (ده اللي بيربط البينك بالزيتي)
  ctx.globalCompositeOperation = 'screen';
  const rimLight = ctx.createRadialGradient(size * 0.8, size * 0.82, 0, size * 0.66, size * 0.7, size * 0.48);
  rimLight.addColorStop(0, rim);
  rimLight.addColorStop(0.55, rim + '33');
  rimLight.addColorStop(1, rim + '00');
  ctx.fillStyle = rimLight;
  ctx.fillRect(0, 0, size, size);

  // لمعة صغيرة بيضا
  const spec = ctx.createRadialGradient(size * 0.33, size * 0.27, 0, size * 0.33, size * 0.27, size * 0.16);
  spec.addColorStop(0, 'rgba(255,255,255,0.95)');
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = spec;
  ctx.fillRect(0, 0, size, size);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return new MeshMatcapMaterial({ matcap: texture });
}

/* ---------------- اللوجو ---------------- */

const R = 1.4;
const S = R / 50; // وحدة الـ SVG (100×100) → وحدة 3D
const svg = (x: number, y: number, z = 0) => new Vector3((x - 50) * S, (50 - y) * S, z);

function mPath(z: number) {
  const path = new CurvePath<Vector3>();
  path.add(new LineCurve3(svg(30, 70, z), svg(30, 44, z)));
  path.add(new QuadraticBezierCurve3(svg(30, 44, z), svg(30, 32, z), svg(41, 32, z)));
  path.add(new QuadraticBezierCurve3(svg(41, 32, z), svg(47, 32, z), svg(50, 39, z)));
  path.add(new QuadraticBezierCurve3(svg(50, 39, z), svg(53, 32, z), svg(59, 32, z)));
  path.add(new QuadraticBezierCurve3(svg(59, 32, z), svg(70, 32, z), svg(70, 44, z)));
  path.add(new LineCurve3(svg(70, 44, z), svg(70, 70, z)));
  return path;
}

/** وش العملة: الـ M + طرفين مدورين + النقطة */
function logoFace(material: Material, z: number) {
  const group = new Group();
  const path = mPath(z);
  const radius = 4.25 * S;
  group.add(new Mesh(new TubeGeometry(path, 160, radius, 16, false), material));
  const cap = new SphereGeometry(radius, 16, 12);
  [path.getPointAt(0), path.getPointAt(1)].forEach((point) => {
    const end = new Mesh(cap, material);
    end.position.copy(point);
    group.add(end);
  });
  const dot = new Mesh(new SphereGeometry(5.5 * S, 24, 16), material);
  dot.position.copy(svg(50, 61, z + 0.03));
  group.add(dot);
  return group;
}

/* ---------------- أشكال حوالين العملة ---------------- */

interface Floater {
  mesh: Mesh;
  base: Vector3;
  /** بيتحرك قد إيه مع الـ scroll */
  drift: Vector3;
  spin: Vector3;
  /** الدوران اللي بيبدأ بيه */
  rotation: [number, number, number];
  /** ترتيب ظهوره في أنيميشن البداية */
  delay: number;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutBack = (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);

export class HeroScene {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(32, 1, 0.1, 50);
  private root = new Group();
  private coin = new Group();
  private floaters: Floater[] = [];
  private progress = 0;
  private intro = 0;
  /** 0 = الوش البينك، 1 = الوش الزيتي (بيتحرك لوحده لفة كاملة) */
  private flip = 0;
  private wide = true;
  private frame = 0;
  private disposables: { dispose: () => void }[] = [];

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);
    this.camera.position.set(0, 0, 9.5);

    const pink = matcap(PINK, '#FF9AC8', '#5E0A33', TEAL);
    const teal = matcap(TEAL, '#8FE3EA', '#033640', PINK);
    const pearl = matcap('#EEF2F4', '#FFFFFF', '#8D9AA6', PINK);
    this.disposables.push(pink, teal, pearl, pink.matcap!, teal.matcap!, pearl.matcap!);

    // العملة: نص بينك قدام ونص زيتي ورا
    const disc = new ExtrudeGeometry(new Shape().absarc(0, 0, R - 0.06, 0, Math.PI * 2, false), {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 4,
      curveSegments: 64,
    });
    disc.center();
    const front = new Mesh(disc, pink);
    front.position.z = 0.09;
    const back = new Mesh(disc, teal);
    back.position.z = -0.09;
    const faceZ = 0.09 + 0.11;
    const frontLogo = logoFace(pearl, faceZ);
    const backLogo = logoFace(pearl, faceZ);
    backLogo.rotation.y = Math.PI;
    this.coin.add(front, back, frontLogo, backLogo);
    this.root.add(this.coin);

    // الأشكال اللي حواليها
    const add = (geometry: BufferGeometry, material: Material, base: [number, number, number], drift: [number, number, number], spin: [number, number, number], delay: number, rotation: [number, number, number] = [0, 0, 0]) => {
      const mesh = new Mesh(geometry, material);
      mesh.rotation.set(...rotation);
      this.root.add(mesh);
      this.floaters.push({ mesh, base: new Vector3(...base), drift: new Vector3(...drift), spin: new Vector3(...spin), rotation, delay });
      this.disposables.push(geometry);
    };
    add(new SphereGeometry(0.34, 32, 24), pink, [-2.25, 1.35, -0.4], [-0.7, 0.9, 0.3], [0, 0, 0], 0.15);
    add(new SphereGeometry(0.2, 32, 24), teal, [2.05, -1.4, 0.7], [0.8, -0.6, 0.4], [0, 0, 0], 0.25);
    add(new CapsuleGeometry(0.16, 0.62, 8, 16), teal, [-2.05, -1.25, 0.4], [-0.9, -0.7, 0.2], [1.2, 0.4, 2], 0.3, [0.4, 0, 0.9]);
    add(new TorusGeometry(0.26, 0.1, 16, 40), pink, [1.75, 1.75, -0.8], [0.6, 1.1, -0.2], [1.6, 1.1, 0], 0.35, [0.6, 0.3, 0]);
    add(new TorusGeometry(0.2, 0.075, 16, 40), teal, [2.25, 0.25, -0.2], [1.0, 0.1, 0.3], [0.8, 1.6, 0.4], 0.4, [1.1, 0.5, 0.2]);
    add(new SphereGeometry(0.09, 16, 12), pearl, [-1.2, 2.0, 0.6], [-0.3, 0.8, 0.2], [0, 0, 0], 0.45);
    add(new SphereGeometry(0.12, 16, 12), pink, [0.9, -2.05, 0.3], [0.2, -0.9, 0.3], [0, 0, 0], 0.5);
    add(new SphereGeometry(0.07, 16, 12), pearl, [-2.6, -0.2, 0.5], [-0.6, 0, 0.2], [0, 0, 0], 0.55);

    this.disposables.push(disc);
    this.scene.add(this.root);
    this.resize();
  }

  /** مكان الـ scroll جوه الـ Hero (0 → 1) */
  setProgress(value: number) {
    this.progress = clamp01(value);
    this.requestRender();
  }

  /** قلبة العملة (0 → 1) */
  setFlip(value: number) {
    this.flip = value;
    this.requestRender();
  }

  /** أنيميشن البداية (0 → 1) */
  setIntro(value: number) {
    this.intro = clamp01(value);
    this.requestRender();
  }

  resize() {
    const { clientWidth: width, clientHeight: height } = this.canvas;
    if (!width || !height) return;
    // دقة رسم معقولة: كفاية للوضوح ومش تقيلة على الموبايل
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.wide = width / height > 1.05;
    this.camera.fov = this.wide ? 32 : 44;
    this.camera.updateProjectionMatrix();
    this.requestRender();
  }

  requestRender() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
      this.renderer.render(this.scene, this.camera);
    });
  }

  private update() {
    const p = this.progress;
    const t = this.intro;

    // على الكمبيوتر العملة على الشمال (الكلام على اليمين)، وعلى الموبايل فوق
    if (this.wide) {
      this.root.position.set(-1.95, -0.1, 0);
      this.root.scale.setScalar(0.82);
    } else {
      this.root.position.set(0, 1.75, 0);
      this.root.scale.setScalar(0.66);
    }

    // العملة: بتدخل بلفّة (يتشقلب) ← وبتتقلب لفة كاملة على الوش الزيتي لما تنزل
    const enter = easeOutBack(clamp01(t / 0.6));
    const flip = this.flip;
    this.coin.scale.setScalar(Math.max(0.001, enter));
    this.coin.rotation.y = -0.38 + Math.PI * flip + (1 - clamp01(t / 0.6)) * Math.PI * 2;
    this.coin.rotation.x = 0.12 - 0.22 * Math.sin(Math.min(1, Math.max(0, flip)) * Math.PI);
    this.coin.position.y = -0.2 * p;

    // الأشكال: بتظهر واحدة ورا التانية، وبتبعد وتلف مع الـ scroll
    for (const item of this.floaters) {
      const show = easeOutBack(clamp01((t - item.delay) / 0.5));
      item.mesh.scale.setScalar(Math.max(0.001, show));
      item.mesh.position.copy(item.base).addScaledVector(item.drift, p * 1.4);
      // الدوران من الـ scroll بس (مفيش حاجة بتتحرك لوحدها)
      const [rx, ry, rz] = item.rotation;
      item.mesh.rotation.set(rx + item.spin.x * p, ry + item.spin.y * p, rz + item.spin.z * p);
    }
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    this.disposables.forEach((item) => item.dispose());
    this.scene.traverse((object) => {
      if (object instanceof Mesh) object.geometry.dispose();
    });
    this.renderer.dispose();
  }
}
