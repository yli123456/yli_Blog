// source/js/webgl-bg.js

// 1. 动态引入 Three.js (如果不想在全局引入，可以在这里动态加载)
// 但为了简单，我们假设你会在配置里引入 Three.js 的 CDN

document.addEventListener('DOMContentLoaded', function() {
  // 只有当 Three.js 加载完成后才执行
  if (typeof THREE === 'undefined') {
      console.error('Three.js not loaded');
      return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ 
      alpha: true, // 关键：允许背景透明，否则是黑色的
      antialias: true // 抗锯齿
  });

  // 设置 Canvas 样式，确保它做背景
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.domElement.style.position = 'fixed';
  renderer.domElement.style.top = '0';
  renderer.domElement.style.left = '0';
  renderer.domElement.style.zIndex = '-1'; // 关键：放在内容后面
  renderer.domElement.style.pointerEvents = 'none'; // 关键：让鼠标能穿透背景点击文章
  document.body.appendChild(renderer.domElement);

  // 添加一个简单的立方体测试
  const geometry = new THREE.BoxGeometry();
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);
  camera.position.z = 5;

  function animate() {
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
  }
  animate();

  // 窗口大小改变时调整
  window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
  });
});