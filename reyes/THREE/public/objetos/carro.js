import * as THREE from "../js/three.module.js";

export default function carroJuguete({ x, y, z }) {

  //  GRUPO PRINCIPAL
  var carroGrupo = new THREE.Group();

  //  MATERIALES
  var rojo = new THREE.MeshStandardMaterial({ color: 0x1be000 });
  var negro = new THREE.MeshStandardMaterial({ color: 0x000000 });
  var gris = new THREE.MeshStandardMaterial({ color: 0x888888 });

  //  CUERPO DEL CARRO
  var cuerpo = new THREE.Mesh(
    new THREE.BoxGeometry(8, 2, 4),
    rojo
  );
  cuerpo.position.y = 2;
  //carroGrupo.add(cuerpo);

  //  CABINA
  var cabina = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2, 3),
    rojo
  );
  cabina.position.set(0, 3, 0);
  //carroGrupo.add(cabina);

  //  RUEDAS
  var rueda1 = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 1, 16),
    negro
  );
  rueda1.rotation.z = 1.57;
  rueda1.position.set(-3, 1, 2);
  //carroGrupo.add(rueda1);

  var rueda2 = rueda1.clone();
  rueda2.position.set(3, 1, 2);
  //carroGrupo.add(rueda2);

  var rueda3 = rueda1.clone();
  rueda3.position.set(-3, 1, -2);
  //carroGrupo.add(rueda3);

  var rueda4 = rueda1.clone();
  rueda4.position.set(3, 1, -2);
  //carroGrupo.add(rueda4);

  //
  var eje = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 6, 12),
    gris
  );
  eje.rotation.z = 1.5;
  eje.position.y = 1;
  //carroGrupo.add(eje);

  //  GRUPO FINAL
  const carroFinal = new THREE.Group();
  carroFinal.add(cuerpo,cabina,rueda1,rueda2,rueda3,rueda4,eje,carroGrupo);

  carroFinal.position.set(x, y, z);

  return carroFinal;
}
