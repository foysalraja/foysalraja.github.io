// =========================================
// 3D Cube Puzzle (Three.js)
// =========================================

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('threeCanvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x050810);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const light = new THREE.PointLight(0x00d4ff, 1.5, 100);
light.position.set(5, 5, 5);
scene.add(light);
const light2 = new THREE.PointLight(0xff00ff, 1, 100);
light2.position.set(-5, -5, -5);
scene.add(light2);

// Create 3D rubik-style cube
const cubes = [];
const size = 0.95, gap = 1;
const colors = [0x00d4ff, 0xef4444, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xffffff];

for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
            const geo = new THREE.BoxGeometry(size, size, size);
            const mat = new THREE.MeshStandardMaterial({
                color: colors[Math.floor(Math.random() * colors.length)],
                metalness: 0.4,
                roughness: 0.3
            });
            const cube = new THREE.Mesh(geo, mat);
            cube.position.set(x * gap, y * gap, z * gap);
            scene.add(cube);
            cubes.push(cube);
        }
    }
}

// Drag rotate
let isDown = false, px = 0, py = 0;
let rotX = 0, rotY = 0, velX = 0.005, velY = 0.005;

window.addEventListener('mousedown', function(e) {
    isDown = true;
    px = e.clientX;
    py = e.clientY;
});
window.addEventListener('mouseup', function() { isDown = false; });
window.addEventListener('mousemove', function(e) {
    if (!isDown) return;
    velY = (e.clientX - px) * 0.01;
    velX = (e.clientY - py) * 0.01;
    px = e.clientX;
    py = e.clientY;
});
window.addEventListener('touchstart', function(e) {
    isDown = true;
    px = e.touches[0].clientX;
    py = e.touches[0].clientY;
});
window.addEventListener('touchend', function() { isDown = false; });
window.addEventListener('touchmove', function(e) {
    if (!isDown) return;
    velY = (e.touches[0].clientX - px) * 0.01;
    velX = (e.touches[0].clientY - py) * 0.01;
    px = e.touches[0].clientX;
    py = e.touches[0].clientY;
});
window.addEventListener('wheel', function(e) {
    camera.position.z = Math.max(3, Math.min(10, camera.position.z + e.deltaY * 0.005));
});
window.addEventListener('resize', function() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

let group = new THREE.Group();
cubes.forEach(c => group.add(c));
scene.add(group);

function animate() {
    requestAnimationFrame(animate);
    rotY += velY;
    rotX += velX;
    velY *= 0.95;
    velX *= 0.95;
    if (Math.abs(velY) < 0.002) velY = 0.005;
    if (Math.abs(velX) < 0.002) velX = 0.003;
    group.rotation.x = rotX;
    group.rotation.y = rotY;
    renderer.render(scene, camera);
}
animate();
