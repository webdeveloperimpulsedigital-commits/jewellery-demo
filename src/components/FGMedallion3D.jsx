import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D 22K Gold Medallion using the brand's actual
 * front/back/bump textures (`gold-medallion-face.png`, `gold-medallion-back.png`, `gold-medallion-bump.png`).
 * Performs a continuous ceremonial 360° 3D rotation + responds to mouse tilt and page scroll.
 */
export default function FGMedallion3D({ className = '', size = 210 }) {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    let frameId;
    let disposed = false;

    try {
      const width = container.clientWidth || size;
      const height = container.clientHeight || size;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
      camera.position.set(0, 0, 5.1);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0xfff4dd, 1.15);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffe4a3, 2.8);
      keyLight.position.set(3.5, 4.2, 5.5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xe0a23b, 3.8, 18);
      rimLight.position.set(-3.2, -1.8, 3.8);
      scene.add(rimLight);

      const specularLight = new THREE.PointLight(0xffffff, 2.0, 14);
      specularLight.position.set(1.8, 2.5, 4.0);
      scene.add(specularLight);

      const base = import.meta.env.BASE_URL || '/';
      const loader = new THREE.TextureLoader();

      const faceTex = loader.load(`${base}images/brand/gold-medallion-face.png`);
      faceTex.colorSpace = THREE.SRGBColorSpace;
      faceTex.anisotropy = 8;

      const backTex = loader.load(`${base}images/brand/gold-medallion-back.png`);
      backTex.colorSpace = THREE.SRGBColorSpace;
      backTex.anisotropy = 8;

      const bumpTex = loader.load(`${base}images/brand/gold-medallion-bump.png`);

      const coinGeometry = new THREE.CylinderGeometry(1.42, 1.42, 0.18, 72, 1, false);
      coinGeometry.rotateX(Math.PI / 2);

      const rimMaterial = new THREE.MeshStandardMaterial({
        color: 0xdca944,
        metalness: 0.94,
        roughness: 0.18
      });

      const faceMaterial = new THREE.MeshStandardMaterial({
        map: faceTex,
        bumpMap: bumpTex,
        bumpScale: 0.04,
        metalness: 0.82,
        roughness: 0.22
      });

      const backMaterial = new THREE.MeshStandardMaterial({
        map: backTex,
        bumpMap: bumpTex,
        bumpScale: 0.035,
        metalness: 0.82,
        roughness: 0.24
      });

      const coinGroup = new THREE.Group();
      const coinMesh = new THREE.Mesh(coinGeometry, [
        rimMaterial,
        faceMaterial,
        backMaterial
      ]);
      coinGroup.add(coinMesh);

      const ringGeo = new THREE.TorusGeometry(1.66, 0.016, 16, 100);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xf4dc9c,
        metalness: 0.96,
        roughness: 0.12,
        transparent: true,
        opacity: 0.78
      });
      const haloRing = new THREE.Mesh(ringGeo, ringMat);
      coinGroup.add(haloRing);

      scene.add(coinGroup);

      const particleCount = 64;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const theta = (i / particleCount) * Math.PI * 2;
        const radius = 1.7 + (i % 6) * 0.2;
        positions[i * 3] = Math.cos(theta) * radius;
        positions[i * 3 + 1] = Math.sin(theta * 2) * 1.15;
        positions[i * 3 + 2] = (Math.sin(theta) - 0.5) * 1.25;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0xffe49e,
        size: 0.065,
        transparent: true,
        opacity: 0.85
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      let targetRx = 0;
      let pointerRyOffset = 0;
      let scrollSpin = 0;

      const handlePointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        pointerRyOffset = nx * 0.65;
        targetRx = ny * 0.34;
      };

      const handleScroll = () => {
        scrollSpin = (window.scrollY || 0) * 0.005;
      };

      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();

        // Full continuous 360-degree spin revealing FG crest & 916 hallmark reverse
        const desiredY = t * 0.68 + pointerRyOffset + scrollSpin;
        coinGroup.rotation.y += (desiredY - coinGroup.rotation.y) * 0.08;
        coinGroup.rotation.x +=
          (targetRx + Math.sin(t * 0.85) * 0.1 - coinGroup.rotation.x) * 0.08;
        coinGroup.position.y = Math.sin(t * 1.25) * 0.08;

        haloRing.rotation.z = t * 0.35 + scrollSpin * 0.5;
        haloRing.rotation.x = Math.sin(t * 0.6) * 0.25;
        particles.rotation.y = t * 0.24 + scrollSpin * 0.3;
        particles.rotation.z = t * 0.1;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };
      animate();

      const handleResize = () => {
        if (!container || disposed) return;
        const w = container.clientWidth || size;
        const h = container.clientHeight || size;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        window.removeEventListener('mousemove', handlePointerMove);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
        coinGeometry.dispose();
        ringGeo.dispose();
        particleGeo.dispose();
        rimMaterial.dispose();
        faceMaterial.dispose();
        backMaterial.dispose();
        ringMat.dispose();
        particleMat.dispose();
        faceTex.dispose();
        backTex.dispose();
        bumpTex.dispose();
        renderer.dispose();
      };
    } catch {
      setFallback(true);
    }
  }, [size]);

  if (fallback) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src={`${import.meta.env.BASE_URL}images/brand/gold-medallion-face.png`}
          alt="FG 22K Gold Medallion"
          className="w-full h-full object-contain drop-shadow-[0_18px_35px_rgba(197,155,67,0.4)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`select-none ${className}`}
      aria-label="Interactive 3D 22K Gold FG Brand Medallion"
    />
  );
}
