import * as THREE from "../js/three.module.js";

export default function arbolNavidad({ x, y, z }) {

  //  GRUPO PRINCIPAL
  var arbolGrupo = new THREE.Group();

  //  MATERIALES
  var verdeOscuro = new THREE.MeshStandardMaterial({ color: 0x0b5d1e });
  var verdeClaro = new THREE.MeshStandardMaterial({ color: 0x1a8f3c });
  var cafe = new THREE.MeshStandardMaterial({ color: 0x6f4e37 });
  var rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var oro = new THREE.MeshStandardMaterial({ color: 0xffd700 });

  // 🌲 NIVELES DEL ÁRBOL (más escalonado)
  var nivel1 = new THREE.Mesh(
    new THREE.ConeGeometry(10, 8, 20),
    verdeOscuro
  );
  nivel1.position.y = 8;
  //arbolGrupo.add(nivel1);

  var nivel2 = new THREE.Mesh(
    new THREE.ConeGeometry(8, 7, 20),
    verdeClaro
  );
  nivel2.position.y = 13;
  //arbolGrupo.add(nivel2);

  var nivel3 = new THREE.Mesh(
    new THREE.ConeGeometry(6, 6, 20),
    verdeOscuro
  );
  nivel3.position.y = 18;
  //arbolGrupo.add(nivel3);

  var nivel4 = new THREE.Mesh(
    new THREE.ConeGeometry(4, 5, 20),
    verdeClaro
  );
  nivel4.position.y = 22;
  //arbolGrupo.add(nivel4);

  //  TRONCO
  var tronco = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2, 6, 16),
    cafe
  );
  tronco.position.y = 3;
  //arbolGrupo.add(tronco);

  //  ESTRELLA
  var estrella = new THREE.Mesh(
    new THREE.OctahedronGeometry(2),
    oro
  );
  estrella.position.y = 27;
  //arbolGrupo.add(estrella);

  //  ESFERAS DECORATIVAS
  var esfera1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 16, 16),
    rojo
  );
  esfera1.position.set(4, 14, 2);
  //arbolGrupo.add(esfera1);

  var esfera2 = esfera1.clone();
  esfera2.material = new THREE.MeshStandardMaterial({ color: 0x0066ff });
  esfera2.position.set(-3, 18, -3);
  //arbolGrupo.add(esfera2);

  var esfera3 = esfera1.clone();
  esfera3.material = new THREE.MeshStandardMaterial({ color: 0xffd700 });
  esfera3.position.set(2, 10, -4);
  //arbolGrupo.add(esfera3);

  //  GRUPO FINAL
  const arbolFinal = new THREE.Group();
  arbolFinal.add( nivel1, nivel2, nivel3, nivel4,tronco, estrella,esfera1, esfera2, esfera3,arbolGrupo );

  arbolFinal.position.set(x, y, z);

  return arbolFinal;
}
