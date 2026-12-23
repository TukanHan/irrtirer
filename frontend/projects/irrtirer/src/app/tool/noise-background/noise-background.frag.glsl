precision highp float;

const int OCTAVES = 3;
const float ROUGHNESS = 0.5;
const vec3 LUMINANCE_WEIGHTS = vec3(0.2126, 0.7152, 0.0722);

uniform float cellSize;
uniform float tintStrength;
uniform vec3 baseColor;
uniform vec3 tintColor1;
uniform vec3 tintColor2;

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

float layeredNoise(vec2 point) {
    float sum = 0.0;
    float amplitude = 1.0;
    for (int octave = 0; octave < OCTAVES; octave++) {
        sum += noise(point) * amplitude;
        point *= 2.0;
        amplitude *= ROUGHNESS;
    }
    return sum;
}

vec3 matchLightness(vec3 color, vec3 reference) {
    return color + dot(reference - color, LUMINANCE_WEIGHTS);
}

float dither() {
    return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
}

void main() {
    vec2 uv = gl_FragCoord.xy / cellSize;
    float layerA = layeredNoise(uv) * 1.6;
    float layerB = layeredNoise(uv * 0.8 + vec2(7.3, 2.1)) * 1.6;

    vec3 color = mix(baseColor, tintColor1, smoothstep(-0.4, 0.7, layerA) * tintStrength);
    color = mix(color, tintColor2, smoothstep(0.0, 0.8, layerB) * tintStrength * 0.8);
    color = matchLightness(color, baseColor);

    gl_FragColor = vec4(color + dither(), 1.0);
}
