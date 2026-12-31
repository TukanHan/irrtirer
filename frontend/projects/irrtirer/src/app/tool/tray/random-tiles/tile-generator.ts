import Color, { ColorInstance } from 'color';
import { Vector } from 'active-canvas';
import { calculateConvexityFactor, calculatePolygonCentroid } from '../../../core/helpers/polygon/polygon-helper';
import { randomFloat, randomInt } from '../../../core/helpers/random-helper';
import { Range } from '../../../core/models/math/range.interface';
import { TileModel } from '../../../core/models/mosaic-project.model';

export class TileGenerator {
    constructor(private readonly imagePixelArray: Uint8ClampedArray) {}

    public generateTileSet(range: Range, count: number): TileModel[] {
        const tiles: TileModel[] = [];

        for (let i = 0; i < count; ++i) {
            tiles.push(this.generateTile(range));
        }

        return tiles;
    }

    private generateTile(range: Range): TileModel {
        let vertices: Vector[];

        do {
            vertices = this.generateVertices(range);
        } while (calculateConvexityFactor([...vertices].reverse()) < 0.18);

        const horizontalOrientedVertices = this.rotatePolygonToHorizontal(vertices);
        const centroid = calculatePolygonCentroid(horizontalOrientedVertices);
        const normalizedVertices = this.normalizeVertices(horizontalOrientedVertices, centroid);

        return {
            id: crypto.randomUUID(),
            vertices: normalizedVertices,
            color: this.randomColor().hex(),
        };
    }

    private generateVertices(radiusRange: Range): Vector[] {
        const corners: number = randomInt(4, 6);
        const tileCornerPoints: Vector[] = [];

        for (let i = 0; i < corners; ++i) {
            const radius: number = randomFloat(radiusRange.min, radiusRange.max);
            tileCornerPoints.push(this.generateVertex(i, corners, radius));
        }

        return tileCornerPoints;
    }

    private generateVertex(vertexIndex: number, verticesCount: number, radius: number): Vector {
        const angle: number = ((360 / verticesCount) * vertexIndex + randomFloat(0, 30)) % 360;
        const radians: number = (angle * Math.PI) / 180;
        const directionVector = new Vector(Math.sin(radians), Math.cos(radians));

        return Vector.multiply(directionVector, radius);
    }

    private randomColor(): ColorInstance {
        const pixelCount = this.imagePixelArray.length / 4;
        const pixelIndex = randomInt(0, pixelCount - 1);

        return Color({
            r: this.imagePixelArray[pixelIndex * 4],
            g: this.imagePixelArray[pixelIndex * 4 + 1],
            b: this.imagePixelArray[pixelIndex * 4 + 2],
        });
    }

    private normalizeVertices(vertices: Vector[], centroid: Vector): Vector[] {
        return vertices.map((vertex) => this.roundVertexCoords(Vector.sub(vertex, centroid)));
    }

    private roundVertexCoords(vertex: Vector): Vector {
        return new Vector(Math.round((vertex.x + Number.EPSILON) * 100) / 100, Math.round((vertex.y + Number.EPSILON) * 100) / 100);
    }

    private rotatePolygonToHorizontal(vertices: Vector[]): Vector[] {
        let maxDistanceSqr: number = 0;
        let vertexA: Vector = vertices[0];
        let vertexB: Vector = vertices[1];

        for (let i = 0; i < vertices.length; i++) {
            for (let j = i + 1; j < vertices.length; j++) {
                const dx = vertices[j].x - vertices[i].x;
                const dy = vertices[j].y - vertices[i].y;
                const distanceSqr = dx * dx + dy * dy;
                if (distanceSqr > maxDistanceSqr) {
                    maxDistanceSqr = distanceSqr;
                    vertexA = vertices[i];
                    vertexB = vertices[j];
                }
            }
        }

        const angle: number = Math.atan2(vertexB.y - vertexA.y, vertexB.x - vertexA.x);

        return vertices.map((vertex) => this.rotatePointAroundPoint(vertex, vertexA, -angle));
    }

    private rotatePointAroundPoint(point: Vector, center: Vector, radians: number): Vector {
        const offset = Vector.sub(point, center);
        const rotatedX = offset.x * Math.cos(radians) - offset.y * Math.sin(radians);
        const rotatedY = offset.x * Math.sin(radians) + offset.y * Math.cos(radians);

        return new Vector(rotatedX + center.x, rotatedY + center.y);
    }
}
