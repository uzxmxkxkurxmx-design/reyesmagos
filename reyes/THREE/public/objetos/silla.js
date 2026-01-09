import * as THREE from "../js/three.module.js";

export default function sillaMadera({ x, y, z }) {

  //  GRUPO PRINCIPAL
  var sillaGrupo = new THREE.Group();

  //  MATERIAL MADERA
  var madera = new THREE.MeshStandardMaterial({ color: 0x8b5a2b });

  //  ASIENTO
  var asiento = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.5, 4),
    madera
  );
  asiento.position.y = 3;
  //sillaGrupo.add(asiento);

  //  RESPALDO
  var respaldo = new THREE.Mesh(
    new THREE.BoxGeometry(4, 4, 0.5),
    madera
  );
  respaldo.position.set(0, 5, -1.75);
  //sillaGrupo.add(respaldo);

  // 🦵 PATAS
  var pata1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 3, 0.5),
    madera
  );
  pata1.position.set(-1.5, 1.5, 1.5);
  //sillaGrupo.add(pata1);

  var pata2 = pata1.clone();
  pata2.position.set(1.5, 1.5, 1.5);
  //sillaGrupo.add(pata2);

  var pata3 = pata1.clone();
  pata3.position.set(-1.5, 1.5, -1.5);
  //sillaGrupo.add(pata3);

  var pata4 = pata1.clone();
  pata4.position.set(1.5, 1.5, -1.5);
  //sillaGrupo.add(pata4);

  //  GRUPO FINAL
  const sillaFinal = new THREE.Group();
  sillaFinal.add( asiento,respaldo,pata1,pata2,pata3,pata4,sillaGrupo);

  sillaFinal.position.set(x, y, z);

  return sillaFinal;
}
