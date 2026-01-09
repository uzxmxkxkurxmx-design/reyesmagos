import * as THREE from "../js/three.module.js";

export default function reyMago({ x, y, z }) {

  //  REY MAGO
  var reyGrupo = new THREE.Group();

  //  MATERIALES
  var piel = new THREE.MeshStandardMaterial({ color: 0xffd1a4 });
  var tunicaMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  var capaMat = new THREE.MeshStandardMaterial({ color: 0x800020 });
  var dorado = new THREE.MeshStandardMaterial({ color: 0xffd700 });
  var negro = new THREE.MeshStandardMaterial({ color: 0x000000 });
  var blanco = new THREE.MeshStandardMaterial({ color: 0xffffff });

  //  CUERPO (TÚNICA)
  var tunica = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 4, 11, 20),
    tunicaMat
  );
  tunica.position.y = 5.5;
  //reyGrupo.add(tunica);

  //  CAPA
  var capa = new THREE.Mesh(
    new THREE.ConeGeometry(5, 10, 20),
    capaMat
  );
  capa.position.y = 6;
  capa.rotation.x = Math.PI;
  //reyGrupo.add(capa);

  //  CABEZA
  var cabeza = new THREE.Mesh(
    new THREE.SphereGeometry(2.3, 20, 20),
    piel
  );
  cabeza.position.y = 12.8;
  //reyGrupo.add(cabeza);

  //  OJOS
  var ojo1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 12, 12),
    negro
  );
  ojo1.position.set(-0.6, 13, 2);
  //reyGrupo.add(ojo1);

  var ojo2 = ojo1.clone();
  ojo2.position.x = 0.6;
  //reyGrupo.add(ojo2);

  //  NARIZ
  var nariz = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 12, 12),
    piel
  );
  nariz.position.set(0, 12.4, 2.2);
  //reyGrupo.add(nariz);

  //  BARBA LARGA
  var barba = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 4, 20),
    blanco
  );
  barba.position.set(0, 11.2, 1.8);
  barba.rotation.x = Math.PI / 12;
  //reyGrupo.add(barba);

  //  CORONA
  var coronaBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.5, 1, 20),
    dorado
  );
  coronaBase.position.y = 15;
  //reyGrupo.add(coronaBase);

  var pico1 = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1.8, 8),
    dorado
  );
  pico1.position.set(0, 16.2, 0);
  //reyGrupo.add(pico1);

  var pico2 = pico1.clone();
  pico2.position.x = -1.2;
  pico2.scale.set(0.8, 0.8, 0.8);
  //reyGrupo.add(pico2);

  var pico3 = pico1.clone();
  pico3.position.x = 1.2;
  pico3.scale.set(0.8, 0.8, 0.8);
  //reyGrupo.add(pico3);

  // 🧤 BRAZOS
  var brazo1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 6, 12),
    tunicaMat
  );
  brazo1.position.set(-4.2, 7, 0);
  brazo1.rotation.z = 0.4;
  //reyGrupo.add(brazo1);

  var brazo2 = brazo1.clone();
  brazo2.position.x = 4.2;
  brazo2.rotation.z = -0.4;
  //reyGrupo.add(brazo2);

  // OFRENDA
  var regalo = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 2.5, 2.5),
    dorado
  );
  regalo.position.set(4.8, 4.5, 0);
  //reyGrupo.add(regalo);

  //  GRUPO FINAL
  const reyFinal = new THREE.Group();
  reyFinal.add(tunica,capa, cabeza,ojo1,ojo2,nariz,barba,coronaBase,pico1, pico2,pico3,brazo1,brazo2,regalo,reyGrupo);

  reyFinal.position.set(x, y, z);

  return reyFinal;
}
