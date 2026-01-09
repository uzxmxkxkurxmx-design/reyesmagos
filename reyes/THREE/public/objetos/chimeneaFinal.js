import * as THREE from "../js/three.module.js";

export default function chimeneaNavidad({ x, y, z }) {

  const chimeneaGrupo = new THREE.Group();

  //  Materiales
  const ladrillo = new THREE.MeshStandardMaterial({ color: 0x8b3a3a });
  const gris = new THREE.MeshStandardMaterial({ color: 0x555555 });
  const rojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  const verde = new THREE.MeshStandardMaterial({ color: 0x008000 });
  const blanco = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const amarillo = new THREE.MeshStandardMaterial({ color: 0xffd700 });

  //  Base de la chimenea
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(10, 8, 4),
    ladrillo
  );
  base.position.y = 4;

  //  Hueco de la chimenea
  const hueco = new THREE.Mesh(
    new THREE.BoxGeometry(6, 4, 3),
    gris
  );
  hueco.position.set(0, 2, 0.6);

  //  Parte superior
  const repisa = new THREE.Mesh(
    new THREE.BoxGeometry(12, 1, 5),
    gris
  );
  repisa.position.y = 8.5;

  //  Velas
  const vela1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 2, 12),
    blanco
  );
  vela1.position.set(-3, 10, 0);

  const vela2 = vela1.clone();
  vela2.position.x = 0;

  const vela3 = vela1.clone();
  vela3.position.x = 3;

  //  Llamas de las velas
  const flama1 = new THREE.Mesh(
    new THREE.ConeGeometry(0.3, 0.6, 12),
    amarillo
  );
  flama1.position.set(-3, 11.3, 0);

  const flama2 = flama1.clone();
  flama2.position.x = 0;

  const flama3 = flama1.clone();
  flama3.position.x = 3;

  //  Regalo encima
  const regalo = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 2, 2.5),
    rojo
  );
  regalo.position.set(0, 10, -2);

  const cinta = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 0.3, 0.4),
    verde
  );
  cinta.position.set(0, 11, -2);

  // Agregar todo
  chimeneaGrupo.add( base, hueco,repisa,vela1, vela2, vela3,flama1, flama2, flama3, regalo, cinta);

  chimeneaGrupo.position.set(x, y, z);

  return chimeneaGrupo;
}
