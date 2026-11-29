import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeHeroScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    let animationFrame = 0;
    let resizeObserver;
    let isVisible = true;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 0, 7.3);

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch (error) {
      console.warn('Fenrora 3D scene is unavailable in this browser.', error);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.className = 'hero-3d-canvas';
    host.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);
    scene.add(new THREE.AmbientLight(0xbdeeff, 1.55));
    const keyLight = new THREE.PointLight(0x54d9ff, 34, 12);
    keyLight.position.set(-2.8, 2.6, 3.8);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x267ce2, 28, 12);
    rimLight.position.set(2.5, -2.2, -1.5);
    scene.add(rimLight);

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x54c8ee,
      metalness: 0.72,
      roughness: 0.24,
      transparent: true,
      opacity: 0.86,
    });
    const fineRingMaterial = new THREE.MeshBasicMaterial({ color: 0x73ddf6, transparent: true, opacity: 0.38 });

    const mainRing = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.025, 12, 144), ringMaterial);
    mainRing.rotation.set(0.82, 0.18, -0.32);
    root.add(mainRing);

    const crossRing = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.009, 8, 144), fineRingMaterial);
    crossRing.rotation.set(1.25, -0.62, 0.2);
    root.add(crossRing);

    const equatorRing = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.008, 8, 128), fineRingMaterial);
    equatorRing.rotation.set(0.15, 0.92, 0.12);
    root.add(equatorRing);

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0x9beeff,
      metalness: 0.58,
      roughness: 0.2,
      emissive: 0x0b4367,
      emissiveIntensity: 0.7,
    });
    const accents = [
      { geometry: new THREE.IcosahedronGeometry(0.16, 1), position: [-1.57, 0.92, 0.12] },
      { geometry: new THREE.OctahedronGeometry(0.19, 0), position: [1.62, -0.77, 0.32] },
      { geometry: new THREE.BoxGeometry(0.19, 0.19, 0.19), position: [-1.72, -0.92, -0.16] },
      { geometry: new THREE.TetrahedronGeometry(0.14, 0), position: [1.28, 1.28, -0.34] },
    ].map(({ geometry, position }) => {
      const mesh = new THREE.Mesh(geometry, accentMaterial);
      mesh.position.set(...position);
      root.add(mesh);
      return mesh;
    });

    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xa2efff });
    const nodeGeometry = new THREE.SphereGeometry(0.035, 12, 12);
    const nodes = [];
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.set(Math.cos(angle) * 1.82, Math.sin(angle) * 1.82, Math.sin(angle * 2) * 0.35);
      root.add(node);
      nodes.push(node);
    }

    const particlePositions = new Float32Array(120 * 3);
    for (let index = 0; index < particlePositions.length; index += 3) {
      particlePositions[index] = (Math.random() - 0.5) * 5.2;
      particlePositions[index + 1] = (Math.random() - 0.5) * 4.8;
      particlePositions[index + 2] = (Math.random() - 0.5) * 2.4 - 0.8;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0x8ddff5, size: 0.018, transparent: true, opacity: 0.62, sizeAttenuation: true }),
    );
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (event) => {
      const bounds = host.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.32;
      pointer.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.2;
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.position.z = width < 440 ? 8.1 : 7.3;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const renderFrame = (time = 0) => {
      if (!isVisible) return;
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;
      root.rotation.y = pointer.x + time * 0.00009;
      root.rotation.x = -pointer.y + Math.sin(time * 0.00022) * 0.035;
      root.rotation.z = Math.sin(time * 0.00017) * 0.025;
      accents.forEach((mesh, index) => {
        mesh.rotation.x += 0.002 + index * 0.0003;
        mesh.rotation.y += 0.003 + index * 0.00025;
      });
      particles.rotation.y = time * 0.000012;
      renderer.render(scene, camera);
      if (!reduceMotion) animationFrame = window.requestAnimationFrame(renderFrame);
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      window.cancelAnimationFrame(animationFrame);
      if (isVisible) renderFrame();
    });
    visibilityObserver.observe(host);
    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      visibilityObserver.disconnect();
      resizeObserver?.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      root.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      particleGeometry.dispose();
      particles.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="hero-3d-scene" aria-hidden="true" />;
}
