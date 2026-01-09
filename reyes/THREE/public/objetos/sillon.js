import * as THREE from "../js/three.module.js";

export default function sillon({ x, y, z }) {

  //  GRUPO PRINCIPAL
  const sillonGrupo = new THREE.Group();

  //  MATERIALES
  const tela = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
  const oscuro = new THREE.MeshStandardMaterial({ color: 0x5a2d0c });

  // ASIENTO
  const asiento = new THREE.Mesh(
    new THREE.BoxGeometry(10, 2.5, 8),
    tela
  );
  asiento.position.y = 2.5;
  sillonGrupo.add(asiento);

  // RESPALDO
  const respaldo = new THREE.Mesh(
    new THREE.BoxGeometry(10, 5, 2),
    tela
  );
  respaldo.position.set(0, 6, -3);
  sillonGrupo.add(respaldo);

  //  BRAZO IZQUIERDO
  const brazoIzq = new THREE.Mesh(
    new THREE.BoxGeometry(2, 4, 8),
    oscuro
  );
  brazoIzq.position.set(-6, 4, 0);
  sillonGrupo.add(brazoIzq);

  //  BRAZO DERECHO
  const brazoDer = brazoIzq.clone();
  brazoDer.position.x = 6;
  sillonGrupo.add(brazoDer);

  //  BASE
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(10, 1, 8),
    oscuro
  );
  base.position.y = 0.5;
  sillonGrupo.add(base);

  //  POSICIÓN FINAL
  sillonGrupo.position.set(x, y, z);

  return sillonGrupo;
}
