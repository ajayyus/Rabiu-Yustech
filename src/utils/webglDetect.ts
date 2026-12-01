export interface WebGLInfo {
  supported: boolean;
  isSoftwareGl: boolean;
  isMobile: boolean;
  maxDpr: number;
}

export function detectWebGL(): WebGLInfo {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: true, isMobile: false, maxDpr: 1 };
  }

  const isMobile = window.innerWidth < 768;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true, isMobile, maxDpr: 1 };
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
    const maxDpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    return { supported: true, isSoftwareGl, isMobile, maxDpr };
  } catch {
    return { supported: false, isSoftwareGl: true, isMobile, maxDpr: 1 };
  }
}
