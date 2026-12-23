import { afterNextRender, Component, DestroyRef, effect, ElementRef, inject, viewChild } from '@angular/core';
import { ThemeMode } from '../../core/models/user-preferences.interface';
import { ThemeSwitcher } from '../../core/services/theme-switcher/theme-switcher';
import fragmentShader from './noise-background.frag.glsl';
import vertexShader from './noise-background.vert.glsl';

const RESOLUTION_SCALE = 0.5;
const NOISE_CELL_CSS_PX = 650;
const TINT_STRENGTH: Record<ThemeMode, number> = { dark: 0.02, light: 0.03 };

@Component({
    selector: 'app-noise-background',
    template: `
        <canvas #canvas class="size-full"></canvas>
        <span #probe class="hidden"></span>
    `,
    host: { class: 'pointer-events-none absolute inset-0 -z-10', 'aria-hidden': 'true' },
})
export class NoiseBackground {
    private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

    private readonly probe = viewChild.required<ElementRef<HTMLElement>>('probe');

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

    private readonly themeSwitcher = inject(ThemeSwitcher);

    private readonly destroyRef = inject(DestroyRef);

    private gl?: WebGLRenderingContext;

    private program?: WebGLProgram;

    constructor() {
        afterNextRender(() => this.start());
        this.redrawOnThemeChange();
    }

    private redrawOnThemeChange(): void {
        effect(() => {
            this.themeSwitcher.theme();
            requestAnimationFrame(() => this.draw());
        });
    }

    private start(): void {
        const gl = this.canvas().nativeElement.getContext('webgl');
        if (!gl) {
            return;
        }

        this.gl = gl;
        this.program = this.createProgram();
        this.createFullScreenTriangle();
        this.redrawOnResize();
        this.draw();
    }

    private createProgram(): WebGLProgram {
        const gl = this.gl!;
        const program = gl.createProgram();
        gl.attachShader(program, this.compileShader(gl.VERTEX_SHADER, vertexShader));
        gl.attachShader(program, this.compileShader(gl.FRAGMENT_SHADER, fragmentShader));
        gl.linkProgram(program);
        gl.useProgram(program);
        return program;
    }

    private compileShader(type: GLenum, source: string): WebGLShader {
        const gl = this.gl!;
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        return shader;
    }

    private createFullScreenTriangle(): void {
        const gl = this.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

        const position = gl.getAttribLocation(this.program!, 'position');
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    }

    private redrawOnResize(): void {
        const observer = new ResizeObserver(() => this.draw());
        observer.observe(this.host.nativeElement);
        this.destroyRef.onDestroy(() => observer.disconnect());
    }

    private draw(): void {
        const gl = this.gl;
        if (!gl) {
            return;
        }

        const host = this.host.nativeElement;
        gl.canvas.width = Math.ceil(host.clientWidth * RESOLUTION_SCALE);
        gl.canvas.height = Math.ceil(host.clientHeight * RESOLUTION_SCALE);
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

        this.setUniforms();
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    private setUniforms(): void {
        const gl = this.gl!;
        const location = (name: string): WebGLUniformLocation => gl.getUniformLocation(this.program!, name)!;

        gl.uniform1f(location('cellSize'), NOISE_CELL_CSS_PX * RESOLUTION_SCALE);
        gl.uniform1f(location('tintStrength'), TINT_STRENGTH[this.themeSwitcher.theme()]);
        gl.uniform3fv(location('baseColor'), this.readColor('--color-canvas'));
        gl.uniform3fv(location('tintColor1'), this.readColor('--color-canvas-tint-1'));
        gl.uniform3fv(location('tintColor2'), this.readColor('--color-canvas-tint-2'));
    }

    private readColor(token: string): number[] {
        const probe = this.probe().nativeElement;
        probe.style.color = `var(${token})`;
        const pixel = this.colorToPixel(getComputedStyle(probe).color);
        return [pixel[0] / 255, pixel[1] / 255, pixel[2] / 255];
    }

    private colorToPixel(cssColor: string): Uint8ClampedArray {
        const context = new OffscreenCanvas(1, 1).getContext('2d')!;
        context.fillStyle = cssColor;
        context.fillRect(0, 0, 1, 1);
        return context.getImageData(0, 0, 1, 1).data;
    }
}
