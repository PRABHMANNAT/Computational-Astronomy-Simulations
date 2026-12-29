import { GLTFLoader, MeshoptDecoder } from 'three-stdlib';

// Keep these runtime imports behind the satellite manager's dynamic import.
export function createSatelliteLoader(): GLTFLoader {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder());
  return loader;
}
