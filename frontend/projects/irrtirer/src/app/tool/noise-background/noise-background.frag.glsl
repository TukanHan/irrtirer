precision highp float;

uniform float cellSize;
uniform float strength;
uniform vec2 seed;
uniform vec3 color0;
uniform vec3 color1;
uniform vec3 color2;

vec2 gradient(vec2 cell) {
    cell = vec2(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(cell) * 43758.5453);
}

float noise(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    vec2 blend = local * local * (3.0 - 2.0 * local);

    float bottom = mix(dot(gradient(cell), local), dot(gradient(cell + vec2(1.0, 0.0)), local - vec2(1.0, 0.0)), blend.x);
    float top = mix(dot(gradient(cell + vec2(0.0, 1.0)), local - vec2(0.0, 1.0)), dot(gradient(cell + 1.0), local - 1.0), blend.x);
    return mix(bottom, top, blend.y);
}

float dither() {
    return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
}

void main() {
    vec2 uv = gl_FragCoord.xy / cellSize + seed;
    float layerA = noise(uv) * 1.6;
    float layerB = noise(uv * 0.8 + vec2(7.3, 2.1)) * 1.6;

    vec3 color = mix(color0, color1, smoothstep(-0.4, 0.7, layerA) * strength);
    color = mix(color, color2, smoothstep(0.0, 0.8, layerB) * strength * 0.8);

    gl_FragColor = vec4(color + dither(), 1.0);
}
