import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );
const sphereGeo=new THREE.SphereGeometry(1,32,16);
const spherematerial = new THREE.MeshBasicMaterial( { color: 0xff0000 } );
const sphere=new THREE.Mesh(sphereGeo,spherematerial);
sphere.position.set(-2,0,0);
scene.add(sphere);
const planeGeo=new THREE.PlaneGeometry(10,10);
const planematerial = new THREE.MeshBasicMaterial( { color: 0xffffff } );
const plane=new THREE.Mesh(planeGeo,planematerial);
plane.rotation.x=-Math.PI/2;
plane.position.y=-2;
scene.add(plane);

camera.position.z = 5;

function animate() {

  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render( scene, camera );

}
