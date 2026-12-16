declare module "three.meshline" {
    import type { ColorRepresentation, ShaderMaterialParameters, Vector3 } from "three";
    import { BufferGeometry, ShaderMaterial } from "three";

    export class MeshLine extends BufferGeometry {
        setPoints(
            points: Vector3[],
            widthCallback?: (pointIndex: number) => number,
        ): void;
    }

    export type MeshLineMaterialParameters = ShaderMaterialParameters & {
        color?: ColorRepresentation;
        lineWidth?: number;
        dashArray?: number;
        dashRatio?: number;
        sizeAttenuation?: boolean;
    };

    export class MeshLineMaterial extends ShaderMaterial {
        constructor(parameters?: MeshLineMaterialParameters);
    }
}
