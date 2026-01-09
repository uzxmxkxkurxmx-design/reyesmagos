import * as THREE from "../js/three.module.js";

export default function alfombra({ x, y, z }) {

  //  ALFOMBRA
  var alfombraGrupo = new THREE.Group();

  // MATERIALES
  var rojo = new THREE.MeshStandardMaterial({ color: 0x8b0000 });
  var beige = new THREE.MeshStandardMaterial({ color: 0xf5deb3 });

  //   ALFOMBRA
  var base = new THREE.Mesh(
    new THREE.BoxGeometry(14, 0.3, 8),
    rojo
  );
  base.position.y = 0;
  //alfombraGrupo.add(base);

  // BORDE DECORATIVO
  var borde1 = new THREE.Mesh(
    new THREE.BoxGeometry(14.5, 0.15, 0.5),
    beige
  );
  borde1.position.set(0, 0.2, 4);
  //alfombraGrupo.add(borde1);

  var borde2 = borde1.clone();
  borde2.position.z = -4;
  //alfombraGrupo.add(borde2);

  var borde3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.15, 8.5),
    beige
  );
  borde3.position.set(7, 0.2, 0);
  //alfombraGrupo.add(borde3);

  var borde4 = borde3.clone();
  borde4.position.x = -7;
  //alfombraGrupo.add(borde4);

  //  GRUPO FINAL
  const alfombraFinal = new THREE.Group();
  alfombraFinal.add(base, borde1,borde2,borde3,borde4,alfombraGrupo );

  alfombraFinal.position.set(x, y, z);

  return alfombraFinal;
}
