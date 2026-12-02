export interface WebGLInfo {
  supported: boolean;
  isSoftwareGl: boolean;
  isMobile: boolean;
  shouldRender3D: boolean;
  maxDpr: number;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

export function detectWebGL(): WebGLInfo {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      supported: false,
      isSoftwareGl: true,
      isMobile: false,
      shouldRender3D: false,
      maxDpr: 1,
    };
  }

  const nav = navigator as NavigatorWithHints;
  const isMobile =
    window.innerWidth < 768 || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
  const isLowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const isSaveData = Boolean(nav.connection?.saveData);
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isMobile || isLowMemory || isSaveData || prefersReduced) {
    return {
      supported: false,
      isSoftwareGl: false,
      isMobile,
      shouldRender3D: false,
      maxDpr: 1,
    };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return {
        supported: false,
        isSoftwareGl: true,
        isMobile,
        shouldRender3D: false,
        maxDpr: 1,
      };
    }

    let gpu = '';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    } else {
      gpu = String(gl.getParameter(gl.RENDERER) || '');
    }

    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    const maxDpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    return {
      supported: true,
      isSoftwareGl,
      isMobile,
      shouldRender3D: true,
      maxDpr,
    };
  } catch {
    return {
      supported: false,
      isSoftwareGl: true,
      isMobile,
      shouldRender3D: false,
      maxDpr: 1,
    };
  }
}
