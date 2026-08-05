import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useLowPowerMode } from '@/hooks/use-media-query'
import { cn } from '@/lib/utils'

interface AuroraBackgroundProps {
  className?: string
  /** Overall brightness multiplier applied to the shader output. */
  intensity?: number
  /**
   * Render scale. The shader is the most expensive thing on the page, so it is
   * drawn well below device resolution and upscaled by the compositor — the
   * result is a soft gradient either way.
   */
  quality?: number
  /** Target frames per second. The aurora reads fine at 30. */
  fps?: number
}

/**
 * Animated aurora rendered with a single fragment shader.
 *
 * Performance notes: renders at a fraction of device resolution, throttles to
 * 30fps, pauses entirely when scrolled out of view, and falls back to a static
 * CSS gradient on phones / reduced-motion / low-core devices — where a
 * full-screen per-pixel noise loop is what makes a page feel laggy.
 */
export function AuroraBackground({ className, intensity = 1.35, quality = 0.55, fps = 30 }: AuroraBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const lowPower = useLowPowerMode()

  useEffect(() => {
    const mount = mountRef.current
    if (!mount || lowPower) return

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'default' })
    } catch {
      return // WebGL unavailable — the CSS gradient underneath stands in
    }

    const cssWidth = () => mount.clientWidth || window.innerWidth
    const cssHeight = () => mount.clientHeight || window.innerHeight

    renderer.setPixelRatio(quality)
    renderer.setSize(cssWidth(), cssHeight(), false)
    Object.assign(renderer.domElement.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
    })
    mount.appendChild(renderer.domElement)

    const material = new THREE.ShaderMaterial({
      uniforms: {
        iTime: { value: 0 },
        iResolution: { value: new THREE.Vector2(cssWidth(), cssHeight()) },
        uIntensity: { value: intensity },
      },
      vertexShader: /* glsl */ `
        void main() { gl_Position = vec4(position, 1.0); }
      `,
      // NUM_OCTAVES and the ray count below are deliberately low: this loop runs
      // per-pixel, so it dominates frame cost.
      fragmentShader: /* glsl */ `
        precision mediump float;

        uniform float iTime;
        uniform vec2 iResolution;
        uniform float uIntensity;

        #define NUM_OCTAVES 2
        #define RAYS 18.0

        float rand(vec2 n) { return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453); }

        float noise(vec2 p) {
          vec2 ip = floor(p);
          vec2 u = fract(p);
          u = u * u * (3.0 - 2.0 * u);
          float res = mix(
            mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
            mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x),
            u.y
          );
          return res * res;
        }

        float fbm(vec2 x) {
          float v = 0.0;
          float a = 0.3;
          vec2 shift = vec2(100.0);
          mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
          for (int i = 0; i < NUM_OCTAVES; ++i) {
            v += a * noise(x);
            x = rot * x * 2.0 + shift;
            a *= 0.4;
          }
          return v;
        }

        void main() {
          vec2 p = ((gl_FragCoord.xy) - iResolution.xy * 0.5) / iResolution.y * mat2(6.0, -4.0, 4.0, 6.0);
          vec4 o = vec4(0.0);
          float f = 2.0 + fbm(p + vec2(iTime * 5.0, 0.0)) * 0.5;

          for (float i = 0.0; i++ < RAYS;) {
            vec2 v = p + cos(i * i + (iTime + p.x * 0.08) * 0.025 + i * vec2(13.0, 11.0)) * 3.5;
            float tailNoise = fbm(v + vec2(iTime * 0.5, i)) * 0.3 * (1.0 - (i / RAYS));

            // emerald -> cyan -> indigo aurora ramp
            vec4 auroraColors = vec4(
              0.05 + 0.22 * sin(i * 0.2 + iTime * 0.4),
              0.34 + 0.46 * cos(i * 0.3 + iTime * 0.5),
              0.46 + 0.34 * sin(i * 0.4 + iTime * 0.3),
              1.0
            );

            vec4 currentContribution = auroraColors * exp(sin(i * i + iTime * 0.8))
              / length(max(v, vec2(v.x * f * 0.015, v.y * 1.5)));

            float thinnessFactor = smoothstep(0.0, 1.0, i / RAYS) * 0.6;
            o += currentContribution * (1.0 + tailNoise * 0.8) * thinnessFactor;
          }

          o = tanh(pow(o / 55.0, vec4(1.6)));
          gl_FragColor = o * uIntensity;
        }
      `,
    })

    const geometry = new THREE.PlaneGeometry(2, 2)
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    let frameId = 0
    let visible = true
    let last = 0
    const interval = 1000 / fps

    const animate = (now: number) => {
      frameId = requestAnimationFrame(animate)
      if (!visible || now - last < interval) return
      last = now
      material.uniforms.iTime.value += 0.016 * (60 / fps)
      renderer.render(scene, camera)
    }

    let resizeTimer = 0
    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        renderer.setSize(cssWidth(), cssHeight(), false)
        material.uniforms.iResolution.value.set(cssWidth(), cssHeight())
        renderer.render(scene, camera)
      }, 150)
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(mount)

    const intersectionObserver = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0 })
    intersectionObserver.observe(mount)

    const onVisibility = () => {
      visible = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    frameId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frameId)
      window.clearTimeout(resizeTimer)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [intensity, quality, fps, lowPower])

  return (
    <div
      ref={mountRef}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      style={
        lowPower
          ? {
              // Static stand-in: same colour story, zero per-frame cost.
              background:
                'radial-gradient(120% 90% at 15% 0%, rgba(16,185,129,0.16) 0%, transparent 55%), radial-gradient(100% 80% at 85% 20%, rgba(34,211,238,0.13) 0%, transparent 60%), radial-gradient(90% 70% at 50% 100%, rgba(99,102,241,0.10) 0%, transparent 65%)',
            }
          : undefined
      }
    />
  )
}
