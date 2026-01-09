import * as THREE from "../js/three.module.js";

export default function regaloBlanco({ x, y, z }) {

  //  GRUPO PRINCIPAL
  const regaloGrupo = new THREE.Group();

  //  MATERIALES
  const amarillo = new THREE.MeshStandardMaterial({ color: 0xe3a900 });
  const verde = new THREE.MeshStandardMaterial({ color: 0x248a00 });

  //  CAJA
  const caja = new THREE.Mesh(
    new THREE.BoxGeometry(6, 4, 6),
    amarillo
  );
  caja.position.y = 2;
  regaloGrupo.add(caja);

  //  CINTA 
  const cintaH = new THREE.Mesh(
    new THREE.BoxGeometry(6.2, 0.3, 1),
    verde
  );
  cintaH.position.y = 4.1;
  regaloGrupo.add(cintaH);

  //  CINTA 
  const cintaV = new THREE.Mesh(
    new THREE.BoxGeometry(1, 0.3, 6.2),
    verde
  );
  cintaV.position.y = 4.1;
  regaloGrupo.add(cintaV);

  // MOÑO 
  const mono1 = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.25, 12, 24),
    verde 
  );
  mono1.rotation.z = Math.PI / 2;
  mono1.position.set(-0.9, 4.7, 0);
  regaloGrupo.add(mono1);

  //  MOÑO 
  const mono2 = mono1.clone();
  mono2.position.set(0.9, 4.7, 0);
  regaloGrupo.add(mono2);

  //  POSICIÓN 
  regaloGrupo.position.set(x, y, z);

  return regaloGrupo;
}
