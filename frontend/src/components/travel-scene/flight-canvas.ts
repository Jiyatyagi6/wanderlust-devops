import { Point, ribbonAt, zoom } from '@/components/travel-scene/flight-path';
import type { Bit } from '@/constants/destinations';

// Draws the ribbon and the small flying bits on two canvases: one behind the globe, one in front.

const RIBBON_LENGTH = 4.6; // radians
const RIBBON_PIECES = 120;
const SPRITE = 64;

// Ribbon colours from the plane to the end of the tail: coral, then lime (see tailwind.config.js)
const CORAL = [255, 107, 94];
const LIME = [200, 241, 105];

interface Particle {
  bit: Bit;
  at: Point;
  speed: Point;
  size: number;
  turn: number;
  spin: number;
  age: number;
  life: number;
}

const shapes: Record<Bit, (c: CanvasRenderingContext2D) => void> = {
  leaf: (c) => {
    const g = c.createLinearGradient(12, 12, 52, 52);
    g.addColorStop(0, '#e5f9b4');
    g.addColorStop(1, '#4f6b12');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(8, 56);
    c.bezierCurveTo(4, 24, 28, 6, 56, 8);
    c.bezierCurveTo(58, 36, 40, 60, 8, 56);
    c.fill();
    c.strokeStyle = 'rgba(61,82,16,0.7)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(8, 56);
    c.quadraticCurveTo(30, 40, 50, 14);
    c.stroke();
  },
  drop: (c) => {
    const g = c.createRadialGradient(24, 24, 2, 32, 32, 24);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.35, 'rgba(226,214,232,0.55)');
    g.addColorStop(0.8, 'rgba(171,147,185,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0.95)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(32, 32, 22, 0, Math.PI * 2);
    c.fill();
  },
  snow: (c) => {
    c.strokeStyle = '#faf7fb';
    c.lineWidth = 4;
    c.lineCap = 'round';
    c.translate(32, 32);
    for (let arm = 0; arm < 6; arm += 1) {
      c.rotate(Math.PI / 3);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -25);
      c.moveTo(-7, -21);
      c.lineTo(0, -14);
      c.lineTo(7, -21);
      c.stroke();
    }
  },
  spark: (c) => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.25, '#ffe2de');
    g.addColorStop(0.5, 'rgba(255,131,119,0.55)');
    g.addColorStop(1, 'rgba(255,107,94,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, SPRITE, SPRITE);
  },
};

function makeSprite(bit: Bit, blur: number) {
  const canvas = document.createElement('canvas');
  canvas.width = SPRITE;
  canvas.height = SPRITE;
  const c = canvas.getContext('2d');
  if (c) {
    if (blur) c.filter = `blur(${blur}px)`;
    // Leave room at the edges for the blur
    c.translate(8, 8);
    c.scale(0.75, 0.75);
    shapes[bit](c);
  }
  return canvas;
}

const random = (from: number, to: number) => from + Math.random() * (to - from);

export default class FlightCanvas {
  private layers: CanvasRenderingContext2D[] = [];
  private particles: Particle[] = [];
  private sprites = new Map<string, HTMLCanvasElement>();
  private width = 0;
  private height = 0;
  private sinceLast = 0;

  constructor(private canvases: HTMLCanvasElement[]) {
    this.layers = canvases.flatMap((canvas) => canvas.getContext('2d') ?? []);
  }

  resize(width: number, height: number) {
    const sharpness = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = width;
    this.height = height;
    this.canvases.forEach((canvas, index) => {
      canvas.width = width * sharpness;
      canvas.height = height * sharpness;
      this.layers[index]?.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    });
  }

