import * as THREE from "../js/three.module.js";

export default function paredSimple({ x, y, z }) {

  //  GRUPO
  const paredGrupo = new THREE.Group();

  //  MATERIAL
  const paredMat = new THREE.MeshStandardMaterial({ color: 0xd2b48c });

  //  PARED
  const pared = new THREE.Mesh(
    new THREE.BoxGeometry(20, 12, 1),
    paredMat
  );
  pared.position.y = 6;

  //  AGREGAR AL GRUPO
  paredGrupo.add(pared);

  //  POSICIÓN 
  paredGrupo.position.set(x, y, z);

  return paredGrupo;
}
