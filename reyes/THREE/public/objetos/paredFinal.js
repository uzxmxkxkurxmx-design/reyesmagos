import * as THREE from "../js/three.module.js";

export default function paredVentana({ x, y, z }) {

  //  GRUPO
  const paredGrupo = new THREE.Group();

  // MATERIALES
  const paredMat = new THREE.MeshStandardMaterial({ color: 0xd2b48c });
  const marcoMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
  const vidrioMat = new THREE.MeshStandardMaterial({color: 0x87ceeb});

  // PARED
  const pared = new THREE.Mesh(
    new THREE.BoxGeometry(20, 12, 1),
    paredMat
  );
  pared.position.y = 6;

  //  VIDRIO
  const vidrio = new THREE.Mesh(
    new THREE.BoxGeometry(6, 5, 0.2),
    vidrioMat
  );
  vidrio.position.set(0, 6, 0.6);

  //  MARCOS
  const marcoSup = new THREE.Mesh(
    new THREE.BoxGeometry(6.5, 0.5, 0.3),
    marcoMat
  );
  marcoSup.position.set(0, 8.75, 0.6);

  const marcoInf = marcoSup.clone();
  marcoInf.position.y = 3.25;

  const marcoIzq = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 5, 0.3),
    marcoMat
  );
  marcoIzq.position.set(-3.25, 6, 0.6);

  const marcoDer = marcoIzq.clone();
  marcoDer.position.x = 3.25;

  //  AGREGAR TODO
  paredGrupo.add(pared,
    vidrio,
    marcoSup,
    marcoInf,
    marcoIzq,
    marcoDer
  );

  // 📍 POSICIÓN FINAL
  paredGrupo.position.set(x, y, z);

  return paredGrupo;
}
