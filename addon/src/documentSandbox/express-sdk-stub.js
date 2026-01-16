/**
 * Stub for express-document-sdk
 * This is only used for local development/bundling.
 * In Adobe Express, the real SDK is provided by the runtime.
 */

// Mock color utilities
export const colorUtils = {
  fromRGB: (red, green, blue, alpha = 1) => ({ red, green, blue, alpha }),
  fromHex: (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      return {
        red: parseInt(result[1], 16) / 255,
        green: parseInt(result[2], 16) / 255,
        blue: parseInt(result[3], 16) / 255,
        alpha: 1
      };
    }
    return { red: 0, green: 0, blue: 0, alpha: 1 };
  },
  toHex: (color) => {
    const toHex = (n) => Math.round(n * 255).toString(16).padStart(2, '0');
    return `#${toHex(color.red)}${toHex(color.green)}${toHex(color.blue)}`;
  }
};

// Mock constants
export const constants = {
  TextAlignment: {
    left: 1,
    right: 2,
    center: 3,
    justifyLeft: 4
  },
  StrokePosition: {
    center: 0,
    inside: 1,
    outside: 2
  },
  BlendMode: {
    normal: 2,
    passThrough: 1
  },
  FillType: {
    color: 'Color'
  }
};

// Mock node creators
const createMockNode = (type) => ({
  type,
  width: 100,
  height: 100,
  rx: 50,
  ry: 50,
  translation: { x: 0, y: 0 },
  fill: null,
  stroke: null,
  children: {
    append: (...items) => console.log(`[Mock] Appending ${items.length} items to ${type}`)
  },
  setUniformCornerRadius: (radius) => console.log(`[Mock] Set corner radius: ${radius}`),
  setPositionInParent: (point, local) => console.log(`[Mock] Set position:`, point)
});

// Mock editor
export const editor = {
  createRectangle: () => createMockNode('Rectangle'),
  createEllipse: () => createMockNode('Ellipse'),
  createText: (content) => ({
    ...createMockNode('Text'),
    text: content,
    fullContent: {
      applyCharacterStyles: (styles) => console.log('[Mock] Apply character styles:', styles)
    },
    textAlignment: constants.TextAlignment.left
  }),
  createPath: (path) => ({ ...createMockNode('Path'), path }),
  createGroup: () => createMockNode('Group'),
  createLine: () => createMockNode('Line'),
  makeColorFill: (color) => ({ type: 'Color', color }),
  makeStroke: (options) => ({ type: 'Color', ...options }),
  context: {
    get currentPage() {
      return {
        width: 1080,
        height: 1080,
        artboards: {
          first: {
            children: {
              append: (...items) => console.log('[Mock] Appending to artboard')
            },
            fill: null
          }
        }
      };
    },
    get insertionParent() {
      return {
        children: {
          append: (...items) => console.log('[Mock] Appending to insertion parent')
        },
        fill: null
      };
    }
  },
  documentRoot: {
    pages: {
      length: 1,
      addPage: (geometry) => {
        console.log('[Mock] Adding page:', geometry);
        return {
          width: geometry.width,
          height: geometry.height,
          artboards: {
            first: {
              children: {
                append: (...items) => console.log('[Mock] Appending to new page artboard')
              },
              fill: null
            }
          }
        };
      }
    }
  }
};

// Export viewport mock
export const viewport = {
  bringIntoView: (node) => console.log('[Mock] Bring into view:', node)
};

// Export fonts mock
export const fonts = {
  fromPostscriptName: async (name) => {
    console.log('[Mock] Getting font:', name);
    return null;
  }
};

// Default export
export default {
  editor,
  colorUtils,
  constants,
  viewport,
  fonts
};