  private add(bit: Bit, power: number) {
    const direction = random(0, Math.PI * 2);
    const force = random(0.4, 1) * power;
    this.particles.push({
      bit,
      at: [Math.cos(direction) * 0.7, Math.sin(direction) * 0.7, 0],
      speed: [
        Math.cos(direction) * force * 1.3,
        Math.sin(direction) * force - 0.3,
        random(-1, 1) * power * 0.5,
      ],
      size: random(0.07, 0.17),
      turn: random(0, 6),
      spin: random(-2, 2),
      age: 0,
      life: random(2.2, 4.4),
    });
  }

  burst(bit: Bit) {
    const amount = this.width < 1024 ? 16 : 26;
    for (let i = 0; i < amount; i += 1) this.add(bit, 3.4);
  }

  private sprite(bit: Bit, blur: number) {
    const key = bit + blur;
    let sprite = this.sprites.get(key);
    if (!sprite) {
      sprite = makeSprite(bit, blur);
      this.sprites.set(key, sprite);
    }
    return sprite;
  }

  private moveParticles(seconds: number, bit: Bit) {
    this.sinceLast += seconds;
    if (this.sinceLast > 0.35) {
      this.sinceLast = 0;
      this.add(bit, 0.7);
    }
    const slow = Math.exp(-1.5 * seconds);
    this.particles = this.particles.filter((p) => {
      p.age += seconds;
      p.turn += p.spin * seconds;
      p.speed = [p.speed[0] * slow, p.speed[1] * slow + 0.22 * seconds, p.speed[2] * slow];
      p.at = [
        p.at[0] + p.speed[0] * seconds,
        p.at[1] + p.speed[1] * seconds,
        p.at[2] + p.speed[2] * seconds,
      ];
      return p.age < p.life;
    });
  }

  draw(seconds: number, planeAngle: number, centreY: number, radius: number, bit: Bit) {
    if (this.layers.length < 2) return;
    this.moveParticles(seconds, bit);
    const [back, front] = this.layers;
    const centreX = this.width / 2;
    this.layers.forEach((c) => c.clearRect(0, 0, this.width, this.height));

    let previous = ribbonAt(planeAngle, 0);
    for (let i = 1; i <= RIBBON_PIECES; i += 1) {
      const tail = i / RIBBON_PIECES;
      const next = ribbonAt(planeAngle - tail * RIBBON_LENGTH, tail);
      const c = next.z > 0 ? front : back;
      const mix = tail ** 1.5;
      const shade = 0.42 + 0.58 * next.light;
      const shine = Math.max(0, next.light - 0.86) * 5; // a bright line where the light hits
      const colour = CORAL.map((value, channel) => {
        const paint = (value + (LIME[channel] - value) * mix) * shade;
        return Math.round(paint + (255 - paint) * shine * 0.6);
      });
      c.fillStyle = `rgb(${colour.join(' ')})`;
      c.strokeStyle = c.fillStyle;
      c.lineWidth = 0.5;
      // Fade in behind the plane, and fade out at the end of the tail
      c.globalAlpha = Math.min(1, i / 3) * Math.min(1, (1 - tail) * 6);
      c.beginPath();
      [previous.edges[0], previous.edges[1], next.edges[1], next.edges[0]].forEach(([x, y]) =>
        c.lineTo(centreX + x * radius, centreY + y * radius)
      );
      c.closePath();
      c.fill();
      c.stroke();
      previous = next;
    }

    this.particles.forEach((p) => {
      const [x, y, z] = p.at;
      const near = zoom(Math.min(z, 3) * 1.4);
      const size = p.size * radius * near * near * 1.6;
      const c = z > 0 ? front : back;
      c.globalAlpha = Math.min(1, p.age * 5, (p.life - p.age) * 1.4) * (z > 0 ? 1 : 0.7);
      c.save();
      c.translate(centreX + x * radius * near, centreY + y * radius * near);
      c.rotate(p.turn);
      c.drawImage(this.sprite(p.bit, z > 0.9 ? 5 : 0), -size / 2, -size / 2, size, size);
      c.restore();
    });
    this.layers.forEach((c) => {
      c.globalAlpha = 1;
    });
  }
}
